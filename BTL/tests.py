import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch

import requests
from django.conf import settings
from django.contrib.staticfiles import finders
from django.test import Client, SimpleTestCase, TestCase, override_settings
from django.urls import reverse
from PIL import Image

from .models import Doctor, DoctorVideo


class PageTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.doctor = Doctor.objects.create(
            name='Test Doctor', image='doctors/test.jpg',
            introduction_video_url='https://drive.google.com/file/d/INTRO_1/view?usp=sharing')
        cls.doctor.question_videos.add(DoctorVideo.objects.create(
            file_url='https://drive.google.com/file/d/FAQ_1/view'))

    def urls(self):
        names = ['index', 'adhd', 'social_anxiety', 'autism']
        return [reverse(n) for n in names] + [reverse('doctor_detail', args=[self.doctor.slug])]

    def test_pages_render_and_every_static_file_exists(self):
        for url in self.urls():
            response = self.client.get(url)
            self.assertEqual(response.status_code, 200, url)
            for path in set(response.content.decode().split('/static/')[1:]):
                path = path.split('"')[0]
                self.assertIsNotNone(finders.find(path), f'{url} links to missing {path}')

    def test_doctor_page_embeds_videos(self):
        response = self.client.get(self.urls()[-1])
        self.assertContains(response, 'https://drive.google.com/file/d/INTRO_1/preview')
        self.assertContains(response, 'https://drive.google.com/file/d/FAQ_1/preview')

    def test_specialists_are_listed_under_their_topic(self):
        self.assertContains(self.client.get(reverse('adhd')), 'Test Doctor')
        self.assertNotContains(self.client.get(reverse('autism')), 'Test Doctor')

    def test_large_photos_get_a_web_sized_copy(self):
        with tempfile.TemporaryDirectory() as media, override_settings(MEDIA_ROOT=media):
            Image.new('RGB', (4000, 3000)).save(Path(media, 'big.png'))
            url = Doctor(name='Big', image='big.png').web_image_url
            with Image.open(Path(media, url.removeprefix('/media/'))) as photo:
                self.assertEqual(photo.size, (1400, 1050))

    def test_unknown_doctor_is_404(self):
        self.assertEqual(self.client.get('/doctor/nobody/').status_code, 404)


@override_settings(GEMINI_API_KEY='test-key')
class ChatApiTests(TestCase):
    def post(self, body, client=None):
        data = body if isinstance(body, str) else json.dumps(body)
        return (client or self.client).post(reverse('chat_api'), data, content_type='application/json')

    @patch('BTL.views.requests.post')
    def test_reply_uses_topic_language_and_history(self, post):
        post.return_value.json.return_value = {
            'candidates': [{'content': {'parts': [{'text': 'Hello '}, {'text': 'there'}]}}]}
        response = self.post({
            'message': 'And at school?', 'topic': 'autism', 'language': 'ar',
            'history': [{'role': 'user', 'text': 'Hi'}, {'role': 'bot', 'text': 'Hello'}]})
        self.assertEqual(response.json(), {'response': 'Hello there'})
        url, kwargs = post.call_args.args[0], post.call_args.kwargs
        self.assertNotIn('test-key', url)
        self.assertEqual(kwargs['headers'], {'x-goog-api-key': 'test-key'})
        prompt = kwargs['json']['system_instruction']['parts'][0]['text']
        self.assertIn('Autism', prompt)
        self.assertIn('Arabic', prompt)
        self.assertEqual([c['role'] for c in kwargs['json']['contents']], ['user', 'model', 'user'])

    @patch('BTL.views.requests.post')
    def test_bad_input_is_rejected_without_calling_gemini(self, post):
        for body in ['not json', '[]', {}, {'message': ' ', 'topic': 'adhd'}, {'message': 5, 'topic': 'adhd'},
                     {'message': 'hi', 'topic': 'nope'}, {'message': 'x' * 1001, 'topic': 'adhd'},
                     {'message': 'hi', 'topic': 'adhd', 'history': [1]}]:
            self.assertEqual(self.post(body).status_code, 400, body)
        post.assert_not_called()

    @patch('BTL.views.requests.post')
    def test_gemini_failures_return_502_without_details(self, post):
        good = {'message': 'hi', 'topic': 'adhd'}
        post.side_effect = requests.Timeout('secret detail')
        with self.assertLogs('BTL.views', 'ERROR'):
            response = self.post(good)
        self.assertEqual(response.status_code, 502)
        self.assertNotIn('secret', response.content.decode())
        post.side_effect = None
        post.return_value.json.return_value = {'candidates': [{'finishReason': 'SAFETY'}]}
        with self.assertLogs('BTL.views', 'ERROR'):
            self.assertEqual(self.post(good).status_code, 502)

    def test_requires_post_csrf_and_a_key(self):
        self.assertEqual(self.client.get(reverse('chat_api')).status_code, 405)
        good = {'message': 'hi', 'topic': 'adhd'}
        self.assertEqual(self.post(good, Client(enforce_csrf_checks=True)).status_code, 403)
        with override_settings(GEMINI_API_KEY=''):
            self.assertEqual(self.post(good).status_code, 503)

    def test_pages_tell_the_chatbot_whether_ai_is_on(self):
        self.assertContains(self.client.get(reverse('adhd')), 'data-ai="true"')
        with override_settings(GEMINI_API_KEY=''):
            self.assertContains(self.client.get(reverse('adhd')), 'data-ai="false"')


class ProductionSettingsTests(SimpleTestCase):
    def load(self, **env):
        """Load the settings in a fresh process, as a server would."""
        base = {k: v for k, v in os.environ.items()
                if k not in ('DEBUG', 'RENDER', 'SECRET_KEY', 'ALLOWED_HOSTS', 'RENDER_EXTERNAL_HOSTNAME')}
        code = ('import json, config.settings as s; print(json.dumps('
                '[s.DEBUG, s.SECRET_KEY, s.ALLOWED_HOSTS, getattr(s, "SESSION_COOKIE_SECURE", False)]))')
        return subprocess.run([sys.executable, '-c', code], cwd=settings.BASE_DIR, env={**base, **env},
                              capture_output=True, text=True)

    def test_render_is_locked_down(self):
        result = self.load(RENDER='true', SECRET_KEY='s3cret', RENDER_EXTERNAL_HOSTNAME='btl.onrender.com',
                           ALLOWED_HOSTS='example.org, www.example.org')
        self.assertEqual(json.loads(result.stdout),
                         [False, 's3cret', ['btl.onrender.com', 'example.org', 'www.example.org'], True])

    def test_production_refuses_to_start_without_a_secret_key(self):
        for env in ({'RENDER': 'true'}, {'DEBUG': 'false'}):
            result = self.load(**env)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('SECRET_KEY', result.stderr)

    def test_local_development_needs_no_setup(self):
        self.assertTrue(json.loads(self.load().stdout)[0])

    def test_photos_are_served_with_debug_off(self):
        self.assertFalse(settings.DEBUG)
        response = self.client.get('/media/doctors/mounir.jpg')
        self.assertEqual(response.status_code, 200)
        response.close()
        self.assertEqual(self.client.get('/media/../db.sqlite3').status_code, 400)
