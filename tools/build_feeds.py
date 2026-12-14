"""Static RSS 2.0 and Atom feeds for the publication."""
from datetime import datetime, timezone
from email.utils import format_datetime
from html import escape, unescape
import re
from urllib.parse import urljoin
from xml.etree import ElementTree as ET

BASE = 'https://interfaces.apps.jbl2024.com/'
AUTHOR = 'Jérôme Blondon'
ATOM = 'http://www.w3.org/2005/Atom'
SECTIONS = {
    '': ('Interfaces', '', 'Journal essays and design monographs.'),
    'journal/': ('Interfaces — Journal', 'journal.html', 'Full essays from the Journal.'),
    'styles/': ('Interfaces — Collection', 'collections.html', 'Design monographs and working specimens.'),
}


def discovery(route, feeds):
    prefix = '../' if '/' in route else ''
    links = []
    primary = ('journal/' if route.startswith(('journal/', 'journal.', 'journal-page-'))
               else 'styles/' if route.startswith('styles/') or route in ('styles.html', 'collections.html')
               else '')
    for path in sorted(SECTIONS, key=lambda section: section != primary):
        title = SECTIONS[path][0]
        if path + "feed.xml" not in feeds:
            continue
        for filename, kind in [('feed.xml', 'rss'), ('atom.xml', 'atom')]:
            links.append(f'<link rel="alternate" type="application/{kind}+xml" '
                         f'title="{title} ({kind.upper()})" href="{prefix}{path}{filename}">')
    return '\n'.join(links)


def journal_entry(entry, html):
    url = BASE + entry['url']

    def absolute(match):
        target = urljoin(url, unescape(match[3]))
        return f'{match[1]}={match[2]}{escape(target)}{match[2]}'

    body = re.sub(r"""\b(href|src)=(["'])(.*?)\2""", absolute, html)
    return dict(title=entry['title'], url=url, published=entry['published'],
                updated=entry['published'], category=entry['category'], body=body)


def style_entry(meta, apps):
    key = meta['id']
    url = f'{BASE}styles/{key}.html'
    links = ' · '.join(f'<a href="{BASE}showroom/{app}-{key}.html">{escape(label)}</a>'
                       for app, (label, _) in apps.items())
    body = (f'<p>{escape(meta["family"])} · {escape(meta["era"])}</p>'
            f'<p>{escape(meta["cardDescription"])}</p>'
            f'<img src="{BASE}assets/previews/pulse-{key}.png" alt="Pulse in {escape(meta["name"])}">'
            f'<p>{escape(meta["intro"])}</p>'
            f'<h2><a href="{url}#origins-context-1">Origins &amp; context</a></h2>'
            f'<p>{escape(meta["origin"])}</p><p><a href="{url}">Read the monograph</a></p>'
            f'<p>{links}</p>')
    return dict(title=meta['name'], url=url, published=meta['published'],
                updated=max(meta['published'], meta['revision']), category=meta['family'], body=body)


def tag(parent, name, text=None, **attrs):
    ET.SubElement(parent, name, attrs).text = text


def rss_date(day):
    return format_datetime(datetime.fromisoformat(day).replace(tzinfo=timezone.utc), usegmt=True)


def rss(path, items):
    title, home, description = SECTIONS[path]
    root = ET.Element('rss', version='2.0', attrib={'xmlns:atom': ATOM, 'xmlns:dc': 'http://purl.org/dc/elements/1.1/'})
    channel = ET.SubElement(root, 'channel')
    tag(channel, 'title', title)
    tag(channel, 'link', BASE + home)
    tag(channel, 'description', description)
    tag(channel, 'language', 'en')
    tag(channel, 'atom:link', rel='self', href=BASE + path + 'feed.xml', type='application/rss+xml')
    tag(channel, 'lastBuildDate', rss_date(items[0]['updated']))
    for row in items:
        item = ET.SubElement(channel, 'item')
        tag(item, 'title', row['title'])
        tag(item, 'link', row['url'])
        tag(item, 'guid', row['url'], isPermaLink='true')
        tag(item, 'pubDate', rss_date(row['published']))
        tag(item, 'atom:updated', row['updated'] + 'T00:00:00Z')
        tag(item, 'dc:creator', AUTHOR)
        tag(item, 'category', row['category'])
        tag(item, 'description', row['body'])
    return root


def atom(path, items):
    title, home, description = SECTIONS[path]
    root = ET.Element('feed', xmlns=ATOM, attrib={'xml:lang': 'en'})
    tag(root, 'title', title)
    tag(root, 'subtitle', description)
    tag(root, 'id', BASE + path + 'atom.xml')
    tag(root, 'link', rel='self', href=BASE + path + 'atom.xml')
    tag(root, 'link', rel='alternate', href=BASE + home)
    tag(root, 'updated', items[0]['updated'] + 'T00:00:00Z')
    tag(ET.SubElement(root, 'author'), 'name', AUTHOR)
    for row in items:
        item = ET.SubElement(root, 'entry')
        tag(item, 'title', row['title'])
        tag(item, 'id', row['url'])
        tag(item, 'link', href=row['url'])
        for field in ('published', 'updated'):
            tag(item, field, row[field] + 'T00:00:00Z')
        tag(item, 'category', term=row['category'])
        tag(item, 'content', row['body'], type='html')
    return root


def generate(journal, styles):
    outputs = {}
    for path, items in [('', journal + styles), ('journal/', journal), ('styles/', styles)]:
        if not items:
            continue
        items = sorted(items, key=lambda row: (row['updated'], row['published']), reverse=True)
        for filename, render in [('feed.xml', rss), ('atom.xml', atom)]:
            root = render(path, items)
            ET.indent(root)
            outputs[path + filename] = ET.tostring(root, encoding='unicode', xml_declaration=True) + '\n'
    return outputs
