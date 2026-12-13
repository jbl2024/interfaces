/* Search only the generated catalogue. URLs identify documents, style IDs join them. */
window.InterfacesSearch = (() => {
  'use strict';
  const pageSize = 20;
  const types = new Map([
    ['all', 'All'], ['style', 'Styles'], ['application', 'Applications'],
    ['design-system', 'Design systems'], ['article', 'Journal']
  ]);
  const roles = {
    pulse: 'Personal dashboard', daily: 'Fictional newspaper',
    archive: 'Searchable digital library', system: 'Component reference'
  };
  const names = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
  const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '')
    .toLowerCase();
  const normalize = value => fold(value).trim().replace(/\s+/g, ' ');

  // Map folded matches back to the original spelling, including combining accents.
  function ranges(text, tokens) {
    const folded = fold(text);
    const offsets = [];
    if (folded.length !== text.length) {
      for (const match of text.matchAll(/.\p{M}*/gu)) {
        const length = fold(match[0]).length;
        for (let i = 0; i < length; i++) offsets.push(match.index);
      }
      offsets.push(text.length);
    }
    const hits = [];
    for (const token of tokens) {
      if (!token) continue;
      let start = folded.indexOf(token);
      while (start !== -1) {
        const end = start + token.length;
        hits.push([offsets[start] ?? start, offsets[end] ?? end]);
        start = folded.indexOf(token, end);
      }
    }
    return hits.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  }

  function articleCopy(doc, tokens) {
    const visible = normalize([doc.title, doc.category, doc.description].join(' '));
    const missing = tokens.filter(token => !visible.includes(token));
    if (!missing.length || !doc.text) return doc.description;

    const text = doc.text;
    const phrase = tokens.join(' ');
    const [hit] = ranges(text, doc.fields[4].includes(phrase) ? [phrase] : missing);
    if (!hit) return doc.description;
    const [start, end] = hit;
    // Prefer whole sentences, then clip at word boundaries for long passages.
    const left = Math.max(0, start - 80);
    const before = text.slice(left, start);
    const boundary = before.search(/[^.!?]*$/);
    const from = boundary ? left + boundary : (left ? text.lastIndexOf(' ', left) + 1 : 0);
    const limit = Math.max(end, from + 210);
    const after = text.slice(end, limit);
    const stops = [...after.matchAll(/[.!?](?=\s|$)/g)];
    const last = stops.at(-1);
    const to = last ? end + last.index + 1 : Math.max(end, text.lastIndexOf(' ', limit));
    const clipped = !last && limit < text.length;
    return (from && !boundary ? '…' : '') + text.slice(from, clipped || last ? to : undefined).trim()
      + (clipped ? '…' : '');
  }

  function prepare(catalog, routes) {
    const seen = new Set(), documents = [];
    for (const entry of catalog.search) {
      if (!entry?.url || !entry.title || seen.has(entry.url)) continue;
      const reference = ['Component', 'Reference'].includes(entry.kind);
      const type = reference ? 'reference' : entry.type;
      if (!reference && (!types.has(type) || type === 'all')) continue;
      const style = routes.getStyle(entry.styleId);
      const app = entry.applicationId;
      if (!reference && type !== 'article' && !style) continue;
      if (app && !routes.appLabel(app)) continue;
      seen.add(entry.url);
      const role = roles[app];
      const title = normalize(entry.title);
      const metadata = [entry.kind, type === 'article' ? 'article' : '', style?.family, ...(style?.collections || []),
        role, entry.category, entry.published].filter(Boolean).join(' ');
      documents.push({
        ...entry, type, style, role, appName: routes.appLabel(app),
        order: routes.appIds.indexOf(app),
        thumbnail: style ? routes.previewPath(app || 'pulse', style.id) : entry.thumbnail,
        fields: [title, normalize(entry.aliases), normalize(metadata),
          normalize(entry.description), normalize(entry.text)],
        words: new Set(title.split(/[^\p{L}\p{N}]+/u))
      });
    }
    return documents;
  }

  // Each token earns only its strongest field match, independent of repetition.
  function score(doc, query, tokens) {
    const [title, aliases, metadata, description, body] = doc.fields;
    if (title === query) return 120;
    if (title.startsWith(query)) return 100;
    let points = 0;
    for (const token of tokens) {
      if (doc.words.has(token)) points += 70;
      else if (title.includes(token)) points += 55;
      else if (aliases.includes(token)) points += 40;
      else if (metadata.includes(token)) points += 25;
      else if (description.includes(token)) points += 12;
      else if (body.includes(token)) points += 3;
      else return 0;
    }
    return points / tokens.length + (doc.fields.some(field => field.includes(query)) ? 5 : 0);
  }

  function group(matches) {
    const groups = new Map();
    for (const match of matches) {
      const { style, styleId } = match.doc;
      if (!style) continue;
      let item = groups.get(styleId);
      if (!item) {
        item = { ...match, name: style.name, members: [] };
        groups.set(styleId, item);
      }
      item.members.push(match.doc);
      if (match.score > item.score) {
        item.doc = match.doc;
        item.score = match.score;
      }
    }
    for (const item of groups.values()) item.members.sort((a, b) => a.order - b.order);
    return [...groups.values()];
  }

  function compare(sort) {
    return (a, b) => {
      const byName = names.compare(a.name, b.name);
      let priority = 0;
      if (sort === 'relevance') priority = b.score - a.score;
      if (sort === 'newest' || sort === 'oldest') {
        priority = a.doc.published.localeCompare(b.doc.published) * (sort === 'newest' ? -1 : 1);
      }
      return priority || (sort === 'za' ? -byName : byName) || a.doc.url.localeCompare(b.doc.url);
    };
  }

  function search(documents, state) {
    const query = normalize(state.q);
    const tokens = [...new Set(query.split(' '))];
    const counts = Object.fromEntries([...types.keys()].map(type => [type, 0]));
    const hits = [], references = [];
    if (query) for (const doc of documents) {
      const rank = score(doc, query, tokens);
      if (!rank) continue;
      if (doc.type === 'reference') {
        references.push(doc);
        continue;
      }
      counts.all++;
      counts[doc.type]++;
      hits.push({ doc, score: rank, name: doc.type === 'design-system' ? doc.style.name : doc.title });
    }
    const type = types.has(state.type) && counts[state.type] ? state.type : 'all';
    const sorts = type === 'article'
      ? { relevance: 'Relevance', newest: 'Newest first', oldest: 'Oldest first' }
      : { relevance: 'Relevance', az: 'Name A–Z', za: 'Name Z–A' };
    const sort = query && Object.hasOwn(sorts, state.sort) ? state.sort : 'relevance';
    const order = compare(sort);
    const selected = type === 'all' ? hits : hits.filter(hit => hit.doc.type === type);
    const groups = type === 'all' ? group(selected) : [];
    const items = type === 'all'
      ? groups.sort(order).concat(selected.filter(hit => hit.doc.type === 'article').sort(order))
      : selected.sort(order);
    const pages = Math.ceil(items.length / pageSize);
    const page = Number.isSafeInteger(state.page) && state.page > 0 ? Math.min(state.page, pages || 1) : 1;
    const start = (page - 1) * pageSize;
    return {
      type, sort, sorts, counts, tokens, languages: groups.length, references,
      page, pages, start, total: items.length, items: items.slice(start, start + pageSize)
    };
  }
  return { prepare, search, types, ranges, articleCopy };
})();
