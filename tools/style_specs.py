#!/usr/bin/env python3
"""Capture resolved per-application style specs from rendered specimens.

Development tooling only, used by tools/build_style_docs.py. Renders each
showroom application page in headless Chrome and reads back *computed* styles:
custom properties, typography, layout grids, component styling and interaction
states. Computed values reflect the real cascade (every stylesheet layer and
renderer override), unlike regex scraping of stylesheet source.

Requires the optional development Playwright dependency and a Chrome/Chromium
binary (pass --chrome, set CHROME, or have one on PATH):

    uv run --locked --with playwright python tools/build_style_docs.py swiss

Standard library only apart from the optional Playwright import.
"""

import json
import os
from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]

WIDTHS = (390, 768, 1440)

CHROME_CANDIDATES = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
]


def find_chrome(arg=None):
    for candidate in [arg, os.environ.get('CHROME')] + CHROME_CANDIDATES:
        if candidate and Path(candidate).is_file():
            return candidate
    for name in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        found = shutil.which(name)
        if found:
            return found
    raise RuntimeError('No Chrome/Chromium binary found; pass --chrome or set CHROME')


TEXT_PROPS = ['font-family', 'font-size', 'font-weight', 'line-height',
              'letter-spacing', 'color', 'text-transform', 'text-align']
BOX_PROPS = ['display', 'grid-template-columns', 'grid-column', 'column-gap',
             'row-gap', 'max-width', 'width', 'padding', 'margin', 'border-top',
             'border-bottom', 'border-left', 'border-right', 'border-radius',
             'background-color', 'box-shadow', 'opacity']
STATE_PROPS = ['font-family', 'font-size', 'font-weight', 'color',
               'background-color', 'background-image', 'border-top', 'border-bottom',
               'border-left', 'border-right', 'border-radius', 'padding', 'box-shadow',
               'opacity', 'outline-color', 'outline-style', 'outline-width',
               'outline-offset', 'text-decoration-line', 'accent-color']

ROOT_JS = r"""
() => {
  const app = document.querySelector('#app');
  if (app) return {sel: '#app', desc: '#app'};
  const main = document.querySelector('main');
  if (main) {
    let sel = 'main';
    if (main.id) sel += '#' + main.id;
    const cls = String(main.className || '').trim().split(/\s+/).filter(Boolean);
    if (cls.length) sel += '.' + cls.join('.');
    return {sel, desc: sel};
  }
  return null;
}
"""

TEXT_SEL = ['h1', 'h2', 'h3', 'p', '.brand', '.kicker', '.metric',
            '.reading strong', '.total strong', '.index', '.sectionhead h2',
            'button', 'input', 'select', 'table', 'th', 'td', '.badge', '.state',
            'summary', 'label', '.footer', '.notice', '.summary strong',
            '.list li', '.data-row', '.period-label', '.peak', '.service h3',
            '.service p', '.weather-sub h3', '.chart-note', '.axis',
            '.notice strong', '.reset', '.notice-toggle', '.seg button',
            '.edition', '.date strong', '.date time', '.component-number']
LAYOUT_SEL = ['.wrap', '.sheet', '.mast', '.bar', '.identity', '.date',
              '.weather', '.energy', '.pulse-layout', '.archive-layout',
              '.article-list', '.lower', '.service-grid', '.notice-col',
              '.panel', '.lead', '.digest', '.data-row', '.seg', '.chart',
              '.plot', '.footer', 'details', '.filter', '.actions', '.row',
              '.summary', '.detail', '.article-body', '.system-grid',
              '.component-demo', '.reference-index']

# Per-category probes on the Design System page. Each entry is
# (category, label, selector within #component-<category>).
CATEGORY_PROBES = [
    ('button', 'Action button', 'button'),
    ('button', 'Disabled button', 'button[disabled]'),
    ('input', 'Text input', 'input'),
    ('select', 'Select', 'select'),
    ('toggle', 'Checkbox', 'input[type=checkbox]'),
    ('navigation', 'Nav button', '.sample-nav button'),
    ('navigation', 'Pressed nav button', '.sample-nav button[aria-pressed=true]'),
    ('table', 'Table', 'table'),
    ('table', 'Header cell', 'th'),
    ('table', 'Body cell', 'td'),
    ('alert', 'Alert panel', '.demo-alert'),
    ('dialog', 'Dialog (opened)', 'dialog'),
    ('progress', 'Progress bar', 'progress'),
    ('progress', 'Range input', 'input[type=range]'),
    ('badge', 'Badge', '.badge'),
    ('badge', 'Status indicator', '.state'),
    ('accordion', 'Disclosure', 'details'),
    ('accordion', 'Summary', 'summary'),
    ('search', 'Search input', 'input[type=search]'),
]

PROBE_JS = r"""
(props) => {
  const out = {tokens: {}, text: {}, layout: {}, meta: {}};
  const root = document.querySelector(props.rootSel);
  if (!root) { out.meta.rootMissing = true; return out; }
  const cs = (el) => getComputedStyle(el);
  const pick = (el, list) => {
    const s = cs(el); const o = {};
    for (const p of list) o[p] = s.getPropertyValue(p);
    return o;
  };
  const names = new Set();
  const walk = (rules) => {
    for (const r of rules) {
      if (r.cssRules) { try { walk(r.cssRules); } catch (e) {} }
      if (r.style && r.style.length) {
        for (let i = 0; i < r.style.length; i++) {
          const p = r.style[i];
          if (p.startsWith('--')) names.add(p);
        }
      }
    }
  };
  let sheetErrors = 0;
  for (const sheet of document.styleSheets) {
    try { walk(sheet.cssRules); } catch (e) { sheetErrors++; }
  }
  out.meta.sheetErrors = sheetErrors;
  out.meta.sheets = Array.from(document.styleSheets)
    .map(s => (s.href || 'inline').split('/').pop());
  const bs = cs(document.body);
  for (const n of names) out.tokens[n] = bs.getPropertyValue(n).trim();
  out.meta.colorScheme = bs.colorScheme;
  out.meta.bodyFont = bs.fontFamily;
  out.meta.bodySize = bs.fontSize;
  out.meta.bodyLineHeight = bs.lineHeight;
  out.meta.bodyColor = bs.color;
  out.meta.bodyBg = bs.backgroundColor;
  const h1 = root.querySelector('h1');
  out.meta.h1 = h1 ? h1.textContent.trim().slice(0, 60) : null;
  out.meta.overflowX = document.scrollingElement.scrollWidth > window.innerWidth;
  out.meta.docWidth = document.scrollingElement.scrollWidth;
  for (const sel of props.textSel) {
    const el = root.querySelector(sel);
    if (el) out.text[sel] = pick(el, props.textProps);
  }
  for (const sel of props.layoutSel) {
    const el = root.querySelector(sel);
    if (el) out.layout[sel] = pick(el, props.boxProps);
  }
  let animated = 0, transitioned = 0, total = 0;
  for (const el of root.querySelectorAll('*')) {
    total++;
    const s = cs(el);
    if (s.animationName !== 'none') animated++;
    if (s.transitionDuration && s.transitionDuration !== '0s') transitioned++;
  }
  out.meta.motion = {total, animated, transitioned};
  return out;
}
"""

CATEGORY_JS = r"""
(arg) => {
  const {probes, props, rootSel} = arg;
  const root = document.querySelector(rootSel);
  if (!root) return {};
  const cs = (el) => getComputedStyle(el);
  const pick = (el, list) => {
    const s = cs(el); const o = {};
    for (const p of list) o[p] = s.getPropertyValue(p);
    return o;
  };
  const out = {};
  for (const [cat, label, sel] of probes) {
    const scope = root.querySelector('#component-' + cat);
    if (!scope) continue;
    const el = scope.querySelector(sel);
    if (!el) continue;
    out[cat] = out[cat] || {};
    out[cat][label] = pick(el, props);
  }
  return out;
}
"""

FOCUS_JS = r"""
(rootSel) => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el);
  return {
    tag: el.tagName,
    cls: (el.className || '').toString().slice(0, 40),
    text: (el.textContent || '').trim().slice(0, 40),
    inApp: !!el.closest(rootSel),
    outlineColor: s.outlineColor, outlineStyle: s.outlineStyle,
    outlineWidth: s.outlineWidth, outlineOffset: s.outlineOffset,
    focusVisible: el.matches(':focus-visible'),
  };
}
"""

HOVER_JS = r"""
(el) => {
  if (!el) return null;
  const s = getComputedStyle(el);
  return {cls: (el.className || '').toString().slice(0, 40),
          text: (el.textContent || '').trim().slice(0, 30),
          bg: s.backgroundColor, color: s.color, border: s.borderTopColor,
          shadow: s.boxShadow, image: s.backgroundImage,
          outline: [s.outlineColor, s.outlineStyle, s.outlineWidth, s.outlineOffset].join(' '),
          outlineStyle: s.outlineStyle,
          decoration: s.textDecorationLine, transform: s.transform,
          filter: s.filter};
}
"""

PRESSED_JS = r"""
(rootSel) => {
  const marker = (el, pseudo) => {
    const b = getComputedStyle(el, pseudo);
    return (b.content && b.content !== 'none' && b.content !== 'normal')
      ? {pseudo, content: b.content, bg: b.backgroundColor, w: b.width, h: b.height}
      : null;
  };
  return [...document.querySelectorAll(rootSel + ' [aria-pressed=true]')].slice(0, 6).map(el => {
    const s = getComputedStyle(el);
    return {tag: el.tagName, cls: (el.className || '').toString().slice(0, 40),
            text: (el.textContent || '').trim().slice(0, 30),
            bg: s.backgroundColor, color: s.color, border: s.borderTopColor,
            image: s.backgroundImage, shadow: s.boxShadow,
            marker: marker(el, '::before') || marker(el, '::after')};
  });
}
"""

DISABLED_JS = r"""
(rootSel) => {
  const el = document.querySelector(rootSel + ' button[disabled], ' + rootSel + ' input[disabled], ' + rootSel + ' select[disabled]');
  if (!el) return null;
  const s = getComputedStyle(el);
  return {tag: el.tagName, cls: (el.className || '').toString().slice(0, 40),
          text: (el.textContent || '').trim().slice(0, 30),
          opacity: s.opacity, color: s.color, bg: s.backgroundColor,
          cursor: s.cursor};
}
"""

SETTLE_JS = '() => document.getAnimations().length === 0'


def settle(page, timeout=1500):
    """Wait until no CSS transitions or animations are running.

    Computed-style reads taken while a transition runs return interpolated
    values, which made probes non-deterministic (a fixed sleep races with
    whatever transition duration the style uses). Waiting for
    document.getAnimations() to empty reads the settled value instead.
    Fault-tolerant: styles with infinite animations hit the timeout and the
    capture proceeds rather than blocking forever.
    """
    try:
        page.wait_for_function(SETTLE_JS, timeout=timeout)
    except Exception:
        pass


def _probe_props(root_sel):
    return {'textProps': TEXT_PROPS, 'boxProps': BOX_PROPS,
            'textSel': TEXT_SEL, 'layoutSel': LAYOUT_SEL, 'rootSel': root_sel}


def _sanitize(obj, root):
    """Strip the capture machine's absolute file:// root from captured strings.

    Computed background-image values resolve relative urls to absolute
    file:// URLs; committing those would leak local paths and make guides
    machine-dependent. Root-relative urls stay portable.
    """
    prefix = 'file://' + str(root)
    if isinstance(obj, str):
        return obj.replace(prefix, '') if prefix in obj else obj
    if isinstance(obj, dict):
        return {k: _sanitize(v, root) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_sanitize(v, root) for v in obj]
    return obj


def capture(root, sid, apps, chrome, widths=WIDTHS, log=print):
    """Render every application page and return resolved specs.

    Returns {app: {width: probe}} plus 'states' (per app), 'categories'
    (Design System page), 'roots' (the specimen root selector per app) and
    'errors'. Probes are scoped to the detected specimen root (#app, or the
    main element for bespoke pages such as pulse-atompunk.html); there is no
    document-wide fallback, which could otherwise match navigation chrome.
    """
    from playwright.sync_api import sync_playwright

    root = Path(root)
    result = {'sid': sid, 'chrome': chrome, 'widths': list(widths),
              'apps': {}, 'states': {}, 'categories': {}, 'errors': {}, 'roots': {}}

    def open_page(browser, page_path, width):
        page = browser.new_page(viewport={'width': width, 'height': 2000})
        page.goto(page_path.as_uri() + '?embed=1')
        page.locator('h1').first.wait_for(timeout=10000)
        root_info = page.evaluate(ROOT_JS)
        if not root_info:
            page.close()
            raise RuntimeError('no specimen root (#app or main) found')
        page.locator(root_info['sel'] + ' h1').first.wait_for(timeout=10000)
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(250)
        settle(page)
        return page, root_info

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=chrome,
            args=['--no-sandbox', '--allow-file-access-from-files'])
        result['browser'] = f'Chromium {browser.version}'
        try:
            for app in apps:
                page_path = root / 'showroom' / f'{app}-{sid}.html'
                if not page_path.is_file():
                    result['errors'][app] = ['missing page']
                    continue
                result['apps'][app] = {}
                errors = []
                for width in widths:
                    page = None
                    try:
                        page, root_info = open_page(browser, page_path, width)
                        result['roots'][app] = root_info
                        page.on('pageerror', lambda e, errs=errors: errs.append(str(e)[:200]))
                        result['apps'][app][str(width)] = page.evaluate(
                            PROBE_JS, _probe_props(root_info['sel']))
                    except Exception as exc:
                        errors.append(f'{width}px probe: ' + str(exc).splitlines()[0][:120])
                    finally:
                        if page:
                            page.close()
                result['errors'][app] = errors
                log(f'  {app}: captured at {", ".join(str(w) for w in widths)}'
                    + (f' ({len(errors)} capture problems)' if errors else ''))
            # Interaction states, one fresh page per app at the widest viewport.
            # Each probe is fault-tolerant: a hidden or missing control must not
            # downgrade the whole style to the scraping fallback.
            for app in apps:
                page_path = root / 'showroom' / f'{app}-{sid}.html'
                if not page_path.is_file():
                    continue
                page = None
                try:
                    page, root_info = open_page(browser, page_path, max(widths))
                    result['roots'][app] = root_info
                    root_sel = root_info['sel']
                    states = {}
                    try:
                        # Hover first: the Tab loop below leaves focus behind,
                        # which would contaminate "rest" computed values.
                        btn = page.locator(root_sel + ' button:visible').first
                        if btn.count():
                            states['hover'] = btn.evaluate(HOVER_JS)
                            btn.hover(timeout=5000)
                            settle(page)
                            states['hoverAfter'] = btn.evaluate(HOVER_JS)
                            # Park the mouse in a neutral corner so later
                            # probes read rest values, not hover leftovers.
                            page.mouse.move(2, 2)
                            settle(page)
                    except Exception as exc:
                        states['hoverError'] = str(exc).splitlines()[0][:120]
                    for key, js in (('pressed', PRESSED_JS), ('disabled', DISABLED_JS)):
                        try:
                            states[key] = page.evaluate(js, root_sel)
                        except Exception as exc:
                            states[key + 'Error'] = str(exc).splitlines()[0][:120]
                    try:
                        focus = []
                        for _ in range(40):
                            page.keyboard.press('Tab')
                            settle(page)
                            info = page.evaluate(FOCUS_JS, root_sel)
                            if info and info['inApp']:
                                focus.append(info)
                                if len(focus) >= 3:
                                    break
                        states['focus'] = focus
                    except Exception as exc:
                        states['focusError'] = str(exc).splitlines()[0][:120]
                    result['states'][app] = states
                    if app == 'system':
                        try:
                            # Open the dialog before probing category controls.
                            opener = page.locator(root_sel + ' #component-dialog [data-demo=open]')
                            if opener.count():
                                opener.click(timeout=5000)
                                settle(page)
                            probes = [list(p) for p in CATEGORY_PROBES]
                            result['categories'] = page.evaluate(
                                CATEGORY_JS, {'probes': probes, 'props': STATE_PROPS,
                                              'rootSel': root_sel})
                        except Exception as exc:
                            result['categoriesError'] = str(exc).splitlines()[0][:120]
                except Exception as exc:
                    result['states'][app] = {'error': str(exc).splitlines()[0][:120]}
                    result['errors'].setdefault(app, []).append(
                        'states probe: ' + str(exc).splitlines()[0][:120])
                finally:
                    if page:
                        page.close()
        finally:
            browser.close()
    return _sanitize(result, root)


if __name__ == '__main__':
    # Manual development aid: dump raw specs for one style.
    sid = sys.argv[1] if len(sys.argv) > 1 else 'swiss'
    catalog = json.loads((ROOT / 'content/catalog.json').read_text())
    apps = list(catalog['apps'])
    specs = capture(ROOT, sid, apps, find_chrome())
    out = Path(f'/tmp/{sid}-specs.json')
    out.write_text(json.dumps(specs, indent=1))
    print('wrote', out)
