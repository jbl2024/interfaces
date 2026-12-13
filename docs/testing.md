# Testing and acceptance

## Static publishing checks

Run `make check` for a read-only comparison of sources and committed outputs. Run `make test` for validation plus the unit and navigation suites. These commands use uv and the committed lockfile. The publication tests check the Swiss section order, embedded frame, palette, meter values, source-only generation and invalid inputs. Use `make generate` to refresh stale snapshots. `make dist` builds a separate static copy without changing tracked files.

## Automated smoke test

For the optional development reload server, run `python3 -m unittest discover -s tests -p test_dev_server.py`. These standard-library tests check HTML-only script injection, unchanged source files, revision changes after edits/additions/deletions, uncached responses, static assets, HEAD and missing paths without opening a network port. Browser refresh itself still requires a browser check: start `make serve`, open the site, edit a CSS or HTML file and confirm the page reloads. `make run` should serve the production image without the development script.

`tests/smoke.py` is an optional development test using Python and Playwright with Chromium installed. It is not required to run the website. Run from the project root with `python tests/smoke.py`. It checks file and HTTP operation, application tasks across all 83 styles, representative component interactions, catalogue and search, and comparison messaging. It does not certify WCAG compliance or replace visual review.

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
- Seven repository tests, JS syntax and whitespace checks passed. Evidence: `memphis-objects-verification-2026-12-08.json`. Cross-browser and screen-reader testing remain unverified.

### Isotype supplied statistical plate (8 December 2026)

- Adapted the supplied printed plate and original silhouettes across Pulse, Daily, Archive, Design System and standalone components. Pulse retains both canonical twelve-reading arrays; pictorial groups and exact values were checked against raw fixtures. Archive and story tallies reflect filtered results. Progress shows a live ten-position pictorial scale alongside the native control and exact value.
- Local Chrome checks passed in direct-file mode and HTTP under `/nested/`: Pulse units, range, notice and reset; Archive search, empty result, category, sort, save, inspect/close and reset; all twelve component interactions and reset; keyboard Enter/Space/ArrowRight/Escape and focus return; bidirectional Pulse comparison with Swiss and Archive comparison with Corporate Memphis.
- All four apps have one H1 and no horizontal overflow at 390/768/1440px. All twelve standalone component routes fit at 390px. Narrow/wide screenshots reviewed and four previews refreshed. axe reports zero violations for all four initial desktop application states in both hosting modes; no compliance claim is made. Seven repository tests, JS syntax and whitespace checks passed.
- Evidence: `isotype-objects-verification-2026-12-08.json`. Cross-browser and screen-reader testing remain unverified.

### Corporate Dystopian supplied workstation (8 December 2026)

- Adapted the supplied ivory housing, navy recessed display, original department seal and tactile operator deck across Pulse, Daily, Archive, Design System and standalone components. The twelve-reading chart and exact matrix retain both canonical energy samples; the supplied seven-day series was not substituted.
- Local Chrome checks passed in direct-file mode and HTTP under `/nested/`: Pulse units, range, notice and reset; Archive search, empty result, category, sort, save, inspect/close and reset; all twelve component interactions and reset; keyboard Enter/Space/ArrowRight/Escape and focus return. Pulse comparisons with Swiss and Archive comparisons with Corporate Memphis passed in both directions. The showroom iframe height remained stable during the measured idle interval.
- All four apps have one H1 and no horizontal overflow at 390/768/1440px. All twelve standalone component routes fit at 390px. Narrow/wide screenshots reviewed and four previews refreshed. axe reports zero violations for all four initial desktop application states in both hosting modes; no compliance claim is made. Seven repository tests, JS syntax, local reference and whitespace checks passed.
- Evidence: `corporate-dystopian-objects-verification-2026-12-08.json`. Cross-browser and screen-reader testing remain unverified.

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
