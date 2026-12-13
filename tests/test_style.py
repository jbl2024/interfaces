"""Design scaffolding stays private until explicit registration."""
import json
import re
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from tools import style


class DesignCommandTests(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        for filename in ['content/styles/swiss/article.md', 'docs/styles/swiss.md', 'content/catalog.json']:
            path = self.root / filename
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes((style.ROOT / filename).read_bytes())
        self.catalog = style.read(self.root / 'content/catalog.json')

    def test_isolated_draft(self):
        key = 'sample-design'
        style.new_style(self.root, key, 'Example & Co', self.catalog)
        draft = self.root / 'drafts' / key
        meta = json.loads((draft / 'metadata.json').read_text())
        self.assertEqual(meta['name'], 'Example & Co')
        self.assertTrue(all(n is None for n in meta['dna'].values()))
        self.assertIn('## Digital translation', (draft / 'article.md').read_text())
        self.assertIn('## Components', (draft / 'guide.md').read_text())
        self.assertIn('body.sample-design', (draft / 'style.css').read_text())
        self.assertFalse((self.root / 'content/styles' / key).exists())
        self.assertEqual(style.read(self.root / 'content/catalog.json'), self.catalog)
        with self.assertRaises(ValueError):
            style.new_style(self.root, key, 'Overwrite', self.catalog)

    def test_invalid_or_taken_ids(self):
        (self.root / 'assets').mkdir()
        (self.root / 'assets/site.css').touch()
        for key in ('swiss', 'site', 'all', '../escape', '', 'Has Spaces', 'a--b', 'app.css'):
            with self.subTest(key=key), self.assertRaises(ValueError):
                style.new_style(self.root, key, 'Example', self.catalog)
        self.assertFalse((self.root / 'drafts').exists())

    def test_draft_sources_stage_into_src_tree(self):
        # prepare() stages the draft's style.css (and optional renderer.js) under
        # src/styles/<id>/; the public assets/<id>.css snapshot is assembled by the
        # build, not copied directly.
        key = 'sample-design'
        style.new_style(self.root, key, 'Example', self.catalog)
        draft = self.root / 'drafts' / key
        (draft / 'renderer.js').write_text('/* renderer */\n')
        stage = self.root / 'stage'
        stage.mkdir()
        (stage / 'src').mkdir()
        for rel in ['assets/study-profiles.js', 'templates/specimen.html.tmpl',
                    'content/catalog.json']:
            dest = stage / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes((style.ROOT / rel).read_bytes())
        shutil.copytree(style.ROOT / 'showroom', stage / 'showroom')
        style.prepare(stage, draft, key, self.catalog, register=False)
        self.assertTrue((stage / f'src/styles/{key}/style.css').is_file())
        self.assertTrue((stage / f'src/styles/{key}/renderer.js').is_file())
        self.assertFalse((stage / f'assets/{key}.css').exists())
        # src/ is part of the staged checkout and of the applied changes.
        self.assertIn(f'src/styles/{key}/style.css',
                      [p.relative_to(stage).as_posix() for p in style.checkout_files(stage)])

    def test_concurrent_edit_prevents_copy(self):
        stage = self.root / 'stage'
        stage.mkdir()
        (stage / 'sitemap.xml').write_text('new')
        (self.root / 'sitemap.xml').write_text('local edit')
        with self.assertRaisesRegex(ValueError, 'changed during staging'):
            style.apply_changes(self.root, stage, {})
        self.assertEqual((self.root / 'sitemap.xml').read_text(), 'local edit')
