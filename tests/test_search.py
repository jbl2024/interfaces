"""Search contracts against the generated catalogue, without a browser."""
from pathlib import Path
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]


@unittest.skipUnless(shutil.which('node'), 'node not available')
class SearchTests(unittest.TestCase):
    def run_search(self, code):
        script = """
global.window = {};
const assert = require('node:assert/strict');
require('./assets/catalog.js');
require('./assets/routes.js');
require('./assets/search-index.js');
const {InterfacesCatalog: catalog, InterfacesRoutes: routes, InterfacesSearch: engine} = window;
const docs = engine.prepare(catalog, routes);
const find = (q, opts = {}) => engine.search(docs, {q, ...opts});
""" + code
        proc = subprocess.run(['node', '-e', script], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)

    def test_grouping_and_counts(self):
        self.run_search("""
const cyber = docs.filter(d => d.styleId === 'cyberpunk').reverse();
const result = engine.search(cyber, {q: '  CYBER '});
assert.deepEqual(result.counts, {all: 5, style: 1, application: 3, 'design-system': 1, article: 0});
assert.equal(result.total, 1);
assert.deepEqual(result.items[0].members.map(d => d.applicationId),
                 [undefined, 'pulse', 'daily', 'archive', 'system']);
assert.equal(result.items[0].doc.thumbnail, routes.previewPath('pulse', 'cyberpunk'));
const archive = engine.search(cyber, {q: 'searchable digital library'});
assert.equal(archive.counts.all, 1);
assert.equal(archive.items[0].members.length, 1);
assert.equal(archive.items[0].doc.applicationId, 'archive');
assert.equal(find('amiga').items[0].doc.styleId, 'amiga');
assert.equal(find('art   DÉCO').items[0].name, 'Art Deco');
assert.equal(find('dark mode', {type:'article'}).items[0].doc.slug, 'dark-mode');
assert.equal(find('   ').total, 0);
assert.equal(find('zzz-no-match', {type:'style', page:42}).type, 'all');
""")

    def test_excerpts_and_literal_matches(self):
        self.run_search(r"""
const amiga = find('Amiga', {type: 'article'});
assert.equal(amiga.type, 'article');
for (const {doc} of amiga.items) {
  const copy = engine.articleCopy(doc, amiga.tokens);
  assert.match(copy, /Amiga/i);
  assert(!copy.includes('PCs .'));
  assert(copy.length < 230);
}
const dark = find('dark mode', {type: 'article'});
const essay = dark.items[0].doc;
assert.equal(engine.articleCopy(essay, dark.tokens), essay.description);
assert.equal(engine.articleCopy(essay, ['nonexistent']), essay.description);
assert.deepEqual(engine.ranges('Art Déco', ['deco']), [[4, 8]]);
assert.deepEqual(engine.ranges('De\u0301co', ['deco']), [[0, 5]]);
assert.deepEqual(engine.ranges('a+b and a+b', ['a+b']), [[0, 3], [8, 11]]);
""")

    def test_group_pagination_and_filters(self):
        self.run_search("""
const broad = find('design');
const apps = find('design', {type:'application', sort:'za'});
assert.deepEqual(apps.counts, broad.counts);
assert.equal(broad.total, broad.languages + broad.counts.article);
assert.equal(broad.items.length, 20);
assert.equal(apps.total, apps.counts.application);
assert(apps.items.every(item => item.doc.type === 'application' && !item.members));
const ids = new Set();
for (let page = 1; page <= broad.pages; page++) {
  for (const item of find('design', {page}).items) {
    for (const doc of item.members || [item.doc]) ids.add(doc.url);
  }
}
assert.equal(ids.size, broad.counts.all);
assert.equal(find('design', {page:9999}).page, broad.pages);
assert.equal(find('design', {page:-1, type:'bogus'}).page, 1);
const journal = find('article', {type:'article', sort:'oldest'});
const dates = journal.items.map(item => item.doc.published);
assert.deepEqual(dates, dates.slice().sort());
assert(journal.items.every(item => !item.members && item.doc.category));
const duplicate = {...catalog, search:[...catalog.search, catalog.search[0], {type:'unknown'}]};
assert.equal(engine.prepare(duplicate, routes).length, docs.length);
""")
