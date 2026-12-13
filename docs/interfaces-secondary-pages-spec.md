# Interfaces — Secondary page header and editorial copy specification

**Status:** implementation-ready recommendation · 8 December 2026  
**Scope:** existing public editorial pages, shared navigation, catalogue labels, all 83 monograph headers and four journal articles.  
**Target:** https://interfaces.apps.jbl2024.com/  
**Language:** English (British spelling).  
**Constraints:** static HTML/CSS/JavaScript; no new features, dependencies, routes, data model or migration. Do not redesign any of the 249 application specimens in this change.

## 1. Findings and evidence

The supplied screenshot of the Collection page shows a substantial masthead followed by a second, almost equally dominant display headline, a three-line serif introduction and another horizontal rule. The search and filtering controls only start close to the bottom of the captured viewport. The screenshot is 2048 × 891 image pixels; the actual CSS viewport and zoom are not known. These are visual observations, not measured CSS values.

The main problem is not the serif font. It is the use of a magazine-cover hierarchy for every index and utility page. The masthead already establishes the identity. Secondary headings should orient the visitor and then get out of the way.

The deployed text confirms that the pattern recurs: abstract headings, duplicate category labels, repeated catalogue counts, and introductory prose that delays the controls. The collection, showroom, comparison laboratory, journal, search, thematic collections, timeline, component catalogue and about page were retrieved. All 83 catalogue entries and the inventory of 249 application links were inspected through the catalogue/showroom indexes; selected monographs and all four journal articles were also opened individually. The exact current visual layout of every secondary route and the JavaScript-rendered specimens could not be verified using the text-only web reader. The screenshot is the authoritative visual evidence for Collection. The homepage returned by the reader appeared to contain an older revision; do not revert its recent implementation. The replacement style descriptions below are editorial recommendations for all 83 entries, not claims that every specimen was visually inspected. Validate style-specific claims against the existing monograph before publishing, particularly for original studies.

### Primary decisions

1. Keep the existing serif masthead and monochrome paper-like identity. Reduce the vertical rhythm of the shared shell if necessary, but do not change the homepage composition specified separately.
2. Replace display headings on secondary pages with compact, literal page titles. Use no decorative terminal punctuation in section names.
3. Remove redundant eyebrow labels (e.g. Collection / 01, Showroom / 02, Essays / 05). Keep genuine breadcrumbs, category labels and accession numbers where they carry information.
4. A subtitle is optional. When necessary it is one factual or instructional sentence in the existing UI sans-serif, not a second editorial headline. Remove it when the controls already explain the page.
5. Put the existing interactive controls immediately below the heading. The comparison tool, showroom and search should read as working tools, not editorial landing pages.
6. Replace catalogue aphorisms with short descriptions of observable design characteristics. Use the same descriptions wherever entries are repeated.
7. Keep the existing URLs, functionality, filters, state behaviour, taxonomy, references, fixtures and application design implementations unchanged.

## 2. Shared editorial shell

### 2.1 Hierarchy

The masthead is the only persistent display-sized typographic element. The H1 is a section label, not a second masthead. A monograph H1 or article title can be slightly larger than an index heading, but must remain subordinate to the publication identity. Do not globally resize all H1 elements; that would alter the visual languages of the embedded and standalone applications.

| Element | Desktop CSS size | Mobile CSS size | Line height | Typeface / weight |
|---|---:|---:|---:|---|
| Masthead wordmark | 48–56px | 38–42px | 0.95–1.05 | Existing masthead face / weight |
| Index H1 | 36px | 30px | 1.1 | Existing editorial serif / 500 or nearest available |
| Utility H1 | 32px | 28px | 1.15 | Existing editorial serif / 500 |
| Monograph H1 | 42px | 32px | 1.1 | Existing editorial serif / 500 |
| Article H1 | 44px max | 32px | 1.12 | Existing editorial serif / 500 |
| Section H2 | 24px | 22px | 1.2 | Existing serif / 500 |
| Index entry heading | 20px | 18px | 1.25 | Existing serif / 500 |
| Utility subsection H2 | 18px | 18px | 1.3 | Existing sans / 600 |
| Subtitle / helper | 15px | 14–15px | 1.45 | Existing sans / 400 |
| Breadcrumb / metadata | 12px | 12px | 1.4 | Existing mono or sans / 400 |
| Editorial body | 17px | 16px | 1.6 | Existing serif / 400 |
| Control label | 13–14px | 14px | 1.3 | Existing sans / 600 |

Sizes are in CSS pixels at the default root font size; use rem equivalents in production. Preserve user zoom and text resizing. The suggested font stack is the existing site stack, not a new font-loading requirement. If the repository already bundles Newsreader, IBM Plex Sans and IBM Plex Mono, reuse them; otherwise keep its current serif/sans/mono fonts. Do not add a Google Fonts network dependency. Optional design references (not a requirement to install): [Newsreader](https://fonts.google.com/specimen/Newsreader), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

### 2.2 Spacing and composition

- Retain the existing maximum site width and shared outer margins; if the desktop width is unbounded, cap editorial content at 1600px. Use 32px outer gutters on desktop, 24px tablet and 16px mobile (or existing equivalent).
- A compact shared masthead including navigation should normally occupy around 125–165px on desktop. Keep the wordmark left-aligned; align the existing collection statistics to its baseline on the right. Do not force this target when content wraps at mobile widths or zoom.
- If the top metadata line already states the edition, retain it as 12px metadata. Remove the repeated tagline wherever it remains. Use one single bottom rule under navigation, not a double rule plus another decorative rule.
- Space below nav: 24px desktop, 20px mobile. Header top/bottom padding: 0/16px. H1 to subtitle: 6px. Header to first controls or content: 16–20px. Major content section separation: 32px. Do not insert 40–64px of whitespace on both sides of a short header.
- Use the existing paper background and ink colours; reuse current CSS variables. Secondary text should have sufficient contrast; do not use low-contrast grey to create hierarchy. No new cards, background fills, icon badges, hero graphics or gradients.
- Heading and subtitle left aligned. Keep subtitle within approximately 75 characters per line (max 85ch on wide screens); do not impose the same narrow width on full-width controls, alternative views or the gallery.
- Utility control labels sit above controls, all aligned on the same baseline. Actions align to the bottom edge of inputs. Use consistent 40px minimum field heights, 12px horizontal gaps, 12px row gaps and natural wrapping. Use 44px controls on touch-oriented narrow layouts where feasible.
- Target: desktop index headers occupy about 70–95px including their lower spacing; utility headers without subtitles occupy about 50–65px. Exclude the masthead from these measurements. These are targets, not fixed-height boxes.

### 2.3 Shared layout wireframes

Desktop index (1440 × 900 reference viewport):

```text
┌───────────────────────────────────────────────────────────────────────┐
│ INDEPENDENT DESIGN PUBLICATION                     VOLUMES 01–08     │
├───────────────────────────────────────────────────────────────────────┤
│ Interfaces                    83 design languages · 249 specimens   │
├───────────────────────────────────────────────────────────────────────┤
│           Collection    Showroom    Compare    Journal    Search     │
└───────────────────────────────────────────────────────────────────────┘

  Collection                                      [optional metadata]
  Browse styles by family, collection or visual characteristics.

  Collections · Timeline · Components · Visual DNA
  [Search........] [Family v] [Density v] [Collection v] [Sort v]
  [existing filter actions / preset controls]
  [existing Visual DNA controls / results count]

  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
  │ actual specimen │  │ actual specimen │  │ actual specimen │
  └─────────────────┘  └─────────────────┘  └─────────────────┘
  Swiss Style          Newspaper Editorial  Neo-Brutalism
  Modular grids...     Columns and rules... Heavy outlines...
```

Mobile (390px reference width):

```text
┌────────────────────────────────┐
│ INDEPENDENT DESIGN PUBLICATION │
│ Interfaces                     │
│ 83 styles · 249 specimens      │
├────────────────────────────────┤
│ Collection Showroom Compare   │
│ Journal    Search              │
├────────────────────────────────┤
│ Collection                     │
│ Browse styles by family,       │
│ collection or visual features. │
│                                │
│ Collections · Timeline        │
│ Components · Visual DNA       │
│ [Search styles...............] │
│ [Family v]      [Density v]    │
│ [Collection v]  [Sort v]       │
│ [Clear filters] [Random style] │
│ ...existing DNA controls...    │
│ 83 styles                      │
│ ┌────────────────────────────┐ │
│ │ specimen                   │ │
│ └────────────────────────────┘ │
│ Swiss Style                    │
└────────────────────────────────┘
```

Existing mobile navigation may remain if it already wraps accessibly. Do not add a hamburger menu solely for this redesign.

### 2.4 CSS implementation example

Adapt selectors to existing markup; class names below are proposed, not claims about the deployed source. Apply to the publication shell only. Add a scoped body class if needed; do not affect `iframe` contents or standalone specimen stylesheets. Place rules after the existing editorial display-heading rule and remove conflicting declarations in the same scope rather than using `!important`.

```css
/* Use existing font and colour tokens where available. */
.publication {
  --heading-serif: Georgia, "Times New Roman", serif;
  --ui-sans: Arial, Helvetica, sans-serif;
  --muted-ink: #575750;
  --rule: #ceccc3;
  --ink: #1e1e1c;
}
/* The actual existing editorial font variables take precedence over these
   fallback examples. Do not replace the site's established masthead font. */
.publication .section-header {
  display: block;
  margin: 0 0 1.125rem;
  padding: 0 0 1rem;
  border-bottom: 1px solid var(--rule);
}
.publication .section-header h1 {
  font-family: var(--heading-serif);
  font-size: 2.25rem;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.025em;
  margin: 0;
  overflow-wrap: anywhere;
}
.publication .section-header--utility h1 { font-size: 2rem; }
.publication .section-header--utility {
  border-bottom: 0;
  padding-bottom: 0;
  margin-bottom: 1rem;
}
.publication .section-header .section-description {
  font: 400 .9375rem/1.45 var(--ui-sans);
  color: var(--muted-ink);
  max-inline-size: 85ch;
  margin: .375rem 0 0;
}
.publication .section-header .breadcrumb {
  margin: 0 0 .5rem;
  font-size: .75rem;
  line-height: 1.4;
}
.publication .section-header--monograph h1 { font-size: 2.625rem; }
.publication .section-header--article h1 { font-size: 2.75rem; }
.publication .section-header--article .section-description,
.publication .section-header--monograph .section-description {
  max-inline-size: 75ch;
}
.publication .control-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: .75rem;
}
.publication .control-row > * { min-inline-size: 0; }
.publication .control-row :is(input, select, button) {
  max-inline-size: 100%;
  min-block-size: 2.5rem;
  font-size: .875rem;
  box-sizing: border-box;
}
@media (max-width: 47.99rem) {
  .publication .section-header { margin-bottom: 1rem; padding-bottom: .75rem; }
  .publication .section-header h1 { font-size: 1.875rem; }
  .publication .section-header--utility h1 { font-size: 1.75rem; }
  .publication .section-header--article h1,
  .publication .section-header--monograph h1 { font-size: 2rem; }
  .publication .control-row { gap: .75rem; }
}
```

Use the existing main container to establish its padding; do not add a second nested outer gutter. If the header directly precedes an already bordered toolbar, remove its border to avoid duplicate rules. Preserve one H1 per page, logical H2/H3 nesting, existing `aria-current`, visible keyboard focus and the skip link.

Example markup for the Collection page:

```html
<main id="main-content">
  <header class="section-header">
    <h1>Collection</h1>
    <p class="section-description">Browse styles by family, collection or visual characteristics.</p>
  </header>
  <!-- Existing alternate-view links, filters and results. Keep their IDs,
       input names, event handlers, URL state and accessibility labels. -->
</main>
```

## 3. Exact page copy and layout instructions

The strings in this section are the intended replacement copy. A dash in the subtitle column means remove the visible subtitle element altogether; do not add an empty paragraph. Counts that change must use existing catalogue data/count output if available; otherwise preserve the existing correct count. Do not add new runtime counting infrastructure for this task.

| Existing route | New H1 | New subtitle | Header type |
|---|---|---|---|
| [styles.html](https://interfaces.apps.jbl2024.com/styles.html) | Collection | Browse styles by family, collection or visual characteristics. | Index |
| [showroom.html](https://interfaces.apps.jbl2024.com/showroom.html) | Showroom | Choose an application to browse its design interpretations. | Utility |
| [laboratory.html](https://interfaces.apps.jbl2024.com/laboratory.html) | Compare | Compare two designs using the same application and data. | Utility |
| [journal.html](https://interfaces.apps.jbl2024.com/journal.html) | Journal | Essays on graphic design, interface history and software. | Index |
| [search.html](https://interfaces.apps.jbl2024.com/search.html) | Search | — | Utility |
| [collections.html](https://interfaces.apps.jbl2024.com/collections.html) | Thematic collections | Eight collections grouped by design tradition, technology or theme. | Index |
| [timeline.html](https://interfaces.apps.jbl2024.com/timeline.html) | Timeline | Reference periods and approximate dates, not dates of invention. | Index |
| [specimens.html](https://interfaces.apps.jbl2024.com/specimens.html) | Components | Compare the same control across different design styles. | Utility |
| [about.html](https://interfaces.apps.jbl2024.com/about.html) | About Interfaces | A reference collection of design styles and working software. | Index |

The primary navigation remains Collection / Showroom / Compare / Journal / Search. The site should use **Collection** consistently, including any stale `Explore` labels. Thematic collections remains the name of the separate collections page. `Compare` is the primary UI label, not `Laboratory`; laboratory can appear descriptively in the methodology. `Components` is the link label, not `The specimen book`. Do not change URL filenames. Update existing page `<title>` metadata to match the visible section name followed by `— Interfaces`. Keep the site's homepage title and current homepage layout as already implemented, subject to the separate homepage specification.

### 3.1 Collection — styles.html

Observed: the screenshot shows a display-sized heading and a multi-line serif introduction. The live text exposes alternate views, search, family/density/collection filters, sorting, random style, Visual DNA presets and seven additional dimensions. The collection count is repeated several times. The user reaches the filters very late.

Implementation:

- Remove `Collection / 01`. Replace the existing H1 and introduction with the exact text above. The heading is 36px desktop / 30px mobile, not a 72–100px display headline. Do not show the total in the subtitle; the masthead and results count already contain it.
- Change `Alternate views:` to `Browse:` if a prefix is necessary. Use the existing links: `Thematic collections · Timeline · Components · Visual DNA`. Keep the Visual DNA anchor target; don't invent a route. Allow the links to use the available width rather than wrapping at an arbitrary narrow measure.
- Keep every existing control and its behaviour. Put search, family, density, collection and sort on the first toolbar row if space permits. Put Clear filters, Random style, presets and CSV export on the next compact row, or let them wrap naturally. Do not turn this task into a filtering redesign. On mobile: search spans the width; other fields may use two columns when they fit.
- Use `Visual DNA filters` instead of `Discover by Visual DNA`. Keep all seven existing dimensions. Replace the lengthy introductory paragraph with: `Editorial scores for the software specimens; not measurements of historical movements.` Keep the existing assessment version, score definitions, provisional/default status and rubric link beside the dimensions or matrix, in a compact explanatory note, not as marketing copy. Do not remove methodological limitations.
- Keep the existing live result count (`83 styles` / filtered count) immediately above the grid. Render style name as the primary text at 20px; catalogue number and family at 12px; descriptor at 14px sans. Use the existing thumbnail, link and grid. The descriptors in §5 replace the aphorisms throughout the site.
- Matrix heading: `Visual DNA matrix` (24px). Keep the existing table, filtered state, horizontal scrolling on narrow screens and CSV export. Use concise text `Scores are provisional editorial assessments (0–100), not measurements. Filters apply to this table.` Preserve the current rubric/version specifics if they differ per style.
- No separate display heading for the matrix or artificial section numbering.

### 3.2 Showroom — showroom.html (including app query variants)

Observed: the page includes a contact sheet with three existing application buttons, a style filter, a selected app count, a live specimen with selectors/viewport/reset, an inspector, and a 249-link inventory table. The introduction repeats the count and shared-data rationale already available elsewhere.

Implementation:

- Remove `Showroom / 02 · Working software`. Use compact utility H1. Position the existing `Components` link at the end of the header or toolbar; remove `Also in the showroom:`.
- Rename the existing section `01 / Contact sheet — one application, every design` to `Contact sheet`. Use an 18px H2, or a smaller structural label if the H1 already directly precedes it.
- Keep the Pulse / The Daily / Archive controls and filter directly below. Show the selected app and result count on one line: `Pulse · 83 styles` (dynamic). Do not duplicate the separate `83 of 83 styles shown` and `Pulse — 83 interpretations` if they convey identical data; retain the filtered count in the existing live region. Maintain functional announcement of changes.
- App descriptions: `Weather, energy use and system status.` / `A newspaper with an edition and article view.` / `A searchable library with record details.` Keep these only once for the selected application; do not add promotional subtitles to every specimen. Display the shared fictional-data note once near the viewer.
- Existing section `02 / Live specimen` becomes `Live specimen`. Put app, style, viewport, Reset, Full screen and Compare controls immediately below it. Keep arrows and style inspector; label its existing description `Classification, palette, typography and related links.` Do not remove the no-JavaScript fallback link.
- Existing section `03 / Inventory` becomes `Application inventory`. Keep the existing alternate dense table and all links; table description: `All application and style combinations.` Keep accessibility details in code rather than exposing implementation notes to normal visitors.
- No new gallery mode, no screenshots pipeline, no new scenario functionality or navigation controls.

```text
Showroom                                    Components ↗
Choose an application to browse its design interpretations.
[Pulse] [The Daily] [Archive]                 [Filter styles...]
Pulse · 83 styles
[existing contact sheet]

Live specimen
[Application] [Style] [Viewport] [Reset] [Full screen] [Compare]
[existing specimen and inspector]

Application inventory
[existing table]
```

### 3.3 Compare — laboratory.html

Observed: the comparison page is a functional tool with app/left/right style/viewport/scenario selectors, swap/reset, synchronisation, copy link, visibility buttons, inspection controls and the actual two specimens. An oversized heading and rhetorical preamble delay the interface.

Implementation:

- H1 `Compare`, 32px desktop / 28px mobile. Remove `Compare / 03 · The laboratory`. The single subtitle states the shared comparison contract.
- Arrange the existing application, left style, right style, viewport and scenario selectors in a compact first row; allow wrapping. Existing actions and synchronisation go directly below, on a second row. Do not change their order in the DOM if existing keyboard operation depends on it; if reordering markup, keep visual and keyboard order consistent.
- Retain existing `Both / Left / Right` controls. Group visually with specimen controls and keep their current behavior. No giant tab treatment.
- Change `Inspect — grid overlay & accent experiment` to `Inspect`. Preserve its existing disclosure state and all token controls. Use the existing note in concise form: `Changes affect only the left specimen. Restore token resets the experiment.` Keep the contrast warning where applicable.
- Remove redundant standalone `Shared dataset · independent visual composition` if the subtitle already conveys that contract. Keep left/right style headings (18–20px) directly above the viewers.
- Use available vertical space for the actual comparison; no artificial fixed viewport that clips an application. Do not change iframe viewport handling, state synchronisation or query parameters. Keep the existing explanatory note below the tools: `Synchronisation forwards subsequent actions. Reset both specimens to start from the same state. Scenarios apply the same actions to both sides. Experimental colours may reduce contrast.`
- Ensure existing tool labels and the title attribute of both iframes remain descriptive.

```text
Compare
Compare two designs using the same application and data.
[Application] [Left style] [Right style] [Viewport] [Scenario]
[Swap] [Reset] [Synchronise actions] [Copy comparison link]
[Both / Left / Right]   [existing Inspect disclosure]
Swiss Style                         Neo-Brutalism
┌──────────────────────────┐        ┌──────────────────────────┐
│ existing live specimen   │        │ existing live specimen   │
└──────────────────────────┘        └──────────────────────────┘
Synchronisation / experimental colour notes
```

### 3.4 Journal — journal.html

Observed: four short essays, each with a category, title and abstract one-line aphorism. The index has a large display title and promotional description.

- Remove `Essays / 05`; use `Journal` (36px). Use a normal sans subtitle. Keep the four article links and their existing order.
- Present the existing entries as editorial rows or the existing two-column list. No decorative images, new metadata or cards. Category 12px, article heading 24px max, summary 15px sans. Use thin rules and 20–24px spacing; let titles wrap naturally.
- Use the titles and summaries in §4 both in the index and on article pages. Update existing homepage journal excerpts to match, without altering homepage layout.

### 3.5 Search — search.html

Observed: `Find an interface` and an explanatory paragraph precede a single search field; the wording implies only interfaces, whereas results include styles, essays, specimens and components.

- H1 `Search`, 32px. Remove `Index / Search` and the subtitle. The input itself communicates the task. Use label `Search the collection`; placeholder `Style, application, component or essay` (the label remains visible).
- Place the field immediately under the heading; max width 42rem, minimum height 44px. Keep the existing search logic and results region. Do not require an initial search query or add new filters.
- Preserve empty/no-JavaScript behavior. Keep the existing browse fallback links and use plain copy `Browse the collection or journal without JavaScript.` Show that fallback where it currently applies; do not make a misleading error message for an empty query.
- Use the existing result group names and links, heading 18–20px, summary 14px. Do not introduce a decorative empty-state illustration.

### 3.6 Thematic collections — collections.html

Observed: eight volumes; each has a title, an introductory rhetorical question, specimen links, comparison link and list of member styles. Several styles belong to multiple collections. Keep the taxonomy exactly as implemented.

- Replace the introductory eyebrow and title with `Thematic collections`. Keep the short subtitle specified above. A single discreet note after it or near the index: `Styles may belong to more than one collection.`
- Preserve volume identifiers since they identify editorial collections. Set `Volume 01` at 12px mono, collection name at 26px serif, description at 15px sans. Align the existing Filter collection link with the collection title; label it `View styles` while preserving the original filtered URL.
- Replace each of the eight rhetorical questions with the following concrete descriptions. Keep the existing collection names, even where an editorial name is evocative: these are actual exhibition identifiers, not generic page titles.

| Volume | Existing collection | Replacement description |
|---|---|---|
| 01 | Foundations | Six introductory approaches to layout, typography, controls and information display. |
| 02 | Systems of Order | Grids, geometry, industrial controls and systematic graphic communication. |
| 03 | Futures That Never Happened | Speculative interfaces informed by space-age design, consumer electronics and science fiction. |
| 04 | Forgotten Computers | Character interfaces, early hypertext and graphical desktop environments. |
| 05 | Against the Grid | Asymmetry, collage, experimental typography and deliberately disrupted layouts. |
| 06 | The Printed Interface | Newspapers, books, archives, manuals and visual information systems adapted to software. |
| 07 | Contemporary Digital | Recent interface aesthetics, surface treatments and layout conventions. |
| 08 | Original Studies | Design experiments developed for Interfaces rather than established historical movements. |

- Keep the existing featured application links, comparison links and full member list. Use `Compare [style A] and [style B]` rather than `in the laboratory` on every link. Use §5 descriptions for the member list. Do not duplicate identical descriptive copy if featured names are repeated in the full index.
- Separate volumes with a rule and 28–32px spacing. No giant decorative volume number or new section navigation.

### 3.7 Timeline — timeline.html

Observed: the timeline has a first set of dated reference entries followed by expanded reference periods. The introduction usefully cautions against treating the dates as inventions, but the title is less informative than `Timeline`.

- Remove `Chronology / 06`; use the 36px index H1 and the subtitle in §3. Preserve the existing historical data and classification labels; do not invent dates to fill gaps or imply historical influence.
- Rename `Expanded references / periods are contextual, not invention dates` to `Additional reference periods`. Keep the first timeline and expanded list distinct as they are now. Do not sort speculative studies into historical chronology arbitrarily.
- Existing entry names: 20px serif; date 14px mono; classification 12px sans; concrete description 14–15px. The dates must be visually easy to scan. Use §5 descriptors instead of slogans.
- Desktop: preserve the existing chronology rail if any; align dates and text consistently. For a simple list, a date column 10–14rem wide and a flexible description column suffice. Mobile: put date immediately above the entry name; allow wrapping. No new chart, timeline zoom, horizontal scroller or data visualisation.

### 3.8 Components — specimens.html

Observed: `The specimen book` precedes an introduction, component and style selectors, then 83 style entries and existing links to specimens/CSS.

- H1 `Components`, 32px. Remove `Component catalogue / 04`. Use the proposed functional subtitle.
- Put component and style selectors on one line when possible, directly below the header. Preserve their current selection state and query behavior. Keep accessible native controls. Do not claim that every component is fully accessible solely because the controls are native; accessibility remains a test requirement.
- Existing style entry headings at 18–20px; component content remains visually independent. Preserve the existing layout and individual specimen CSS. Reduce only surrounding editorial padding and redundant heading spacing.
- Existing action labels: `Open specimen` and `CSS`. Do not duplicate the H1 for each selected style. Keep CSS links and accessible names. No new components or interactive examples.

### 3.9 About — about.html

Observed: an introductory slogan, Method, Original material, edition inventory, thematic collections and project documentation. This is a genuine reading page, so a modest editorial heading and body column are appropriate.

- H1 `About Interfaces` at 36px; remove `The project` and punctuation. Subtitle as in §3. Remove the project slogan from the introduction.
- Keep the Method section and its distinction between historical movements, traditions, paradigms and speculative aesthetics. A concise replacement opening for Method: `Each style is documented and interpreted through three fictional applications. Historical references are distinguished from contemporary and original design studies. Relationships indicate editorial comparisons unless historical influence is documented.`
- Keep `Original material`, rename `What this edition contains` to `Collection contents`, keep `Thematic collections` and `Project documentation`. Render headings at 24px, body at 17px serif and 1.6 line height; measure 70–75ch. Use existing documentation links. Preserve font licence/provenance, rights notices and methodological caveats. Do not silently overwrite substantive claims about existing assets.
- Keep the edition inventory as a short factual paragraph or existing list. No repeated masthead slogan. The count 83 styles / 249 specimens is sufficient in the masthead, but the About inventory can also document 12 component categories and four essays because it serves a different purpose.

### 3.10 Shared footer and documentation links

The existing footer uses a brand slogan in several retrieved pages. Use `Interfaces · Independent design publication` or simply `Interfaces` on the left. Keep About & methodology, Collections, Timeline, Components and Project files on the right. Align names with the destination titles. Do not create a new footer structure. Keep the existing documentation files and direct Markdown links; the project README and assessment rubric could not be read via the web reader and are not redesigned here.

## 4. Article and monograph page templates

### 4.1 Journal article pages — exact title and deck copy

Unlike navigation headings, an essay title can express an argument. Keep a little editorial character, but give each title a concrete subject. The descriptions below are based on the actual four retrieved essays. Do not rewrite the body in this task.

| Existing route | Proposed article title (H1 and index link) | Proposed deck (article and index) |
|---|---|---|
| [journal/2026-12-08-grids-and-visual-hierarchy.html](https://interfaces.apps.jbl2024.com/journal/2026-12-08-grids-and-visual-hierarchy.html) | Grids and visual hierarchy | Why a modular grid can support unequal emphasis without losing alignment. |
| [journal/2026-12-08-when-an-interface-needs-a-card.html](https://interfaces.apps.jbl2024.com/journal/2026-12-08-when-an-interface-needs-a-card.html) | When an interface needs a card | Containers clarify independent objects; alignment may work better for related data. |
| [journal/2026-12-08-physical-metaphors.html](https://interfaces.apps.jbl2024.com/journal/2026-12-08-physical-metaphors.html) | Physical metaphors in software | How switches, knobs and recessed displays communicate what users can do. |
| [journal/2026-12-08-speculative-retro-interfaces.html](https://interfaces.apps.jbl2024.com/journal/2026-12-08-speculative-retro-interfaces.html) | Designing speculative retro interfaces | Using historical industrial design to shape modern software without reproducing obsolete hardware. |

Article-specific layout:

```text
Journal / Composition                 <- real breadcrumb / category
Grids and visual hierarchy             <- 44px max, no hero
Why a modular grid can support ...     <- 15px sans, one factual deck
────────────────────────────────────
Article paragraph 1 ...                <- 17px serif, 70–75ch measure
Article paragraph 2 ...
Article paragraph 3 ...

Editorial essay · fictional specimens  <- factual metadata, 12px
Open Compare ↗                          <- existing destination
```

Keep the current article URLs, category and body paragraphs. Use existing category labels as compact metadata rather than large eyebrows. Retain the article-specific comparison link and disclaimer. On an article H1, let long titles wrap; do not use ellipsis or scale the font below 32px to force a line. Keep title/deck/reading column aligned to the same edge. Do not place a hero graphic, new author/date metadata or pull quote. If the current title is referred to in existing links, update visible link text only; preserve its destination.

### 4.2 Style monographs — all 83 pages

The sampled monographs use a genuine breadcrumb/accession number, H1, introductory paragraph, origins, philosophy, visual grammar, interaction grammar, digital translation, limitations, do/don'ts, references and an Experience area containing metadata, palette, applications and preview. Preserve these sections and all links.

**Unlike index pages, the monograph title should be the actual style name.** Do not rename Swiss Style to a marketing headline; do not change any canonical style name or slug. Keep breadcrumb `Monograph / 01 / Modernism` if its existing elements are links. Prefer `Collection / 01 / Modernism` if that matches the actual link destination; no invented breadcrumbs. Keep accession identifiers as metadata, not heading text.

- H1 42px desktop, 32px mobile. Same editorial serif as the shell, moderate weight, no trailing full stop. Long names such as `Infographic Modernism / ISOTYPE` and `Ulm School / Systematic Design` wrap naturally.
- Immediately below the title, use the short description in §5 as the deck, in 15–16px sans-serif, max 75ch. Do not use the long introductory paragraph at 24–30px serif. Preserve substantive information in the existing intro as normal 17px reading text under the deck only if it adds information. If the intro would duplicate the deck, edit the repeated sentence out; never remove provenance or classification caveats.
- In a monograph, a deck may be a short nominal description rather than a full sentence. Use one consistent convention: fragments have no final punctuation. Do not append the same phrase `A contemporary software interpretation...` to every entry. Classification and original-study status are already shown in existing metadata; retain both in the rendered page.
- The current `Experience` block should remain accessible early in the layout. If existing sidebar/grid permits, align it with the article start; do not push all application links below a long display heading or move them into a new feature. Label `Working applications` as it is. Keep palette, references, Visual DNA caveats and licence information. Use H2 24px on article sections and 18px on compact sidebar headings.
- `Do & do not` may become `Implementation guidance` or `Do's and don'ts`; keep contents and tables. `Related languages` may become `Related styles`. `References & further reading` can stay unchanged. These are functional labels, not slogans.
- Do not copy the specimen’s own fonts into the editorial header. The uniform editorial shell is what makes the archive readable. Each style's identity is expressed by the actual specimen, not by reskinning the entire monograph.

Desktop illustration (adapt to existing columns, not a new template system):

```text
Collection / 05 / Speculative futurism
Giscardpunk
French domestic telematics: numbered services, character displays and function keys
──────────────────────────────────────────────────────────────────────
┌──────────────────────────────────────┬──────────────────────────────┐
│ Existing introduction, normal body   │ Experience                   │
│ size, only where useful.             │ Classification / Period      │
│                                      │ [existing palette]           │
│ Origins & context                    │ Working applications         │
│ Existing text ...                    │ Pulse / The Daily / Archive  │
│                                      │ Components / Compare / Docs  │
│ Philosophy                           │ [existing live preview]      │
│ Existing text ...                    │                              │
│ ...                                  │                              │
└──────────────────────────────────────┴──────────────────────────────┘
```

At mobile width, preserve a sensible reading order. If the existing Experience area is an aside with the app links, place it after the short introduction and before the long editorial text where that can be achieved without duplicated markup or broken focus order. Do not hide existing content to achieve compactness. Do not require a second monograph-specific CSS implementation per style.

## 5. Replacement descriptors for all 83 styles

Use the following as the short catalogue description and monograph deck, keyed by the existing accession number or canonical style name. Replace the corresponding existing slogan wherever it is repeated in the Collection, Thematic collections, Timeline, homepage highlights, search excerpts and monograph headers. Do not create a new data store: if these descriptions already come from a shared catalogue object, edit the existing field; if static pages duplicate the strings, update them consistently. Preserve longer introductory material, historical evidence and references in the monograph body.

These descriptors explain the design reference or proposed interpretation in concrete terms. They are intentionally short (usually 6–15 words). They are not claims of pixel-accurate reproduction, historical lineage, accessibility conformance or implemented features beyond what the monographs support. For the original studies and historical-interface interpretations, confirm the described mechanism against the current specimen and adjust only if necessary. Do not use any of these descriptors to justify changing an application implementation in this task.

| ID | Canonical title | Replacement short description |
|---:|---|---|
| 01 | Swiss Style | Modular grids, asymmetric composition, sans-serif typography and strong alignment |
| 02 | Newspaper Editorial | Columns, serif headlines, fine rules and a clear hierarchy of stories |
| 03 | Neo-Brutalism | Heavy outlines, high-contrast colour, bold typography and hard-edged shadows |
| 04 | Skeuomorphism | Digital controls modelled on familiar physical objects and materials |
| 05 | Giscardpunk | French domestic telematics: numbered services, character displays and function keys |
| 06 | Terminal UI | Monospaced text, command-oriented interaction and compact status readouts |
| 07 | Bauhaus | Elementary geometry, functional typography and a limited primary-colour palette |
| 08 | Constructivism | Diagonal composition, bold geometric shapes and directional typography |
| 09 | De Stijl | Orthogonal divisions, rectangular planes and primary-colour accents |
| 10 | Art Deco | Stepped geometry, symmetry, ornamental rules and architectural lettering |
| 11 | New Wave Typography | Layered type, disrupted grids and unconventional spacing |
| 12 | Memphis Design | Asymmetric geometry, saturated colours and contrasting patterns |
| 13 | Ulm School / Systematic Design | Modular systems, pictograms, functional colour coding and rational layouts |
| 14 | Braun Functionalism | Restrained industrial forms, labelled controls and deliberate functional grouping |
| 15 | Olivetti Modernism | Italian office-machine design, humanist typography and restrained industrial detailing |
| 16 | High-Tech Architecture | Exposed structural relationships, visible services and modular functional zones |
| 17 | Architectural Brutalism | Heavy geometric forms, repetitive structures and raw, restrained surfaces |
| 18 | Instrumentation Design | Calibrated readouts, operational indicators and controls grouped by function |
| 19 | Japanese Functional Minimalism | Restrained materials, natural tones, simple forms and carefully spaced information |
| 20 | Xerox PARC / Star | A document-centred desktop inspired by the Xerox Star office system |
| 21 | Classic Macintosh | Monochrome desktop graphics, menu bars, pixel icons and framed windows |
| 22 | NeXTSTEP | Grayscale workspaces, bevelled controls, document windows and inspectors |
| 23 | Unix Workstation Aesthetic | Dense technical workspaces inspired by historical Unix graphical environments |
| 24 | Early Web / Hypertext | Linked documents, visible hyperlinks, native controls and document-first navigation |
| 25 | Frutiger Aero | Glossy surfaces, translucency, nature imagery and optimistic technology motifs |
| 26 | Y2K Futurism | Metallic surfaces, fluid geometry and translucent consumer-electronics forms |
| 27 | Windows 95 | Grey bevelled controls, framed windows and classic desktop conventions |
| 28 | Amiga Workbench | High-contrast desktop surfaces, compact windows and distinctive bitmap graphics |
| 29 | OS/2 Warp | Object-oriented desktop conventions, folders and structured workplace views |
| 30 | Apple Aqua | Glossy controls, layered translucent surfaces and early Mac OS X styling |
| 31 | MS-DOS TUI | Character-cell layouts, explicit commands and keyboard-oriented interaction |
| 32 | Palm OS | Compact monochrome screens, simple forms and task-focused handheld navigation |
| 33 | HyperCard | Linked cards, stack-based navigation and document-like interaction |
| 34 | Cassette Futurism | Modular hardware, recessed displays and controls inspired by late analogue electronics |
| 35 | Space Age Modernism | Rounded geometric enclosures, light surfaces and space-age instrumentation |
| 36 | Corporate Dystopian | Institutional signage, rigid layouts, sparse controls and restrained colour |
| 37 | Cyberpunk | Dense technical information, sharp contrasts and strongly marked alert states |
| 38 | Solarpunk | Organic forms, ecological themes, natural colours and environmental information |
| 39 | LCARS-inspired Interfaces | Continuous coloured navigation structures, labelled functional zones and technical readouts |
| 40 | Atompunk | Atomic-age industrial forms, analogue instrumentation and mid-century futurism |
| 41 | Clinical Futurism | Sparse scientific displays, precise alignment and restrained status indicators |
| 42 | Academic Publishing | Structured text, citations, numbered sections and reference apparatus |
| 43 | Luxury Editorial | High-contrast serif type, restrained palettes and generous editorial spacing |
| 44 | Modernist Book Design | Measured text columns, consistent typographic hierarchy and page-like composition |
| 45 | Punk Zine | Photocopy-inspired textures, collage and deliberately irregular typography |
| 46 | Technical Manual | Numbered procedures, functional diagrams, labels and structured reference information |
| 47 | Archival Design | Catalogue records, index numbers, provenance and documentary annotations |
| 48 | Infographic Modernism / ISOTYPE | Pictograms, repeated visual units and systematic presentation of quantities |
| 49 | Typographic Maximalism | Large type, dramatic scale contrasts and densely composed text |
| 50 | Arts and Crafts | Handcrafted ornament, decorative borders and print-inspired typography |
| 51 | Letterpress | Ink-like surfaces, restricted colour, letterforms and print-based spacing |
| 52 | Scientific Publishing | Structured figures, captions, units, observations and research-oriented typography |
| 53 | Cartographic Design | Legends, layered information, spatial hierarchy and map-inspired visual conventions |
| 54 | Web Brutalism | Exposed document structure, raw web conventions and minimal cosmetic styling |
| 55 | Flat Design | Solid colours, simplified shapes and minimal representation of physical depth |
| 56 | Material Design | Layered surfaces, consistent component roles and explicit interaction states |
| 57 | Glassmorphism | Translucent panels, blurred backgrounds and visually separated layers |
| 58 | Neumorphism | Raised and inset controls modelled with subtle surface shadows |
| 59 | Claymorphism | Rounded volumes, soft shading and tactile, sculpted-looking surfaces |
| 60 | Anti-Design | Deliberate departures from conventional alignment, typography and visual hierarchy |
| 61 | Radical Minimalism | Essential information and controls with minimal decoration or interface chrome |
| 62 | Monochrome UI | Hierarchy established through type, contrast and spacing rather than hue |
| 63 | Bento UI | Unequal rectangular modules arranged within a shared grid |
| 64 | Corporate Memphis | Simplified geometric illustrations, bright accents and approachable graphic forms |
| 65 | Digital Maximalism | Dense compositions, layered graphics and strong contrasts of scale and colour |
| 66 | Soft UI | Gentle surface contrasts, rounded forms and understated visual transitions |
| 67 | Dark Industrial | Dark technical workspaces, compact controls and clearly separated operational states |
| 68 | Institutional Modernism | Original study combining public signage, systematic typography and functional information design |
| 69 | Scientific Rationalism | Original study centred on measurements, units, relationships and precise presentation |
| 70 | Paper Computing | Original study organised around document-like surfaces and print-derived navigation |
| 71 | Quiet Computing | Original study using restrained visual emphasis and low-distraction information display |
| 72 | Mechanical Digitalism | Original study applying instrument-like controls and readouts to digital tasks |
| 73 | Archival Computing | Original study organised around records, metadata and their contextual relationships |
| 74 | Domestic Futurism | Original study informed by household electronics and retro-futuristic domestic design |
| 75 | Typographic Computing | Original study using text, scale and typographic alignment as primary interface elements |
| 76 | Civic Futurism | Original study applying public-information design to speculative civic technology |
| 77 | Post-Dashboard | Original study that promotes active notices ahead of routine dashboard readings |
| 78 | Technical Romanticism | Original study using engineering annotations and technical drawing as visual references |
| 79 | Spatial Computing | Original study arranging information through position and spatial relationships |
| 80 | Deconstructivism | Fragmented composition, competing alignments and intentionally disrupted geometry |
| 81 | Borland / Turbo Vision | Character-based windows, command strips, framed dialogs and keyboard guidance |
| 82 | Atari ST / GEM | Monochrome desktop conventions, outlined windows and directory-oriented navigation |
| 83 | Windows 3.1 | Program groups, framed windows, menu bars and early graphical desktop controls |

### 5.1 How to apply the copy

- Use the exact canonical names above; retain alternate names in search metadata.
- The first sentence of a monograph may be richer than the catalogue description. Keep substantive context in a normal body paragraph. For example, the Giscardpunk monograph's existing explanation of 1970s references and later Minitel/videotex influences belongs in its introduction, not in an oversized display deck. Keep the distinction between speculative interpretation and historical movement.
- Avoid repeating `Original study` in the same line as the adjacent classification label. Where a label already identifies that status, omit the leading `Original study` from the visible deck, adjusting grammar if needed. Do not remove the classification itself.
- Keep technical distinctions between styles rather than making them synonyms. For example, Web Brutalism is exposed web/document structure, Neo-Brutalism is a contemporary hard-edged graphic style, Architectural Brutalism derives from architecture. Terminal UI, MS-DOS TUI and Turbo Vision are distinct interface approaches. Do not merge their descriptions.
- No display-size catalogue slogans as separate heading elements. A descriptor is supporting text, not a quotation or secondary heading. Do not use italics or quotation marks merely to make it look literary.
- Avoid repeating the catalogue count in each app description. Keep counts next to controls or result headings where they are useful.

## 6. Editorial copy rules (add to existing AGENTS.md / editorial guidelines)

These rules apply only to publication copy and navigation, not to the fictional application data or specimen-specific product identities.

| Avoid | Use instead |
|---|---|
| The specimen book. | Components |
| Find an interface. | Search |
| A non-linear history. | Timeline |
| The laboratory. | Compare |
| Repeated slogan about form and function | A useful task instruction or nothing |
| An abstract metaphor for an interface | Specific layout, typography, material or interaction characteristics |
| Long explanation of all capabilities before a toolbar | One sentence explaining the current task |
| Every label followed by an arrow glyph | Existing navigation convention; do not add decorative arrows to headings |
| Artificial page number before every H1 | Actual accession, volume, date or breadcrumb where useful |
| `Explore`, `discover`, `immerse yourself` as generic section introductions | `Browse`, `compare`, `search` when these identify a real action |
| Every heading ends in a full stop | No punctuation in short navigation and section labels |

Do not replace vague copy with equally vague AI-generated copy. Ask of each sentence: could it describe five unrelated design styles without alteration? If yes, delete it or state a concrete characteristic. A subtitle should identify a task, scope, classification, or specific design approach; if it does none of these, omit it. Avoid repeated formulaic `not X, but Y` constructions and sentence fragments that sound like advertising. Historical references should remain accurately attributed. Editorial essays may contain opinion and an argument; do not flatten their actual body text into UI labels.

## 7. Implementation boundaries and acceptance tests

### 7.1 Files and scope

Apply changes to the existing shared publication stylesheet, shared masthead/footer markup or existing templates, static index pages, the 83 monograph headers and catalogue descriptions, and four article headers/index excerpts. If existing source generation is used, make the changes at its source and regenerate with the existing mechanism; do not introduce a build system. Exact source paths/classes are intentionally not invented from rendered HTML. Use the actual repository to locate the shared selectors and data source.

Keep the current homepage implementation as delivered. Only update shared masthead/footer wording and shared catalogue/article snippets if they still use old text. Do not apply secondary page header selectors to the homepage hero or working-interface plate. Do not change any specimen CSS, data fixture, JavaScript task contract, iframe synchronization protocol, search/filter URL schema, collection membership, accession number, or reference citation. No migration, no new features, no new controls, no new font dependencies.

### 7.2 Visual tests

Use existing local static server / existing test tools. Capture screenshots at 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844 and 320 × 640 CSS viewport sizes (100% zoom). Also check 200% browser zoom with a desktop viewport. Review all nine main secondary pages and at least the longest monograph title, a short title, a speculative style and all four articles. Verify shared style rules cover all 83 monographs; iterate their headings to catch wrapping and overflow issues. If a browser automation test exists, use it rather than introducing a new testing dependency.

- Desktop: index H1 computed size 36px ±2px; utility 32px ±2px; monograph 42px ±2px; article 44px max. On mobile sizes follow §2.1. Measure CSS computed sizes, not screenshot pixels.
- Page subtitle is <= 2 lines at 1280px in normal cases, uses the UI sans-serif and is no larger than 16px. At mobile widths wrapping is allowed; text never clips. No duplicate tagline or oversized eyebrow.
- At 1440 × 900, the Collection's heading and first filter row are fully visible without scrolling; target their top positions around 165–230px and 265–340px respectively depending on the shared masthead. The first gallery row should start within the first screen when existing filter rows permit. Do not hide controls just to meet this target.
- On Showroom, Compare and Components, the first existing control row is immediately visible below the compact heading. On Search the input is visible without scrolling. On Timeline the first dated entry begins within the first screen; on Journal at least the first two articles are visible; on About the Method section begins within the first screen.
- Only one primary H1 per page. Long titles remain fully visible. No unintended horizontal overflow at 320px except existing deliberate scroll regions such as the Visual DNA table.
- Masthead remains visibly distinct from page title. No card-like header container or new background band. Visual hierarchy remains legible in grayscale and with text enlarged.

### 7.3 Functional and editorial regression checks

| Page | Required regression checks |
|---|---|
| Collection | Search, family/density/collection filters, sorting, presets, random style, reset, Visual DNA dimensions and CSV export behave as before; filtered count and matrix agree. |
| Showroom | Each app button/query variant opens its existing set; style filter, viewer selectors, arrows, reset, full-screen and compare links still work; all inventory links remain reachable. |
| Compare | All selectors, scenarios, swapping, reset, synchronisation, copy link, visibility buttons, inspection and token export retain existing behaviour. |
| Components | Component/style selection, native interactions, open and CSS links remain intact. |
| Journal / articles | Four unchanged URLs, correct index excerpts, one H1, article body and comparison links preserved. |
| Collections | All eight volumes, memberships, filtered links and comparisons unchanged. |
| Timeline | Existing dates, labels and classification caveats retained; style links resolve. |
| Search | Search field works, result categories and links retained, fallback remains available. |
| About / footer | Methodology and project documentation links unchanged; licence and provenance statements retained. |
| Monographs | 83 unchanged canonical names and URLs; app, component, compare and references links retained; existing methodological notes preserved. |

Check that no old rhetorical page titles remain in visible headers or document titles. Check that the 83 short descriptions are consistent wherever used. Use existing browser testing to validate keyboard order, focus outlines, label associations and 200% zoom. Automated accessibility checks can supplement but do not replace manual review. Preserve the existing static/offline behaviour.

## 8. Source routes and visual references

Live site reviewed on 8 December 2026 via its public links:

- [Homepage](https://interfaces.apps.jbl2024.com/)
- [Collection](https://interfaces.apps.jbl2024.com/styles.html)
- [Showroom](https://interfaces.apps.jbl2024.com/showroom.html)
- [Compare](https://interfaces.apps.jbl2024.com/laboratory.html)
- [Journal](https://interfaces.apps.jbl2024.com/journal.html)
- [Search](https://interfaces.apps.jbl2024.com/search.html)
- [Thematic collections](https://interfaces.apps.jbl2024.com/collections.html)
- [Timeline](https://interfaces.apps.jbl2024.com/timeline.html)
- [Components](https://interfaces.apps.jbl2024.com/specimens.html)
- [About](https://interfaces.apps.jbl2024.com/about.html)
- Representative monographs: [Swiss Style](https://interfaces.apps.jbl2024.com/styles/swiss.html), [Giscardpunk](https://interfaces.apps.jbl2024.com/styles/retro.html), [Turbo Vision](https://interfaces.apps.jbl2024.com/styles/borland.html), [Post-Dashboard](https://interfaces.apps.jbl2024.com/styles/post-dashboard.html), [Newspaper Editorial](https://interfaces.apps.jbl2024.com/styles/editorial.html), [Neo-Brutalism](https://interfaces.apps.jbl2024.com/styles/brutal.html), [ISOTYPE](https://interfaces.apps.jbl2024.com/styles/isotype.html), [LCARS](https://interfaces.apps.jbl2024.com/styles/lcars.html), [Institutional Modernism](https://interfaces.apps.jbl2024.com/styles/institutional-modernism.html).
- Four journal articles: links in §4.1.

External reference directions for the archive aesthetic (not requirements to copy a layout or add dependencies):

- [Fonts In Use](https://fontsinuse.com/) — concrete typographic artefacts rather than abstract design claims.
- [Letterform Archive](https://letterformarchive.org/online-archive/) — collection-oriented browsing and object descriptions.
- [Cooper Hewitt Collection](https://collection.cooperhewitt.org/) — object-first catalogue vocabulary.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) — text resizing, reflow, focus and semantic navigation acceptance reference.

These external links are optional design and accessibility references, not a claim that their current visual pages were audited in this pass.

**Definition of done:** the secondary page title names the destination, the introduction explains only what is needed, and the visitor reaches the page's actual content or working controls without encountering a second masthead. The visual identity and existing functionality remain intact.
