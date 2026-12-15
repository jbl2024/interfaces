"""Static checks for the UX implementation guide's navigation contracts.

Covers stage 02 (canonical routes), stage 03 (URL state, return context) and
stage 05 (universal specimen navigation) without a browser. Run with
`python3 -m unittest discover tests`.
"""

from html.parser import HTMLParser
import json
import re
import shutil
import subprocess
from pathlib import Path
import tempfile
import unittest
from urllib.parse import unquote, urlsplit

from tools import build_site

ROOT = Path(__file__).resolve().parents[1]
CATALOG = json.loads((ROOT / 'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
STYLE_IDS = [s['id'] for s in CATALOG['styles']]
APPS = ['pulse', 'daily', 'archive', 'system']
# Generated pages (styles/, journal/) are built into dist/ only; tests read
# them from the generator. Root holds sources and hand-maintained shells.
OUTPUTS = build_site.generate(ROOT)


def all_pages():
    pages = {p.relative_to(ROOT).as_posix(): p.read_text()
             for p in ROOT.rglob('*.html') if 'dist' not in p.parts}
    pages.update({k: v for k, v in OUTPUTS.items() if k.endswith('.html')})
    return pages


class Elements(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.elements = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))


def links_and_refs(text):
    out = []
    for tag, attrs in Elements(text).elements:
        for key in ['href', 'src']:
            if attrs.get(key):
                out.append((tag, attrs[key]))
    return out


class RouteHelperTests(unittest.TestCase):
    """Execute assets/catalog.js helpers in node when available."""

    def setUp(self):
        self.node = shutil.which('node')
        if not self.node:
            self.skipTest('node not available')

    def run_js(self, code):
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
            f.write("global.window={};const fs=require('fs');"
                    "eval(fs.readFileSync(process.argv[2],'utf8'));"
                    "eval(fs.readFileSync(process.argv[3],'utf8'));\n" + code)
            path = f.name
        proc = subprocess.run([self.node, path, str(ROOT / 'assets/catalog.js'), str(ROOT / 'assets/routes.js')],
                              capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        return proc.stdout

    def test_helpers(self):
        out = self.run_js("""
const R=window.InterfacesRoutes;
const assert=(c,m)=>{if(!c)throw new Error(m)};
assert(R.appIds.join(',')==='pulse,daily,archive,system','app ids');
assert(R.specimenPath('pulse','memphis')==='showroom/pulse-memphis.html','specimenPath');
assert(R.specimenPath('pulse','nope')===null,'unknown style rejected');
assert(R.monographPath('swiss')==='styles/swiss.html','monographPath');
assert(R.comparisonPath({app:'pulse',left:'memphis',right:'isotype'})==='laboratory.html?app=pulse&left=memphis&right=isotype','comparisonPath');
assert(R.comparisonPath({app:'bogus',left:'memphis'})===null,'unknown app rejected');
assert(R.sanitizeReturn('showroom.html?app=archive&collection=Forgotten+Computers')==='showroom.html?app=archive&collection=Forgotten+Computers','return kept');
assert(R.sanitizeReturn('styles.html?q=swiss&family=Modernism')==='styles.html?q=swiss&family=Modernism','styles return kept');
assert(R.sanitizeReturn('https://evil.example/showroom.html?app=pulse')==='showroom.html?app=pulse','origin stripped');
assert(R.sanitizeReturn('//evil.example/x')===null,'protocol-relative rejected');
assert(R.sanitizeReturn('javascript:alert(1)')===null,'javascript rejected');
assert(R.sanitizeReturn('laboratory.html?app=pulse')===null,'non-browse route rejected');
assert(R.sanitizeReturn('showroom.html?app=pulse&tracking=1')==='showroom.html?app=pulse','unknown keys stripped');
assert(R.sanitizeReturn('showroom.html?app=pulse&return=showroom.html')=== 'showroom.html?app=pulse','no nested return');
assert(R.withReturn('showroom/pulse-memphis.html','showroom.html?app=pulse').includes('return=showroom.html%3Fapp%3Dpulse'),'withReturn');
console.log('OK');
""")
        self.assertIn('OK', out)


class NavigationContractTests(unittest.TestCase):
    def test_no_stale_counts(self):
        for rel, text in all_pages().items():
            for stale in ['83 styles', '84 styles', '83 design', '84 design', '332 ', '336 ']:
                self.assertNotIn(stale, text, f'{stale!r} in {rel}')

    def test_showroom_cards_have_open_and_compare(self):
        sheet = (ROOT / 'showroom.html').read_text()
        cards = re.findall(r'<article class="sheet-card" data-style="([^"]+)".*?</article>', sheet, re.S)
        self.assertEqual(len(cards), len(STYLE_IDS) * len(APPS))
        for m in re.finditer(r'<article class="sheet-card" data-style="([^"]+)"[^>]*data-search="[^"]*"[^>]*>(.*?)</article>', sheet, re.S):
            style, body = m.group(1), m.group(2)
            # find the app of the enclosing section
            section = sheet[:m.start()].rsplit('data-app-section="', 1)[1].split('"', 1)[0]
            self.assertIn(f'class="sheet-thumb" href="showroom/{section}-{style}.html"', body, (section, style))
            self.assertIn(f'href="laboratory.html?app={section}&amp;left={style}"', body, (section, style))

    def test_lab_panes_use_embed_mode(self):
        lab = (ROOT / 'laboratory.html').read_text()
        frames = [a for t, a in Elements(lab).elements if t == 'iframe']
        self.assertEqual(len(frames), 2)
        self.assertIn('embed=1', lab)

    def test_specimen_noscript_fallback_nav(self):
        for app in APPS + ['component']:
            for sid in STYLE_IDS[:6] + STYLE_IDS[-6:]:
                src = (ROOT / f'showroom/{app}-{sid}.html').read_text()
                self.assertIn('spec-nav-static', src, f'{app}-{sid}')
                self.assertIn('rel="prev"', src)
                self.assertIn('rel="next"', src)

    def test_no_unsafe_return_in_static_links(self):
        for rel, text in all_pages().items():
            for _, url in links_and_refs(text):
                if 'return=' in url:
                    parsed = urlsplit(url)
                    self.assertFalse(parsed.scheme or parsed.netloc, (rel, url))
                    self.assertNotIn('javascript', url.lower())

    def test_monographs_visual_first(self):
        # Stage 06: specimen plates must precede the article in document order.
        for sid in STYLE_IDS:
            src = OUTPUTS[f'styles/{sid}.html']
            plates = src.find('specimen-plates')
            article = src.find('article-copy')
            self.assertGreater(plates, -1, sid)
            self.assertGreater(article, plates, sid)
            for app in APPS:
                self.assertIn(f'previews/{app}-{sid}.png', src, (sid, app))
                self.assertIn(f'../showroom/{app}-{sid}.html', src, (sid, app))
            self.assertIn(f'../laboratory.html?app=pulse&amp;left={sid}"', src, sid)
            self.assertIn(f'../docs/styles/{sid}.md', src, sid)

    def test_publication_pages_have_layout_mode(self):
        browse = ['index.html', 'styles.html', 'showroom.html', 'collections.html',
                  'timeline.html', 'search.html', 'specimens.html', 'journal.html']
        for name in browse:
            body = re.search(r'<body[^>]*class="([^"]*)"', (ROOT / name).read_text()).group(1)
            self.assertIn('browse', body, name)
        lab = (ROOT / 'laboratory.html').read_text()
        self.assertIn('workspace', re.search(r'<body[^>]*class="([^"]*)"', lab).group(1))
        reading = [rel for rel in OUTPUTS if rel.endswith('.html') and rel.startswith(('styles/', 'journal/'))]
        for rel in reading + ['about.html', 'feeds.html']:
            body = re.search(r'<body[^>]*class="([^"]*)"', OUTPUTS.get(rel) or (ROOT / rel).read_text()).group(1)
            self.assertIn('reading', body, rel)

    def test_lab_toolbar_contract(self):
        lab = (ROOT / 'laboratory.html').read_text()
        for id_ in ['lab-app', 'left-style', 'right-style', 'lab-width', 'lab-scenario',
                    'sync', 'lab-swap', 'lab-reset', 'share', 'view-both', 'view-left', 'view-right',
                    'overlay', 'accent', 'reset-token', 'export-token', 'lab-status', 'left-frame', 'right-frame']:
            self.assertIn(f'id="{id_}"', lab, id_)
        self.assertIn('Advanced inspection', lab)
        self.assertIn('Synchronisation forwards subsequent actions', lab)
        # primary selects in the first toolbar row
        primary = lab.split('lab-toolbar-primary', 1)[1].split('</div>', 1)[0]
        for id_ in ['lab-app', 'left-style', 'right-style']:
            self.assertIn(f'id="{id_}"', primary, id_)

    def test_publication_header_matches_home(self):
        def header(src):
            match = re.search(r'<header class="publication-header">.*?</header>', src, re.S)
            self.assertIsNotNone(match)
            return match.group().replace('href="../', 'href="').replace(' aria-current="page"', '')

        home = header(OUTPUTS['index.html'])
        self.assertIn(f'{len(STYLE_IDS)} design languages', home)
        for route, src in OUTPUTS.items():
            if route.endswith('.html') and not route.startswith('showroom/'):
                self.assertEqual(header(src), home, route)

    def test_shared_navigation(self):
        destinations = ['index.html', 'styles.html', 'showroom.html',
                        'laboratory.html', 'journal.html', 'search.html']
        for route, src in OUTPUTS.items():
            if not route.endswith('.html') or route.startswith('showroom/'):
                continue
            with self.subTest(route=route):
                menus = re.findall(r'<nav class="nav" aria-label="Primary navigation">(.*?)</nav>', src, re.S)
                self.assertEqual(len(menus), 1)
                elements = Elements(menus[0]).elements
                links = [attrs for tag, attrs in elements if tag == 'a']
                prefix = '../' if '/' in route else ''
                self.assertEqual([link['href'] for link in links], [prefix + d for d in destinations])
                current = [link['href'] for link in links if link.get('aria-current') == 'page']
                section = route.split('/')[0] + '.html' if prefix else route
                if re.fullmatch(r'journal-page-\d+\.html', route):
                    section = 'journal.html'
                self.assertEqual(current, [prefix + section] if section in destinations else [])
                self.assertIn('class="nav-search"', menus[0])
                self.assertIn('aria-hidden="true"', menus[0])


class PreviewInventoryTests(unittest.TestCase):
    """Stage 08: real captures, correct dimensions, non-blank, referenced."""

    def test_previews_exist_dimensions_nonblank(self):
        import os, struct
        prev = ROOT / 'assets/previews'
        for app in APPS:
            for sid in STYLE_IDS:
                f = prev / f'{app}-{sid}.png'
                self.assertTrue(f.is_file(), str(f))
                data = f.read_bytes()
                self.assertEqual(data[:8], b'\x89PNG\r\n\x1a\n', str(f))
                w, h = struct.unpack('>II', data[16:24])
                if app == 'pulse':
                    self.assertEqual(w, 800, str(f))
                    self.assertGreaterEqual(h, 500, str(f))
                else:
                    self.assertEqual((w, h), (800, 1250), str(f))
                self.assertGreater(len(data), 10000, f'{f} looks blank/empty')
        manifest = __import__('json').loads((prev / 'manifest.json').read_text())
        self.assertEqual(manifest['captured'], len(STYLE_IDS) * len(APPS))
        self.assertEqual(manifest['viewport'], [1280, 2000])


if __name__ == '__main__':
    unittest.main()
