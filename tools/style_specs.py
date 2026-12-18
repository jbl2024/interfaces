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
               'background-color', 'border-top', 'border-bottom', 'border-left',
               'border-right', 'border-radius', 'padding', 'box-shadow',
               'opacity', 'outline-color', 'outline-style', 'outline-width',
               'outline-offset', 'text-decoration-line', 'accent-color']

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
  const h1 = document.querySelector('#app h1') || document.querySelector('h1');
  out.meta.h1 = h1 ? h1.textContent.trim().slice(0, 60) : null;
  out.meta.overflowX = document.scrollingElement.scrollWidth > window.innerWidth;
  out.meta.docWidth = document.scrollingElement.scrollWidth;
  for (const sel of props.textSel) {
    const el = document.querySelector('#app ' + sel) || document.querySelector(sel);
    if (el) out.text[sel] = pick(el, props.textProps);
  }
  for (const sel of props.layoutSel) {
    const el = document.querySelector('#app ' + sel) || document.querySelector(sel);
    if (el) out.layout[sel] = pick(el, props.boxProps);
  }
  let animated = 0, transitioned = 0, total = 0;
  for (const el of document.querySelectorAll('#app *')) {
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
  const {probes, props} = arg;
  const cs = (el) => getComputedStyle(el);
  const pick = (el, list) => {
    const s = cs(el); const o = {};
    for (const p of list) o[p] = s.getPropertyValue(p);
    return o;
  };
  const out = {};
  for (const [cat, label, sel] of probes) {
    const scope = document.querySelector('#component-' + cat);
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
() => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el);
  return {
    tag: el.tagName,
    cls: (el.className || '').toString().slice(0, 40),
    text: (el.textContent || '').trim().slice(0, 40),
    inApp: !!el.closest('#app'),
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
          bg: s.backgroundColor, color: s.color, border: s.borderTopColor};
}
"""

PRESSED_JS = r"""
() => {
  const el = document.querySelector('#app [aria-pressed=true]');
  if (!el) return null;
  const s = getComputedStyle(el);
  const b = getComputedStyle(el, '::before');
  const marker = (b.content && b.content !== 'none' && b.content !== 'normal')
    ? {content: b.content, bg: b.backgroundColor, w: b.width, h: b.height} : null;
  return {tag: el.tagName, cls: (el.className || '').toString().slice(0, 40),
          text: (el.textContent || '').trim().slice(0, 30),
          bg: s.backgroundColor, color: s.color, border: s.borderTopColor,
          marker: marker};
}
"""

DISABLED_JS = r"""
() => {
  const el = document.querySelector('#app button[disabled], #app input[disabled], #app select[disabled]');
  if (!el) return null;
  const s = getComputedStyle(el);
  return {tag: el.tagName, cls: (el.className || '').toString().slice(0, 40),
          text: (el.textContent || '').trim().slice(0, 30),
          opacity: s.opacity, color: s.color, bg: s.backgroundColor,
          cursor: s.cursor};
}
"""


def _probe_props():
    return {'textProps': TEXT_PROPS, 'boxProps': BOX_PROPS,
            'textSel': TEXT_SEL, 'layoutSel': LAYOUT_SEL}


def capture(root, sid, apps, chrome, widths=WIDTHS, log=print):
    """Render every application page and return resolved specs.

    Returns {app: {width: probe}} plus 'states' (per app) and 'categories'
    (Design System page) and 'errors' (page errors seen during capture).
    """
    from playwright.sync_api import sync_playwright

    root = Path(root)
    result = {'sid': sid, 'chrome': chrome, 'widths': list(widths),
              'apps': {}, 'states': {}, 'categories': {}, 'errors': {}}
    props = _probe_props()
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
                    page = browser.new_page(viewport={'width': width, 'height': 2000})
                    page.on('pageerror', lambda e, errs=errors: errs.append(str(e)[:200]))
                    try:
                        page.goto(page_path.as_uri() + '?embed=1')
                        page.locator('#app h1, h1').first.wait_for(timeout=10000)
                        page.evaluate('document.fonts.ready')
                        page.wait_for_timeout(250)
                        result['apps'][app][str(width)] = page.evaluate(PROBE_JS, props)
                    except Exception as exc:
                        errors.append(f'{width}px probe: ' + str(exc).splitlines()[0][:120])
                    finally:
                        page.close()
                result['errors'][app] = errors
                log(f'  {app}: captured at {", ".join(str(w) for w in widths)}'
                    + (f' ({len(errors)} page errors)' if errors else ''))
            # Interaction states, one fresh page per app at the widest viewport.
            # Each probe is fault-tolerant: a hidden or missing control must not
            # downgrade the whole style to the scraping fallback.
            for app in apps:
                page_path = root / 'showroom' / f'{app}-{sid}.html'
                if not page_path.is_file():
                    continue
                page = browser.new_page(viewport={'width': max(widths), 'height': 2000})
                try:
                    page.goto(page_path.as_uri() + '?embed=1')
                    page.locator('#app h1, h1').first.wait_for(timeout=10000)
                    page.evaluate('document.fonts.ready')
                    page.wait_for_timeout(250)
                    states = {}
                    try:
                        focus = []
                        for _ in range(40):
                            page.keyboard.press('Tab')
                            info = page.evaluate(FOCUS_JS)
                            if info and info['inApp']:
                                focus.append(info)
                                if len(focus) >= 3:
                                    break
                        states['focus'] = focus
                    except Exception as exc:
                        states['focusError'] = str(exc).splitlines()[0][:120]
                    try:
                        # Evaluate on the same element Playwright hovers, so the
                        # before/after pair cannot describe two different buttons.
                        btn = page.locator('#app button:visible').first
                        if btn.count():
                            states['hover'] = btn.evaluate(HOVER_JS)
                            btn.hover(timeout=5000)
                            page.wait_for_timeout(150)
                            states['hoverAfter'] = btn.evaluate(HOVER_JS)
                    except Exception as exc:
                        states['hoverError'] = str(exc).splitlines()[0][:120]
                    for key, js in (('pressed', PRESSED_JS), ('disabled', DISABLED_JS)):
                        try:
                            states[key] = page.evaluate(js)
                        except Exception as exc:
                            states[key + 'Error'] = str(exc).splitlines()[0][:120]
                    result['states'][app] = states
                    if app == 'system':
                        try:
                            # Open the dialog before probing category controls.
                            opener = page.locator('#component-dialog [data-demo=open]')
                            if opener.count():
                                opener.click(timeout=5000)
                                page.wait_for_timeout(150)
                            probes = [list(p) for p in CATEGORY_PROBES]
                            result['categories'] = page.evaluate(
                                CATEGORY_JS, {'probes': probes, 'props': STATE_PROPS})
                        except Exception as exc:
                            result['categoriesError'] = str(exc).splitlines()[0][:120]
                except Exception as exc:
                    result['states'][app] = {'error': str(exc).splitlines()[0][:120]}
                finally:
                    page.close()
        finally:
            browser.close()
    return result


if __name__ == '__main__':
    # Manual development aid: dump raw specs for one style.
    sid = sys.argv[1] if len(sys.argv) > 1 else 'swiss'
    catalog = json.loads((ROOT / 'content/catalog.json').read_text())
    apps = list(catalog['apps'])
    specs = capture(ROOT, sid, apps, find_chrome())
    out = Path(f'/tmp/{sid}-specs.json')
    out.write_text(json.dumps(specs, indent=1))
    print('wrote', out)
