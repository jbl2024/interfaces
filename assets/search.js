(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const input = $('global-search'), clear = $('clear-search'), filters = $('search-filters');
  const results = $('search-results'), pages = $('search-pages'), summary = $('search-count');
  const sort = $('search-sort'), related = $('search-related');
  const engine = window.InterfacesSearch, routes = window.InterfacesRoutes;
  const labels = {
    all: 'result', style: 'matching design language', application: 'application specimen',
    'design-system': 'design system', article: 'Journal article'
  };
  const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const quantity = (n, label) => n + ' ' + label + (n === 1 ? '' : 's');
  const arrow = () => {
    const span = element('span', '→');
    span.setAttribute('aria-hidden', 'true');
    return span;
  };

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(title, url) {
    const a = element('a', title);
    a.href = url;
    return a;
  }

  function specimenRows(members, heading) {
    const rows = element('div', '', 'result-rows');
    const apps = members.filter(doc => doc.type === 'application');
    const system = members.find(doc => doc.type === 'design-system');
    function row(doc) {
      const a = link('', doc.url);
      a.className = 'search-row';
      a.setAttribute('aria-label', doc.title + ' — ' + doc.role);
      a.append(element('strong', doc.appName), element('small', doc.role), arrow());
      return a;
    }
    if (apps.length) {
      const section = element('section');
      section.append(element(heading, 'Application specimens', 'search-label'), ...apps.map(row));
      rows.append(section);
    }
    if (system) rows.append(row(system));
    return rows;
  }

  function highlight(node, tokens) {
    const text = node.textContent;
    const hits = engine.ranges(text, tokens);
    if (!hits.length) return;
    node.replaceChildren();
    let cursor = 0;
    for (const [start, end] of hits) {
      if (end <= cursor) continue;
      node.append(text.slice(cursor, start), element('mark', text.slice(Math.max(start, cursor), end)));
      cursor = end;
    }
    node.append(text.slice(cursor));
  }

  function result({ doc, members }, inSection, tokens) {
    const group = Boolean(members);
    const article = element('article', '', group ? 'language-group' : '');
    if (doc.type === 'style') article.classList.add('style-preview');
    if (doc.type === 'article') article.classList.add('journal-hit');
    const content = element('div');
    const style = doc.style;
    let title = doc.title, url = doc.url, metadata = doc.role, copy = doc.description;
    if (group || doc.type === 'style') {
      title = style.name;
      url = routes.monographPath(style.id);
      metadata = style.collection;
      copy = style.tag || style.cardDescription;
    } else if (doc.type === 'article') {
      metadata = [doc.category, date.format(new Date(doc.published))].filter(Boolean).join(' · ');
      copy = engine.articleCopy(doc, tokens);
    } else if (doc.type === 'design-system') {
      title = style.name;
    }

    if (doc.thumbnail) {
      const preview = link('', url);
      preview.className = 'result-thumbnail';
      // The title provides the accessible link to the same destination.
      preview.tabIndex = -1;
      preview.setAttribute('aria-hidden', 'true');
      const image = element('img');
      image.alt = '';
      image.width = 280;
      image.height = 210;
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        preview.remove();
        article.classList.add('text-only');
      });
      image.src = doc.thumbnail;
      preview.append(image);
      article.append(preview);
    } else article.classList.add('text-only');

    if (metadata) content.append(element('p', metadata, 'search-label'));
    const heading = element(inSection ? 'h3' : 'h2', '', 'result-title');
    const destination = link(title, url);
    if (!group && doc.type === 'design-system') destination.setAttribute('aria-label', title + ' design system');
    heading.append(destination);
    content.append(heading);
    if (copy) content.append(element('p', copy, 'result-copy'));
    if (group && members.some(d => d.applicationId)) {
      content.append(specimenRows(members, inSection ? 'h4' : 'h3'));
    }
    for (const node of content.querySelectorAll('p, .result-title a, strong, small')) {
      highlight(node, tokens);
    }
    article.append(content);
    return article;
  }

  function renderItems(view) {
    results.replaceChildren();
    if (!view.total) {
      results.append(element('p', 'Try a different spelling, fewer words or a broader search term.'),
        link('Browse the collection →', 'styles.html'));
    }
    const mixed = view.type === 'all' && view.languages && view.counts.article;
    let parent = results, section;
    for (const item of view.items) {
      const label = item.members ? 'Design languages & specimens' : 'From the Journal';
      if (mixed && section !== label) {
        section = label;
        parent = element('section');
        parent.append(element('h2', section, 'search-label search-section'));
        results.append(parent);
      }
      parent.append(result(item, mixed, view.tokens));
    }
    related.hidden = view.type !== 'all' || !view.references.length;
    related.replaceChildren();
    if (!related.hidden) {
      related.append(element('h2', 'Related references', 'search-label'));
      for (const ref of view.references) related.append(link(ref.title, ref.url));
    }
  }

  function renderPages(view) {
    pages.replaceChildren();
    pages.hidden = view.pages < 2;
    if (pages.hidden) return;
    const label = view.type === 'all' ? 'result group' : labels[view.type];
    pages.append(element('p', 'Showing ' + (view.start + 1) + '–' +
      (view.start + view.items.length) + ' of ' + quantity(view.total, label)));
    function button(text, page) {
      const b = element('button', text);
      if (page === view.page) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => {
        update({ ...state, page }, 'push');
        summary.focus({ preventScroll: true });
        summary.scrollIntoView({ block: 'start' });
      });
      pages.append(b);
    }
    if (view.page > 1) button('← Previous', view.page - 1);
    for (let n = 1; n <= view.pages; n++) button(String(n), n);
    if (view.page < view.pages) button('Next →', view.page + 1);
  }

  function renderControls(view) {
    for (const button of filters.children) {
      const type = button.dataset.filter;
      button.textContent = engine.types.get(type) + ' (' + view.counts[type] + ')';
      button.disabled = type !== 'all' && !view.counts[type];
      button.setAttribute('aria-pressed', String(type === view.type));
    }
    const count = view.counts[view.type];
    let message = quantity(count, labels[view.type]);
    if (view.type === 'all') {
      if (view.languages) message += ' · ' + quantity(view.languages, 'design language');
      if (view.counts.article) message += ' · ' + quantity(view.counts.article, 'essay');
    }
    summary.textContent = count ? message : 'No results for “' + state.q.trim() + '”.';
    sort.hidden = !count;
    sort.replaceChildren(...Object.entries(view.sorts).map(([key, text]) => new Option(text, key)));
    sort.value = view.sort;
  }

  function readURL() {
    const params = new URLSearchParams(location.search);
    return { q: params.get('q') || '', type: params.get('type'),
      sort: params.get('sort'), page: Number(params.get('page')) };
  }

  function writeURL(mode) {
    const params = new URLSearchParams();
    if (state.q.trim()) {
      params.set('q', state.q);
      if (state.type !== 'all') params.set('type', state.type);
      if (state.sort !== 'relevance') params.set('sort', state.sort);
      if (state.page > 1) params.set('page', state.page);
    }
    const url = location.pathname + (params.size ? '?' + params : '');
    if (url !== location.pathname + location.search) {
      history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
    }
  }

  let state, documents, beforeTyping;
  function update(next, mode) {
    const view = engine.search(documents, next);
    state = { q: next.q, type: view.type, sort: view.sort, page: view.page };
    if (input.value !== state.q) input.value = state.q;
    clear.hidden = !input.value;
    const empty = !state.q.trim();
    $('search-start').hidden = !empty;
    $('search-region').hidden = empty;
    if (!empty) {
      renderControls(view);
      renderItems(view);
      renderPages(view);
    } else {
      results.replaceChildren();
      summary.textContent = '';
    }
    if (mode) writeURL(mode);
    if (mode !== 'typing') beforeTyping = null;
  }

  try {
    documents = engine.prepare(window.InterfacesCatalog, routes);
    if (!documents.length) throw new Error('Empty catalogue');
  } catch {
    $('search-error').hidden = false;
    $('search-error').querySelector('a').href = location.href;
    return;
  }
  input.form.hidden = false;
  for (const type of engine.types.keys()) {
    const button = element('button');
    button.dataset.filter = type;
    button.addEventListener('click', () => update({ ...state, type, page: 1 }, 'push'));
    filters.append(button);
  }
  sort.addEventListener('change', () => update({ ...state, sort: sort.value, page: 1 }, 'push'));
  clear.addEventListener('click', () => { update({ q: '' }, 'push'); input.focus(); });
  input.addEventListener('input', () => {
    beforeTyping ??= location.pathname + location.search;
    update({ ...state, q: input.value, page: 1 }, 'typing');
  });
  input.form.addEventListener('submit', event => {
    event.preventDefault();
    // Keep the preceding search reachable via Back when a live edit is submitted.
    if (beforeTyping) history.replaceState(null, '', beforeTyping);
    update({ ...state, q: input.value, page: 1 }, 'push');
  });
  $('search-examples').addEventListener('click', event => {
    if (event.target.tagName !== 'A' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    update({ q: event.target.textContent }, 'push');
    input.focus();
  });
  window.addEventListener('popstate', () => update(readURL()));
  update(readURL(), 'replace');
  input.focus({ preventScroll: true });
})();
