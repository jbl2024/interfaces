"""Local-only tests for the Substack export tool (tools/substack_export.py).

The exporter is deliberately network-free and credential-free (Substack's
terms prohibit automated publishing), so these tests need no third-party
package and make no API calls.
"""
import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]

from tools import substack_export


class SubstackExportTests(unittest.TestCase):
    def test_imports_without_any_third_party_package(self):
        self.assertNotIn('substack', sys.modules)
        self.assertTrue(hasattr(substack_export, 'build_payload'))

    def test_payload_mapping_for_every_essay(self):
        site = 'https://example.test'
        for slug in substack_export.list_slugs(ROOT):
            with self.subTest(slug=slug):
                payload = substack_export.build_payload(ROOT, slug, site)
                self.assertEqual(payload['slug'], slug)
                self.assertTrue(payload['title'])
                self.assertTrue(payload['subtitle'])
                body = payload['body']
                # No relative URLs or raw HTML blocks survive the mapping.
                self.assertNotIn('../', body)
                self.assertNotRegex(body, r'<figure\b|<div\b|</div>|<p class="note"')
                self.assertNotIn('src="../', body)
                self.assertIn(f'{site}/', body)
                # Hero is the first image; canonical footer points at the article page.
                self.assertTrue(body.startswith('!['))
                self.assertIn(f'{site}/journal/{payload["published"]}-{slug}.html', body)
                self.assertIn('## ', body)

    def test_figures_become_markdown_images(self):
        payload = substack_export.build_payload(ROOT, 'dark-mode', 'https://example.test')
        self.assertIn('https://example.test/assets/journal/2026-12-12-dark-mode/atom-one-dark-palette.png',
                      payload['body'])
        self.assertIn('Atom One Dark: charcoal and a restrained range of syntax colours.', payload['body'])

    def test_export_writes_md_meta_and_assets(self):
        with tempfile.TemporaryDirectory() as tmp:
            payload, copied = substack_export.export(ROOT, 'dark-mode', tmp, 'https://example.test')
            md = (Path(tmp) / 'dark-mode.md').read_text()
            meta = json.loads((Path(tmp) / 'dark-mode.meta.json').read_text())
            self.assertEqual(md, payload['body'])
            self.assertEqual(meta['title'], payload['title'])
            self.assertEqual(meta['canonicalUrl'], payload['canonical'])
            self.assertIn('dark-mode-hero.webp', copied)
            for name in copied:
                self.assertTrue((Path(tmp) / 'dark-mode-assets' / name).is_file(), name)

    def test_main_lists_and_exports_without_network(self):
        import io
        from contextlib import redirect_stdout
        out = io.StringIO()
        with redirect_stdout(out):
            code = substack_export.main(['--list'])
        self.assertEqual(code, 0)
        self.assertIn('dark-mode', out.getvalue())
        # No args: help plus the exportable essay list.
        out = io.StringIO()
        with redirect_stdout(out):
            code = substack_export.main([])
        self.assertEqual(code, 0)
        self.assertIn('usage:', out.getvalue())
        self.assertIn('Exportable essays', out.getvalue())
        for slug in substack_export.list_slugs(ROOT):
            self.assertIn(slug, out.getvalue())
        with tempfile.TemporaryDirectory() as tmp:
            out = io.StringIO()
            with redirect_stdout(out):
                code = substack_export.main(['dark-mode', '--out', tmp, '--site', 'https://example.test'])
            self.assertEqual(code, 0)
            self.assertIn('no network call', out.getvalue())
            self.assertTrue((Path(tmp) / 'dark-mode.md').is_file())

    def test_stays_out_of_the_shipped_build(self):
        # No optional dependency is locked; the exporter is excluded from the Docker context.
        self.assertNotIn('substack', (ROOT / 'pyproject.toml').read_text())
        self.assertNotIn('python-substack', (ROOT / 'uv.lock').read_text())
        self.assertIn('tools/substack_export.py', (ROOT / '.dockerignore').read_text())
        self.assertIn('/substack-export/', (ROOT / '.gitignore').read_text())


if __name__ == '__main__':
    unittest.main()
