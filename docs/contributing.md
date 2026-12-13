# Contributing

## Add a style

1. Research and classify the visual language. Write `docs/styles/<id>.md` with sources, principles, interaction grammar and anti-patterns.
2. Add a static monograph in `styles/` using the existing editorial shell (the sidebar shows only the live Pulse preview, no SVG plate); add an original SVG plate in `assets/` for the homepage collection entry.
3. Add structured metadata and local search entries (including `aliases`) to `assets/catalog.js`; update `styles.html`, `timeline.html`, the showroom contact sheet cards and matrix, selector options, the component list and lab selectors. Update `apps.js` style name registry, or add an expanded study profile in `assets/study-profiles.js` with individual rules in `assets/studies.css`. Then regenerate the static preview and the sitemap: `python3 tools/capture_previews.py --styles <id>` and `python3 tools/make_sitemap.py`. Refresh the `<noscript>` fallback of the new `showroom/*.html` pages (app description, preview image, links).
4. Add style CSS tokens and style-specific composition branches for the three reference apps. Add standalone app and component entry pages using relative paths.
5. Test all core tasks, keyboard operation and narrow/desktop layouts. Add evidence and describe differences from other interpretations. Do not publish incomplete specimens as complete.

## Add an application

Define fictional fixtures, supported tasks, state transitions and reset. Add renderer branches for each supported style. The Design System app (`showroom/system-<style>.html`, `data-app="system"`) reuses the twelve `componentHTML` categories in `assets/apps.js` stacked on one page; keep component demos scoped per `.component-demo` block. Record unsupported combinations explicitly; do not add dead links. Expand the matrix, metadata, contact sheet and local search. Test parity across style implementations.

## Style implementation guides

`docs/styles/<id>.md` is the complete implementation guide for one style (tokens, typography, layout, components, states, colour variants, motion, accessibility, plus the editorial chapters). All 83 guides follow the same 18-chapter pattern; regenerate them with `python3 tools/build_style_docs.py` after changing catalog metadata, per-style CSS tokens or study profiles. Prose chapters are preserved from the existing guide; the test suite asserts the chapter pattern.

## Add an article

Create a static article at `journal/YYYY-MM-DD-slug.html` and put its own images in `assets/journal/YYYY-MM-DD-slug/`. The date is its publication date, fixed when published; editing an article does not change its date or URL. Use a short lowercase hyphenated slug.

Add a `kind: "Journal"` search entry in `assets/catalog.js` with `published` (ISO date), `slug`, `url`, title and description. Add its static card in `journal.html`. Run `python3 tools/build_journal.py` to synchronize visible dates, publication metadata and the newest-first index, then `python3 tools/make_sitemap.py`. No runtime JSON fetch or build is needed to read the site.

For a migrated article, `legacyUrl` creates a refresh alias with a complete static article fallback, `noindex,follow` and a relative canonical link. Edit the dated canonical file; regenerate its alias with the tool. Aliases are excluded from the sitemap and catalogue. Keep old route files so bookmarks continue to open the article on static/file hosting. Keep image provenance beside the article assets, and record licences. Update the homepage only if selected for editorial promotion. Keep the editorial shell unchanged.

## Review checklist

- No external runtime dependencies or missing local assets.
- Real controls and deterministic state; no dead-end navigation.
- Meaningful stylistic distinction in hierarchy, composition and interaction.
- Factual claims attributed; original interpretations identified.
- Responsive layout, visible keyboard focus and clear labels.
- Documentation and search index updated.
- Test results and any remaining limitations reported.

## Collection and assessment consistency

When adding a study, update `collections.html`, its collection and DNA metadata, the static DNA table in the monograph and its Markdown guide, every selector, the component index and the showroom availability matrix. Every style must expose four real applications (including the all-components Design System page) and all twelve component categories. Keep reference context distinct from original interpretation; related Wikipedia pages must not be presented as dedicated histories of new descriptive names. See `classification.md`.


Pulse preview sizing: canonical captures now use a 1280×800 base viewport and full document height, scaled to 800px wide. Homepage frames follow the image’s intrinsic ratio rather than imposing 16:25. Complete specimen content stays visible without a long unused background. Other application previews retain their 1280×2000 viewport sample. Pulse capture uses the optional development Playwright installation already used for browser checks.
