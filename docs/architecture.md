# Architecture

## Static source layout

```text
index.html, styles.html, showroom.html, laboratory.html, specimens.html
journal.html, timeline.html, search.html, collections.html, about.html, 404.html
content/catalog.json    # catalogue order, apps, DNA context and other search entries
content/styles/<id>/    # metadata.json and article.md per style
content/journal/<slug>/ # article.md with Obsidian-style properties per essay
templates/              # shared Swiss monograph, journal and specimen plate templates
dist/                   # the published site, built by tools/build_site.py and served by Docker/nginx;
                        # generated styles/ and journal/ pages live only here, never at the root
showroom/               # standalone application and component HTML entry points
assets/site.css         # editorial design system
assets/specimen.css     # generated from src/ — isolated style rules and tokens
assets/catalog.js       # generated catalogue, dnaMeta and local search index
assets/routes.js        # shared route builders and validated return-context helpers (window.InterfacesRoutes)
assets/site.js          # discovery, showroom and laboratory orchestration
assets/search-index.js  # catalogue matching, ranking, grouping and pagination
assets/search.js        # search page rendering and URL state
assets/apps.js          # generated from src/ — deterministic fixtures, domain actions, visual renderers
src/                    # editable specimen sources: src/shared/ (js slices, css fragments) and
                        # src/styles/<id>/ (style.css, optional renderer.js, bundle fragments);
                        # tools/build_specimens.py assembles the committed assets/ snapshots above
                        # (byte-parity gate; see docs/specimen-refactor.md)
assets/*.svg            # original graphic plates
assets/previews/        # static captured application previews (see tools/)
tools/                  # development-only tooling (dev server, capture, sitemap)
docs/                   # product, design, editorial and implementation guidance
robots.txt, sitemap.xml # host-level metadata generated from the route inventory
```

The publishing tool uses Python and Python-Markdown with a uv lockfile. The static output has no runtime package, application server or JSON fetch dependency. `catalog.js` is a plain script rather than JSON fetched at runtime so local file URLs work. Keep index metadata aligned with the HTML content. All links use relative paths. Standalone apps declare `data-app` and `data-style` on body.

## Navigation model

The complete publication header lives in `templates/navigation.html.tmpl`. Root HTML shells and both editorial templates include `<!-- publication-header -->` before the content shell. After rendering the Journal and monographs, `tools/build_site.py` expands this marker in `dist/`, fills the catalogue counts, sets relative paths and marks the active link. Monographs select Collection and essays select Journal. Pages outside the six destinations leave all links unmarked. Both publication stylesheets import `assets/navigation.css`. Standalone specimens keep their own navigation.

Global navigation includes **Home** (`index.html`), **Collection** (`styles.html`), **Showroom** (`showroom.html`), **Compare** (`laboratory.html`, titled “The laboratory”), **Journal** (`journal.html`) and **Search** (`search.html`). The masthead wordmark is the home link. Legacy destinations — Collections (the eight rooms), Timeline and the component Specimens book — remain as routes, linked from the Collection page and the footer of every page. `aria-current="page"` marks the active door. Visitors' context is Style × Object × Mode: changing one coordinate preserves the others, and meaningful navigation state lives in the URL (`?app=&style=&viewport=&collection=&q=&view=`, `?app=&left=&right=&width=&scenario=&display=`, `?q=&family=&density=&collection=&sort=`). Discrete changes (app, style, filters, view, sort, pane, scenario) are pushed with `history.pushState`; search text and invalid-value normalisation use `replaceState`; `popstate` re-applies the URL without writing new entries. Browse pages (`showroom.html`, `styles.html`) decorate their outbound links with a validated `?return=` context (see `routes.js` `sanitizeReturn`), so a specimen's Exit link or a monograph's back link returns to the same filtered list; specimen navigation preserves it. Invalid values fall back to defaults without throwing; valid-but-empty filters show an empty state with a clear action.

Page layout modes (body classes): `browse` (index, catalogue, showroom, collections, timeline, search, specimens, journal index; max 1600px), `reading` (monographs, journal articles, About; 70ch prose measure), `workspace` (laboratory; compact masthead and two-row toolbar). All publication modes share the homepage’s 1600px maximum shell width and horizontal padding.

## Expanded collection composition

`assets/study-profiles.js` maps the 77 additions to named composition systems. `assets/apps.js` composes their domain fragments as manuals, object fields, inspectors, registers, equipment compartments, reading sequences and other structures. `assets/studies.css` defines their layouts and individual typography, controls and materials. The original six renderers remain in place. New standalone entries load the profiles and study CSS directly as ordinary static scripts and stylesheets; there is no generation or runtime fetch requirement.

`collections.html` provides static thematic indexes; each of the eight rooms opens with a guiding question, anchor specimens and a preconfigured comparison prompt. Catalogue metadata includes `collection`, seven `dna` values and a `composition` identifier. Family, collection and DNA filters update catalogue entries and the comparison table together, preserve URL parameters and expose a clear-filters action. The 85 static monographs and guides include the same DNA values. The native meter elements describe subjective assessments, not measured data; see `classification.md`.

DNA assessments carry a `dnaMeta` block in `catalog.js` (version, status, anchors, bands). Current state is version 1, status `provisional`: values are single-assessor editorial judgements pending independent re-scoring, and identical vectors across styles are marked as inherited defaults. Unknown is never mapped to low; values are never summed into a ranking. Search entries may carry `aliases` (e.g. “Minitel” → Giscardpunk, “Dieter Rams” → Braun, “Win 3.1” → Windows 3.1), matched in addition to title, kind and description; results are grouped by kind.

## Showroom, previews and fallbacks

Previews follow the canonical capture contract: `tools/capture_previews.py` renders each specimen with `?embed=1` (no publication shell) at 1280 × 2000 CSS px with the default fixture state, then downscales to 800 × 1250; the same PNG is reused as the showroom thumbnail, monograph plate and no-JS fallback image. The 2000 px height is tall enough to show every Pulse composition in full (tallest measured 1937 px); Daily and Design System pages taller than 2000 px remain viewport samples, with the live specimen always one link away.

`showroom.html` leads with a contact sheet: four static sections (Pulse, The Daily, Archive, Design System), each an 85-card grid of captured preview images (`assets/previews/<app>-<style>.png`, `loading="lazy"`, fixed dimensions). The thumbnail itself is the specimen link; each card keeps a distinct Compare link (prefilled `laboratory.html?app=…&left=…`). App tabs, a text filter, a Collection filter and a Gallery/Contact-sheet density toggle are progressive enhancement in `site.js` sharing one results pipeline (same filtered set and order in both densities, live count `n of 85 styles`, empty state with Clear filters); without JavaScript all four sections render stacked in the default contact density. `app`, `style`, `viewport`, `q`, `collection` and `view` live in the URL. Below the sheet, the live stage keeps the app/style/viewport selects, reset, full-screen and compare links, and stores `app`, `style` and `viewport` in the URL. A thumbnail style rail (previous/next buttons, ArrowLeft/ArrowRight when not typing) switches styles while **replaying the recorded semantic action log** onto the new frame after its `interfaces:ready`, so state (units, period, notice, selections) survives a style switch; Reset clears the log. An Inspect panel shows the current style's classification, palette, fonts, composition and provisional Visual DNA bands. The 85 × 4 availability matrix is retained as a collapsed “Dense matrix” alternate view whose links carry descriptive accessible names (“Open Pulse — Bauhaus”).

The catalogue (`styles.html`) uses the same captured previews as card thumbnails, adds browse presets (Dense & monochrome, Physical instruments, Expressive & loose, Colour-rich), a sort control (curated, name, recently added, similarity by Euclidean distance over the seven DNA values to the `?style=` reference), a `?sort=` URL parameter, and a “DNA as CSV” export (values plus status/version). Monographs are visual-first: after the intro heading come a compact metadata list (classification, period, family, collections, revision), a four-plate specimen gallery (Pulse / The Daily / Archive / Design System previews, each image+label one link) with Compare / Components / Implementation-guide actions, and the live Pulse preview — all before the long article, in document order. The article uses a 200px contents rail (section anchors, palette, reference links) beside a 70ch column; the rail collapses on narrow screens. The specimen book (`specimens.html`) mounts component iframes lazily via IntersectionObserver (immediately when filtered to a single style). The laboratory gains a Both/Left/Right frame toggle shown on narrow screens.

Every `showroom/*.html` page has a static `<noscript>` fallback: a preview image (or the style plate for component pages), a description of the application's fictional fixtures and tasks, and links to the monograph, showroom and component book. Previews are committed static assets regenerated only by the development tool `tools/capture_previews.py` (stdlib Python driving a headless Chrome/Chromium CLI; `python3 tools/capture_previews.py --force`). The site never calls it at runtime.

## Laboratory scenarios

The laboratory is the `workspace` layout mode: compact masthead, one heading row with the share action, a primary row with the application and both style selects, a secondary row with viewport, scenario, synchronise, swap and reset, and a Display (Both/Left/Right) control beside the panes. Advanced inspection (grid overlay, left-accent experiment, Restore token, Export CSS token) lives in a native `<details>`; an active experiment is flagged in text when collapsed. Both panes load specimens with `?embed=1` and keep their state when hidden (single-pane display only hides the other pane). Beside app, left/right style, viewport, sync, swap, reset and share, the laboratory offers named scenario presets (e.g. Pulse “Travel disruption shown”, The Daily “Read the lead story”, Archive “Find a record”). A scenario sends the same sequence of allowlisted semantic actions to both frames, so the comparison holds data and task constant; a status line reports readiness (“Waiting for specimens…”, “Both ready …”) and sync state. Grid overlay and the accent experiment live in a collapsed Inspect panel and affect only the lab copies. `tools/make_sitemap.py` regenerates `sitemap.xml` (base `https://interfaces.apps.jbl2024.com/`); `404.html` is the static error page and `robots.txt` references the sitemap.

## Application contracts

| Application | Fixtures | Core actions |
|---|---|---|
| Pulse | Fictional weather, twelve energy samples, three system statuses | Temperature units, reporting period, show/hide travel notice, reset |
| Archive | Six fictional bibliographic records | Search, category, sort, inspect record, save/unsave, saved-only, reset |
| The Daily | Four fictional stories with authors and body text | Search, category, open/read/close, save/unsave, saved-only, reset |

State is session-local in each frame. `initial()` defines canonical state. `act()` changes state. `pulse()`, `archive()`, `daily()` define the independent presentation branches; `system()` stacks all twelve `componentHTML` categories on one page per style. Shared markup helpers implement small native controls, list items and fixtures; each style can introduce its own structure as required. Reset is deterministic. A style must not alter fixtures to improve its appearance.

## Components

`showroom/component-<style>.html?component=<category>` selects one of twelve examples; `showroom/system-<style>.html` renders all twelve on one page. Native controls demonstrate state and functionality with a minimal client-side event layer. Source is `componentHTML` and component event handling in `apps.js`, with style rules in `specimen.css`.

## Messaging contract

Parent and iframe use a small same-origin `postMessage` protocol, allowing null origin for direct file opening only after checking the exact source window. Use the actual origin when served over HTTP(S), never send personal data. Messages: `interfaces:ready`, `interfaces:height` (integer document height, sent after every render and on resize), `interfaces:action` (allowlisted action and value), `interfaces:overlay` (boolean enabled), `interfaces:token` (allowlisted token and hex colour or null). Remote actions must not echo. The laboratory forwards actions only between its two frames and only when sync is enabled. Reset both for equal state. Do not introduce untrusted external frames; this is a local demo protocol, not an authentication boundary.

Every standalone specimen page renders a neutral `spec-nav` shell (fixed paper/ink palette, inserted before `#app` so no style's tokens reach it): home link, previous/next style within the same application (wrap-around is documented behaviour), a native `<select>` of all 85 styles that changes style while keeping the application, a position label (n/85), application links with `aria-current="page"`, and Style notes / Compare / Exit links. Exit honours the validated `?return=` context or falls back to the showroom filtered to the current application. `?embed=1` suppresses the shell so comparison panes and preview captures show only the application; the laboratory and `tools/capture_previews.py` load specimens with it. The static `<noscript>` fallback carries the same previous/next, application, monograph, compare and exit links. The showroom live stage (`#show-frame`) and every monograph's embedded Pulse frame have `scrolling="no"` and size themselves to the specimen's reported `interfaces:height` (a generic `.preview iframe` listener in `site.js`; `site.js` tolerates a missing catalogue), so these views never scroll internally; the page scrolls instead.

## Fonts

Specimen pages load `assets/fonts/fonts.css` (self-hosted latin-subset WOFF2, generated by `tools/fetch_fonts.py`, provenance in `assets/fonts/README.md`) and preload only their own body/display files. Each style declares `--font` (reading), optional `--font-display` (headings/brand) and optional `--font-mono` (metrics/section titles) in its CSS block; the mapping from the review's §7 suggestions lives in `catalog.js` (`fonts` per style) and is documented in `docs/fonts.md`. Publication pages keep system fonts. No font is fetched from the network at runtime.

## Tokens and extensions

Canonical tokens live in CSS style classes (`--bg`, `--fg`, `--surface`, `--edge`, `--accent`, `--on-accent`, `--focus`, `--font`). Catalogue palettes are editorial samples, not necessarily every implementation token. The lab supports accent experimentation only; some nested readout styles have deliberate local overrides. Use CSS variables within a style, not as the only source of design differentiation.

## Deployment

Both Compose configurations use the Dockerfile’s uv builder. `make serve` mounts the source read-only and writes the local `dist/` directory. The development server watches content, templates and public assets, rebuilds on edits and publishes a reload token after a successful build. HTML responses receive a development-only polling script. Restart after changing Python tooling or the lockfile.

The production build generates a fresh `dist/` without reading checked-in monographs or the generated catalogue. The Nginx stage copies its document root from this directory. `make run` starts this image locally. The production image enables gzip for HTML, CSS, JS, JSON, XML and SVG responses via `nginx/gzip.conf`, serves `sitemap.xml` and `robots.txt` from the site root, and sends hardening headers via `nginx/headers.conf`: a CSP (`default-src 'self'`, script hashes for the inline blocks in `showroom/pulse-atompunk.html`, `frame-ancestors 'self'` for the laboratory's same-origin iframes), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff` and HSTS. The development server serves files uncompressed and without these headers.

For other static hosting, copy the contents of `dist/` after `make dist`. Preserve paths. HTTP hosting makes clipboard and history behaviour more predictable; direct file mode is supported with graceful fallbacks. No server-side configuration beyond serving static files is needed. Deployment-dependent absolute canonical URLs, RSS and sitemap can be added when a public domain is selected.

## Giscardpunk service screen

The four `*-retro.html` entries load `assets/retro.css` after the shared specimen stylesheet. It includes the locally embedded VT323 font so direct file opening does not depend on font CORS or a network service. Font provenance and the original licence are in `assets/fonts/vt323/`. The same bytes are embedded in the original `retro.svg` plate.

`telematicFrame()` and `telematicContents()` in `apps.js` organise the original three domain contracts as numbered services. Contents links navigate to actual sections; Guide is a native disclosure. Queries, saving, reading, reset and comparison messaging retain the same action contracts. No presentation-only service state or new data source is introduced.

## Collection finishing layer (8 December 2026)

Standalone specimens, except the supplied atompunk implementation and its dedicated companions, carry `body.quality` and link `assets/refinements.css` after their base style files. The stylesheet contains named per-language blocks, followed by frame-width constraints and recorded review fixes. It does not load in the publication. Existing fixture renderers and composition profiles remain the domain/presentation boundary; the finishing layer changes task surfaces, typographic hierarchy, reference geometry and native control treatment without adding a runtime loader or build step.

The Design System now has a native twelve-section contents index, numbered component headings and a reset. Print-oriented references can use continuous chapters or annotated rows; equipment and desktop references use their own work surfaces. The single-component pages inherit the same control and surface rules. Shared energy SVGs expose an interval scale and units; weekly figures are explicitly illustrative samples. Original library, journal, computer and sign drawings come from the existing `folioIllustration()` function, rather than abstract placeholder artwork.

The table component sorts numerical years in both directions and reports the current order. HyperCard's existing `card` action is now included in the child-frame message allowlist, so card-index navigation is forwarded in the laboratory. The supplied atompunk Pulse remains standalone. Visual DNA values have not been re-scored as part of this finishing pass; existing provisional assessments retain their documented limits.

Per-style decisions and executed checks: `quality-review-2026-12-08.md` and `quality-checks-2026-12-08.json`.

## Nosedive-inspired Pastel (8 December 2026)

The 84th study uses `assets/nosedive.css` and a dedicated `nosedive` composition profile. Its Pulse, edition, catalogue and native component reference have independent task layouts. The selectors, contact sheets, matrix, static catalogue/DNA table, search aliases, thematic collection and timeline include the new study. Its typography follows the supplied system font stack; no dependencies or functional fixture domains were added.

Direct-file messaging now tests `location.protocol === 'file:'`, because Chromium can expose `location.origin` as `file://` while serialising message origins as `null`. File frames use the wildcard target only in file mode and incoming shared-app messages still require the exact parent/source window. HTTP keeps the same-origin target and validation. Atompunk's standalone Pulse integration now forwards local button actions and does not echo remote actions, preserving bidirectional comparisons with the new study.

Nosedive screen-study revision: Pulse follows the user-supplied framed profile screen, with a fixed explicitly fictional 4.267 decorative score. Shared readings and all semantic actions remain unchanged; an exact-values disclosure derives from the shared energy arrays. Daily, Archive and the component reference share the continuous screen material and understated controls while keeping their own task layouts.

## Her supplied-screen study (8 December 2026)

`assets/her.css` and the `her` composition profile adapt the user-supplied `her-pulse.html`. `herFrame()` preserves its physical surround across all five entry points; Pulse preserves the split red presence and cream detail workspace. Daily, Archive and the twelve-component reference use distinct reading layouts. Her uses the shared semantic actions and energy arrays; only its own SVG chart/table presentation is dedicated. No voice runtime, listening state or new data source is introduced.

## Memphis supplied-object revision (8 December 2026)

The five Memphis entry points load `assets/memphis.css` last. `memphisPulse()` adapts the supplied domestic-object composition inside the shared renderer and uses canonical state/actions, energy arrays and frame messaging. The native readings disclosure exposes all twelve illustrative intervals; reset closes it through rerender. `memphisArchive()` composes the shared filtered/sorted records as staggered trays beside a query spine and reading stand. `memphisSystem()` and `memphisComponent()` assemble the same twelve native component contracts with task-specific object geometry; standalone categories reuse those objects. The Daily keeps its reading layout. No network resources or runtime dependencies are introduced.

## Isotype supplied-plate revision (8 December 2026)

The five Isotype entry points load `assets/isotype.css` last. Dedicated renderers in `apps.js` translate the supplied plate into the existing four applications and standalone components. `isotypePicto()` emits original inline SVG silhouettes and unique clip IDs; no runtime fetch is needed. Pulse keeps canonical raw readings as integer thousandths, groups them in threes and displays exact values beside equal-sized pictograms. Archive and Daily tally only visible results; native controls and all action messages remain shared. The completion demo updates its pictorial scale from the native range input. The publication shell is unchanged.

## Corporate Dystopian supplied workstation (8 December 2026)

The five Corporate Dystopian entry points load `assets/corporate-dystopian.css` last. `corporateFrame()` wraps dedicated application contents in the supplied housing/display/deck structure. Pulse, Archive, Daily and the control manual keep shared domain state, native demo handlers and frame messaging. `corporateValues()` preserves canonical readings as integer thousandths of kWh; the chart and visible matrix derive from the same values. Action and section-link keys have real destinations; no session, permission or telemetry state is introduced. The outer `.wrap` has no viewport-linked minimum height, avoiding iframe-height feedback.

## Braun Pulse supplied instrument (8 December 2026)

`braunPulse()` adapts the supplied enamel instrument inside the shared renderer. All five Braun entries load `assets/braun.css`; all instrument selectors are scoped away from the neutral navigation. Shared actions, fixtures, reset, direct-file operation and frame messaging remain in `apps.js`. The weekly view keeps twelve illustrative intervals rather than substituting the supplied seven-day dataset.

Braun companions use `braunArchive()`, `braunDaily()` and `braunSystem()` with the same chassis. Shared filtering, saving, reading and native component handlers remain unchanged. The standalone component route reuses the same numbered module renderer.

## Olivetti supplied instrument (8 December 2026)

All five Olivetti entries load `assets/olivetti.css` last. Dedicated Pulse, Archive, Daily and component renderers adapt the amber operator panel and paper output while retaining shared fixtures, semantic actions and native demo handlers. `olivettiChart()` uses the same canonical twelve-reading arrays as its exact table, with a green stem-and-dot plot and red peak. The stylesheet is isolated from the neutral specimen navigation. Original textures and service symbols come from the supplied HTML; no network assets or new runtime are introduced.

## Art Deco supplied instrument (8 December 2026)

All five Art Deco entries load `assets/art-deco.css` last. Dedicated renderers carry the supplied stepped surround, ivory face and ruled bays across all application contracts and standalone components. `decoChart()` and the exact table use the canonical twelve-reading arrays; weekly data remains an illustrative sample. Native shared action/demo handlers and same-origin frame messaging are unchanged. Inline SVG symbols and CSS texture come from the supplied HTML. The neutral specimen navigation sits outside the instrument.

## Aqua Pulse supplied window (8 December 2026)

Only Pulse loads `assets/aqua.css`; the dedicated renderer adapts the supplied original SVG/CSS wallpaper and window. Native radio/checkbox changes call the shared semantic actions. Window hide/restore/zoom state is local and resettable, with explicit focus return; it does not extend the comparison domain contract. The exact table and chart use canonical twelve-reading data. The desktop avoids viewport-linked minimum height, and its wallpaper is scoped away from the neutral specimen navigation. Companion layouts are unchanged.

## Swiss supplied Pulse sheet (8 December 2026)

Only Pulse loads `assets/swiss.css`; `swissPulse()` adapts the supplied twelve-column sheet with native CSS subgrids. `swissChart()` and its exact table use canonical twelve-reading data; the week view is labelled illustrative. Shared state, reset and comparison action messaging remain unchanged. The stylesheet is scoped away from the neutral specimen navigation; companions retain their existing implementations.

## Giscardpunk supplied Pulse instrument (8 December 2026)

All five Giscardpunk entries load `assets/giscardpunk.css`, after `retro.css`. The canonical style ID and routes stay `retro`. `giscardPulse()` adapts the supplied amber register, separate seven-segment weather display and working unit knob. SVG digits and exact chart readings derive from shared state; the knob sends the existing units action. Reset and comparison messaging remain shared. Weekly data stays a twelve-interval illustrative sample. Native CSS/SVG texture and symbols are self-contained; neutral navigation retains its existing implementation.

Giscardpunk companions use `giscardArchive()`, `giscardDaily()` and `giscardSystem()` with the same physical housing. Shared filters, record/story selection and saving remain native; component modules reuse the existing demo handlers. The standalone component route uses the same numbered module renderer.

## Bauhaus supplied composition (9 December 2026)

All five entries load `assets/bauhaus.css` last. Dedicated Pulse, Archive, Daily and component renderers adapt the supplied geometric sheet while retaining shared fixtures, semantic actions, native demo handlers and comparison messaging. Pulse’s chart, exact table and peak use the canonical twelve-reading arrays; weekly data remains explicitly illustrative. System font fallbacks and original inline SVG/CSS require no network resources. Specimen navigation remains outside the sheet.

## Editorial supplied edition (9 December 2026)

All five editorial entries load `assets/editorial.css` last. Dedicated renderers adapt the supplied masthead, lead/deck hierarchy, ruled data desk and digest to all application contracts. `editorialChart()` and its exact table use canonical twelve-reading data; weekly data remains explicitly illustrative. Native filters, selection, saving, reset, component handlers and comparison messaging remain shared. System typography and original inline SVG/CSS require no external resources. The publication shell and neutral specimen navigation remain isolated.

## LCARS supplied operations console (9 December 2026)

All five LCARS entries load `assets/lcars.css` last. Dedicated renderers adapt the supplied coloured rail, elbows and readout zones to all application contracts. `lcarsChart()` and its exact register use the canonical twelve-reading arrays; weekly data remains explicitly illustrative. Rail anchors update selection on clicks and hash navigation, while reset selects overview. Domain state, native demo handlers and comparison messaging remain shared. Original inline SVG/CSS and existing self-hosted fonts require no external requests. The neutral specimen navigation stays outside the console.

## Punk Zine supplied third-generation copy (9 December 2026)

All five entries load `assets/punk-zine.css` last. Dedicated renderers preserve the supplied stock, wear, halftone rail fragment, rough SVG filter, cutout masthead and torn paper composition. PNG bytes are extracted unchanged from `punk-zine-pulse-v3.html`; `assets/punk-zine/provenance.json` records source and hashes. Pulse draws its chart after layout and on resize, using the canonical twelve-reading arrays and the same exact table; weekly data remains explicitly illustrative. Pulse controls keep focus through shared state renders. Archive, Daily and component renderers retain native actions, fixtures and comparison messaging. Publication and neutral specimen navigation remain outside the textured sheet.

## Solarpunk supplied almanac (9 December 2026)

All five Solarpunk entries load `assets/solarpunk.css` last. Dedicated renderers preserve the supplied paper frame, leafy masthead, arched district illustration and hatched consumption chart. The district SVG is extracted unchanged; provenance records its source and hash. Pulse redraws after layout and on resize, using canonical twelve-reading data and an exact table. Week mode remains illustrative. Archive, Daily and component renderers retain native actions, fixtures and comparison messaging. The neutral navigation remains outside the textured sheet. System font stacks require no font downloads.

## Frutiger Aero supplied home centre (9 December 2026)

All five entries load `assets/frutiger-aero.css` last. Dedicated renderers preserve the supplied glass rim, landscape, humidity orb, gel switches and service illustrations. The landscape SVG bakes the supplied seeded grass generator into a reusable local image; provenance records source and hash. Pulse redraws its chart after layout and on resize, keeping canonical twelve-reading arrays and exact values. Week mode stays explicitly illustrative. Focus survives unit/period renders. Native Archive/Daily/component actions and comparison messages remain shared. System typography needs no font downloads. The neutral specimen navigation remains outside the glossy shell.

## Constructivism supplied domestic bulletin (9 December 2026)

All five entries load `assets/constructivism.css` last. Dedicated renderers preserve the supplied masthead, angled red framing, paper grain, rail montage and dark energy register. The extracted SVG has recorded source and hash. Pulse redraws after layout and on resize, keeping canonical twelve-reading data and exact values. Week mode stays explicitly illustrative. Unit/period controls preserve focus through shared state renders. Archive, Daily and component actions and comparison messages remain shared. System typography needs no font downloads. The neutral navigation remains outside the textured sheet.


Pulse preview sizing: canonical captures now use a 1280×800 base viewport and full document height, scaled to 800px wide. Homepage images retain their intrinsic proportions within each frame. Complete specimen content stays visible without a long unused background. Other application previews retain their 1280×2000 viewport sample. Pulse capture uses the optional development Playwright installation already used for browser checks.

## Clinical Futurism supplied light table (9 December 2026)

All five entries load `assets/clinical-futurism.css` last. Dedicated renderers preserve the supplied pale desk, cloud backdrop, dark cyan instruments, circular humidity scale and coral advisory. Provenance records the source and hash; 100 static dial graduation marks are baked from the supplied generator. Pulse redraws after layout and on resize, keeping canonical twelve-reading arrays across chart, strip and exact table. Week mode remains illustrative. Unit/period controls retain focus through shared state renders. Archive, Daily and component actions and comparison messages remain shared. System typography needs no font downloads. The neutral navigation remains outside the scene.

## Journal sources, publication dates and stable routes (12 December 2026)

Each essay is a Markdown source at `content/journal/<slug>/article.md` with Obsidian-style properties in a leading `---` block: `title`, `description`, optional `lede` (defaults to `description`), `category`, `published` (bare ISO date), optional `legacy` alias file name, optional `aliases` search keywords, and optional `hero`/`heroAlt`/`heroCaption` for a hero image stored in `assets/journal/<published>-<slug>/`. The body is Markdown prose; figures, comparison/collection blocks and the editorial note remain raw HTML blocks. `tools/build_journal.py`, called by `tools/build_site.py` during `make generate`/`make check`, renders `templates/journal.html.tmpl` into `dist/journal/<published>-<slug>.html`, optional legacy refresh aliases, the monthly illustrated index in `journal.html`, the two newest promoted cards in `index.html`, and the Journal entries of `assets/catalog.js`. Canonical pages and asset directories share `YYYY-MM-DD-slug`. Legacy aliases retain content/navigation when refresh is disabled and are marked noindex; `tools/make_sitemap.py` excludes them. Dates come from first committed dates for the original essays (8/9 December); the Dark Mode essay is dated 12 December. Editing an essay does not automatically change its publication date or URL.

The Journal generator fills the `<!-- journal-months -->` marker in the index shell. It uses calendar dates and sorts newest first with alphabetical slug order for ties. After 12 essays it generates static continuation pages such as `journal-page-2.html`. If a month spans pages, its heading and full monthly count repeat. Article URLs remain independent of pagination.

## Catalogue search

The build adds `type`, `styleId` and, for specimens, `applicationId` to search records. The public application ID `system` maps to the `design-system` filter. Journal entries include category, publication date, optional illustration and searchable essay text extracted before inserting the page shell. Canonical URLs identify documents. Previews and contextual monograph links use InterfacesRoutes.

Search requires every query token and scores each token once, giving titles priority over aliases, metadata, descriptions and essay text. Counts precede filtering. All ranks each style by its strongest match, keeps Journal articles in a separate section and paginates the combined list in batches of 20. The other filters paginate individual records. Legacy component and reference links appear separately under Related references.

Search URLs use `q`, `type` (style, application, design-system, article), `sort` (az, za or newest, oldest for articles) and `page`. Default values are omitted. Typing replaces the URL, explicit actions push a new entry, and history traversal restores controls without writing to history.
