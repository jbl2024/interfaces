"""Static discovery metadata shared by publication and specimen pages."""
from html import escape, unescape
import json
import os
import re
from xml.sax.saxutils import escape as xml_escape

if __package__:
    from .build_feeds import AUTHOR, BASE
else:
    from build_feeds import AUTHOR, BASE


def indexnow_key():
    key = os.environ.get('INDEXNOW_KEY', '')
    if key and not re.fullmatch('[a-f0-9]{32}', key):
        raise ValueError('INDEXNOW_KEY must contain 32 lowercase hexadecimal characters')
    return key


def add_verification(outputs):
    """Apply deployment settings only to the local publication, never to snapshots."""
    google = os.environ.get('GOOGLE_SITE_VERIFICATION', '')
    if google:
        if not re.fullmatch('[a-zA-Z0-9_-]+', google):
            raise ValueError('Invalid GOOGLE_SITE_VERIFICATION')
        charset = '<meta charset="utf-8">'
        tag = f'<meta name="google-site-verification" content="{google}" />'
        outputs['index.html'] = outputs['index.html'].replace(charset, charset + '\n' + tag, 1)
    if key := indexnow_key():
        outputs[key + '.txt'] = key


def canonical_path(route):
    return '' if route == 'index.html' else route


def add_metadata(page, route, *, article=None, image=None, description=None):
    """Emit one canonical identity regardless of query parameters or hosting path."""
    if route.startswith('showroom/component-') or route == 'search.html':
        return page.replace('</head>', '<meta name="robots" content="noindex,follow">\n</head>', 1)

    url = BASE + canonical_path(route)
    title = unescape(re.search(r'<title>(.*?)</title>', page, re.S)[1])
    tags = []
    if description is None:
        description = unescape(re.search(r'<meta name="description" content="([^"]+)"', page)[1])
    else:
        tags.append(f'<meta name="description" content="{escape(description)}">')
    tags.extend([f'<link rel="canonical" href="{url}">',
                 '<meta name="robots" content="max-image-preview:large">'])
    social = {'og:site_name': 'Interfaces', 'og:url': url, 'og:title': title,
              'og:type': 'article' if article else 'website', 'og:description': description}
    schema = None
    if route == 'index.html':
        schema = {'@type': 'WebSite', 'name': 'Interfaces', 'url': url, 'inLanguage': 'en',
                  'description': description}
    if article:
        schema = {'@type': 'Article', 'headline': article['title'], 'description': description,
                  'mainEntityOfPage': url, 'inLanguage': 'en', 'articleSection': article['category'],
                  'author': {'@type': 'Person', 'name': AUTHOR, 'url': BASE + 'about.html'},
                  'datePublished': article['published']}
        social['article:published_time'] = article['published']
        if article.get('updated'):
            schema['dateModified'] = article['updated']
            social['article:modified_time'] = article['updated']
    if image:
        social['og:image'] = BASE + image
        if schema:
            schema['image'] = BASE + image
    tags.extend(f'<meta property="{key}" content="{escape(value)}">' for key, value in social.items())
    card = 'summary_large_image' if image else 'summary'
    tags.append(f'<meta name="twitter:card" content="{card}">')
    if schema:
        # Keep author-supplied text inside the JSON data block, even for </script>.
        data = json.dumps({'@context': 'https://schema.org', **schema}, ensure_ascii=False)
        tags.append('<script type="application/ld+json">' + data.replace('<', r'\u003c') + '</script>')
    return page.replace('</head>', '\n' + '\n'.join(tags) + '\n</head>', 1)


def specimen_pages(root, styles, apps):
    tasks = {
        'pulse': 'Switch temperature units and compare electricity readings on a fictional dashboard.',
        'daily': 'Browse a fictional newspaper, filter by section and save stories.',
        'archive': 'Search a fictional library, sort records and inspect a document.',
        'system': 'Try twelve interactive examples, including form validation, dialogs and sortable tables.',
    }
    names = {style['id']: style['name'] for style in styles}
    for path in (root / 'showroom').glob('*.html'):
        page = path.read_text()
        if not page:
            continue
        route = 'showroom/' + path.name
        app, key = path.stem.split('-', 1)
        if app == 'component':
            yield route, add_metadata(page, route)
        else:
            yield route, add_metadata(page, route, image=f'assets/previews/{path.stem}.png',
                                      description=f'{names[key]} in {apps[app][0]}. {tasks[app]}')


def sitemap_entries(outputs):
    """Use editorial dates only. File mtimes change with each clean checkout."""
    for route, page in sorted(outputs.items()):
        if not route.endswith('.html') or 'name="robots" content="noindex' in page:
            continue
        if route == '404.html':
            continue
        dates = re.findall(r'<meta property="article:(?:modified|published)_time" content="([\d-]+)"', page)
        yield canonical_path(route), max(dates, default=None)


def sitemap(outputs, base=BASE):
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path, date in sitemap_entries(outputs):
        stamp = f'<lastmod>{date}</lastmod>' if date else ''
        lines.append(f'  <url><loc>{xml_escape(base + path)}</loc>{stamp}</url>')
    return '\n'.join(lines + ['</urlset>', ''])
