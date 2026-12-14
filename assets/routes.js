/* Shared route and return-context helpers (single source: the catalogue above).
   Loaded by every publication page and every specimen page, so all links are
   built from the same records. All paths are site-root relative; callers in
   nested documents prefix them with their deployment base (e.g. "../"). */
window.InterfacesRoutes = (() => {
  const C = window.InterfacesCatalog || { styles: [], apps: {}, search: [] };
  const styles = C.styles || [];
  const byId = new Map(styles.map(s => [s.id, s]));
  const appIds = Object.keys(C.apps || {});
  const appLabel = id => (C.apps[id] || [id])[0];
  const getStyle = id => byId.get(id) || null;
  const specimenPath = (app, styleId) => (appIds.includes(app) && byId.has(styleId)) ? `showroom/${app}-${styleId}.html` : null;
  const monographPath = styleId => byId.has(styleId) ? `styles/${styleId}.html` : null;
  const previewPath = (app, styleId) => (appIds.includes(app) && byId.has(styleId)) ? `assets/previews/${app}-${styleId}.png` : null;
  const comparisonPath = ({ app, left, right, width, scenario } = {}) => {
    if (!appIds.includes(app) || !byId.has(left)) return null;
    const p = new URLSearchParams({ app, left });
    if (right && byId.has(right)) p.set('right', right);
    if (width) p.set('width', width);
    if (scenario) p.set('scenario', scenario);
    return `laboratory.html?${p.toString()}`;
  };
  /* Validated return context: only the two browse routes and their recognised
     query keys. Rejects absolute URLs, protocol-relative URLs, javascript: URLs
     and unknown keys. Returns a site-root-relative path or null. */
  const RETURN_ROUTES = {
    'showroom.html': ['app', 'collection', 'q', 'view', 'style', 'viewport'],
    'styles.html': ['q', 'family', 'kind', 'density', 'collection', 'sort', 'style',
      'dna-structure', 'dna-ornament', 'dna-density', 'dna-material', 'dna-expression', 'dna-geometry', 'dna-colour']
  };
  function sanitizeReturn(value) {
    if (!value || typeof value !== 'string') return null;
    let u;
    try { u = new URL(value, 'https://interfaces.invalid/'); } catch { return null; }
    const path = u.pathname.replace(/^\/+/, '');
    const keys = RETURN_ROUTES[path];
    if (!keys) return null;
    const keep = new URLSearchParams();
    for (const [k, v] of u.searchParams) if (keys.includes(k) && v) keep.set(k, v);
    const qs = keep.toString();
    return path + (qs ? '?' + qs : '');
  }
  function withReturn(path, returnTo) {
    const clean = sanitizeReturn(returnTo);
    if (!clean || !path) return path;
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}return=${encodeURIComponent(clean)}`;
  }
  return { appIds, appLabel, getStyle, specimenPath, monographPath, previewPath, comparisonPath, sanitizeReturn, withReturn, RETURN_ROUTES };
})();
