/* Publication orchestration: collection, showroom, laboratory, search, hero.
   Navigation state lives in the URL: pushState for discrete changes (app, style,
   filters, view, sort, pane), replaceState for search text and normalisation.
   popstate re-applies state without writing new history entries. */
(() => {
'use strict';
const C = window.InterfacesCatalog || { styles: [], apps: {}, search: [] };
const R = window.InterfacesRoutes || null;
const $ = id => document.getElementById(id);
const P = () => new URLSearchParams(location.search);
const styles = C.styles;
const byId = new Map(styles.map(s => [s.id, s]));
const styleIds = styles.map(s => s.id);
const apps = Object.keys(C.apps);
const origin = location.protocol === 'file:' ? '*' : location.origin;
const pick = (id, value, fallback) => { const el = $(id); if (!el) return; el.value = [...el.options].some(o => o.value === value) ? value : fallback; };
const name = id => (byId.get(id) || {}).name || id;
const specimenSrc = (a, s, embed) => `showroom/${a}-${s}.html` + (embed ? '?embed=1' : '');
const msg = (frame, data) => frame?.contentWindow?.postMessage(data, origin);
const q = pairs => new URLSearchParams(pairs).toString();
const setURL = (pairs, replace = false) => {
  try {
    const url = '?' + q(pairs);
    if (url !== location.search) history[replace ? 'replaceState' : 'pushState'](null, '', url);
  } catch {}
};
const retVal = () => R ? R.sanitizeReturn(P().get('return')) : null;

/* ---------- Collection (styles.html) ---------- */
if ($('style-grid')) {
  let collBooted = false;
  const cards = [...$('style-grid').querySelectorAll(':scope > article[data-style]')];
  const groupHeadings = [...$('style-grid').querySelectorAll(':scope > [data-collection-heading]')];
  const dnaKeys = ['structure', 'ornament', 'density', 'material', 'expression', 'geometry', 'colour'];
  const ids = ['style-search', 'family', 'density', 'collection', ...dnaKeys.map(k => 'dna-' + k), 'style-sort'];
  const defaults = { 'style-search': '', family: 'All', density: 'All', collection: 'All', 'style-sort': 'curated' };
  dnaKeys.forEach(k => defaults['dna-' + k] = 'all');
  const urlKey = id => id === 'style-search' ? 'q' : id === 'style-sort' ? 'sort' : id;
  const readParams = () => { const p = P(); const v = {}; ids.forEach(id => { const el = $(id); if (!el) return; const raw = p.get(urlKey(id)); if (el.tagName === 'SELECT') pick(id, raw, defaults[id]); else el.value = raw || ''; }); return v; };
  const inBand = (value, band) => band === 'all' || (band === 'low' ? value <= 33 : band === 'medium' ? value >= 34 && value <= 66 : value >= 67);
  function filter({ replace = false, writeURL = true } = {}) {
    let n = 0;
    const term = $('style-search').value.toLowerCase(), family = $('family').value, density = $('density').value, collection = $('collection')?.value || 'All';
    cards.forEach((el, i) => {
      const s = byId.get(el.dataset.style) || styles[i];
      const matches = el.dataset.search.toLowerCase().includes(term)
        && (family === 'All' || family === s.family)
        && (density === 'All' || density === s.density)
        && (collection === 'All' || (s.collections || [s.collection]).includes(collection))
        && dnaKeys.every(k => inBand(s.dna[k], $('dna-' + k)?.value || 'all'));
      el.hidden = !matches; if (matches) n++;
      const row = document.querySelector('[data-dna-style="' + s.id + '"]'); if (row) row.hidden = !matches;
    });
    $('style-count').textContent = `${n} style${n === 1 ? '' : 's'}`;
    $('random-style').disabled = n === 0;
    const pairs = {}; ids.forEach(id => { if ($(id) && $(id).value !== defaults[id]) pairs[urlKey(id)] = $(id).value; });
    if (writeURL) setURL(pairs, replace || !collBooted);
    advancedSummary();
    syncPresetButtons();
    decorateCollectionLinks();
    applySort();
  }
  function advancedSummary() {
    const det = $('advanced-filters'), sum = $('advanced-summary');
    if (!det || !sum) return;
    const advanced = ['density', ...dnaKeys.map(k => 'dna-' + k)];
    const active = advanced.filter(id => $(id) && $(id).value !== defaults[id]).length;
    sum.textContent = active ? `Advanced filters (${active} active)` : 'Advanced filters';
    if (active) det.open = true;
  }
  function decorateCollectionLinks() {
    if (!R) return;
    const ret = 'styles.html' + location.search;
    document.querySelectorAll('#style-grid a[href^="styles/"]').forEach(a => {
      a.href = R.withReturn(a.getAttribute('href').split('?')[0], ret);
    });
  }
  function applySort() {
    const sel = $('style-sort'); if (!sel) return;
    const mode = sel.value, grid = $('style-grid'), rows = cards;
    let sorted = rows;
    if (mode === 'name') sorted = [...rows].sort((a, b) => byId.get(a.dataset.style).name.localeCompare(byId.get(b.dataset.style).name));
    else if (mode === 'recent') sorted = [...rows].sort((a, b) => (byId.get(b.dataset.style).date || 0) - (byId.get(a.dataset.style).date || 0));
    else if (mode === 'similar') { const ref = byId.get(P().get('style') || 'swiss'); const dist = st => Math.sqrt(dnaKeys.reduce((t, k) => t + (st.dna[k] - ref.dna[k]) ** 2, 0)); sorted = [...rows].sort((a, b) => dist(byId.get(a.dataset.style)) - dist(byId.get(b.dataset.style))); }
    const grouped = mode === 'curated' && ids.every(id => !$(id) || $(id).value === defaults[id]);
    groupHeadings.forEach(h => { h.hidden = !grouped; });
    if (grouped) {
      groupHeadings.forEach(h => {
        grid.append(h);
        sorted.filter(el => byId.get(el.dataset.style).collection === h.dataset.collectionHeading).forEach(el => grid.append(el));
      });
    } else sorted.forEach(el => grid.append(el));
    const tbl = document.querySelector('.dna-comparison tbody');
    if (tbl) sorted.forEach(el => { const row = tbl.querySelector('[data-dna-style="' + el.dataset.style + '"]'); if (row) tbl.append(row); });
  }
  const PRESETS = { 'dense-mono': { density: 'High', 'dna-colour': 'low' }, physical: { 'dna-material': 'high' }, loose: { 'dna-structure': 'low', 'dna-expression': 'high' }, colourful: { 'dna-colour': 'high' } };
  const presetFields = ['density', ...dnaKeys.map(k => 'dna-' + k)];
  const activePreset = () => Object.keys(PRESETS).find(key =>
    presetFields.every(id => $(id).value === (PRESETS[key][id] || defaults[id]))
  );
  function syncPresetButtons() {
    const active = activePreset();
    document.querySelectorAll('[data-preset]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.preset === active)));
  }
  document.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
    const turnOff = activePreset() === b.dataset.preset;
    presetFields.forEach(id => { $(id).value = defaults[id]; });
    if (!turnOff) Object.entries(PRESETS[b.dataset.preset]).forEach(([id, value]) => { $(id).value = value; });
    filter();
  }));
  ids.forEach(id => $(id)?.addEventListener('input', () => { $(id).dataset.lastEvent = 'input'; filter({ replace: id === 'style-search' }); }));
  $('style-sort')?.addEventListener('change', () => { $('style-sort').dataset.lastEvent = 'change'; applySort(); filter(); });
  $('clear-filters')?.addEventListener('click', () => { ids.forEach(id => { if ($(id)) $(id).value = defaults[id]; }); filter(); $('style-search').focus(); });
  $('random-style').onclick = () => { const visible = cards.filter(el => !el.hidden); if (visible.length) { const el = visible[Math.floor(Math.random() * visible.length)]; location.href = 'styles/' + el.dataset.style + '.html'; } };
  $('dna-csv')?.addEventListener('click', () => {
    const head = ['style', 'name', ...dnaKeys, 'status', 'version'].join(',');
    const rev = (C.dnaMeta || {}).review || {};
    const lines = styles.map(st => { const r = rev[st.id] || {}; return [st.id, st.name, ...dnaKeys.map(k => st.dna[k]), r.status || 'provisional', r.version || 1].map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','); });
    const blob = new Blob([head + '\n' + lines.join('\n') + '\n'], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'interfaces-visual-dna.csv'; a.click(); URL.revokeObjectURL(a.href);
  });
  window.addEventListener('popstate', () => { readParams(); filter({ writeURL: false }); });
  readParams(); filter(); collBooted = true;
}

/* ---------- Showroom (showroom.html): contact sheet + live stage ---------- */
if ($('show-frame')) {
  let f = $('show-frame'), actionLog = [], showBooted = false;
  const sheets = [...document.querySelectorAll('[data-app-section]')];
  const tabs = [...document.querySelectorAll('[data-app-tab]')];
  const rail = $('rail-track');
  const viewBtns = [...document.querySelectorAll('[data-view]')];
  const collections = [...new Set(styles.flatMap(s => s.collections || [s.collection]))].sort();
  const sel = $('sheet-collection');
  if (sel && sel.options.length <= 1) collections.forEach(c => { const o = document.createElement('option'); o.textContent = c; sel.append(o); });
  const readParams = () => {
    const p = P();
    pick('app-select', p.get('app'), 'pulse');
    pick('style-select', p.get('style'), 'swiss');
    pick('viewport', p.get('viewport'), '100%');
    if (sel) pick('sheet-collection', p.get('collection'), 'All');
    $('sheet-search').value = p.get('q') || '';
    const view = p.get('view') === 'gallery' ? 'gallery' : 'contact';
    viewBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    sheets.forEach(sec => { [...sec.querySelectorAll('.sheet-grid')].forEach(g => g.dataset.view = view); });
  };
  function sheet() {
    const a = $('app-select').value, term = ($('sheet-search') ? $('sheet-search').value : '').toLowerCase(), coll = sel ? sel.value : 'All';
    sheets.forEach(sec => { sec.hidden = sec.dataset.appSection !== a; });
    tabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.appTab === a)));
    let cards = [], n = 0;
    sheets.forEach(sec => { if (sec.dataset.appSection === a) cards = [...sec.querySelectorAll('.sheet-card')]; });
    cards.forEach(c => {
      const s = byId.get(c.dataset.style);
      const ok = (!term || c.dataset.search.includes(term)) && (coll === 'All' || (s && (s.collections || [s.collection]).includes(coll)));
      c.hidden = !ok; if (ok) n++;
    });
    const sc = $('sheet-count'); if (sc) sc.textContent = `${n} of ${cards.length} styles`;
    const empty = $('sheet-empty'); if (empty) empty.hidden = n !== 0;
    decorateCards(a);
  }
  function decorateCards(app) {
    if (!R) return;
    const ret = 'showroom.html' + location.search;
    sheets.forEach(sec => {
      const a = sec.dataset.appSection;
      sec.querySelectorAll('.sheet-card').forEach(c => {
        const thumb = c.querySelector('.sheet-thumb');
        if (thumb) thumb.href = R.withReturn(`showroom/${a}-${c.dataset.style}.html`, ret);
      });
    });
  }
  function buildRail() {
    if (!rail) return;
    const a = $('app-select').value;
    rail.replaceChildren();
    styles.forEach(s => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'rail-thumb'; b.dataset.style = s.id;
      b.setAttribute('aria-label', s.name);
      b.setAttribute('aria-pressed', String(s.id === $('style-select').value));
      const img = document.createElement('img');
      img.src = 'assets/previews/' + a + '-' + s.id + '.png'; img.alt = ''; img.width = 96; img.height = 60; img.loading = 'lazy';
      b.append(img);
      b.addEventListener('click', () => { $('style-select').value = s.id; show(); });
      rail.append(b);
    });
  }
  function inspect() {
    const body = $('inspect-body'); if (!body) return;
    const s = byId.get($('style-select').value); if (!s) return;
    const band = v => v <= 33 ? 'low' : v >= 67 ? 'high' : 'medium';
    const dnaKeys = ['structure', 'ornament', 'density', 'material', 'expression', 'geometry', 'colour'];
    const rv = ((C.dnaMeta || {}).review || {})[s.id] || {};
    body.replaceChildren();
    const h = document.createElement('h3'); h.textContent = s.name; body.append(h);
    const dl = document.createElement('dl'); dl.className = 'inspect-meta';
    [['Family', s.family], ['Kind', s.kind], ['Collection', (s.collections || [s.collection]).join(', ')], ['Composition', ((window.InterfacesStudies || {})[s.id] || {}).layout || 'shared'], ['Fonts', (s.fonts ? [(s.fonts.body || 'system'), (s.fonts.display || ''), (s.fonts.mono || '')].filter(Boolean).join(' · ') : 'system')]].forEach(([k, v]) => {
      const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd);
    });
    body.append(dl);
    const sw = document.createElement('div'); sw.className = 'swatches';
    s.colors.forEach(c => { const sp = document.createElement('span'); sp.className = 'swatch'; const i = document.createElement('i'); i.style.background = c; const tx = document.createElement('span'); tx.textContent = c; sp.append(i, tx); sw.append(sp); });
    body.append(sw);
    const ul = document.createElement('ul'); ul.className = 'inspect-dna';
    dnaKeys.forEach(k => { const li = document.createElement('li'); li.textContent = k + ': ' + band(s.dna[k]) + ' (' + s.dna[k] + ', ' + (rv.status || 'provisional') + ' v' + (rv.version || 1) + ')'; ul.append(li); });
    body.append(ul);
    const links = document.createElement('p');
    links.innerHTML = '<a href="styles/' + s.id + '.html">Monograph ↗</a> · <a href="showroom/system-' + s.id + '.html">Design system ↗</a> · <a href="specimens.html?style=' + s.id + '">Components ↗</a> · <a href="laboratory.html?app=' + encodeURIComponent($('app-select').value) + '&left=' + s.id + '">Compare ↗</a>';
    body.append(links);
  }
  function show() {
    const a = $('app-select').value, s = $('style-select').value, u = specimenSrc(a, s);
    if (f.getAttribute('src') !== u) { f.src = u; pendingReplay = true; }
    f.style.width = $('viewport').value;
    $('full-preview').href = u;
    $('compare-link').href = 'laboratory.html?' + q({ app: a, left: s });
    setURL(urlPairs(), !showBooted);
    sheet(); buildRail(); inspect();
  }
  function urlPairs() {
    const p = { app: $('app-select').value, style: $('style-select').value, viewport: $('viewport').value };
    if (sel && sel.value !== 'All') p.collection = sel.value;
    if ($('sheet-search').value) p.q = $('sheet-search').value;
    const view = viewBtns.find(b => b.getAttribute('aria-pressed') === 'true')?.dataset.view;
    if (view && view !== 'contact') p.view = view;
    return p;
  }
  let pendingReplay = false;
  ['app-select', 'style-select', 'viewport'].forEach(id => $(id).addEventListener('change', show));
  tabs.forEach(t => t.addEventListener('click', () => { $('app-select').value = t.dataset.appTab; show(); }));
  if (sel) sel.addEventListener('change', () => { setURL(urlPairs()); sheet(); });
  viewBtns.forEach(b => b.addEventListener('click', () => {
    viewBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    sheets.forEach(sec => [...sec.querySelectorAll('.sheet-grid')].forEach(g => g.dataset.view = b.dataset.view));
    setURL(urlPairs()); sheet();
  }));
  $('sheet-search')?.addEventListener('input', () => { setURL(urlPairs(), true); sheet(); });
  const clear = () => { if (sel) sel.value = 'All'; $('sheet-search').value = ''; setURL(urlPairs(), true); sheet(); };
  $('sheet-clear')?.addEventListener('click', clear);
  $('sheet-empty-clear')?.addEventListener('click', clear);
  $('reset-preview').onclick = () => { actionLog = []; msg(f, { type: 'interfaces:action', action: 'reset' }); };
  $('rail-prev').onclick = () => stepStyle(-1);
  $('rail-next').onclick = () => stepStyle(1);
  function stepStyle(d) { const i = styleIds.indexOf($('style-select').value); $('style-select').value = styleIds[(i + d + styleIds.length) % styleIds.length]; show(); }
  document.addEventListener('keydown', e => {
    if (!f) return; const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepStyle(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepStyle(1); }
  });
  window.addEventListener('message', e => {
    if (e.source !== f.contentWindow || !e.data || typeof e.data !== 'object') return;
    if (e.data.type === 'interfaces:action') { if (e.data.action === 'reset') actionLog = []; else actionLog.push([e.data.action, e.data.value]); }
    if (e.data.type === 'interfaces:ready' && pendingReplay) { pendingReplay = false; actionLog.forEach(([a, v]) => msg(f, { type: 'interfaces:action', action: a, value: v === undefined ? null : v })); }
  });
  window.addEventListener('popstate', () => { readParams(); show(); });
  readParams(); show(); showBooted = true;
}

/* ---------- Preview frames resize to specimen height ---------- */
document.querySelectorAll('.preview iframe').forEach(fr => {
  let lastWidth = fr.clientWidth;
  window.addEventListener('message', e => {
    if (e.source !== fr.contentWindow || !e.data || typeof e.data !== 'object') return;
    if (e.data.type === 'interfaces:height' && Number.isFinite(e.data.value)) {
      // The child reports at least its viewport height. On a wider layout,
      // shrink first and let its resize event report the new content height.
      const wider = fr.clientWidth > lastWidth;
      lastWidth = fr.clientWidth;
      if (wider && fr.offsetHeight > 320 && document.body.classList.contains('page-monograph')) {
        fr.style.height = '320px';
        return;
      }
      const h = Math.max(320, Math.ceil(e.data.value) + 2);
      if (Math.abs(h - fr.offsetHeight) > 2) fr.style.height = h + 'px';
    }
  });
});

/* ---------- Laboratory (laboratory.html) ---------- */
if ($('left-frame')) {
  let labBooted = false;
  let l = $('left-frame'), r = $('right-frame'), token = null, ready = { left: false, right: false }, pendingScenario = P().get('scenario');
  const scenarioActions = {
    morning: [['reset']], disruption: [['reset'], ['alerts']], week: [['reset'], ['range', 'week']], fahrenheit: [['reset'], ['units', 'f']],
    front: [['reset']], story: [['reset'], ['select', 'a']], saved: [['reset'], ['save', 'a'], ['savedOnly']],
    find: [['reset'], ['field', { field: 'query', value: 'domestic' }]], empty: [['reset'], ['field', { field: 'query', value: 'zzzzzz' }]], savedRecords: [['reset'], ['save', 'b'], ['savedOnly']]
  };
  const scenarioLabels = {
    pulse: { morning: 'Ordinary morning', disruption: 'Travel disruption shown', week: 'Weekly energy reading', fahrenheit: 'Fahrenheit units' },
    daily: { front: 'Front page', story: 'Read the lead story', saved: 'Saved stories only' },
    archive: { find: 'Find a record (“domestic”)', empty: 'No results', savedRecords: 'Saved records only' }
  };
  pick('lab-app', P().get('app'), 'pulse');
  pick('left-style', P().get('left'), 'swiss');
  pick('right-style', P().get('right'), 'brutal');
  pick('lab-width', P().get('width'), '100%');
  function fillScenarios() {
    const a = $('lab-app').value, sel = $('lab-scenario'); if (!sel) return;
    sel.replaceChildren();
    const blank = document.createElement('option'); blank.value = ''; blank.textContent = 'Load scenario…'; sel.append(blank);
    Object.entries(scenarioLabels[a] || {}).forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.append(o); });
  }
  function applyScenario(v) {
    if (!v || !scenarioActions[v]) return;
    [l, r].forEach(fr => { scenarioActions[v].forEach(([a, val]) => msg(fr, { type: 'interfaces:action', action: a, value: val === undefined ? null : val })); });
    $('lab-status').textContent = 'Both ready · scenario “' + ((scenarioLabels[$('lab-app').value] || {})[v] || v) + '” sent to both specimens. Use Reset for canonical state.';
    setURL(labURL());
  }
  function currentDisplay() {
    const pressed = ['view-both', 'view-left', 'view-right'].map(id => $(id)).find(b => b && b.getAttribute('aria-pressed') === 'true');
    return pressed ? pressed.id : 'view-both';
  }
  function applyDisplay(id) {
    const cmp = document.querySelector('.compare');
    cmp.classList.remove('show-left', 'show-right');
    if (id === 'view-left') cmp.classList.add('show-left');
    if (id === 'view-right') cmp.classList.add('show-right');
    ['view-both', 'view-left', 'view-right'].forEach(x => $(x)?.setAttribute('aria-pressed', String(x === id)));
  }
  function labURL() {
    const pairs = { app: $('lab-app').value, left: $('left-style').value, right: $('right-style').value, width: $('lab-width').value };
    if ($('lab-scenario') && $('lab-scenario').value) pairs.scenario = $('lab-scenario').value;
    const d = currentDisplay();
    if (d !== 'view-both') pairs.display = d === 'view-left' ? 'left' : 'right';
    return pairs;
  }
  function status() {
    const s = $('lab-status'); if (!s) return;
    if (!(ready.left && ready.right)) s.textContent = 'Waiting for specimens…';
    else if (!$('sync').checked) s.textContent = 'Both ready · independent interaction mode.';
    else s.textContent = 'Both ready · actions synchronised. Reset both for identical starting state.';
  }
  function overlay(fr) { msg(fr, { type: 'interfaces:overlay', enabled: $('overlay').checked }); }
  function resetToken() {
    token = null;
    const s = byId.get($('left-style').value); if (s && s.colors[2]) $('accent').value = s.colors[2];
    msg(l, { type: 'interfaces:token', key: '--accent', value: null });
    const exp = $('experiment-state'); if (exp) exp.hidden = true;
    $('lab-status').textContent = 'Canonical token restored.';
  }
  function compare() {
    const a = $('lab-app').value, ls = $('left-style').value, rs = $('right-style').value;
    ready = { left: false, right: false };
    [[l, ls, 'left'], [r, rs, 'right']].forEach(([fr, s, side]) => {
      const u = specimenSrc(a, s, true);
      if (fr.getAttribute('src') !== u) { fr.src = u; msg(side === 'left' ? r : l, { type: 'interfaces:action', action: 'reset' }); }
      fr.style.width = $('lab-width').value;
      $(side + '-label').textContent = name(s);
      const open = $(side + '-open'); if (open) open.href = specimenSrc(a, s);
    });
    setURL(labURL(), !labBooted);
    fillScenarios(); resetToken(); status();
  }
  $('lab-app').addEventListener('change', () => { pendingScenario = null; if ($('lab-scenario')) $('lab-scenario').value = ''; compare(); });
  ['left-style', 'right-style'].forEach(id => $(id).addEventListener('change', compare));
  $('lab-swap').onclick = () => { const a = $('left-style').value; $('left-style').value = $('right-style').value; $('right-style').value = a; compare(); };
  [['view-both'], ['view-left'], ['view-right']].forEach(([id]) => {
    const b = $(id); if (!b) return;
    b.onclick = () => { applyDisplay(id); setURL(labURL()); };
  });
  $('lab-width').onchange = () => { l.style.width = r.style.width = $('lab-width').value; setURL(labURL()); };
  $('lab-reset').onclick = () => { [l, r].forEach(fr => msg(fr, { type: 'interfaces:action', action: 'reset' })); resetToken(); };
  $('overlay').onchange = () => [l, r].forEach(overlay);
  $('sync').onchange = () => status();
  $('lab-scenario').onchange = () => applyScenario($('lab-scenario').value);
  $('accent').oninput = () => { token = $('accent').value; msg(l, { type: 'interfaces:token', key: '--accent', value: token }); const exp = $('experiment-state'); if (exp) exp.hidden = false; $('lab-status').textContent = 'Experimental left accent: ' + token; };
  $('reset-token').onclick = resetToken;
  $('export-token').onclick = () => {
    const blob = new Blob([`:root { --accent: ${token || $('accent').value}; }\n`], { type: 'text/css' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'interfaces-token.css'; a.click(); URL.revokeObjectURL(a.href);
  };
  $('share').onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); $('lab-status').textContent = 'Comparison URL copied.'; }
    catch { $('lab-status').textContent = 'Copy this URL from the address bar: ' + location.href; }
  };
  window.addEventListener('message', e => {
    if ((location.protocol === 'file:' ? e.origin !== 'null' : e.origin !== location.origin) || ![l.contentWindow, r.contentWindow].includes(e.source) || !e.data || typeof e.data !== 'object') return;
    const from = e.source === l.contentWindow ? l : r, to = from === l ? r : l;
    if (e.data.type === 'interfaces:ready') {
      ready[from === l ? 'left' : 'right'] = true; overlay(from);
      if (from === l && token) msg(l, { type: 'interfaces:token', key: '--accent', value: token });
      if (pendingScenario && ready.left && ready.right) { const v = pendingScenario; pendingScenario = null; $('lab-scenario').value = v; applyScenario(v); }
      else status();
    }
    if (e.data.type === 'interfaces:action' && $('sync').checked) msg(to, e.data);
  });
  window.addEventListener('popstate', () => {
    const p = P();
    pick('lab-app', p.get('app'), 'pulse'); pick('left-style', p.get('left'), 'swiss');
    pick('right-style', p.get('right'), 'brutal'); pick('lab-width', p.get('width'), '100%');
    pendingScenario = p.get('scenario');
    applyDisplay(p.get('display') === 'left' ? 'view-left' : p.get('display') === 'right' ? 'view-right' : 'view-both');
    compare();
  });
  const bootDisplay = P().get('display');
  if (bootDisplay === 'left' || bootDisplay === 'right') applyDisplay(bootDisplay === 'left' ? 'view-left' : 'view-right');
  compare(); labBooted = true;
}

/* ---------- Component specimens (specimens.html) ---------- */
if ($('component-grid')) {
  let specBooted = false;
  pick('component-select', P().get('component'), 'button');
  pick('component-style', P().get('style'), 'all');
  function mount(el, url) { const f = el.querySelector('iframe'); if (f && f.getAttribute('src') !== url) f.src = url; }
  let io = null;
  function update() {
    const c = $('component-select').value, s = $('component-style').value;
    [...$('component-grid').children].forEach(el => {
      el.hidden = s !== 'all' && s !== el.dataset.style;
      const url = `showroom/component-${el.dataset.style}.html?component=${c}`;
      el.dataset.url = url;
      el.querySelector('.component-link').href = url;
      const f = el.querySelector('iframe'); if (f) f.dataset.src = url;
      if (s !== 'all' || !io || el.querySelector('iframe').getAttribute('src')) mount(el, url);
    });
    if (s === 'all' && io) [...$('component-grid').children].forEach(el => { if (!el.hidden && !el.querySelector('iframe').getAttribute('src')) io.observe(el); });
    setURL({ component: c, style: s }, !specBooted);
  }
  if ('IntersectionObserver' in window) io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { mount(e.target, e.target.dataset.url); io.unobserve(e.target); } }); }, { rootMargin: '600px' });
  ['component-select', 'component-style'].forEach(id => $(id).onchange = update);
  window.addEventListener('popstate', update);
  update(); specBooted = true;
}

/* ---------- Homepage comparison hero: two independent style selectors ---------- */
if ($('hero-left') && $('hero-right')) {
  const cmp = $('hero-compare');
  const panes = ['left', 'right'].map(side => ({
    sel: $('hero-' + side),
    img: $('hero-' + side + '-img'),
    cap: $('hero-' + side + '-cap'),
    live: $('hero-' + side + '-live'),
    link: $('hero-' + side + '-link')
  }));
  const upd = () => {
    const sides = panes.map(p => p.sel.value);
    panes.forEach(p => {
      const s = p.sel.value, n = name(s);
      p.img.src = 'assets/previews/pulse-' + s + '.png';
      p.img.alt = 'Pulse rendered in ' + n + ' — static preview';
      p.cap.textContent = n;
      p.live.href = 'showroom/pulse-' + s + '.html';
      p.live.setAttribute('aria-label', 'Open Pulse in ' + n);
      p.link.href = 'showroom/pulse-' + s + '.html';
      p.link.setAttribute('aria-label', 'Open Pulse in ' + n);
    });
    cmp.href = 'laboratory.html?' + q({ app: 'pulse', left: sides[0], right: sides[1] });
  };
  panes.forEach(p => {
    p.img.addEventListener('load', () => {
      p.img.width = p.img.naturalWidth;
      p.img.height = p.img.naturalHeight;
    });
    p.sel.addEventListener('change', upd);
  });
  upd();
}

/* ---------- Masthead counts from the catalogue ---------- */
{
  const st = document.querySelector('.mast-stats');
  if (st && C.styles && C.styles.length) {
    const langs = C.styles.length;
    st.textContent = `${langs} design languages · ${langs * 3} application specimens · ${langs} design systems`;
  }
}

/* ---------- Search (search.html) ---------- */
if ($('global-search')) {
  const field = $('global-search'), results = $('search-results');
  const order = ['Style', 'Application', 'Component', 'Journal', 'Reference'];
  function search() {
    const term = field.value.trim().toLowerCase(), words = term.split(/\s+/).filter(Boolean);
    const hits = C.search.filter(x => words.every(w => (x.title + ' ' + x.kind + ' ' + x.description + ' ' + (x.aliases || '')).toLowerCase().includes(w)));
    results.replaceChildren();
    $('search-count').textContent = hits.length + ' results';
    const groups = new Map();
    hits.forEach(h => { if (!groups.has(h.kind)) groups.set(h.kind, []); groups.get(h.kind).push(h); });
    order.forEach(kind => {
      const list = groups.get(kind); if (!list) return;
      const sec = document.createElement('section'); sec.className = 'search-group';
      const h = document.createElement('h2'); h.textContent = kind + 's'; sec.append(h);
      list.slice(0, 50).forEach(hit => {
        const a = document.createElement('article'); a.className = 'search-result';
        const k = document.createElement('p'); k.className = 'meta'; k.textContent = hit.kind;
        const h2 = document.createElement('h3'), link = document.createElement('a');
        link.href = hit.url; link.textContent = hit.title; h2.append(link);
        const p = document.createElement('p'); p.textContent = hit.description.slice(0, 240) + (hit.description.length > 240 ? '…' : '');
        a.append(k, h2, p); sec.append(a);
      });
      results.append(sec);
    });
    if (!hits.length) { const p = document.createElement('p'); p.textContent = 'No matches. Try a broader term, e.g. “Minitel”, “Rams” or “3.1”.'; results.append(p); }
    setURL({ q: field.value }, true);
  }
  field.value = P().get('q') || '';
  field.addEventListener('input', search);
  window.addEventListener('popstate', () => { field.value = P().get('q') || ''; search(); });
  search();
}

/* ---------- Monograph back link from a validated return context ---------- */
if (document.body.classList.contains('page-monograph')) {
  const ret = retVal();
  if (ret) {
    const main = $('main');
    const label = ret.startsWith('showroom.html') ? 'Back to showroom' : 'Back to collection';
    const p = document.createElement('p'); p.className = 'back';
    const a = document.createElement('a'); a.href = '../' + ret; a.textContent = '← ' + label;
    p.append(a); main.prepend(p);
  }
}
})();
