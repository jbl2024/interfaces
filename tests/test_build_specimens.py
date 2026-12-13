"""Tests for tools/build_specimens.py: deterministic assembly from src/.

The real-checkout tests assert byte parity between assemble() and the committed
snapshots (the merge gate for every refactor stage). The temporary-root tests
cover ordering, validation and the staged-draft allowlist without touching the
real assets.
"""
import json
import re
import shutil
import subprocess
import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from tools import build_specimens


def make_root(temp, ids=('alpha', 'beta'), renderer=None, style_css=True,
              fragments=None, extra_files=None):
    """A miniature checkout with the minimal src/ + catalogue fixtures."""
    root = Path(temp)
    (root / 'content').mkdir(parents=True)
    (root / 'content/catalog.json').write_text(json.dumps({'order': list(ids)}))
    js = root / 'src/shared/js'
    js.mkdir(parents=True)
    (js / '0010-head.js').write_text('/* head */\n')
    (js / '9990-tail.js').write_text('/* tail */\n')
    css = root / 'src/shared/css'
    css.mkdir(parents=True)
    for bundle in build_specimens.CSS_BUNDLES:
        (css / f'{bundle}.0010-base.css').write_text(f'/* {bundle} base */\n')
    for sid in ids:
        style = root / 'src/styles' / sid
        style.mkdir(parents=True)
        if style_css:
            (style / 'style.css').write_text(f'/* {sid} dedicated */\n')
        if renderer and sid in renderer:
            (style / 'renderer.js').write_text(renderer[sid])
    for rel, content in (fragments or {}).items():
        dest = root / 'src' / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(content)
    for rel, content in (extra_files or {}).items():
        dest = root / 'src' / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(content)
    return root


class ParityTests(unittest.TestCase):
    def test_assembled_snapshots_match_committed_files_byte_for_byte(self):
        outputs = build_specimens.assemble(ROOT)
        self.assertGreaterEqual(len(outputs), 29)  # apps.js + 3 bundles + dedicated copies
        for name, content in outputs.items():
            path = ROOT / name
            self.assertTrue(path.is_file(), f'missing committed snapshot {name}')
            self.assertEqual(path.read_text(), content, f'{name} drifted from src/')

    def test_assembly_is_deterministic_and_cwd_independent(self):
        first = build_specimens.assemble(ROOT)
        second = build_specimens.assemble(ROOT)
        self.assertEqual(first, second)
        elsewhere = Path.cwd()
        try:
            import os
            os.chdir('/')
            third = build_specimens.assemble(ROOT)
        finally:
            os.chdir(elsewhere)
        self.assertEqual(first, third)

    def test_every_js_source_file_parses_standalone(self):
        node = shutil.which('node')
        if not node:
            self.skipTest('node not available')
        files = sorted((ROOT / 'src/shared/js').glob('*.js')) + \
                sorted((ROOT / 'src/styles').glob('*/renderer.js'))
        self.assertTrue(files)
        for path in files:
            result = subprocess.run([node, '--check', str(path)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, f'{path}: {result.stderr[:200]}')

    def test_assembled_apps_js_is_valid_javascript(self):
        node = shutil.which('node')
        if not node:
            self.skipTest('node not available')
        with TemporaryDirectory() as temp:
            path = Path(temp) / 'apps.js'
            path.write_text(build_specimens.assemble(ROOT)['assets/apps.js'])
            result = subprocess.run([node, '--check', str(path)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)


class AssemblyTests(unittest.TestCase):
    def test_renderer_js_sits_between_head_and_tail_in_id_order(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha', 'beta'),
                             renderer={'alpha': '/* alpha renderer */\n',
                                       'beta': '/* beta renderer */\n'})
            apps = build_specimens.assemble(root)['assets/apps.js']
            self.assertEqual(apps, build_specimens.JS_OPEN + '/* head */\n/* alpha renderer */\n/* beta renderer */\n/* tail */\n' + build_specimens.JS_CLOSE)

    def test_css_fragments_sort_by_number_across_shared_and_style_dirs(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, fragments={
                'shared/css/refinements.0020-mid.css': '/* mid shared */\n',
                'styles/alpha/refinements.0015-early.css': '/* early style */\n',
                'styles/beta/refinements.0030-late.css': '/* late style */\n',
            })
            out = build_specimens.assemble(root)['assets/refinements.css']
            self.assertEqual(out, '/* refinements base */\n/* early style */\n/* mid shared */\n/* late style */\n')

    def test_dedicated_copy_and_extra_filename(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('retro',),
                             extra_files={'styles/retro/giscardpunk.css': '/* gp */\n'})
            out = build_specimens.assemble(root)
            self.assertEqual(out['assets/retro.css'], '/* retro dedicated */\n')
            self.assertEqual(out['assets/giscardpunk.css'], '/* gp */\n')

    def test_duplicate_css_position_rejected(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, fragments={'styles/alpha/studies.0010-dup.css': '/* dup */\n'})
            with self.assertRaisesRegex(ValueError, 'duplicate studies CSS fragment positions'):
                build_specimens.assemble(root)

    def test_malformed_names_and_orphan_dirs_rejected(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, extra_files={'shared/js/12-bad.js': 'x'})
            with self.assertRaisesRegex(ValueError, 'malformed js filename'):
                build_specimens.assemble(root)
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), extra_files={'styles/ghost/style.css': 'x'})
            with self.assertRaisesRegex(ValueError, 'orphan style directory'):
                build_specimens.assemble(root)
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), extra_files={'styles/alpha/notes.txt': 'x'})
            with self.assertRaisesRegex(ValueError, 'unconsumed implementation file'):
                build_specimens.assemble(root)

    def test_missing_shared_inputs_rejected(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            (root / 'content').mkdir()
            (root / 'content/catalog.json').write_text(json.dumps({'order': ['alpha']}))
            with self.assertRaisesRegex(ValueError, 'missing src/shared/js'):
                build_specimens.assemble(root)

    def test_staged_draft_allowed_via_extra_ids_only(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), extra_files={'styles/draft/style.css': '/* draft */\n'})
            with self.assertRaisesRegex(ValueError, 'orphan'):
                build_specimens.assemble(root)
            out = build_specimens.assemble(root, extra_ids={'draft'})
            self.assertEqual(out['assets/draft.css'], '/* draft */\n')
            # Only registered catalogue ids count as committed snapshots.
            self.assertFalse(build_specimens.is_snapshot(root, 'assets/draft.css'))
            self.assertTrue(build_specimens.is_snapshot(root, 'assets/alpha.css'))

    def test_is_snapshot_classification(self):
        self.assertTrue(build_specimens.is_snapshot(ROOT, 'assets/apps.js'))
        self.assertTrue(build_specimens.is_snapshot(ROOT, 'assets/specimen.css'))
        self.assertTrue(build_specimens.is_snapshot(ROOT, 'assets/giscardpunk.css'))
        self.assertTrue(build_specimens.is_snapshot(ROOT, 'assets/swiss.css'))
        self.assertFalse(build_specimens.is_snapshot(ROOT, 'assets/site.css'))
        self.assertFalse(build_specimens.is_snapshot(ROOT, 'assets/navigation.css'))
        self.assertFalse(build_specimens.is_snapshot(ROOT, 'assets/catalog.js'))


if __name__ == '__main__':
    unittest.main()


class DispatchTests(unittest.TestCase):
    """The shared applications slice dispatches through the private styles
    registry; dedicated branches live in src/styles/<id>/renderer.js footers."""

    def test_applications_heads_use_lookup_not_style_chains(self):
        app = (ROOT / 'src/shared/js/0040-applications.js').read_text()
        for fn, key in [('pulse', 'pulse'), ('archive', 'archive'), ('daily', 'daily'),
                        ('system', 'system'), ('specimen', 'component')]:
            head = re.search(r'function ' + fn + r'\(\)\{(.{0,90})', app, re.S).group(1)
            self.assertIn(f'const r=styles[style];if(r&&r.{key})return r.{key}();', head, fn)

    def test_every_renderer_registers_into_styles_object(self):
        import json as _json
        ids = _json.loads((ROOT / 'content/catalog.json').read_text())['order']
        # atompunk keeps its legacy inline path (atomicFrame via the shared
        # study renderers), so it has a renderer.js but no registry footer.
        legacy_inline = {'atompunk'}
        for sid in ids:
            p = ROOT / 'src/styles' / sid / 'renderer.js'
            if not p.is_file() or sid in legacy_inline:
                continue
            footer = p.read_text()
            key = f'styles["{sid}"]' if '-' in sid else f'styles.{sid}'
            self.assertIn(key + '={', footer, sid)
        # the registry exists exactly once, in shared setup
        setup = (ROOT / 'src/shared/js/0010-setup.js').read_text()
        self.assertEqual(setup.count('const styles=Object.create(null);'), 1)

    def test_hook_assignments_have_a_registry_entry(self):
        # styles.x.hook=... without styles.x={...} in the same file throws at load.
        for path in sorted((ROOT / 'src/styles').glob('*/renderer.js')):
            text = path.read_text()
            sid = path.parent.name
            key = f'styles["{sid}"]' if '-' in sid else f'styles.{sid}'
            if re.search(re.escape(key) + r'\.[A-Za-z]+=', text):
                self.assertIn(key + '={', text, f'{path}: hook without registry entry')

    def test_assembled_apps_js_dispatches_through_registry(self):
        apps = build_specimens.assemble(ROOT)['assets/apps.js']
        self.assertIn('const styles=Object.create(null);', apps)
        self.assertIn('if(r&&r.pulse)return r.pulse();', apps)
        self.assertIn('styles.braun={', apps)
        self.assertIn('styles["art-deco"]={', apps)
