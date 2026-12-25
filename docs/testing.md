# Testing and acceptance

## Static publishing checks

Run `make check` for a read-only comparison of sources and committed outputs. Run `make test` for validation plus the unit and navigation suites. These commands use uv and the committed lockfile. The publication tests check the Swiss section order, embedded frame, palette, meter values, source-only generation and invalid inputs. Use `make generate` to refresh stale snapshots. `make dist` builds a separate static copy without changing tracked files.

## Automated smoke test

For the optional development reload server, run `python3 -m unittest discover -s tests -p test_dev_server.py`. These standard-library tests check HTML-only script injection, unchanged source files, revision changes after edits/additions/deletions, uncached responses, static assets, HEAD and missing paths without opening a network port. Browser refresh itself still requires a browser check: start `make serve`, open the site, edit a CSS or HTML file and confirm the page reloads. `make run` should serve the production image without the development script.

`tests/smoke.py` is an optional development test using Python and Playwright with Chromium installed. It is not required to run the website. Run from the project root with `python tests/smoke.py`; it executes the shared action-contract suite in `tests/inline_smoke.py`. That suite first checks that every local reference in the source HTML resolves, then serves the checkout over HTTP and drives the real showroom pages through the shared contract (`data-action`/`data-value`/`data-field` controls, or the `interfaces:action` message for controls a style renders differently): Pulse units/range/notice/reset, Archive search/select/save/saved-only, Daily select/close/save and card-stack navigation, all twelve component interactions per style, 390px overflow, laboratory synchronisation, embedded specimens, catalogue and search. It asserts outcomes, never style-specific classes or button labels, so dedicated renderers pass unchanged. It does not certify WCAG compliance or replace visual review.

## Manual acceptance

Open `index.html` directly from the extracted archive and with a static HTTP server. Check all navigation, all 85 monographs and all 255 application links. Confirm that the editorial content remains available with JS disabled.

For each application and style, complete core tasks documented in `architecture.md`. Use keyboard tab order, Enter/Space and Escape for dialogs. Inspect at roughly 390px, 768px and 1440px. Ensure no horizontal page overflow or clipped essential controls. Check the visible state, reset, empty search and selection behaviour.

Lab: select both styles and a reference application; reset; change a value in one frame and check the other. Disable sync and confirm independent changes. Re-enable sync and reset before comparing. Test overlay, accent edit, restore and CSS export. Verify that link parameters restore selected app and styles. Test clipboard fallback in file mode.

Component library: select all twelve categories; check label association, form validation, dialog dismissal, progress updates, filter results, sort, notifications and focus. Inspect all 83 styles. Verify contrast of canonical states and reduced-motion behaviour.

## Visual review

Inspect typography, hierarchy, alignment, density, material cues and coherence. Compare app variants side by side and identify meaningful differences beyond tokens. Confirm that the editorial shell remains understated. Review accessibility manually and with a dedicated audit before public release. The smoke tests are representative, not exhaustive.

## Delivery verification

### Homepage redesign (8 December 2026, docs/interfaces-homepage-spec.md)

- Follow-up: the catalogue door label "Collection" (introduced on the homepage by the spec) is now used on all 98 editorial pages for a consistent menu; the nav test expects "Collection" everywhere.
- Follow-up 2: the compact header is now global — all 98 editorial pages share the same masthead markup (publication line, left wordmark, catalogue counts derived from `assets/catalog.js`, single nav row) and the 1440px shell, so the header rules align across pages. Verified: identical header markup on 13 sampled pages (modulo `aria-current`), stats text identical, 0px overflow at 390/1440 on 13 pages, 7 tests pass.
- Follow-up 3: the homepage "From the collection" section now uses the captured Pulse screenshots (`assets/previews/pulse-<id>.png`, 16:10 stages) instead of the SVG plates; no HTML page references a style plate SVG anymore (only `favicon.svg`). The plate files remain in `assets/` as archival originals and are still XML-validated by the test suite.

- New composition on `index.html` (scoped to `body.home`): compact left-aligned masthead (wordmark left, catalogue counts right, tagline removed), single-row nav with the catalogue door labelled "Collection" on the homepage only, then four sections — 01 Working interfaces (h1 "Pulse", factual lede, existing left-style select, two equal 16:10 preview stages using the captured `assets/previews/pulse-<id>.png` with `object-fit: contain`, captions and "Open live specimen" links beneath each), 02 Applications (three text links), 03 From the collection (six original SVG plates in 4:3 contain stages with collection names and factual descriptions), 04 Journal (two entries with factual summaries). Promotional hero and lower comparison block removed; footer slogan replaced. Counts derived from the catalogue in `site.js`.
- Selector behaviour verified in Chromium: left select updates preview image, caption, accessible name, live href and laboratory compare href; right preview unchanged; Swiss/Giscardpunk/Typographic Maximalism tested. Single page h1. 0px horizontal overflow at 1280/768/390/320; 0 console/page errors; at 1440×900 the masthead, controls and both preview stages fit the initial viewport. 7 tests pass (nav-label assertion updated for the homepage "Collection" label).

### Secondary-page shell and copy (8 December 2026, docs/interfaces-secondary-pages-spec.md)

- Compact literal H1s on all secondary pages via scoped body classes (`page-index` 36px, `page-utility` 32px, `page-monograph` 42px, `page-article` 44px desktop; 30/28/32/32 mobile), serif 500, single nav rule, compact intro block, sans lede at 0.9375rem/85ch, 2.5rem toolbar controls. Homepage keeps its own `body.home` rules. Verified in headless Chromium at 1440px and 390px: computed H1 sizes match the spec table on all 13 sampled routes, 0px horizontal overflow, 0 console/page errors, 0px overflow at 200% zoom.
- Exact §3 copy applied to the nine root pages (eyebrows removed, subtitles per spec, `Browse:` links, `Visual DNA filters`/`Visual DNA matrix`, showroom section labels, Compare inspect notes, search label/placeholder/noscript, eight collection descriptions, `View styles ↗`, timeline `Additional reference periods`, about Method opening and `Collection contents`), §4.1 article titles/decks on the index, article pages and homepage journal entries, §5 descriptors in `assets/catalog.js` (`tag` + Style search descriptions), the 83 Collection cards, 83 monograph decks (original intro preserved as body text), 83 timeline rows, 87 collection-index spans and the six homepage highlights. Footer left text unified to `Interfaces — Independent design publication` on all non-home pages. Page `<title>`s match visible section names.
- All 98 editorial pages scanned in headless Chromium: no console/page errors, no horizontal overflow at 390px, one H1 per page. axe-core 4.10.2 reports zero violations on 14 sampled changed routes. Search excerpts verified to show the §5 descriptor (e.g. Swiss Style). 7 unit tests pass (breadcrumb-label assertion updated to `Collection` per spec §4.2).
- Not verified: pixel-level comparison against the spec wireframes beyond the sampled screenshots, and cross-browser rendering.

### Design System application (8 December 2026)

- New fourth application `system` ("Design System"): `showroom/system-<style>.html` x 83 renders all twelve component categories on one page via `system()` in `assets/apps.js`; demo ids became classes scoped to `.component-demo`, so single-component pages behave as before. Wired into the showroom tab/selector/contact sheet/matrix (249 → 332 specimens), laboratory app selector, specimen cards, monograph "Working applications", homepage applications section, catalogue `apps`, 83 search entries, sitemap (512 URLs) and masthead counts (dynamic `styles x apps`).
- Headless Chromium: system pages render 12 sections, no duplicate ids, no console/page errors; scoped demo interactions verified (button action, select, search filter, alert dismiss, skeuo toggle switch); component and Pulse pages unchanged. 7 unit tests pass (app lists extended with `system`; preview existence checks extended).
- Static previews `assets/previews/system-<id>.png` captured with `tools/capture_previews.py --apps system` (Chrome headless, 1280x800, sips-resized to 800px) and used as card thumbnails and no-JavaScript fallbacks.

### Style implementation guides (8 December 2026)

- All 83 `docs/styles/<id>.md` regenerated by `tools/build_style_docs.py` into a fixed 18-chapter implementation-guide pattern (Overview, Design tokens, Typography, Layout and composition, Components, States and feedback, Colour variants, Motion, Accessibility, then the preserved editorial chapters Principles / Visual grammar / Interaction / Do and do not / Application translations / Limitations / Implementation acceptance / Visual DNA / Sources).
- Technical chapters are derived from the real assets: per-style CSS custom properties (`.<id>` token blocks in specimen.css/studies.css/retro.css), catalog font metadata, study-profile layout names and per-style grid/focus rules. Dark/light chapter states the single-scheme rule (no `prefers-color-scheme` in specimens); Motion chapter states the reduced-motion rule. Verified idempotent (re-run produces identical output) and uniform: all 83 files have exactly the 18 chapters (asserted by the test suite).
- 7 unit tests pass with the new chapter-pattern assertion.

### Atompunk reference implementation (8 December 2026)

- `showroom/pulse-atompunk.html` now uses the supplied reference implementation verbatim (fictional 1957 appliance console: chrome bezel, teal enamel shell, SVG thermometer dial, drum counter, chart, lamps, bakelite keys), adapted only for site plumbing: specimen prev/next nav + app tabs, no-JavaScript fallback with preview, and the standard `interfaces:action/height/ready` postMessage contract (`units`, `range`, `alerts`, `reset`) so the showroom stage grows scroll-free and the laboratory can sync/scenario it.
- Atompunk tokens in `assets/studies.css` moved to the reference palette (dark teal `#153a38`, cream `#f1e5c7`, enamel `#397f7d`, coral `#b84631`, amber `#f3be65`); catalog colors/fonts/DNA updated (system font stack, DNA rescored, `dnaMeta.review.atompunk` v4); monograph palette swatches and DNA meters, guide prose and the four recaptured previews updated; stale font preloads removed from the other atompunk pages.
- Headless Chromium: all controls work locally (12°C→53.6°F, day→week 003.24→023.62, ACK/SHOW, RESET) and remotely via postMessage; 0px overflow at 390/320; showroom stage height follows content (scroll-free); laboratory reports "Both ready · actions synchronised" with atompunk as left specimen; axe-core reports zero violations; 7 unit tests pass.

### Accessibility audit artifact (8 December 2026, review §10.3)

- axe-core 4.10.2 run over all 430 HTML routes (main frame + same-origin iframes) in Chromium; full artifact in `docs/audit-2026-12-08.md` with per-style computed font stacks and palettes.
- First pass found: 84 component pages without h1, a duplicated `<main>` on showroom.html, 6 heading-order skips, 180 color-contrast nodes on 63 exhibit pages. Fixed: component h1, showroom main, sheet/record-row heading levels, `.pos` label contrast. Re-scan of affected routes is clean except recorded exhibit-internal contrast pairs (6 styles below 4.5:1 body or button ratio, listed in the audit doc and queued for the next style pass).
- Publication shell (all non-showroom routes) is axe-clean. Not a WCAG compliance claim; screen-reader, 200% zoom and cross-browser passes remain open.

### P2 cluster differentiation + DNA v3 (8 December 2026)

- Seventeen styles that shared a composition inside duplicate-DNA clusters were moved to distinct layouts (Windows 95 → program-manager, Aqua → inspector, Cassette → workbench, Neumorphism/Soft UI → capsule, Mechanical Digitalism → workstation, Domestic Futurism → handheld, Civic Futurism → services, Radical Minimalism → mass, Arts and Crafts → writing, Letterpress → manual, Clay → ceremony, Corporate Memphis → planes, Glass → orbital, Punk Zine → typewall, Anti-Design → dispatch, Deconstructivism → register); specimen page composition classes updated to match.
- DNA re-scored to v3 for all 17 (`dnaMeta.review`, catalog vectors, monograph meters, guide tables); the duplicate vectors are broken. 28 styles now carry rescored entries (v2+v3); the rest remain provisional v1.
- Verified: 68 specimen routes clean, 0px overflow at 390px on all 17, 51 previews re-captured 51/51, 7 tests pass.

### P2 DNA re-scoring round v2 (8 December 2026)

- The eleven P2-reworked styles were re-scored against their rendered specimens and now carry `version: 2, status: rescored` in the new `dnaMeta.review` map of `assets/catalog.js`, with a note per style; catalogue vectors, static monograph meter tables and guide DNA tables were updated together. The Ulm/ISOTYPE duplicated vector is broken. The showroom Inspect panel and the catalogue CSV export read the review map (`rescored v2` vs `provisional v1`).
- `docs/classification.md` documents the v2 round and keeps the remaining duplicate clusters queued as provisional.
- 44 specimen routes (11 styles × 4 pages) re-checked in Chromium: 0 console/page errors. 7 tests pass.

### P2 priority styles: Swiss, Newspaper Editorial + stylesheet link fix (8 December 2026)

- Bug fix: the 24 specimen pages of the six original styles (swiss, editorial, brutal, skeuo, retro, terminal) never linked `assets/studies.css`; the link is now added after `specimen.css` on all 24.
- Swiss Style: Pulse now uses a 12-column grid with unequal spans (lead 5, energy 4, systems 3, collapsing to one column ≤760px); Archive rows align title and metadata in two columns; section titles are numbered (01 / …); red is reserved for the selection marker (a solid red square plus label on pressed controls) and the lead rule, not button fills.
- Newspaper Editorial: The Daily is a broadsheet — column rule between article columns, larger lead headline and taller lead art, fine rules under each story; the travel notice is a typographic strip (2px top rule, bold) instead of a filled box; record detail gets a heavy top rule.
- Browser-verified: all 24 affected routes clean (0 console/page errors), 0px overflow at 390px for swiss/editorial across the three apps, 6 previews re-captured 6/6, 7 tests pass.

### P2 priority styles: Ulm, ISOTYPE, Material, Post-Dashboard, Cartographic (8 December 2026)

- Ulm School: signage-led wayfinding — pictogram tiles (sun / bolt / bars, drawn with CSS clip-path and gradients) on the contents route, dark sign-bar section titles, review palette `#f5f5ef/#20282b/#146a91/#d66a28`.
- ISOTYPE: layout changed from the shared wayfinding route to a modules grid so it no longer duplicates Ulm; bordered unit cards, chart framed with an explicit legend line ("one bar = one interval sample"), unit-square markers on record rows, review palette `#f4f2e7/#252a27/#be4332/#287a83`.
- Material Design: explicit Material 3 semantics — top app bar, tonal nav rail with filled active pill, white elevated cards (defined two-layer elevation), tonal vs filled pill buttons, rounded chart bars, review palette `#faf8ff/#1c1b22/#4c5daa/#e1e3f8` with Roboto.
- Cartographic: graticule field (minor/major grid), per-layer tints (water/energy/systems), map-label section titles, a real legend element added to the map composition, decorative scale bar with an honest "not geography" note; review palette `#f0ead8/#303e42/#2f7191/#b86b3d`.
- Post-Dashboard: priority model sharpened — incident notice as a red strip, lead section gets accent border and hard offset shadow, sections as document cards; DOM/visual order unchanged.
- Catalog colours, monograph swatches and guide palette lines updated for the four repaletted styles. Browser-verified: 20 specimen routes clean (0 console/page errors), 0px overflow at 390px on all 15 app pages, 15 previews re-captured 15/15, 7 tests pass.

### P2 priority styles: Braun, Xerox Star, HyperCard (8 December 2026)

- Braun Functionalism: matte ivory appliance deck with inset shading and vent slots, dark LCD-style metric readout, engraved uppercase labels, mechanical keys with a 3px travel that collapses on press, orange reserved for the pressed switch, peak bar and warning dot. Record/story titles stay plain underlined text.
- Xerox PARC / Star: monochrome desktop objects — document sheets with a black title strip and folded corner, boxed command buttons with hard offset shadows that collapse on press, boxed contents list, CSS-drawn document glyph on record rows, colour art blocks removed.
- HyperCard: the stack/card model is now explicit in the applications. A new shared `card` action (resettable, replayed by the stage's action log) drives a `cards` composition: one card visible at a time, a "Card n of m" status, a working index with pressed states, and wrapping previous/next buttons. Pulse = 3 cards, The Daily = 4 story cards, Archive = record cards driven by search/category/sort. Palette moved to the review's `#fafafa / #181818 / #777777 / #ffffff` in the catalog, monograph swatches and guide; composition class renamed `composition-cards`.
- Browser-verified in Chromium: all 12 affected specimen routes render with zero console/page errors; card navigation reaches "Card 3 of 3"; 0px horizontal overflow at 390px for all three styles; the nine previews (`*-braun`, `*-xerox-star`, `*-hypercard`) re-captured 9/9. Seven standard-library tests pass.
- Not an emulation or accessibility audit; visual review remains separate.

### Frutiger Aero rework (8 December 2026)

- The Frutiger Aero specimen now uses a layered original CSS scene: sky gradient with sun flare and bokeh orbs, a pale water band at the horizon, two grass hills, and a fixed original SVG leaf sprig. Content sits on translucent Aero-style glass panels (backdrop blur, white specular edge, cool shadow); the lead weather panel uses a saturated blue glass gradient with white glossy type and water droplets. Buttons, pressed states and nav pills are glossy gel capsules; chart bars are rounded with one warm peak accent. Text-only buttons (record titles, story headlines) stay plain links.
- Typography switched from Lato/Nunito Sans to self-hosted Selawik 400/600/700 (Microsoft's SIL OFL 1.1 Segoe UI-compatible face, release 1.01), installed under `assets/fonts/selawik/` with LICENSE.txt, README provenance and sha256, declared in `assets/fonts/fonts.css` and emitted by `tools/fetch_fonts.py` on regeneration. The four frutiger-aero specimen pages preload the new faces; catalog font map, `docs/fonts.md`, the style guide, the monograph palette swatches and the original SVG plate were updated to match; catalogue colours now `#4aa8e0, #7ec850, #0b4f7a, #eaf7ff, #bfe9ff`.
- Browser-verified in Chromium at 1280×800 and 390px: Pulse, The Daily, Archive and the component specimen render the scene with zero console/page errors; °F toggle and travel-notice toggle work; 0px horizontal overflow at 390px. The three `assets/previews/*-frutiger-aero.png` captures were regenerated (3/3, 0 failures). Seven standard-library tests pass.
- Not an emulation or pixel-accurate historical reconstruction; graphics are original. Not an accessibility or cross-browser audit.

### Showroom stage and catalogue round (8 December 2026, from docs/interfaces-review.md partially-done items)

- Showroom stage: thumbnail style rail with previous/next buttons and ArrowLeft/ArrowRight keys, semantic action replay when switching styles (the action log recorded from `interfaces:action` messages is replayed on the new frame's `interfaces:ready`), and an Inspect panel reading `window.InterfacesStudies` (classification, palette swatches, fonts, composition, provisional Visual DNA bands, monograph/showroom links). Browser-verified in Chromium.
- Catalogue (`styles.html`): cards use the captured `assets/previews/pulse-<style>.png`; view presets (dense-mono, physical, loose, colourful), sort control (curated / name / recent / similar-to-reference via Euclidean distance over the seven DNA dimensions), and CSV export of the style table. URL parameter mapping (`style-sort`→`sort`, `style-search`→`q`) verified.
- Components page (`specimens.html`): specimen iframes mount lazily via IntersectionObserver when listing all styles and immediately for a single style; mounted frames always refresh on component change.
- Laboratory: Both/Left/Right toggle for narrow viewports, wired to `.compare.show-left/.show-right`.
- Monographs: sticky sidebar on desktop with an Experience preview image linking to the live Pulse specimen and a Revision line; all 83 monographs updated.
- All 332 specimen pages now reference `assets/favicon.svg`, removing the `/favicon.ico` 404 seen in browser scans.
- Full browser scan of all 430 HTML routes: 430 clean, 0 console errors, 0 page errors. Seven standard-library tests pass (`python3 -m unittest discover -s tests -p 'test_*.py'`), covering the rail, replay, inspect, presets, sort, CSV export, previews, A/B toggle, sidebar and lazy-mount markup.
- Not an accessibility or cross-browser audit; visual review remains separate.

### Review-driven revision (8 December 2026, from docs/interfaces-review.md)

Implemented the review's P0 tier plus its §12 AGENTS.md rules:

- Global navigation is now four doors plus search (Collection / Showroom / Compare / Journal / Search) on all 97 editorial pages, with `aria-current` preserved; legacy routes (Collections, Timeline, component Specimens) remain linked from the Collection page and every footer. Existing paths are unchanged.
- `showroom.html` leads with a static contact sheet of all 249 application specimens (`assets/previews/<app>-<style>.png`, lazy-loaded, fixed dimensions) with per-card Open and Compare links; app tabs and a style filter enhance it via `site.js`; the live stage stores `app`, `style` and `viewport` in the URL; the 83 × 3 matrix is a collapsed alternate view whose links carry descriptive accessible names. Every `showroom/*.html` page has a static `<noscript>` fallback with a preview image, the fictional fixtures/tasks and links. Previews are captured by the dev-only `tools/capture_previews.py` (stdlib + headless Chrome CLI; 249/249 captured, 0 failures).
- `laboratory.html` keeps app/left/right/scenario/swap/viewport/reset/sync/share first-view; grid overlay and the accent experiment moved into an Inspect panel; named scenario presets send the same allowlisted semantic actions to both frames; the status line reports readiness and sync mode.
- Search groups results by kind and matches `aliases` in `catalog.js` (“Minitel” → Giscardpunk, “Dieter Rams” → Braun, “Win 3.1” → Windows 3.1).
- Visual DNA governance: `dnaMeta` in `catalog.js` (version 1, status `provisional`, anchors 0/25/50/75/100, bands), rubric and known duplicate clusters documented in `docs/classification.md`, catalogue and all 83 monographs labelled provisional v1. No values were invented or re-scored.
- Added `404.html`, `robots.txt`, and `sitemap.xml` (429 URLs) generated by `tools/make_sitemap.py`. Homepage leads with a stable same-app comparison (Pulse in two styles) with a working style picker and quiet collection stats; the six featured styles come from six different rooms. Each collection room now opens with a guiding question, anchor specimens and a preconfigured comparison link.
- Verification: all 7 standard-library tests pass (`python3 -m unittest discover -s tests -p 'test_*.py'`), including new checks for the nav model, `dnaMeta`, preview existence/reference, and sitemap coverage. A headless-Chrome Playwright pass (system Chrome, dev-only) verified: hero picker swaps preview and compare link; showroom tabs/filter/URL state and stage; lab scenario applied to both frames, swap, sync forwarding, readiness status, Inspect panel; search aliases and grouping; catalogue filtering; rooms; 404; no horizontal overflow at 1440/768/390 px on the main pages; no uncaught JS errors. With JavaScript disabled, specimen pages show the fallback (preview image + description + links) and the showroom renders all 249 static cards. Screenshots of the homepage, showroom (desktop and 390 px) and laboratory were visually inspected.
- Limitations: previews are desktop 1280 × 800 captures (no mobile variant yet); no WCAG/contrast audit was run; P1–P3 items from the review (persistent comparison tray, curated guided tours, timeline rebuild, journal expansion, saved collections, Inspect token panel) remain planned follow-ups.

### Follow-up revision (8 December 2026): scroll-free stage and specimen prev/next

- The showroom live stage no longer scrolls internally: specimens report `interfaces:height` after every render and on resize, the stage frame (`scrolling="no"`) is sized to that height (+4 px border buffer), so the outer page scrolls instead. Verified in headless Chrome at 1440 px and in 390 px viewport mode, across initial load, unit/period actions and a long style (Skeuomorphism): inner `scrollHeight` never exceeds the frame's client height.
- Every standalone specimen page (`showroom/{app}-{style}.html`, 332 pages) now renders a `spec-nav`: previous/next style within the same app (wrap-around, `rel="prev"/"next"`), app tabs for the same style, and a “Name · n/83” position label, styled with each style's own tokens via `assets/specimen.css`; the no-JS fallback carries the same prev/next links. Specimen pages now load `assets/catalog.js` for the ordered style registry. Verified: `pulse-brutal.html` shows prev `pulse-editorial.html` / next `pulse-skeuo.html`, position 3/83, next navigation lands on `pulse-skeuo.html` at 4/83, wrap-around from the first style goes to the last, component pages stay in the component app.
- `tests/test_collection.py` extended (catalogue script on specimen pages, `scrolling="no"` on the stage); 7/7 unit tests pass; no uncaught JS errors in the browser pass.

### Per-style fonts (8 December 2026, review §7/§9.1)

- `tools/fetch_fonts.py` fetched 52 latin-subset families (86 `@font-face` rules, ~2.5 MB) from Google Fonts into `assets/fonts/`, generated `assets/fonts/fonts.css` (`font-display: swap`, latin unicode-range) and `assets/fonts/README.md` with per-family upstream URL, gstatic version, license (verified against the google/fonts repo layout: SIL OFL 1.1, Apache-2.0 for Roboto/Arimo), file sha256 and retrieval date. VT323 remains the pre-existing bundled face and is also declared in fonts.css. No runtime network font loading.
- Every style maps to body/display/mono families (review §7 suggestions; Roboto Flex→Roboto, Open Sans→Lato, Noto Serif→system serif, Web Brutalism keeps system fonts). The map lives in `catalog.js` (`fonts` per style), `docs/fonts.md` (full table incl. substitutions) and a Typography line in each of the 83 style guides. CSS: per-style `--font`/`--font-display`/`--font-mono` in specimen.css/studies.css/retro.css; headings and `.brand` use `var(--font-display,var(--font))`, metrics use `var(--font-mono,…)` with `tabular-nums`. All 332 specimen pages link fonts.css and preload only their own body/display files. Publication pages keep system fonts.
- Verified in headless Chrome on 12 representative styles: computed body/display families match the map and `document.fonts.check` confirms the webfont loaded (e.g. Swiss=Inter/Archivo, Luxury Editorial=DM Sans/Bodoni Moda, Punk Zine=Special Elite/Archivo Black, Terminal=IBM Plex Mono/Share Tech Mono, Web Brutalism stays system); screenshots of 7 styles visually inspected; no JS errors. 7/7 unit tests pass (fonts.css rules, referenced files exist, per-style metadata, page links).

### Scroll-free monograph frames and clickable breadcrumbs (8 December 2026)

- All 83 monographs now load `site.js` (which now tolerates a missing catalogue) and their embedded Pulse frame has `scrolling="no"`; a generic `.preview iframe` listener sizes every preview frame to the specimen's reported `interfaces:height`. Verified: borland/swiss/retro/skeuo/luxury-editorial frames show inner scrollHeight == clientHeight; the showroom stage remains scroll-free.
- Monograph breadcrumbs are clickable: “Monograph” → `styles.html`, and the family/collection label → the pre-filtered catalogue (`styles.html?collection=Forgotten+Computers` / `?family=Modernism`). Verified by clicking the Borland crumb: catalogue filters to 18 styles with the select restored from the URL.
- Height-sync stability fix: `.corporate-dystopian .wrap` used `min-height:100vh`, so growing the frame grew the reported content height (a slow feedback loop). Replaced with a fixed `min-height:640px`, and the parent listener now applies `reported + 2px` only when the change exceeds 2px (hysteresis). Verified: monograph and showroom frames on corporate-dystopian/borland/skeuo keep a constant height over 3s idle with inner scrollHeight == clientHeight.

### Giscardpunk télématique and typography revision (8 December 2026)

- Giscardpunk now uses a service-screen composition with numbered contents, a native Guide disclosure, explicit service sections, inverse selection and physical-feeling keys. The analogue dial and abstract bulletin thumbnails are removed.
- The local VT323 font loaded successfully in all four standalone entries over HTTP and direct `file://` URLs. The original TTF bytes match the embedded copies in the stylesheet and SVG; SIL OFL 1.1, original metadata and a source hash are included. VT323 is a DEC-derived terminal face, not a Minitel ROM reproduction.
- Chromium passed all application tasks and twelve component interactions for Giscardpunk, with regressions for Terminal UI, Cassette Futurism and Domestic Futurism. No uncaught JavaScript errors were observed.
- Keyboard unit/period activation, story-reading focus and return, Guide/Contents navigation, keyword discovery, accent propagation to the service screen and lab action synchronisation passed.
- Layout checks and visual inspection covered 390px, 768px and 1440px application widths, plus the narrow monograph and component tray. The display reflows rather than enforcing a fixed historical resolution.
- Standard-library tests, JavaScript syntax, original SVG parsing, embedded-font integrity and local reference checks passed. The existing independent accessibility and cross-browser audit limitation remains.

### Borland, Atari ST, Windows 3.1 and Amiga revision (8 December 2026)

- Borland / Turbo Vision, Atari ST / GEM and Windows 3.1 add three styles. Existing Amiga Workbench now uses an explicit early-Workbench drawer composition. The inventory is 83 styles, 249 application entry points, 996 component combinations and 429 HTML pages.
- Browser actions passed for all four requested references, with regression checks for MS-DOS TUI and Windows 95: Pulse units, period, notice and reset; Archive search, category, sort, inspection and saved filtering; The Daily opening, return, saving and reset; all twelve component categories for each of the six checked styles.
- Responsive overflow checks passed at 390px, 768px and 1440px. Narrow and wide screenshots of the four requested references were visually reviewed across the applications. Borland uses only real section commands and working keyboard guidance; the desktop interpretations omit inert window gadgets.
- Catalogue keyword discovery, Visual DNA filtering, collection coverage, monographs, Borland/Atari lab synchronisation and direct-file Windows 3.1 operation passed. No uncaught browser JavaScript errors were observed.
- Six standard-library tests, JavaScript syntax checks, SVG parsing and whitespace checks passed. All 4,780 local asset/navigation references across 429 HTML pages resolved.
- These are responsive browser interpretations with original graphics and system fonts, not operating-system emulators or pixel-accurate historical reconstructions. The broader accessibility and cross-browser audit limitation remains.

### Full collection expansion (8 December 2026)

- The collection now contains 80 styles, 240 application entry points, 80 component entry points supporting 960 combinations, and 414 HTML pages. The original six remain available.
- Six standard-library tests passed: collection inventory, profile and metadata integrity, selector/search/collection coverage, local references and development-server behaviour. Run `python3 -m unittest discover -s tests -p 'test_*.py'`.
- A containerised Chromium suite exercised temperature units, reporting period, notice visibility and reset; Archive search, category, sort, inspection and saved filtering; and The Daily reading, return, saving and reset across all 80 styles. It also exercised all twelve component categories in all 80 styles. All passed, with no uncaught JavaScript errors.
- Browser checks passed catalogue and DNA filtering, comparison-table consistency, filter URL restoration, empty results, collections, search, lab synchronisation and independent mode, and direct-file specimen operation.
- A follow-up suite passed keyboard activation and return focus for story reading, resettable native switches across all 80 styles, monograph overflow at 390px and 1440px, publication-page overflow, and editorial content with JavaScript disabled. Application overflow was checked at representative 390px, 768px and 1440px widths.
- The 74 new Pulse compositions were reviewed in desktop contact sheets, with full-size inspection of the six initial priorities. Mobile captures and publication captures supported the narrow-layout review. Coloured-plane controls received local palettes after contrast issues were found during review.
- All 4,615 local asset/navigation references across 414 HTML files resolved. Original SVG plates parsed as XML. JavaScript syntax and whitespace checks passed. The Docker Compose production image built successfully. All 414 HTML pages and the expanded assets/documentation returned HTTP 200 from Nginx inside that image on port 80; root README and agent-document links are included.
- This is a functional and representative visual review in Chromium, not an accessibility, independent historical, emulation-fidelity or cross-browser audit. The SVG plates are composition studies rather than reproductions. Native system-font rendering varies between operating systems.

### Skeuomorphism revision (8 December 2026)

- JavaScript syntax checks passed for `assets/apps.js` and `assets/catalog.js`.
- A temporary Node renderer harness exercised units, periods, alerts, reset, search, record inspection, reading and saved filters across all six styles. All checks passed. It also checked the twelve skeuomorphic component renderers and the fixed Celsius needle when switching the numerical readout to Fahrenheit. This harness does not test browser layout or native interaction.
- All 500 relative asset/navigation references across 43 HTML pages resolved. The revised SVG parsed as XML, and source URLs matched across the six monographs, Markdown guides and catalogue metadata.
- Visual review at narrow and wide widths, native keyboard interactions and iframe synchronisation remain unverified for this revision. The browser host was unavailable; local Chrome and Chromium headless launches were blocked by macOS sandbox permissions. Run the browser smoke test and manual acceptance above before treating visual quality as accepted.

### Initial edition

- JavaScript syntax checked with Node.
- 500 relative asset/navigation references across 43 HTML pages checked for existence.
- Chromium inline-DOM test passed representative application actions in all 18 interpretations and all 72 component combinations, catalogue filtering, search and mobile horizontal overflow checks. No uncaught JS errors were observed in that test.
- Desktop homepage rendering was visually inspected.
- The execution environment blocked both `file://` and localhost navigation by administrator policy. Full end-to-end URL navigation, iframe synchronisation, clipboard and direct-file operation could not be verified here. `tests/smoke.py` is provided for those checks on a normal local browser. `tests/inline_smoke.py` is the alternative DOM harness (requires Playwright and BeautifulSoup).
- This is not a full accessibility, historical or cross-browser audit.

### Atompunk companion applications (8 December 2026)

- Daily, Archive, Design System and the single-component specimen now load `assets/atompunk.css`, carrying the Pulse reference's chrome surround, enamel shell, cream face, atomic mark and tactile keys. Pulse's supplied standalone implementation is unchanged. Daily has a lead-led paper edition, Archive separates the browser and inspector, and the system contains twelve control modules.
- Chromium file-mode checks at 390, 768 and 1440px: no horizontal overflow, one H1 per page, no page errors. Exercised Daily open/back, save, saved filtering, search and reset; Archive search, inspect, save and reset; system action, dialog open/close, selection, checkbox, search and reset. Tab produced native focused controls with solid outlines. Screenshots reviewed for desktop Daily/Archive and narrow Design System. Static links checked locally; three discovery previews regenerated.
- Seven standard-library tests pass; JavaScript syntax check passes. Full keyboard traversal, screen readers, contrast audit and cross-browser checks remain unverified.

### Collection finishing pass (8 December 2026)

- Reviewed all 83 styles across Pulse, The Daily, Archive and Design System, using the supplied atompunk console as the finishing benchmark. Added isolated per-language rules in `assets/refinements.css` for the other 82 styles; updated their five standalone entry points and guides. The publication shell is unchanged. The review ledger is `docs/quality-review-2026-12-08.md`.
- Direct-file Chromium task checks passed on all 332 application pages: units, period and reset; story open/return, search, empty results and saving; record inspection, category, sort, search, empty results, saving and reset; all twelve component categories and reset. HyperCard is exercised through its actual card index. 996 layout cases (332 pages × 390/768/1440px) have one H1, no horizontal overflow and no empty links. No page errors were recorded. Desktop and mobile screenshots were captured for every combination and reviewed in contact sheets, with full-size follow-up on the discovered problems.
- Local HTTP under a `/nested/` hosting prefix: keyboard activation across all 83 styles; native dialog Enter/Escape and focus return; 13 representative showroom-frame height checks; HyperCard-to-HyperCard card synchronisation; 20 no-JavaScript fallback cases. No page errors or external HTTP requests were recorded in this pass.
- axe-core 4.10.2 checked all 332 initial application states at 1440px. The discovered contrast issues were corrected and affected routes re-scanned; the resulting artifact records zero violations. This is an automated check of these states, not accessibility certification. Screen-reader and cross-browser testing remain unverified.
- Seven standard-library tests, JavaScript syntax and whitespace checks passed. Static discovery previews are regenerated for all four applications. Shared fixtures, local-file support, reset and the same-origin action contract are retained. The energy SVG now has a unit scale and accurate sample endpoints; component sorting reports actual ascending/descending order.

- Final table-order follow-up: initial ascending order and both sort directions passed in all 83 Design System pages; affected previews recaptured at 1280×800 and resized to 800px.

### Nosedive-inspired Pastel (8 December 2026)

- Added a fiction-inspired pastel study with four application pages, a component specimen, monograph, eighteen-chapter guide and original SVG plate. The catalogue has 84 styles, 336 application specimens and 1,008 component combinations. Integrated selectors, catalogue/DNA row, showroom previews/matrix, component index, aliases, timeline, collection, counts and sitemap.
- Direct-file Chromium: core tasks, search/empty states, save/reset and all twelve component categories passed. All four apps have one H1, no empty links or horizontal overflow at 390/768/1440px. Narrow/wide screenshots of every application were inspected; the lead-story composition and record-save alignment were refined after inspection.
- Native keyboard units, story open/return, visible focus, modal Enter/Escape and focus return passed. Catalogue discovery, “Black Mirror” search, component iframe mounting, four no-JavaScript fallbacks and monograph reflow passed. axe-core 4.10.2 reports zero violations on all five specimen entries and the monograph in the tested desktop initial states.
- Fixed direct-file message targets/origin validation and Atompunk's standalone action forwarding. Bidirectional comparison and HTTP/subdirectory results are recorded in `nosedive-verification-2026-12-08.json`.
- Four 1280×800 previews captured and resized to 800×500. Seven standard-library tests, JavaScript syntax, local references and whitespace checks passed. Screen-reader and cross-browser checks remain unverified; no accessibility compliance is claimed.

### Nosedive supplied-screen revision (8 December 2026)

- Adapted the user-provided HTML study: continuous peach-to-lilac screen, white device rim, fine grain, thin system typography, ruled controls and profile-led Pulse. Extended the material to Daily, Archive and all twelve component categories; replaced the plate and four captured previews. The fixed 4.267 score is labelled fictional decoration and has no scoring action or effect on shared data.
- Re-ran Chrome tasks and narrow/wide screenshot review for all four apps at 390/768/1440px: no horizontal overflow, one H1, no empty links or page errors. Native keyboard actions, modal focus return, discovery, no-JavaScript fallbacks and six bidirectional file/HTTP comparisons passed. axe-core reports zero violations in the six tested desktop initial pages; this does not establish accessibility compliance.
- Checked Today/Week disclosure values against shared chart totals and reset closure. Seven repository tests, JS syntax and whitespace checks passed. Updated evidence: `nosedive-verification-2026-12-08.json`. Cross-browser and screen-reader testing remain unverified.

### Her supplied-screen study (8 December 2026)

- Adapted the user-provided `her-pulse.html`, preserving the warm shaded frame, vermilion weather presence, cream detail panel, supplied waveform, small switches and notice placement. Daily, Archive, Design System and standalone components carry the same material with distinct task layouts. Lato Light 300 is bundled with its SIL OFL licence and provenance. The collection has 85 styles, 340 application specimens and 1,020 component combinations.
- Chromium core tasks and all twelve component categories passed for Her, with Nosedive regression coverage. All four apps have one H1, no empty links or horizontal overflow at 390/768/1440px. Narrow/wide screenshots were inspected, including the supplied reference; component card boundaries were replaced with continuous ruled chapters and rechecked at 390/1440px.
- Native keyboard units, story open/return, visible focus, modal Enter/Escape and focus return passed. Catalogue discovery, Geoff McFetridge alias search, component iframe, four no-JavaScript fallbacks, monograph reflow and lazy/live previews passed. axe-core 4.10.2 reports zero violations in the five Her specimen initial states and the monograph at desktop. No compliance claim is made.
- Six bidirectional Pulse comparisons passed with Nosedive, Giscardpunk and Atompunk in direct-file mode and HTTP under `/nested/`. All four Her apps loaded under that hosting prefix; showroom iframe height matched content, with no external HTTP requests or page errors. Exact-values disclosures match both shared energy samples, and reset closes the disclosure.
- Four static previews captured; seven repository tests, JS syntax, local references and whitespace checks passed. Evidence: `her-verification-2026-12-08.json`. Cross-browser and screen-reader testing remain unverified.

### Memphis supplied implementation (8 December 2026)

- Local Chrome via Playwright: Pulse, Daily, Archive, Design System and standalone component rendered in direct-file mode at 390/768/1440px with one H1, no horizontal overflow and no page errors.
- Executed: keyboard Enter on Fahrenheit; Today/Week selection; notice hide and reset; story open/back; archive query/select/save; native modal dismissal with Escape. Four static previews refreshed. Narrow/wide screenshots reviewed.
- Four collection tests, JavaScript syntax and whitespace checks passed. Screen-reader, cross-browser and independent accessibility auditing remain unverified.

### Memphis cabinet and working objects (8 December 2026)

- Archive now has a patterned query spine, staggered trays and a blue inspection stand; Design System and standalone components share task-specific object renderers.
- Local Chrome checks passed in direct-file mode and HTTP under `/nested/`: archive query, empty result, category, sort, save, inspect/close, reset, all twelve component interactions, keyboard Enter/Space/ArrowRight/Escape, focus return and bidirectional Archive comparison with Corporate Memphis. All twelve standalone component routes fit at 390px.
- Archive and Design System have one H1 and no horizontal overflow at 390/768/1440px. Narrow/wide screenshots reviewed and static previews refreshed. axe reports zero violations in their checked desktop initial states in both hosting modes; this is not an accessibility compliance claim.
- Seven repository tests, JS syntax and whitespace checks passed. Cross-browser and screen-reader testing remain unverified.

### Isotype supplied statistical plate (8 December 2026)

- Adapted the supplied printed plate and original silhouettes across Pulse, Daily, Archive, Design System and standalone components. Pulse retains both canonical twelve-reading arrays; pictorial groups and exact values were checked against raw fixtures. Archive and story tallies reflect filtered results. Progress shows a live ten-position pictorial scale alongside the native control and exact value.
- Local Chrome checks passed in direct-file mode and HTTP under `/nested/`: Pulse units, range, notice and reset; Archive search, empty result, category, sort, save, inspect/close and reset; all twelve component interactions and reset; keyboard Enter/Space/ArrowRight/Escape and focus return; bidirectional Pulse comparison with Swiss and Archive comparison with Corporate Memphis.
- All four apps have one H1 and no horizontal overflow at 390/768/1440px. All twelve standalone component routes fit at 390px. Narrow/wide screenshots reviewed and four previews refreshed. axe reports zero violations for all four initial desktop application states in both hosting modes; no compliance claim is made. Seven repository tests, JS syntax and whitespace checks passed.
- Cross-browser and screen-reader testing remain unverified.

### Corporate Dystopian supplied workstation (8 December 2026)

- Adapted the supplied ivory housing, navy recessed display, original department seal and tactile operator deck across Pulse, Daily, Archive, Design System and standalone components. The twelve-reading chart and exact matrix retain both canonical energy samples; the supplied seven-day series was not substituted.
- Local Chrome checks passed in direct-file mode and HTTP under `/nested/`: Pulse units, range, notice and reset; Archive search, empty result, category, sort, save, inspect/close and reset; all twelve component interactions and reset; keyboard Enter/Space/ArrowRight/Escape and focus return. Pulse comparisons with Swiss and Archive comparisons with Corporate Memphis passed in both directions. The showroom iframe height remained stable during the measured idle interval.
- All four apps have one H1 and no horizontal overflow at 390/768/1440px. All twelve standalone component routes fit at 390px. Narrow/wide screenshots reviewed and four previews refreshed. axe reports zero violations for all four initial desktop application states in both hosting modes; no compliance claim is made. Seven repository tests, JS syntax, local reference and whitespace checks passed.
- Cross-browser and screen-reader testing remain unverified.

### UX implementation guide (8 December 2026, docs/interfaces-ux-implementation-guide.md)

- `python3 -m unittest discover -s tests -p 'test_*.py'` — 14 tests pass (`test_collection.py`, `test_navigation.py`; the latter adds route-helper checks executed in node when available, navigation/page contracts, and the preview inventory: 340 PNGs, all 800x500, none blank).
- `python tests/journeys.py` (Playwright + Chrome 156, optional dev tooling) — PASS. Journeys A–E at 1440x900 and 390x844 plus a sessionStorage-blocked context: style/app axis switching with return context, Back/Forward, compare sync/swap/scenario/display deep links, invalid IDs, empty filters, clipboard-independent fallbacks, search alias -> monograph with back link, storage disabled.
- `python tests/smoke.py` — the generic Pulse sequence passes for 80/85 styles; hypercard, corporate-dystopian, atompunk, nosedive and her fail the *same* generic assertions on the pre-change baseline (verified against a worktree of aed1eec), because those supplied designs name controls differently (e.g. Atompunk reads 53.6°F, HyperCard uses card navigation). Pre-existing, not a regression; specimen interiors were not altered.
- `python3 tools/capture_previews.py --force` — 340/340 previews recaptured in clean `?embed=1` mode at 1280x800 (Chrome headless, sips to 800x500), 0 failed; manifest updated.
- Viewport sweep with headless Chromium at 320/390/768/1024/1440/1600: no horizontal overflow and no page errors on 15 representative routes (home, collection, showroom both densities, collections, timeline, search, specimens, journal, about, laboratory, monograph, journal article, terminal and historic-desktop specimens).
- Screenshots reviewed at 1440x900 and 390x844: neutral spec-nav stays paper/ink over every specimen including terminal/CRT and physical shells; compare panes show no repeated shell (`?embed=1`); monographs lead with metadata + four plates.
- Not executed here: Firefox/WebKit journeys (no binaries in this environment), axe-core audit, and clipboard success path (headless has no clipboard permission; the failure fallback is asserted).

### Review follow-up (8 December 2026, external review of the deployed site)

- Masthead now reads "85 design languages · 255 application specimens · 85 design systems" on all 101 editorial pages (static text and the dynamic computation in site.js agree; wraps on narrow screens).
- About inventory text corrected (85 languages, 255 application specimens + 85 design systems, five essays).
- Collection page: the duplicated Density selector removed — a single control lives inside Advanced filters (asserted: one `id="density"`). DNA prose now states the provisional v1 baseline with per-style v2 rescoring per dnaMeta.
- Memphis monograph: classification corrected to Historical movement, period "1981 · Milan — postmodern design" (catalog, monograph metadata and timeline row aligned; docs/styles/memphis.md regenerated), and Origins & context now covers Sottsass, the 1981 founding, the Dylan naming and the postmodern position instead of implementation layout.
- Public monographs no longer contain developer-facing prose: "user-supplied"/uploaded-filename references removed from her/isotype/nosedive/memphis and the search index; the agent-facing "Keep supplied fixtures…" do/don't cell replaced in all 74 monographs that had it. Implementation detail remains in docs/styles/*.md only.
- Thematic collections: the full per-volume inventory is now behind a "Full index (N styles)" disclosure; the curated anchors, View styles and Showroom links remain visible.
- `python tests/journeys.py` extended with the reviewer's acceptance checklist and passes (Chromium 156): NeXTSTEP→Macintosh keeps Archive, Archive→Pulse keeps Macintosh, monograph return restores the filtered showroom, browser Back restores filters and scroll position, Memphis×ISOTYPE sync/scenario/reset, share URL restores configuration in a fresh tab, display=left at 390/768/1440, keyboard tab reaches the specimen style select, embed mode has no spec-nav.
- Deferred deliberately: the proposed timeline reorganisation into broad period bands needs per-entry documented dates (43 entries share "Reference tradition / contemporary interpretation"); inventing dates would violate the editorial rules, so the timeline keeps its existing accurate labels. Comparative journal articles remain ongoing editorial work.

### Braun Pulse supplied instrument (8 December 2026)

- Adapted the supplied enamel housing, dark energy display, round control plate, humidity scale and service symbols. Shared twelve-reading arrays and semantic actions remain canonical; companions retain their existing layouts.
- Local Chrome via Playwright in direct-file mode: units by keyboard Enter, both periods, twelve exact rows, notice hide/show and reset passed. All five Braun entry points fit at 390/768/1440px with no page errors; narrow/wide Pulse screenshots inspected. Evidence: `braun-verification-2026-12-08.json`.
- Eighteen repository tests, JS syntax and whitespace checks passed. Pulse preview refreshed in canonical embed mode. Comparison synchronisation, HTTP/subdirectory, screen readers and cross-browser behaviour were not re-tested for this revision.
- Braun label follow-up: removed inherited padding from circular keys, keeping Day/Week text centred. Re-ran direct-file Chrome checks at 390/768/1440px and inspected the narrow screenshot; period actions and reset pass. Refreshed the Pulse preview.

### Braun companion instruments (8 December 2026)

- Archive, The Daily, Design System and standalone components carry Pulse’s enamel housing, recessed displays and tactile controls.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset, including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide screenshots inspected. Evidence: `braun-companions-verification-2026-12-08.json`.
- Refreshed companion previews. Repository tests, JS syntax and whitespace checks pass. Comparison sync, HTTP/subdirectory, screen readers and cross-browser behaviour were not re-tested.

### Shared publication width (8 December 2026)

- Reading and workspace shells now share the homepage’s 1600px maximum width and horizontal padding. Article prose keeps its existing 70ch measure; specimen interiors are unchanged.
- Direct-file Chrome checks: identical shell bounds and padding on home, Editorial monograph (with return query), About, Journal and Compare at 390/1440/1920px; no horizontal overflow. Narrow/wide monograph screenshots inspected. Eighteen repository tests and whitespace checks pass. No specimen interaction changes; application synchronisation and cross-browser behaviour were not re-tested.

### Olivetti supplied instrument (8 December 2026)

- Adapted the supplied amber moulded housing, green keys, paper slot, serrated paper, stem-and-dot energy graph, service symbols and textures across Pulse, Archive, The Daily, Design System and standalone components. The shared twelve-reading arrays replace the supplied seven-day series; weekly readings remain explicitly illustrative.
- Direct-file Chrome: all five entries have no horizontal overflow at 390/768/1440px. Pulse units by keyboard Enter, periods, twelve exact rows, notice and reset pass. Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset pass; Archive year sort passes. Interactive component categories and reset pass, including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected.
- Bidirectional Pulse comparison with Braun and reset pass in file mode. Four canonical 1280×800 embed previews refreshed and resized to 800×500; catalogue/monograph prose and implementation guidance updated. Local asset/navigation references, eighteen repository tests, JS syntax and whitespace checks pass. Evidence: `olivetti-verification-2026-12-08.json` and `olivetti-companions-verification-2026-12-08.json`.
- HTTP/subdirectory, full keyboard traversal, screen readers, contrast audit and cross-browser behaviour were not re-tested. No accessibility compliance claim is made.

### Art Deco supplied instrument (8 December 2026)

- Adapted the supplied stepped jade surround, ivory face, copper rules, geometric weather drawing, architectural Pulse wordmark and cut-corner service marks across Pulse, Archive, The Daily, Design System and standalone components. The twelve canonical readings are retained, with an explicitly illustrative weekly sample. Bar heights and exact values derive from the same data. The publication shell is isolated.
- Direct-file Chrome checks pass at 390/768/1440px: no horizontal overflow or page errors on all five entries; Pulse units by keyboard Enter, periods, twelve exact rows, notice and reset; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset, including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected.
- Bidirectional Pulse comparison with Braun and reset pass in file mode. Four canonical embed previews refreshed; catalogue/monograph prose and implementation guidance updated. Local asset/navigation references, eighteen repository tests, JS syntax and whitespace checks pass. Evidence: `art-deco-verification-2026-12-08.json` and `art-deco-companions-verification-2026-12-08.json`.
- HTTP/subdirectory, full keyboard traversal, screen readers, contrast audit and cross-browser behaviour were not re-tested. No accessibility compliance claim is made.

### Aqua supplied Pulse window (8 December 2026)

- Adapted the supplied original ribbon wallpaper, pinstriped window, gel tabs/buttons, radio units, notice checkbox, service icons and striped table. Close, Done, minimise, restore and zoom perform local window actions with focus return. Shared fixture actions remain canonical; the week view keeps twelve illustrative intervals. Companion designs are unchanged.
- Direct-file Chrome at 390/768/1440px: no horizontal overflow or page errors, one H1, units by keyboard ArrowRight, periods, twelve exact rows, notice, reset/closed disclosure, zoom, close/Done/minimise and restore/focus passed. Narrow/wide screenshots inspected; narrow temperature unit kept on one line. Bidirectional Pulse comparison with Braun and reset passed. Showroom iframe height stayed stable during the measured idle interval.
- Canonical Pulse embed preview refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks passed. Evidence: `aqua-pulse-verification-2026-12-08.json`. HTTP/subdirectory, full keyboard traversal, screen readers, contrast audit and cross-browser checks were not re-run.

### Swiss supplied Pulse sheet (8 December 2026)

- Adapted the supplied typographic grid, original red mark, large numeric readings, black bars with red peak locator, service register and red travel notice. The canonical twelve-reading arrays and semantic actions remain shared; weekly data is explicitly illustrative. Companion designs are unchanged.
- Direct-file Chrome at 390/768/1440px: one H1, no horizontal overflow or page errors; keyboard Enter on Fahrenheit, periods, twelve exact rows, notice and reset/closed disclosure pass. Bidirectional Pulse comparison with Braun and reset pass. Narrow/wide screenshots inspected; inherited chart aspect ratio removed to retain the supplied spacing.
- Pulse preview refreshed in canonical embed mode. Eighteen repository tests, JS syntax, local references and whitespace checks pass. Evidence: `swiss-pulse-verification-2026-12-08.json`. HTTP/subdirectory, screen readers, contrast audit and cross-browser behaviour were not re-tested.

### Giscardpunk supplied Pulse instrument (8 December 2026)

- Adapted the supplied ivory housing, amber register, original seven-segment temperature display, olive service modules and working unit knob. Visible labels are English. The canonical `retro` ID, twelve-reading arrays and semantic actions remain shared; weekly data is explicitly illustrative. Companion designs are unchanged.
- Direct-file Chrome at 390/768/1440px: one H1, no horizontal overflow or page errors; keyboard Enter on the knob, direct unit selection, correct Fahrenheit digit segments, periods, twelve exact rows, notice and reset/closed disclosure pass. Bidirectional Pulse comparison with Braun and reset pass. Narrow/wide screenshots inspected; inherited chart colours and outer padding corrected.
- Canonical Pulse embed preview refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass. Evidence: `giscardpunk-pulse-verification-2026-12-08.json`. HTTP/subdirectory, full keyboard traversal, screen readers, contrast audit and cross-browser checks were not re-run.

### Giscardpunk companion instruments (8 December 2026)

- Extended Pulse’s ivory housing, amber register, olive modules and tactile keys to Archive, The Daily, Design System and standalone components. The component contents panel precedes the studies on narrow layouts.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset, including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide screenshots inspected.
- Bidirectional Archive query, record selection and reset with Braun pass in file mode. Three companion previews refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass. Evidence: `giscard-companions-verification-2026-12-08.json`. HTTP/subdirectory, full keyboard traversal, screen readers, contrast audit and cross-browser behaviour were not re-tested.

### Bauhaus supplied geometric study (9 December 2026)

- Adapted the supplied lowercase SVG mark, yellow circular weather field, black energy plane, original service symbols and ruled primary-colour register across Pulse, Archive, The Daily, Design System and standalone components. Weekly data retains twelve canonical illustrative intervals; chart bars, peak and exact table derive from the same data. The publication shell is isolated.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Pulse units by keyboard Enter, periods, twelve exact rows, notice and reset/closed disclosure; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected; weather grid and inherited component text colours corrected during review.
- Bidirectional Pulse comparison with Braun passes in file mode. HTTP under `/nested/`: all four application entries load with the neutral navigation; bidirectional Pulse and Archive query/selection/reset checks pass with Braun. No page errors or external HTTP requests recorded. Four canonical embed previews refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass.
- Evidence: `bauhaus-pulse-verification-2026-12-09.json`, `bauhaus-companions-verification-2026-12-09.json`, and `bauhaus-http-verification-2026-12-09.json`. Full keyboard traversal, screen readers, contrast audit and cross-browser behaviour remain unverified; no accessibility compliance claim is made.

### Newspaper Editorial supplied edition (9 December 2026)

- Adapted the supplied serif masthead, section index, transport lead/deck, weather column, energy data desk, service digest, hatched weather symbol and original service drawings across Pulse, Archive, The Daily, Design System and standalone components. The publication shell is isolated. The canonical twelve-reading arrays remain shared; weekly data is explicitly illustrative. Chart bars, description, peak and exact table derive from the same data.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Pulse units by keyboard Enter, periods, twelve exact rows, notice and reset/closed disclosure; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected.
- Bidirectional Pulse comparison with Braun passes in file mode. HTTP under `/nested/`: all four application entries load with neutral navigation; bidirectional Pulse and Archive query/selection/reset checks pass with Braun. No page errors or external HTTP requests recorded. Four canonical embed previews refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass.
- Evidence: `editorial-pulse-verification-2026-12-09.json`, `editorial-companions-verification-2026-12-09.json` and `editorial-http-verification-2026-12-09.json`. Full keyboard traversal, screen readers, contrast audit and cross-browser behaviour remain unverified; no accessibility compliance claim is made.

### LCARS supplied operations console (9 December 2026)

- Adapted the supplied coloured rail, curved upper/lower bands, amber/cream readouts, segmented controls, original weather drawing and explicit task zones across Pulse, Archive, The Daily, Design System and standalone components. The neutral navigation is isolated. Weekly data retains twelve canonical illustrative intervals; chart bars, peak and exact register derive from the same data. Decorative selection dots are excluded from accessible control names.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Pulse units by keyboard Enter, periods, twelve exact rows, notice and reset/closed disclosure; rail anchors and Back selection; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected.
- Bidirectional Pulse comparison with Braun passes in file mode. HTTP under `/nested/`: all four application entries load with neutral navigation; bidirectional Pulse and Archive query/selection/reset checks pass with Braun. No page errors or external HTTP requests recorded. The temporary server required a larger connection backlog to avoid socket failures while loading shared assets. Four canonical embed previews refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass.
- Evidence: `lcars-pulse-verification-2026-12-09.json`, `lcars-companions-verification-2026-12-09.json` and `lcars-http-verification-2026-12-09.json`. Full keyboard traversal, screen readers, contrast audit and cross-browser behaviour remain unverified; no accessibility compliance claim is made.

### Punk Zine supplied third-generation copy (9 December 2026)

- Preserved the supplied stock/wear PNGs, halftone rail illustration, mismatched letter cutouts, torn headline strip, offset scraps and red pen annotations. PNG bytes were extracted without pixel changes; source/hashes/licence status are in `assets/punk-zine/provenance.json`. Extended the composition to alternating record clippings, a pasted Daily lead and illustrated fragment, and twelve working component scraps. The neutral publication/navigation shell remains isolated.
- Direct-file Chrome checks pass at 390/768/1440px: one H1, no horizontal overflow or page errors; Pulse units by keyboard Enter and focus retention, periods, twelve exact rows, notice and reset/closed disclosure; Archive/Daily search, empty results, categories, save/saved filtering, inspect/read/return and reset; Archive year sort; all interactive component categories and reset including keyboard dialog Enter/Escape. All twelve standalone component routes fit at 390px. Narrow/wide application screenshots inspected alongside supplied-reference screenshots.
- Bidirectional Pulse comparison with Braun passes in file mode. HTTP under `/nested/`: all four application entries load with neutral navigation; bidirectional Pulse and Archive query/selection/reset checks pass with Braun. No page errors or external HTTP requests recorded. Four canonical embed previews refreshed. Eighteen repository tests, JS syntax, local references and whitespace checks pass.
- Evidence: `punk-zine-pulse-verification-2026-12-09.json`, `punk-zine-companions-verification-2026-12-09.json`, `punk-zine-http-verification-2026-12-09.json` and `punk-zine-reference-comparison-2026-12-09.json`. Full keyboard traversal, screen readers, contrast audit and cross-browser behaviour remain unverified; no accessibility compliance claim is made.

## Solarpunk almanac revision — 9 December 2026

Executed Chrome checks through Playwright on direct file URLs at 390, 768 and 1440px for Pulse, Archive, The Daily and Design System: one h1, no horizontal overflow or page errors. Exercised Pulse units (keyboard Enter), period, twelve exact rows, notice disclosure and reset; Archive/Daily search, empty state, category, saving, saved-only, selection/close and reset; Archive sorting; all interactive component categories including dialog Enter/Escape. All twelve standalone component routes rendered at 390px. Evidence: `solarpunk-pulse-verification-2026-12-09.json` and `solarpunk-companions-verification-2026-12-09.json`.

Served the four apps beneath `/nested/`: neutral navigation loaded, Pulse and Archive synchronised bidirectionally with Braun, with no page errors or external requests. Evidence: `solarpunk-http-verification-2026-12-09.json`. Checked local links in the five entries and monograph, and parsed the extracted district SVG as XML. Visually inspected narrow/wide Pulse and companion screenshots against the supplied almanac. Refreshed all four canonical 1280×800 embedded captures through `tools/capture_previews.py` (stored at 800×500).

JavaScript syntax, repository unit tests and whitespace checks run for this revision. These checks do not constitute a screen-reader, contrast or cross-browser audit. Installed system fonts may change typography. Illustration and readings remain explicitly fictional; supplied asset provenance and licence limits are recorded alongside the SVG.

## Frutiger Aero supplied revision — 9 December 2026

Executed Chrome/Playwright checks through direct file URLs at 390, 768 and 1440px for Pulse, Archive, The Daily and Design System: one h1, no horizontal overflow or page errors. Exercised Pulse units with keyboard Enter, periods, twelve exact rows, notice disclosure and reset; Archive/Daily search, empty state, categories, saving, saved-only, select/close and reset; Archive sorting; all interactive component categories including dialog Enter/Escape. All twelve standalone component routes rendered at 390px. Evidence: `frutiger-aero-pulse-verification-2026-12-09.json` and `frutiger-aero-companions-verification-2026-12-09.json`.

Served four apps beneath `/nested/`: neutral navigation loaded, Pulse and Archive synchronised bidirectionally with Braun, with no page errors or external requests. Evidence: `frutiger-aero-http-verification-2026-12-09.json`. Checked local links in the five entries and monograph; parsed the baked landscape SVG as XML. Visually inspected narrow/wide Pulse and companion screenshots. Source landmark comparison measured 0px maximum difference at 1440px and 10.5px at 390px across shell, mast, hero, workspace, services, plot and footer. Unit/period keyboard focus survives re-render. Evidence: `frutiger-aero-reference-comparison-2026-12-09.json`. Refreshed all four canonical 1280×800 embedded captures, stored at 800×500.

JavaScript syntax, repository unit tests and whitespace checks run for this revision. These checks do not constitute a screen-reader, contrast or cross-browser audit. Installed system fonts may change typography. Illustration and readings remain fictional; supplied asset provenance and licence limits are recorded alongside the landscape SVG.

## Constructivism supplied revision — 9 December 2026

Executed Chrome/Playwright checks through direct file URLs at 390, 768 and 1440px for Pulse, Archive, The Daily and Design System: one h1, no horizontal overflow or page errors. Exercised Pulse units with keyboard Enter, periods, twelve exact rows, notice disclosure and reset; Archive/Daily search, empty state, categories, saving, saved-only, select/close and reset; Archive sorting; all interactive component categories including dialog Enter/Escape. All twelve standalone component routes rendered at 390px. Evidence: `constructivism-pulse-verification-2026-12-09.json` and `constructivism-companions-verification-2026-12-09.json`.

Served four apps beneath `/nested/`: neutral navigation loaded, Pulse and Archive synchronised bidirectionally with Braun, with no page errors or external requests. Evidence: `constructivism-http-verification-2026-12-09.json`. Checked local links in the five entries and monograph; parsed the extracted rail SVG as XML. Visually inspected narrow/wide Pulse and companion screenshots. Source landmark comparison measured 0px maximum difference at both 390px and 1440px across mast, lead, board, weather, energy, systems and footer. Unit/period keyboard focus survives re-render. Evidence: `constructivism-reference-comparison-2026-12-09.json`. Refreshed all four canonical 1280×800 embedded captures, stored at 800×500. Mobile filters override the legacy forced-flex rule to retain full-width search.

JavaScript syntax, repository unit tests and whitespace checks run for this revision. These checks do not constitute a screen-reader, contrast or cross-browser audit. Installed system fonts may change typography. Illustration and readings remain fictional; supplied asset provenance and licence limits are recorded alongside the rail SVG.

### Homepage comparison revision: independent selectors, uncropped previews, four-column apps, new featured six (9 December 2026)

- `index.html` section 01 is now `01 / Compare`: each side has its own style selector (`Left style` / `Right style`, all 85 styles hardcoded like the laboratory selects) placed directly above its Pulse preview; the `Compare live ↗` action sits below both and its href carries both ids (`laboratory.html?app=pulse&left=…&right=…`). Defaults remain Her-inspired Warm Computing (left) and Infographic Modernism / ISOTYPE (right). `assets/site.js` updates only the changed side's preview image, caption, alt/aria names, preview link and live-specimen link, plus the compare href; the other side is untouched and identical selections are permitted. Section links share one `.section-link` style; the Design System entry is described as `Component reference`.
- Applications section: four equal columns on desktop, two at ≤899px, one at ≤639px.
- Featured collection now shows Atompunk, Memphis Design, Punk Zine, Apple Aqua, Solarpunk and Constructivism (catalogue names, collections and tag descriptions) instead of repeating the comparison styles Her and ISOTYPE.
- Uncropped previews: the canonical capture moved from 1280×800 to 1280×2000 `?embed=1` (downscaled with `sips -Z 1250` to 800×1250), tall enough to preserve every Pulse composition (tallest measured 1937px at 1280px wide). All 340 PNGs regenerated (340/340, 0 failed; one slow page recaptured separately after a per-capture Chrome timeout, which no longer aborts the run before resizing). Homepage stages, monograph plates and the showroom gallery view use `aspect-ratio: 16/25` with `object-fit: contain`; catalogue cards and the contact sheet remain cropped thumbnails pinned `object-position: top left`. All 1,122 preview `width`/`height` attributes updated to 800×1250. Daily/Design System pages taller than 2000px remain viewport samples; live-specimen links are unchanged. `tools/capture_previews.py` defaults updated (height 2000, resize 1250) and the manifest records viewport [1280,2000], resizeMax 1250.
- Vertical rhythm on the homepage standardised: 32px navigation to content, 40px between sections, 20px heading to content, 10px preview to caption, 24px column / 28px row grid gaps.
- Verified in headless Chrome 156 over `file://`: both selects have 85 options with defaults her/isotype; changing the left select to `swiss` updates only the left (img `pulse-swiss.png`, caption, alt, aria-label, live and preview hrefs) and the compare href becomes `?app=pulse&left=swiss&right=isotype`; changing the right select to `memphis` updates only the right and the href becomes `left=swiss&right=memphis`; a long name (Typographic Maximalism) works on either side. 0px horizontal overflow, one h1, no console/page errors at 1440/768/390/320; grid columns 4/2/2/3 at 1440, 2/2/2 at 768, 1 at 390/320; stage ratio 16/25 with `contain`. Static (no-JS) source check: both selects, static her/isotype previews, captions, live links and the two-id compare href are all present in the HTML. Screenshots at 1440/768/390 reviewed: complete specimen compositions, no cropping; showroom gallery and monograph plates render the taller captures correctly. `python3 -m unittest discover -s tests -p 'test_*.py'` — 18 tests pass (preview inventory now asserts 800×1250 and manifest viewport [1280,2000]).
- Not re-verified here: screen-reader traversal, contrast audit and cross-browser rendering; Daily/Design System captures above 2000px tall remain viewport samples by design.

## Homepage preview proportions — 9 December 2026

The fixed 2000px Pulse captures contained long unused backgrounds. Pulse now captures the complete document from a 1280×800 base viewport, scaled to 800px wide at natural height; all 85 captures regenerated successfully. Homepage comparison and collection images follow intrinsic proportions, with HTML dimensions matching the default images and updated on selector loads. Other application captures retain their tall viewport samples.

Chrome checks at 390, 768 and 1440px verified image proportions, no horizontal overflow, both style selectors, specimen links and Compare link parameters. A 390px JavaScript-disabled page retained static content. Narrow and wide screenshots were visually inspected. Evidence: `home-preview-verification-2026-12-09.json`. All 18 repository tests, JavaScript syntax, Python compilation and whitespace checks passed. This was a homepage layout/capture check, not a new cross-browser or accessibility audit.

## Homepage collection text alignment — 9 December 2026

Collection cards share image, label, title and description tracks within each desktop/tablet row. Screenshots keep their intrinsic proportions and align at the bottom of the image track. Single-column mobile cards keep the natural document flow. Chrome checks at 390, 768 and 1440px verified text positions, image bottom alignment, intrinsic ratios and no horizontal overflow; collection screenshots were visually inspected. Evidence: `home-alignment-verification-2026-12-09.json`. Uses native CSS subgrid; other browser engines were not exercised in this check.

## Collection hierarchy and card copy — 9 December 2026

The default curated collection has eight static headings and 85 cards, with stronger style names and concise descriptions sourced from catalogue `cardDescription` fields. Existing uniform cropped previews are preserved. Search, family/collection filters and alternative sorting hide the headings; clearing filters restores the grouped curated view. Card-only filtering/random selection excludes the new heading elements. Search replaces URL state; discrete filters/sorts push state; popstate reapplies without writing history.

Chrome checks at 390, 768 and 1440px exercised default grouping, search/empty state, disabled random selection, family and collection filters, name sorting, clear and browser Back. Verified no horizontal overflow, existing cropped-image treatment, and all 85 cards/eight headings without JavaScript. Evidence: `collection-hierarchy-verification-2026-12-09.json`. Desktop visual review, all 18 repository tests, JS syntax and whitespace checks passed. Other browser engines and a full accessibility audit were not exercised in this check.

## Advanced preset toggles — 9 December 2026

The four collection browse presets are exclusive toggle buttons with `aria-pressed` and inverse ink/paper active styling. Clicking the active preset resets its advanced constraints; switching presets first clears density and DNA constraints, preserving primary search/family/collection filters. Highlighting derives from exact control values, so URL reload/Back, manual changes and Clear stay consistent.

Chrome exercised all four on/off toggles, exclusive switching, active styling, reload/Back, manual DNA change, Enter/Space activation, preservation of search and Clear. No overflow at 390/1440px or page errors. Evidence: `preset-toggle-verification-2026-12-09.json`. All 18 repository tests and whitespace checks passed.

## Clinical Futurism light-table revision — 9 December 2026

Executed Chrome/Playwright checks through direct file URLs at 390, 768 and 1440px for Pulse, Archive, The Daily and Design System: one h1, no horizontal overflow or page errors. Exercised Pulse units with keyboard Enter, periods, twelve exact rows, notice disclosure and reset; Archive/Daily search, empty state, categories, saving, saved-only, select/close and reset; Archive sorting; all interactive component categories including dialog Enter/Escape. All twelve standalone component routes rendered at 390px. Evidence: `clinical-futurism-pulse-verification-2026-12-09.json` and `clinical-futurism-companions-verification-2026-12-09.json`.

Served four apps beneath `/nested/`: neutral navigation loaded, Pulse and Archive synchronised bidirectionally with Braun, with no page errors or external requests. Evidence: `clinical-futurism-http-verification-2026-12-09.json`. Checked local links in five entries and the monograph. Visually inspected narrow/wide Pulse and companion screenshots. Source landmark comparison measured 0px maximum difference at 390px and 1440px across page, desk, header, display, layout, dial and bottom line. Unit/period keyboard focus survives re-render. Evidence: `clinical-futurism-reference-comparison-2026-12-09.json`. Refreshed all four canonical previews; Pulse uses natural document height and companions use the 1280×2000 viewport sample.

JavaScript syntax, repository unit tests and whitespace checks run for this revision. These checks do not constitute a screen-reader, contrast or cross-browser audit. Installed system fonts may change typography. Illustration and readings remain fictional; provenance and supplied-asset licence limits are recorded in `assets/clinical-futurism/provenance.json`.

Clinical Futurism film references (9 December 2026): verified GMUNK’s Oblivion Light Table breakdown, Territory Studio’s The Martian project and the Production Designers Collective’s 2001 essay. Added attributed film comparisons to the monograph, guide and catalogue source list. Checked static contents anchors and overflow at 390/1440px in Chrome; visually inspected the desktop article. All 18 repository tests passed.

## Dark mode essay hero — 12 December 2026

Added the supplied `assets/journal/2026-12-12-dark-mode/dark-mode-hero.webp` (1774×887) using the existing article-hero figure, descriptive alternative text and caption. Chrome verified native image dimensions, uncropped 2:1 display, one h1 and no horizontal overflow at 390/1440px with JavaScript disabled; desktop screenshot inspected. Whitespace check passed. Repository tests: 17 passed, one sitemap-inventory test failed because it counts the generated `.sunfire/runs/20261209-073218-80ce59/report.html` as a public route (529 HTML files versus 528 sitemap entries). The public sitemap correctly includes the new Dark Mode essay; the generated report was left out of it.

Dark mode Atom palette comparison (12 December 2026): copied both supplied PNGs unchanged into `assets/journal/`, with provenance, dimensions and hashes. Added descriptive alt text, distinct captions and full-size links beside the Atom discussion. Chrome with JavaScript disabled verified both images load uncropped, side by side at 1440px and stacked at 390px, with no overflow; desktop screenshot inspected. Whitespace check passed. Existing generated-report sitemap-inventory test limitation remains as recorded above.

Atom comparison frame alignment (12 December 2026): both images now use equal 2:1 frames with `object-fit:contain` and a black background matching the supplied images. Original image bytes and proportions are preserved; small unused strips remain inside the frames rather than stretching or cropping. Chrome checked equal frame width/height and contain sizing at 390/1440px with no overflow.

## Journal publication dates and asset folders — 12 December 2026

Migrated all eight canonical essays to `journal/YYYY-MM-DD-slug.html`, with publication dates beside their Journal/category labels, machine-readable metadata and a newest-first static index. Date fields and canonical/legacy URLs live in catalogue Journal records. Existing committed essays use first-commit dates (8/9 December); the new Dark Mode essay uses 12 December. Article images were moved unchanged into matching dated asset folders. Full legacy article fallbacks contain native refresh redirects and noindex/canonical metadata; aliases are omitted from the sitemap.

Chrome with JavaScript disabled checked all eight dated pages at 390/1440px under a nested HTTP prefix: one h1, correct visible date and no horizontal overflow. Verified eight HTTP legacy aliases, two direct-file aliases, Dark Mode’s moved hero/palette images and newest-first index. Narrow/wide index screenshots visually inspected. `tools/build_journal.py` produced byte-identical output on repeat. Evidence: `journal-dates-verification-2026-12-12.json`. Added tests for dated routes/aliases, index ordering and asset-folder contracts. The sitemap inventory test now checks public route directories and excludes aliases, rather than counting hidden generated reports. No cross-browser or screen-reader audit was performed.

## Borland desktop (13 December 2026)

Focused Chromium checks passed over loopback HTTP and file URLs. The four apps and standalone Actions example were captured at 320, 390, 768 and 1440 pixels without document overflow. Tab, Enter, Escape, Help, reset and window link targets were checked on each. Tasks covered Pulse units, period, notice and log, synchronised units with Swiss, Archive search, inspection and saving, Daily reading and return, and Design System action feedback and modal opening. All twelve component windows rendered. Checked local references on the monograph and specimen pages and reviewed the four regenerated previews. The four collection unit tests passed. This run did not exercise every component state or other browser engines.

## Classic Macintosh desktop (13 December 2026)

Focused Chromium checks passed over HTTP and file URLs. Captured the four apps and standalone Actions at 320, 390, 768 and 1440 pixels without document overflow. Checked menu keyboard access, About, reset, fragment targets, local page references and all twelve standalone component routes. Tested Pulse units, period, travel notice, close, reopen, zoom and unit synchronisation with Swiss. Also exercised Archive search, sort and inspection, Daily reading and return, saved lists in both apps, and Design System action feedback and dialog opening. Reviewed the four regenerated canonical previews. All four collection tests passed. Other browser engines and every individual component state were outside this pass.

## Japanese Functional Minimalism (13 December 2026)

Focused Chromium checks passed over loopback HTTP and file URLs. Screenshots of the four applications and standalone Actions at 320, 390, 768 and 1440 pixels showed no document overflow. Verified local M PLUS 1p loading, skip links, keyboard disclosure, collapsed state across unit changes, reset, Pulse period, notice and synchronised units with Swiss. Exercised Archive search, sort and inspection, Daily reading and return, saved lists in both apps, and Design System action feedback and dialog opening. Checked all twelve component routes, local links and the four regenerated previews. The four collection tests passed. Other browser engines and every component state were outside this pass.

The revised Japanese Functional Minimalism monograph passed local link and fragment checks in Chromium with JavaScript enabled and disabled at 320, 390, 768 and 1440 pixels. All three tables fit the page. Keyboard navigation reached Visual DNA. Reviewed typography and guidance screenshots. Eleven external references returned HTTP 200. The Hara Design Institute English profile appeared in search but returned HTTP 403 to the automated check.

## Swiss monograph migration (13 December 2026)

Compared the 85 generated articles with their previous HTML after normalising whitespace and excluding the generated DNA block. The prose and guidance matched. Search retained 449 entries with the same fields by URL. All 85 pages put the plates and embedded preview before the article. The palette and meter values come from style metadata.

Chromium checked the production pages at 390px and 1440px with JavaScript disabled. Offline checks exercised all 85 embedded previews at both widths with temporary screenshots, using the standalone console selector for Atompunk. Verified the return link, keyboard contents navigation and embedded controls on representative pages in Docker and file mode. Checked the narrow-to-wide height change in Swiss, Japanese Functional Minimalism, Classic Macintosh, Borland, Braun and Her. The Chrome A–E journeys passed, including synchronisation and storage-blocked navigation.

Isolated Compose projects exercised the Docker build, development service and Nginx workflow. A temporary Markdown edit triggered browser reload. Invalid section structure retained the last successful output and restoring the source rebuilt it. Production returned 404 for content sources, templates and build tooling. These checks cover local images and Chromium, without a remote deployment or cross-browser audit.

## New design commands (13 December 2026)

Used an isolated copy with a temporary 86th style fixture. Verified draft creation and listing, draft preview capture, incomplete metadata rejection, registration, a second capture after registration, stale-output checks and the regression suite. Chrome followed the new catalogue card, tested the five specimen routes at 390px and 1440px with keyboard and screenshot checks, switched temperature units and synchronised them with Swiss. The test fixture stayed outside the real collection. These checks cover the registration workflow. Each submitted design still needs its own visual and interaction review.

## Journal essays as Markdown sources (13 December 2026)

Migrated the four remaining journal essays to `content/journal/<slug>/article.md` with Obsidian-style frontmatter (title, description, optional lede, category, published, optional legacy/aliases, optional hero/heroAlt/heroCaption). `tools/build_journal.py` now runs inside `tools/build_site.py` (`make generate` / `make check` / `make test`) and renders `templates/journal.html.tmpl` into the dated pages, legacy aliases, the `journal.html` index cards, the two newest homepage cards and the catalogue search entries; `content/catalog.json` no longer carries hand-maintained Journal entries. Hero dimensions are read from the PNG/WebP headers; article assets stay in their dated `assets/journal/YYYY-MM-DD-slug/` folders.

Verification: an event-level comparison of all four generated pages against the previous committed HTML matched exactly, except paragraph wrapping of the trailing compare link and the added generated-from comment; `journal.html` regenerated byte-identical and the homepage now shows the two newest essays (Built with AI, Dark mode) in section 04. Regeneration is idempotent (a second `make generate` produced no diff), `make check` passes, and the suite passes with a new test asserting every catalogue Journal entry has a `content/journal/<slug>/article.md` source with the required properties. `tools/make_sitemap.py` regenerated 524 URLs. No new browser pass was run for this refactor; the rendered pages are structurally identical to the pages already browser-checked.

## Independent review of the journal refactor (13 December 2026)

The working tree (removal commit f62c8a4 plus the Markdown refactor) was reviewed by a second model (GLM 5.3, headless `vibe --model glm-5-3`) on a disposable copy. It confirmed the build, 28 tests, idempotent regeneration, byte-stable sitemap (524 URLs), WebP hero dimensions (1774×887), alias/sitemap/test contracts, link validation and docs accuracy. It found three should-fix items, all addressed: `dollar()` removed (Template values are not rescanned; `$` in essay content now passes through literally), the `docs/contributing.md` frontmatter example no longer contains inline comments the parser rejects, and the published essay counts in `about.html` ("four editorial essays") and `README.md` ("Four original editorial essays") were corrected after the removal. Also hardened while fixing: `lede: ""` falls back to `description`, malformed quoted properties and missing splice markers raise named errors, and legacy aliases are checked for URL collisions. Nits left as-is: the trailing compare link is wrapped in `<p>` (valid, recorded above) and the generated-from comment names `tools/build_site.py`, matching the monograph template.

## Generated pages move to dist/ only (13 December 2026)

Removed the committed root `styles/` and `journal/` snapshots (92 files). Deployment is Docker-only (Dokploy builds the Dockerfile; nginx serves `dist/`), so the root folders were dead weight — `.dockerignore` never even shipped `styles/`. `tools/build_site.py` now writes generated pages only into `dist/`; the single committed generated artifact is `assets/catalog.js` (read by the tests and by search), refreshed by `make generate` and verified by `make check`. `tools/make_sitemap.py` computes routes from the generator outputs plus public files instead of scanning root folders, so the sitemap stays correct without committed snapshots. `tools/style.py` stages and copies back only source folders (no `styles/`, `journal/`), `.dockerignore` dropped the `journal/` whitelist, and the dev server watch list dropped `journal`. Tests now read generated pages from `build_site.generate()` outputs and resolve links against outputs + the source tree; a new test pins that root `styles/`/`journal/` do not exist. Verified: `make check` clean, 30 tests OK, `make_sitemap` 524 URLs matching the generator routes exactly, regeneration idempotent, `dist/` contains all 85 monographs and 7 journal files. Limitation: the repo root is no longer a servable site — opening `index.html` via `file://` or static-hosting the checkout will 404 on `styles/*.html` and `journal/*.html`; serve `dist/` (recorded in AGENTS.md constraint 2, README and architecture.md). Showroom specimens still open directly. No browser pass needed: routes and content are unchanged, only their build location.

A second-model review (GLM 5.3, headless `vibe --model glm-5-3`) of the dist-only change confirmed: no blockers; all 92 deleted root snapshots byte-identical to freshly built `dist/` pages; sitemap byte-stable at 524 URLs matching the generator routes; 30 tests OK; `--check`/`--update` idempotent; Docker context verified to ship sources only. Its two should-fix items are fixed here: README quick-start no longer claims the checkout opens directly (serve `dist/`), the sitemap command uses `uv run --locked python tools/make_sitemap.py`, and the stale comments in `tools/build_journal.py` plus a clarifying `.dockerignore` comment were corrected.

## Substack export adapter (13 December 2026)

Investigated `python-substack` (ma2za) per the owner's request: it drives Substack's undocumented internal endpoints with cookie/password auth. Current platform terms reviewed first: substack.com/tos prohibits automated access and credential sharing, and substack.com/api-tos (updated 2026-01-08) makes the official Developer API read-only with no create/publish endpoints. Decision: no remote automation. Replaced the planned publisher with `tools/substack_export.py`, a local-only exporter: `make substack ARGS="<slug>"` writes `substack-export/<slug>.md` (absolute links, figures flattened to Markdown images, hero first, canonical footer), `<slug>.meta.json` (title/subtitle/slug/canonicalUrl) and `<slug>-assets/` (all referenced images copied). The user then pastes the Markdown into Substack's own editor, which converts pasted Markdown and re-hosts image URLs; images can also be uploaded manually from the assets folder, and the canonical URL is set in post settings. Verified locally: dry export of dark-mode produced 19.9k chars of clean Markdown plus 6 assets; 36 tests OK (new tests cover the mapping for every essay, hero-first output, asset copying, and that the tool stays out of pyproject/uv.lock/.dockerignore and makes no network calls). No remote operation was performed.

## Amiga Workbench 1.3 specimens (13 December 2026)

Replaced the Amiga style's four specimens (pulse, daily, archive, system + component page) with the user-supplied Workbench 1.3 example: screen bar with close/depth gadgets, windows with striped titlebars and resize feet, desktop icon column, bar-chart energy window, orange selection/peak accents. Implementation: new `assets/amiga.css` (example CSS ported and scoped under `.amiga` so it cannot leak into the publication; loads after studies/refinements) linked from the five `showroom/*-amiga.html` shells; new `amigaPulse/amigaArchive/amigaDaily/amigaSystem` renderers in `assets/apps.js` dispatched per app. State stays JS-driven (`data-action`, `aria-pressed`, `hidden`) instead of the example's `:has()` toggles, so the shared fixtures, reset and laboratory synchronisation keep working; the shared action contract is unchanged. Monograph prose/metadata updated for the new composition and regenerated (`build_style_docs.py`, `make generate`); sitemap regenerated (524 URLs). Verified: `node --check` on apps.js, a node smoke harness rendering all four apps plus single-component mode (chrome classes, controls, state flips for units/period/notice all present), `make check` clean, 37 tests OK including a new wiring test. Limitation, later resolved: the first preview captures were stale and a headless-Chrome probe showed the desktop icon column falling below the windows instead of the right column. Root cause: `amigaChartBlock` emitted one extra `</div>`, so the energy window's `</section>` closed early and pushed `.desk-icons` out of `.desk-grid` (verified with Playwright: `nav.parentElement` was `.desktop`, grid children = workspace only). Fixed in `assets/apps.js`; re-verified in headless Chrome (Google Chrome 158 at `/Applications/Google Chrome.app`): on all four `showroom/*-amiga.html` pages `.desk-icons` is a child of `.desk-grid` and `.windows` keeps its two-column split. Previews re-captured with `make style-previews STYLE=amiga` (4 captured, 0 failed; the staged test run is green). Also fixed `tools/style.py` `stage_checkout`, which did not copy root-level files (`pyproject.toml`, `uv.lock`, `.dockerignore`, `.gitignore`), making the staged test run fail for any style; it now copies all root-level files (write-back is still limited to `checkout_files`).

Layout redesign (13 December 2026): the app desktops (pulse, daily, archive) were reworked to a single column — `.desk-grid` is a flex column, the desktop icon drawers render as a horizontal row at the top (`order:-1`), and `.windows` stacks every window full-width (verified in headless Chrome: all `.window` widths equal the workspace width, `.windows` computed to one track). The Design System view keeps multiple columns for its component grid (`.amiga .system-grid` inherits `repeat(3, …)` from `assets/refinements.css`; amiga.css only collapses it to 2 columns ≤950px and 1 column ≤650px) — verified: computed `376px 376px 376px` at 1280px. The multi-column media-query collapses from the original example were removed since the base is now single-column; the 650px query's broken `.amiga body` selector was corrected to `body.amiga`. Previews re-captured after the redesign (4 captured, 0 failed).

Cross-model review (glm-5-3 via headless Vibe on a disposable copy, report at `/tmp/glm-review-amiga3.txt`): no BLOCKERs; verdict "functionally safe to commit". Addressed in a follow-up commit: regenerated `docs/styles/amiga.md` from the final catalog (stale palette line), removed dead old-composition `.amiga` rules from `assets/studies.css`/`assets/refinements.css` and the stale `workbench-files` class on the Archive window, derived the workspace `id` from the app instead of hard-coding `pulse`, made the in-content Exit link use the validated return context (`?app=` filter / `?return=`), and documented the Courier New substitution in `docs/fonts.md`. Recorded decision: the Workbench titlebar gadgets and resize feet are deliberate decorative chrome of the historical port — `aria-hidden`, non-focusable, no click handlers, so they imply no action. Re-verified in headless Chrome after the fixes: `.desk-icons` inside `.desk-grid`, `.windows` single track, `.system-grid` 3 columns at 1280px, per-app workspace id, Exit href `../showroom.html?app=<app>`; previews re-captured (4 captured, 0 failed); `make check` clean, 37 tests OK.

Font decision (13 December 2026): the specimen uses the system stack `'Courier New',monospace` for `--font`, `--font-display` and `--font-mono`. The earlier Pixelify Sans webfont was dropped for this style (it remains in use by Classic Macintosh and Atari ST), and Topaz was never bundled because its licence is not confirmed. The Pixelify preload was removed from the five `showroom/*-amiga.html` shells; `metadata.json` records `fonts: {body: "system", display: null, mono: null}` and `docs/fonts.md` lists system monospace. Design tokens (including the Workbench palette `#0055aa` / `#ffffff` / `#000000` / `#ff8800`) live in the `.amiga` block of `assets/studies.css`, which is what `build_style_docs.py` reads; the `body.amiga` rule in `assets/amiga.css` only carries body resets.

## Homepage — 13 December 2026

Chrome opened the built homepage locally at 320, 390, 768 and 1440 CSS pixels, with JavaScript disabled at 320. All ten images decoded, local link targets existed and the page had no horizontal overflow. Tab, Enter and Tab moved from the skip link to the collection action with visible focus. Reviewed 390 and 1440 screenshots and confirmed Compare live selected Her and ISOTYPE in the Pulse laboratory. External subscription and other browsers were not tested.

## Shared navigation — 13 December 2026

Chrome served the built site under /dist/ and checked all eleven root pages, the Swiss monograph and the dark mode essay at 320, 390, 768, 1024 and 1440px. Verified masthead edge alignment, row count, type size and weight, link gaps, icon dimensions and absence of page overflow. At 1440px all six links received visible keyboard focus in order. Reviewed header screenshots at desktop, tablet and phone widths. Journeys A–E passed against dist/ using a temporary copy of tests/journeys.py with the server root adjusted, including comparison synchronisation and storage-blocked navigation. Other browser engines were not tested.

Chrome also compared the complete header, wordmark, statistics, navigation and six link rectangles and computed fonts against Home across the same 13 pages at 320, 390, 560, 561, 768, 850, 851, 1024, 1440 and 1920px. All matched with JavaScript enabled and disabled. The static suite compares every published editorial header with Home, allowing relative paths and active links to vary.

The homepage introduction uses the catalogue count at build time. Chrome verified the headline, removal of the eyebrow, keyboard skip link, local destinations and no horizontal overflow at 320, 390, 768 and 1440px, with JavaScript disabled at 320px. Reviewed the introduction at 390 and 1440px.

After tightening the homepage introduction, Chrome at 1440px placed the Journal illustrations at 626px from the top, previously 655px. Rechecked 320, 390, 768 and 1440px for overflow and keyboard navigation.

## Catalogue search — 13 December 2026

Chrome checked the built site under a subdirectory at 320, 390, 768, 1024, 1440 and 1920px. Verified wrapping, filter labels, no horizontal overflow, all six examples, Cyberpunk's five direct links in one group, all five filters, mixed Amiga results, broad queries, accents, HTML-like text, a 3000-character query, clear and no matches. Reviewed screenshots of the initial state, Cyberpunk and mixed results. Keyboard, Enter, sorting, page focus, reload, Back, Forward, invalid URL parameters and fallback to All passed. Blocked previews fell back to text and blocking the catalogue produced a working retry. All 444 indexed destinations and supplied thumbnails resolved locally. A local Node run averaged under 1ms for matching, grouping, sorting and paginating the query “a” over 500 iterations, excluding rendering. Other browser engines and assistive technologies were not tested.

Search refinements passed at the same six widths in Chrome. Amiga returned seven matches, one design language and two essays with highlighted body excerpts. Checked 220×110 Journal artwork, the 720px row limit, weight 500, accented matching and retention of the Dark mode description for a title match. Reviewed desktop and phone screenshots. After an initial reload timeout, the isolated history check and the full run both passed with a larger local test server connection queue.

At 390 and 1440px in Chrome, clicked an Amiga thumbnail in each of the five filters and verified the destination matched its title. Tab from Sort reached the first title directly. A blocked image removed its thumbnail link and retained the title link.

## Illustrated Journal index — 13 December 2026

Chrome with JavaScript disabled checked 320, 390, 768, 1024, 1440 and 1920px. Verified no horizontal overflow, intact titles and 2:1 artwork, top alignment from 768px and stacked rows below. Reviewed 390, 768 and 1440px screenshots. Tab reached one focused link per essay between the two Substack links. Clicking images, a title and a description opened the four original essays. Checked both Substack hrefs locally without subscribing. A generator test covers 14 text-only entries, a split month and a year boundary. Checksums matched the prior homepage, Collection, Search, individual essay and alias HTML. Other browser engines and assistive technologies were not tested.

## Skeuomorphism console redesign — December 2026

The four `showroom/*-skeuo.html` specimens were rebuilt as Northbank domestic instruments: a wooden cabinet (layered CSS grain, no image assets) with a recessed well and a screwed brushed-metal faceplate. Pulse pairs a glazed brass-rimmed analogue Celsius dial with a recessed segmented LCD (seven-segment counter plus generated bar chart for the today/week periods), annunciator lamps and a notice key; Daily is a gazette folio (control tray above a ruled reading sheet); Archive is a card catalogue (query tray, index drawer, inspection slip); the Design System is an instrument panel of twelve screwed-in modules. The shared fixtures and `data-action` contract are unchanged (`units`, `range`, `alerts`, `reset`, `save`, `select`, `field`, `savedOnly`); the user's standalone page drove state with CSS `:has()`, the specimens keep the JS contract so the showroom stage and laboratory stay synchronised. The pasted base64 wood photograph was replaced with original CSS gradients to keep provenance clean; fonts stay on the style tokens (`--font`, `--font-display`, `--font-mono`).

Verified in headless Chromium (Playwright, 1440×900 and 390×844): Pulse °F/Week/notice/Reset journeys with `.metric`/`.energy` assertions, Archive search-select-save-savedOnly, Daily select-back-4-stories, Design System 12 modules with a working toggle status, single-component page, `?embed=1` hides the spec-nav shell, 0px horizontal overflow at 390px on all four apps, no page errors; screenshots reviewed at both widths. A harness replicating `tests/inline_smoke.py` across all 85 styles passes for `skeuo` (the harness's failures on some study styles reproduce identically on unmodified main in this environment). `make check` clean, 43 unit tests OK, previews `assets/previews/{pulse,daily,archive,system}-skeuo.png` recaptured with the canonical `tools/capture_previews.py` (Chrome for Testing, `?embed=1`, sips resize). Not verified: other browser engines, assistive-technology audit, and the optional `tests/smoke.py`/`journeys.py` suites (their static link phase expects generated pages at the repo root and fails on unmodified main too).

## Contract-based smoke suite — 13 December 2026

`tests/inline_smoke.py` was rewritten around the shared action contract instead of presentation. It first checks that every local reference in the source HTML resolves (references to generated pages are skipped because `styles/` and `journal/` exist only under `dist/`), then serves the checkout over HTTP and drives the real `showroom/*.html` pages: Pulse units/range/alerts/reset, Archive query/select/save/saved-only, Daily select/close/save, card-stack navigation for the HyperCard composition, all twelve component interactions per style, 390px overflow on the three app pages, laboratory synchronisation through `interfaces:action`, the embedded specimen dialog, and catalogue/search/mobile checks. Controls are exercised by clicking visible `data-action`/`data-field` elements when a style renders them and otherwise through the same `interfaces:action` message the laboratory uses, so self-contained supplied pages (e.g. the Atompunk Pulse) are covered uniformly. Assertions check outcomes — pressed state, record counts, observable re-render, restored text — never style-specific classes, button labels or literal readouts (some styles render status text in CSS uppercase or different values, so text assertions are case-insensitive and change-based). `tests/smoke.py` now runs this suite.

Result in headless Chromium (Playwright) over local HTTP: ALL PASS — 85/85 styles on application, component and responsive checks, laboratory sync, embedded specimen, catalogue, search, no page errors. `make check` clean, 43 unit tests OK. Previously the generic presentation assertions failed on 25 style/app combinations even on unmodified main; those failures were stale test expectations, not specimen defects, and no specimen markup was changed to satisfy them. Not verified: other browser engines and assistive-technology audits.

## Specimen source assembly (milestone 1) — 13 December 2026

`tools/build_specimens.py` now assembles the committed specimen snapshots from a new `src/` tree: `src/shared/js/` slices and `src/shared/css/<bundle>.NNNN-*.css` fragments reproduce `assets/apps.js`, `assets/specimen.css`, `assets/studies.css`, `assets/refinements.css` byte-for-byte, and `src/styles/<id>/style.css` copies reproduce the 25 dedicated `assets/<id>.css` (with `src/styles/retro/giscardpunk.css` → `assets/giscardpunk.css` as an explicit extra). `build_site.generate()` includes these outputs, `make check`/`make generate` verify/refresh them like `assets/catalog.js`, `tools/dev_server.py` watches `src/` and ignores the snapshots, and `.dockerignore` ships `src/` while excluding the regenerated snapshots. Draft styles are assembled only via an explicit `extra_ids` allowlist; orphan directories, duplicate fragment positions, malformed names and unconsumed files are rejected. Evidence at baseline `bb5c47d`: assemble() output identical to all 29 committed snapshots (sha256), `make check` clean, `make dist` tree identical to the pre-refactor baseline (`diff -r` empty), 54 unit tests OK (11 new in `tests/test_build_specimens.py`), browser smoke suite ALL PASS 85/85. Not verified here: the Docker image build itself (no Docker in this environment) — the `.dockerignore`/Dockerfile path is covered by `tests/test_publication.py` miniature builds only.

## Specimen consolidation into src/ (milestone 2) — 13 December 2026

Milestone 2 moved ownership without touching behaviour: 94 style-owned CSS fragments now live in `src/styles/<id>/` with their original numbers (assembled output still byte-identical to the committed bundles); 179 JS blocks across 20 dedicated renderers moved from the shared slices into `src/styles/<id>/renderer.js`, leaving `src/shared/js/` at 222 lines (setup, fixtures, helpers, compositions, applications, runtime). Shared keeps the cross-style helpers `swissChart`/`swissInterval` and the generic `study*` renderers. `tools/style.py` stages drafts into `src/styles/<id>/` (style.css + optional renderer.js) with the draft ID passed as `extra_ids` to `build_specimens.assemble` before capture in preview/registration; `make check`/`make generate` cover the assembled snapshots; the Amiga wiring test now asserts against `src/styles/amiga/` plus the assembled snapshot. Extension proof in a throwaway copy: an unregistered `src/styles/zz-paper-draft/` is rejected as orphan without the allowlist, and with it assembles (CSS copy emitted, renderer inside the IIFE before boot, `node --check` OK) while registered output stays byte-identical. Evidence: 55 unit tests OK, `make check` clean, browser smoke ALL PASS 85/85 against the regenerated snapshot (245/245 top-level blocks identical to baseline, order-only change). Not verified: real Docker image build, `make serve` live reload in Compose, and actual Chrome capture of a staged draft (`capture_previews.py` path exercised only via unit-level staging tests).

## Registry dispatch (milestone 2, dispatch cleanup) — 13 December 2026

The five head `if(style==='x')return …` chains in the shared applications slice are replaced by a private `styles` registry (`const styles=Object.create(null)` in shared setup); each `src/styles/<id>/renderer.js` ends with a generated footer `styles["<id>"]={pulse:()=>{…},…}` whose arrow bodies are the exact original branch bodies (extracted from the baseline with a balanced scanner), so call semantics are unchanged. 22 styles register; atompunk keeps its legacy inline path. Legacy mid-body branches (layouts maps, borland turboDesktop, atompunk system header) remain in the shared fallback by design. Evidence: node --check OK, CSS byte-parity, 58 unit tests OK (3 new dispatch tests), make check clean, browser smoke ALL PASS 85/85 on the regenerated snapshot.

## Runtime hooks cleanup — 13 December 2026

`src/shared/js/9990-runtime.js` now contains zero `style===` branches: render wrappers (corporate-dystopian, atompunk, her), the lcars rail refresh, the five pulse chart redraws with focus restore, reset/action hooks (lcars, aqua, japanese-minimalism, macintosh, borland), the aqua window/unit/notice controls, lcars rail/hash navigation, the five resize redraws and the isotype progress units all moved into the owning `src/styles/<id>/renderer.js` as optional `styles["<id>"]` hooks (`wrap`, `afterRender`, `draw`, `onReset`, `onAction`, `onWindowControl`, `onAquaChange`, `onRailClick`, `onHash`, `onResize`, `onDemoRange`); `src/styles/her/renderer.js` was created for the her wrapper. One bug caught by the browser suite during the move (atompunk hook assigned before its registry entry existed) is now covered by a unit test. Evidence: all src JS files pass node --check standalone, assembled apps.js node --check OK, CSS byte-identical, 60 unit tests OK, make check clean, browser smoke ALL PASS 85/85.

## Post-refactor verification — 13 December 2026

- `tests/journeys.py` now serves `dist/` when built (generated `styles/`/`journal/` pages exist only there) and passes: journeys A–E at 1440x900, 390x844 and a storage-blocked context, EXIT=0.
- Production Docker build verified with a real daemon: `docker build -f Dockerfile .` succeeds; the image serves index, `showroom/pulse-swiss.html`, `styles/swiss.html`, `assets/apps.js`, `assets/specimen.css` (all 200), and the served `assets/apps.js` sha256 matches the committed snapshot — proving the image regenerates the snapshots from `src/` identically (they are excluded from the build context via `.dockerignore`). `assets/skeuo.css` 404 is correct: skeuo has no dedicated sheet (its rules live in its refinements fragment).
- `make serve` confirmed working by the owner with the new `src/` watch.

## Full DOM parity sweep — 13 December 2026

All 425 showroom routes (85 styles × 5 apps) were rendered in headless Chromium against the pre-refactor baseline dist (`/tmp/baseline-dist-bb5c47d`) and the post-refactor dist: `#app` innerHTML identical on **425/425** routes (CSS snapshots were already byte-identical), so the JS reorder/registry/hooks refactor changed no rendered markup. Combined with the earlier evidence (browser smoke ALL PASS 85/85, journeys A–E PASS, Docker image build+serve with snapshots regenerated byte-identically from src/, 60 unit tests, make check clean, idempotent generate), both refactor milestones are verified end to end.

## Gate 1 finishing (SPECIMEN-FINISHING.md), evidence

Environment: macOS arm64, node v26, uv-locked Python, Playwright Chromium 1259 (`CHROME` set explicitly). All commands from the repo root.

- Capture sequencing: `tools/style.py` now writes only `build_specimens.assemble(stage, extra_ids={draft})` outputs into the stage before invoking `capture_previews.py` — no full publication build for unpublished drafts, and registered refreshes capture fresh sources instead of stale snapshots. `capture_previews.py` runs a snapshot preflight and exits with `make generate` plus the stale/missing paths. Covered by `tests/test_style.py` WorkflowTests (preview draft, full registration, registered refresh, stale/missing preflight) with the Chrome boundary mocked. Also fixed a latent `indexes()` drift: the homepage no longer has `hero-left`/`hero-right` selects, which would have crashed `add-style` on the real tree.
- Assembler hardening: every JS segment in `assets/apps.js` is preceded by a `\n;/* <relative src path> */\n` seam; edge cases (trailing line comment, missing final newline, following parenthesised expression) are executed in node in `test_js_seams_survive_line_comment_missing_newline_and_paren`. A renderer that does not register its own id is rejected at assembly. `build_site.verify_dedicated_css` fails with the missing source path when `src/styles/<id>/style.css` is removed while the snapshot/link remain, and rejects unowned `assets/*.css` leftovers; `retro/giscardpunk.css` alias ownership and clean dist builds without committed snapshots are covered by tests.
- Dispatch tests are behavioural now: `tests/boot_harness.js` executes the assembled `apps.js` in node with a stub DOM for every catalogue style × five apps (425 combos) and records a sha256 of the rendered `#app` innerHTML per combo; `test_assembled_apps_js_boots_every_style_and_app` asserts 425/425 boot with zero failures. Wrong-id registration is rejected at assembly; partial renderers fall back per app (TITLE-observable).
- JS ownership migration: zero `style===` branches remain in all five `src/shared/js/` slices (verified by grep and by the boot harness). App branches in `0040-applications.js` and `study*` fallbacks in `0030-renderers.js` moved into `src/styles/<id>/renderer.js` as methods receiving a ctx object (study-local declarations copied into the method prologue in original declaration order); chrome branches became `state`/`footer`/`bar`/`barTag`/`systemHeader`/`specimenClass`/`pulseWeather` hooks. All 28 `renderer.js` files are private IIFEs; cross-style helpers renamed `herEnergyValues→energyValues`, `herEnergyTotal→energyTotal`, `swissChart→energyChart`, `swissInterval→intervalLabel` (consumer audit: 21 renderer files + 2 shared slices).
- Parity evidence: DOM innerHTML hashes for all 425 style×app combos are identical before/after the migration (baseline captured with the pre-migration `assets/apps.js`). `node --check` passes on every src JS file standalone and on the assembled bundle. 72 unit tests OK; `make check` (build_site --check) and `build_specimens --check` clean; browser smoke ALL PASS 85/85 plus laboratory synchronisation, embedded component, catalogue/search checks; `tests/journeys.py` A–E PASS from `dist/` at 1440x900 and 390x844.
- Extension demo (disposable copy at /tmp/ext-demo, not registered): `make new-style STYLE=sample-design` CSS-only draft assembles (`assets/sample-design.css` from `src/styles/sample-design/style.css`) and boots for all five apps via the shared composition; adding a Pulse-only `renderer.js` with a distinctive `<h1 id="sample-heading">` is used for Pulse while Daily/Archive/System/Component fall back; a second draft with an identical private `helper()` name coexists. No shared JS/CSS/Python/template/registry edits were needed. 435 combos boot with zero failures.
- Not verified here: real Chrome capture of a staged draft through `make style-previews` (capture boundary mocked in unit tests), `make serve` Compose live reload, production Docker image build.

## Gate 2 verification round (after f73477b), evidence

- `make generate` run twice: sha256 of assets/apps.js, specimen/studies/refinements.css and catalog.js identical across runs, clean tree afterwards (idempotent).
- Added optional `make test-browser` (depends on `dist` + `check`; runs `tests/journeys.py` then `tests/inline_smoke.py` with locked uv/Playwright; both scripts honour `CHROME` — inline_smoke now uses the same `find_chrome` as journeys). Help text documents it.
- Real staged-draft capture in a disposable copy (`/tmp/reg-demo`): `make style-previews STYLE=sample-design` with Playwright Chromium captured 4/4 previews (pulse 800x993 full-document PNG), wrote them only under `drafts/sample-design/previews/`, no `assets/sample-design.css` leak, catalogue untouched.
- Real registration in the same copy: `make add-style STYLE=sample-design` EXIT=0 — staged capture, publication build, sitemap, 72 staged unit tests, guarded apply; afterwards catalogue contains the id, `assets/previews/*-sample-design.png` + `assets/sample-design.css` + `content/styles/sample-design/` exist, `dist/` has the monograph and showroom pages, and `build_site --check` passes. A first attempt failed safely (no partial apply) because the test fixtures hardcoded the draft id `sample-design`; fixtures now use `zz-test-draft` so the nested suite passes inside a stage containing any registered id.
- Production Docker: `make build` OK; `make run` serves dist via nginx — index/showroom/style/specimen pages all 200 and the served `assets/apps.js` sha256 equals the committed snapshot (regenerated from src at image build).
- `make serve` live watch: adding `src/shared/css/specimen.9998-live-edit.css` was picked up and served (marker present), removing it was picked up (marker gone), an invalid edit (duplicate fragment position) logged `Build failed … Watching for fixes` and kept serving the last good build, and committed snapshots (`assets/specimen.css`, `assets/apps.js`) were byte-unchanged throughout — no checkout writes.
- `make test-browser` equivalent already run this round: journeys A–E PASS (1440x900, 390x844) from dist; inline_smoke ALL PASS 85/85.

## Reviewer findings 1+2 (after 310374c), evidence

- Finding 1 (concurrent source edits): `tools/style.py` now records `source_inputs(root)` (all of src/, content/, templates/, assets/, showroom/, docs/, root shells, sitemap) before staging and `apply_changes` re-verifies every one immediately before applying generated outputs, aborting with `<path> changed during staging. Retry after reviewing it.`. Regression test `test_concurrent_source_edit_aborts_apply_of_generated_assets` mutates `src/styles/swiss/style.css` inside the mocked capture window and asserts the apply aborts, the edit is preserved, and `assets/apps.js` is untouched. 74 unit tests OK.
- Finding 2 (registration validation): shared setup now defines `registerStyle(id, renderer)` which throws `Duplicate renderer: <id>` on re-registration; all 28 `renderer.js` files converted from `styles.X={…}` footers to `registerStyle("X", {…})` inside their private IIFEs; the assembler rejects any `renderer.js` that does not call `registerStyle("<id>", …)` for its own directory id. New behavioural test `test_duplicate_registration_throws_at_load` executes an assembled bundle with a double registration in node and asserts the throw. DOM innerHTML hashes still 425/425 identical to baseline; boot harness 425 combos, 0 failures; node --check clean; browser smoke ALL PASS.

## Reviewer findings 4+5 (after 23da977), evidence

- Finding 4 (Aqua/LCARS knowledge in shared runtime): the three style-specific listeners (`[data-aqua-window]`, `data-aqua-unit`/`data-aqua-notice`, `.rail a`) and the `onWindowControl`/`onAquaChange`/`onRailClick` hooks are gone from `9990-runtime.js`; the runtime now calls one generic `styles[style]?.setup?.()` once at boot. The aqua and lcars renderers register `setup` and keep their handlers private inside their IIFEs. DOM hashes 425/425 identical to baseline, boot 425/0, 74 unit tests OK, smoke ALL PASS (85 styles, incl. laboratory sync).
- Finding 5 (browser coverage): `inline_smoke.py` documents that it serves the checkout root (standalone/file://-equivalent) while journeys cover dist/; the 390px overflow loop now covers pulse, archive, daily, system AND the standalone component page for every style. Full extended smoke: ALL PASS, EXIT=0.

## Design System side spacing — 14 December 2026

Measured visible text clearance and horizontal overflow in Chrome on all 85 embedded Design System pages at 390, 768 and 1440px. Swiss, Neo-Brutalism and Terminal had text at the viewport edge. Skeuomorphism had 5px clearance. After restoring their existing wrap class, all four had at least 16px of text clearance and no horizontal overflow at those widths. Checked headings, twelve component sections, Tab focus and screenshots on these four. Reviewed the four regenerated canonical previews. On standalone dist pages at 390 and 1440px, checked navigation presence and section targets and pressed Enter on Continue and reset. The 75 unit tests passed. No full comparison replay or other browser engines tested in this pass.

## Swiss monograph links — 14 December 2026

Chrome with JavaScript disabled at 390px and 1440px showed no horizontal overflow on the built Swiss page. Confirmed five links in the historical paragraph and four specimen links in Digital translation. All 75 unit tests passed.

## Monograph metadata navigation — 14 December 2026

All 76 unit tests passed, including generated destinations and unique timeline anchors for every style. In Chrome at 1440px and 390px, captured all 85 metadata blocks, checked for overflowing values and confirmed every catalogue filter value was available. On Swiss, verified hover, keyboard activation, touch underlines, timeline target, filtered cards, return context, clear and history restoration under a subdirectory. Other browsers were not tested.

## Publication paper and Swiss white — 14 December 2026

Chrome at 390 and 1440px confirmed #fafaf8 on Home, Collection, Journal, Search and the Swiss monograph, #ffffff on all five Swiss specimens and no horizontal overflow on those pages. Captured Swiss screens, checked Tab focus and inspected the monochrome DNA meters and uncropped, top-aligned Pulse plate. Refreshed all four Swiss previews. All 76 unit tests and journeys A–E passed. The inline smoke run restricted to Swiss passed application tasks, component checks, sync and 6,561 local references. Other specimen styles and browser engines were not exhaustively checked.

## Braun monograph — 14 December 2026

Chrome at 390px and 1440px with JavaScript disabled showed ten article headings, four specimen links and no horizontal overflow. With JavaScript enabled, the Fahrenheit and Week keys in Braun Pulse each reported their pressed state after activation. All 76 unit tests passed.

## Braun Pulse notice icons — 14 December 2026

Chrome at 390px and 1440px with 2× pixel density confirmed the SVG centre matches the knob centre in both states. Inspected both screenshots at each width and toggled twice with Enter. Refreshed the Pulse preview and passed make test.

## Atari ST / GEM desktop and article — 14 December 2026

Adapted the supplied pulse-atari-st-gem.html. Chrome checks on all five pages at 320, 390, 768, 900 and 1440px covered menu destinations, Escape, width toggle, closing and reopening with Enter, reset and retention of a typed name. Verified twelve week bars and the notice toggle. Captured narrow and wide screenshots and regenerated all four canonical previews. The targeted Atari inline smoke run passed application tasks, twelve component demos and unit synchronisation with Swiss. On the built monograph with JavaScript disabled, Chrome showed ten section headings, 21 article links and no horizontal overflow at 390 and 1440px. Verified both comparison URL parameters. All 76 unit tests passed. Other browser engines and the complete cross-style matrix were not tested.

## Amiga Workbench article — 14 December 2026

Chrome at 390px and 1440px with JavaScript disabled showed ten headings, twenty article links, both guide page fragments and no horizontal overflow. With JavaScript enabled, checked Energy and Weather drawer navigation, the Week control and opening an Archive record in Information. All 76 unit tests passed.

## Search autofocus — 14 December 2026

Chrome journey D verified immediate keyboard input on an empty Search page and initial focus with a prefilled query. Journeys A–E and all 76 unit tests passed.

## Publication margins — 14 December 2026

Chrome journeys passed on the local build. Home, Collection, Showroom, Compare, Journal and Search had matching navigation, main and footer edges at 1800, 768 and 390px with no horizontal overflow. Reviewed desktop and phone screenshots. Firefox at 80% zoom was not tested.

## Public Release 1.0 review — 14 December 2026

See the [release record](release-1.md) and [monograph inventory](release-1-inventory.md). Run `make test`, `make test-browser` with CHROME set if needed, then `make test-release` with Playwright Chromium installed. To repeat a subset use `make test-release ARGS="--engine webkit --styles aqua,amiga,atari-st,cartographic,spatial-computing,skeuo,swiss,memphis"`. Substitute firefox for WebKit. Set WEBKIT_PATH or FIREFOX_PATH to select a compatible executable. Local screenshots, linked contact sheets at 390 and 1440, and report.json live in the ignored release-qa directory by engine. Use distinct --out folders to retain subset runs.

- The Chromium release sweep returned 528 HTML routes over local HTTP and resolved local HTML src and href file targets. All 425 showroom pages had visible first keyboard focus in embed mode and no horizontal document overflow at 320×700, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. The suite checked missing alt attributes, monograph canonical and social URL agreement, failed browser responses and page exceptions. It saved 680 JPEG viewport samples. The static pass checked heading visibility and width on Home, About, 85 monographs and four essays at 320 and 1440 with scripting disabled. No findings. Two cancelled HTTP writes logged broken pipes during navigation.
- Firefox and WebKit each passed the same six widths and first-focus check on the eight styles listed above, with 64 samples per engine. The older local Firefox timed out, so the passing run used the matching Playwright build in a temporary directory. WebKit on macOS required Option-Tab to include buttons and links. These runs cover layout and first focus, not the full action suite.
- Reviewed desktop contact sheets for all four applications of every style, then inspected selected desktop and phone captures. About also passed no-script Chromium and WebKit checks at six widths and keyboard disclosure. Ulm, Memphis and Cartographic passed narrow and wide no-script fragment checks. The Memphis family link included Memphis and excluded Ulm.
- Amiga and Atari were checked at 320 and 1440 across the four pages and standalone Actions. Week showed twelve bars, Amiga had descending labels and twelve rows. Verified Fahrenheit, notice, record and story selection, focus return and reset. Cartographic and Spatial Computing Archive legend destinations and record selection worked at 320, 390 and 1440. Refreshed the affected canonical previews with tools/capture_previews.py. Aqua window keyboard controls passed on all five routes, including selection retention. A first capture exposed a chart bar width rule clipping the application header. Scoped it to the plot and rechecked.
- The Chrome smoke suite passed across 85 styles and all twelve standalone components per style. The expanded reset checks can be run for selected IDs by appending them to the inline_smoke.py command. Initial simultaneous browser runs hit startup timeouts. Increased the local HTTP listen queue and allowed more time for actions. Journeys passed at wide and narrow sizes, including search focus, validated returns, independent panes, synchronisation, swap, all six release pairs, Archive search scenarios, reset, Back, single-pane changes and travel notice visibility. Compare applies a preset after both panes are ready and clears the scenario URL on reset.
- The production Docker image built and passed nginx -t. Requests inside the container returned no-cache for apps.js, max-age=3600 for a PNG and the custom 404 with a root base for a nested missing URL. Live HTTPS checks returned 200 for Home, robots.txt, sitemap.xml, an Amiga preview and Ulm. JavaScript was served compressed. The deployed server still had the default missing-page response when checked. No deployment or load test performed.
- Limits include CSS clipping within a container, visual overlaps, exhaustive chart equivalence, every historical claim and external URL, assistive technologies and author approval. No accessibility conformance or traffic capacity claim. A running dev server imports the Python generator at startup. Restart it after editing generator code, or rebuild dist with make generate after the last watched change.

<a id="monograph-source-review"></a>
## Monograph source review — 14 December 2026

Compared the generated catalogue with commit `72b5f91`. The 51 formerly Wikipedia-only articles now contain 66 additional citations to 64 distinct URLs. Two URLs already appeared elsewhere in the collection. All new references are listed in the corresponding guides. The editorial check in `tests/test_collection.py` detects a return to Wikipedia-only sourcing. It cannot assess the quality of a source.

Read the linked material for the new context sections, including object catalogues, primary documentation, interviews and specialist commentary. The separate HTTP check returned 200 for 56 of the 64 addresses after redirects. Six responded with 403 to the automated client (MoMA’s Valentine and New Typography, MIT Press’s Climate Imagination, the Ars Technica production interview, the Science Museum Group’s Curta and the Royal Society exhibition catalogue). The Met returned 429 for Brodovitch and The Well at the World’s End. The research browser could read the cited material at all eight addresses. Direct access may vary. Pre-existing Wikipedia links were outside this external check.

Chrome with JavaScript disabled opened the 51 generated monographs at 320×700 and 1440×900. Verified exact reference labels, order and URLs against the catalogue, internal fragment targets, focus on the first citation, Tab to the second and no horizontal document overflow. Captured 102 reference views under the ignored `release-qa/monographs/` folder. Inspected sample images from Olivetti, Solarpunk, Frutiger Aero, Mechanical Digitalism and Xerox Star. No specimen rendering or interaction code changed.

Follow-up on inline citations. Chrome checked that all 66 external links in the revised Origins sections match their full reference entries. Repeated the 320px and 1440px no-script checks for overflow, local fragments and keyboard focus across 51 articles. Inspected the narrow Punk Zine view and verified the additional Pulse link points to its published specimen.

## About rewrite — 14 December 2026

Compared the generated About text and supplied hyperlinks with the author's Markdown. Chrome with scripts disabled resolved local targets, opened Project documentation with Enter and showed no horizontal overflow at 320, 390, 768, 1024, 1440 and 1920px. With scripts enabled, keyboard navigation from the comparison link loaded the Amiga and Atari ST Archive panes. All four external destinations returned HTTP 200.

The MIT licence link opened with Enter in Chrome at 320px and 1440px with JavaScript disabled. The published LICENSE.txt matched the repository file byte for byte. All 77 tests passed.

## RSS and Atom · 14 December 2026

`make generate` and `make test` passed (79 tests). The feed tests parse all six XML documents, compare canonical entry IDs and content across formats, check publication dates and update ordering, and verify local article, image and specimen targets. The combined feed includes 85 monographs and four essays. Legacy redirects are excluded.

`make test-browser` passed the desktop and mobile journeys, all 85 styles, laboratory synchronisation and embedded component checks. A separate local Chrome check served the build under /dist/ with JavaScript disabled at 390 and 1440 pixels. Captured the home, Journal, Collections, Swiss Style, Dark mode and Feeds pages. All six pages fit the viewport and exposed six alternate links. The Feeds page returned six successful XML requests. Tab and Enter opened the combined Atom feed. No production deployment or third-party reader was tested.

## Ulm monograph links · 14 December 2026

Checked the five historical destinations against the source pages, including the Lufthansa entry on page 80 of the HfG archive catalogue. At 390 and 1440 pixels in Chrome, the monograph and all four specimens fit the viewport. Captured each page, verified keyboard focus between inline citations and opened both Pulse comparisons with Ulm on the left and Bauhaus or Swiss Style on the right. The five inline historical links also appear in the references.

## Collection-wide monograph links · 14 December 2026

Compared all 85 Markdown articles with the previous revision. Existing bibliography entries and section anchors were retained. All four specimen destinations appear in each article body. The new regression check compares inline citations with the bibliography, allowing PDF page fragments, and checks application and style parameters for each related monograph. `make generate` and `make test` passed (80 tests).

The Chromium release audit checked 529 local routes and recorded 680 specimen captures with zero findings. Separate Chrome checks captured 85 monographs at both 390 and 1440 pixels with JavaScript off, checked horizontal overflow and tabbed from the first inline source to the next link. With JavaScript enabled, all 175 article comparison links loaded the requested application and style pair, including two scenario links. These checks cover routing and focus, not every interaction or the accuracy of every historical claim.

Of 222 distinct bibliography URLs, 150 returned HTTP 200 on direct automated requests, 18 returned 403 and 54 returned 429. Follow-up source lookups included indexed records for the Borland manual, the Library of Congress atlas and sheet, Hara Design Institute, Flat design and the Aesthetics Wiki. Direct access to all external destinations remains unconfirmed.

### Space Age Modernism · 15 December 2026

Chrome passed the Space Age application journeys, resets, twelve standalone component checks and local link checks. A targeted copy of the comparison test used Enter on the Space Age Fahrenheit key and verified the paired Skeuomorphism reading. Checked the first Tab stop and captured all four embedded apps at 390, 768 and 1440px with no horizontal page overflow. Reviewed phone and desktop screenshots. Keyboard coverage was selective. Other browser engines and a full accessibility audit remain untested.

### Monograph thumbnail crop · 15 December 2026

With JavaScript disabled in Chrome, checked all four 4:3 links, full image width, top alignment and clipping on all 85 monographs at 390px and 1440px. Opened each Swiss specimen with Enter at both widths. Reviewed Swiss and Space Age screenshots at both sizes. Journeys A–E passed, including the new Memphis plate geometry checks. Other browser engines were not tested.

### Unix Workstation Aesthetic · 15 December 2026

Chrome passed the application journeys and twelve standalone component checks. A targeted laboratory check paired Unix Workstation with Skeuomorphism and synchronised Fahrenheit. At 390, 768 and 1440px the four embedded apps fit the viewport width. Exercised workspace selection, maximise, minimise, restore, menus, Help and reset by keyboard. A Design System input retained its value across window changes and cleared on reset. Checked all four local monograph links, detail focus and modal dismissal at 390 and 1440px. Reviewed screenshots and the four canonical captures. Other browser engines and a full accessibility audit remain untested.

### Unix Workstation typography · 15 December 2026

Chrome loaded local regular and bold Arimo and Cousine on the four applications and the standalone Actions specimen. Checked the computed Pulse fonts on mobile and verified the Front Panel labels fit. Captured layouts at 390, 768 and 1440px, checked page and pane widths, and repeated window keyboard checks and the Unix Workstation smoke suite. The two Cousine WOFF2 name records match the upstream copyright and identify the Open Font License URL. Historical bitmap fidelity and other browser engines were not tested.

### Search metadata, 15 December 2026

`make generate` and `make test` passed (83 tests). Chrome passed journeys A–E at 1440 and 390 px, including blocked storage. With JavaScript disabled, checked canonical URLs, Open Graph descriptions and horizontal fit on the built homepage, Unix Workstation, the Dark Mode essay and Space Age Pulse at both widths. The last check exposed an oversized static preview. Constraining the fallback image to its container resolved it on retest. Search engine indexing and live rich results remain unverified.

### De Stijl, 15 December 2026

Regenerated and reviewed all four previews. Chrome at 320, 390, 768 and 1440 px showed no horizontal overflow in the four specimens or standalone button example. Keyboard checks covered units, period, notice visibility, saving, saved filtering, opening stories and records, Continue and resets. Checked the twelve index targets and temperature synchronisation with Swiss Style. The weekly chart uses the shared twelve samples. Individual interactions in all twelve categories were not exhaustively audited. All 83 tests and journeys A–E passed.

### De Stijl article, 15 December 2026

All 83 tests passed. With JavaScript disabled, Chrome showed no horizontal overflow at 390 and 1440 px. Checked section headings and keyboard focus between the first two article links. MoMA records were verified through the web reader. Smarthistory appeared in search results but denied direct automated access.

### Style page titles, 16 December 2026

All 84 tests passed. Checked unique titles, social metadata, the collection count and unchanged style headings. Chrome at 390 and 1440 px confirmed matching tab and Open Graph titles and no horizontal overflow on the collection, De Stijl, Swiss Style and Unix Workstation pages.

### Ten revised style articles, 16 December 2026

Checked Bauhaus, Art Deco, Classic Macintosh, Windows 95, NeXTSTEP, Material Design, Glassmorphism, Neumorphism, Y2K Futurism and Constructivism. In Chrome with JavaScript off, all ten articles retained their section headings, keyboard link navigation and horizontal fit at 390 and 1440 px. Captured both widths. Exercised unit, period and notice controls, saving and opening stories and records, and the action example across the forty specimens. These spot checks do not constitute an accessibility audit. External sources were checked using public responses and web research, including a second reader for rate-limited links.

### Glassmorphism, 16 December 2026

Regenerated the four screenshots from the supplied Pulse design. Chrome checks at 320, 390, 768 and 1440 px covered page width, keyboard activation, units, range, travel notice, saving and opening items, opacity across changes and reset. Checked temperature sync with Swiss Style, all twelve component routes and index destinations, plus form, selection, sort, notice, dialog, progress, disclosure and search interactions. Chrome emulation confirmed that reduced transparency and forced colours remove blur and hide the redundant switch. Browsers without backdrop filtering were not independently tested.

## Timeline review — 17 December 2026

`make generate` and `make test` passed (85 tests). Headless Chrome on localhost with JavaScript disabled at 320, 390 and 1440px showed ten sections, 85 links and no horizontal overflow. Captured each viewport and reviewed narrow and wide screenshots. Tab and Enter opened Scientific Publishing and its timeline link returned to the matching fragment. With JavaScript enabled, Collection’s Recently added sort retained all 85 entries at 390 and 1440px. All publication dates currently tie, so mixed-date ordering was not exercised. Specimen tasks and comparison synchronisation were outside this editorial check.

## Historical source audit — 17 December 2026

After regeneration, all 85 tests passed. Checked every dated entry against the [audit](timeline-audit.md) and its generated references. Headless Chrome loaded all 61 dated monographs with JavaScript disabled at 390 and 1440px. All contained the expected external link. Early width measurements during page load showed overflow on some pages. After load and font readiness none exceeded the viewport. Repeated the timeline keyboard return and screenshot checks at 320, 390 and 1440px. External retrieval restrictions and the disputed Solarpunk date are recorded in the audit.

## Rendered style guides (Swiss pilot) — 18 December 2026

Added `tools/style_specs.py` (computed-style capture) and a rendered-spec path in `tools/build_style_docs.py`; regenerated `docs/styles/swiss.md` from live renders of the four specimens at 390/768/1440px. Verified the legacy path stays byte-identical to the previous generator on `ulm` and that both paths are idempotent across repeated runs. `make check` and all 85 tests passed. The capture confirmed the known Pulse divergence (own `swiss.css` sheet, Helvetica Neue, `#2055ac` focus ring) and newly recorded the resolved focus offsets (3px ring, 4px offset on the shared specimens), the disabled-control opacity (0.55) and the mobile `display:block` collapse of the Daily article list. Limitations: computed values depend on the rendering machine (system Helvetica Neue, Chromium 159); hover is probed on the first `#app button` only; `::before` markers are captured for pressed controls only; pseudo-element and print styles are not covered; the other 84 guides still use the scraping fallback until regenerated.

## All style guides regenerated from rendered specs — 18 December 2026

Ran the rendered capture across all 85 styles in four parallel chunks (about 15 minutes). 82 styles captured on the first pass; macintosh, borland and atari-st initially fell back to scraping because their first `#app button` is hidden (closed windows), which timed out the hover probe and discarded the whole capture. The capture was made fault-tolerant per probe (visible-control hover, 5s timeouts, per-width and per-state error isolation) and the three styles recaptured cleanly. All 85 guides now carry the rendered-spec provenance line; `make check` and all 85 tests passed. Spot checks: terminal (dark tokens grouped across all four apps), macintosh (dashed 2px focus ring, pressed `::before` marker captured, honest no-hover-change row), swiss (per-app divergence). Limitations unchanged from the pilot entry: machine-dependent computed values, first-visible-button hover only, no print or pseudo-element coverage beyond pressed markers. Guide prose chapters were preserved from the previous files; technical chapters are now snapshots of the 18 December 2026 renders and must be recaptured after rendering changes.

## Guide pipeline double-check — 18 December 2026

Re-reviewed both tools and audited all 85 generated guides programmatically (chapter pattern, provenance, single boilerplate, no TODOs/None/duplicated lines, non-empty token tables, twelve categories or documented absences). The review found and fixed six issues: translucent computed colours lost their alpha in `_hex` (glass inputs were documented as solid `#ffffff`; now `rgba(255, 255, 255, 0.72)` etc., 14 guides affected); an unguarded overflow lookup that could crash on a failed width probe; probe failures were recorded but never surfaced in the guide (now emitted as probe notes); the hover before/after pair could describe two different buttons (now evaluated on the same element); the states page wait had no timeout; acceptance wording mislabelled probe failures as page errors. All 85 guides regenerated with the fixes (zero warnings), the audit re-run clean, idempotency spot-checked on glass, macintosh, terminal and swiss across repeated captures, and macintosh's documented dashed focus ring verified against `src/styles/macintosh/style.css`. `make check` and all 85 tests passed. Known coverage limits, now stated in the guides: tokens defined on descendant elements rather than `body` are not listed; hover covers the first visible button only.

## Aqua and Atompunk deep check — 18 December 2026

Reviewed both guides line by line, cross-checked claims against source CSS, and compared them with fresh screenshots of the rendered specimens. Found and fixed three capture bugs: probes assumed an `#app` root, so pulse-atompunk.html (which renders into `main.console` with inline styles) silently fell back to document-wide selectors — its Pulse section had a "0 of 0 elements" motion census, no focus rows and potentially wrong elements; probes now detect the specimen root (#app or main), scope everything to it and state the root in the guide. background-image was never probed, so gradient-driven styles (aqua gloss buttons, atompunk chrome) were undocumented in component specs; gradients now appear (truncated) in component cells. The hover comparison ignored box-shadow and background-image, producing false "no computed change" claims for shadow-driven styles; both are now compared and shown. All 85 guides regenerated (zero warnings), audit re-run clean, atompunk and aqua verified idempotent across repeated captures, screenshots of both styles confirmed the guides match the rendered pages (aqua: blue desktop, pinstripes, glossy gradient tabs, traffic lights; atompunk: chrome bezel, teal enamel, cream face, analogue dial, bakelite keys, 18 transitioning elements now documented). `make check` and all 85 tests passed.

## Punk Zine and Giscardpunk (retro) deep check + serving encoding fix — 18 December 2026

Deep-checked punk-zine and the Giscardpunk guide (catalog name "Giscardpunk", canonical style ID `retro`; its five showroom pages load assets/giscardpunk.css last). Found and fixed four capture bugs: computed background-image values leaked absolute capture-machine file:// paths into committed guides (punk-zine texture urls; now sanitized to root-relative); the hover signature missed outline, text-decoration and transform, producing false no-change claims (punk-zine's real hover is a dashed outline); the Tab-focus probe ran before the hover probe on the same page and contaminated "rest" values with focus rings (probes reordered, focus last); hover cells now show outline/decoration/transform. Encoding: markdown guides were served without a charset by both dev_server.py (text/markdown, no charset) and nginx (application/octet-stream, no markdown mapping), so browsers decoded UTF-8 as Latin-1 (0–100 shown as 0â100). dev_server.py now appends charset=utf-8 via guess_type for text-ish types; nginx/default.conf gained charset/charset_types and a default_type text/markdown location; a regression test (86 tests total) covers the headers. Verified with curl against the dev server and a throwaway nginx container (md/css/js carry charset=utf-8, png unchanged); the running server needs a restart or image rebuild to pick up the fix. All 85 guides regenerated (zero warnings), audit clean, no file:// leaks remain, punk-zine and retro verified idempotent, screenshots of punk-zine (ransom-note masthead, halftone collage, rotated scraps) and Giscardpunk (cream housing, amber character display, function keys) confirmed the guides match the rendered pages. `make check` and all 86 tests passed.

## Braun deep check — 18 December 2026

Reviewed docs/styles/braun.md line by line, cross-checked against src/styles/braun/style.css, and compared with screenshots of pulse-braun and system-braun. Found and fixed three capture bugs: the hover signature missed CSS filter, so Braun's real hover (filter:brightness(.96)) was reported as no change; the pressed probe read only background-color and the ::before pseudo, so Braun's pressed keys (dark gradient background plus a ::after indicator dot) were documented as transparent with no marker; pressed cells now show image, shadow and either pseudo-element marker. Inline data-URI textures are now labelled (data:image/svg+xml texture) instead of truncated mid-string. All 85 guides regenerated (zero warnings), audit clean, braun verified idempotent, and the pulse-braun screenshot confirmed the guide matches the render (pale enamel housing, recessed dark display with orange peak, round paired keys with the pressed dark key and lit indicator dot, service lamps). Style-implementation observations for the owner, not capture bugs: braun and punk-zine set cursor:pointer on all buttons including disabled ones (disabled controls look operable); bespoke layout classes (.case, .glass, .control-plate) are outside the generic layout probe list, so the layout chapter covers them only via prose. `make check` and all 86 tests passed.

## Space Age deep check — 18 December 2026

Reviewed docs/styles/space-age.md line by line, cross-checked against src/styles/space-age/style.css, and compared with screenshots of pulse-space-age and system-space-age. No capture bugs found: the Century Gothic/Trebuchet/Arial Pulse font stacks are real (bespoke supplied design; companions use Jost/Michroma, as the preserved prose states), pressed "marker none" is accurate (no pseudo-element markers in source), and the braun-era fixes are working here (hover documents filter:brightness(.97/.93); pressed cells show the real gradients). Screenshots confirmed the guide matches the renders: orange rim around the circular thermometer, chrome-bezelled amber display, unit selector below the temperature, pressed Today in orange gradient, three service lamps with written statuses, amber numbered index links on the Design System page, muted Unavailable button. Observations for the owner: cursor:pointer on disabled buttons is now a systemic pattern across bespoke styles (braun, punk-zine, space-age) — a shared `button:disabled{cursor:not-allowed}` rule in the shared base would fix all three, but touches every style and needs an owner decision; the layout chapter stays sparse for bespoke classes (prose covers them); Pulse renders in fallback fonts on machines without Century Gothic (documented machine dependency). No regeneration needed. `make check` and all 86 tests passed.

## Borland deep check — 18 December 2026

Reviewed docs/styles/borland.md line by line, cross-checked against src/styles/borland/, and compared with screenshots of pulse-borland and system-borland. Found and fixed three issues: the pressed probe inspected only the first [aria-pressed=true] element, hiding Borland's real pressed marker — .group button[aria-pressed=true]::before content "(•) " on the Today/Week fieldset buttons (probe now inspects up to six pressed elements and the guide shows the Today row with its text marker, confirmed visually in the screenshot); the colour chapter mapped color-scheme normal to "light", mislabelling dark designs (now reports the raw value plus a luminance-based dark/light background descriptor — borland and terminal correctly show dark backgrounds); and a preserved-prose typo in the acceptance chapter ("visible focus ring .") was corrected to reference the States chapter (borland has no --focus token). Also fixed duplicate pressed rows (unix-workstation has three identical "Restore workspace" buttons; rows are now deduplicated with an honest ×N annotation). Verified: borland idempotent across repeated captures, audit clean, screenshot matches the guide (stippled blue desktop, File/View/Window/Help menu bar, four numbered double-rule windows, (•) Today marker, cyan peak row, status line). Observations for the owner: src/styles/borland/studies.0260 and refinements.0800 fragments are assembled into shared bundles that no borland page loads (all five pages load only specimen.css + borland.css) — dead code whose colors (#000077) differ from the rendered style, so removing or wiring them is an owner decision; borland does disabled cursors correctly (not-allowed, opacity 0.5), unlike braun/punk-zine/space-age. `make check` and all 86 tests passed.

## Dead CSS fragment removal — 18 December 2026

**[Correction — see the next entry. The verification claimed here was insufficient and its "nothing rendered changed" conclusion was wrong; live rules for nextstep, unix-workstation and four retro-composition pages were deleted and later restored.]**

Deleted five dead fragments (borland studies.0260 + refinements.0800, atompunk refinements.0390, japanese-minimalism refinements.0200, macintosh refinements.0220) that were assembled into shared bundles but loaded by no page of their style; borland's went dead in commit 9a6693a when the Turbo Vision adaptation replaced the bundle links with the dedicated borland.css. Verified nothing rendered changed: all four affected guides regenerated byte-identical (guides are generated from live renders), all four pulse screenshots pixel-identical by sha256, make check passed, all 86 tests passed. assets/studies.css and assets/refinements.css shrank by 93 lines total; no other snapshot changed. The build guard against future dead fragments remains an open owner decision.

## Dead CSS fragment removal: correction and repair — 18 December 2026

The entry above reported that nothing rendered changed. That verification was wrong and this entry corrects it. The pre-deletion audit checked only whether each style's own pages loaded the shared bundles, and the post-deletion check regenerated only the four styles whose fragments were deleted. Both missed cross-style rules inside the deleted fragments.

Damage found by regenerating all 85 guides and diffing against the pre-deletion commit (031844d): the macintosh refinements.0220 fragment also carried live rules for two other styles — nextstep (heading typography: 60px/600/-2.4px had fallen back to 63px/700) and unix-workstation (content ink #141b25 had fallen back to #262522 on paragraphs, tables, badges, alerts and disclosures) — misfiled there by the 55c9ec2 refactor, which moved a formerly shared fragment into src/styles/macintosh/. The borland studies.0260 fragment also carried generic .study .retro-command-strip layout rules; a DOM probe of all 25 retro-composition pages found the strip actually renders on four of them (pulse-windows95, pulse-windows31, pulse-cassette, archive-cassette), where the deletion removed its flex layout, padding and link underline offset. The guide probes do not target the strip, so guide diffs alone could not see this damage.

Repair: the live rules were refiled to their proper homes at cascade-safe positions — src/styles/nextstep/refinements.0220 (original position), src/styles/unix-workstation/refinements.0200 (neighbouring fragments are style-scoped, so no cascade interaction), src/shared/css/studies.0260 (original position) — and the genuinely inert rules stay deleted (.borland rules: borland pages load only specimen.css + borland.css; .macintosh rules: macintosh pages do not load refinements.css; .japanese-minimalism rules: its pages load only specimen.css + japanese-minimalism.css; the atompunk fragment was comment-only). Verification: all 85 guides regenerated and diffed against 031844d — zero differences; a computed-style probe confirmed the four strip pages recovered their exact pre-deletion values (flex, 10px 14px padding, 20px margin, 12px 24px gap, .2em underline offset, with per-style overrides intact); canonical previews for the seven affected styles recaptured in both the repaired tree and a disposable 031844d worktree — 28 of 28 pixel-identical (one capture hit rare ±1 rasterisation noise, confirmed identical on recapture); make check passed; all 86 tests passed.

Three further findings recorded honestly. (1) The nosedive guide probe was non-deterministic: the system-page Action button was read mid-transition, so its colour/alpha values varied between identical runs (observed rgba alpha 0.004/0.016/0.08); fixed in the follow-up entry below. (2) The committed pulse-cassette preview was already stale before this incident: it was captured on 9 December (63b9f3d), before the 13 December fragment assembly (2c7d1a5) changed the strip rendering; the recaptured preview now matches current rendering. (3) Root cause of the incident is structural: nothing stops a fragment in src/styles/<id>/ from containing selectors scoped to a different style or generic shared selectors. A build guard that rejects cross-style selectors in per-style fragments would have caught both misfiled fragments; implementing it is an owner decision.

## Probe transition race fixed — 18 December 2026

Fixed the non-deterministic probe reading recorded above. Root cause: computed-style reads followed interactions (hover, Tab, dialog-open click) after a fixed 150ms sleep, which races with whatever transition duration the style uses — reads landed mid-transition and returned interpolated values (nosedive's Action button showed rgba alpha 0.004/0.016/0.08 across identical runs; one committed row documented a mid-transition blend as if real). tools/style_specs.py now waits for document.getAnimations() to empty (settle()) before every computed-style read: on page open, after hover, after each Tab, and after the dialog-open click; the mouse is also parked in a neutral corner after the hover probe so later probes read rest values rather than hover leftovers. The wait is fault-tolerant (timeout proceeds) so infinite animations could never block a capture, though no style currently uses them. All 85 guides regenerated: 80 byte-identical, 5 changed — every hunk verified against source as a correction of a previously mis-read value (nosedive Action button and pressed unit selector now match fresh-page ground truth; punk-zine and constructivism focus outlines and skeuo and corporate-dystopian pressed backgrounds now match their stylesheet rules exactly; the old values were mid-transition blends). The five affected styles re-captured twice more with byte-identical output. make check passed, all 86 tests passed.

### Isotype preview height

In local Chrome, scroll to the live Pulse frame on `styles/isotype.html`. At 1280px wide the frame previously grew by 22px per resize. After containing the sheet margins, three samples 350ms apart stayed at 1048px on desktop and 1531px at 390px wide. Screenshots showed no horizontal clipping.

Using Enter on “Reading the pictograms” in the same Chrome check, the embedded viewport grew from 1046 to 1149px on desktop and from 1529 to 1719px on mobile. Closing restored both original heights.

### Giscardpunk Pulse weather display

Chrome at 390 and 1280 px: inspected screenshots of 12 °C and 54 °F, switched units with Enter and checked document width. No horizontal overflow. Comparison synchronisation was not retested.

### Giscardpunk monograph — 22 December 2026

Checked the seven external sources, including the 1988 entry in Deloison’s fictional chronology, pages 1–2 of the PTT brochure and page 4 of the Philips manual. The article links to sources eight times. The two PTT links open different pages of the same brochure.

At 390 and 1440px in Chrome, reviewed captures of the article and all four specimens. With JavaScript off, checked section targets, local article links, Tab between the first two citations and page width. With scripting on, verified keyboard focus, the rail delay after hiding Notice, Back to edition, Close record and Escape returning focus to Open dialog. Also dismissed and restored the rail notice in 07 Notification and switched directly from The domestic machine to The screen as instrument in Archive. At 390px the search form separates the last title from its description. Both fit in the 844px viewport after selection. At 1440px verified synchronised notice dismissal with Cassette Futurism and record selection with Early Web. The targeted retro smoke suite passed, including all twelve component studies. Other browser engines and a full accessibility audit were outside this check.

### Cassette Futurism, Newspaper Editorial, Terminal UI, Her and ISOTYPE — 22 December 2026

Read the 21 sources cited by the five monographs. The 25 links in the prose include separate page targets for the IBM manual and two readings of figure 3 in Christopher Burke’s paper. Each citation matches a bibliography entry. Sony, MoMA, AFI and the National Gallery of Art served the source material through web search but blocked a separate automated HTTP check.

In Chrome at 390 and 1440px, checked all five articles without JavaScript, followed local targets, checked the contents anchors and tabbed between links. Reviewed screenshots of the articles and the twenty specimens. With scripting enabled, checked keyboard focus, changed the meter period, hid the newspaper lead, typed and corrected a catalogue query, converted the temperature and compared the two pictogram keys. Checked the filtered editions, selected records and the component examples. At 1440px all eleven comparison links loaded the requested pair and synchronised an action from left to right. The Her comparison with Nosedive now opens with the delay visible.

The five targeted browser smoke tests and all 88 unit tests passed. The guide captures at 390, 768 and 1440px reported no horizontal overflow or page errors. Other browser engines and a full accessibility audit were outside this check.

### Atompunk, Apple Aqua, Punk Zine, Solarpunk and Neo-Brutalism — 22 December 2026

Checked the twenty external sources against the passages they support. Each monograph has four inline citations and four matching bibliography entries. A second HTTP check returned 200 for eighteen links. The Science Museum Group and MoMA returned 403 to that check. Both collection records were readable through web search.

At 390 and 1440px in Chrome, checked the five articles without scripting, including their contents links, local destinations, keyboard navigation and page width. Reviewed captures of the articles and twenty specimens. Switched temperature scales without moving the Atompunk needle, reopened the Aqua library story after both window actions, followed the saved atlas between dark and light rows, inspected the weekly meter table and emptied the filtered newspaper. Checked the five component examples with the keyboard. At 1440px all ten comparison links synchronised an action from left to right.

The supplied Atompunk console reports 23.62 kWh over seven days. The shared weekly sample reports 5.18 kWh across twelve illustrative intervals. The Atompunk comparisons used temperature. This editorial revision leaves both datasets unchanged.

All 88 unit tests and the targeted browser smoke suite passed. Guide captures at 390, 768 and 1440px reported no horizontal overflow or page errors. Other browser engines and a full accessibility audit were outside this check.

### Corporate Dystopian, Web Brutalism, Digital Maximalism, Bento UI and Soft UI — 22 December 2026

Read the 21 external sources and matched each inline citation to its bibliography entry in the generated pages. A separate HTTP check returned 200 for twenty sources. The Washington Post article was readable through web search but the direct request timed out.

At 390 and 1440px in Chrome, checked the contents anchors, local links, keyboard navigation and page width of the five articles without JavaScript. Reviewed captures of the articles and twenty specimens. With scripting on, hid and restored the rail notice, checked focus after Escape, submitted a blank name and then a valid one, followed the gold frame through two newspaper filters and compared the height of the Bento service panel before and after hiding its notice. In Soft UI, Tab skipped the disabled button and typing a name left it disabled. At 1440px all ten comparison links synchronised an action from left to right.

All 88 unit tests and the targeted browser smoke suite passed. Guide captures at 390, 768 and 1440px reported no horizontal overflow or page errors. Other browser engines and a full accessibility audit were outside this check.

### Claymorphism, Dark Industrial, High-Tech Architecture, Domestic Futurism and Instrumentation Design — 22 December 2026

Checked twenty inline links against their bibliography entries and the source passages. Two links point to versions of Malewicz’s essay. A second HTTP check returned 200 for seventeen URLs. UX Collective, MoMA and the MoMA Design Store returned 403 to that check. Their article, collection entry and clock description were readable through web search.

In Chrome at 390 and 1440px, checked the five articles without scripting, including local destinations, contents anchors, Tab between links and page width. Reviewed captures of the articles and all twenty specimens. Checked which part of the clay newspaper opens the story, hid and restored the fifteen-minute delay, followed the peak from the tenth bar to the sixth and checked the four yellow rules in the component studies. Toggled the household notification setting with Space. Switching to Fahrenheit left the pointer in place. Sorting by year put 2018 before 1961 and changed the arrow to point up. At 1440px each of the ten comparison links synchronised a meter period or record selection from left to right.

The 88 unit tests and the targeted browser smoke suite passed. Guide captures at 390, 768 and 1440px reported no horizontal overflow or page errors. Other browser engines and a full accessibility audit were outside this check.

### Source and link review across 21 monographs — 22 December 2026

Rechecked Giscardpunk and the four batches above. Compared the passages with their sources, then matched all 94 external links in the prose to the 89 bibliography entries in the generated pages. There are 88 distinct source URLs after removing fragments. The two thermometer articles share a NIST table. The two editions of Malewicz’s essay are the same work. Checked the named targets in the linked HTML and the page numbers in the PDFs, including the IBM keyboard instructions and Burke’s figure 3.

Direct HTTP requests returned 200 for 76 source URLs. Eleven returned 403 to the automated client, covering Sony, MoMA, the MoMA Design Store, AFI, the National Gallery of Art, the Science Museum Group and UX Collective. The Washington Post request ended with an HTTP/2 stream error. All twelve texts or records were readable through web search. This check cannot establish availability in every region or browser.

The Henry Ford’s Pretzel clock entry gives different dates in its summary and object fields. The article retains the maker and design attribution and omits the disputed year. The Vienna chart counts children without specifying repeat attendance. The Yamauchi site describes a possible future for the family. The Bento example comes from a promotional video for the Mac.

Chrome checks at 390 and 1440px covered all 195 local links in the article columns, contents anchors and keyboard navigation without JavaScript. Repeated the specimen exercises with scripting enabled. All 43 comparison links synchronised a change at 1440px. All 88 unit tests passed.

### Mechanical Digitalism, Archival Design, Archival Computing, Monochrome UI and Scientific Publishing — 22 December 2026

Matched the 17 inline sources to the bibliographies and guides. Checked the Curta exercise on printed page 7, Box 1 in the Wright register, figure 3.25 and the accompanying text in Presenting the Macintosh, the Royal Society account of issue 5 and the linked sections of the web guides. Thirteen direct requests returned 200. The Science Museum Group record, the Library of Congress First Flight essay and both Royal Society sources returned 403 to the automated client. The cited material was readable through web search.

In Chrome at 390 and 1440px, checked the five articles without JavaScript, the contents anchors, 45 local links, keyboard focus and horizontal fit. With scripting enabled, inspected screenshots of the 20 specimens at both widths and tested controls and resets. All ten comparison links synchronised a change at 1440px. All 88 unit tests and the five-style inline smoke run passed.

The progress slider advanced from 45% to 46%. The inspector for F followed the list on a phone. Sorting by year cleared the inspector and moved saved record A to the last row. Saving B changed the button without opening the record. In the electricity chart the peak rose from 0.52 to 0.76 kWh while the bar grew shorter. Week gives no interval duration. On the Mechanical Digitalism panel the non-peak bars remain difficult to distinguish from the background.

### Scientific Rationalism, Technical Manual, Technical Romanticism, Civic Futurism and Institutional Modernism — 22 December 2026

All 16 source URLs returned HTTP 200. Matched each citation to the bibliography, the guide and the generated article. Checked the SI spacing rule, both NIST anchors, page 7 of the instax mini 12 instructions, the two wigmaking plates at MIT, the British direction sign examples and sheets 56 and 59 of the New York transit manual. Sheet 59 is page 62 in the scan.

At 390 and 1440px in Chrome, checked the five articles without JavaScript, 50 contents anchors, 45 local links, keyboard focus and horizontal fit. Inspected screenshots of the 20 specimens at both widths with scripting enabled. Tested the controls, keyboard navigation and resets. The ten comparisons synchronised at 1440px. All 88 unit tests and the five-style inline smoke run passed.

Both units stayed on the same line as their figures after switching to Fahrenheit. Browser Back removed the Energy fragment and kept the Week sample. The Technical Romanticism index scrolled above the window at both widths. Civic Futurism stacks Weather below Energy on a phone and has no linked Pulse index. In Institutional Modernism the third link leads to the first report. The distance exercise in Civic Futurism is a reading suggestion, not a measured legibility test.

### Arts and Crafts, Letterpress, Modernist Book Design, Typographic Maximalism and Deconstructivism — 22 December 2026

Matched the 18 sources in the articles to the bibliographies, guides and generated links. Fourteen requests returned HTTP 200, including the Met’s image of Book III. The Met object record returned 429. CreativePro and two MoMA pages returned 403. Checked their text via web search. Inspected the Adana proof instructions on PDF page 4 and the first-stage Gehry drawing on printed page 24 of the catalogue (PDF page 27). The MoMA project list and catalogue give different date ranges for the house. The article dates the exhibition only.

Chrome checks at 390 and 1440px covered the articles without JavaScript, 45 local links, 50 contents anchors and keyboard focus. Inspected screenshots of the 20 specimens at both widths with scripting enabled, exercised controls and resets and checked synchronisation on the ten linked comparisons at 1440px. All 88 unit tests and the five-style inline smoke run passed.

The exhibition headline occupied five lines at 1440px and three at 390px. Opening it changed the type from 72 to 20.25px and from 28.5 to 30px respectively. On the narrow Deconstructivism page, filtering to the atlas reduced the distance from the bottom of its title button to the inspector from 1028 to 160px.

For the editorial revision, tried two temporary changes in Chrome after the fonts loaded. In the 575.25px column at a viewport width of 1440px, reducing the exhibition headline from 72px in one-pixel steps first brought “An exhibition” onto one line at 67px. At the original sizes, substituting “A show about everyday signs” saved one line at each width. Neither trial changed the published specimen.

Known issue in The Daily at both widths with an 844px viewport height. Back to edition restored keyboard focus to the second Letterpress headline and the fourth Typographic Maximalism headline below the visible window. The same check on the second Modernist Book Design headline left it in view. Reproduced on the standalone pages. This editorial pass did not change shared focus or scrolling behaviour.

### Corporate Memphis, Academic Publishing, Luxury Editorial, Radical Minimalism and Spatial Computing — 22 December 2026

Checked 15 sources against the article text, bibliographies, rendered links and guides. Twelve direct requests returned HTTP 200. The Booker Prizes returned 403 and both Met pages returned 429. Read those three pages through web search. The Booker listing dates the 4th Estate publication of Wolf Hall to 2009. The MLA example cites Picador, 2010. The Phillips essay describes the April 1954 spread. The Met dates the portrait to 1953 and its print to 1981.

In Chrome at 390 and 1440px, reviewed the five articles without JavaScript, 45 local links, 50 contents anchors and keyboard focus. Checked screenshots, controls, resets and horizontal fit across the 20 specimens. After one frame timed out, reran the ten comparisons separately at 1440px and confirmed synchronisation. All 88 unit tests and the five-style inline smoke run passed.

Searching for “journal” changed the ground from pink to green and preserved the SVG. On the standalone Luxury Editorial page at 390 × 844, the window ended partway through the library roof. In Radical Minimalism the proposed “15 min late” measured 60px against 83px for “delay reported” in the same type. Sorting by year in Spatial Computing moved the atlas to first place and cleared the inspector.

Known issue in the standalone Daily at 1440 × 844. Back to edition returned focus to a partially visible headline in Corporate Memphis after a search for “journal” and in Luxury Editorial after opening the library story. At 390 × 844 the focus outline on the second Academic Publishing headline extended just below the window. Shared scrolling and focus behaviour are unchanged.

### Paper Computing, MS-DOS TUI and OS/2 Warp — 22 December 2026

All ten cited URLs returned HTTP 200. Matched each inline link to its reference and guide. Checked the five PDF destinations against the printed pages, including the desk plan on p. 339 of O’Hara and Sellen, the Find dialog on p. 61 of Kantaris and Create Shadow on p. 133 of Magid and Schneider. The F3 shortcut appears on p. 55 of Kantaris. The PCjs link lands on the directory for disk 4 of the 360K set.

Checked the articles in Chrome with JavaScript disabled at 390 and 1440px, including 30 contents anchors, 27 local links and keyboard navigation. Reviewed screenshots of the twelve specimens at both widths and tested controls, focus and resets. The six linked Archive comparisons synchronised at 1440px. All 88 unit tests and the three-style inline smoke run passed.

In Paper Computing, selecting Cities in print replaced the atlas description while all six slips remained. Both Disclosure paragraphs could stay open together. In MS-DOS TUI, “the”, “the s” and “the sh” returned four, one and zero records respectively. In OS/2 Warp, sorting by year moved record A from first to last without removing the saved mark. Removing the last mark in the saved view left the description open beside an empty list. The printed journal story changed from 02 to 01 when shown alone.

### Luxury Editorial typography revision — 22 December 2026

Checked the 29LT account of Balmain’s 2018 redesign and Monotype’s definition of “blanding” in fresh Chrome sessions without signing in. Both passages were readable, including after rejecting optional cookies on Monotype. Checked the Didot account, the 2018 Balmain monogram and wordmark, the comparison with Balenciaga and the two Burberry identities. The typeface names in the specimen analysis come from the rendered page.

Checked the revised localhost page without JavaScript at 390 and 1440px, including ten anchors and nine local links. Reviewed screenshots of the four specimens at both widths, keyboard actions, resets and both linked comparisons. Chrome loaded Bodoni Moda and DM Sans. In Pulse the temperature used 165px type at 1440px and 90px at 390px. The unit controls used 16px at both widths. Opening the library story reduced the headline from two lines to one at desktop width only. The previously recorded partial visibility on return to the edition persists. All 88 tests and the Luxury Editorial smoke run passed.

### Olivetti, New Wave, Architectural Brutalism, Clinical Futurism and Cyberpunk — 22 December 2026

Read the relevant passages in all eleven external sources in fresh Chrome sessions without signing in. Checked the five articles without JavaScript at 390 and 1440px, including 51 contents anchors and 45 local links. Reviewed screenshots of the twenty specimens at both widths and tested keyboard actions and resets. All ten linked comparisons synchronised at 1440px. All 88 unit tests and the five-style inline smoke run passed.

Olivetti’s report changed from a daily total of 3.24 kWh to a week sample of 5.18 kWh. New Wave’s edition title occupied two lines at 1440px and one at 390px. Clinical Futurism rounded the sixth week sample from 0.756 to 0.76 kWh. In Cyberpunk, hiding the notice left the delay status visible and showing it again restored the minutes.

Known limitation in Architectural Brutalism at 390px. Opening “A language of grids” in Archive scrolled the record into view while keyboard focus stayed on the title above the viewport. At 1440px both remained visible. This editorial revision leaves that behaviour unchanged.

### Early Web, Flat Design, Frutiger Aero, HyperCard and LCARS — 22 December 2026

Read all ten cited sources in fresh Chrome sessions without signing in. The W3C archive and the Library of Congress replace a CERN reconstruction with a certificate error and a Science Museum page that returned HTTP 403. Checked the five articles without JavaScript at 390 and 1440px, including 50 contents anchors and 45 local links. Reviewed screenshots of the twenty specimens at both widths and tested keyboard navigation, actions and resets. The ten linked comparisons synchronised at 1440px.

In Early Web, Back returned from Energy to Weather and left Week selected. Opening the Record link in a fresh tab showed the prompt to select a title. In Flat Design the border and underline were present before a tap in Chrome touch emulation. Tabbing to Save left the selected record open.

At 390px the ninth and tenth bars in Frutiger Aero’s week sample differed by about one CSS pixel. The edition count remained below the picture when the bubble disappeared. In HyperCard the Technology filter moved B from card 5 of 6 to 1 of 2. Next card showed E and then B again. In LCARS the keyboard moved from Systems to Advisory, skipping the date, and from Reset to Celsius, skipping the lower bend.

All 88 unit tests and the five-style inline smoke run passed.

### Palm OS, Post-Dashboard, Quiet Computing, Xerox Star and Borland — 22 December 2026

Opened the ten citation targets without signing in and checked each passage. The two Borland links open the same manual at printed pages 202 and 104 (PDF pages 223 and 125). The Xerox links open the 1989 retrospective at printed page 16 and the 1998 demonstration transcript at page 14. Checked 50 contents anchors and 45 local links with JavaScript disabled at 390 and 1440px. All 88 unit tests and the five-style inline smoke run passed.

Two existing focus problems remain. At 390 × 844px in embedded Palm Archive, opening the fifth title left the first two titles fully visible below the description. Closing it returned focus to the fifth title below the viewport. Two presses of Tab led to Save and then the sixth title. In Post-Dashboard, hiding the notice moved the focused button below the viewport at both widths. Tab reached Reset. With the notice restored, Tab reached °C.

Quiet Computing opened with energy and service readings expanded. Collapsing the group hid the rail status and the duration. Hiding only the travel notice preserved the status. In Xerox Star, saving B left the inspector empty and removing B from the saved list left F open. Borland’s Window menu and status bar both reached the energy window. Escape closed the menu and the Help dialog in separate checks.

Reviewed screenshots, keyboard actions and resets for all twenty specimens at both widths. All ten linked comparisons synchronised at 1440px. A separate rerun after the build tests completed resolved a timeout while loading Palm Pulse.

### Windows 3.1, Anti-Design, Typographic Computing, Nosedive, Skeuomorphism and Swiss Style — 22 December 2026

Opened all 18 references without signing in and checked the cited passages or images. The Windows Basics lesson comes from Windows for Workgroups 3.11. The matte finish is discussed in WePresent. Poster House explains the dot in *Giselle* on its Armin Hofmann page. The publisher’s account of *Neue Grafik* expands under Read more.

Checked 61 contents anchors and 56 internal links across the six articles with JavaScript disabled at 390 and 1440px. Reviewed screenshots, keyboard actions and resets for all 24 specimens at both widths. All 13 comparison links synchronised at 1440px. The former Nosedive link opened Ordinary morning with the delay hidden. Travel disruption showed the fifteen-minute delay on both sides and hiding it in Nosedive also hid it in Soft UI. All 88 unit tests and the six-style inline smoke run passed.

In The Daily, Tab moved from the library headline to Save story and then the journal in Anti-Design. In Typographic Computing, the library headline occupied two lines with one accessible button name. Swiss showed a red outline on keyboard focus and an underline on hover. The saved count changed in Nosedive, while the Pulse profile stayed at 4.267. The Skeuomorphism dial remained at 12°C when the readout changed to 54°F.

A keyboard-only Archive check at 390 × 844px and 1440 × 844px found an existing focus issue. Open The domestic machine with Enter, tab to Close record and press Enter. In Windows 3.1 focus returns to the visible title. In Anti-Design and Typographic Computing the focused title is below the viewport at both widths. Tab brings its Save button into view. The extra check timed out once loading Typographic Computing and passed through all six cases on rerun.

### Archive keyboard return — 22 December 2026

The earlier Archive findings for Anti-Design, Typographic Computing and Palm OS are resolved. Before the fix the fifth title regained focus below the viewport. The new browser journey opens record B in the full list and closes it with Enter. It checks the focused title, its outline and the next Tab stop (Save for B) in those three styles and Windows 3.1 at 390 × 844px and 1440 × 844px.

In Chrome, all 84 Archive layouts with a Close record button returned focus to B within the viewport at both sizes. Reviewed the screenshots and checked HyperCard’s separate stack index and reset. In the four regression styles, also checked the first, fifth and last titles in standalone pages. In Compare, closing B in Anti-Design closed the matching record in Typographic Computing and kept focus in the initiating pane.

All 88 unit tests, browser journeys A–E and the four-style inline smoke run passed. These checks cover keyboard return after closing a record. They do not assess screen reader output.

### Collection and Showroom entry URLs — 24 December 2026

The public site returned HTTP 200 for the four `showroom.html?app=` links and the Systems of Order filter. Chrome then appended style and viewport defaults to each Showroom link and changed the filter’s `%20` spaces to `+`. The canonical tags and public sitemap already used the two unfiltered pages. These observations cannot establish how Google classified the URLs.

On the local build, Chrome preserved both spellings of the filter, all four application links and both bare URLs. At 390 and 1440 px under a subdirectory, checked screenshots, horizontal fit, the 12 matching styles, all four active application tabs, keyboard entry and exit, and the canonical links with and without JavaScript. The browser journey also checks clearing the filter, invalid app fallback, fragment retention, and Back and Forward across views and live previews. Changing a mounted frame’s source previously took an extra Back step.

All 88 unit tests, journeys A–E and the 85-style smoke suite passed, including 3,095 local references and laboratory synchronisation. An immediate scripted switch from Swiss to Memphis once missed a Pulse unit change. After checking that Fahrenheit was selected before switching, replay, Back and reset passed at both widths. The local HTTP server logged broken pipes during rapid navigation. Other browser engines and Search Console revalidation remain untested.

### Compare and Components entry URLs — 24 December 2026

The public Compare and Components pages also appended default parameters on load. After the local fix, Chrome retained all 440 sitemap URLs under a subdirectory with no page exceptions. This URL sweep skipped images, fonts and stylesheets.

With assets enabled at 390 and 1440 px, reviewed screenshots of both pages with and without selections. Verified canonical links, horizontal fit, invalid values, a shared Fahrenheit scenario, keyboard swap and dialog activation, and Back and Forward after swaps, component changes and style filtering. A direct Swiss link mounted one component preview. The unfiltered view deferred off-screen previews. Journeys A–E passed, including comparison synchronisation and reset. Production deployment and Google’s classification remain unverified.

### All I Wanted Was a Rectangle — 24 December 2026

Chrome 159 loaded the dated Journal page directly from disk and under an HTTP subdirectory. At 320, 390, 768 and 1440 px, with JavaScript both on and off, checked the uncropped 1774 × 887 illustration, ten figures, working local links and horizontal fit. Keyboard checks covered enlarging and restoring the text, toggling the travel notice with visible focus, and moving and resetting the shadow. The notice animation was absent with reduced motion. The last rectangle is deliberately nine pixels to the right of centre.

Reviewed mobile and desktop screenshots of the article, homepage and Journal listings. Checked search, the Pulse travel notice link and return, the canonical and social image URLs, sitemap and first entry in both site and Journal RSS and Atom feeds. The local HTTP test server logged a broken pipe during navigation on a repeat journey run, which passed. No other browser engine, screen reader or feed reader was tested.

All 89 unit tests, journeys A–E and the 85-style browser suite passed, including 3,100 local references and laboratory synchronisation.

### IndexNow publication checks — 25 December 2026

Compared the generated site with a clean build of `6924361`. All 441 canonical pages were unchanged and the dry run selected zero URLs. The new root key file contains exactly the public token. The production sitemap and homepage matched the baseline byte for byte before deployment.

`make test` passed 96 tests, including offline checks for additions, edits, removals, ignored aliases, invalid hosts, stale responses, HTTP 202 and rate limiting. Chrome journeys A–E passed at 390 and 1440 px, including comparison synchronisation and keyboard navigation. The local server logged broken pipes during navigation. Offline checks cannot establish receipt or indexing by a search engine.

### Search verification settings — 25 December 2026

All 100 unit tests passed. A clean checkout built without `.env`. Rebuilding with environment variables reproduced the local homepage byte for byte. Rotation and removal cleared stale key files from `dist/`. The Git working tree scan found neither configured value nor the previous IndexNow key in tracked or unignored files.

Built the production image and served it with and without both variables. Checked the homepage, sitemap, a monograph, a 404 for `.env`, the exact key response and the missing-key response. Neither verification value appeared in the image configuration or build history. The key was absent from Nginx logs for both 200 and 404 requests. Running the startup script twice left the homepage unchanged.

Reviewed Chrome screenshots of the Compose development homepage at 390 and 1440 px with JavaScript disabled. Verified the Google tag, keyboard focus and horizontal fit. Chrome journeys A–E passed despite local server connection resets during navigation. The browser suite passed for all 85 styles, including 3,095 local references and laboratory synchronisation. The notification command was tested locally with a dry run and simulated HTTP responses. No production rollout, proxy log inspection or live submission was performed.

### Lighthouse and image delivery — 25 December 2026

Lighthouse 13.9.1 ran in headless Chrome 159 against `make generate` output served by local nginx with the production configuration. Each run started with an empty browser cache. The default mobile simulation applies except for the desktop preset. These are individual lab measurements. Repeating Journal and the article gave the same scores. Showroom scored 99 and 100.

| Page | Performance before → after | Largest Contentful Paint | Transfer in KiB |
| --- | --- | --- | --- |
| Home | 100 → 100 | 0.9 → 0.9 s | 5,602 → 561 |
| Home, desktop | 98 → 100 | 1.2 → 0.5 s | 5,602 → 561 |
| Journal | 75 → 98 | 11.6 → 2.4 s | 3,517 → 402 |
| All I Wanted Was a Rectangle | 85 → 100 | 4.4 → 1.7 s | 732 → 247 |
| Showroom | 95 → 99–100 | 1.2 → 1.2 s | 16,459 → 2,103 |
| Collection | 100 → 100 | 1.1 → 1.1 s | 1,673 → 767 |
| Compare | 100 → 100 | 1.1 → 1.0 s | 375 → 375 |
| Swiss Style | 100 → 100 | 1.3 → 1.3 s | 660 → 660 |

All eight checks scored 100 for accessibility, best practices and SEO before and after. Showroom requested 24 of 85 Pulse previews on entry, down from 85. Its layout shift score fell from 0.056 to zero. The Collection selector previously grew as the script added options. The section below it moved down 77px at 412px. With space reserved, the section started at the same position with scripting on and off.

Checked Home, Journal, the article, Collection and Showroom at 320, 390, 412, 768 and 1440px with JavaScript enabled and disabled. No horizontal overflow, failed responses or page exceptions. Reviewed phone and desktop screenshots, activated skip links and followed the homepage comparison. At 390 and 1440px, checked all 340 rail image sources against the contact sheets, selected Atompunk by keyboard in each application, advanced to the next style and invoked reset. The article loaded the 480px image at 390px and the original at 1440px with scripting disabled.

Verified the 30-day cache lifetime for fingerprinted WebP copies, one hour for an original PNG and revalidation for HTML and JavaScript. The local nginx syntax check passed with the existing duplicate text/html warning. Other engines, field data, production hosting and assistive technologies were outside this check. Lighthouse scores do not establish accessibility conformance.

All 103 unit tests and Chrome journeys A–E passed. The browser suite passed across 85 styles, including 3,094 source references, comparison synchronisation and embedded components. The journey server logged broken pipes during navigation. All 41 distinct image candidates resolved under `dist/`. Chrome decoded the responsive images on the five pages above when opened directly from disk at 390 and 1440px.

### Illustrated Journal article workflow — 25 December 2026

Added a temporary seventh article in an isolated copy using a 1774 × 887px original. The first `make homepage` produced 480 × 240 and 800 × 400 WebPs. `make check` passed and a second run reused both images. Verified the new entry in the catalogue, sitemap and both Journal and combined feeds. Chrome with and without JavaScript placed it first on Home and in the Journal. At 390px both listings chose the 480px file. At 1440px Home chose 800px and the Journal chose 480px. Following the links by keyboard opened the 480px or full-size article illustration as appropriate. Reviewed screenshots at both widths. The sample article stayed outside the repository.

All 105 tests passed, including missing-copy detection, unchanged originals, repeat generation and text-only articles.
