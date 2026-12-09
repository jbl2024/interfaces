# Interfaces — Homepage redesign specification

**Status:** implementation brief  
**Scope:** homepage only (`index.html`, its existing styles, preview assets and homepage JavaScript)  
**Language:** English  
**Architecture:** static HTML, CSS and JavaScript; preserve the current project architecture.

## 1. Objective and scope

Turn the homepage into the entrance to a design collection, not a marketing landing page. The visitor should encounter working interface specimens immediately, understand what they represent, and be able to open or compare them without reading a promotional introduction.

The redesign is a recomposition of the existing homepage. It does not introduce new product capabilities. Preserve the existing style selector, two Pulse previews, links to the live specimens and comparison laboratory, six featured styles, three application entry points, thematic collections, journal and footer. Reuse existing catalogue data and routes.

Do **not** implement a study tray, saved collections, scenario switcher, synchronised homepage controls, new filters, new search, additional comparison engine, new application, new taxonomy, new routing scheme, or new dependency. The laboratory already handles the advanced comparison work. No migration plan or data-model change is required.

### Evidence and boundaries

Reviewed the [current homepage](https://interfaces.apps.jbl2024.com/) and the supplied desktop screenshot, plus the linked [style index](https://interfaces.apps.jbl2024.com/styles.html), [showroom](https://interfaces.apps.jbl2024.com/showroom.html) and [laboratory](https://interfaces.apps.jbl2024.com/laboratory.html). At review time (8 December 2026), the site publishes 83 styles, 3 applications, 8 collections and 249 application interpretations. Derive counts from the existing catalogue where possible; these are not permanent constants.

The screenshot establishes the actual visual problems: an oversized multi-line promotional heading, two narrow cropped previews, a visually disconnected application section and a repetitive comparison section. The web reader exposes the page content and links but does not execute the interactive specimens. The proposed viewport and preview behaviour below must therefore be verified in a real browser during implementation. No source repository was inspected; class names in this brief are illustrative and should be adapted to the existing code.

## 2. Final composition

Use a compact left-aligned masthead, a specimen-led comparison plate, an application index, six selected visual languages and a short journal section. Remove the separate promotional hero and the redundant comparison block near the bottom of the current homepage. Do not remove the comparison laboratory itself.

The page should have a distinct rhythm: a large pair of interface specimens, then an understated text index, then smaller graphic plates, then editorial text. Avoid repeating a generic three-column card section for every category.

### Desktop wireframe (1440px viewport)

```text
 +--------------------------------------------------------------------------+
 | INDEPENDENT DESIGN PUBLICATION                      VOLUMES 01–08         |
 +--------------------------------------------------------------------------+
 | Interfaces                              83 design languages              |
 |                                         249 working interfaces            |
 +--------------------------------------------------------------------------+
 | Collection    Showroom    Compare    Journal                       Search |
 +--------------------------------------------------------------------------+
 |                                                                          |
 | 01 / COMPARE                                      Open showroom ->         |
 | Pulse                                                                    |
 | Personal dashboard. The same fictional data in two design languages.      |
 |                                                                          |
 | Left style [ Her-inspired Warm    v ]   Right style [ ISOTYPE        v ] |
 | +-----------------------------------+ +--------------------------------+ |
 | |                                   | |                                | |
 | |      COMPLETE HER APPLICATION     | |    COMPLETE ISOTYPE VIEW       | |
 | |      VIEW                         | |                                | |
 | |                                   | |                                | |
 | +-----------------------------------+ +--------------------------------+ |
 | Her-inspired Warm Computing           Infographic Modernism / ISOTYPE  |
 | Open live specimen ->                 Open live specimen ->               |
 |                                                                          |
 | Compare live ->                                                          |
 +--------------------------------------------------------------------------+
 | 02 / APPLICATIONS                                 All applications ->    |
 | 01 Pulse         02 The Daily     03 Archive       04 Design System     |
 | Personal        Fictional        Searchable       Component             |
 | dashboard       newspaper        digital library  reference             |
 +--------------------------------------------------------------------------+
 |                                                                          |
 | 03 / FROM THE COLLECTION                         All 83 styles ->        |
 | +---------------------+ +---------------------+ +---------------------+  |
 | | Swiss graphic plate | | ISOTYPE plate       | | Giscardpunk plate   |  |
 | +---------------------+ +---------------------+ +---------------------+  |
 | Swiss Style             Infographic Modernism  Giscardpunk               |
 | Asymmetric grids ...    / ISOTYPE               Domestic telematics ...  |
 |                                                                          |
 | +---------------------+ +---------------------+ +---------------------+  |
 | | Turbo Vision plate  | | Punk Zine plate      | | Memphis plate       |  |
 | +---------------------+ +---------------------+ +---------------------+  |
 | Borland / Turbo Vision  Punk Zine               Memphis Design           |
 | Text-mode windows ...   Collage ...             Asymmetric geometry ...  |
 |                                                                          |
 | Browse thematic collections ->                                           |
 +--------------------------------------------------------------------------+
 | 04 / JOURNAL                                          All essays ->      |
 | Composition                          Criticism                           |
 | The grid is not a prison             Before everything became a card     |
 | [Specific editorial summary]         [Specific editorial summary]        |
 +--------------------------------------------------------------------------+
 | About & methodology / Collections / Timeline / Components / Project files|
 +--------------------------------------------------------------------------+
```

This is the required composition, not a suggestion to add new homepage modules. Section numbering is local to the homepage; do not change style accession numbers or global collection numbering.

## 3. Editorial shell

### Container and grid

Use a single main alignment system across masthead, navigation, previews, gallery and footer. The current content appears unnecessarily narrow relative to its previews. Increase usable width without losing the editorial margins.

| Property | Value |
|---|---|
| Maximum content width | 1440px |
| Outer gutter | `clamp(16px, 3.5vw, 48px)` |
| Desktop columns | 12 equal tracks, 24px gaps |
| Comparison plate | 6 + 6 columns |
| Featured collection | 4 + 4 + 4 columns |
| Journal | 6 + 6 columns |
| Vertical rhythm | 32px navigation to content, 40px between sections, 20px heading to content, 10px preview to caption; 24px mobile |
| Section rules | 1px, flush with container edges |

Use native CSS Grid or the existing layout utilities. Do not add a framework or replace the site's global CSS system.

```css
/* Illustrative selectors: reuse the existing classes where possible. */
.home-shell {
  width: min(1440px, calc(100% - 2 * clamp(16px, 3.5vw, 48px)));
  margin-inline: auto;
}
.home-comparison, .home-journal {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}
.home-collection, .home-applications {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
.home-section { margin-block-start: 40px; border-block-start: 1px solid var(--rule); }
@media (max-width: 899px) {
  .home-collection { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-comparison { gap: 16px; }
}
@media (max-width: 639px) {
  .home-comparison, .home-journal, .home-collection, .home-applications {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .home-section { margin-block-start: 24px; }
}
```

### Colour and surface

Preserve the existing warm paper and black ink aesthetic. Use the existing tokens if their contrast is adequate; the following values establish the intended roles rather than requiring a site-wide recolouring.

| Role | Suggested value |
|---|---|
| Paper | `#F6F5EF` |
| Ink | `#1E1E1C` |
| Secondary text | `#64645F` |
| Light divider | `#CECCC3` |
| Structural rule | `#1E1E1C` |
| Preview surround | `#E9E7DF` |

No new shadows, gradients, rounded editorial cards or background decorations. Colours inside specimens remain untouched. Let the displayed interfaces supply contrast and variety.

### Typography

Keep the current distinctive serif masthead. Do not replace the fonts across the whole project solely for this redesign. If refinement is needed, prefer the existing locally bundled font families; a coherent alternative is [Newsreader](https://fonts.google.com/specimen/Newsreader) for serif headlines, [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) for controls and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) for short catalogue metadata. Self-host licensed fonts if used. Do not introduce external font requests at runtime.

| Element | Desktop | Mobile |
|---|---|---|
| Masthead wordmark | 56–64px, line-height 1 | 40–44px |
| Main content heading (`Pulse`) | 32px, line-height 1.1 | 28px |
| Featured style and journal titles | 21–24px | 21px |
| Main description | 16px, line-height 1.5 | 16px |
| Descriptions beneath plates | 14–15px, line-height 1.45 | 15px |
| Navigation and controls | 14px | 14px |
| Section labels and captions | 12px minimum | 12px minimum |

Use sentence case for navigational labels and headings. Uppercase and tracking may be used for small section numbers and short archival labels, not entire descriptions. Do not use the monospace face for body text or rely on tiny uppercase labels for essential information.

## 4. Masthead and navigation

Replace the centred, tall masthead with a compact horizontal arrangement. Preserve the wordmark as a link to the homepage. Set the top publication line to the left and existing volume metadata to the right. Beneath it, align the wordmark left and collection statistics right. The navigation is a single row beneath a strong rule.

```text
 Independent design publication                             Volumes 01–08
 -------------------------------------------------------------------------
 Interfaces                                               83 design languages
                                                          249 working interfaces
 -------------------------------------------------------------------------
 Collection     Showroom     Compare     Journal                      Search
 -------------------------------------------------------------------------
```

Target roughly 130–150px total desktop header height, including publication line, wordmark and navigation. Do not force the height; text zoom and responsive wrapping must work. Remove the italic tagline below the wordmark. Counts communicate more than a second abstract descriptor.

Use existing destinations:

| Label | Destination |
|---|---|
| Interfaces | `/` |
| Collection (formerly Explore) | `/styles.html` |
| Showroom | `/showroom.html` |
| Compare | `/laboratory.html` |
| Journal | `/journal.html` |
| Search | `/search.html` |

Use relative equivalents if the project is designed for subdirectory or local-file deployment. No new URL paths. Keep the existing skip link. On the homepage, do not mark Collection as the current page; the wordmark represents the index. Other pages currently expose a longer navigation; do not redesign those pages within this task.

On mobile, place the statistics below the wordmark, preferably on one short line when space permits. Allow the navigation links to wrap to two rows. Do not implement a hamburger menu or a new navigation state merely for this page.

## 5. Working interfaces: the opening comparison plate

This replaces the entire current hero. The existing two Pulse previews already provide the right premise; the problem is their presentation.

### Exact content

- Section label: `01 / Compare`
- Right-aligned section link: `Open showroom` → `/showroom.html`
- Main heading (`h1`): `Pulse`
- Description: `A personal dashboard. The same fictional data in two design languages.`
- Selector labels: `Left style` and `Right style`, each placed directly above its own preview
- Comparison action, below both previews: `Compare live`
- Default left caption: `Her-inspired Warm Computing`
- Default right caption: `Infographic Modernism / ISOTYPE`
- Each specimen action: `Open live specimen`

Do not create a replacement slogan. Do not repeat the style and application totals here. Do not place a giant heading beside the previews. The two previews occupy the full content width under the heading and controls.

### Desktop placement

```text
 01 / COMPARE                                         Open showroom ->
 Pulse
 A personal dashboard. The same fictional data in two design languages.

 Left style [ Her-inspired Warm Computing v ]  Right style [ ISOTYPE v ]
 +------------------------------------+  +------------------------------------+
 |                                    |  |                                    |
 |       full application preview     |  |       full application preview     |
 |                                    |  |                                    |
 +------------------------------------+  +------------------------------------+
 Her-inspired Warm Computing             Infographic Modernism / ISOTYPE
 Open live specimen ->                   Open live specimen ->

 Compare live ->
```

At desktop sizes, both figures have equal width and equal preview-stage height. Each style selector sits directly above its own preview; captions and links belong immediately underneath their respective previews; the comparison action sits below both. Set figure margins to zero. The selectors may wrap on narrow screens; never shrink a select until its contents are unreadable.

### Preview rendering: fix the clipping, not the applications

The current screenshot cuts off application headings and right-hand content. Do not solve this by adding `overflow: hidden` to an already undersized viewport. A preview must show a complete, recognisable composition.

**Preferred implementation:** use actual captured screenshots of the existing Pulse specimens at the canonical 1280 × 2000 CSS-pixel capture viewport, tall enough to preserve complete Pulse compositions (tallest measured 1937 px). Preserve aspect ratio. Reuse accurate screenshots if they are already available. If absent, generating local image assets from the running specimens is an asset-production task, not a new feature or runtime service. A screenshot is a preview, not a substitute for the working application.

- Capture the same default fixture state for both styles; wait for local fonts and application rendering before capture.
- Include application navigation and primary content. Exclude the outer Interfaces publication chrome; do not edit the images to make the application appear more capable than it is.
- Use the project's existing image format. Reserve a consistent `16 / 25` preview stage (the capture ratio) and use `object-fit: contain`; never crop. Where full-page images differ in height, preserve the complete captured image and use a neutral surround rather than cropping.
- Preserve the dynamic style selectors on both sides. Every selectable style must have a matching accurate preview; never substitute a different style's image. If capturing the complete set of Pulse screenshots is not practical, keep the existing preview renderer and apply the iframe sizing approach below. Never substitute a different style's image.
- The first two previews should load immediately; lower-page plates can be lazy loaded. Provide dimensions/aspect ratio to avoid layout shift.

```css
.preview-stage {
  aspect-ratio: 16 / 25;
  background: var(--preview-surround, #e9e7df);
  border: 1px solid var(--rule);
  display: grid;
  place-items: center;
  min-width: 0;
}
.preview-stage img {
  width: 100%; height: 100%; object-fit: contain; display: block;
}
```

**Existing iframe fallback:** render each iframe at a fixed desktop width and height (1280 × 800 initially), then scale the *entire* frame uniformly to the stage's inner dimensions. Use `scale = min(stageWidth / 1280, stageHeight / 800)` with top-left transform origin and centre the result. Recalculate on resize using the existing resize mechanism or a small `ResizeObserver`. Never let the frame reflow to an accidental 250px-wide desktop layout. If a specimen exceeds the reference viewport vertically, the preview is a viewport sample: choose a taller shared reference viewport where feasible and retain the clear live-specimen link for the complete application. Do not claim that a viewport sample contains every screen or scroll state.

For preview-only iframes, prevent accidental focus and scrolling traps and provide a named native link outside the frame. If preserving live interactivity is necessary to maintain current behaviour, ensure the frame can be exited with keyboard navigation and remains usable; a full-size live specimen is always one click away. Do not add a third preview mechanism.

### Behaviour contract

Reuse the homepage's existing catalogue and selection logic. Both previews default to Pulse: left `her`, right `isotype`; the comparison action is `/laboratory.html?app=pulse&left=her&right=isotype`. Keep the current query-parameter conventions (`app`, `left`, `right`).

```text
 initial load
     |
     +-- left = Her-inspired Warm Computing; right = Infographic Modernism / ISOTYPE
     |
     v
 either style select changes
     |
     +-- resolve the selected style using the current catalogue
     +-- update only that side's preview, accessible label, caption and live-specimen href
     +-- update the comparison href so it carries both selected style ids
     |
     v
 the other side's preview and caption remain unchanged
```

Both selectors list all 85 styles and are fully independent: changing one never changes the other, and identical selections on both sides are permitted. Do not introduce an application selector here: the application controls already exist in the laboratory and showroom.

Use native anchors for navigation, a labelled native select for style choice, and meaningful accessible names for the repeated specimen links (e.g. `Open Pulse in Swiss Style`). The preview may itself link to the same full specimen if it is a static image. Do not nest interactive elements inside anchors.

If JavaScript is unavailable, the default captions and links must remain usable. Do not let a failed preview remove navigation to the full specimen.

## 6. Applications: a compact index, not feature cards

Place the existing four application entries directly after the comparison plate. This is the second section, so visitors can understand that the collection is not only about dashboards.

```text
 02 / APPLICATIONS                                         All applications ->
 -----------------------------------------------------------------------------
 01 Pulse            02 The Daily       03 Archive      04 Design System
 Personal dashboard  Fictional newspaper  Searchable     Component reference
                                    digital library
```

Use four equal text columns on desktop, two on tablets and one on narrow screens, with visible labels. Each title is a link to its existing application-specific showroom route. Do not add a screenshot or separate button here; the primary comparison already provides visual evidence. Preserve direct specimen access through the showroom rather than duplicating Swiss default links in every entry. The homepage retains all four application destinations.

| Title | Description | Existing destination |
|---|---|---|
| Pulse | Personal dashboard | `showroom.html?app=pulse` |
| The Daily | Fictional newspaper | `showroom.html?app=daily` |
| Archive | Searchable digital library | `showroom.html?app=archive` |
| Design System | Component reference | `showroom.html?app=system` |

Section link `All applications` points to `showroom.html`. On small screens, use a vertical list with one thin rule per row. No coloured cards, pictograms or additional interaction logic.

## 7. From the collection: six curated plates

Feature six curated entries, chosen for contrast and not repeated in the opening comparison: Atompunk, Memphis Design, Punk Zine, Apple Aqua, Solarpunk and Constructivism. The opening comparison uses actual application views; this section serves discovery of visual languages and their monographs. Use the captured Pulse preview screenshots here (the same canonical PNGs as the showroom and monographs); do not mix monograph SVG plates into the homepage.

Each entry consists of a captured Pulse preview, the collection name, the style name and a concrete one-sentence description from the catalogue. Use the same `16 / 25` stage with `object-fit: contain` for every entry so complete compositions show without cropping. Link to the existing monograph. No separate call-to-action button is needed.

```text
 +--------------------------+  +--------------------------+  +--------------------------+
 |      GRAPHIC PLATE       |  |      GRAPHIC PLATE       |  |      GRAPHIC PLATE       |
 +--------------------------+  +--------------------------+  +--------------------------+
 Foundations                  The Printed Interface          Futures That Never Happened
 Swiss Style                   Infographic Modernism /       Giscardpunk
 Asymmetric grids, ...         ISOTYPE                        French domestic ...
                               Repeated visual units ...
 -------------------------------------------------------------------------------
```

Use the `16 / 25` capture stage with `object-fit: contain`, no rounded corners, no shadow and no coloured container behind the text. Align the metadata and titles in each row; do not truncate long names such as Infographic Modernism / ISOTYPE. Use a single native link for the image and title or reuse the current linked-entry structure. Keep keyboard focus clear.

### Final copy and destinations

| Style | Collection | Description | Existing monograph |
|---|---|---|---|
| Atompunk | Futures That Never Happened | Atomic-age industrial forms, analogue instrumentation and mid-century futurism. | `styles/atompunk.html` |
| Memphis Design | Against the Grid | Asymmetric geometry, saturated colours and contrasting patterns. | `styles/memphis.html` |
| Punk Zine | Against the Grid | Photocopy-inspired textures, collage and deliberately irregular typography. | `styles/punk-zine.html` |
| Apple Aqua | Forgotten Computers | Glossy controls, layered translucent surfaces and early Mac OS X styling. | `styles/aqua.html` |
| Solarpunk | Futures That Never Happened | Organic forms, ecological themes, natural colours and environmental information. | `styles/solarpunk.html` |
| Constructivism | Against the Grid | Diagonal composition, bold geometric shapes and directional typography. | `styles/constructivism.html` |

These are editorial replacements for the current aphorisms, not new style definitions. Keep the existing canonical style names and collection labels. Where the current rendered plate does not demonstrate a particular characteristic, the monograph supplies its context; do not fabricate visual evidence.

Section label: `03 / From the collection`. Right link: `All 83 styles` (derive the number from the catalogue if already supported) → `styles.html`. Below the grid retain one link, `Browse thematic collections` → `collections.html`. Remove the second redundant link to the style index currently next to it.

Avoid renumbering the featured styles from 01 to 06 as if those were their permanent catalogue identifiers. Either show the existing accession number or omit the number and display the collection name. This brief chooses the latter, which is simpler.

## 8. Journal and footer

Retain the two existing articles. Their actual titles are meaningful editorial headlines, unlike the promotional hero. Use two plain columns separated by whitespace, with a thin rule above each entry. No images are necessary.

```text
 04 / JOURNAL                                                   All essays ->
 -----------------------------------------------------------------------------
 Composition                             Criticism
 The grid is not a prison                Before everything became a card
 [Concise summary of the argument]      [Concise summary of the argument]
```

Use the existing article URLs and existing editorial categories. The article title is the primary link. Replace the short generic aphorism beneath each title with a factual one-sentence summary grounded in the article. If the summary cannot be verified from the article body, omit it rather than inventing it. Use no more than two lines of summary at desktop width. `All essays` links to `journal.html`.

Retain the footer's existing destinations: About & methodology, Collections, Timeline, Components and Project files. Use the current hrefs, not newly invented routes. Replace the repeated slogan with `Interfaces — Independent design publication`. No newsletter signup, social buttons or secondary marketing block.

## 9. Responsive behaviour

The content order does not change with viewport width. The opening specimens always precede the application index, collection and journal. Do not hide essential sections on mobile.

### Medium widths (640–899px)

- Keep two equal comparison columns, using the existing desktop preview layout scaled uniformly.
- Use two columns for the collection; three rows of two.
- Retain the three application text entries if they fit; otherwise allow wrapping without truncating names.
- Keep the journal in two columns unless the reading width becomes inadequate.
- Reduce gaps from 24px to 16px.

### Mobile (<640px)

```text
 +--------------------------------+
 | Independent design publication |
 | Interfaces                     |
 | 83 styles / 249 interfaces     |
 | Collection  Showroom  Compare  |
 | Journal     Search             |
 +--------------------------------+
 | 01 / COMPARE                   |
 | Pulse                          |
 | A personal dashboard. ...      |
 | Left style                     |
 | [ Her-inspired Warm      v ]   |
 | +----------------------------+ |
 | | Complete Her preview       | |
 | +----------------------------+ |
 | Her-inspired Warm Computing    |
 | Open live specimen ->          |
 | +----------------------------+ |
 | | Complete Neo-Brutal preview | |
 | +----------------------------+ |
 | Neo-Brutalism                   |
 | Open live specimen ->          |
 +--------------------------------+
 | 02 / APPLICATIONS              |
 | Pulse                          |
 | The Daily                      |
 | Archive                        |
 +--------------------------------+
 | 03 / FROM THE COLLECTION       |
 | [Swiss graphic plate]          |
 | Swiss Style / description      |
 | [ISOTYPE graphic plate]        |
 | ISOTYPE / description          |
 | ... remaining four entries ... |
 +--------------------------------+
 | 04 / JOURNAL                   |
 | [Article 1]                    |
 | [Article 2]                    |
 +--------------------------------+
 | Footer links                   |
 +--------------------------------+
```

The mobile previews are overview images or scaled desktop frames, not a promise of mobile-size readable controls. The live links open the existing responsive applications. If an image or scaled frame contains tiny internal text, its external caption and open link must remain comfortably readable. The entire page must work at 320 CSS pixels without horizontal scrolling. Ensure usable touch targets (prefer approximately 44px for controls and links), and avoid tiny icon-only actions.

## 10. Existing feature inventory and implementation boundary

| Existing element | Required treatment |
|---|---|
| Wordmark and publication identity | Retain, compact and left-align |
| Main navigation and search link | Retain existing targets; rename Explore to Collection on homepage |
| Two style selectors (left/right) | Each independently updates its own preview, caption, live link; the compare link carries both ids |
| Two Pulse previews | Retain, side by side in equal `16 / 25` stages with `object-fit: contain` (complete compositions, no cropping) |
| Live specimen action | Retain; associate it with the relevant preview |
| Compare action | Retain existing laboratory destination and selected style |
| Three reference applications | Retain; make them a simple navigation index |
| Six featured monographs | Retain; use factual descriptions and consistent plate treatment |
| Collections link | Retain |
| Lower comparison promotional section | Remove redundant copy and illustration; access is already provided at the top |
| Two journal entries | Retain |
| Footer links | Retain |

Do not refactor the showroom, laboratory, style catalogue, specimen implementation, shared dataset or editorial content model. If the homepage shares CSS with other pages, scope new rules to its root class to avoid regressions. Use existing data and JavaScript functions first; add only the minimal preview sizing or link-update code needed to meet this specification. Avoid a new abstraction layer for four homepage sections.

### Suggested semantic document outline

```html
<header>
  <!-- existing publication metadata, wordmark, counts and navigation -->
</header>
<main id="main-content">
  <section aria-labelledby="pulse-heading">
    <!-- existing style selector, two preview figures and links -->
    <h1 id="pulse-heading">Pulse</h1>
  </section>
  <section aria-labelledby="applications-heading">
    <h2 id="applications-heading">Applications</h2>
    <!-- three existing application links -->
  </section>
  <section aria-labelledby="collection-heading">
    <h2 id="collection-heading">From the collection</h2>
    <!-- six existing linked graphic plates -->
  </section>
  <section aria-labelledby="journal-heading">
    <h2 id="journal-heading">Journal</h2>
    <!-- two existing article entries -->
  </section>
</main>
<footer><!-- existing links --></footer>
```

The outline illustrates semantic structure, not literal DOM order within the first section: place the heading and description before the controls and figures. The wordmark is a site identity link rather than a second `h1`. Use visible section headings, optionally accompanied by their ordinal as metadata. Do not use decorative labels in place of meaningful headings.

## 11. Copy and visual quality rules

All copy must either identify an object, describe a specific design characteristic, explain a functional behaviour or provide navigation. If a sentence does none of these things, remove it.

| Do | Do not |
|---|---|
| Put the actual software at the top | Replace the old slogan with another slogan |
| Name the application and styles | Use ambiguous labels such as “experience a visual language” |
| Use comparable, uncropped previews | Crop a desktop viewport into a narrow vertical image |
| Clearly distinguish graphic plates from software | Present invented compositions as screenshots |
| Use titles as navigation links | Add repeated promotional buttons to each item |
| Preserve the newspaper-like typography | Create a full-viewport masthead or a giant hero |
| Use rules and alignment | Enclose every section in cards |
| Show the number of entries once | Repeat collection counts in every section |
| Keep existing functionality | Introduce a study tray, scenario switching or additional controls |

Examples of changes:

- Remove `One dashboard. Eighty-three ways of seeing it.` entirely. The functional heading is `Pulse`.
- Replace abstract style captions with the factual copy specified in section 7.
- Remove the lower `One function. Eighty-three visual languages.` section entirely; do not paraphrase it.
- Retain meaningful article titles, and use factual summaries or no summary.

## 12. External design references

These are references for the editorial presentation, not dependencies or templates to reproduce. No further research is required to implement the brief.

| Reference | What to take from it |
|---|---|
| [Fonts In Use](https://fontsinuse.com/) | Visual artefacts as the main entry point; concise, meaningful attribution beneath images. |
| [Letterform Archive](https://letterformarchive.org/online-archive/) | Archive-first discovery; clear distinction between objects and their metadata. |
| [Cooper Hewitt collection](https://collection.cooperhewitt.org/) | Museum collection vocabulary, factual object identification and direct access to individual entries. |
| [Web Design Museum](https://www.webdesignmuseum.org/) | The actual interface as the exhibit, rather than a promotional illustration about it. |
| [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) | Preserve image proportions and avoid clipping application previews. |
| [MDN: ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) | Reference for scaling existing iframe previews if needed. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Keyboard access, reflow, readable contrast and focus visibility. |

## 13. Definition of done

The implementation is complete when the following conditions are satisfied. These are acceptance checks, not a roadmap for new features.

### Content and structure

- [ ] The promotional hero and redundant lower comparison section are absent.
- [ ] The opening heading is `Pulse`; the introductory copy is factual and brief.
- [ ] Both default comparison previews are visible directly beneath the header and controls.
- [ ] The four applications, six featured styles, two articles and existing footer links remain present.
- [ ] All collection counts are correct, and no placeholder text, fictional statistics about the project or generic marketing slogans remain.
- [ ] There is one page-level `h1`; subsequent sections use logical headings.

### Layout and visual verification

- [ ] At 1440 × 900, the masthead, controls and both complete default preview stages fit in the initial viewport, assuming default browser zoom and standard text size.
- [ ] At 1280 × 800 and 1440 × 900, the two preview stages remain equal in width and show complete specimen compositions (the capture viewport is 1280 × 2000), with no crop of either specimen.
- [ ] At 768px width, the collection uses two columns and the comparison remains usable.
- [ ] At 390px and 320px widths, the page uses a single content column where required and does not scroll horizontally.
- [ ] At 200% zoom, text and controls wrap rather than overlap, disappear or become clipped.
- [ ] All six graphic plates retain their original aspect ratios and their captions do not overlap adjacent entries.
- [ ] Preview loading does not cause substantial layout shift.

### Existing functionality

- [ ] Default left style is Her-inspired Warm Computing and right style is Infographic Modernism / ISOTYPE.
- [ ] Changing either selector updates only its own preview, caption, accessible name and live href, and the comparison href carries both selected style ids.
- [ ] Test both selectors with Swiss Style, Giscardpunk, Borland / Turbo Vision and at least one long-named style; verify the selected style actually matches the rendered preview.
- [ ] The other side remains unchanged when one selector changes; identical selections on both sides are permitted.
- [ ] Both specimen links open the correct existing application. The comparison link preserves the selected style and application.
- [ ] Pulse, The Daily and Archive open their respective existing showroom views.
- [ ] Every featured style links to its correct monograph; collections, journal, search and footer links work.
- [ ] Keyboard navigation reaches every control and link; focus is visible and no iframe traps focus.
- [ ] No console errors, broken assets or new external runtime dependencies are introduced.
- [ ] No new homepage features or modifications to the existing showroom/laboratory behaviour have been introduced.

Test in a normal desktop browser and at responsive sizes. Compare the result against the supplied screenshot, not against an imagined marketing site. The visual goal is a compact independent publication whose actual software is the dominant content.

---

**Final instruction to the implementer:** execute this as a homepage layout and editorial refinement. Preserve the current application architecture and working capabilities. When an existing component or helper already satisfies a requirement, reuse it. Do not interpret the museum metaphor as a request to build museum-management features.
