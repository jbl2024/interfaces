// Boot harness: executes an assembled apps.js once per style/app combo with a
// stub DOM and reports combos that throw or never post interfaces:ready.
// Prints "TITLE <style>/<app> <document.title>" for renderers that set a title,
// so tests can observe which dispatch path actually ran.
// Usage: node tests/boot_harness.js <apps.js> <catalog.json>
'use strict';
const fs = require('fs');

const appsPath = process.argv[2];
const code = fs.readFileSync(appsPath, 'utf8');
const profilesPath = require('path').join(require('path').dirname(appsPath), 'study-profiles.js');
const profilesCode = fs.existsSync(profilesPath) ? fs.readFileSync(profilesPath, 'utf8') : '';
const catalog = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const APPS = ['pulse', 'daily', 'archive', 'system', 'component'];

function makeEl(record) {
  return new Proxy(function () {}, {
    get(t, k) {
      if (k === '_html' && record) return record.html;
      if (k === Symbol.toPrimitive) return () => 0;
      if (k === Symbol.iterator) return function* () {};
      if (k === 'valueOf') return () => 0;
      if (k === 'toString') return () => '';
      if (k === 'dataset') return {};
      if (k === 'classList') return { contains: () => false, toggle() {}, add() {}, remove() {} };
      if (k === 'style') return { setProperty() {}, removeProperty() {} };
      if (k === 'length') return 0;
      return makeEl();
    },
    set(t, k, v) { if (k === 'innerHTML' && record) record.html = String(v); return true; },
    has() { return true; },
    apply() { return makeEl(); },
    construct() { return makeEl(); },
  });
}

let failures = 0;
let combos = 0;
for (const style of catalog.order) {
  for (const app of APPS) {
    combos++;
    const state = { ready: false };
    const record = { html: '' };
    const rootEl = makeEl(record);
    const documentStub = {
      querySelector: (sel) => (sel === '#app' ? rootEl : makeEl()),
      querySelectorAll: () => [],
      getElementById: () => makeEl(),
      addEventListener() {},
      createElement: () => makeEl(),
      createElementNS: () => makeEl(),
      documentElement: makeEl(),
      body: {
        dataset: { style, app },
        classList: { contains: () => false, toggle() {}, add() {}, remove() {} },
        style: { setProperty() {}, removeProperty() {} },
        scrollHeight: 0,
      },
      title: '',
    };
    globalThis.document = documentStub;
    globalThis.location = { search: '', protocol: 'file:', origin: 'null', href: '' };
    globalThis.parent = { postMessage(m) { if (m && m.type === 'interfaces:ready') state.ready = true; } };
    globalThis.window = globalThis;
    globalThis.self = globalThis;
    globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    globalThis.addEventListener = () => {};
    globalThis.removeEventListener = () => {};
    globalThis.InterfacesProfiles = new Proxy({}, { get: () => makeEl() });
    if (profilesCode) new Function('window', profilesCode)(globalThis);
    // styles missing from study-profiles.js (e.g. test probes) get a default
    globalThis.InterfacesStudies = new Proxy(globalThis.InterfacesStudies || {}, {
      get(t, k) { return t[k] || { name: String(k), layout: 'modules' }; },
    });
    globalThis.requestAnimationFrame = (cb) => { try { cb(0); } catch (e) {} return 0; };
    globalThis.cancelAnimationFrame = () => {};
    try {
      new Function(code)();
      if (!state.ready) { console.log(`NORREADY ${style}/${app}`); failures++; }
      if (documentStub.title) console.log(`TITLE ${style}/${app} ${documentStub.title}`);
      const domHash = require('crypto').createHash('sha256').update(record.html).digest('hex').slice(0, 16);
      console.log(`DOM ${style}/${app} ${domHash} len=${record.html.length}`);
      if (process.env.DUMP === `${style}/${app}`) fs.writeFileSync(process.env.DUMP_OUT, record.html);
    } catch (e) {
      console.log(`THROW ${style}/${app}: ${e && e.message}`);
      failures++;
    }
  }
}
console.log(`boot combos=${combos} failures=${failures}`);
process.exit(failures ? 1 : 0);
