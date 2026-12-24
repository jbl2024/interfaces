"""Render journal essays from Markdown sources, like styles from content/styles.

Each essay lives at content/journal/<slug>/article.md with Obsidian-style
properties in a leading --- block. Supported scalar properties (quote values
with double quotes; published is a bare ISO date):

    title, description, lede (optional, defaults to description),
    category, published, legacy (optional alias file name),
    aliases (optional search keywords),
    hero, heroAlt, heroCaption (optional hero image in the dated asset folder)

The Markdown body is prose (headings, paragraphs, lists, links); figures,
comparison blocks and the editorial note stay as raw HTML blocks. Article
images live in assets/journal/<published>-<slug>/ and are referenced with
../assets/journal/<published>-<slug>/ paths.

tools/build_site.py calls generate() during make generate / make check:
the outputs (journal/<published>-<slug>.html pages, optional legacy refresh
aliases, the illustrated monthly index in journal.html, the two newest promoted
cards in index.html and the Journal entries of the search catalogue) are
written into dist/ only; the repo root keeps just the sources and shells. No runtime
dependency or fetch.
"""
import datetime
from collections import Counter
from itertools import groupby
from html import escape, unescape
import json
from pathlib import Path
import re
import struct

import markdown

MONTHS = ['January','February','March','April','May','June','July','August',
          'September','October','November','December']
PROPERTIES = ('title', 'description', 'lede', 'category', 'published', 'legacy',
              'aliases', 'hero', 'heroAlt', 'heroCaption')


def require(condition, message):
    if not condition:
        raise ValueError(message)


def time_tag(value):
    day = datetime.date.fromisoformat(value)
    return f'<time datetime="{value}">{day.day} {MONTHS[day.month-1]} {day.year}</time>'


def parse_frontmatter(text):
    match = re.match(r'---\n(.*?)\n---\n', text, re.S)
    require(match, 'article.md must start with a --- properties block')
    props = {}
    for line in match.group(1).split('\n'):
        if not line.strip():
            continue
        key, sep, value = line.partition(': ')
        require(sep and key in PROPERTIES, f'unknown or malformed property: {line!r}')
        require(key not in props, f'duplicate property: {key}')
        require(value, f'empty property: {key}')
        if value.startswith('"'):
            try:
                props[key] = json.loads(value)
            except json.JSONDecodeError as exc:
                raise ValueError(f'malformed quoted property {key}: {line!r} ({exc})') from exc
        else:
            props[key] = value
    return props, text[match.end():]


def image_size(path):
    data = path.read_bytes()[:32]
    if data[:8] == b'\x89PNG\r\n\x1a\n':
        return struct.unpack('>II', data[16:24])
    if data[:4] == b'RIFF' and data[8:12] == b'WEBP':
        chunk = data[12:16]
        if chunk == b'VP8X':
            return (int.from_bytes(data[24:27], 'little') + 1,
                    int.from_bytes(data[27:30], 'little') + 1)
        if chunk == b'VP8L':
            bits = int.from_bytes(data[21:25], 'little')
            return (bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1
        if chunk == b'VP8 ':
            return (int.from_bytes(data[26:28], 'little') & 0x3FFF,
                    int.from_bytes(data[28:30], 'little') & 0x3FFF)
    raise ValueError(f'unsupported image format: {path.name}')


def render_page(root, template, slug, props, body):
    for key in ('title', 'description', 'category', 'published'):
        require(props.get(key), f'{slug}: missing {key}')
    date = datetime.date.fromisoformat(props['published'])
    published = props['published']
    url = f'journal/{published}-{slug}.html'
    asset_prefix = f'../assets/journal/{published}-{slug}/'
    assets = root / 'assets/journal' / f'{published}-{slug}'
    stylesheet = ''
    if (assets / 'article.css').is_file():
        stylesheet = f'<link rel="stylesheet" href="{asset_prefix}article.css">\n'
    hero = ''
    dimensions = None
    if props.get('hero'):
        require(re.fullmatch(r'[a-z0-9][a-z0-9.-]*', props['hero']),
                f'{slug}: invalid hero file name')
        for key in ('heroAlt', 'heroCaption'):
            require(props.get(key), f'{slug}: hero needs {key}')
        asset = assets / props['hero']
        require(asset.is_file(), f'{slug}: missing hero asset assets/journal/{published}-{slug}/{props["hero"]}')
        dimensions = image_size(asset)
        width, height = dimensions
        hero = (f'<figure class="article-hero"><img src="{asset_prefix}{props["hero"]}" '
                f'width="{width}" height="{height}" alt="{escape(props["heroAlt"], quote=True)}" '
                f'fetchpriority="high"><figcaption>{escape(props["heroCaption"])}</figcaption></figure>')
    body_html = markdown.markdown(body, extensions=['attr_list'])
    require('<h1' not in body_html, f'{slug}: body must not contain an h1')
    for ref in re.findall(r'(?:src|href)="([^"]+)"', body_html):
        if ref.startswith('../assets/journal/'):
            require(ref.startswith(asset_prefix),
                    f'{slug}: asset outside its dated folder: {ref}')
    # Template.substitute inserts mapping values verbatim (it does not rescan
    # them), so values need no $ escaping; only the template text may use $$.
    page = template.substitute(
        title=escape(props['title']),
        description=escape(props['description'], quote=True),
        lede=escape(props.get('lede') or props['description']),
        category=escape(props['category']),
        published=published,
        date_label=f'{date.day} {MONTHS[date.month-1]} {date.year}',
        slug=slug, stylesheet=stylesheet,
        hero=hero, body=body_html)
    # Only the rendered essay body, without template navigation or link targets.
    # Keep punctuation adjacent to linked and emphasised words in excerpts.
    text = re.sub(r'</?(?:a|em|strong|code|span|i|b)\b[^>]*>', '', body_html)
    text = unescape(re.sub(r'<[^>]+>', ' ', text))
    feed_html = f'<p>{escape(props.get("lede") or props["description"])}</p>{hero}{body_html}'
    return url, page, ' '.join(text.split()), dimensions, feed_html


def home_card(item):
    props, entry, url = item['props'], item['entry'], item['url']
    image = ''
    if props.get('hero'):
        src = f'assets/journal/{entry["published"]}-{entry["slug"]}/{props["hero"]}'
        image = (f'<a class="hero-image" href="{url}"><img src="{src}" '
                 f'alt="{escape(props["heroAlt"], quote=True)}"></a>')
    return (f'<article class="journal-card">{image}'
            f'<p class="eyebrow">{escape(props["category"])} · {time_tag(entry["published"])}</p>'
            f'<h3><a href="{url}">{escape(entry["title"])}</a></h3>'
            f'<p class="dek">{escape(entry["description"])}</p></article>')


PAGE_SIZE = 12


def index_entry(entry, eager):
    day = datetime.date.fromisoformat(entry['published'])
    image = ''
    if entry.get('thumbnail'):
        width, height = entry['dimensions']
        loading = 'eager' if eager else 'lazy'
        image = (f'<img src="{entry["thumbnail"]}" alt="{escape(entry["heroAlt"], quote=True)}" '
                 f'width="{width}" '
                 f'height="{height}" loading="{loading}">')
    return f'''<article class="journal-entry">
  <a href="{entry['url']}" aria-labelledby="essay-{entry['slug']}">
    {image}
    <div>
      <p class="journal-meta"><time datetime="{day}">{day.day} {MONTHS[day.month - 1]}</time> · {escape(entry['category'])}</p>
      <h3 id="essay-{entry['slug']}">{escape(entry['title'])}</h3>
      <p class="journal-description">{escape(entry['description'])}</p>
    </div>
  </a>
</article>'''


def index_url(number):
    return 'journal.html' if number == 1 else f'journal-page-{number}.html'


def pagination(number, total):
    last = (total + PAGE_SIZE - 1) // PAGE_SIZE
    start = (number - 1) * PAGE_SIZE
    links = ['<nav class="journal-pagination" aria-label="Journal pages">',
             f'<p>Showing {start + 1}–{min(start + PAGE_SIZE, total)} of {total} essays</p>']
    if number > 1:
        links.append(f'<a href="{index_url(number - 1)}">← Previous</a>')
    for page in range(1, last + 1):
        if page == number:
            links.append(f'<span aria-current="page">{page}</span>')
        else:
            links.append(f'<a href="{index_url(page)}">{page}</a>')
    if number < last:
        links.append(f'<a href="{index_url(number + 1)}">Next →</a>')
    return '\n'.join(links + ['</nav>'])


def index_pages(shell, entries):
    marker = '<!-- journal-months -->'
    require(shell.count(marker) == 1, 'journal.html needs one journal-months marker')
    counts = Counter(entry['published'][:7] for entry in entries)
    for start in range(0, len(entries), PAGE_SIZE):
        number = start // PAGE_SIZE + 1
        rows = []
        eager = True
        batch = entries[start:start + PAGE_SIZE]
        for month, articles in groupby(batch, key=lambda e: e['published'][:7]):
            year, month_number = month.split('-')
            count = counts[month]
            label = 'essay' if count == 1 else 'essays'
            rows.append(f'<section class="journal-month" aria-labelledby="journal-{month}">')
            rows.append(f'<h2 id="journal-{month}">{MONTHS[int(month_number) - 1]} {year}'
                        f'<span>{count} {label}</span></h2>')
            for entry in articles:
                rows.append(index_entry(entry, eager))
                if entry.get('thumbnail'):
                    eager = False
            rows.append('</section>')
        if len(entries) > PAGE_SIZE:
            rows.append(pagination(number, len(entries)))
        page = shell.replace(marker, '\n'.join(rows))
        if number > 1:
            page = page.replace('<title>Journal', f'<title>Journal, page {number}')
        yield index_url(number), page


def generate(root, template, *, feed_bodies=None):
    """Return (outputs, search entries) for every essay in content/journal/."""
    folders = root / 'content/journal'
    if not folders.is_dir():
        # Miniature checkouts (tests) without journal sources get no journal
        # outputs. Nothing journal-related is committed at the root anymore, so a
        # missing directory is only visible as absent dist/journal pages.
        return {}, []
    pages = []
    used_urls = set()
    for folder in sorted(p for p in folders.iterdir() if p.is_dir()):
        slug = folder.name
        require(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug),
                f'invalid journal slug: {slug}')
        source = folder / 'article.md'
        require(source.is_file(), f'{slug}: missing article.md')
        props, body = parse_frontmatter(source.read_text())
        url, page, text, dimensions, feed_html = render_page(root, template, slug, props, body)
        if feed_bodies is not None:
            feed_bodies[url] = feed_html
        require(url not in used_urls, f'{slug}: duplicate page URL {url}')
        used_urls.add(url)
        entry = dict(title=props['title'], kind='Journal', type='article',
                     category=props['category'], text=text,
                     description=props['description'], url=url,
                     published=props['published'], slug=slug)
        if props.get('hero'):
            entry['thumbnail'] = f'assets/journal/{props["published"]}-{slug}/{props["hero"]}'
        alias_url = alias = None
        if props.get('legacy'):
            require(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*\.html', props['legacy']),
                    f'{slug}: invalid legacy alias {props["legacy"]}')
            filename = Path(url).name
            alias = page.replace('</head>',
                f'<meta name="journal-alias" content="{filename}">'
                f'<meta name="robots" content="noindex,follow">'
                f'<meta http-equiv="refresh" content="0;url={filename}"></head>', 1)
            alias_url = f'journal/{props["legacy"]}'
            require(alias_url not in used_urls,
                    f'{slug}: legacy alias {alias_url} collides with another essay URL')
            used_urls.add(alias_url)
            entry['legacyUrl'] = alias_url
        if props.get('aliases'):
            entry['aliases'] = props['aliases']
        pages.append(dict(props=props, url=url, page=page, dimensions=dimensions,
                          alias_url=alias_url, alias=alias, entry=entry))
    require(pages, 'content/journal/ has no essays')
    # Newest first; stable slug order within one date.
    pages.sort(key=lambda item: item['entry']['slug'])
    pages.sort(key=lambda item: item['entry']['published'], reverse=True)
    outputs = {}
    entries = []
    for item in pages:
        outputs[item['url']] = item['page']
        if item['alias_url']:
            outputs[item['alias_url']] = item['alias']
        entries.append(item['entry'])
    index_entries = [dict(item['entry'], dimensions=item['dimensions'],
                          heroAlt=item['props'].get('heroAlt')) for item in pages]
    outputs.update(index_pages((root / 'journal.html').read_text(), index_entries))
    home = root / 'index.html'
    src = home.read_text()
    require('<div class="home-journal">' in src, 'index.html is missing the <div class="home-journal"> promotion region')
    start = src.index('<div class="home-journal">') + len('<div class="home-journal">')
    end = src.index('</div>', start)
    promoted = '\n'.join(home_card(item) for item in pages[:2])
    outputs['index.html'] = src[:start] + '\n' + promoted + '\n' + src[end:]
    return outputs, entries
