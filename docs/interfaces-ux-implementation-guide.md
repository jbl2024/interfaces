# Interfaces — UX architecture implementation guide

**Status:** implementation specification · 8 December 2026  
**Scope:** publication shell, navigation, discovery, comparison, monographs and editorial relationships  
**Audience:** maintainers and coding agents  
**Deployment:** existing static HTML/CSS/JavaScript website

## 0. Read this first

Implement the improvements below in the stated dependency order. This document is a specification for modifying the existing website, not a proposal for a replacement website. Preserve the existing routes, content, application fixtures, design languages, interaction capabilities and editorial identity. Do not redesign individual application interiors in this work.

Interfaces has two equally important ways to enter its collection: by design style and by application. The work described here makes it possible to move between these axes without losing context. The same application must be experienced across different styles, and the same style must be experienced across different applications. The implementation must not reduce independently designed specimens to themes of a shared presentation component.

The expected outcome is a publication with a consistent editorial identity, a visual archive for browsing and a functional workspace for working with the exhibits.

### 0.1. Baseline and evidence

The deployed publication was rechecked on 8 December 2026. Its homepage announces 85 design languages and 340 working interfaces. The showroom exposes four sets of 85 interpretations: Pulse, The Daily, Archive and Design System. In editorial terminology, these are 255 application specimens and 85 design systems. The homepage contains an existing Pulse comparison, application links, six featured styles and journal entries. The comparison page already offers application and style selection, viewport and scenario controls, action synchronisation, swap, reset, copying the comparison URL, single/both-pane display, grid inspection and a left-side accent experiment. The Swiss monograph exposes classification, revision information, palette, Visual DNA, four specimen destinations, component references, Markdown guidance and a comparison link; in the retrieved document order the experience section follows the article.

Verified public entry points:

- [Homepage](https://interfaces.apps.jbl2024.com/)
- [Collection](https://interfaces.apps.jbl2024.com/styles.html)
- [Showroom](https://interfaces.apps.jbl2024.com/showroom.html)
- [Showroom — Design System](https://interfaces.apps.jbl2024.com/showroom.html?app=system)
- [Compare — existing deep link](https://interfaces.apps.jbl2024.com/laboratory.html?app=pulse&left=memphis)
- [Swiss Style monograph](https://interfaces.apps.jbl2024.com/styles/swiss.html)
- [Memphis Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-memphis.html)

The live web reader exposes document content and links but not a full executable browser session. It is not evidence that URL parameters, synchronisation or responsive behaviour currently work or fail. The latest repository source was not inspected. The implementation examples below describe the required behaviour, not claims about existing internal file names, function names or data shapes. Inspect the repository and reuse its actual mechanisms before adding code. The earlier homepage and secondary-page design specifications remain in force unless a rule here explicitly supersedes them.

### 0.2. Non-negotiable constraints

- Keep the current static deployment model. No backend, database, accounts, remote API, new runtime framework or migration.
- Reuse the current catalogue, domain state, fixture data, existing comparison protocol, build/generation scripts (if any), and stylesheet conventions. Do not introduce a second catalogue or regenerate source files from a parallel data source.
- Preserve all current public URLs and deep links. Do not replace `.html` paths with a new router.
- Do not change the visual identity of the publication: paper background, serif masthead, restrained sans-serif controls and fine rules.
- No new homepage features. Only rearrange or curate existing content and links. No Study Tray, recommendations, new interaction scenarios, carousel or animated hero.
- Do not alter the internals of Pulse, The Daily, Archive or Design System except to expose their existing capabilities to the shared navigation and comparison shell, or repair a specific regression found during testing.
- Native controls and real links are preferred. All essential navigation must remain available without JavaScript.
- Avoid generic AI-generated copy. Use explicit labels and one useful sentence, or no subtitle if it repeats the title.
- Do not infer completion of a style from its existence. Keep unavailable or unverified implementations distinguishable from working ones.

### 0.3. Success criteria

A visitor should be able to:

1. Open a specimen directly from a visual catalogue.
2. Change application without changing style, or change style without changing application.
3. Read the corresponding monograph, find the other specimens and access its implementation guidance.
4. Open a preconfigured comparison with the current specimen selected.
5. Use the browser Back button to return to the same filtered list and position.
6. Compare actual implementations at meaningful viewport sizes without the surrounding editorial shell contaminating their appearance.

No existing task should require more clicks after this work. The site must remain fast, accessible and useful as a static collection.

## 1. Execution order

Do not start by editing the homepage or manually redesigning 340 HTML pages. Fix the contracts that those pages share, then improve the templates and workflows.

```text
01  Baseline inventory and regression tests
                  |
02  Canonical metadata, routes and terminology
                  |
03  URL state and return navigation
                  |
04  Shared page layouts and neutral specimen shell
           _______|________________
          |       |                |
05  Specimen nav  |                |
          |   06  Monographs       |
          |       |           07  Compare workspace
          |_______|________________|
                  |
08  Preview capture and asset quality
                  |
09  Showroom, Collection and auxiliary discovery pages
                  |
10  Homepage curation and Journal relationships
                  |
11  Verification, documentation and release gate
```

| Stage | Reason for order | Deliverable | Gate |
|---|---|---|---|
| 01 | Know what must not regress | route and capability inventory | Existing workflows recorded |
| 02 | Avoid duplicated names, paths and counts | shared catalogue access and link helpers | No broken links or conflicting counters |
| 03 | Every subsequent screen needs the same navigation contract | URL and return-state handling | Direct links and Back/Forward work |
| 04 | Define layout primitives once | three publication layout modes | No CSS leaks into specimens |
| 05 | Improve every specimen at once | common navigation | Both axes can be changed independently |
| 06 | Give visual content priority | visual-first monograph template | Four specimen links before long article |
| 07 | Reuse existing capabilities | compact comparison workspace | Synchronisation and inspection preserved |
| 08 | Make browsing assets trustworthy | consistent clean previews | Actual browser captures, not mockups |
| 09 | Reuse state, assets and metadata | gallery, catalogue and secondary pages | Filters, views and empty states work |
| 10 | Curate only after the new navigation works | homepage and journal refinements | No extra homepage logic |
| 11 | Catch regressions and update guidelines | test report, documentation | All acceptance checks pass |

Each stage should be an independently reviewable commit or small sequence of commits. Use existing tooling. Do not add a package manager or a build pipeline solely for this work. A minimal local validation script is acceptable if the project does not already have equivalent tests.

## 2. Stage 01 — Inventory the repository and establish a baseline

### Why

The current website has hundreds of independently styled application pages. A blanket refactoring can accidentally destroy an interaction, change a specimen's composition or break existing links. A baseline makes the work measurable.

### How

Locate the existing canonical catalogue, application registry, page templates or repeated HTML, stylesheet scopes, preview assets, fixture files, search index and comparison messaging code. Locate the implementation notes in `AGENTS.md`, `docs/design.md`, `docs/goals.md` and the existing testing instructions. Do not assume the initial ZIP is identical to production.

Record the following in a short internal audit file or the implementation issue:

```text
Catalogue source:              <actual repository path>
Style identifier field:        <actual field>
Application identifiers:       pulse, daily, archive, system (verify all)
Specimen route resolver:       <actual helper or existing path convention>
Preview assets:                <actual directory and format>
Comparison message contract:   <actual code and supported operations>
URL parser / history handling: <actual implementation>
Shared publication CSS:        <actual path>
Specimen-specific CSS:         <actual path(s)>
Existing generator:            <actual command, or none>
Existing test command:         <actual command, or none>
```

Use the published site and local repository to check all routes. Capture desktop and mobile baselines of the homepage, Collection, Showroom, Compare and representative monographs. Include specimens with unusual CSS or layout: Atompunk, Her, Nosedive, Memphis, ISOTYPE, Corporate Dystopian, a terminal, an early desktop system and Swiss Style. Use the current implemented versions; do not assume that a previously delivered standalone prototype is deployed.

Record the functional baseline separately for each application. For example, Pulse must retain temperature-unit switching, day/week selection, notice visibility and reset. For The Daily and Archive, inspect actual working controls and record their existing tasks rather than inventing new ones. For Design System, record the existing interactive component states and supported comparison capabilities. Record which operations can be synchronised between specimens.

### Acceptance

- Route inventory distinguishes application specimens from component reference specimens.
- Current links and query parameters are documented before any modifications.
- Browser baseline screenshots and reproducible interaction steps exist.
- Existing failures, if any, are recorded rather than attributed to the refactor later.

## 3. Stage 02 — Canonical metadata and route contracts

### Why

The same style appears in the homepage, catalogue, monograph, showroom, timeline, search and comparison controls. Manually duplicating its name, classification, counts and paths produces inconsistencies. A single authoritative record is a prerequisite for dependable cross-navigation.

### 3.1. Use the current data source

Do not introduce a new schema file if equivalent fields already exist. Add missing fields to the existing structure only when needed. The conceptual shape below is a mapping target, not a mandatory file format or data migration:

```js
// Illustrative shape; adapt the existing catalogue in place.
const style = {
  id: 'memphis',
  name: 'Memphis Design',
  description: 'Asymmetric geometry, saturated colours and contrasting patterns',
  familyId: '...',          // retain the actual existing ID
  collectionIds: ['...'],   // use the actual existing taxonomy
  classification: '...',   // existing documented classification
  referencePeriod: '...',   // display string; not a fabricated invention date
  aliases: [],              // use existing aliases where present
  monographPath: 'styles/memphis.html',
  revision: null,           // real documented date, otherwise absent
  specimens: {
    pulse: {
      path: 'showroom/pulse-memphis.html',
      previewPath: 'assets/previews/pulse-memphis.png',
      capabilities: []      // populate from tested existing capabilities
    },
    // daily, archive, system: use existing paths
  }
};
```

If the current application registry already derives paths safely from IDs, retain that mechanism rather than storing redundant paths in every record. If the site already generates static HTML, generate headings, counts and links from that same source; if it is manually maintained, use a small validation script to catch inconsistent static fallback values. Avoid replacing a generator with a runtime-only renderer: initial HTML should still contain meaningful navigation and content.

Separate stable IDs from display labels. In particular, keep the actual `system` identifier in URLs even though the visible label is `Design System`. Never rename style IDs to make them prettier. An alias in search must not become an alternative canonical route.

### 3.2. Counting rules and editorial vocabulary

Calculate counts from actual published entries and available paths. Do not assume that each style always implements each application. For the verified 85-style complete matrix, the expected display is:

```text
85 design languages · 255 application specimens · 85 design systems
```

The numbers must change automatically when a style or specimen is added or removed. For a concise masthead on mobile use only the style count or omit the counts; never compress them into unreadable text. The full breakdown can appear in About. In the Showroom, keep the Design System tab next to the three application tabs; its presence is useful even though it is not counted as an application.

Use the following vocabulary consistently:

| Label | Meaning and placement |
|---|---|
| Collection | All documented styles; primary navigation |
| Thematic collections | Curated subsets; contextual link, not another primary navigation entry |
| Style | A documented design language, regardless of historical classification |
| Application | Pulse, The Daily, Archive |
| Specimen | A particular implementation; e.g. Pulse / Memphis Design |
| Design System | A style-specific component reference |
| Components | Cross-style comparison of an individual component |
| Compare | The comparative workspace; retain `laboratory.html` as its URL |
| Journal | Essays and comparative studies |
| Visual DNA | Editorial assessment of implementations, not an objective score of a historical movement |

Retain accurate existing classification labels and dates. Historical movements, historic software, visual techniques, speculative aesthetics, fictional studies and original studies are not interchangeable. Do not invent category assignments merely to complete a grid.

### 3.3. Centralise link construction

All new links should use the existing resolver or a small shared helper that reads the canonical records. Resolve routes relative to the site's actual deployment base, not to the current nested document. Do not accept arbitrary external URLs as a route or return target.

Conceptual helper:

```js
function getSpecimen(styleId, appId) {
  const style = catalogById.get(styleId);
  return style?.specimens?.[appId] ?? null;
}

function comparisonPath({ app, left, right }) {
  const params = new URLSearchParams({ app, left });
  if (right) params.set('right', right);
  return `laboratory.html?${params}`;
}
```

Use this path relative to the existing configured site root. Validate IDs against the registry before emitting URLs. Do not construct a path by concatenating raw user-supplied query strings. Missing combinations should remain unavailable rather than redirect silently to another style.

### Acceptance

- All static and runtime counters agree; no hardcoded 83/84/85 remnants outside dated editorial content.
- Every canonical style links to its actual monograph and available specimens.
- The application registry resolves existing `app=system` links.
- Search aliases resolve to one canonical style.
- Revision and Visual DNA values are identical wherever the same record is presented.
- A test catches duplicate IDs, missing local asset paths and invalid taxonomy references.

## 4. Stage 03 — Navigation state and deep links

### Why

The costliest UX failure in a large visual catalogue is losing one's place. Browsing a long list, opening an exhibit, then returning to the top of an unfiltered list is frustrating. This can be solved without accounts, permanent personal storage or a client-side router.

### 4.1. URL state is the source of truth

First inspect and preserve the existing parameter names. The verified site already uses `app`, `left` and routes such as `showroom.html?app=system`. The remaining names below are proposed canonical names only where no existing equivalent exists. Do not introduce duplicate aliases unless needed for backwards compatibility.

| Page | State in URL | State not in URL |
|---|---|---|
| Showroom | `app`, `collection`, `q`, `view` (new density presentation only) | scroll position, transient focus |
| Collection | existing family, density, collection, sort, search and Visual DNA filters | expanded filter disclosure, scroll |
| Compare | existing app, left, right, viewport, scenario and supported shareable settings | transient inspection UI, scroll, temporary experiment unless already supported |
| Specimen | existing route identifies style/app; optional validated return context | local application state unless existing contract shares it |
| Journal/monograph | anchor links to sections | scroll and transient focus |

Examples (use real IDs and supported existing values):

```text
showroom.html?app=archive
showroom.html?app=archive&collection=<existing-collection-id>&view=contact
laboratory.html?app=pulse&left=memphis&right=isotype
```

Do not promise a parameter will work merely because it appears in this specification. Implement or map it to the existing parser and test it.

### 4.2. History policy

Use real links for navigation to a different document. Within a page, use `history.pushState` for meaningful discrete browsing changes (application, family, collection, view, chosen sort). Use `replaceState` for successive edits to a search field and invalid-value normalisation. Never push a history entry for every keystroke or application interaction inside a specimen.

On initial load and `popstate`, read the URL, validate values, apply controls and render. Do not write a new history entry while restoring state. Avoid resetting filters on every app change: styles are the same dimension, so preserve the selected collection and search. Show missing implementations honestly.

```js
// Pattern: adapt to existing rendering code and supported IDs.
function applyNavigationState({ restoreScroll = false } = {}) {
  const state = readAndValidateLocation();
  renderControls(state);
  renderResults(state);
  if (restoreScroll) restoreMatchingScrollAfterRender(state);
}
function changeNavigationState(patch, { replace = false } = {}) {
  const state = validate({ ...readAndValidateLocation(), ...patch });
  const url = encodeLocation(state); // retain unrelated supported parameters
  if (url.href !== location.href) {
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  applyNavigationState();
}
window.addEventListener('popstate', () => {
  applyNavigationState({ restoreScroll: true });
});
```

Do not use the example to replace a working equivalent. For keyboard interaction, do not move focus when a search result count changes. After an explicit filter action, retain focus on the control; announce the resulting count through a polite status region.

### 4.3. Return context and scroll restoration

Prefer native browser Back/Forward and browser-managed scroll restoration. Preserve stable result IDs (e.g. `specimen-memphis`) and reserve image dimensions to prevent layout shift. Handle back-forward cache (`pageshow` with `persisted`) without rerendering a restored page unnecessarily.

For explicit `Back to showroom` or `Back to collection` links, carry a compact, validated return context when a visitor enters from a catalogue. Keep this limited to the two browse routes and their recognised query parameters. For example, a `return` parameter can contain the relative list path and recognised filters; do not embed a recursively nested return URL. Existing equivalent context mechanisms take precedence. Strip any origin, credentials or unsupported path. Reject `//`, javascript URLs and unrecognised query keys. Use a known fallback if absent or invalid. Never use `history.back()` blindly as an explicit return action: a direct entry may have come from an external site.

For temporary scroll/focus state use `sessionStorage` keyed by normalised browse URL if native restoration is insufficient. Store only a stable item ID, its offset and a timestamp, plus the scroll value if necessary. Do not store full HTML or personal data. Catch storage exceptions and continue normally. Restore only on an explicit return or appropriate history traversal; a fresh direct link should start at the expected top of the page. If the item disappeared, restore the nearest meaningful position, not an arbitrary previous offset. Do not force scroll on a bfcache restoration.

```text
Browse: Archive / Forgotten Computers / item NeXTSTEP
        |
        | open specimen (real link + validated return context)
        v
Specimen: NeXTSTEP / Archive
        | switch to Pulse -> keep NeXTSTEP and original browse context
        | open monograph -> retain context if supported
        | compare -> preserve selected application and style
        v
Back to showroom -> Archive / Forgotten Computers / NeXTSTEP
```

### 4.4. Invalid and partial input

Invalid app/style/filter values must not throw, generate invalid iframe paths or produce blank screens. Fall back to the existing default only for a malformed deep link; clearly represent the resulting selection. If a valid filter yields no matches, do not automatically discard it. Display the empty state and a clear reset action. A missing valid specimen must show its availability status, not a different specimen under its name.

### Acceptance

Test direct entry, ordinary clicks, Back, Forward, reload, copy/paste into a fresh tab, storage disabled, invalid IDs, unknown parameters, empty search and return from a nested monograph. Verify that navigation preserves selected style and application independently. Compare URLs must restore the configuration, not claim to restore arbitrary unsynchronised application state.

## 5. Stage 04 — Three publication layout modes

### Why

A long-form article and a two-pane live comparison should not use the same content width or header proportions. They need a shared identity, not an identical layout.

### 5.1. Define three scoped variants

Reuse the existing typography and design tokens. Values below are implementation targets; adjust existing variables rather than duplicating them in unrelated stylesheets.

| Mode | Pages | Main width | Header behaviour |
|---|---|---|---|
| Reading | Journal articles, About, monograph body | 68–72ch for prose; wider visual plates | existing editorial masthead, compact page title |
| Browsing | Home, Collection, Showroom, Collections, Timeline, Search, Components | max 1600px, responsive gutters | compact masthead and existing primary nav |
| Workspace | Compare, live specimen | full available width | neutral utility shell; Compare keeps compact global nav |

```css
/* Conceptual additions to publication CSS only. */
.publication {
  --page-gutter: clamp(16px, 2.5vw, 40px);
  --browse-max: 1600px;
  --reading-measure: 70ch;
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
}
.publication .browse-layout {
  width: 100%; max-width: var(--browse-max);
  margin-inline: auto; padding-inline: var(--page-gutter);
  box-sizing: border-box;
}
.publication .reading-copy { max-width: var(--reading-measure); }
.publication .workspace-layout {
  width: 100%; padding-inline: clamp(12px, 1.5vw, 24px);
  box-sizing: border-box; min-width: 0;
}
.publication .page-heading h1 {
  font-size: clamp(30px, 2.4vw, 38px);
  line-height: 1.12; font-weight: 500;
  margin: 0 0 8px;
}
.publication .page-heading p {
  font-size: 15px; line-height: 1.5;
  margin: 0; max-width: 72ch;
}
.publication .page-heading { padding-block: 20px; }
```

Use actual existing selectors or add a publication-only root class. Do not apply these rules to all `h1`, `button`, `table`, `body` or `.card` elements in the specimen environment. The specimen shell must be outside the application styling scope. Where an existing iframe boundary exists, reuse it. Where a standalone specimen uses document-level CSS, scope the new neutral navigation carefully or use the existing outer/inner embed mechanism. Do not force 340 applications into a new frame architecture.

Typography targets: masthead 48–56px desktop, 38–42px mobile; index title 32–38px desktop, 28–30px mobile; monograph title up to 42px; article title up to 44px; secondary labels 14–16px; metadata 12px minimum. Retain the current font families. No new font imports. The wordmark remains the most distinctive typographic element of the publication, not every secondary title.

Use rules and whitespace instead of enclosing every control group in cards. Maintain at least 24px target size with adequate spacing and prefer 40–44px comfortable interactive controls. Use underlining or another non-colour signal for active links and keyboard focus.

### 5.2. Responsive rules

At 1200px and above, make browsing pages use the full defined width. At 768–1199px, reduce columns and allow controls to wrap. Below 768px, use natural document order, 16px side gutters and single-column reading. Do not reduce font sizes to fit a desktop toolbar onto one mobile row. At 320px there must be no publication-level horizontal overflow. Complex historical specimens may have their own documented viewport limitations, independent of the publication shell.

### Acceptance

Same global navigation, same fonts and colours. Compare is visibly wider and more compact than an editorial article. The interior of reference specimens matches the baseline screenshots when viewed at the same viewport. Keyboard focus is never covered by a sticky header; use `scroll-padding-top` if required.

## 6. Stage 05 — Universal specimen navigation

### Why

Previous/next style and application links currently occupy the same conceptual level. That obscures the two independent dimensions of the collection. Fixing this once improves every specimen.

### 6.1. Required layout

```text
DESKTOP — neutral publication shell
+--------------------------------------------------------------------------+
| Interfaces / Showroom                         Style notes   Compare   Exit|
+--------------------------------------------------------------------------+
| Style [ < ] [ Memphis Design                   v ] [ > ]      12 / 85     |
| [ Pulse ]   The Daily   Archive   Design System                           |
+--------------------------------------------------------------------------+
|                                                                          |
|                       ACTUAL SPECIMEN                                    |
|              its own colours, type, layout and controls                  |
|                                                                          |
+--------------------------------------------------------------------------+
```

```text
MOBILE
+--------------------------------------+
| Interfaces / Showroom          Exit  |
| Style                                |
| [ < ] [ Memphis Design       v ] [ > ]|
| Pulse   The Daily                    |
| Archive   Design System              |
| Style notes  |  Compare              |
+--------------------------------------+
|           ACTUAL SPECIMEN            |
+--------------------------------------+
```

Use compact navigation on desktop; 2–3 rows are acceptable. Let it wrap on narrow displays. Avoid a tall permanent sticky header on mobile. The neutral bar must not adopt a specimen's fonts, gradient, textures, CRT effects or buttons. A specimen in clean embed mode must show only the application content and its own legitimate application controls.

### 6.2. Interaction rules

| Action | Required result |
|---|---|
| Change style | Same app, chosen style |
| Previous/next | Adjacent available style in the current canonical order; preserve app |
| Choose application | Same style, chosen app |
| Style notes | Current style monograph |
| Compare | Current app and style preselected; right side uses existing deterministic default |
| Exit | Validated original browsing context, or Showroom filtered to current app |
| Full screen | Reuse existing immersive/embed capability if available; provide a reliable return path |

At ends of the canonical sequence, disable previous/next instead of surprising wraparound unless the existing site explicitly documents cyclic navigation. Show positions only if useful; calculate from available specimens, not a static count. If a style is absent for the chosen app, disable it or show unavailable in the selector; do not select a different style without the visitor's action.

Use native `<select>` for the 85 styles. A custom search combobox is unnecessary in this work. Use real `<a>` links with `aria-current="page"` for the four application destinations, not ARIA tabs unless the content actually changes in place within one page. Style selector should navigate on a deliberate selection, not on unrelated focus. For no-JS fallback, retain existing previous/next links, application links and monograph/return links; do not depend entirely on a select's change handler.

Use existing source/implementation destinations where present; do not create an inert `View source` control. Label the actual destination `Implementation guide` or `Source` accurately. If the guide is available only through the monograph, link there instead.

### 6.3. Scope and implementation

Prefer the existing shared specimen renderer/template. If some prototypes contain standalone HTML, identify the wrapper insertion point without rewriting their contents. Preserve the current embedding parameters and any existing iframe handshake. Do not introduce nested iframes solely for a navigation bar. All links must preserve the correct deployment base and safe return context.

Test embedded mode explicitly: no neutral outer shell repeated in a comparison pane; no duplicate footer/navigation; reset and app-specific controls remain present. For direct standalone mode retain application identity, semantics and a useful no-JS fallback preview.

### Acceptance

For each of six reference styles (Atompunk, Her, Nosedive, Memphis, ISOTYPE, Corporate Dystopian), navigate among all four app selections and back. Repeat with terminal and historic desktop specimens. Check first/last styles, app missing case, direct URL without context, return from filtered Showroom, comparison link and mobile wrapping. At a fixed viewport the specimen itself must not change style because of the neutral navigation.

## 7. Stage 06 — Visual-first monographs

### Why

A visitor entering a monograph has chosen a style. Their next question is usually what this style looks like in working software. The long historical article is important but must not be a prerequisite to accessing the exhibits. The verified Swiss Style document currently places the experience section after the editorial article in document order. Move it before the article, not simply above it using CSS visual reordering.

### 7.1. Required document order

```text
[ Existing compact publication masthead and navigation ]

Collection / Modernism / Swiss Style
Swiss Style                                     Historical movement
Modular grids, asymmetric composition, ...      Switzerland / 1950s–1960s

WORKING SPECIMENS
+-----------------+-----------------+-----------------+-----------------+
|                 |                 |                 |                 |
| Actual Pulse    | Actual Daily    | Actual Archive  | Actual System   |
| screenshot      | screenshot      | screenshot      | screenshot      |
+-----------------+-----------------+-----------------+-----------------+
  Pulse             The Daily         Archive           Design System
  Open specimen     Open specimen     Open specimen     Open reference

Compare this style    Components    Implementation guide (Markdown)
-----------------------------------------------------------------------
Contents                     Origins & context
Origins & context            [ existing editorial text and relevant refs ]
Philosophy                   ...
Visual grammar               Visual grammar
Interaction grammar          [ existing text, palette specimen ]
Digital translation          ...
Strengths & limitations      Do & do not
Do & do not                  [ existing table ]
References                   ...
                             Visual DNA (assessment)
                             Related languages
                             References & further reading
-----------------------------------------------------------------------
[ Existing footer ]
```

Use the existing page content. Do not invent historical facts, a new classification or new palette values. The upper block should consist of the name, one factual description, classification and reference period. A longer introductory paragraph may appear immediately before Origins or be retained under an explicit Introduction heading. Do not repeat the same sentence as subtitle, intro and specimen caption.

### 7.2. Specimen gallery and editorial column

The four previews are real links; a screenshot and its name should form one focusable link. Do not add three separate adjacent links all pointing at the same specimen. Distinguish the Design System caption from a working application. Use accessible alternative text such as `Pulse implemented in Swiss Style`; avoid repeating every visible label in the image. All screenshots use the capture contract in stage 08. If a preview is missing, show a text link and a factual `Preview unavailable` label. Do not fabricate a thumbnail.

Layout at desktop: four equal columns, 16–20px gaps, aligned captions. At 768–1199px use two or four columns depending on minimum card width (240px); below 768px use two columns when each is at least 150px, otherwise one. Keep the image links outside the narrow prose measure. For the article use a narrow contents rail (180–220px) and a 70ch reading column. Related references or diagrams can span the article column and may be wider if they are legible. Remove the contents rail on small screens; a compact native disclosure can expose existing section anchors. Do not use a sticky contents rail if it cannot fit the viewport or would obscure focus.

```css
.monograph .specimen-plates {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 20px;
}
.monograph .specimen-plates img {
  display: block;
  width: 100%; aspect-ratio: 8 / 5; object-fit: contain;
}
.monograph .article-layout {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: clamp(24px, 4vw, 64px);
  align-items: start;
}
.monograph .article-copy { max-width: 70ch; min-width: 0; }
@media (max-width: 900px) {
  .monograph .article-layout { grid-template-columns: minmax(0, 1fr); }
}
```

The existing live Pulse preview, if retained, should follow the four static previews or be activated only when requested. Do not load four live iframes plus another live preview on each monograph. Preserve the existing live preview and full-screen destination where useful; a click-to-load presentation is sufficient, not a new viewer framework.

### 7.3. Editorial ordering and metadata

Move classification, family, period and actual revision date into the top metadata block. Display a compact definition list rather than another card. Keep Visual DNA further down, after the visual and interaction grammar. The palette belongs next to the relevant visual analysis, not a competing hero. Keep source/implementation notes clearly labelled and separate from the public narrative. Remove language addressed to a coding agent, references to an uploaded HTML file, and internal ticket identifiers from public article prose. Preserve credits, source URLs and the original meaning of historical statements.

Use the existing comparison route with the current style on the left. When there is already a documented related-style comparison, use that existing destination; otherwise preserve the current default. Do not hardcode a new arbitrary recommendation engine. Related styles should retain their existing explanations and not imply historical influence when the relationship is merely visual similarity.

### Acceptance

- Four real specimen destinations (or honest availability states) appear before the long article in visual and DOM order.
- The first screen at 1440 × 900 includes the title, metadata and useful specimen content without a promotional hero.
- All existing article sections, references, palette data and implementation links remain reachable.
- The title and subtitle use the compact secondary-page rules, and the same canonical name appears in navigation and search.
- Direct section anchors, browser Back, keyboard traversal and mobile reading work.
- The template change applies to the complete collection using the existing generation or shared rendering mechanism; no hand-authored divergent template for each style.

## 8. Stage 07 — Comparison workspace

### Why

Compare is the most distinctive functional part of Interfaces. The current controls are useful but too many are competing for attention. The workspace must prioritise choosing and viewing two specimens, with inspection and experimentation available but secondary.

### 8.1. Required hierarchy and copy

```text
DESKTOP (near-full viewport width)
+--------------------------------------------------------------------------+
| Interfaces / Compare                           Collection  Showroom ...  |
+--------------------------------------------------------------------------+
| Compare                                           Copy comparison link   |
| [ Application v ]     [ Left style v ]       [ Right style v ]          |
| [ Viewport v ] [ Scenario v ] [x] Synchronise actions  Swap   Reset       |
| Display: [ Both ] [ Left ] [ Right ]                                      |
+------------------------------------+-------------------------------------+
| Memphis Design          Open       | ISOTYPE                      Open  |
|                                    |                                     |
|            LIVE SPECIMEN           |           LIVE SPECIMEN             |
|                                    |                                     |
+------------------------------------+-------------------------------------+
| > Advanced inspection                                                    |
+--------------------------------------------------------------------------+
```

The workspace uses the full available width with 12–24px gutters. The primary three selects are always visible, in the first functional row. The second row contains existing viewport, scenario, synchronise, swap and reset controls. Keep the existing Both/Left/Right display control, place it adjacent to the panes, and reuse it for mobile. Put Copy comparison link beside the title or in the secondary toolbar. Use clear labels, not icon-only actions. Avoid repeating a large masthead, a large page heading and another large toolbar above the specimens. Keep the existing Compare subtitle if needed, but one sentence maximum: `Compare two designs using the same application and data.`

Use a native `<details>` element with the summary `Advanced inspection` (or existing disclosure) for grid overlay and left accent experimentation. This preserves current functionality and reduces visual load. The open panel must include Restore token and Export CSS token as they exist today. Keep the existing contrast warning adjacent to the experiment. Collapsing the panel does not implicitly discard an active experiment; show a concise `Experiment active` text when applicable and allow a deliberate restore. Do not introduce new export formats, additional colour controls or a general design-token editor.

### 8.2. Responsive viewing and viewport contract

```text
MOBILE / narrow tablet
Compare                  Copy link
Application [ Pulse         v ]
Left style  [ Memphis       v ]
Right style [ ISOTYPE       v ]
Viewport [ ... ]   Scenario [ ... ]
Synchronise [x]   Swap   Reset
Display [ Left | Right ]
-----------------------------------
Memphis Design               Open
[ actual live specimen            ]
-----------------------------------
> Advanced inspection
```

At widths below 900px default to one visible pane using the existing Left/Right control. Do not silently disable the other specimen's state. Preserve both frame instances after initialisation if the current architecture supports it; hiding a pane must not reload it or lose its state. Keep keyboard focus out of hidden panes (`hidden` or equivalent). On a wider viewport restore the user's last explicit display preference rather than forcing Both on every resize. If Both remains explicitly available on mobile, document that it may require a wide scrollable stage; the default should be usable without horizontal page overflow.

Distinguish physical pane width from the specimen's simulated CSS viewport. An iframe at `width: 100%` automatically uses its actual content width; it does not simulate a desktop simply because its contents are visually zoomed. Inspect the existing viewport mechanism first. Preserve its supported presets and names. If a fixed-width simulation is already used, maintain equal logical widths on both sides, fit the presentation to each pane if needed, and label the actual viewport width. Offer existing single-pane mode or direct Open links for readable inspection rather than scaling a live desktop interface down to inaccessible controls. Never alter specimen breakpoints to make a comparison frame look better. Avoid nested vertical scroll where possible, but retain iframe scrolling if content exceeds the stage; do not clip controls. Use the existing resize messaging if it is reliable.

Conceptual CSS for the surrounding stage only:

```css
.compare-stage {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}
.compare-stage .pane { min-width: 0; }
.compare-stage iframe { display: block; border: 0; max-width: none; }
.compare-stage[data-display="left"],
.compare-stage[data-display="right"] { grid-template-columns: minmax(0, 1fr); }
.compare-stage[data-display="left"] .pane-right,
.compare-stage[data-display="right"] .pane-left { display: none; }
```

The actual sizing of the iframe must respect the verified existing viewport simulation contract. Do not blindly add `width:100%` if the intended logical viewport is a fixed width.

### 8.3. Preserve the comparison protocol

The current comparison page explains that synchronisation forwards subsequent actions, reset starts both specimens from the same state, and scenarios apply equivalent actions to both sides. Preserve this distinction. Turning synchronisation on must not claim to make previously divergent states identical. Keep an unobtrusive explanation near the checkbox: `Synchronisation forwards subsequent actions. Reset both specimens to start from the same state.`

Audit the existing message protocol before changes. Reuse its exact event names and payload shape, rather than inventing a second protocol. The following is a behavioural contract:

```text
Host                                   Left frame          Right frame
 |-- initialise / wait until ready -------->|                    |
 |-- initialise / wait until ready ----------------------------->|
 |<------------------------ ready ----------|                    |
 |<----------------------------------------------- ready --------|
 |-- apply current scenario ---------------->|------------------->|
 |                                          |                    |
 |<-- valid user action --------------------|                    |
 |-- forward once if sync enabled ------------------------------>|
 |   (do not echo remote-applied action back into origin)         |
 |                                          |                    |
 |-- reset both to canonical baseline ------>|------------------->|
```

Validation requirements: accept messages only from the actual current iframe `contentWindow` and expected origin; validate message shape, known operation, supported app and allowed payload values. If an iframe is replaced after a style change, ignore stale messages from its previous instance. Use the established readiness mechanism before applying a scenario or forwarding actions. Suppress loops using the existing protocol's source/remote flag or a unique operation identifier if necessary. Do not use raw DOM clicks across frames as synchronisation: different styles have different controls for the same domain action. If an operation is unsupported on one side, communicate that fact without pretending it succeeded. Preserve existing static-host security assumptions; localhost and production should be tested separately. Do not use wildcard origins unnecessarily.

Swap should preserve left/right selection semantics and existing documented state behaviour; if the current implementation reloads frames on swap, make the reset behaviour explicit rather than silently claiming to preserve in-memory state. Do not change the app's fixtures or invent different data for the comparison. Reset, scenario selection and the accent experiment should retain their currently documented scope. In particular Restore token restores the left accent, not the domain data. Copy comparison link must encode the current supported configuration and provide feedback only when copying actually succeeds; if clipboard access is unavailable, expose a selectable URL using existing fallback conventions.

### Acceptance

- Load a direct comparison URL, change left and right styles independently, swap sides and reload.
- On Pulse, switch °C/°F, reporting period and travel notice while synchronisation is on; both implementations reflect equivalent actions. Repeat with sync off; only the initiating frame changes. Turn sync on after divergence; no implicit retrospective synchronisation; Reset restores both.
- Apply every supported existing scenario to two distinct styles. Test scenario after changing a style and after a frame finishes loading slowly.
- Inspect grid overlay and left accent changes; the other pane and canonical assets remain unchanged. Restore and CSS export still work.
- Test single-pane modes, mobile orientation change and keyboard focus; hidden pane remains excluded from the focus order.
- Verify no duplicate navigation, cropped bottom controls, recursive message loops or stale-frame errors. Repeat on the three applications and Design System, according to their verified capabilities.

## 9. Stage 08 — Preview capture contract

### Why

The contact sheet can only communicate differences between styles if screenshots represent comparable conditions. Earlier previews showed repeated navigation, outdated counters and cropped content. This stage establishes consistent evidence of the actual implementation, not illustrations of what it might look like.

### 9.1. Canonical capture

Use the existing screenshot generation process if present. Define one common logical desktop viewport (recommended 1280 × 800 CSS px) and capture each specimen in its existing clean/embed mode, using the same default fixture and baseline state. Use 1× or 2× device scale consistently. Wait for the DOM, local fonts and assets, plus the specimen's own readiness signal; do not rely solely on an arbitrary fixed timeout. Disable animation for deterministic captures via `prefers-reduced-motion` or existing capture settings. Do not use network-idle as the only readiness condition. Preserve a specimen's intentional physical enclosure, application header, material texture and legitimate controls. Remove only publication navigation, simulation counters belonging to the outer shell and repeated outer chrome. Capture must not modify the canonical application layout.

Store one clean image per available app/style pair. Reuse current asset paths where practical; do not break references to PNG previews. If existing paths are retained, regenerate their contents and let cache behaviour follow the existing release process. Use a derivative image size around 800 × 500 for catalogue thumbnails; higher-resolution assets can be used for larger gallery previews. Maintain consistent aspect ratio and use `object-fit: contain`, never `cover` on an interface screenshot. If a specimen is inherently taller, keep the reference viewport screenshot for comparison and make the full actual specimen directly accessible. Do not squeeze a full page vertically into a tiny thumbnail or claim that a viewport capture shows the complete application. For tall and historically fixed-resolution designs, document the exception and choose the same meaningful initial state. Full-page captures are optional documentation assets, not an additional homepage feature.

```text
Source specimen (canonical default state)
  -> existing clean/embed mode at 1280 x 800 CSS px
  -> wait for readiness and fonts; freeze deterministic motion
  -> screenshot the reference viewport
  -> optimise existing preview format / size
  -> validate image exists and is not blank
  -> update shared manifest or reuse stable existing path
  -> use the same asset in Showroom, monograph and homepage
```

A screenshot is not an interactive embed. On the homepage and browsing grids use real image links or the existing comparison preview implementation, not dozens of iframes. Preserve the existing homepage style selector and comparison interaction; it should update the correct static image and live destinations together. Only Compare and activated live previews need live frames.

### 9.2. Asset handling and performance

Add explicit image `width`/`height` matching the actual file's aspect ratio. Use `loading="lazy"` for offscreen thumbnails; first visible images may load eagerly. Use existing optimized formats when supported; no new mandatory CDN or image service. Do not embed large base64 images in catalogue HTML. Keep the textual fallback and alt text. If image optimization would degrade small type or CRT texture, prefer legibility over a rigid byte cap. Suggested target for typical 800 × 500 thumbnails: under 150–250 KB where achievable without visible degradation; record outliers. Do not generate an empty placeholder image just to satisfy an asset-count test.

```html
<a href="showroom/pulse-memphis.html" class="specimen-link">
  <img src="assets/previews/pulse-memphis.png" width="800" height="500"
       loading="lazy" decoding="async" alt="Pulse implemented in Memphis Design">
  <span>Memphis Design</span>
</a>
```

Use the actual image dimensions; the example is not evidence that every existing file is 800 × 500. Avoid duplicating accessible names: if adjacent visible text fully describes the same link, an empty image alt may be appropriate. If the image conveys important extra information, describe that information concisely.

### Acceptance

Regenerate a sample spanning six recently redesigned specimens, a classic desktop, a terminal, and the three reference applications before running the full inventory. Review images as a contact sheet at actual displayed size. Verify that every image matches its link, style, fixture and app; text is not arbitrarily cropped; no publication chrome or stale ordinal appears; no blank frame or loading screen was captured. Verify all available preview paths and report exceptions. Use screenshots taken from the deployed implementation or the exact build candidate, not an earlier standalone prototype.

## 10. Stage 09 — Showroom, Collection and auxiliary pages

### 10.1. Showroom: visual discovery first

**Why:** The showroom already exposes all four specimen types and a contact sheet. Add only a presentation-density toggle and reuse existing taxonomy filters. This gives rapid scanning and closer inspection without creating a different page or another data model.

```text
Showroom                                  Components
Choose an application to browse its design interpretations.
[ Pulse ] [ The Daily ] [ Archive ] [ Design System ]
[ Search styles...           ] [ Collection v ]  [ Gallery | Contact sheet ]
85 interpretations                                             Clear filters
--------------------------------------------------------------------------
[ actual preview ]    [ actual preview ]    [ actual preview ]
Swiss Style           Memphis Design        ISOTYPE
Compare               Compare               Compare
...
```

Use the current application tab logic and existing search/filtering. Add `Collection` selection from the canonical existing taxonomy; all options are real collections, with `All collections` as default. The current application remains selected when filtering, and the filter remains selected when switching applications. A single shared results pipeline should handle app availability, text search, collection filter and view density. Do not build four unrelated filtered catalogues. Preserve static links and useful content without JavaScript; enhance the existing markup where possible.

Two modes:

| View | Desktop grid | Caption | Purpose |
|---|---|---|---|
| Gallery | 3 columns at 1280–1600px; 2 below 1000px | name, compare link, optional existing metadata | assess composition |
| Contact sheet | 5–6 columns at wide desktop; 3–4 at tablet | name, compact compare link | scan many styles |

Use the currently existing contact sheet as the default to avoid surprising returning users unless the existing implementation already has a density preference. Below 600px use one gallery column or two contact columns when each remains at least 140px wide. Both modes show exactly the same filtered set and order. The screenshot and style title form one link to the specimen. Remove a redundant adjacent Open link if it targets the same destination; retain Compare as the distinct secondary action. Do not make the entire card clickable if it contains another link. Do not use a hover-only compare action. Keep gallery and contact sheet as button choices with an accessible pressed state; no extra route is needed.

```css
.showroom .results { display: grid; gap: 24px 16px; }
.showroom .results[data-view="gallery"] {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
}
.showroom .results[data-view="contact"] {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 215px), 1fr));
  gap: 16px 12px;
}
@media (max-width: 600px) {
  .showroom .results[data-view="contact"] {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr));
  }
}
```

Treat the CSS as a starting point: cap columns if the existing width produces too many small images. The default sorting should retain existing curated order. No sorting options invented solely for the showroom. Result count shows the actual matching and available entries (`12 of 85 styles`), not a hardcoded count. If none match, show `No styles match these filters.` followed by an existing Clear filters action. Clear filters must preserve the current application and density view. Add a polite status update for screen readers. Do not announce every card when filtering.

### 10.2. Collection: editorial catalogue, progressive disclosure

**Why:** The catalogue supports richer filtering than the showroom, but it exposes many controls before any result is visible. The collection should help users understand a style and its historical classification rather than duplicate the application browser.

```text
Collection                                         85 styles
Browse styles by family, collection or visual characteristics.
Thematic collections · Timeline · Components · Visual DNA
[ Search styles...          ] [ Family v ] [ Collection v ] [ Sort v ]
> Advanced filters (2 active)                       Random style / Clear
--------------------------------------------------------------------------
[ Preview ]           [ Preview ]           [ Preview ]
Swiss Style           Memphis Design        ISOTYPE
Historical movement   ...                   ...
One factual line      One factual line      One factual line
```

Keep existing search, family, density, thematic collection, sorting, presets and Visual DNA dimensions. Primary row: search, family, collection and sort. Place density, presets and Visual DNA filters in a native disclosure labelled `Advanced filters`. If a deep link contains active advanced filters, open the panel initially or display a clear active count; the visitor must never be unaware of why results are missing. Keep `Random style` as a secondary action with its existing behaviour, not a promotional button. Place Clear filters near the active filter summary. Reset must restore actual defaults and update URL state. Do not add a new taxonomy or speculative scoring model as part of this layout change.

Move the Visual DNA matrix below the catalogue and keep it reachable through its existing anchor. Preserve its current methodology/rubric and note that assessment concerns implementations, not objective measurements of historical movements. The live Swiss monograph now explicitly describes version 2 assessment scores; do not overwrite this work with the earlier suggestion of five-level ratings unless a separate editorial project authorises it. For unassessed data, show unknown as unknown, not zero. Use the existing rubric and canonical values everywhere. Retain the matrix as a semantic table with row/column headers and its own horizontal scrolling container if needed; the entire page must not overflow on mobile.

Cards lead to monographs, not to an arbitrary application. Use the current factual description, canonical classification and period where available. Do not reproduce an entire monograph in each card. If the collection uses historical plates as its primary thumbnails, keep those as clearly labelled historical/analytical material; the showroom uses actual application screenshots. Do not confuse these two image types.

### 10.3. Thematic collections: curated entry points

Use existing collection names, editorial descriptions and membership. Each section shows its existing representative selection (three or four examples maximum in the initial visual row), a count derived from membership, and a link into the Collection with its collection filter already selected. Provide a secondary link to the Showroom with the same collection filter and its default app. If the page currently includes a full inventory, retain it as a compact text list or disclosure rather than repeating the entire visual catalogue eight times. The user can reach every entry through the filtered catalogue. Do not create new thematic groupings merely to fill a row. Do not remove any existing entry from its actual collection.

### 10.4. Components vs Design System

Keep these distinct. On Components, reuse the existing control selector and style filters; explain with the exact sentence `Compare the same control across different styles.` Link to the Design System showroom selection (`showroom.html?app=system`) for visitors who want all controls in one style. In the Design System specimen navigation, include the existing Components cross-style destination. When a supported component parameter already exists, preserve it in the link; otherwise link to the Components page without pretending to preselect an unsupported control. Use the same neutral navigation shell as the other specimens. Do not add a second component gallery within the monograph.

### 10.5. Timeline

Preserve the current content and reference periods, but separate historical dating from inspiration and original-study creation. Group entries by the existing documented date or period. Do not turn a speculative aesthetic's reference period into its date of invention. Present undated entries as `Reference period not established` or the existing accurate label; do not invent dates. A film study may use its documented release year as source context. Original studies use actual publication or revision dates only when recorded. Keep the timeline as an accessible ordered document; no new interactive graph or animation. Each entry links to its canonical monograph and inherits its concise description. Reuse existing timeline controls if present; no new date filter is required.

### 10.6. Search and About

Search results should clearly identify type (Style, Application specimen, Journal article, Design System, where already indexed). Use canonical names and existing aliases. For example, an existing alias for International Typographic Style should lead to Swiss Style; the term `Her` should not match irrelevant strings merely because it is a substring of them. Preserve the search engine and improve the index only where metadata is missing or outdated. Keep query in URL if already supported or using the navigation contract. No AI search, recommendation engine or new service. Handle no results with a plain message and a route to browse the collection.

About is the authoritative explanation of the distinction between styles, applications, design systems and component comparisons. Correct stale counts and terminology using the shared source. Explain the current Visual DNA methodology without exaggerating its scientific status. Retain licensing information, attribution and the static architecture description. Do not publish unverified claims about all specimens passing accessibility or performance tests.

### Acceptance

- Showroom has two densities for identical filtered results, and one existing application selection mechanism.
- Collection advanced filters remain usable, shareable where supported, and clearly active when collapsed.
- Thematic collection links carry the correct existing taxonomy ID into the destination.
- Components and Design System link to one another without conflating their purpose.
- Timeline and search use consistent metadata and never invent dates or aliases.
- At 320, 390, 768, 1024 and 1440px, the shell is readable; image grids and filter controls wrap; matrix overflow stays local.

## 11. Stage 10 — Homepage curation and Journal relationships

### 11.1. Homepage: no new feature development

The homepage structure from the earlier specification is retained. It already begins with two Pulse previews, then application links, six featured styles and Journal. Do not introduce the previous Study Table or Study Tray concept, a new collection picker, a new scenario control, a second comparison tool or additional state machinery on this page.

```text
[ Compact masthead ]
01 / Working interfaces                            Open showroom
Pulse
A personal dashboard. The same fictional data in two design languages.
[ Existing left style selector ]              Compare in laboratory
[ Actual preview A              ] [ Actual preview B              ]
  Style A / Open                  Style B / Open
02 / Applications
  Pulse          The Daily        Archive        Design System
03 / From the collection
  [ Six existing featured slots, deliberately curated ]
04 / Journal
  [ Existing article links and summaries ]
[ Existing footer ]
```

Update the existing default comparison to a more instructive contrast, preferably Her vs ISOTYPE or Swiss Style vs Atompunk, after verifying the current deployed specimens. Make both defaults explicit in existing configuration. If only the left style is selectable, preserve that interface; the fixed right style should be accurately named and the comparison link must encode both sides or use the verified matching default. The selected left style, preview, caption, Open link and Compare link must always agree. If the selected left style matches the fixed right style, use the existing behaviour and allow a same-style comparison rather than silently changing the selected right style. A stronger initial contrast is curation, not a feature.

Replace the six featured styles with the strongest current implementations across genuinely distinct families. A suggested first selection is Atompunk, Her, Nosedive, Memphis, ISOTYPE and Corporate Dystopian. Use it only after confirming the corresponding revisions are deployed and all previews match. If an item is not yet revised or lacks a trustworthy preview, retain the strongest existing alternative. Do not label prototypes as published. Reuse existing feature slots and metadata. No new section, daily randomisation, carousel or revision feed. Maintain the restrained headline and short factual captions. Update these six choices manually when there is a good editorial reason, not on a timer.

### 11.2. Journal: turn existing articles into documented comparative studies

The journal becomes valuable when the reader can inspect the evidence. Edit existing articles to reference the site's actual specimens and the specific design decisions they illustrate. Do not automatically rewrite every article or manufacture historical claims to justify a comparison. Preserve the current articles and URLs. If a proposed comparison cannot be supported by the actual implementations, leave it out or describe it as a future study in private notes.

For an existing article about grids, a possible structure is:

```text
Grids and visual hierarchy
[ existing argument and introduction ]

[ Swiss Style / Pulse ]       [ Memphis Design / Pulse ]
Caption: observed alignment   Caption: observed composition
[ Open specimen ]             [ Open specimen ]
Compare Swiss Style and Memphis Design -> existing laboratory route

[ Analysis: what changes, what remains fixed, evidence and limitations ]
[ Original references and related monographs ]
```

Use actual captures from the shared preview contract and descriptive captions. The comparison link must select both styles and the same application. Do not compare different fixtures or scenarios and attribute the result to style alone. If a specific scenario is mentioned, verify both specimens support it and the URL can restore it; otherwise explain how to choose it manually using the existing controls. Use an existing supported default if no scenario parameter exists. Maintain a readable article measure and allow paired images to extend across a wider visual plate. No embedded live frame in every paragraph. Cite original sources when discussing historical movements or fictional production design. Distinguish observed behaviour of Interfaces specimens from broader design history.

Example direct comparison topics for editorial work (not mandatory new articles): ISOTYPE vs Swiss Style for numerical representation, Memphis vs Swiss Style for composition, Her vs Corporate Dystopian for information vocabulary, Atompunk vs Nosedive for materiality. These are starting points, not factual assessments of every implementation. Record actual differences through visual review.

### 11.3. Revision information

Reuse existing revision fields in monographs. Display the actual last revised date near classification and period where present. Keep notes concise and factual, e.g. `Revised: quantitative pictograms and scale legend.` Do not assign arbitrary semantic versions, claim a full style redesign when only Pulse changed, or publish a date for an unimplemented change. If revision data is per specimen, label the scope accurately. No public changelog system or new timeline route is required. Do not replace source control history with manually invented release numbers.

### Acceptance

The homepage still has the same sections and interactions, and its visual content represents the best verified current work. All cards, previews and comparison links match their labels. At least the existing grid and card articles contain useful concrete references to available specimens where editorially relevant; any new claims are supported. Revision metadata is consistent and scoped. No promotional slogans or filler were reintroduced.

## 12. Stage 11 — Test, document and release

### 12.1. Automated checks

Use the existing testing setup. If there is no browser automation setup, use a small local script or existing CI facilities for the static checks; browser tests can be run with an existing Playwright setup or manually if none exists. Do not introduce a production runtime dependency just for testing. Record commands and actual results. Do not mark checks as passed merely because a screenshot looks right.

| Test | Expected result |
|---|---|
| Catalogue validation | Unique style/app IDs; valid taxonomy; correct classification, paths and counts |
| Internal link scan | Existing public URLs retained; all generated destinations and image paths exist |
| Direct URL / reload | Selection and shareable filters restored, invalid values handled |
| History traversal | Back/Forward restores discrete navigation choices and browse context |
| No JavaScript | Main publication pages expose useful content and real links; specimens expose existing fallback |
| Storage disabled | Browse, direct links and compare remain usable without session storage |
| Specimen axis switching | Change style keeps app; change app keeps style; return path remains valid |
| Embed isolation | No duplicate outer shell; no global CSS leakage; all supported controls usable |
| Compare actions | Native actions, scenario, sync, reset, swap and inspection work as before |
| Clipboard failure | No false success; selectable fallback URL if applicable |
| Preview inventory | Actual captures, nonblank, correct app/style, correct dimensions |
| Accessibility | Keyboard focus visible, meaningful labels, no focus in hidden panes, no keyboard trap |
| Responsive | Shell width within viewport; filters wrap; text and controls remain readable |
| Performance | No mass live iframe loading in catalogues; stable image dimensions and lazy loading |

### 12.2. Browser acceptance journeys

Test Chromium and Firefox, and WebKit/Safari if available, at least at 390 × 844 and 1440 × 900. Additional layout checks at 320, 768, 1024 and 1600 CSS px. Do not claim a browser or viewport was tested unless actually tested. Use representative designs including terminal UI and unusual physical shells, not just mainstream examples.

**Journey A — discover by style:** Homepage → Memphis monograph → Archive → Design System → style notes → Compare. Check current style stays Memphis; the correct app is carried into Compare; use Back repeatedly. Confirm the document titles and selected controls match the actual routes.

**Journey B — discover by application:** Showroom → Archive → existing thematic collection filter → a historic desktop specimen (e.g. NeXTSTEP, using its real ID) → switch app → compare → explicit Return to showroom. Confirm original filter, app and item position are retained. Also test the ordinary browser Back button, not only the explicit link.

**Journey C — compare:** Direct comparison link with Pulse and two visually dissimilar styles. Change scenario, synchronise on/off, toggle temperature units, reporting period and notice, swap, reset, test both/single-pane view, open Advanced inspection, apply and restore accent, export existing CSS token, copy link and open in a fresh tab. Confirm configuration, not arbitrary local specimen state, is restored. Repeat supported operations for The Daily, Archive and Design System.

**Journey D — search and editorial:** Search for a verified style alias → canonical monograph → four correct specimen links → existing Markdown implementation guidance. Open an existing Journal article → paired previews → preconfigured Compare → Back to article. Test heading anchors and keyboard focus.

**Journey E — failure cases:** invalid style ID, unsupported operation, missing preview, empty filters, blocked storage, clipboard unavailable, slow frame, direct specimen with no return context, unsupported viewport parameter. All must have a clear fallback; no uncaught errors, invisible controls or misleading success indications.

### 12.3. Visual review checklist

- Masthead retains existing editorial character; secondary pages have restrained titles and no large mission statement.
- Showroom previews display the actual specimen, not generic poster art or repeated publication navigation.
- All screenshots at comparable logical viewports use the same fixture state and correct labels.
- The neutral specimen shell stays neutral in every style; its CSS does not recolour, resize or flatten the application interiors.
- Monograph upper section prioritises the four specimen destinations, with the editorial prose readable below.
- Compare uses the full available width; controls do not dominate the workspace and mobile panes are individually usable.
- The site's background, type and rules remain consistent; no new rounded-card aesthetic or decorative gradients are introduced into the publication shell.
- Disabled, empty, error and focused states are as deliberate as ideal screenshots.

Use the existing visual regression process if one exists. Compare screenshots of the application interiors at identical logical viewport dimensions with the baseline. Do not count changes caused only by a different viewport as a styling regression. Review legitimate changes separately from accidental differences.

### 12.4. Documentation changes

Update existing documents in place, avoiding multiple contradictory specification files. `docs/design.md` should describe the three page modes, neutral navigation shell, compact heading rules and preview contract. `docs/goals.md` should clarify continuous exploration between the two axes and the distinction between application specimens and design systems. Update the existing architecture documentation with actual metadata source, URL parameter names, route resolver, embed protocol and storage policy. Document actual test commands and results in the testing notes. Update editorial guidelines to require factual captions, historically accurate classification and real specimen comparisons.

Add a short, enforceable section to `AGENTS.md`:

```markdown
## Publication architecture and navigation

- Preserve existing public routes and canonical style/app IDs.
- Use the existing catalogue and application registry for all metadata, counts,
  navigation destinations and availability checks.
- Changing a specimen's style preserves its application; changing application
  preserves its style. Keep validated browsing context across navigation.
- Keep publication and specimen CSS isolated. Use the neutral specimen shell
  in standalone views and the existing clean mode inside comparison panes.
- Use real screenshots from a consistent viewport and default fixture state.
- Keep primary controls visible and advanced controls progressively disclosed.
- Keep homepage scope limited to its existing sections and controls.
- Do not add frameworks, services, accounts, speculative metadata or new
  features to solve layout or copy problems.
- Test existing application tasks and synchronisation before declaring a change
  complete. Report untested capabilities and known limitations explicitly.
```

Adjust this text to actual implementation names; do not paste obsolete conceptual filenames into the repository. The aim is to prevent regression, not to enlarge documentation unnecessarily.

### 12.5. Definition of done

The project is ready for release when the existing static build/deployment works, URLs remain stable, the metadata and screenshot inventories validate, representative workflows pass, and the visual shell improvements apply across the collection. All deviations from this specification must be documented with concrete reasons. If a particular advanced control or embed mode is unsupported in the existing code, preserve its actual capabilities and report the gap rather than inventing a working replacement or blocking unrelated improvements.

A useful completion report should be short:

```text
Stages completed:
Actual files changed:
Existing routes/URL contracts preserved:
Browser tests executed (with viewport and result):
Preview inventory and exceptions:
Known limitations or skipped tests:
Documentation updated:
```

Do not publish test results or performance numbers without measuring them. Do not present this guide itself as evidence that any code has been changed or tested.

## 13. Implementation references

These are references for the mechanisms specified here, not a request to adopt another project's entire architecture or visual style.

| Reference | Use |
|---|---|
| [MDN — History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) | Discrete navigation state and history traversal |
| [MDN — URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) | Validated query encoding and decoding |
| [MDN — Window.postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) | Existing cross-frame communication security |
| [MDN — details](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details) | Native advanced-filter and inspection disclosures |
| [MDN — Lazy loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading) | Image loading and preview performance |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility acceptance requirements |
| [Playwright — screenshots](https://playwright.dev/docs/screenshots) | Deterministic local capture where tooling is available |
| [Fonts In Use](https://fontsinuse.com/) | Relationships between visual artefacts and editorial categories |
| [Letterform Archive](https://letterformarchive.org/online-archive/) | Visual collection discovery |
| [Web Design Museum](https://www.webdesignmuseum.org/) | Historical browsing and direct access to artefacts |
| [Cooper Hewitt Collection](https://collection.cooperhewitt.org/) | Metadata and object-oriented navigation |
| [Storybook](https://storybook.js.org/) | Distinction between documentation and interactive components; not a new dependency |
| [Sci-Fi Interfaces](https://scifiinterfaces.com/) | Evidence-based critical analysis of actual screen designs |

The external documentation links are implementation references; no external runtime access is required by the website. The live routes in section 0 were checked during this review; the external references are provided for further consultation, not as claims of exhaustive independent usability audits.

## 14. Final priority rule

If there is a conflict between a cosmetic enhancement and continuity of navigation, choose continuity. If a new control requires a new architecture, reuse the existing control. If a specimen needs a visual redesign, schedule it separately from this work. The desired result is not more pages, more features or a different technology stack: it is fewer interruptions between discovery, experience, comparison and understanding.
