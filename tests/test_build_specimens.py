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
    (js / '0010-head.js').write_text(
        'const styles=Object.create(null);\n'
        'function registerStyle(id,r){if(Object.hasOwn(styles,id))throw new Error("Duplicate renderer: "+id);styles[id]=r;}\n')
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
                             renderer={'alpha': '/* alpha renderer */\nregisterStyle("alpha",{});\n',
                                       'beta': '/* beta renderer */\nregisterStyle("beta",{});\n'})
            apps = build_specimens.assemble(root)['assets/apps.js']
            expected = (build_specimens.JS_OPEN
                        + '\n;/* src/shared/js/0010-head.js */\n'
                        + 'const styles=Object.create(null);\n'
                        + 'function registerStyle(id,r){if(Object.hasOwn(styles,id))throw new Error("Duplicate renderer: "+id);styles[id]=r;}\n'
                        + '\n;/* src/styles/alpha/renderer.js */\n/* alpha renderer */\nregisterStyle("alpha",{});\n'
                        + '\n;/* src/styles/beta/renderer.js */\n/* beta renderer */\nregisterStyle("beta",{});\n'
                        + '\n;/* src/shared/js/9990-tail.js */\n/* tail */\n'
                        + '\n;/* end of specimen slices */\n' + build_specimens.JS_CLOSE)
            self.assertEqual(apps, expected)

    def test_js_seams_survive_line_comment_missing_newline_and_paren(self):
        # head ends in a trailing line comment with no final newline; the
        # renderer starts with a parenthesised expression; the tail has no
        # final newline. Without the "\n;/* src */\n" seams the segments would
        # merge into different (here: throwing) semantics.
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',),
                             renderer={'alpha': '(globalThis.seamHit = true);\nregisterStyle("alpha",{});'})
            (root / 'src/shared/js/0010-head.js').write_text(
                'const styles=Object.create(null);function registerStyle(id,r){styles[id]=r;}globalThis.seamValue = 41 // trailing')
            (root / 'src/shared/js/9990-tail.js').write_text('/* tail, no newline */')
            apps = build_specimens.assemble(root)['assets/apps.js']
            self.assertIn('\n;/* src/shared/js/0010-head.js */\n', apps)
            self.assertIn('\n;/* src/styles/alpha/renderer.js */\n', apps)
            self.assertIn('\n;/* end of specimen slices */\n', apps)
            node = shutil.which('node')
            if not node:
                self.skipTest('node not available')
            path = Path(temp) / 'apps.js'
            path.write_text(apps + '\nif(globalThis.seamValue!==41||globalThis.seamHit!==true)process.exit(1)\n')
            result = subprocess.run([node, str(path)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0,
                             f'seams failed to keep segments separate: {result.stderr[:300]}')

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

    def test_renderer_must_register_its_own_style_id(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',),
                             renderer={'alpha': 'registerStyle("beta",{pulse:()=>"x"});\n'})
            with self.assertRaisesRegex(ValueError, r'must call registerStyle'):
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
    """Dispatch goes through the private styles registry — verified by executing
    the assembled apps.js in node (tests/boot_harness.js), not by matching
    minified source strings."""

    @staticmethod
    def _node():
        node = shutil.which('node')
        if not node:
            raise unittest.SkipTest('node not available')
        return node

    def _boot(self, root, ids):
        with TemporaryDirectory() as temp:
            apps = Path(temp) / 'apps.js'
            apps.write_text(build_specimens.assemble(root)['assets/apps.js'])
            # the real shared slices read window.InterfacesStudies (normally
            # assets/study-profiles.js); give the harness the real profiles
            profiles = Path(temp) / 'study-profiles.js'
            profiles.write_text((ROOT / 'assets/study-profiles.js').read_text())
            catalog = Path(temp) / 'catalog.json'
            catalog.write_text(json.dumps({'order': list(ids)}))
            result = subprocess.run(
                [self._node(), str(ROOT / 'tests/boot_harness.js'), str(apps), str(catalog)],
                capture_output=True, text=True)
            return result

    def test_assembled_apps_js_boots_every_style_and_app(self):
        ids = json.loads((ROOT / 'content/catalog.json').read_text())['order']
        with TemporaryDirectory() as temp:
            apps = Path(temp) / 'apps.js'
            apps.write_text(build_specimens.assemble(ROOT)['assets/apps.js'])
            shutil.copy2(ROOT / 'assets/study-profiles.js', Path(temp) / 'study-profiles.js')
            catalog = Path(temp) / 'catalog.json'
            catalog.write_text(json.dumps({'order': ids}))
            result = subprocess.run(
                [self._node(), str(ROOT / 'tests/boot_harness.js'), str(apps), str(catalog)],
                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0,
                         f'assembled apps.js failed to boot:\n{result.stdout[-2000:]}')
        self.assertIn(f'boot combos={len(ids) * 5} failures=0', result.stdout)

    def test_dispatch_routes_each_app_to_the_registered_method(self):
        # Real shared slices + a probe style whose renderer records the called
        # method in document.title; the real dispatch code must call exactly
        # the method matching the app, and fall back per app otherwise.
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), renderer={
                'alpha': "registerStyle(\"alpha\",{pulse(){document.title='dedicated-pulse'},"
                         "daily(){document.title='dedicated-daily'}});\n"})
            for stub in (root / 'src/shared/js').glob('*.js'):
                stub.unlink()
            for path in sorted((ROOT / 'src/shared/js').glob('*.js')):
                shutil.copy2(path, root / 'src/shared/js' / path.name)
            result = self._boot(root, ('alpha',))
            self.assertEqual(result.returncode, 0, result.stdout[-2000:])
            self.assertIn('TITLE alpha/pulse dedicated-pulse', result.stdout)
            self.assertIn('TITLE alpha/daily dedicated-daily', result.stdout)
            self.assertNotIn('TITLE alpha/archive', result.stdout)
            self.assertNotIn('TITLE alpha/system', result.stdout)
            self.assertNotIn('TITLE alpha/component', result.stdout)

    def test_wrong_registration_is_rejected_at_assembly(self):
        # Negative control: a renderer registering a different style id fails
        # the build loudly instead of silently never dispatching.
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), renderer={
                'alpha': "registerStyle(\"wrong\",{pulse(){document.title='must-not-run'}});\n"})
            with self.assertRaisesRegex(ValueError, 'must call registerStyle'):
                build_specimens.assemble(root)

    def test_partial_renderer_falls_back_per_app(self):
        # A renderer that only overrides pulse leaves daily/archive/system/
        # component on the shared composition; boot completes for all five.
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), renderer={
                'alpha': "registerStyle(\"alpha\",{pulse(){document.title='dedicated-pulse'}});\n"})
            for stub in (root / 'src/shared/js').glob('*.js'):
                stub.unlink()
            for path in sorted((ROOT / 'src/shared/js').glob('*.js')):
                shutil.copy2(path, root / 'src/shared/js' / path.name)
            result = self._boot(root, ('alpha',))
            self.assertEqual(result.returncode, 0, result.stdout[-2000:])
            self.assertIn('boot combos=5 failures=0', result.stdout)
            self.assertIn('TITLE alpha/pulse dedicated-pulse', result.stdout)
            self.assertNotIn('TITLE alpha/daily', result.stdout)

    def test_duplicate_registration_throws_at_load(self):
        with TemporaryDirectory() as temp:
            root = make_root(temp, ids=('alpha',), renderer={
                'alpha': 'registerStyle("alpha",{});registerStyle("alpha",{});\n'})
            apps = Path(temp) / 'apps.js'
            apps.write_text(build_specimens.assemble(root)['assets/apps.js'])
            result = subprocess.run([self._node(), str(apps)], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('Duplicate renderer: alpha', result.stderr)

    def test_every_renderer_registers_into_styles_object(self):
        ids = json.loads((ROOT / 'content/catalog.json').read_text())['order']
        # atompunk keeps its legacy inline path (atomicFrame via the shared
        # study renderers), so it has a renderer.js but no registry footer.
        legacy_inline = {'atompunk'}
        for sid in ids:
            p = ROOT / 'src/styles' / sid / 'renderer.js'
            if not p.is_file() or sid in legacy_inline:
                continue
            text = p.read_text()
            self.assertRegex(text, r'registerStyle\(\s*["\']' + re.escape(sid) + r'["\']', sid)
        # the registry and registerStyle exist exactly once, in shared setup
        setup = (ROOT / 'src/shared/js/0010-setup.js').read_text()
        self.assertEqual(len(re.findall(r'const\s+styles\s*=\s*Object\.create\(null\)', setup)), 1)
        self.assertEqual(len(re.findall(r'function\s+registerStyle\s*\(', setup)), 1)

    def test_hook_assignments_have_a_registry_entry(self):
        # styles.x.hook=... without styles.x={...} in the same file throws at load.
        for path in sorted((ROOT / 'src/styles').glob('*/renderer.js')):
            text = path.read_text()
            sid = path.parent.name
            hook = re.compile(r'styles\s*(?:\[\s*["\']' + re.escape(sid) + r'["\']\s*\]|\.' + re.escape(sid) + r')\s*\.[A-Za-z]+\s*=')
            entry = re.compile(r'registerStyle\(\s*["\']' + re.escape(sid) + r'["\']')
            if hook.search(text):
                self.assertRegex(text, entry, f'{path}: hook without registerStyle call')
