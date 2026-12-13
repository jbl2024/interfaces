# Coding agent brief — finish the Interfaces specimen refactor

Implement the remaining work from the review of `ee6ab7a`. Start from the current checkout. Read AGENTS.md, its required project and style guides, and the original plan in `docs/specimen-refactor.md`. This is a follow-up to the implemented architecture. Preserve the existing source tree, assembler and working features. Reconfirm each finding before changing code.

**The goal is that editing one style requires understanding that style and a small shared contract.** Prove it by adding a design in a disposable checkout. A score below is a shorthand for acceptance criteria. Report the evidence and gaps instead of awarding yourself a score.

## Scope and guardrails

- Complete both gates in order. Keep the staging fix, assembly safeguards, renderer migration and formatting independently reviewable. Do not commit, push or deploy unless requested.
- Keep ordinary JS, CSS, the existing Python/uv build, private outer scope, stable IDs and public assets. No framework, package, module loader, plugin system, schema, new service or mandatory browser dependency for unit tests.
- Edit `src/`. Regenerate committed snapshots with `make generate`. Never hand-edit bundles. Preserve CSS bytes, stylesheet order, artwork, inline Atompunk Pulse and CSP hashes. Avoid HTML churn. Preserve file URLs and subdirectory hosting.
- Keep existing visual decisions, fixtures, semantic actions, selectors, accessibility behaviour, component categories, reset behaviour and comparison protocol. Track unrelated defects separately. Do not build an LLM exporter or redesign a specimen.
- Start with `git status --short`, staged and unstaged diffs, `make help`, `make list-styles`, `make check` and `make test`. Preserve existing changes. Record the baseline revision, failures and environment. Save a baseline dist from the same working contents in temporary storage before modifying sources. Do not rely on old /tmp paths. Run destructive fixtures, test registration and preview regeneration only in disposable copies.

## Gate 1 — 9/10, reliable workflows and real isolation

### 1. Fix capture sequencing first

Trace `tools/style.py` through run, prepare, entries, stage_checkout and apply_changes. The reviewed implementation calls a full publication build before capture for unpublished designs. Preview-only staging adds a catalogue ID without its article directory. Registration tries to read preview PNG headers before those images exist. Registered previews skip assembly before capture. Fix all three paths together.

1. Add failing integration tests in `tests/test_style.py` first. Invoke the actual command orchestration through run. Mock the external Chrome capture boundary for fast tests, not prepare, the assembler or the publisher. Use valid temporary PNGs and a complete registration fixture with valid content and references. Avoid recursive execution of the test suite inside itself by intercepting only the nested test subprocess in the unit test. Also run a real registration separately.
2. Keep the existing collision checks, preflight and isolated stage. For a draft, copy style.css and optional renderer.js into the staged style directory and prepare the specimen HTML and profiles. Keep incomplete editorial material out of publication validation during preview.
3. For **every** capture, assemble the staged specimen outputs from staged sources and write only those outputs into the stage before invoking capture. Reuse `build_specimens.assemble(stage, ...)` and the existing write helper. Pass the draft ID explicitly if needed. Avoid process-wide environment mutation. Remove obsolete extra-ID plumbing only after checking all callers. Do not weaken production catalogue validation. Ensure capture can resolve the staged draft ID and embedded pages without a complete monograph.
4. Capture the four real pages. For preview-only drafts return only draft previews. For registration or registered refresh run the normal publication build after capture, sitemap when applicable, staged tests and guarded apply. Prevent publication of obsolete staged outputs if source inputs changed during capture. Preserve unrelated work and keep failures isolated.
5. For direct `tools/capture_previews.py` invocation, fail clearly on stale snapshots or use freshly assembled isolated inputs. Keep its file URL, embed mode, sizes and manifest behaviour.

| Regression case | Required evidence |
|---|---|
| Incomplete unpublished draft | Capture sees the new CSS, all four pages and optional renderer. Only draft previews change outside staging. |
| Registered design with stale snapshots | Change a source marker only in the temporary checkout. Capture observes the new marker, never the old snapshot. |
| Complete new registration | Start without published previews. PNGs exist before monograph rendering. All five routes, sources, snapshots, catalogue and links survive registration. |
| Capture, validation or test failure | No partial registration, overwritten work, leaked draft ID or unexpected published changes. |
| Concurrent edit | Change a source while capture is mocked. Preserve the edit and reject a stale apply. |

### 2. Harden assembly with minimal changes

- In `tools/build_specimens.py` delimit complete JS slices and renderers with a newline, safe statement separator and relative source comment. Preserve strict mode, head/renderer/tail ordering, declaration timing, early root guard and single boot. Test a trailing line comment, missing final newline and a following parenthesised expression. Avoid CSS changes.
- In `tools/build_site.py` verify dedicated CSS ownership independently of which outputs were just generated. Removing `src/styles/braun/style.css` while its snapshot and HTML link remain must fail with the missing source path. Never copy the stale asset through public_files. Cover retro/giscardpunk aliases, obsolete unreferenced snapshots, clean dist builds with no committed generated assets, publication CSS and styles without dedicated sheets. Never auto-delete ambiguous user files.
- Keep generation deterministic, check read-only and the development watcher responsive to source changes. Reuse existing ID and path logic. Do not introduce a second catalogue.

### 3. Replace syntax-sensitive tests before moving code

`tests/test_build_specimens.py` currently matches exact minified function prefixes and registration strings. Replace those assertions with behavioural checks that survive indentation, renamed locals and private scopes. Preserve existing ordering, duplicate input, malformed filename, standalone syntax and snapshot checks. Exercise the assembled result in the existing browser harness. Do not expose a production debugging API. Include a negative control that proves a missing dedicated renderer or wrong registration fails even when generic content still renders.

### 4. Complete per-style JS ownership

Inventory definitions and consumers before wrapping files. Check `src/shared/js/0010-setup.js`, `0020-compositions.js`, `0030-renderers.js`, `0040-applications.js`, `9990-runtime.js` and every renderer. Identify free references between designs, local mutable state, wrapper order and dispatch branches after the initial lookup.

- Keep fixtures, filtering, sorting, escaping, common controls, calculations, navigation, focus handling and messaging shared. Give genuinely shared helpers neutral names after verifying their consumers. Check energy and interval helpers bearing Her or Swiss names. Do not duplicate them to force isolation.
- Give each dedicated renderer a private scope and one registration. Prefer a simple style-local IIFE returning its existing methods. Use canonical IDs. No public globals. Avoid evaluating DOM work for inactive styles. A renderer may use shared functions but never another renderer's private implementation.
- Move dedicated markup **and its call site** out of shared style-ID chains. Start with Braun Archive and Daily. Prepare the required items, detail, filters and counts before dispatch where needed. Pass a small named object when it clarifies existing arguments. Preserve distinct HTML and special cases. Keep fallback per application for partial renderers. Ensure system and standalone component paths remain distinct.
- Pilot Braun, Swiss and Solarpunk. Then migrate remaining designs in small groups, including Her, Nosedive, Borland, Macintosh and Atompunk companions. Preserve the separate inline Atompunk Pulse. Review every remaining shared style-ID condition and document any necessary exception with a reason.
- Keep local event selectors with their owner, especially Aqua windows and LCARS rails. Use a single optional setup called once for the active style if useful. Delegate to the stable root across rerenders. Keep shared actions, redraw scheduling and messaging central. Remove superseded listeners. Test repeated redraws, resets, hash changes and resizes for duplicate actions or focus loss.
- Format the touched JS into readable functions, conditions and templates. Finish the dense shared files and dedicated renderers in reviewable batches. Preserve whitespace in emitted HTML, SVG and strings. No formatter dependency or unrelated CSS reformat.

**Gate 1 passes** when the workflow regressions have executable tests, real previews and registration succeed in isolation, each dedicated renderer has private scope, shared dispatch supports partial overrides, and baseline behaviour survives. Treat unexecuted checks as open.

## Gate 2 — 10/10, prove maintainability and parity

### 5. Demonstrate extension without shared edits

In a disposable copy run `make new-style STYLE=sample-design NAME="Sample Design"`. Exercise a CSS-only draft using an existing composition, then add a Pulse-only renderer with a distinctive accessible heading. Verify fallback for Daily, Archive, System and standalone components. Add a second temporary renderer with identical private helper names and confirm both work. Verify duplicate or mismatched registration is detected by tests. Use `make style-previews STYLE=sample-design` and `make add-style STYLE=sample-design` with valid completed fixture content. Run `make style-previews STYLE=braun` for the registered case.

Inspect the diff. No shared JS, CSS, Python, template, import list or manual registry edit should be necessary to add either design. Normal generated outputs and registration changes are expected. Do not ship test designs. Document how a maintainer finds the source for one profile-driven style, one partial renderer and one complete style. Explain styles with no dedicated source using their real profile and shared composition. Avoid empty directories and speculative abstractions.

### 6. Make verification reproducible

Use `tests/inline_smoke.py`, `tests/journeys.py` and existing browser tooling. Add only missing coverage. Provide a repeatable comparison command taking baseline and candidate roots. Keep captures and reports under ignored test-results or temporary storage. No machine-specific paths.

- Derive routes from the current catalogue. Compare every style × five entry points at 390×844 and 1440×900. Check all twelve component categories separately. Capture default DOM and screenshots in the same browser, fonts, scale and motion settings after fonts and chart layout settle. Check overflow, missing assets and console/page errors. Investigate every unexpected difference. Do not update reference previews to make a test pass.
- Exercise real controls and keyboard access. Check Pulse units, range, notices and reset. Check Archive and Daily search, caret, filters, sorting where applicable, selection, reading, saving, empty states and reset. Check component validation, dialogs, Escape, sort, progress and feedback. Check reduced motion and responsive charts. Record any simulated message fallback separately from actual control coverage.
- Test showroom replay, return links, navigation history, iframe height, embed mode, disabled JS fallback and comparison in both directions. Check sync disabled, scenarios, reset, overlay, token restore, standalone Atompunk and remote actions without echoes. Preserve origin/source checks. Test checkout file URLs, HTTP dist and subdirectory hosting.
- Retain canonical preview contracts. Use Chrome or Chromium and macOS sips where required. Record any platform blocker. DOM equality alone does not establish visual or interaction parity.

### 7. Commands, documentation and handoff

Preserve `make generate`, `make dist`, `make check`, `make test`, `make serve`, `make build`, `make run` and `make down`. Add one optional `make test-browser` target if absent, with .PHONY, help, CHROME support and the existing locked uv/Playwright convention. Check snapshots before building dist and running the browser suites. Make missing browsers explicit. Keep normal tests free of Docker and browser requirements. No target per style or per bundle.

Run the following after each significant migration group as appropriate and in full at handoff.

```sh
make generate
make check
make test
make dist
make test-browser
make generate
git diff --check
git status --short
```

Compare generated hashes across both runs. Verify `make serve` watches JS and CSS changes, recovers after invalid input and leaves checkout snapshots alone. Verify `make build` and `make run` from clean sources, stopping only containers started for this task. Confirm direct checkout use with committed snapshots.

Update AGENTS.md and contributor documentation to distinguish draft paths from registered sources. Document registration examples, shared contracts and justified exceptions in docs/architecture.md. Update docs/testing.md and the status in docs/specimen-refactor.md with actual evidence. Keep historical results clearly dated.

Report changed files, failing-before/passing-after tests, route and interaction coverage, visual differences, extension diff, remaining exceptions and untested cases. If a gate is incomplete, state exactly what remains. Do not claim a perfect score from a passing unit suite.
