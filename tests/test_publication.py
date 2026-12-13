"""Regression checks for the monograph publishing workflow (make test)."""
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
import unittest

from tools import build_site
from tools.dev_server import revision


ROOT = build_site.ROOT
SWISS = ROOT / 'content/styles/swiss'


class PublicationTests(unittest.TestCase):
    def test_swiss_order_and_metadata(self):
        outputs = build_site.generate()
        catalog = json.loads(outputs['assets/catalog.js'].split(' = ', 1)[1].rstrip(';\n'))
        for style in catalog['styles']:
            key = style['id']
            with self.subTest(style=key):
                page = outputs[f'styles/{key}.html']
                markers = ['class="mono-meta"', 'class="plates-grid"', 'class="preview"',
                           'class="contents-rail"', 'class="article-copy"']
                offsets = [page.index(marker) for marker in markers]
                self.assertEqual(offsets, sorted(offsets))
                self.assertEqual(page.count('<figure>'), 4)
                self.assertIn(f'pulse-{key}.html?embed=1" loading="lazy"', page)
                self.assertNotIn('<dd>—</dd>', page)
                self.assertEqual(re.findall(r'background:(#[a-fA-F0-9]+)', page), style['colors'])
                meters = re.findall(r'<meter .*?value="(\d+)".*?>(\d+)</meter> (\d+)', page)
                self.assertEqual(meters, [(str(n),)*3 for n in style['dna'].values()])

    def test_invalid_inputs(self):
        metadata = json.loads((SWISS / 'metadata.json').read_text())
        for field, invalid in [('colors', ['red']), ('dna', dict(metadata['dna'], structure=101)),
                               ('guidance', [['one cell']]), ('name', '')]:
            with self.subTest(field=field), self.assertRaises(ValueError):
                build_site.validate(dict(metadata, **{field: invalid}), 'swiss')
        article = (SWISS / 'article.md').read_text()
        with self.assertRaisesRegex(ValueError, 'sections'):
            build_site.article(article.replace('## Philosophy', '## Missing'), metadata)

    def test_build_from_sources_and_watch_inputs(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            # A miniature checkout with no pre-existing generated pages or JS.
            for path in [*ROOT.glob('templates/*.tmpl'), *SWISS.glob('*')]:
                dest = root / path.relative_to(ROOT)
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(path.read_bytes())
            catalog = json.loads((ROOT / 'content/catalog.json').read_text())
            catalog['order'] = ['swiss']
            (root / 'content/catalog.json').write_text(json.dumps(catalog))
            source = root / 'content/styles/swiss/article.md'
            source.write_text(source.read_text().replace('editorial.html', 'swiss.html')
                              .replace('terminal.html', 'swiss.html'))
            for name in [*build_site.PUBLIC_FILES, 'docs/styles/swiss.md', 'docs/classification.md',
                         'assets/site.css', 'assets/favicon.svg', 'assets/site.js', 'assets/routes.js',
                         *(p.name for p in ROOT.glob('*.html'))]:
                dest = root / name
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.touch()
            (root / 'assets/previews').mkdir()
            (root / 'showroom').mkdir()
            for app in catalog['apps']:
                preview = Path(f'assets/previews/{app}-swiss.png')
                (root / preview).write_bytes((ROOT / preview).read_bytes())
                (root / f'showroom/{app}-swiss.html').touch()
            before = revision(root)
            build_site.build(root)
            self.assertEqual(before, revision(root))
            dist = root / 'dist'
            self.assertFalse((dist / 'content').exists())
            self.assertFalse((dist / 'templates').exists())
            self.assertTrue((dist / 'assets/catalog.js').exists())
            self.assertFalse((root / 'styles').exists())
            source.write_text('Revised introduction.\n\n' + source.read_text())
            self.assertNotEqual(before, revision(root))
            build_site.build(root)
            self.assertIn('Revised introduction.', (dist / 'styles/swiss.html').read_text())
            build_site.build(root, update=True)
            build_site.build(root, check=True)
            # Generated pages are never written to the repo root; only the
            # committed catalogue snapshot is refreshed and checked.
            self.assertFalse((root / 'styles').exists())
            self.assertFalse((root / 'journal').exists())
            (root / 'assets/catalog.js').write_text('outdated')
            with self.assertRaisesRegex(ValueError, 'Stale outputs'):
                build_site.build(root, check=True)
            self.assertEqual((root / 'assets/catalog.js').read_text(), 'outdated')

    def test_generated_pages_live_only_in_dist(self):
        self.assertFalse((ROOT / 'styles').exists())
        self.assertFalse((ROOT / 'journal').exists())
        outputs = build_site.generate()
        self.assertIn('styles/swiss.html', outputs)
        self.assertIn('assets/catalog.js', outputs)
        journals = [k for k in outputs if k.startswith('journal/')]
        self.assertTrue(any(k.endswith('.html') for k in journals))
