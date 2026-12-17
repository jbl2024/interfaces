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
        key = 'zz-test-draft'
        style.new_style(self.root, key, 'Example & Co', self.catalog)
        draft = self.root / 'drafts' / key
        meta = json.loads((draft / 'metadata.json').read_text())
        self.assertEqual(meta['name'], 'Example & Co')
        self.assertTrue(all(n is None for n in meta['dna'].values()))
        self.assertIn('## Digital translation', (draft / 'article.md').read_text())
        self.assertIn('## Components', (draft / 'guide.md').read_text())
        self.assertIn('body.zz-test-draft', (draft / 'style.css').read_text())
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
        key = 'zz-test-draft'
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


def make_buildable_root(temp):
    """A miniature but complete checkout that build_site.build() accepts."""
    from tools import build_site
    root = Path(temp)
    for path in [*style.ROOT.glob('templates/*.tmpl'),
                 *(style.ROOT / 'content/styles/swiss').glob('*'), style.ROOT / 'src',
                 style.ROOT / 'tools', style.ROOT / 'tests']:
        dest = root / path.relative_to(style.ROOT)
        dest.parent.mkdir(parents=True, exist_ok=True)
        if path.is_dir():
            shutil.copytree(path, dest, dirs_exist_ok=True)
        else:
            dest.write_bytes(path.read_bytes())
    for name in [*build_site.PUBLIC_FILES, 'docs/styles/swiss.md', 'docs/classification.md',
                 'assets/site.css', 'assets/favicon.svg', 'assets/site.js', 'assets/routes.js',
                 'assets/study-profiles.js', 'assets/search.js', 'assets/search-index.js',
                 'content/catalog.json', 'assets/navigation.css', 'assets/home.css',
                 'assets/journal-index.css', 'assets/fonts/fonts.css', 'assets/swiss.svg',
                 'assets/fonts/inter/inter-var.woff2', 'assets/fonts/archivo/archivo-var.woff2']:
        dest = root / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        src = style.ROOT / name
        if src.is_file():
            dest.write_bytes(src.read_bytes())
        else:
            dest.touch()
    # minimal root shells: indexes() inserts the draft into their selects/cards,
    # and the build link-check needs no references to pages the miniature lacks
    shells = {
        'index.html': '<!doctype html><title>mini</title><p>{{style_count}}</p>',
        'showroom.html': ('<select id="style-select"></select>'
                          + ''.join(f'<div data-app-section="{app}"></div>'
                                    for app in ('pulse', 'daily', 'archive', 'system'))
                          + '<table class="matrix"><tbody></tbody></table>'),
        'laboratory.html': '<select id="left-style"></select><select id="right-style"></select>',
        'specimens.html': '<select id="component-style"></select><div id="component-grid"></div>',
        'styles.html': ('<select><option>All</option><option>Modernism</option></select>'
                        '<div data-collection-heading="Foundations">'
                        '<article class="entry" data-style="swiss"></article></div>'
                        '<table id="dna-matrix"><tbody></tbody></table>'),
        'collections.html': ('<h2>Foundations</h2><section><ul class="collection-index">'
                             '<li><a href="styles/swiss.html">Swiss</a><span>x</span></li></ul></section>'),
        'timeline.html': '<main class="page"><!-- timeline --></main>',
    }
    for html in style.ROOT.glob('*.html'):
        (root / html.name).write_text(shells.get(html.name, ''))
    # only the registered style's sources; the rest would be orphan dirs
    shutil.rmtree(root / 'src/styles')
    shutil.copytree(style.ROOT / 'src/styles/swiss', root / 'src/styles/swiss')
    catalog = style.read(root / 'content/catalog.json')
    catalog['order'] = ['swiss']
    (root / 'content/catalog.json').write_text(json.dumps(catalog))
    source = root / 'content/styles/swiss/article.md'
    source.write_text(source.read_text().replace('editorial.html', 'swiss.html')
                      .replace('terminal.html', 'swiss.html'))
    (root / 'assets/previews').mkdir()
    (root / 'showroom').mkdir()
    for app in catalog['apps']:
        (root / f'assets/previews/{app}-swiss.png').write_bytes(
            (style.ROOT / 'assets/previews' / f'{app}-swiss.png').read_bytes())
        (root / f'showroom/{app}-swiss.html').write_bytes((style.ROOT / f'showroom/{app}-swiss.html').read_bytes())
    (root / 'showroom/component-swiss.html').write_bytes((style.ROOT / 'showroom/component-swiss.html').read_bytes())
    # The miniature catalogue has only one style, including in fallback navigation.
    for page in (root / 'showroom').glob('*.html'):
        page.write_text(re.sub(r'-(editorial|windows31)\.html', '-swiss.html', page.read_text()))
    # committed snapshots consistent with the miniature sources (as make generate would write)
    build_site.build(root, update=True)
    return root


def complete_draft(root, key, name):
    """Turn a new-style draft into a registrable one (no TODOs, valid metadata)."""
    from tools import build_site
    draft = root / 'drafts' / key
    meta = style.read(draft / 'metadata.json')
    swiss = style.read(root / 'content/styles/swiss/metadata.json')
    meta.update(name=name, cardDescription=swiss['cardDescription'], family=swiss['family'],
                kind='Study', era='2026', tag='Sample design',
                colors=['#ffffff', '#171717', '#777777', '#17468c', '#eeeeee', '#333333'],
                density=swiss['density'], collections=swiss['collections'],
                guidance=[['Do', 'Do not']], aliases=['sample'], date=1995,
                dna={k: 50 for k in build_site.DIMENSIONS}, composition='manual',
                revision='2026-12-13')
    style.save(draft / 'metadata.json', meta)
    article = (style.ROOT / 'content/styles/swiss/article.md').read_text()
    article = article.replace('editorial.html', 'swiss.html').replace('terminal.html', 'swiss.html')
    article = re.sub(r'^# .*$', f'# {name}', article, count=1, flags=re.M)
    (draft / 'article.md').write_text(article)
    guide = (style.ROOT / 'docs/styles/swiss.md').read_text()
    (draft / 'guide.md').write_text(re.sub(r'^# .*$', f'# {name}', guide, count=1, flags=re.M).replace('TODO', 'Done'))
    (draft / 'plate.svg').write_bytes((style.ROOT / 'assets/swiss.svg').read_bytes())
    (draft / 'style.css').write_text(f'body.{key} {{ --bg:#fff; --fg:#171717; }}\n')


class FakeCapture:
    """Replaces style.subprocess.run: records the stage state at capture time and
    writes valid preview PNGs; nested unittest/sitemap subprocesses succeed."""
    def __init__(self, root):
        self.root = root
        self.calls = []
        self.at_capture = {}

    def __call__(self, cmd, cwd=None, check=False, **kw):
        import subprocess as sp
        self.calls.append(cmd)
        stage = Path(cwd) if cwd else self.root
        if 'capture_previews.py' in cmd[1] if len(cmd) > 1 else False:
            pass
        if any('capture_previews.py' in str(c) for c in cmd):
            key = cmd[-1] if cmd[-1].endswith('.py') else None
            # the style id is the --styles argument value
            styles_arg = cmd[cmd.index('--styles') + 1]
            self.at_capture = {
                'apps.js': (stage / 'assets/apps.js').read_text() if (stage / 'assets/apps.js').exists() else None,
                'style.css': (stage / f'assets/{styles_arg}.css').read_text() if (stage / f'assets/{styles_arg}.css').exists() else None,
                'dist_exists': (stage / 'dist').exists(),
                'catalogue_has_key': styles_arg in style.read(stage / 'content/catalog.json')['order'],
            }
            (stage / 'assets/previews').mkdir(exist_ok=True)
            for app in json.loads((stage / 'content/catalog.json').read_text())['apps']:
                (stage / f'assets/previews/{app}-{styles_arg}.png').write_bytes(
                    (style.ROOT / f'assets/previews/{app}-swiss.png').read_bytes())
        return sp.CompletedProcess(cmd, 0)


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = make_buildable_root(self.temp.name)
        self.catalog = style.read(self.root / 'content/catalog.json')

    def test_preview_draft_captures_assembled_sources_without_full_build(self):
        from unittest import mock
        key = 'zz-test-draft'
        style.new_style(self.root, key, 'Sample Design', self.catalog)
        (self.root / 'drafts/zz-test-draft/renderer.js').write_text(
            '/* draft renderer */\nregisterStyle("zz-test-draft",{});\n')
        fake = FakeCapture(self.root)
        with mock.patch.object(style.subprocess, 'run', fake):
            style.run(self.root, 'style-previews', key)
        cap = fake.at_capture
        self.assertIsNotNone(cap['apps.js'], 'capture must see assembled apps.js')
        self.assertIn('/* draft renderer */', cap['apps.js'])
        self.assertIn('registerStyle("zz-test-draft",{});', cap['apps.js'])
        self.assertEqual(cap['style.css'], (self.root / 'drafts/zz-test-draft/style.css').read_text(),
                         'capture must see the draft CSS assembled from src/, not a stale/missing snapshot')
        self.assertFalse(cap['dist_exists'], 'no full publication build before capture')
        self.assertTrue(all((self.root / 'drafts/zz-test-draft/previews' / f'{app}-{key}.png').is_file()
                            for app in self.catalog['apps']))
        # nothing leaks outside the draft
        self.assertFalse((self.root / f'content/styles/{key}').exists())
        self.assertFalse((self.root / f'assets/{key}.css').exists())
        self.assertNotIn(key, style.read(self.root / 'content/catalog.json')['order'])

    def test_registration_stages_sources_and_captures_before_monograph_build(self):
        from unittest import mock
        from tools import build_specimens
        key = 'zz-test-draft'
        style.new_style(self.root, key, 'Sample Design', self.catalog)
        complete_draft(self.root, key, 'Sample Design')
        fake = FakeCapture(self.root)
        with mock.patch.object(style.subprocess, 'run', fake):
            style.run(self.root, 'add-style', key)
        cap = fake.at_capture
        self.assertFalse(cap['dist_exists'], 'previews are captured before the monograph build needs them')
        self.assertEqual(cap['style.css'], (self.root / f'src/styles/{key}/style.css').read_text())
        self.assertEqual((self.root / f'assets/{key}.css').read_text(), cap['style.css'])
        self.assertTrue((self.root / f'content/styles/{key}/article.md').is_file())
        self.assertTrue((self.root / f'src/styles/{key}/style.css').is_file())
        self.assertIn(key, style.read(self.root / 'content/catalog.json')['order'])
        for app in self.catalog['apps']:
            self.assertTrue((self.root / f'assets/previews/{app}-{key}.png').is_file(), app)
            self.assertTrue((self.root / f'showroom/{app}-{key}.html').is_file(), app)
        # the committed snapshot equals a fresh assembly from the registered sources
        self.assertEqual((self.root / 'assets/apps.js').read_text(),
                         build_specimens.assemble(self.root)['assets/apps.js'])

    def test_registered_refresh_uses_fresh_snapshots_not_stale_ones(self):
        from unittest import mock
        key = 'swiss'
        marker = '/* swiss source marker */\n'
        (self.root / 'src/styles/swiss/style.css').write_text(
            (self.root / 'src/styles/swiss/style.css').read_text() + marker)
        fake = FakeCapture(self.root)
        with mock.patch.object(style.subprocess, 'run', fake):
            style.run(self.root, 'style-previews', key)
        self.assertIn(marker, fake.at_capture['style.css'],
                      'capture must observe the edited source, never the stale committed snapshot')
        # afterwards the checkout snapshot matches a fresh assembly again (generate semantics)
        from tools import build_specimens
        self.assertEqual((self.root / 'assets/swiss.css').read_text(),
                         build_specimens.assemble(self.root)['assets/swiss.css'])

    def test_missing_dedicated_source_fails_with_path_not_stale_copy(self):
        from tools import build_site
        # snapshot and HTML link remain, but the source is gone
        (self.root / 'src/styles/swiss/style.css').unlink()
        with self.assertRaisesRegex(ValueError, r'missing source src/styles/swiss/style.css'):
            build_site.build(self.root)
        # dist must not have been written from the stale snapshot
        self.assertFalse((self.root / 'dist/assets/swiss.css').exists()
                         and (self.root / 'dist/assets/swiss.css').read_text()
                         == '/* stale */\n')

    def test_obsolete_unowned_stylesheet_rejected(self):
        from tools import build_site
        (self.root / 'assets/ghost.css').write_text('/* leftover */\n')
        with self.assertRaisesRegex(ValueError, r'unowned stylesheet assets/ghost.css'):
            build_site.build(self.root)

    def test_extra_copy_alias_ownership(self):
        from tools import build_site, build_specimens
        outputs = build_specimens.assemble(self.root)  # computed before adding the alias dir
        outputs['index.html'] = '<link rel="stylesheet" href="assets/giscardpunk.css">'
        # source present: fine
        (self.root / 'src/styles/retro').mkdir(parents=True)
        (self.root / 'src/styles/retro/giscardpunk.css').write_text('/* gp */\n')
        build_site.verify_dedicated_css(self.root, outputs, {})
        (self.root / 'src/styles/retro/giscardpunk.css').unlink()
        with self.assertRaisesRegex(ValueError, r'src/styles/retro/giscardpunk.css'):
            build_site.verify_dedicated_css(self.root, outputs, {})

    def test_clean_dist_build_without_committed_snapshots(self):
        from tools import build_site
        for name in ('assets/apps.js', 'assets/specimen.css', 'assets/studies.css',
                     'assets/refinements.css', 'assets/swiss.css'):
            (self.root / name).unlink()
        build_site.build(self.root)  # plain dist build, no --update, no check
        self.assertTrue((self.root / 'dist/assets/apps.js').is_file())
        self.assertEqual((self.root / 'dist/assets/swiss.css').read_text(),
                         (self.root / 'src/styles/swiss/style.css').read_text())
        self.assertFalse((self.root / 'assets/apps.js').exists(),
                         'dist-only build must not write checkout snapshots')

    def test_concurrent_source_edit_aborts_apply_of_generated_assets(self):
        # Reviewer finding 1: editing a src/ input while capture runs must
        # abort the apply, so generated assets can never diverge from sources.
        from unittest import mock
        key = 'swiss'
        before = (self.root / 'assets/apps.js').read_text()
        src_file = self.root / 'src/styles/swiss/style.css'
        src_before = src_file.read_text()

        class MutatingCapture(FakeCapture):
            def __call__(self, cmd, cwd=None, check=False, **kw):
                if any('capture_previews.py' in str(c) for c in cmd):
                    src_file.write_text(src_before + '/* edited during capture */\n')
                return super().__call__(cmd, cwd=cwd, check=check, **kw)

        fake = MutatingCapture(self.root)
        with mock.patch.object(style.subprocess, 'run', fake):
            with self.assertRaisesRegex(ValueError, 'src/styles/swiss/style.css changed during staging'):
                style.run(self.root, 'style-previews', key)
        # the concurrent edit is preserved and no stale generated asset lands
        self.assertEqual(src_file.read_text(), src_before + '/* edited during capture */\n')
        self.assertEqual((self.root / 'assets/apps.js').read_text(), before)

    def test_direct_capture_fails_clearly_on_stale_or_missing_snapshot(self):
        from tools import capture_previews
        catalog = self.root / 'content/catalog.json'
        capture_previews.check_snapshots(self.root, catalog)  # fresh miniature passes
        (self.root / 'assets/apps.js').write_text('corrupted\n')
        with self.assertRaises(SystemExit) as cm:
            capture_previews.check_snapshots(self.root, catalog)
        self.assertIn('make generate', str(cm.exception))
        self.assertIn('stale assets/apps.js', str(cm.exception))
        (self.root / 'assets/swiss.css').unlink()
        with self.assertRaises(SystemExit) as cm:
            capture_previews.check_snapshots(self.root, catalog)
        self.assertIn('missing assets/swiss.css', str(cm.exception))
