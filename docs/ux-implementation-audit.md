# UX implementation audit — baseline inventory (8 December 2026)

Baseline recorded while implementing `docs/interfaces-ux-implementation-guide.md`.
Everything below was read from this repository, not assumed from the deployed site.

```text
Catalogue source:              assets/catalog.js (window.InterfacesCatalog; dnaMeta, styles[85], apps, search[445])
Route helpers:                 window.InterfacesRoutes (appended to assets/catalog.js; getStyle, specimenPath,
                               monographPath, previewPath, comparisonPath, sanitizeReturn, withReturn)
Style identifier field:        styles[].id (85 unique ids, e.g. "memphis", "corporate-dystopian")
Application identifiers:       pulse, daily, archive, system (apps keys; "system" is the Design System,
                               kept in URLs; component pages are showroom/component-<id>.html?component=)
Specimen route resolver:       showroom/<app>-<style>.html; static pages, no generator
Preview assets:                assets/previews/<app>-<style>.png (340) + manifest.json, captured by
                               tools/capture_previews.py (headless Chrome CLI, 1280x800, sips -Z 800)
Comparison message contract:   postMessage types interfaces:ready / interfaces:height / interfaces:action
                               (allowlist: reset, range, units, alerts, savedOnly, select, close, save, field, card)
                               / interfaces:overlay / interfaces:token (--accent, --bg, --fg); site.js lab forwards
                               actions between the two frames only when sync is on; file: protocol uses "*" target
                               with exact source-window checks, HTTP uses same origin
URL parser / history handling: site.js updateURL() used history.replaceState for every change (no pushState,
                               no popstate handler) — upgraded in stage 03
Shared publication CSS:        assets/site.css (body classes: home, page-index, page-utility, page-monograph, page-article)
Specimen-specific CSS:         assets/specimen.css + assets/studies.css + assets/retro.css + assets/refinements.css
                               + per-style assets/<id>.css (atompunk, corporate-dystopian, her, isotype, memphis, nosedive)
Existing generator:            tools/build_style_docs.py (docs/styles/*.md only; HTML is hand-maintained static)
Existing test command:         python3 -m unittest discover tests (tests/test_collection.py, inline_smoke.py;
                               tests/smoke.py and test_dev_server.py need optional Playwright)
Embed mode:                    added as ?embed=1 on specimen routes (apps.js specNav suppression; lab panes and
                               preview captures use it) — previously panes showed the specimen nav
Return context:                ?return= on specimen routes, validated by InterfacesRoutes.sanitizeReturn
                               (only showroom.html / styles.html with recognised query keys)
```

## Functional baseline per application (verified against assets/apps.js and tests/smoke.py)

- Pulse: temperature units (°C/°F), reporting period (today/week), travel notice show/hide, reset; card index (HyperCard).
- The Daily: search, category filter, open/read/close story, save/unsave, saved-only, reset.
- Archive: search, category filter, sort, inspect record, save/unsave, saved-only, reset.
- Design System / components: twelve component categories with native demo controls and reset.
- Synchronisable operations in the laboratory: the allowlisted actions above; scenarios send the same action sequences to both frames.

## Known issues recorded before changes

- styles.html static fallback text said "84 styles" while the catalogue holds 85 (fixed in stage 09).
- Specimen navigation (spec-nav) was themed per style (atompunk/her/isotype/memphis/nosedive/corporate-dystopian CSS) and appeared inside comparison panes; no embed mode existed (fixed in stages 05/07/08).
- All URL updates used replaceState; Back/Forward did not restore discrete navigation choices (fixed in stage 03).
- Monographs placed the Experience sidebar and live preview after the article in document order (fixed in stage 06).

## Stage 08 preview recapture (8 December 2026)

All 340 previews regenerated with `python3 tools/capture_previews.py --force`
(Google Chrome headless, 1280x800, `?embed=1` clean mode, default fixture
state, sips downscale to 800x500). Result: 340 captured, 0 failed; every file
is 800x500 PNG, none blank (byte-variance probe), median 60 KB. Outliers over
400 KB are the detailed supplied designs and are kept for legibility:
pulse-isotype 563 KB, archive-isotype 538, system-isotype 538, daily-isotype
552, daily-atompunk 470, system-atompunk 485, pulse-atompunk 509,
archive-corporate-dystopian 420, system-corporate-dystopian 428,
daily-corporate-dystopian 434, archive-atompunk 477, pulse-memphis 438,
pulse-corporate-dystopian 446.
