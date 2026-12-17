"""Static collection integrity checks; no external test dependencies."""

from html.parser import HTMLParser
import json
import re
from pathlib import Path
import unittest
from urllib.parse import parse_qs, quote_plus, unquote, urlsplit
import xml.etree.ElementTree as ET

from tools import build_site, make_sitemap

ROOT = Path(__file__).resolve().parents[1]
CATALOG = json.loads((ROOT / 'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
# Generated pages (styles/, journal/) are built into dist/ only; tests read
# them from the generator. Root holds sources and hand-maintained shells.
OUTPUTS = build_site.generate(ROOT)


def all_pages():
    pages = {p.relative_to(ROOT).as_posix(): p.read_text()
             for p in ROOT.rglob('*.html') if 'dist' not in p.parts}
    pages.update({k: v for k, v in OUTPUTS.items() if k.endswith('.html')})
    return pages


def editorial_pages():
    """Root shells plus generated styles/ and journal/ pages (no showroom)."""
    pages = {p.relative_to(ROOT).as_posix(): p.read_text() for p in ROOT.glob('*.html')}
    pages.update({k: v for k, v in OUTPUTS.items() if k.endswith('.html') and not k.startswith('showroom/')})
    return pages


class Elements(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.elements = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))


class CollectionTests(unittest.TestCase):
    def test_system_pages_use_their_existing_gutters(self):
        for style in ('swiss', 'brutal', 'terminal', 'skeuo'):
            page = (ROOT / f'showroom/system-{style}.html').read_text()
            main = next(attrs for tag, attrs in Elements(page).elements
                        if tag == 'main' and attrs.get('id') == 'app')
            self.assertIn('wrap', main.get('class', '').split(), style)

    def test_monographs_include_a_source_beyond_wikipedia(self):
        # This checks coverage only. Editors still need to verify the evidence.
        for style in CATALOG['styles']:
            hosts = {urlsplit(url).hostname for _, url in style['sources']}
            self.assertTrue(any(host and host != 'wikipedia.org' and
                                not host.endswith('.wikipedia.org') for host in hosts),
                            style['id'])

    def test_inline_monograph_links(self):
        for style in CATALOG['styles']:
            key = style['id']
            with self.subTest(style=key):
                article = OUTPUTS[f'styles/{key}.html'].split('class="article-copy">')[1]
                body, related = article.split('<h2 id="related-languages-')
                links = [a['href'] for tag, a in Elements(body).elements if tag == 'a']
                sources = {url.split('#')[0] for _, url in style['sources']}
                citations = {url.split('#')[0] for url in links if url.startswith('https://')}
                self.assertTrue(citations)
                self.assertLessEqual(citations, sources)
                for app in CATALOG['apps']:
                    self.assertIn(f'../showroom/{app}-{key}.html', [urlsplit(u).path for u in links])
                targets = []
                for tag, attrs in Elements(related.split('<h2 id="references-')[0]).elements:
                    if tag != 'a' or not attrs['href'].startswith('../laboratory.html?'):
                        continue
                    params = parse_qs(urlsplit(attrs['href']).query)
                    self.assertEqual(params['left'], [key])
                    self.assertIn(params['app'][0], CATALOG['apps'])
                    targets.extend(params['right'])
                self.assertCountEqual(targets, style['related'])

    def test_timeline_order(self):
        page = OUTPUTS['timeline.html']
        rows = re.findall(r'<article class="timeline-row" id="style-([^"]+)">', page)
        styles = CATALOG['styles']
        dated = sorted((s for s in styles if s['date'] is not None),
                       key=lambda s: (s['date'], s['name'].casefold()))
        self.assertEqual(rows[:len(dated)], [s['id'] for s in dated])
        self.assertCountEqual(rows, [s['id'] for s in styles])
        self.assertNotIn('Reference tradition / contemporary interpretation', page)
        self.assertLess(page.index('Beyond chronology'), page.index('Original Interfaces studies'))

    def test_metadata_destinations(self):
        for style in CATALOG['styles']:
            key = style['id']
            mono = OUTPUTS[f'styles/{key}.html']
            meta = mono.split('class="mono-meta">')[1].split('</dl>')[0]
            links = [attrs['href'] for tag, attrs in Elements(meta).elements if tag == 'a']
            self.assertEqual(links, [
                '../styles.html?kind=' + quote_plus(style['kind']),
                '../timeline.html#style-' + key,
                '../styles.html?family=' + quote_plus(style['family']),
                *('../styles.html?collection=' + quote_plus(c) for c in style['collections']),
            ], key)
            self.assertEqual(OUTPUTS['timeline.html'].count(f'id="style-{key}"'), 1)

    def test_inventory_and_profiles(self):
        styles = CATALOG['styles']
        self.assertEqual([s['id'] for s in styles], json.loads((ROOT / 'content/catalog.json').read_text())['order'])
        self.assertEqual(len({s['id'] for s in styles}), len(styles))
        profiles = json.loads((ROOT / 'assets/study-profiles.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
        self.assertEqual(set(profiles), {s['id'] for s in styles[6:]})
        for style in styles:
            with self.subTest(style=style['id']):
                ident = style['id']
                self.assertEqual(len(style['dna']), 7)
                self.assertTrue(all(isinstance(n, int) and 0 <= n <= 100 for n in style['dna'].values()))
                self.assertTrue(style['collections'])
                for app in ['pulse', 'daily', 'archive', 'system', 'component']:
                    self.assertTrue((ROOT / f'showroom/{app}-{ident}.html').is_file())
                doc = (ROOT / f'docs/styles/{ident}.md').read_text()
                heads = re.findall(r'^## (.+)$', doc, re.M)
                self.assertEqual(heads, ['Overview', 'Design tokens', 'Typography',
                    'Layout and composition', 'Components', 'States and feedback',
                    'Colour variants (dark/light)', 'Motion', 'Accessibility',
                    'Principles', 'Visual grammar', 'Interaction', 'Do and do not',
                    'Application translations', 'Limitations', 'Implementation acceptance',
                    'Visual DNA', 'Sources'], ident)
                ET.parse(ROOT / f'assets/{ident}.svg')
                source = OUTPUTS[f'styles/{ident}.html']
                for _, url in style['sources']:
                    self.assertIn(url.replace('&', '&amp;'), source)
                elements = Elements(source).elements
                self.assertEqual(sum(tag == 'meter' for tag, _ in elements), 7)
                self.assertEqual(sum(tag == 'th' and attrs.get('scope') == 'col' for tag, attrs in elements), 2)

    def test_local_references(self):
        # Every local link must resolve either to a generated page (dist-only
        # outputs) or to a real file in the source tree.
        failures = []
        for rel, text in all_pages().items():
            base = ROOT / Path(rel).parent
            for tag, attrs in Elements(text).elements:
                for key in ['href', 'src']:
                    url = attrs.get(key)
                    if not url:
                        continue
                    parsed = urlsplit(url)
                    if parsed.scheme or parsed.netloc or not parsed.path:
                        continue
                    target = (base / unquote(parsed.path)).resolve().relative_to(ROOT).as_posix()
                    if target not in OUTPUTS and not (ROOT / target).is_file():
                        failures.append((rel, url))
        self.assertEqual(failures, [])

    def test_review_revision_assets(self):
        # Four-door navigation model on every editorial page.
        for rel, src in editorial_pages().items():
            for label in ['Home', 'Collection', 'Showroom', 'Compare', 'Journal', 'Search']:
                self.assertIn(f'>{label}</a>', src, msg=rel)
        # DNA governance metadata.
        self.assertEqual(CATALOG['dnaMeta']['status'], 'provisional')
        self.assertEqual(CATALOG['dnaMeta']['version'], 1)
        self.assertEqual(len(CATALOG['dnaMeta']['anchors']), 5)
        # Contact-sheet previews exist and are referenced everywhere they are needed.
        sheet = (ROOT / 'showroom.html').read_text()
        for style in CATALOG['styles']:
            for app in ['pulse', 'daily', 'archive', 'system']:
                rel = f'assets/previews/{app}-{style["id"]}.png'
                self.assertTrue((ROOT / rel).is_file(), rel)
                self.assertIn(rel, sheet)
                fallback = (ROOT / f'showroom/{app}-{style["id"]}.html').read_text()
                self.assertIn(f'../{rel}', fallback)
        # Specimen pages load the catalogue (prev/next style navigation) and disable inner scrolling on the showroom stage.
        for style in CATALOG['styles']:
            for app in ['pulse', 'daily', 'archive', 'system', 'component']:
                page_src = (ROOT / f'showroom/{app}-{style["id"]}.html').read_text()
                self.assertIn('../assets/catalog.js', page_src)
        self.assertIn('scrolling="no"', (ROOT / 'showroom.html').read_text())
        # Fonts: stylesheet, files, per-style metadata and page links.
        fonts_css = (ROOT / 'assets/fonts/fonts.css').read_text()
        self.assertGreaterEqual(fonts_css.count('@font-face'), 50)
        for url in re.findall(r"src:url\('([^']+)'\)", fonts_css):
            self.assertTrue((ROOT / 'assets/fonts' / url).is_file(), url)
        self.assertTrue((ROOT / 'assets/fonts/README.md').is_file())
        for style in CATALOG['styles']:
            self.assertIn('fonts', style)
            if style['id'] == 'atari-st':
                self.assertEqual(style['fonts']['body'], 'PulseRaster')
                self.assertIn('font-family:PulseRaster;src:url(data:font/woff2;base64,', OUTPUTS['assets/atari-st.css'])
            else:
                self.assertIn(style['fonts']['body'] or 'system', ['system'] + re.findall(r"font-family:'([^']+)'", fonts_css) + ['VT323'])
            page_src = (ROOT / f'showroom/pulse-{style["id"]}.html').read_text()
            self.assertIn('../assets/fonts/fonts.css', page_src)
        # Monograph live-specimen frames are scroll-free.
        for style in CATALOG['styles']:
            mono = OUTPUTS[f'styles/{style["id"]}.html']
            self.assertIn('scrolling="no"', mono)
            self.assertIn('../assets/site.js', mono)
            # clickable breadcrumb: Collection -> catalogue, label -> filtered catalogue
            crumb = re.search(r'<p class="eyebrow">(.*?)</p>', mono).group(1)
            links = re.findall(r'<a href="([^"]+)">([^<]+)</a>', crumb)
            self.assertEqual(len(links), 2, style['id'])
            self.assertEqual(links[0], ('../styles.html', 'Collection'))
            self.assertRegex(links[1][0], r'^\.\./styles\.html\?(family|collection)=')
        # Showroom stage rail + inspect; catalogue presets/sort/csv; lab A/B toggle; monograph experience/revision.
        showroom = (ROOT / 'showroom.html').read_text()
        self.assertIn('id="rail-track"', showroom)
        self.assertIn('id="style-inspect"', showroom)
        styles_page = (ROOT / 'styles.html').read_text()
        self.assertIn('data-preset="dense-mono"', styles_page)
        self.assertIn('id="style-sort"', styles_page)
        self.assertIn('id="dna-csv"', styles_page)
        self.assertIn('assets/previews/pulse-swiss.png', styles_page)
        lab = (ROOT / 'laboratory.html').read_text()
        self.assertIn('id="view-left"', lab)
        for style in CATALOG['styles'][:5] + CATALOG['styles'][-5:]:
            mono = OUTPUTS[f'styles/{style["id"]}.html']
            self.assertIn(f'previews/pulse-{style["id"]}.png', mono)
            self.assertIn('Revision', mono)
        # Specimen frames lazy-mount via data-src.
        spec = (ROOT / 'specimens.html').read_text()
        self.assertIn('data-src="showroom/component-swiss.html', spec)
        # Host-level metadata.
        self.assertTrue((ROOT / '404.html').is_file())
        self.assertIn('sitemap.xml', (ROOT / 'robots.txt').read_text())
        sitemap = (ROOT / 'sitemap.xml').read_text()
        locs = [urlsplit(loc).path.lstrip('/') for loc in re.findall(r'<loc>([^<]+)</loc>', sitemap)]
        self.assertEqual(sorted(locs), sorted(make_sitemap.routes(ROOT)))

    def test_amiga_workbench_specimen_wiring(self):
        # The Workbench 1.3 implementation: dedicated stylesheet assembled from
        # src/styles/amiga/, linked by every amiga specimen shell, and dedicated
        # renderers owned by src/styles/amiga/renderer.js and dispatched through
        # the assembled apps.js snapshot.
        renderer = (ROOT / 'src/styles/amiga/renderer.js').read_text()
        for fn in ['amigaPulse', 'amigaArchive', 'amigaDaily', 'amigaSystem']:
            self.assertIsNotNone(re.search(rf'^(?:function|const) {fn}\b', renderer, re.M), fn)
        self.assertTrue((ROOT / 'assets/amiga.css').is_file())
        self.assertEqual((ROOT / 'assets/amiga.css').read_text(),
                         (ROOT / 'src/styles/amiga/style.css').read_text())
        for page in ['pulse-amiga.html', 'daily-amiga.html', 'archive-amiga.html',
                     'system-amiga.html', 'component-amiga.html']:
            self.assertIn('../assets/amiga.css', (ROOT / 'showroom' / page).read_text(), page)
        apps = (ROOT / 'assets/apps.js').read_text()
        for fn in ['amigaPulse', 'amigaArchive', 'amigaDaily', 'amigaSystem']:
            self.assertIn(fn, apps)

    def test_every_style_is_discoverable(self):
        expected = {s['id'] for s in CATALOG['styles']}
        cards = Elements((ROOT / 'styles.html').read_text()).elements
        self.assertEqual({a['data-style'] for tag, a in cards if tag == 'article' and 'data-style' in a}, expected)
        for filename, ids in [('showroom.html', ['style-select']), ('laboratory.html', ['left-style', 'right-style']), ('specimens.html', ['component-style'])]:
            source = (ROOT / filename).read_text()
            for ident in ids:
                section = source.split(f'<select id="{ident}">', 1)[1].split('</select>', 1)[0]
                values = {a['value'] for tag, a in Elements(section).elements if tag == 'option'}
                self.assertEqual(values - {'all'}, expected)
        collection_links = {a['href'] for tag, a in Elements((ROOT / 'collections.html').read_text()).elements if tag == 'a' and a.get('href', '').startswith('styles/') and a['href'].endswith('.html')}
        self.assertEqual(collection_links, {f'styles/{ident}.html' for ident in expected})
        search_urls = {entry['url'] for entry in CATALOG['search']}
        self.assertTrue({f'styles/{ident}.html' for ident in expected}.issubset(search_urls))


if __name__ == '__main__':
    unittest.main()
