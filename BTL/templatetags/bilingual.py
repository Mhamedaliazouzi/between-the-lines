from django import template
from django.utils.html import format_html

register = template.Library()


@register.simple_tag
def t(en, ar):
    """Both languages go in the page, the stylesheet shows the one matching <html lang>."""
    return format_html('<span class="en-text" lang="en">{}</span><span class="ar-text" lang="ar">{}</span>', en, ar)
