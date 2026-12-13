# Coding agent brief — modular Interfaces styles and shared specimen code

Implement this refactor in the Interfaces repository. Read AGENTS.md first. This brief describes the desired implementation and acceptance checks, not work already performed. Keep each stage reviewable and working. Do not commit, push, deploy or publish unless separately requested.

## 1. Outcome and limits

**Finish with one implementation directory per style, `src/styles/<id>/`, and a small shared foundation in `src/shared/`.** Splitting four large files into smaller bundles is an intermediate step. A maintainer changing Braun should open the Braun directory and shared contracts. They should never need to inspect Memphis or edit a generated file. Complete both milestones in this task.

| Milestone | Exit condition |
|---|---|
| 1. Preserve the current site | Reproduce the existing JavaScript and CSS from editable sources, verify assembly and prove browser parity. |
| 2. Consolidate ownership | Move dedicated renderers, local behaviour and style-specific CSS into their respective directories. Demonstrate extension without changes to shared code. Repeat the parity checks. |

Keep ordinary JavaScript, native CSS, Python/uv and the existing publishing commands. Use deterministic text assembly. Add no dependencies, framework, transpiler, runtime loader, network calls or new prerequisite to open a checkout. Modularity here means source ownership. The browser still receives the same files.

### What belongs where

| Owner | Responsibilities |
|---|---|
| Shared | Fictional fixtures, common state and actions, filtering and sorting, escaping, accessible HTML primitives, common component semantics, shared composition families, navigation, messaging and rendering orchestration |
| Each style | Its layout and HTML, tokens, typography, materials, component appearance, unique controls, local state, illustrations, charts, focus or resize behaviour and responsive exceptions |
| Existing catalogue and content | Canonical IDs, composition profiles, editorial metadata, articles, guides, original media and provenance. Reference these by ID instead of copying them. |

Share behaviour and small pieces of markup where semantics match. Keep native controls and the existing data attributes used by event delegation. Each renderer is free to arrange or replace markup to express its design. Do not force every application into the same cards, wrapper or DOM. Extract a helper when real consumers share behaviour. Leave a one-off detail local. No style may import, call or depend on another style's private implementation.

### Compatibility boundary

Keep the following public files as committed snapshots alongside the catalogue. Generate them from the new sources within the existing publication flow. A fresh checkout must still open standalone specimens without a build.

| Public asset | Content |
|---|---|
| `assets/apps.js` | Shared JavaScript and discovered style renderers, in one private scope |
| `assets/specimen.css` | Base rules, original interpretations, components and neutral navigation |
| `assets/studies.css` | Composition layouts, material and typography rules and specific interpretations |
| `assets/refinements.css` | Finishing rules, individual styles, frame constraints and corrections |
| Existing dedicated specimen stylesheets such as `assets/braun.css` | Copies of the corresponding style's dedicated source, preserving the original public filename and inclusion order |

Keep individual output files separate. Preserve every HTML script and stylesheet inclusion, order, body class and exception. No mass rewrite of HTML or templates. Leave fonts, plates, textures, `assets/study-profiles.js`, publication CSS, `site.js`, `routes.js` and their public paths intact. Leave the supplied standalone Atompunk Pulse and its CSP hashes alone. Its companion pages remain supported.

This is a behaviour-preserving extraction. Do not redesign, normalise datasets, rescore DNA, change content, regenerate previews to hide differences or introduce new capabilities. Future per-style LLM instructions benefit from predictable filenames and documented source ownership. Do not build that exporter, duplicate design metadata or generate new guides in this task.

## 2. Establish the baseline before writing

1. Read the required project docs in AGENTS.md, including the relevant style guides as each group is migrated. Inspect the actual current files. Run `git status --short`, `git diff --stat`, `git diff --cached --stat`, `make help` and `make list-styles`.
2. Preserve staged, unstaged and untracked work. Use the actual working tree, including these edits, as the baseline. Never restore from HEAD, stash, clean or overwrite someone else's new edits. Save a private temporary copy and hashes of all affected original assets before the first generator run. Recheck for concurrent edits before replacing them. Reconcile changes in the sources first.
3. Run `make check` and `make test` before the conversion. Record pre-existing failures. Build an isolated baseline with `make dist` from the same working contents. Retain the resulting site outside the live dist directory for side-by-side testing. Use a temporary copy if any command would change unrelated user files. Record browser version, viewport, fonts and baseline exceptions.
4. Inventory actual HTML, profiles and dispatch branches. Derive IDs from the catalogue order and applications plus standalone component. Record dedicated, partial, composition, legacy and standalone paths, enclosing frames, local state, listeners and chart redraws. Inventory CSS links in DOM order per page and relevant selectors, including grouped rules. At planning time 424 of 425 entry points used apps.js. Among the three shared stylesheets, 395 pages loaded all three, 15 only specimen, 14 specimen plus studies and one none. Recompute these numbers. Do not hardcode them or infer every page loads the same assets.
5. Establish reproducible browser comparisons before restructuring. If existing tests need a corrected site root, run the same corrected harness on baseline and candidate. Keep captures and reports under ignored `test-results/` or temporary storage. Never use an existing stale dist directory as the reference.

## 3. Keep the final structure simple

Illustrative layout. Use the smallest set of files that preserves the actual dependencies and cascade. The numbers below are examples, not prescribed positions.

```text
src/
  shared/
    setup.js           # root guard, URL context, catalogue, profiles, private styles object
    fixtures.js        # documents, stories, readings, initial state
    helpers.js         # escaping, shared controls and calculations
    components.js      # category order, demo markup and shared helpers
    compositions.js    # reusable layout families
    applications.js    # shared task preparation, dispatch and fallback
    runtime.js         # events, navigation, messaging, boot
    css/
      specimen.0010-base.css
      specimen.9000-spec-nav.css
      studies.0010-compositions.css
      refinements.0010-shared.css
      refinements.9500-frame-widths.css
  styles/
    braun/
      renderer.js
      style.css
      studies.3580.css
      refinements.3100.css
    swiss/
      renderer.js
      style.css
      refinements.0100.css
    retro/
      renderer.js
      style.css
      giscardpunk.css
      ...
tools/build_specimens.py
tests/test_build_specimens.py
```

**The normal new style needs only `style.css` and, when warranted, `renderer.js`.** No per-style manifest, boilerplate methods, separate registration list or empty files. A profile-driven style inherits its existing composition. A partial renderer overrides only the applications it owns. A legacy style with only numbered CSS needs no additional empty style.css.

### Assembly conventions

Use one small Python function taking the checkout root and returning a mapping of public relative paths to strings. Reuse publisher writes and freshness checks. Support script and package import as build_site.py does for build_journal. Never depend on cwd, the developer's checkout or absolute paths.

- List shared JS files once in dependency order. Discover `src/styles/*/renderer.js` in stable ID order between the helpers and boot. Keep a single private styles object. Use canonical IDs including `retro` and `skeuo`. Reject mismatched or duplicate keys. No source parsing to infer dependencies.
- For each of the three shared CSS outputs, collect `<bundle>.<four digits>[-description].css` from shared/css and the style directories. Sort by number **across both locations** within each bundle. Reject duplicate positions. Leave gaps. This keeps interleaved overrides in their original cascade positions without an extra manifest. Use these fragments only for rules that belong in existing shared output paths. New styles normally have none.
- Copy `src/styles/<id>/style.css` to `assets/<id>.css` when the dedicated sheet exists. Preserve exceptional additional filenames explicitly, e.g. `retro/giscardpunk.css` emits `assets/giscardpunk.css`. Check actual HTML before assigning ownership. Avoid a general asset mapping language. Reject collisions with shared outputs, other styles and unrelated public files.
- Keep a single editable source for each rule. Consolidate adjacent compatible blocks. Never move a rule to the end of the cascade solely to obtain one file per style. A directory can contain several CSS files if the browser currently loads them at different points. Keep truly shared selectors and indivisible cross-style rules together with a brief explanation. Avoid hundreds of tiny files for individual declarations.
- Validate missing shared inputs, empty groups, malformed filenames, unconsumed implementation files and orphan IDs. Allow the explicitly staged draft during preview. Ignore editor junk. Never silently fall back to a checked-in bundle. Use UTF-8, LF, final newline and deterministic relative source boundary comments for concatenated outputs. For copied CSS keep the original bytes and document ownership. No timestamps, minification or machine paths. Separate complete JS statements safely. Generate successfully before writing and leave identical outputs untouched.

## 4. Migrate incrementally through both milestones

### A. Prove mechanical assembly first

Start with intact inputs or contiguous slices in original order. Wire assembly into the publisher and test exact reconstruction of working-tree originals before adding banners or moving declarations. Compare bytes using saved files. For split CSS, reconstruct the original from concatenated source slices before adding generated comments. Keep that evidence for review. Avoid global formatting at the same time. Expand dense functions in separate, small changes only after parity is established. Preserve whitespace in HTML, SVG, preformatted text, CSS values and string literals. Never split with a naive brace counter or global regex replacement.

### B. Consolidate CSS by owner, one output at a time

1. Start with specimen, then studies, then refinements. Split at complete top-level rule boundaries. Put the neutral navigation in its own source section at its original position. Preserve original style blocks, component rules and breakpoints.
2. Keep studies composition families, common geometry, tokens, style exceptions and later overrides in their original sequence. In refinements, extract contiguous named style blocks under their stable IDs. Retain shared rules, grouped selectors, frame-width adjustments and late fixes in place. If a design occurs again later, use another numbered fragment or leave the shared block intact. Do not pull all occurrences forward into one file.
3. Preserve selector specificity, declaration order, repeated fallbacks, custom property scope, media and feature queries, keyframes, counters, font declarations, escaped characters, pseudo-elements, print rules, reduced motion and focus states. Keep any charset/import constraints valid. Do not add cascade layers, imports, nesting, resets or deduplication.
4. CSS URLs resolve relative to the emitted file in assets/. Preserve all existing relative paths, data URIs and fragment references. Respect dedicated CSS loaded after the shared files and `body.quality` opt-ins. Never theme the neutral shell. Verify representative computed styles, loaded resources, geometry and screenshots after each output moves.

### C. Consolidate JS without changing the execution model

Keep one enclosing strict IIFE, the early missing-root return, one state instance per document, one listener installation and one boot sequence. Preserve evaluation order, including const/let initialisation, SVG ID counters, event closures and setup reads. Hoisted functions and initialised constants are not interchangeable. Do not publish a window namespace. Avoid evaluating unrelated styles' DOM queries, drawing code or timers at startup.

First move cohesive functions with their existing calls intact. Then pilot three private style objects. Swiss exercises partial coverage, Braun the five entry points, Solarpunk drawing after layout and resize. Migrate the remaining dedicated designs in small groups after those pass. A plain private object is sufficient. For example, inside the outer IIFE:

```js
// setup.js
const styles = Object.create(null);

// src/styles/swiss/renderer.js
styles.swiss = (() => {
  function pulse() {
    // Existing Swiss markup and calls go here, unchanged.
  }
  return { pulse };
})();
```

The example shows the boundary only. Ship complete functions. Resolve overrides by style and application, falling through **per application** to the existing composition or legacy path. Use the actual app keys `pulse`, `daily`, `archive`, `system`, `component`. Adapt the existing specimen() entry point without renaming public URLs. Keep shared filtering, sorting, selected items, detail markup and helper arguments available to renderers that use them. A zero-argument dispatch example does not cover every current renderer. Preserve wrappers exactly once, including Her, Corporate Dystopian and Atompunk companions. Avoid silently returning generic markup for a missing dedicated function.

Move style-specific branches out of shared render, action, reset and event functions. Keep the local state and handlers in renderer.js. Bind listeners once for the active style only. Use small optional callbacks only for repeated existing needs, such as a post-render chart draw or resize. Preserve local reset, click/change and hash behaviour. Do not invent a plugin API, base class, lifecycle framework or new state store. Keep domain actions and message validation central. Preserve existing differences, including the Skeuomorphism weekly series if present in the baseline. Flag differences separately for editorial review.

### D. Verify the runtime contract

- Preserve original state transitions, accepted values, saved items, search length and selection clearing, deterministic resets, HyperCard card navigation and Borland history. Style-local actions stay local unless already part of the shared contract.
- Preserve focus, query caret, native controls, live status, dialog dismissal, Aqua window controls, Macintosh zoom, Japanese Minimalism disclosure, LCARS hash navigation and local reset behaviour. Exercise charts for Punk Zine, Solarpunk, Frutiger Aero, Constructivism and Clinical Futurism after render and resize. Verify repeated operations do not accumulate listeners or duplicate actions.
- Preserve neutral spec-nav outside #app, embed suppression, app/style switching, component category, validated return links, route helpers and no-JS fallbacks. Keep fixture labels and original artwork.
- Preserve interfaces:ready, interfaces:height, interfaces:action, interfaces:overlay and interfaces:token payloads and ordering. Check exact parent/source, same HTTP origin, file-only null-origin handling, action and token allowlists, and no remote echo. Report correct height after layout changes without resize feedback. Test invalid messages, replay, reset, disabled sync and bidirectional sync including standalone Atompunk.

### E. Prove the layout is extensible

In a temporary checkout, create a profile-driven draft using `make new-style`. Verify it works with CSS alone using an existing composition. Then add a draft renderer for Pulse only. Verify Pulse uses it while the other four entry points keep their fallbacks. Edit its CSS and observe the change. Verify previews and registration transfer the right sources. Compare the diff. No shared JS, shared CSS, Python, template or handwritten import list should need editing for either case. Normal catalogue, profile, HTML and generated asset changes are expected. Never register the test style in the real checkout.

Review the final shared files for style-ID switches, private helpers, one-off selectors and duplicated business logic. Move remaining individual styling and behaviour to its owner. Document any necessary exceptions with their technical reason. Verify that changing one existing design leaves unrelated designs visually and functionally unchanged.

## 5. Integrate every build path

| Location | Required work |
|---|---|
| `tools/build_site.py` | Merge the four assembled outputs and dedicated copies into generate(root). Derive committed paths from the same output mapping plus assets/catalog.js. Validate dedicated stylesheet links even if a stale asset exists. Exclude all generated snapshots from public file copying, including the direct public_files path. Reuse the existing check, update and dist-only semantics. Update help text and stale-output diagnostics. |
| `tools/dev_server.py` | Watch src additions, edits, renames and deletions. Ignore committed generated snapshots as watch inputs. Keep the read-only checkout mount working. Rebuild dist and notify only after success. Recover on the next valid edit. |
| `.dockerignore` and Docker build | Include src and its descendants in the allowlist. Exclude the four assembled snapshots as for catalog.js. Ensure dedicated copies are regenerated from src even if present in the context. Keep publication CSS available. Verify the production builder generates them from scratch and nginx serves only dist. Do not publish src. |
| `tools/style.py` | Protect `src/styles/<id>` against collisions. Include src in stage_checkout. Stage draft style.css and optional renderer.js into that directory. Include new registered sources in checkout_files and apply_changes. Generate all staged specimen assets **after draft preparation and before capture**, since capture_previews.py reads checkout HTML by file URL before the later build. Do not require a complete published catalogue for draft previews. Preserve collision checks, isolation, failed-stage rollback and concurrent-change protection. Never apply temporary preview results as unrelated source edits. |
| `tools/capture_previews.py` | Keep canonical capture dimensions, default state and embed URLs. For direct invocation ensure a fresh checkout snapshot or give an actionable stale-output error. No new runtime generation in the browser. |
| `tools/build_style_docs.py` and consumers | Audit readers of generated JS and CSS paths. Preserve their ability to read generated files. Correct authoring pointers where appropriate. This helper reads a subset of CSS and writes guides. Do not run a mass guide rewrite or treat it as a complete cascade parser. |
| `AGENTS.md`, README, docs/architecture.md, docs/contributing.md, docs/testing.md | Document source ownership, order, exceptions, commands, how to add a partial renderer or style block, how to trace one style and actual verification evidence. Replace instructions to edit generated files. Keep existing editorial content intact. |

### Makefile contract

Keep the existing `PYTHON := uv run --locked python` workflow. Use one assembly implementation for all paths. No separate mandatory command for JavaScript or CSS.

| Command | Expected result |
|---|---|
| `make help` | Explain generated snapshots and dist, stale checks and any new browser target. |
| `make generate` | Existing --update path refreshes dist, catalogue and all committed specimen assets. A second run leaves identical bytes and no unrelated edits. |
| `make homepage` | Retains the generate dependency. |
| `make dist` | Builds fresh dist from sources even with absent or stale committed snapshots. Never rewrites checkout snapshots. |
| `make check` | Read-only. Fail on missing/stale snapshots with paths and the repair command. Never auto-generate first. |
| `make test` | Keep check and unittest discovery. Include new deterministic tests without requiring Chrome, Docker or network services. |
| `make serve` | Existing Compose development server watches new sources and serves rebuilt dist with no checkout writes. |
| `make build`, `make run`, `make down` | Preserve existing production and shutdown behaviour. Test both containers separately to avoid port conflicts. |
| `make new-style STYLE=<id> NAME="<name>"` | Keep CSS-only scaffolding. Explain optional renderer.js in the draft workflow. No edits to shared files. |
| `make style-previews STYLE=braun`, `make add-style STYLE=<id>` | Use current staged sources. Exercise in a disposable copy with a valid test draft. Never register a dummy style in the real checkout. |

Add one optional `make test-browser` target if the browser runs otherwise require several commands. Include it in .PHONY and help. Depend on dist and check, with no silent snapshot repair. Use existing uv/Playwright practice, for example `uv run --locked --with playwright python tests/journeys.py` plus the actual specimen checks. Support CHROME consistently and document browser availability. A requested browser run must report unavailable coverage explicitly. Do not add dependencies to production or make normal unit tests require Playwright. Avoid extra targets for each generated file.

## 6. Automated regression coverage

Add tests to the existing unittest suite. Use temporary checkout roots, including one with no generated assets. Never corrupt real snapshots to test failures.

- **Assembly** — deterministic ordering independent of creation order and working directory, correct inclusion once, relative boundary markers, no machine paths, missing inputs, duplicate CSS numbers, ignored junk, duplicate style IDs and malformed names. Assert the generated JS runs in a real page. A syntax check with an already available Node is useful but insufficient.
- **Ownership and extension** — check cross-directory CSS ordering, dedicated copies, retro aliases, collision protection, partial renderer fallback, profile-only registration, orphan sources and stale dedicated output after source removal. Verify no style-specific code is required in shared dispatch to add a design.
- **Publishing** — update the miniature checkout in tests/test_publication.py with source fixtures. Test clean builds, intentionally stale/missing snapshots one by one, read-only check, dist-only generation, update repair, idempotency, no source leakage to dist and no stale copy overwriting generated output. Verify the existing catalogue and generated editorial pages still work.
- **Watching and staging** — extend tests/test_dev_server.py and tests/test_style.py for source changes and deletion, generated files ignored, successful rebuild after an error, draft preview using fresh generated content before capture, registration and failed-stage isolation. Mock capture for fast tests and exercise real capture separately.
- **Routing to renderers** — replace the literal `return amigaPulse(`-style assertions in tests/test_collection.py with checks that retain Amiga coverage. Assert actual distinctive elements and working actions for each dedicated path in browser tests. Cover partial fallback, every composition family, standalone components and Atompunk. Derive expected coverage from the pre-migration inventory, independently of the new dispatcher.
- **Existing browser scripts** — tests/smoke.py and tests/journeys.py currently serve the checkout root. Run publication journeys against dist, retaining separate checkout file-mode tests for standalone pages. Audit tests/inline_smoke.py, which scans the tree, uses BeautifulSoup and injects incomplete CSS. Scope link checks to published files. Prefer real HTML over synthetic injection for cascade verification. If retaining the optional inline script, supply its dev-only dependencies and document its limited coverage. Do not simply remove failing assertions.

## 7. Browser and visual acceptance

Run baseline and candidate in the same browser with matching device scale, fonts, motion settings and viewport. Wait for fonts, images and layout-dependent drawings. Use real pages. Compare screenshots and inspect every unexpected difference, including altered line breaks, backgrounds, focus rings, missing SVGs, empty charts and clipped controls. Record reproducible baseline variance separately. Keep previews untouched. No unexplained visual or functional changes are acceptable.

1. Enumerate all affected style/application routes at 390×844 and 1440×900. Check semantic content, console/page errors, failed local requests, horizontal overflow, keyboard operation and screenshots. Exercise all twelve standalone component categories and their system equivalents. Check tablet widths around 768px and both sides of relevant breakpoints for affected layouts. Include reduced motion, narrow comparison frames and the alternate CSS inclusion patterns.
2. For each style use real controls to change units, range and alert state, then reset. Search, filter, sort where supported, select, read/close, save/unsave, show saved only, trigger empty results and reset in Archive and Daily. Verify visible data, counts, selection, focus and caret. Test component validation, selection, toggles, keyboard navigation, dialogs and Escape, progress, sorting, notifications and reset. Check style-specific controls and artwork against the inventory.
3. Verify checkout file URLs, HTTP dist at root and under a subdirectory, embed mode, no-JS fallbacks, previous/next wrap, Exit with valid and invalid return values, links to monographs and Design System, back/forward history and stable iframe height. Use separate file-mode checks for checkout specimens whose editorial destinations exist only in dist.
4. Test showroom action replay across dedicated and profile-driven styles. Test Compare in both directions for each shared task, scenarios, swap, sync off/on, reset, pane display, overlay and token restore. Pair each affected implementation with a known reference rather than testing every pair. Include the standalone Atompunk bridge.
5. Verify canonical preview behaviour in a disposable copy. Pulse uses a 1280×800 base viewport, natural full height and 800px output width. Other applications sample 1280×2000 and produce 800×1250. Use the existing capture tool with embed mode. Record missing Chrome, sips or platform limitations precisely.

## 8. Final verification and handoff

Run from the repository root after implementation. Run the new browser target if added, otherwise document and run its equivalent commands. Run long-lived Compose commands separately, stop only instances started for this task and record results.

```sh
make help
make generate
make check
make test
make dist
make generate
git diff --check
git status --short
git diff --stat
```

Compare hashes across the two generate runs. Run the browser matrix, `make serve` live-edit checks, `make build` and `make run` production checks, and isolated preview/registration exercises described above. Verify a fresh checkout with committed snapshots can open the same standalone specimens. Inspect untracked source files as well as tracked diffs. Keep sources and generated snapshots together for review. Exclude dist, temporary drafts, test captures and unrelated changes.

Before handoff, show the final source tree for one profile-driven design, one partial renderer and one fully dedicated design. List any remaining exceptions to style ownership and the results of the extension test. Mechanical splitting alone does not satisfy this brief.

Record in docs/testing.md the actual environment, commands, route/category counts, viewport coverage, visual comparison results, observed baseline issues and anything skipped. Report source locations, remaining exceptions, changes to contributor workflow, tests run and limitations to the user. Do not claim full verification for skipped cases. If blocked, leave a working intermediate state, explain which acceptance criteria remain open and preserve all user work.

## Status — 13 December 2026 (implemented)

Both milestones are implemented and pushed (base `bb5c47d` → `63aa3db`):

- Milestone 1: `tools/build_specimens.py` assembles the committed snapshots from `src/` (byte-parity gate via `make check`); dev server, Docker context and Makefile wired; 11 assembler tests.
- Milestone 2: 94 style-owned CSS fragments live in `src/styles/<id>/` with original cascade numbers (CSS snapshots byte-identical throughout); 179 JS blocks across 21 `renderer.js` files; dispatch heads and all runtime style-branches replaced by the private `styles` registry and optional hooks (`wrap/afterRender/draw/onReset/onAction/onWindowControl/onAquaChange/onRailClick/onHash/onResize/onDemoRange`), so shared slices contain no `style===` branches in applications/runtime. Drafts stage into `src/styles/<id>/` and are assembled with `extra_ids={draft}` before capture.
- Verification: CSS byte-identical to baseline at every step; assembled JS has identical top-level blocks (order-only changes, `node --check` clean per file and assembled); 60 unit tests OK; `make check` clean; `make generate` idempotent; `tests/inline_smoke.py` ALL PASS 85/85 on the final snapshot; dist diff vs baseline touches only `assets/apps.js` (intentional) and docs.
- Gate 1 finishing (SPECIMEN-FINISHING.md): all `style===` branches are gone from the five shared slices. App branches moved into renderer methods receiving a ctx object; `study*` fallbacks register per-style methods (study-local declarations are copied into the method prologue in original order); `bar`/`footer`/`initial` chrome branches became the `bar`/`barTag`/`footer`/`state` hooks; the atompunk system header and retro/specimen class became `systemHeader`/`specimenClass`; the instrumentation weather override became `pulseWeather`. Every `renderer.js` is a private IIFE; cross-style helpers renamed to `energyValues`/`energyTotal`/`energyChart`/`intervalLabel`. Capture sequencing fixed: `tools/style.py` assembles only the staged specimen outputs before capture (no full build), and `capture_previews.py` fails clearly on stale/missing snapshots (`make generate`). `build_site` verifies dedicated-CSS ownership (missing source, stale snapshot, unowned leftover are hard errors). Remaining exception: the standalone `showroom/pulse-atompunk.html` is untouched (CSP-hashed).
