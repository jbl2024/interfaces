# Testing and acceptance

## Automated smoke test

For the optional development reload server, run `python3 -m unittest discover -s tests -p test_dev_server.py`. These standard-library tests check HTML-only script injection, unchanged source files, revision changes after edits/additions/deletions, uncached responses, static assets, HEAD and missing paths without opening a network port. Browser refresh itself still requires a browser check: start `make serve`, open the site, edit a CSS or HTML file and confirm the page reloads. `make run` should serve the production image without the development script.

`tests/smoke.py` is an optional development test using Python and Playwright with Chromium installed. It is not required to run the website. Run from the project root with `python tests/smoke.py`. It checks file and HTTP operation, application tasks across all 83 styles, representative component interactions, catalogue and search, and comparison messaging. It does not certify WCAG compliance or replace visual review.

## Manual acceptance

Open `index.html` directly from the extracted archive and with a static HTTP server. Check all navigation, all 83 monographs and all 249 application links. Confirm that the editorial content remains available with JS disabled.

For each application and style, complete core tasks documented in `architecture.md`. Use keyboard tab order, Enter/Space and Escape for dialogs. Inspect at roughly 390px, 768px and 1440px. Ensure no horizontal page overflow or clipped essential controls. Check the visible state, reset, empty search and selection behaviour.

Lab: select both styles and a reference application; reset; change a value in one frame and check the other. Disable sync and confirm independent changes. Re-enable sync and reset before comparing. Test overlay, accent edit, restore and CSS export. Verify that link parameters restore selected app and styles. Test clipboard fallback in file mode.

Component library: select all twelve categories; check label association, form validation, dialog dismissal, progress updates, filter results, sort, notifications and focus. Inspect all 83 styles. Verify contrast of canonical states and reduced-motion behaviour.

## Visual review

Inspect typography, hierarchy, alignment, density, material cues and coherence. Compare app variants side by side and identify meaningful differences beyond tokens. Confirm that the editorial shell remains understated. Review accessibility manually and with a dedicated audit before public release. The smoke tests are representative, not exhaustive.

## Delivery verification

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
