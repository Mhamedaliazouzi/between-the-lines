// Run with: node --test tests/chatbot.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const read = name => readFileSync(new URL(`../BTL/static/js/${name}.js`, import.meta.url), 'utf8');

const window = {};
const context = vm.createContext({ window, document: { addEventListener() {} } });
for (const name of ['chatbot-base', 'general-chatbot', 'adhd-chatbot', 'anxiety-chatbot', 'autism-chatbot']) {
    vm.runInContext(read(name), context);
}
const { isCrisis, findQuestion, findIntent } = window.chatbotLogic;

for (const topic of ['adhd', 'anxiety', 'autism']) {
    const configs = window.chatbotConfigs;

    test(`${topic}: every suggested question reaches its own answer, typed or clicked`, () => {
        for (const lang of ['en', 'ar']) assert.ok(configs[topic].greeting[lang]);
        for (const intent of [...configs[topic].intents, ...configs.general.intents]) {
            for (const lang of ['en', 'ar']) {
                assert.ok(intent.answer[lang]);
                if (!intent.question) continue;
                assert.equal(findQuestion(intent.question[lang]), intent);
                assert.equal(findIntent(intent.question[lang], topic), intent, intent.question[lang]);
                assert.equal(isCrisis(intent.question[lang]), false);
            }
        }
    });

    test(`${topic}: unrelated text has no canned answer, greetings do`, () => {
        for (const text of ['what is the weather', 'pizza', 'this is nothing', 'ما حالة الطقس']) {
            assert.equal(findIntent(text, topic), undefined, text);
        }
        for (const text of ['Hi!', 'thank you', 'مرحبا', 'شكراً']) assert.ok(findIntent(text, topic), text);
    });
}

test('free-text variations reach the right answer', () => {
    const cases = {
        adhd: { 'can it be managed with medicine?': 'treatment', 'is my child just hyperactive? signs?': 'symptoms',
            'where do I find a support group': 'groups', 'ما أعراضه': 'symptoms', 'هل يوجد دواء': 'treatment' },
        anxiety: { 'why do I have this': 'causes', 'how do I cope at parties': 'overcome', 'therapy options': 'treatment',
            'she is scared of phone calls, how can I help': 'overcome' },
        autism: { 'how do I help my son': 'supporting', 'loud noises overwhelm her': 'sensory',
            'he hates changes in routine': 'routine', 'support groups near me': 'groups',
            'he cannot sleep at night': 'sleep', 'ابني لا ينام': 'sleep', 'kids at school tease him': 'bullying',
            'ابنتي تتعرض للتنمر': 'bullying', 'هل الهاتف مضر': 'screens', 'نوبات هلع': 'panic' },
    };
    for (const [topic, questions] of Object.entries(cases)) {
        for (const [text, id] of Object.entries(questions)) assert.equal(findIntent(text, topic)?.id, id, text);
    }
});

test('a question about another topic is answered from that topic', () => {
    const { adhd, autism, anxiety } = window.chatbotConfigs;
    assert.ok(autism.intents.includes(findIntent('what are the signs of autism?', 'adhd')));
    assert.ok(adhd.intents.includes(findIntent('ما هي علاجات فرط الحركة', 'autism')));
    assert.ok(anxiety.intents.includes(findIntent('symptoms of anxiety', 'adhd')));
    assert.equal(findIntent('tell me about autism', 'adhd').answer.en, autism.intents.at(-1).answer.en);
});

test('crisis messages are recognised in both languages', () => {
    for (const text of ['I want to kill myself', 'i don’t want to live anymore', 'my son is self-harming',
        'she talks about suicide', 'he is hurting himself', 'أريد أن أموت', 'أفكر في الانتحار', 'ابني يؤذي نفسه', 'نحب نموت',
        "j'ai envie de mourir", 'n7eb nmout']) {
        assert.equal(isCrisis(text), true, text);
    }
    for (const text of ['How is ADHD treated?', 'he cut his hair himself', 'كيف أساعد ابني']) {
        assert.equal(isCrisis(text), false, text);
    }
});
