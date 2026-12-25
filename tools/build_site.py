"""Publish the static site. Only the Markdown sources require a build dependency."""
import argparse
from datetime import date
from hashlib import sha256
from html import escape, unescape
import json
from pathlib import Path
import re
import shutil
import struct
from string import Template
from urllib.parse import quote_plus, unquote, urlsplit

import markdown

try:
    import build_feeds
    import build_metadata
    import build_journal
    import build_specimens
except ImportError:
    from tools import build_feeds
    from tools import build_metadata
    from tools import build_journal
    from tools import build_specimens

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_DIRS = ('assets', 'docs', 'showroom')
# Generated pages (styles/, journal/) are built into dist/ only; the deployed
# site is served from dist/ by Docker/nginx. The catalogue and the specimen
# snapshots assembled from src/ (tools/build_specimens.py) are committed at the
# repo root so a fresh checkout opens standalone specimens without a build.
COMMITTED_OUTPUTS = ('assets/catalog.js', 'sitemap.xml')
PUBLIC_FILES = ('README.md', 'AGENTS.md', 'LICENSE.txt', 'robots.txt',)
# Hand-maintained publication stylesheets (not specimen snapshots).
PUBLICATION_CSS = frozenset({'site', 'navigation', 'home', 'journal-index', 'search'})
DIMENSIONS = {
    'structure': 'Structural rigidity', 'ornament': 'Ornamentation',
    'density': 'Information density', 'material': 'Physical materiality',
    'expression': 'Visual expressiveness', 'geometry': 'Geometric abstraction',
    'colour': 'Chromatic richness',
}
SECTIONS = {
    'Origins & context': 'origin', 'Philosophy': 'philosophy',
    'Visual grammar': 'grammar', 'Interaction grammar': 'interaction',
    'Digital translation': 'translation', 'Strengths & limitations': 'strength',
    'Do & do not': None, 'Visual DNA': None, 'Related languages': None,
    'References & further reading': None,
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def plain(fragment):
    return ' '.join(unescape(re.sub('<[^>]+>', '', fragment)).split())


def validate(meta, key):
    require(meta['id'] == key, 'metadata id differs from directory')
    for field in ('name', 'tag', 'kind', 'family', 'era', 'cardDescription', 'density',
                  'collections', 'fonts', 'guidance', 'colors'):
        require(meta.get(field), f'missing {field}')
    require(isinstance(meta['collections'], list) and all(isinstance(c, str) and c.strip()
            for c in meta['collections']), 'invalid collections')
    require(isinstance(meta['aliases'], (str, list)), 'missing search aliases')
    require(meta['date'] is None or (type(meta['date']) is int and 1000 <= meta['date'] <= 9999),
            'expected a four-digit reference year or null')
    require(set(meta['dna']) == set(DIMENSIONS) and
            all(type(n) is int and 0 <= n <= 100 for n in meta['dna'].values()),
            'expected seven integer DNA scores in 0–100')
    require(all(re.fullmatch('#[a-fA-F0-9]{6}', c) for c in meta['colors']), 'invalid palette')
    require(all(isinstance(row, list) and len(row) == 2 and
                all(isinstance(cell, str) and cell.strip() for cell in row)
                for row in meta['guidance']), 'invalid guidance pair')
    date.fromisoformat(meta['published'])
    date.fromisoformat(meta['revision'])


def tables(meta):
    rows = ''.join(f'<tr><td>{escape(a)}</td><td>{escape(b)}</td></tr>'
                   for a, b in meta['guidance'])
    guidance = ('<table class="matrix guidance-table" aria-labelledby="practice-guidance">'
                '<thead><tr><th scope="col">Do</th><th scope="col">Do not</th></tr></thead>'
                f'<tbody>{rows}</tbody></table>')
    meters = []
    for key, label in DIMENSIONS.items():
        score = meta['dna'][key]
        meters.append(f'<tr><th scope="row">{label}</th><td><meter min="0" max="100" '
                      f'value="{score}" aria-label="{label}: {score} out of 100">'
                      f'{score}</meter> {score}</td></tr>')
    review = meta.get('_review', {})
    status = {'rescored': 'Rescored by the editors, pending independent review',
              'reviewed': 'Independently reviewed'}.get(review.get('status'), 'Provisional')
    dna = (f'<p class="compact status"><strong>{status}.</strong> Subjective assessment of these specimens on a scale of '
           '0–100. Scores describe this interpretation. See the '
           '<a href="../docs/classification.md">assessment rubric</a> for review status and limits.</p>'
           '<table class="matrix dna-table"><tbody>' + ''.join(meters) + '</tbody></table>')
    return {'Do & do not': guidance, 'Visual DNA': dna}


def article(source, meta):
    """Use explicit Markdown anchors so old deep links survive title edits."""
    body = markdown.markdown(source, extensions=['attr_list'], output_format='html')
    headings = list(re.finditer(r'<h2 id="([a-z0-9-]+)">(.*?)</h2>', body))
    titles = [plain(h[2]) for h in headings]
    require([t for t in titles if t in SECTIONS] == list(SECTIONS)
            and body.count('<h2') == len(headings), 'missing, repeated or out-of-order sections')
    require(headings[titles.index('Do & do not')][1] == 'practice-guidance',
            'keep the practice-guidance anchor for the guidance table')
    intro = body[:headings[0].start()]
    require(plain(intro), 'missing introduction')
    meta['intro'] = plain(intro)
    fragments = [intro]
    generated = tables(meta)
    for i, heading in enumerate(headings):
        title = titles[i]
        end = headings[i + 1].start() if i + 1 < len(headings) else len(body)
        section = body[heading.end():end]
        if SECTIONS.get(title):
            paragraph = re.search('<p>(.*?)</p>', section, re.S)
            require(paragraph and plain(paragraph[1]), f'missing prose in {title}')
            meta[SECTIONS[title]] = plain(paragraph[1])
        if title == 'Related languages':
            meta['related'] = re.findall(r'href="([a-z0-9-]+)\.html"', section)
            require(meta['related'], 'missing related styles')
        if title == 'References & further reading':
            meta['sources'] = [[plain(label), unescape(url)] for url, label in
                               re.findall(r'<a href="(https?://[^"]+)">(.*?)</a>', section)]
            require(meta['sources'], 'missing references')
        fragments.extend([heading[0], generated.get(title, ''), section])
    # Existing anchored subheadings such as the cinema references belong in the rail.
    contents = '\n'.join(f'<li><a href="#{anchor}">{escape(plain(title))}</a></li>'
                         for anchor, title in re.findall(r'<h[23] id="([a-z0-9-]+)">(.*?)</h[23]>', body))
    return ''.join(fragments), contents


def render(root, templates, meta, source, apps, number):
    key = meta['id']
    body, contents = article(source, meta)
    plates = []
    for app, (label, _) in apps.items():
        path = root / f'assets/previews/{app}-{key}.png'
        with path.open('rb') as image:
            header = image.read(24)
            require(len(header) == 24 and header.startswith(b'\x89PNG\r\n\x1a\n'),
                    f'invalid preview {path.name}')
            width, height = struct.unpack('>II', header[16:])
        plates.append(templates['plate'].substitute(
            app=app, id=key, name=escape(meta['name']), label=escape(label),
            width=width, height=height, action='Open reference' if app == 'system' else 'Open specimen'))
    palette = ''.join(f'<span class="swatch"><i style="background:{c}"></i>{c}</span>'
                      for c in meta['colors'])
    fields = {k: escape(meta[k]) for k in ('id', 'name', 'kind', 'era', 'family', 'tag', 'intro')}
    day = date.fromisoformat(meta['revision'])
    return templates['monograph'].substitute(
        fields, number=f'{number:02}',
        page_title=escape(meta.pop('pageTitle', meta['name'] + ' — Interfaces')),
        description=escape(f"{meta['name']} — {meta['cardDescription']} Explore the history, design principles and working specimens."),
        family_query=quote_plus(meta['family']), kind_query=quote_plus(meta['kind']),
        collections=', '.join(
            f'<a href="../styles.html?collection={quote_plus(name)}">{escape(name)}</a>'
            for name in meta['collections']),
        revision=f'{day.day} {day:%B %Y}', plates=''.join(plates),
        contents=contents, article=body, palette=palette)


def search_entries(meta, apps):
    key, name = meta['id'], meta['name']
    descriptions = meta.get('searchDescriptions', {})
    yield dict(title=name, kind='Style', type='style', styleId=key,
               description=descriptions.get('style', meta['tag']),
               url=f'styles/{key}.html', aliases=meta['aliases'])
    for app, (label, _) in apps.items():
        system = app == 'system'
        entry = dict(title=f'{label} / {name}', kind='Design System' if system else 'Application',
                     type='design-system' if system else 'application', styleId=key, applicationId=app,
                     url=f'showroom/{app}-{key}.html')
        # Shared translations describe the whole suite, not a match for each specimen.
        text = descriptions.get(app)
        if text and all(text != descriptions.get(other) and apps[other][0] not in text
                        for other in apps if other != app):
            entry['description'] = text
        if 'applicationAliases' in meta:
            entry['aliases'] = meta['applicationAliases']
        yield entry


def render_header(template, route, count, applications):
    section = Path(route).parent.name
    prefix = '../' if section else ''
    current = {'styles': 'styles.html', 'journal': 'journal.html'}.get(section, route)
    if re.fullmatch(r'journal-page-\d+\.html', route):
        current = 'journal.html'
    header = template.substitute(prefix=prefix, count=count, applications=applications).strip()
    href = f'<a href="{prefix}{current}"'
    return header.replace(href, f'{href} aria-current="page"')


def timeline(styles):
    bands = [
        (1900, 'Before 1900 · Print and craft'),
        (1950, '1900–1949 · Modernism and the avant-garde'),
        (1970, '1950–1969 · Systems, industry and information'),
        (1990, '1970–1989 · Personal computing and graphical interfaces'),
        (2000, '1990–1999 · Desktop computing and the web'),
        (2010, '2000–2009 · Digital materiality'),
        (2020, '2010–2019 · Mobile interfaces and design systems'),
        (10000, '2020–present · Contemporary interfaces'),
    ]
    groups = {title: [] for _, title in bands}
    groups['Beyond chronology'] = []
    groups['Original Interfaces studies'] = []
    for item in sorted(styles, key=lambda row: (row['date'] or 10000, row['name'].casefold())):
        if item['date'] is None:
            title = 'Original Interfaces studies' if item['kind'] == 'Original study' else 'Beyond chronology'
        else:
            title = next(title for end, title in bands if item['date'] < end)
        key = item['id']
        label = item['family'] if item['kind'] == 'Original study' else item['era']
        groups[title].append(
            f'<article class="timeline-row" id="style-{key}"><span class="meta">{escape(label)}</span>'
            f'<div><p class="meta">{escape(item["kind"])}</p>'
            f'<h3><a href="styles/{key}.html">{escape(item["name"])}</a></h3>'
            f'<p>{escape(item["tag"])}</p></div></article>')
    return '\n'.join(f'<section class="timeline-band"><h2>{title}</h2>{"".join(rows)}</section>'
                     for title, rows in groups.items() if rows)


def pulse_thumbnails(root, outputs):
    """Share WebP copies of large captures across the three discovery grids."""
    attributes = {}

    def thumbnail(match):
        src = match['src']
        if src in attributes:
            return match['tag'] + attributes[src]
        path = root / src
        if not path.is_file():
            return match[0]  # The link checker reports missing captures.
        digest = sha256(path.read_bytes()).hexdigest()[:12]
        copy = path.with_name(f'{path.stem}-{digest}.webp')
        width, height = build_journal.image_size(path)
        attrs = f' width="{width}" height="{height}"'
        if copy.is_file():
            require(build_journal.image_size(copy) == (width, height),
                    f'incorrect preview dimensions for {copy.name}')
            attrs += f' srcset="assets/previews/{copy.name}"'
        attributes[src] = attrs
        return match['tag'] + attrs

    pattern = (r'(?P<tag><img src="(?P<src>assets/previews/pulse-[a-z0-9-]+\.png)" alt="[^"]*")'
               r'(?: width="\d+" height="\d+")?')
    for route in ('index.html', 'styles.html', 'showroom.html'):
        if route in outputs:
            outputs[route] = re.sub(pattern, thumbnail, outputs[route])


def generate(root=ROOT, *, hero_mode='read'):
    templates = {p.name.split('.')[0]: Template(p.read_text())
                 for p in (root / 'templates').glob('*.html.tmpl')}
    data = json.loads((root / 'content/catalog.json').read_text())
    order = data.pop('order')
    folders = root / 'content/styles'
    require(len(order) == len(set(order)) and set(order) == {p.name for p in folders.iterdir() if p.is_dir()},
            'catalogue order must contain each style directory exactly once')
    require(list(data['apps']) == ['pulse', 'daily', 'archive', 'system'], 'unexpected app order')
    outputs = {}
    data['styles'] = []
    search = []
    style_items = []
    for number, key in enumerate(order, 1):
        try:
            require(re.fullmatch('[a-z0-9-]+', key), 'invalid style id')
            folder = folders / key
            meta = json.loads((folder / 'metadata.json').read_text())
            validate(meta, key)
            review = data.get("dnaMeta", {}).get("review", {}).get(key, {})
            meta["_review"] = review
            page = render(root, templates, meta, (folder / 'article.md').read_text(),
                          data['apps'], number)
            require(set(meta['related']) <= set(order), 'unknown related style')
            ids = re.findall(r' id="([^"]+)"', page)
            require(len(ids) == len(set(ids)), 'duplicate HTML id')
            require(set(re.findall('href="#([^"]+)"', page)) <= set(ids), 'broken fragment')
            outputs[f'styles/{key}.html'] = page
            style_items.append(build_feeds.style_entry(meta, data['apps']))
            meta.pop('_review')
            search.extend(search_entries(meta, data['apps']))
            if isinstance(meta['aliases'], str):
                meta.pop('aliases')
            meta['collection'] = meta['collections'][0]
            meta['dos'], meta['donts'] = zip(*meta.pop('guidance'))
            for field in ('applicationAliases', 'searchDescriptions'):
                meta.pop(field, None)
            data['styles'].append(meta)
        except (ValueError, KeyError, TypeError, OSError) as exc:
            raise ValueError(f'{key}: {exc}') from exc
    feed_bodies = {}
    journal_outputs, journal_search = build_journal.generate(
        root, templates['journal'], feed_bodies=feed_bodies, hero_mode=hero_mode)
    journal_items = [build_feeds.journal_entry(row, feed_bodies[row['url']]) for row in journal_search]
    feeds = build_feeds.generate(journal_items, style_items)
    outputs.update(journal_outputs)
    # Journal generation has already populated the home and Journal index shells.
    for path in root.glob('*.html'):
        if path.name not in outputs:
            outputs[path.name] = path.read_text()
    pulse_thumbnails(root, outputs)
    for route in ('index.html', 'styles.html'):
        if route in outputs:
            outputs[route] = outputs[route].replace('{{style_count}}', str(len(order)))
    if 'timeline.html' in outputs:
        outputs['timeline.html'] = outputs['timeline.html'].replace(
            '<!-- timeline -->', timeline(data['styles']))
    articles = {item['url'].removeprefix(build_feeds.BASE): item for item in style_items}
    articles.update({entry['url']: entry for entry in journal_search})
    for route, page in outputs.items():
        if '<!-- publication-header -->' in page:
            header = render_header(templates['navigation'], route, len(order),
                                   len(order) * (len(data['apps']) - 1))
            page = page.replace('<!-- publication-header -->', header)
            alias = re.search(r'<meta name="journal-alias" content="([^"]+)">', page)
            if alias:
                target = build_feeds.BASE + 'journal/' + alias[1]
                page = page.replace('</head>', f'<link rel="canonical" href="{target}"></head>', 1)
            elif route != '404.html':
                entry = articles.get(route)
                image = entry.get('thumbnail') if entry else None
                if route.startswith('styles/'):
                    image = f'assets/previews/pulse-{Path(route).stem}.png'
                elif route == 'index.html':
                    image = 'assets/previews/pulse-atompunk.png'
                page = build_metadata.add_metadata(page, route, article=entry, image=image)
                page = page.replace('</head>', build_feeds.discovery(route, feeds) + '\n</head>', 1)
            prefix = '../' if '/' in route else ''
            subscriptions = (f' · <a href="{prefix}feeds.html">Feeds</a> · '
                             f'<a href="{prefix}feed.xml">RSS</a> · <a href="{prefix}atom.xml">Atom</a>')
            outputs[route] = page.replace('</span></footer>', subscriptions + '</span></footer>')
    outputs.update(build_metadata.specimen_pages(root, data['styles'], data['apps']))
    outputs['sitemap.xml'] = build_metadata.sitemap(outputs)
    outputs.update(feeds)
    data['search'] = search + journal_search + data['search']
    require(len({row['url'] for row in data['search']}) == len(data['search']),
            'duplicate search URL')
    outputs['assets/catalog.js'] = 'window.InterfacesCatalog = ' + json.dumps(data, ensure_ascii=False) + ';\n'
    outputs.update(build_specimens.assemble(root))
    return outputs


def verify_dedicated_css(root, outputs, files):
    """Dedicated stylesheets are owned by src/styles/<id>/.

    A linked assets/<id>.css without its source, a committed snapshot left
    behind after the source was removed, or an unowned assets/*.css leftover
    are hard errors — a stale snapshot must never reach dist as a public file.
    """
    ids = set(build_specimens.catalogue_ids(root))
    bundles = set(build_specimens.CSS_BUNDLES)
    extra_sources = {Path(v).stem: k for k, v in build_specimens.EXTRA_COPIES.items()}
    linked = set()
    bodies = [body for name, body in outputs.items() if name.endswith('.html')]
    bodies += [path.read_text() for name, path in files.items() if name.endswith('.html')]
    for body in bodies:
        linked.update(re.findall(r'(?:href|src)="(?:\.\./)*assets/([a-z0-9-]+)\.css"', body))
    for stem in sorted(linked):
        if stem in ids:
            require(f'assets/{stem}.css' in outputs and (root / 'src/styles' / stem / 'style.css').is_file(),
                    f'missing source src/styles/{stem}/style.css for linked assets/{stem}.css')
        elif stem in extra_sources:
            require((root / 'src/styles' / extra_sources[stem]).is_file(),
                    f'missing source src/styles/{extra_sources[stem]} for linked assets/{stem}.css')
        else:
            require(stem in bundles or stem in PUBLICATION_CSS,
                    f'unowned linked stylesheet assets/{stem}.css')
    assets = root / 'assets'
    if assets.is_dir():
        for path in sorted(assets.glob('*.css')):
            name = path.relative_to(root).as_posix()
            if build_specimens.is_snapshot(root, name):
                require(name in outputs,
                        f'{name} is a committed snapshot but has no source in src/ '
                        f'(run make generate, or remove the file)')
            elif path.stem not in PUBLICATION_CSS:
                require(False, f'unowned stylesheet {name}: dedicated sheets are assembled '
                               f'from src/styles/<id>/style.css')


def public_files(root, exclude=frozenset()):
    paths = list(root.glob('*.html')) + [root / name for name in PUBLIC_FILES]
    for folder in PUBLIC_DIRS:
        paths.extend(p for p in (root / folder).rglob('*') if p.is_file())
    return {p.relative_to(root).as_posix(): p for p in paths
            if p.relative_to(root).as_posix() not in exclude
            and p != root / 'assets/catalog.js'
            and not any(part.startswith('.') for part in p.relative_to(root).parts)}


def write(path, content):
    if not path.exists() or path.read_text() != content:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)


def build(root=ROOT, *, check=False, update=False):
    root = root.resolve()
    hero_mode = 'check' if check else 'update' if update else 'read'
    outputs = generate(root, hero_mode=hero_mode)
    build_metadata.add_verification(outputs)
    committed = COMMITTED_OUTPUTS + tuple(sorted(
        name for name in outputs if build_specimens.is_snapshot(root, name)))
    files = public_files(root, exclude=set(outputs))
    verify_dedicated_css(root, outputs, files)
    for name in PUBLIC_FILES:
        require(files[name].is_file(), f'missing public file {name}')
    for name, body in outputs.items():
        if name.endswith('.html'):
            for url in re.findall('(?:href|src)="([^"]+)"', body):
                dest = urlsplit(unescape(url))
                if not dest.scheme and dest.path:
                    target = (root / name).parent / unquote(dest.path)
                    rel = target.resolve().relative_to(root).as_posix()
                    require(rel in outputs or rel in files, f'{name}: broken link {url}')
    if check:
        stale = [name for name in committed
                 if not (root / name).exists() or (root / name).read_text() != outputs[name]]
        require(not stale, f'Run make generate. Stale outputs: {", ".join(stale)}')
        return
    dist = root / 'dist'
    for name, content in outputs.items():
        write(dist / name, content)
        if update and name in committed:
            write(root / name, content)
    for name, src in files.items():
        dest = dist / name
        info = src.stat()
        if (not dest.exists() or dest.stat().st_mtime_ns != info.st_mtime_ns
                or dest.stat().st_size != info.st_size):
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest)
    published = files.keys() | outputs.keys()
    for path in dist.rglob('*'):
        if path.is_file() and path.relative_to(dist).as_posix() not in published:
            path.unlink()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true',
                        help='fail on outdated committed catalogue or specimen snapshots (assets/ assembled from src/)')
    parser.add_argument('--update', action='store_true', help='also refresh checked-in static outputs')
    args = parser.parse_args()
    build(check=args.check, update=args.update)
    print('Publication checked.' if args.check else 'Published dist/.')
