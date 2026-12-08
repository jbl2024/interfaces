# Testing and acceptance

## Automated smoke test

For the optional development reload server, run `python3 -m unittest discover -s tests -p test_dev_server.py`. These standard-library tests check HTML-only script injection, unchanged source files, revision changes after edits/additions/deletions, uncached responses, static assets, HEAD and missing paths without opening a network port. Browser refresh itself still requires a browser check: start `make serve`, open the site, edit a CSS or HTML file and confirm the page reloads. `make run` should serve the production image without the development script.

`tests/smoke.py` is an optional development test using Python and Playwright with Chromium installed. It is not required to run the website. Run from the project root with `python tests/smoke.py`. It checks file and HTTP operation, application tasks across all six styles, representative component interactions, catalogue and search, and comparison messaging. It does not certify WCAG compliance or replace visual review.

## Manual acceptance

Open `index.html` directly from the extracted archive and with a static HTTP server. Check all navigation, all six monographs and all 18 application links. Confirm that the editorial content remains available with JS disabled.

For each application and style, complete core tasks documented in `architecture.md`. Use keyboard tab order, Enter/Space and Escape for dialogs. Inspect at roughly 390px, 768px and 1440px. Ensure no horizontal page overflow or clipped essential controls. Check the visible state, reset, empty search and selection behaviour.

Lab: select both styles and a reference application; reset; change a value in one frame and check the other. Disable sync and confirm independent changes. Re-enable sync and reset before comparing. Test overlay, accent edit, restore and CSS export. Verify that link parameters restore selected app and styles. Test clipboard fallback in file mode.

Component library: select all twelve categories; check label association, form validation, dialog dismissal, progress updates, filter results, sort, notifications and focus. Inspect all six styles. Verify contrast of canonical states and reduced-motion behaviour.

## Visual review

Inspect typography, hierarchy, alignment, density, material cues and coherence. Compare app variants side by side and identify meaningful differences beyond tokens. Confirm that the editorial shell remains understated. Review accessibility manually and with a dedicated audit before public release. The smoke tests are representative, not exhaustive.

## Delivery verification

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
