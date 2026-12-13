# Interfaces — UX, information architecture and design-language review

**Review date:** 8 December 2026  
**Site:** https://interfaces.apps.jbl2024.com/  
**Edition inspected:** Volumes 01–08, 83 styles  
**Purpose:** Turn a large design encyclopedia into a distinctive, usable, evidence-led interactive showroom.  
**Audience:** Project owner, designers, maintainers and implementation agents.  
**Status:** Information architecture and editorial audit; art-direction review with explicit visual verification backlog. No site or ZIP changes were made.

## 0. Scope, evidence and important limitations

This review is grounded in the deployed site, not the original six-style ZIP. The live homepage, catalogue, collections, showroom, laboratory, specimen catalogue, timeline, search, about page, four essays and all 83 monograph routes were retrieved. The catalogue advertises 249 application interpretations (83 × 3) and twelve component categories (996 potential style/component combinations). This is an inventory count, not proof that every combination works.

The available web reader retrieves HTML text and links, but does not execute the specimen JavaScript or provide a rendered browser screenshot. Fifteen representative application URLs returned their JavaScript-required fallback. Direct network access from the browser-testing container failed DNS resolution; the linked CSS files and README could not be retrieved by the web reader. Consequently I cannot truthfully certify the current rendered colours, font metrics, spacing, responsive behaviour, animations, control states, performance, accessibility or all 249 applications. The XML sitemap endpoint also could not be retrieved; this does not establish that it is absent or broken. The earlier Giscardpunk screenshots are not evidence of its current deployment: its current monograph describes a materially different Minitel-inspired version.

**Evidence labels:**

- **Observed**: verified in retrieved live HTML, route inventory or catalogue data. Not a browser-rendered finding.
- **Documented**: the live site's own description of its implementation, not independently tested behaviour.
- **Recommendation**: proposed redesign, palette, typeface, interaction or acceptance criterion; not a claim about a current visual defect.
- **Verify**: work requiring the current live source, screenshots or a browser execution pass.

The 83 individual reviews below are design critiques of the stated concepts and proposed implementation directions. They deliberately do not pretend to be pixel-level reviews of unseen specimens. Google Fonts are recommendations, not detected installed fonts; the About page states that system fonts are used except for locally bundled VT323 in Giscardpunk. Reference sites are classified as live products, working demos, design systems, archives or adjacent inspiration. There is no objectively perfect implementation of every aesthetic, especially original studies. A few anchor references were independently retrieved in this audit; other named references are recommended research starting points, to be checked before being published as canonical examples. All palettes are proposed starting values, not certified accessible pairings.

## 1. Executive assessment

Interfaces has reached a scale at which its information architecture must change. The original model of a publication with a handful of samples is no longer sufficient for an inventory of 83 styles and 249 applications. Its strongest asset is not the number of aesthetics; it is the ability to preserve a task and change the way a person understands and performs it. The next iteration should emphasise **exploration through working software** instead of making users navigate an encyclopaedia before they can see the design.

The proposition is excellent: design languages are not interchangeable CSS themes. The observed organisation already separates editorial monographs, applications, components and comparisons; that is a meaningful foundation. However, the current architecture exposes the internal organisation of the project more directly than the likely visitor's intent. A visitor who wants to see alternative dashboards should not need to understand the difference between Showroom, Laboratory and Specimens before starting. A visitor who lands on a style page should be able to experience it, compare it and inspect it without losing context.

**Recommendation:** make the showroom the product, the publication its intellectual framework and comparison its signature interaction. Keep the existing pages and deep links, but turn them into connected views of the same collection.

| Priority | Finding | Action |
|---|---|---|
| P0 | Current style catalogue exposes 83 entries, multiple independent filters and a full numeric matrix | Default to a visual browse experience; progressively disclose advanced filtering and DNA data |
| P0 | Numerous DNA vectors are exactly duplicated across dissimilar designs | Replace inherited-looking defaults with evidenced, versioned assessments; mark unknown values |
| P0 | Showroom exposes 249 identical action labels in a long matrix | Put a visual contact sheet and an application-first browser before the matrix; retain an accessible compact table |
| P0 | JavaScript specimen shells expose only fallback text to a non-executing reader | Add useful static descriptions and preview imagery, then progressively enhance |
| P1 | Collections are secondary links rather than a top-level discovery path | Promote thematic rooms inside Explore |
| P1 | Laboratory exposes setup and experimentation controls in one toolbar | Make comparing the default; move overlays, tokens and advanced controls into Inspect |
| P1 | Styles, applications and components are parallel sections | Maintain shared context and a persistent comparison tray across sections |
| P1 | Monographs vary in depth; sampled expanded entries have repetitive sections and short reference lists | Introduce editorial depth levels and a curated reference board for each language |
| P2 | Timeline separates foundational entries from expanded references | Rebuild as a time/family map with uncertainty and undated studies handled honestly |
| P2 | Journal has four brief essays | Expand into evidence-led visual studies with directly linked experiments |

## 2. Current sitemap and navigation audit

Observed main navigation: **Index / Styles / Showroom / Laboratory / Specimens / Journal / Timeline / Search**. About and project files appear in the footer. Collections are linked from the homepage, style catalogue and About. The site has a skip-to-content link in retrieved editorial pages; retain it.

```text
/                         Index; feature, selected styles, 3 apps, comparison, journal
/styles.html              Catalogue, filters, Visual DNA matrix
  /styles/{style}.html    83 monographs, palette, 3 app links, component link, guidance, comparison
/collections.html         8 thematic volumes and links into filtered catalogue
/showroom.html            App/style/viewport selection, interactive preview, 83 × 3 link table
  /showroom/{app}-{style}.html   249 advertised app interpretations
/laboratory.html          Two specimens, shared action forwarding, viewport, overlays and accent
/specimens.html           Component/style selection, linked specimens, CSS links
/journal.html             4 editorial pieces
  /journal/2026-12-08-grids-and-visual-hierarchy.html
  /journal/2026-12-08-when-an-interface-needs-a-card.html
  /journal/2026-12-08-physical-metaphors.html
  /journal/2026-12-08-speculative-retro-interfaces.html
/timeline.html            Reference periods and chronological context
/search.html              Local collection search
/about.html               Methodology, disclosure, project documentation links
```

This is a sitemap derived from live navigation, not a complete crawler inventory of assets, query variants and direct URLs. The user-facing terminology is generally coherent for a design specialist. The challenge is **choice architecture**, not the existence of these sections. Eight equal-level options plus hidden thematic volumes compete for attention. “Specimens” could mean complete applications or components; “Laboratory” describes a metaphor rather than an immediately understood task. “Index” is ambiguous between the homepage and style index. The masthead already supplies a conventional home link.

### 2.1 Navigation model: four doors, one collection

Keep the original publication vocabulary as secondary titles while exposing clear actions in global navigation:

```text
INTERFACES      Explore     Showroom     Compare     Journal         [Search] [Saved]
                 ├ Styles    ├ Pulse      ├ Applications              Ctrl/⌘ K
                 ├ Rooms     ├ The Daily  ├ Components
                 ├ Timeline  ├ Archive    └ Saved comparisons
                 └ Visual DNA └ Components
```

- **Explore**: understand a visual language or discover something unfamiliar. Default to the visual style catalogue, with Rooms and Timeline as alternate views, not a maze of new routes.
- **Showroom**: choose a task or product and experience the different designs. Components are a subview, not an unexplained competing destination.
- **Compare**: hold functionality constant, change the design. Display “The Laboratory” as the page title or subtitle.
- **Journal**: essays and critical studies, with direct experiment links.
- **Search**: persistent labelled search affordance and command palette; also keep a standalone accessible search page.
- **Saved**: optional local-only collection of styles/specimens/comparisons. No account, tracking or backend. Hide if not implemented.

Do not put all filters, settings, project files and timeline in a mega-menu. Keep a single visible level of navigation on mobile and explicit current-page state (`aria-current`). Existing paths should continue to work. A static rewrite to prettier URLs is optional; do not break bookmarks just to remove `.html`.

### 2.2 The central abstraction: Style × Object × Mode

Define three independent coordinates:

- **Style:** Swiss, Giscardpunk, Bauhaus, etc.
- **Object:** Pulse, The Daily, Archive, or a component type.
- **Mode:** Browse, Live, Compare, Inspect, Read.

A transition should change only the coordinate that the visitor requested. E.g. switching from Pulse to Archive should retain Giscardpunk; opening a monograph should remember the current app; opening Compare should preselect the current specimen as the left side, not return to a default Swiss/Neo-Brutalism comparison. A “Back to results” action should restore filters, sort, scroll and selection, without depending entirely on a browser history accident.

Proposed shareable URLs (illustrative parameter contract, not claims about existing support):

```text
/styles.html?collection=futures&density=high
/showroom.html?app=pulse&style=retro&viewport=desktop
/laboratory.html?app=pulse&left=retro&right=cassette&viewport=desktop&scenario=delay
/specimens.html?component=button&styles=swiss,braun,retro
```

Only store meaningful navigation state in URLs. Use local storage for preferences and bookmarks, never for content correctness. Do not silently include private notes or arbitrary long session state in copied URLs.

### 2.3 Visitor journeys and success criteria

| Intent | Recommended path | Acceptance criterion |
|---|---|---|
| “Show me interesting interfaces” | Home → visual showroom → next style | First live specimen within two actions from landing |
| “How does Giscardpunk work?” | Search → style detail → live Pulse | Direct access to live specimen without losing the style context |
| “Compare two dashboards” | Showroom/Pulse → select two styles → compare | Exactly the selected pair opens in the same scenario |
| “Find a dense monochrome design” | Explore → DNA/filter presets → matching previews | Results count updates; filters are reversible and shareable |
| “Find a reusable button” | Showroom → Components → Button → Inspect | Source and all relevant states reachable without opening unrelated code |
| “Understand a historical movement” | Room or timeline → monograph → external sources | Clear separation of history, interpretation and software translation |
| “Return to a previous find” | History or saved board → specimen | Restoration of selected style/app and viewport |

Test with real participants (e.g. five developers and five designers) rather than assuming these journeys work. Record first click, completion time, backtracks, errors and qualitative confusion; use a fixed test protocol for subsequent changes. These targets are proposed, not measurements of current usability.

## 3. Signature experience: the Interface Atlas showroom

### 3.1 An exhibition wall, not a theme dropdown

A contact sheet of actual application screenshots is the primary discovery surface. Let a visitor fix Pulse, The Daily or Archive, then browse the exact same content across 83 distinct compositions. Cards should be art-directed thumbnails of rendered applications, not solely abstract style posters. Preserve the editorial plates as illustrations within monographs.

```text
PULSE                                      [The Daily] [Archive] [Components]
83 interpretations       [All] [Industrial] [Modernist] [Futurist] [More filters]
┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│ actual Swiss  │ │ actual Braun  │ │ actual Minitel│ │ actual NeXT   │
│ app preview   │ │ app preview   │ │ app preview   │ │ app preview   │
└───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘
Swiss Style  [+]  Braun         [+]  Giscardpunk   [+]  NeXTSTEP     [+]
                  ... more styles, filtered or paginated ...
─────────────────────────────────────────────────────────────────────
COMPARE TRAY       Swiss Style ×  Giscardpunk ×        [Compare Pulse]
```

Use a common screenshot viewport and consistent scenario for fair comparison. Do not make 83 screenshots interactive simultaneously: render a contact sheet with static WebP/AVIF previews, then load one live specimen or two comparison frames on demand. A selected item can open a contextual detail drawer with short rationale, thumbnail of the other apps and direct Read / Live / Compare actions. Deep-link the drawer or navigate to a stable page. Avoid mouse-hover-only affordances; selection must work by keyboard and touch.

### 3.2 Signature interaction: one task, different forms

On the live specimen stage, keep a compact style rail with thumbnails, previous/next, search and a compare affordance. The stage must occupy the majority of the viewport. Switch styles while keeping the same **semantic application state**, e.g. Pulse energy period=week, unit=°F, travel notice=open. Do not require common DOM structure. A selector should describe what changes and what stays constant. Make “Reset scenario” explicit. In a style tour, use arrow buttons; keyboard shortcuts should not intercept text fields or scrolling and should be discoverable and remappable/disableable.

### 3.3 Scenario theatre

Add named deterministic scenarios rather than forcing visitors to discover interactions by trial and error:

| App | Scenarios to demonstrate |
|---|---|
| Pulse | Ordinary morning; travel disruption; weekly energy reading; measurement unit change |
| The Daily | Front page; read a story; switch topic; saved stories; no saved stories |
| Archive | Find a record; combine filters; inspect metadata; empty results; reset search |

Only include scenarios supported by the actual domain contract; implement missing behaviour intentionally first. The same canonical state must be loaded into all specimens in a comparison. Add a one-line annotation explaining the design consequence, e.g. “Post-Dashboard promotes the travel warning into the lead region; Swiss highlights it within an aligned status section.” Do not equate synchronized clicks with synchronized state: cross-frame messages should be based on domain actions and include schema versions, readiness and deterministic state hashes. The current lab's documented forwarding of subsequent actions and explicit reset instruction are a good starting point.

### 3.4 Curated rooms and guided tours

Present eight thematic volumes as visually distinct curatorial rooms, retaining the neutral publication shell. Each room opens with a question, not just a list: “How can software communicate mechanical operation?” or “What happened to the desktop metaphor?” Show 3–5 anchor specimens and a guided compare sequence. Let users leave the tour, change app and return. Cross-listed styles are legitimate: distinguish primary family from curated room membership. Never duplicate a canonical monograph to achieve cross-listing.

### 3.5 Inspect mode: make the site a design reference

A side panel, closed by default, reveals style principles, typography samples, actual computed colour roles, spacing scale, layout grid, focus order, interaction states and references. Distinguish tokens in source from computed values and from hypothetical palette edits. Highlight what is style-specific vs inherited from common app behaviour. Provide an actual component source excerpt, file path and copy/download action; a link to a shared 1,000-line CSS file is not the ideal endpoint for someone studying one button.

Experimentation stays separate from canonical work. Provide Reset, undo, export CSS/JSON and contrast warnings. Use semantic roles (surface, ink, focus, selection, alert) rather than an unlabelled accent picker; styles without a distinct accent should explain why. Keep the existing accent experiment as the first step, not a promise of universal design-token customisability.

## 4. Page-by-page recommendations

### 4.1 Homepage — https://interfaces.apps.jbl2024.com/

**Observed:** features Swiss design, six foundational languages, three applications, a comparison and two journal links; links to all 83 styles and thematic collections. Good editorial identity and sensible content layers. The homepage remains anchored in the first edition, even though the catalogue has grown dramatically.

**Recommendation:** lead with a visually arresting comparison of the *same* application, with a large, stable preview (not an autoplaying slideshow), a small style selector and a concise line of editorial context. Let visitors enter live view without scrolling. Keep the masthead and newspaper feel; feature an editorial topic that rotates with deliberate curation. Show “83 styles / 3 applications / 8 collections” as quiet factual metadata, not oversized marketing statistics. Present six diverse examples from different rooms, not always the original six. Include an “Explore by object” strip and featured curated comparison.

Do: lead with working software, preserve the publication's voice, use thumbnails from consistent scenarios, serve static links. Don't: use a giant marketing hero, a carousel that changes on its own, a gallery of abstract cards without actual UI, or a global theme switch that makes navigation inconsistent.

### 4.2 Style catalogue — https://interfaces.apps.jbl2024.com/styles.html

**Observed:** 83 items; text/family/density/collection filters plus seven Visual DNA filters, random and clear controls, and a full eight-column DNA table. This is substantial functionality, but likely cognitively expensive if all controls are presented at once. Exact duplicate profiles are verified below.

**Recommendation:** visual gallery by default, optional compact index, compare view as secondary. Search and 4–6 plain-language facets first (family, era, density, material, mood/expressiveness, application suitability). Put precise seven-axis filters in a collapsed advanced drawer. Provide active chips, clear individual filters, empty-state suggestions, and consistent OR within one facet / AND across facets. Add sort by name, curated order, recent additions and similarity to selected style. Persist state through the URL. Give thumbnail captions including name, classification and short distinguishing principle, not arbitrary score badges. Add browse presets such as “Dense & monochrome”, “Physical instruments”, “Unusual editorial grids”.

Do not replace 83 styles with an infinite-scroll-only feed. Use accessible pagination or a visible load-more control with count and stable links. Keep the complete table as a downloadable CSV or dedicated Analysis view, not necessarily at the bottom of every catalogue session.

### 4.3 Monographs — `/styles/{id}.html`

**Observed:** the shared structure covers origins, philosophy, visual grammar, interaction grammar, digital translation, strengths, do/don't, DNA, related styles, references, classification, palette, application links, documentation and an embedded Pulse. The first sampled monographs contain richer contextual prose than some expanded entries. Several expanded samples repeat the introduction/philosophy/interaction wording and use a generic native-control sentence and a single Wikipedia link. This is an editorial depth issue, not a visual finding.

**Recommendation:** split into two clear zones: an immediate visual/app entry point and the actual reference article. A header can contain a style name, classification, reference period, one-sentence proposition and a representative application preview. Then anchored sections: **Experience / Principles / History / Components / Sources**. Inline comparison pairs should explain the difference. On desktop use a compact sticky contents index; mobile use a disclosure. A footer or context bar provides previous/next within the current room and related styles. Preserve scroll on switching between applications; use links, not gratuitous tabs that hide all content from a reader.

Upgrade content: at least three annotated visual examples (original or licensed); at least two meaningful contextual sources when possible; specific interactions, concrete layout examples, actual tokens and actual font source/license; distinguish an invented speculative style from an established movement. Provide editorial revision date and author/maintainer. Avoid treating a 100-line shared template as evidence of equal editorial quality. Mark a style “Study”, “Reviewed” or “Reference implementation” according to published quality criteria, not popularity.

### 4.4 Collections — https://interfaces.apps.jbl2024.com/collections.html

**Observed:** eight thematic reading paths, styles can appear in more than one, and links lead to filters. This is an excellent editorial asset currently outside main navigation. Make each room a curated mini-exhibition with its own landing, cover plate, thesis, recommended path and 3–5 comparison prompts. Provide “Browse all in this room” and a direct “Compare two works”. Do not use chronological volume numbers as the only navigation, or imply cross-list membership is a historical influence.

### 4.5 Showroom — https://interfaces.apps.jbl2024.com/showroom.html

**Observed:** application/style/viewport selects, Reset, Full screen and Compare, an embedded application and an 83 × 3 availability table. The table is useful for inventory and deep linking but nearly 249 repeated “Open” labels are a poor primary discovery mechanism and may be ambiguous when read out of context. Actual accessible names must be verified.

**Recommendation:** contact sheet + Live mode as above. Make app choices visually and semantically prominent, searchable style rail, back/forward style history and sticky compact stage toolbar. Replace the table's visible repeated action label with descriptive accessible names such as “Open Pulse — Bauhaus”; offer dense matrix as an explicit alternate view. Give full screen both native/full-window and dedicated permalink behaviour, preserving a conspicuous return to Showroom. Add a clearly marked fiction disclosure outside the specimen where possible; let fictional manufacturer's identity belong inside it. Avoid nesting large masthead, controls, stage and another masthead in small viewports. On mobile show a single specimen and a collapsed style picker.

### 4.6 Laboratory — https://interfaces.apps.jbl2024.com/laboratory.html

**Observed:** two style choices, app, viewport, reset, synchronisation, grid overlay, left accent experiment, restore/export token, copy link. Default Swiss vs Neo-Brutalism. The note correctly explains that synchronization forwards subsequent actions and reset establishes equivalent state.

**Recommendation:** reduce first-view controls to app, left and right style, scenario, swap, viewport and reset. Move experiment and overlays into an expandable Inspect panel. Provide the ability to choose left or right as the source for a new comparison; preserve existing pair. Add visible state status: “Both ready / same scenario / independent” and a warning if a frame fails to acknowledge. “Sync” should mean semantic state alignment, with optional independent exploration. Do not pretend copied styles are comparable if unit, filter or selected story differs. Offer a wipe comparison only for geometrically equivalent screenshots; full side-by-side is better for distinct layouts. Mobile: A/B toggle or stacked views with stable scroll/focus, not unreadably scaled desktop frames. Explicitly label the viewport in CSS pixels and distinguish a simulated frame from actual device testing.

### 4.7 Specimen book — https://interfaces.apps.jbl2024.com/specimens.html

**Observed:** component and style selectors, all styles linked with CSS, and long repeated specimen sections. CSS links sampled resolve to shared `specimen.css` and `studies.css` paths, though file contents could not be retrieved. The promise of comparing the same control is strong.

**Recommendation:** make component type the dominant navigation: Buttons, inputs, toggles, selects, feedback, dialogs, tables, etc. Default to a small curated set (6–12 visible at a time); allow pinning arbitrary styles. Show state strips for rest/hover/focus/active/disabled/error as applicable, and live interactive state. Use genuine controls; static representations of hover should be labelled illustrations rather than fake state. Compare accessible semantics and interaction metaphors. Include actual isolated source and dependency info. Render simple controls without 83 iframes where CSS isolation allows; only mount interactive frames near viewport. Avoid code copying if necessary accompanying assets/license are not included.

### 4.8 Journal and essays — https://interfaces.apps.jbl2024.com/journal.html

Four accessible editorial routes were inspected. Their existing argument is concise and coherent. They currently read more like short editorial notes than fully developed long-form studies. Retain the clarity, expand the evidence rather than the prose.

| Article | Specific upgrade |
|---|---|
| [The grid is not a prison](https://interfaces.apps.jbl2024.com/journal/2026-12-08-grids-and-visual-hierarchy.html) | Annotated Swiss/Neo-Brutalism same-data grid overlay; show alignment axes and differing allocation, link preconfigured comparison |
| [Before everything became a card](https://interfaces.apps.jbl2024.com/journal/2026-12-08-when-an-interface-needs-a-card.html) | A/B task: locate the urgent notice on editorial vs boxed dashboard, with boundaries labelled by ownership |
| [When software looks like objects](https://interfaces.apps.jbl2024.com/journal/2026-12-08-physical-metaphors.html) | Compare working switch, read-only dial and plain control; explain which affordance is useful and provide a keyboard equivalent |
| [A future that never happened](https://interfaces.apps.jbl2024.com/journal/2026-12-08-speculative-retro-interfaces.html) | Update illustrations to current Minitel-oriented Giscardpunk; compare actual reference material and explicitly speculative translation |

Add author/date/revision, reading estimate, contextual links, figure captions and RSS. New essays should link back to exact style/app/scenario rather than the generic laboratory. Don't use AI-generated historical assertions or word count as editorial value.

### 4.9 Timeline — https://interfaces.apps.jbl2024.com/timeline.html

**Observed:** initial six chronological references, followed by expanded contextual entries; dates explicitly approximate. The caveat is good, but a long sequence of headings is not a coherent temporal visualisation for 83 languages. Create a decade/period overview with separate tracks for art movements, industrial traditions, computing paradigms and internet aesthetics. Show bounded ranges and “reference era” vs documented emergence. Place original studies in a separate undated/contemporary group. On mobile provide a compact chronological list and filter by family. Do not imply causal lineage from a nearby position or force exact years on vague periods. Add an equivalent HTML table.

### 4.10 Search — https://interfaces.apps.jbl2024.com/search.html

**Observed:** local input, broad search scope and no-JavaScript fallback links. Retain standalone search, add global search dialog opened by a visible action and optional Cmd/Ctrl+K. Group results into Styles / Applications / Components / Journal. Index aliases, names, movement synonyms, era, key principles and relevant concepts. “Minitel” should find Giscardpunk; “Dieter Rams” should find Braun; “Win 3.1” should find Windows 3.1. Avoid letting 249 redundant app matches crowd out monographs. Show contextual preview and direct compare action. Keyboard: focus on open, arrows optional, Enter navigates, Escape closes and restores focus. Announce result count politely; don't trigger a search on every key if expensive.

### 4.11 About, project files, error routes and metadata

[About](https://interfaces.apps.jbl2024.com/about.html) already states original-fiction material, methodology and font provenance. Expand with editorial standards, source categories, licensing of code versus assets, changelog, known limitations and accessibility contact/report mechanism. Keep project files discoverable but subordinate to visitor tasks. Verify Markdown raw links render or download with correct types. Add a useful static 404 with search and return links; preserve stable URLs, canonical tags, metadata and social preview per monograph. Generate a real sitemap from the route inventory and validate it; its current endpoint was inaccessible to the audit reader. Confirm robots policy deliberately. Do not claim code is open source until the actual license is specified.

## 5. Visual DNA: a concrete data-quality problem

The live [style catalogue](https://interfaces.apps.jbl2024.com/styles.html) contains exact seven-value duplicates. The site accurately labels these as editorial judgements rather than objective measures, but precise numbers create an impression of independent assessment. Examples (order: structural rigidity, ornamentation, information density, physical materiality, expressiveness, geometric abstraction, chromatic richness):

| Identical vector | Styles sharing it (observed examples) |
|---|---|
| 85/35/65/85/40/55/20 | Braun, Instrumentation, Neumorphism, Mechanical Digitalism, Domestic Futurism |
| 85/30/80/50/45/80/5 | Classic Macintosh, Windows 95, Apple Aqua |
| 90/40/85/90/60/65/25 | MS-DOS TUI, Cassette Futurism |
| 95/10/75/10/45/80/40 | Ulm, ISOTYPE, Institutional Modernism, Civic Futurism |
| 70/5/25/10/15/35/5 | Japanese Functional Minimalism, Radical Minimalism, Soft UI, Quiet Computing |
| 80/15/55/40/30/40/5 | Modernist Book Design, Arts and Crafts, Letterpress |
| 40/80/55/45/90/90/75 | Memphis, Claymorphism, Corporate Memphis |
| 80/25/60/30/45/70/30 | Material Design, Glassmorphism |
| 30/65/80/20/95/65/55 | New Wave, Punk Zine, Anti-Design, Deconstructivism |

This may reflect shared assumptions or reusable defaults; I cannot infer the underlying code. But a character-mode MS-DOS interpretation having identical physical materiality to a physical cassette-futurist control panel, or monochrome Classic Macintosh sharing chromatic richness with glossy blue Aqua, undermines the usefulness of discovery.

Replace false precision with anchored ordinal levels (1–5, or low/medium/high) initially. Store observed evidence per dimension, per application if relevant, an assessment version and status (reviewed/provisional/unknown). Define ornamentation as non-functional visual embellishment; physical materiality as simulated physical surface or object cues, not historical hardware; information density as visible meaningful facts/actions per viewport at a defined size; expressiveness as visible typographic, compositional or material departure from neutral baseline. A style can vary by app. Record date and reviewer. Unknown must not be silently mapped to low.

Use qualitative browsing and meaningful contrast pairs rather than a radar chart of arbitrary precision. If numeric scores are retained, define anchors at 0/25/50/75/100, conduct independent re-scoring and review large disagreements. Similarity should use a documented distance measure with adjustable weights and omit unknown dimensions. Never rank overall quality by summing DNA. Separate the **style identity** from **implementation quality** and from **current scenario**.

## 6. Design of the publication shell

A permanent neutral exhibition architecture is the right decision. The site should look like an independent design journal, not like every style applied to the chrome. Proposed design tokens:

| Role | Proposal |
|---|---|
| Canvas / reading surface | #F7F6F1 / #FFFDF8 |
| Main ink / secondary | #181818 / #55544F |
| Hairline / strong rule | #D7D4CC / #252525 |
| Accent | #A72D23, used sparingly for navigation selection and editorial markers; verify contrast |
| Editorial headline | [Newsreader](https://fonts.google.com/specimen/Newsreader) 500–600, or [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) for display only |
| Body / interface | [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) or [Inter](https://fonts.google.com/specimen/Inter) |
| Technical metadata | [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), sparingly |
| Layout | 12-column desktop grid, 24–32px gaps; 4-column mobile; text measure 60–75ch |
| Type scale | Body 16–18px; metadata 13–14px; section title 24–32px; masthead fluid 42–80px |
| Spacing | 4/8/12/16/24/32/48/64px; editorial rhythm distinct from controls |

Use off-white and near-black to preserve the exhibition feel, but do not mute text into illegibility. Self-host licensed WOFF2 fonts (the site's current system-font approach is efficient; add typefaces selectively). Preload only the shell's critical face. Never fetch all 83 styles' fonts on the homepage. Ensure a font swap does not cause large layout shifts. A neutral dark shell may be a reading preference, but must not recolour specimens. Use restrained rules and typographic hierarchy instead of nested rounded cards. A modern gallery can have cards when they are genuinely discrete works; editorial articles should not be forced into cards.

**References for overall UX:** [Vitra Design Museum collection](https://collection.design-museum.de/en/) — exhibition objects and collection context (retrieved); [Poster House Swiss Grid](https://swissgrid.posterhouse.org/) — digital exhibition (retrieved); [Fonts In Use](https://fontsinuse.com/) — browse actual typography applications; [Cooper Hewitt collection](https://collection.cooperhewitt.org/) — object metadata and cross-links; [Are.na](https://www.are.na/) — thematic visual collections; [Infinite Mac](https://infinitemac.org/) — immersive direct access to historical software (retrieved); [Observable Plot examples](https://observablehq.com/@observablehq/-/collection/plot-examples) — working examples (retrieved). These are different kinds of references, not an instruction to copy their websites. Study information hierarchy and interaction patterns, not their brand assets.

## 7. A systematic art-direction review of every style

For each design language the review below specifies an individual visual direction, suggested colour roles, recommended Google Fonts, composition and behaviour, explicit anti-pattern, and external reference. The site's linked monograph is the primary source for its identity; specific existing palette values are noted only where retrieved. Palettes listed as proposed use canvas / ink / accent unless extra roles are specified. Fonts are legitimate design suggestions, often modern substitutes rather than historical reproductions; verify glyph coverage and licensing. External references may be archives, emulators or analogous live products when a faithful modern website does not exist. The proposed high-value test uses the same canonical application state. All suggested changes require browser inspection before deciding whether they are already implemented.

### 7.1. Swiss Style

[Live monograph](https://interfaces.apps.jbl2024.com/styles/swiss.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-swiss.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-swiss.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-swiss.html)

**Assessment / direction.** Keep the disciplined typographic hierarchy; this is a foundational reference implementation, not just a monochrome theme. The documented palette (#f3f1e8, #171717, #b62920, #d6d3c8) is coherent; reserve the red for editorial priority and selection, not every control.

**Proposed palette.** `#F3F1E8 / #171717 / #B62920`.

**Suggested Google Fonts.** [Inter](https://fonts.google.com/specimen/Inter), [Archivo](https://fonts.google.com/specimen/Archivo).

**Layout and applications.** Use a 12-column grid with unequal spans; Pulse's primary weather reading can occupy 5 columns, energy 4, status 3. Archive should use aligned title, date and metadata columns; The Daily should use a single dominant story and a precise baseline rhythm.

**Interaction and validation.** Use numbered sections, underlined links and a solid red selected marker plus label; compare against Ulm to demonstrate how geometry and pictograms change a task.

**Do / don't.** Do use a consistent baseline and asymmetrical composition; don't make identical cards, centre all text or regard red as the style itself.

**Reference sites.** [Poster House — The Swiss Grid](https://swissgrid.posterhouse.org/) — historical exhibition; [Swiss Typefaces in use](https://www.swisstypefaces.com/in-use/) — typographic reference.

### 7.2. Newspaper Editorial

[Live monograph](https://interfaces.apps.jbl2024.com/styles/editorial.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-editorial.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-editorial.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-editorial.html)

**Assessment / direction.** The documented paper/ink palette (#faf7ee, #23201c, #75503a, #c8c0b4) and hierarchy-oriented monograph are convincing. Distinguish it from Luxury Editorial by its denser information hierarchy and public news rhythm.

**Proposed palette.** `#FAF7EE / #23201C / #75503A`.

**Suggested Google Fonts.** [Newsreader](https://fonts.google.com/specimen/Newsreader), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3).

**Layout and applications.** Make The Daily a broadsheet with lead, deck, byline, secondary story column, dateline and fine rules. Pulse should read as a daily briefing with a prominent disruption headline when relevant; Archive as an annotated index.

**Interaction and validation.** Use section navigation and real anchor links; reveal story detail without losing the reading position. A saved article should have a typographic mark, not a floating icon alone.

**Do / don't.** Do vary headlines by editorial importance; don't use serif fonts as a substitute for hierarchy, cram five columns onto mobile or turn articles into equally sized cards.

**Reference sites.** [The Guardian](https://www.theguardian.com/) — live news publication; [Financial Times](https://www.ft.com/) — live editorial hierarchy.

### 7.3. Neo-Brutalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/brutal.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-brutal.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-brutal.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-brutal.html)

**Assessment / direction.** The current documented yellow/lavender/ink palette is appropriate and energetic. To mature it, reduce the number of equally loud surfaces and give each hard shadow a reason.

**Proposed palette.** `#F5DE78 / #151515 / #C7B5EE / #FFFDF4`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Archivo Black](https://fonts.google.com/specimen/Archivo+Black).

**Layout and applications.** Use large asymmetrical poster-like fields and 2–3px dark outlines. In Pulse, give the lead metric a bold frame and use plain rows for supporting information. In Archive make the search bar the dominant action.

**Interaction and validation.** A raised button depresses into its offset shadow on activation; distinct focus rings remain visible; active selections use both fill and text.

**Do / don't.** Do reserve hard shadows for actionable objects; don't outline every paragraph, use arbitrary pastel combinations or mistake broken navigation for rebellion.

**Reference sites.** [Neobrutalism components](https://www.neobrutalism.dev/docs/) — working component reference; [Gumroad](https://gumroad.com/) — commercial design reference, check current treatment.

### 7.4. Skeuomorphism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/skeuo.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-skeuo.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-skeuo.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-skeuo.html)

**Assessment / direction.** The monograph describes a wooden enclosure, glazed meter, metal key banks and paper records. The right ambition is a coherent physical metaphor rather than nostalgia for its own sake. Avoid overlap with Braun, Mechanical Digitalism and Giscardpunk.

**Proposed palette.** `#DCC9A5 / #29241C / #8F542B / #B08D54`.

**Suggested Google Fonts.** [Lora](https://fonts.google.com/specimen/Lora), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Choose one material assembly per product: wood case with metal instrument face for Pulse, bound folio for Daily, indexed paper drawer for Archive. Build bevel, inset and lighting from common geometry.

**Interaction and validation.** An actual toggle changes position; distinguish a read-only dial from adjustable controls; pressed buttons stay recessed only if selected. Native semantics remain available.

**Do / don't.** Do establish a consistent light source and tactile affordances; don't add fake stitching, unusable knobs, page turning delays or simulated dirt.

**Reference sites.** [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) — interaction reference, not historical skeuomorphism; [Infinite Mac](https://infinitemac.org/) — working historical Aqua/older Mac systems.

### 7.5. Giscardpunk

[Live monograph](https://interfaces.apps.jbl2024.com/styles/retro.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-retro.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-retro.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-retro.html)

**Assessment / direction.** The deployed monograph now describes a French télématique service terminal, with locally bundled VT323 and no analogue dial. That is a stronger, more specific proposition than the older beige dashboard screenshot. Preserve this Minitel-inspired identity; don't revert it to generic industrial gauges. The 1970s/1980s chronology is explicitly speculative.

**Proposed palette.** `#D4C6A9 / #303229 / #F4C078 / #1B251E`.

**Suggested Google Fonts.** [VT323](https://fonts.google.com/specimen/VT323), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed).

**Layout and applications.** Enclose a coherent character-led display in warm ivory housing; use numbered service contents, section codes, inverse-video selection and a physical function-key strip. The Daily should feel like a bulletin service, Archive like a searchable directory; keep the outer publication chrome separate.

**Interaction and validation.** Provide genuine Guide, Contents, Return and selection keys only where supported. Add a visible service title and return path; test the same functional tasks with keyboard and touch. VT323 should remain generous and readable.

**Do / don't.** Do use screen/housing contrast and real service navigation; don't add scanline flicker, fake connection progress, phone charges, decorative keys or a fixed 40-column screen. Distinguish it from Cassette Futurism by service rather than machinery.

**Reference sites.** [MiniPavi](https://www.minipavi.fr/emulminitel/index.php) — working Minitel reference; [Centre Pompidou](https://www.centrepompidou.fr/) — historical French industrial design research.

### 7.6. Terminal UI

[Live monograph](https://interfaces.apps.jbl2024.com/styles/terminal.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-terminal.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-terminal.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-terminal.html)

**Assessment / direction.** The most useful interpretation is a text-first working environment, not a green dashboard skin. Choose a coherent terminal convention and differentiate it from windowed TUI entries.

**Proposed palette.** `#111A15 / #BDE5B2 / #EACB76`.

**Suggested Google Fonts.** [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono).

**Layout and applications.** Use aligned character-like columns, explicit command/section labels, a concise status line and a reading region. Keep actual text rather than rasterized terminal screens. Archive can use a query prompt and result rows.

**Interaction and validation.** Offer native input plus Enter, Tab and explicit command buttons; provide a concise working help panel. Compare plain terminal with Borland's menu/dialog system.

**Do / don't.** Do use monospace alignment and text state; don't add random hacker text, matrix rain, fake commands or animation that delays reading.

**Reference sites.** [Textual documentation](https://textual.textualize.io/) — working TUI patterns; [Charm](https://charm.sh/) — terminal tools.

### 7.7. Bauhaus

[Live monograph](https://interfaces.apps.jbl2024.com/styles/bauhaus.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-bauhaus.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-bauhaus.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-bauhaus.html)

**Assessment / direction.** Translate the idea of elementary forms and functional construction rather than repeating a circle/triangle/square poster cliché. Distinguish from De Stijl through a more varied constructive vocabulary.

**Proposed palette.** `#F0EDE2 / #232323 / #C73828 / #E2B840 / #254B9B`.

**Suggested Google Fonts.** [Jost](https://fonts.google.com/specimen/Jost), [Barlow](https://fonts.google.com/specimen/Barlow).

**Layout and applications.** Make geometry organize operations: rectangular data blocks, circular readout, linear chart. The Daily uses an asymmetric type-led composition; Archive can use modular search and results.

**Interaction and validation.** Use simple symbols only with labels, consistent size and function-based colour. Let geometry signal task roles, not just decoration.

**Do / don't.** Do reduce the interface to purposeful primary elements; don't spray primary-colour shapes randomly or mimic Bauhaus posters without usable navigation.

**Reference sites.** [Bauhaus Dessau](https://bauhaus-dessau.de/en/) — institution and collections; [Bauhaus Archive](https://www.bauhaus.de/en/) — historical reference.

### 7.8. Constructivism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/constructivism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-constructivism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-constructivism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-constructivism.html)

**Assessment / direction.** A strong concept if direction is meaningful. It should communicate urgency and collective information, not apply red diagonals to ordinary rectangles. Distinguish from Cyberpunk through print-like graphic construction and limited inks.

**Proposed palette.** `#EFE6D1 / #1F1E1C / #BA2920`.

**Suggested Google Fonts.** [Oswald](https://fonts.google.com/specimen/Oswald), [PT Sans](https://fonts.google.com/specimen/PT+Sans).

**Layout and applications.** Use angled graphic headings, asymmetric red/black editorial fields, strong left-to-right reading direction and straight text columns. In Pulse, promote the travel disruption as a directional typographic banner; reserve diagonals for framing.

**Interaction and validation.** Directional arrows connect real controls to destinations; avoid rotated input labels and distorted data. Archive's search results stay aligned.

**Do / don't.** Do use diagonals to direct attention; don't rotate long text, make all content red or invent political slogans.

**Reference sites.** [Poster House](https://posterhouse.org/) — historical poster exhibitions; [MoMA collection](https://www.moma.org/collection/) — constructivist artefacts.

### 7.9. De Stijl

[Live monograph](https://interfaces.apps.jbl2024.com/styles/de-stijl.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-de-stijl.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-de-stijl.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-de-stijl.html)

**Assessment / direction.** The orthogonal composition should allocate functional regions as planes, not decorate the same dashboard with Mondrian colours.

**Proposed palette.** `#F8F5EC / #181818 / #C92C25 / #E6BC26 / #2545A1`.

**Suggested Google Fonts.** [Archivo](https://fonts.google.com/specimen/Archivo), [Work Sans](https://fonts.google.com/specimen/Work+Sans).

**Layout and applications.** Use a strict orthogonal grid with continuous black dividers and unequal rectangular regions. A red region could contain an active task; blue and yellow should have limited, consistent roles. Archive can divide results and inspection into unequal planes.

**Interaction and validation.** Focus moves through predictable reading order despite asymmetry. On mobile reorder regions as meaningful sections, not a miniature painting.

**Do / don't.** Do make the black grid structural; don't use checkerboards, rounded containers or rely on colour alone for categories.

**Reference sites.** [Kunstmuseum Den Haag](https://www.kunstmuseum.nl/en) — De Stijl collection context; [Mondriaanhuis](https://www.mondriaanhuis.nl/en/) — historical reference.

### 7.10. Art Deco

[Live monograph](https://interfaces.apps.jbl2024.com/styles/art-deco.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-art-deco.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-art-deco.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-art-deco.html)

**Assessment / direction.** The strength is geometric rhythm and refined display typography. Avoid turning a data application into a gold wedding invitation. Separate restrained graphic ornament from legible reading text.

**Proposed palette.** `#F4E9D1 / #212B29 / #9C723A / #153E3A`.

**Suggested Google Fonts.** [Poiret One](https://fonts.google.com/specimen/Poiret+One), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3).

**Layout and applications.** Use stepped frames, axial symmetry for primary entrances, repeated geometric bands and a measured hierarchy. The Daily can have a decorative masthead and restrained column rules; Archive can use a strong index frame.

**Interaction and validation.** Selection uses a solid accent and labelled state; ornament remains noninteractive. Keep body typography readable and charts free from gold lines on cream.

**Do / don't.** Do use geometric motifs at thresholds; don't overuse metallic gradients, thin display type or ornamental borders around every fact.

**Reference sites.** [V&A](https://www.vam.ac.uk/) — historical design collections; [Palais de la Porte Dorée](https://www.palais-portedoree.fr/) — architectural reference.

### 7.11. New Wave Typography

[Live monograph](https://interfaces.apps.jbl2024.com/styles/new-wave.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-new-wave.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-new-wave.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-new-wave.html)

**Assessment / direction.** This should be a deliberate departure from Swiss regularity, with visible typographic experimentation rather than a random layout. The content hierarchy must still be recoverable.

**Proposed palette.** `#F3F0E9 / #222222 / #EC4B37 / #3D4DB0`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex Sans Condensed](https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed).

**Layout and applications.** Expose a grid and let select headers break its scale or alignment; layer large type and contrasting weights in the Daily. Archive's results remain a stable column with expressive index labels.

**Interaction and validation.** Use clear focus outlines and stable action targets; avoid changing DOM order just to achieve a visual overlap. Compare with Swiss under the same article selection.

**Do / don't.** Do break rules consciously; don't collide body text with other elements, imitate printing errors or use unreadable rotation.

**Reference sites.** [Fonts In Use](https://fontsinuse.com/) — typography applications; [Design Reviewed](https://designreviewed.com/) — historical graphic design archive.

### 7.12. Memphis Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/memphis.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-memphis.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-memphis.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-memphis.html)

**Assessment / direction.** Playful contrasting objects are a legitimate interface language, but make this a spatial composition with distinctive shapes, not a confetti background. Distinguish from Corporate Memphis by structural pattern and furniture-like object identity.

**Proposed palette.** `#F5E9CE / #262342 / #EF6369 / #38A8A0 / #F5BD39`.

**Suggested Google Fonts.** [Fredoka](https://fonts.google.com/specimen/Fredoka), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk).

**Layout and applications.** Use a few expressive shaped panels with patterned edge details; pair a bold metric module with a more neutral status list. The Daily can use collage-like article blocks with readable editorial flow.

**Interaction and validation.** Make buttons visually and mechanically distinct from decorative shapes; use explicit selected state. Use pattern only at edges, never under text.

**Do / don't.** Do embrace irregular but balanced composition; don't mix every pattern, use low-contrast candy text or make all surfaces equally loud.

**Reference sites.** [Memphis Milano](https://www.memphis.it/) — historical product reference; [Vitra Design Museum](https://collection.design-museum.de/en/) — design collection.

### 7.13. Ulm School / Systematic Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/ulm.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-ulm.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-ulm.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-ulm.html)

**Assessment / direction.** A promising practical design system. Unlike Swiss, the differentiator is semantic visual coding and consistent operational signage. The duplicate DNA with ISOTYPE/Civic deserves independent reassessment.

**Proposed palette.** `#F5F5EF / #20282B / #146A91 / #D66A28`.

**Suggested Google Fonts.** [Barlow](https://fonts.google.com/specimen/Barlow), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Group tasks using consistent pictograms, colour-coded routes and modular signs. In Pulse each service gets a labelled icon and location within a system; Archive uses repeatable metadata signs and route-like navigation.

**Interaction and validation.** Use pictograms plus clear words, standardized control positions and predictable task flow. Compare to Swiss using a service disruption.

**Do / don't.** Do derive symbols from a common grid and grammar; don't treat the 1972 Olympic aesthetic as multicoloured decoration or depend on icons alone.

**Reference sites.** [HfG Archiv Ulm](https://hfg-archiv.museumulm.de/) — historical archive; [Otl Aicher](https://www.otl-aicher.de/) — design context.

### 7.14. Braun Functionalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/braun.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-braun.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-braun.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-braun.html)

**Assessment / direction.** The documented pale chassis and distinct control/readout banks are a sound foundation. This should be the most disciplined industrial entry: fewer colours and a clear separation of operation and observation. Avoid the exact same treatment as generic instrumentation.

**Proposed palette.** `#E3DFD4 / #272B29 / #B34B12 / #F4F1E9`.

**Suggested Google Fonts.** [Barlow](https://fonts.google.com/specimen/Barlow), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a matte ivory or silver front panel, precise labelled control strip, rectangular readouts, ventilation slots only if meaningful, and a single small orange or red switch. Archive can be a compact office appliance.

**Interaction and validation.** Buttons have a visible mechanical state; values are not mistaken for controls. Label the unit and range selection beside the relevant display.

**Do / don't.** Do make operation self-explanatory; don't add fake dials, gratuitous chrome or orange everywhere. Less, but better.

**Reference sites.** [Vitsœ — Dieter Rams](https://www.vitsoe.com/us/about/good-design) — primary design principles; [Braun](https://www.braun.com/) — product reference.

### 7.15. Olivetti Modernism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/olivetti.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-olivetti.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-olivetti.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-olivetti.html)

**Assessment / direction.** Humanistic office-machine design is richer than a beige keyboard aesthetic. Emphasise Italian industrial colour, purposeful typography and the document as a physical object.

**Proposed palette.** `#E5E3D3 / #2B3330 / #A64432 / #4E8179`.

**Suggested Google Fonts.** [Figtree](https://fonts.google.com/specimen/Figtree), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Compose an editorial document surface alongside a compact coloured command spine; use precise mechanical geometry without a cold industrial feel. Archive is a natural anchor: typed record slips, working index and inspection.

**Interaction and validation.** Treat search as a clear purposeful command area; selection opens a document object and keeps the query visible. Use tactile affordances selectively.

**Do / don't.** Do balance human-scale lettering with clean industrial structure; don't clone Braun's panel or use faux typewriter textures on paragraphs.

**Reference sites.** [Associazione Archivio Storico Olivetti](https://www.archiviostoricolivetti.it/) — historical archive; [Vitra Design Museum](https://collection.design-museum.de/en/) — product collections.

### 7.16. High-Tech Architecture

[Live monograph](https://interfaces.apps.jbl2024.com/styles/high-tech.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-high-tech.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-high-tech.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-high-tech.html)

**Assessment / direction.** Expose systems and connections, not decoration inspired by ducts. The design works best when the infrastructure of the application becomes understandable.

**Proposed palette.** `#E6E9E7 / #253038 / #D45E27 / #246E98`.

**Suggested Google Fonts.** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Make rails, connections and service groups visible; use a technical plan-like structure with explicit boundary and routing. Pulse's weather, power and status regions share a labelled service spine.

**Interaction and validation.** Navigate through functional subsystem groups; use line patterns and labels in addition to colour. A detail view should explain the connection to the whole.

**Do / don't.** Do use exposed structure to show relationships; don't draw fake pipes, tangled connection lines or decorative engineering gibberish.

**Reference sites.** [Centre Pompidou](https://www.centrepompidou.fr/) — architectural context; [Grafana Play](https://play.grafana.org/) — working technical dashboard analogy.

### 7.17. Architectural Brutalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/architectural-brutalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-architectural-brutalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-architectural-brutalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-architectural-brutalism.html)

**Assessment / direction.** This should be materially and structurally different from Web Brutalism and Neo-Brutalism: mass, repetition, deliberate restraint and exposed structural order.

**Proposed palette.** `#D0CFCA / #232323 / #515650`.

**Suggested Google Fonts.** [Archivo](https://fonts.google.com/specimen/Archivo), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed).

**Layout and applications.** Use strong monochrome blocks, deep structural separators and repeated vertical modules. One large volume houses the primary metric; subsidiary work areas feel cut from the same material. Archive uses heavy aligned slabs and thin metadata lines.

**Interaction and validation.** Explicit controls carved into a rigid frame, with clear contrast and focus state. Preserve readable density and mobile linearization.

**Do / don't.** Do derive visual weight from layout; don't confuse raw HTML with concrete architecture or coat text in texture.

**Reference sites.** [Barbican](https://www.barbican.org.uk/) — architectural institution; [SOS Brutalism](https://www.sosbrutalism.org/) — historical building archive.

### 7.18. Instrumentation Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/instrumentation.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-instrumentation.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-instrumentation.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-instrumentation.html)

**Assessment / direction.** Make this a technical instrument rather than Braun-style consumer minimalism. Emphasise calibrated measurements, scales, units and clear status ownership. The identical Braun DNA profile is not sufficiently discriminating.

**Proposed palette.** `#D6D9D4 / #212D31 / #CC9027 / #427A57`.

**Suggested Google Fonts.** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use an instrument rack with calibrated axes and a compact controls bank. Pulse is the main showcase: every numeric display has units and scale context, statuses use named lamps and separate alarm severity.

**Interaction and validation.** Read-only gauges must not appear operable; switches are discrete and labelled. Provide equivalent text and accessible value readout. Preserve data precision and avoid misleading alarm colours.

**Do / don't.** Do group controls by instrument; don't add uncalibrated needles or meaningless ticks, fake telemetry or blinking status lamps.

**Reference sites.** [Grafana Play](https://play.grafana.org/) — working monitoring dashboard; [NASA](https://www.nasa.gov/) — instrumentation research context.

### 7.19. Japanese Functional Minimalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/japanese-minimalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-japanese-minimalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-japanese-minimalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-japanese-minimalism.html)

**Assessment / direction.** The idea is useful but broad: name specific design principles rather than treating Japanese design as a single national aesthetic. Quiet materials and task clarity should differentiate it from generic Radical Minimalism.

**Proposed palette.** `#F2F0E9 / #33332F / #735F4A`.

**Suggested Google Fonts.** [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New), [Noto Serif JP](https://fonts.google.com/specimen/Noto+Serif+JP).

**Layout and applications.** Use warm neutral surfaces, softly measured rhythm, few separators and careful alignment. Archive can foreground one readable record and allow contextual discovery; Pulse should display essential facts without visual noise.

**Interaction and validation.** Reveal secondary information through stable, clearly labelled controls. Keep all tasks available and maintain clear contrast and touch targets.

**Do / don't.** Do keep absence of ornament purposeful; don't equate minimalism with tiny pale text, stereotypical Zen imagery or hidden features.

**Reference sites.** [MUJI](https://www.muji.com/) — live product and brand reference; [Japan House London](https://www.japanhouselondon.uk/) — design context.

### 7.20. Xerox PARC / Star

[Live monograph](https://interfaces.apps.jbl2024.com/styles/xerox-star.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-xerox-star.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-xerox-star.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-xerox-star.html)

**Assessment / direction.** The live text describes document-shaped buttons and an inspection pane. This is a compelling object-centric alternative to conventional dashboards. Preserve it as a translation, not emulation.

**Proposed palette.** `#D4D4C9 / #101410 / #202820 / #FFFFFF`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use monochrome desktop objects with clearly labelled document sheets, a shared command strip and a selected document view. Archive is the flagship; Pulse can treat readings as sheets, not isolated SaaS cards.

**Interaction and validation.** Selection first, action second; opening a document updates a persistent reading region. Support double-click as optional, never required. Keyboard access to every object.

**Do / don't.** Do preserve document-centric tasks; don't create decorative folder icons or require drag-and-drop.

**Reference sites.** [Computer History Museum](https://computerhistory.org/) — historical computing archive; [DigiBarn](https://digibarn.com/) — historical UI references.

### 7.21. Classic Macintosh

[Live monograph](https://interfaces.apps.jbl2024.com/styles/macintosh.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-macintosh.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-macintosh.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-macintosh.html)

**Assessment / direction.** The monograph explicitly uses system monospace as a substitute; that is honest but a weak approximation of the original proportional bitmap UI type. A pixel font for titles and native readable body text would sharpen the identity.

**Proposed palette.** `#FFFFFF / #111111 / #808080`.

**Suggested Google Fonts.** [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use black/white window frames, stippled title bars, compact menus and spatially separated named work windows. Archive should display selected documents in a reading window, not simply show a white card grid.

**Interaction and validation.** Implement only actual window/command actions, with visible selection and focus. Maintain keyboard reachability; do not make double-click mandatory.

**Do / don't.** Do use patterns and inversion to differentiate state; don't use arbitrary green accents, fake close boxes or pixel fonts for long articles.

**Reference sites.** [Infinite Mac](https://infinitemac.org/1984-01-24-system-1.0) — working historical system; [System.css](https://sakofchit.github.io/system.css/) — browser CSS interpretation.

### 7.22. NeXTSTEP

[Live monograph](https://interfaces.apps.jbl2024.com/styles/nextstep.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-nextstep.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-nextstep.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-nextstep.html)

**Assessment / direction.** Focus on the workstation's distinctive inspector, shelf, dock and visual weight rather than a generic gray desktop. It is an excellent contrast with both Windows 95 and Classic Macintosh.

**Proposed palette.** `#C2C2C2 / #232323 / #4D5861 / #F7F7F7`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use charcoal title strips, beveled controls, a stable inspection panel and a shelf-like navigation zone. Archive's collection, selection and inspector coexist; Pulse could keep a compact inspector for measurement context.

**Interaction and validation.** Selection updates inspector without changing workspace; menu commands act on the selected object. Implement dock items only for genuine views.

**Do / don't.** Do express task ownership and precise relief; don't reproduce macOS Aqua gloss, generic floating cards or fake desktop clutter.

**Reference sites.** [Infinite Mac NeXT systems](https://infinitemac.org/?filter=next) — working emulation; [GNUstep](https://www.gnustep.org/) — related desktop toolkit.

### 7.23. Unix Workstation Aesthetic

[Live monograph](https://interfaces.apps.jbl2024.com/styles/unix-workstation.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-unix-workstation.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-unix-workstation.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-unix-workstation.html)

**Assessment / direction.** Pick an explicitly named lineage (Motif/CDE or SGI IRIX) or label variants; they are not one visual system. Prioritise dense workspace behaviour over theme decoration.

**Proposed palette.** `#B2B7AC / #202B33 / #366B7E / #C9A451`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use compact beveled toolbar, menu bar, workspace switcher and fixed inspection panes. A functional split view in Archive is stronger than faux multi-window chrome. Pulse uses data grids and operational tabs.

**Interaction and validation.** Real menus, tabs and selected-record actions; support predictable keyboard focus. Use one window system and consistent state roles.

**Do / don't.** Do use technical density and visible tools; don't mix random X11, Windows and Macintosh decorations.

**Reference sites.** [CDE project](https://sourceforge.net/projects/cdesktopenv/) — working historical desktop source; [ToastyTech GUI Gallery](https://toastytech.com/guis/) — historical screenshots.

### 7.24. Early Web / Hypertext

[Live monograph](https://interfaces.apps.jbl2024.com/styles/early-web.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-early-web.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-early-web.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-early-web.html)

**Assessment / direction.** The strongest idea is a document-centred information architecture, not animated GIF nostalgia. Links should be the primary interaction material and the content should work as real documents.

**Proposed palette.** `#FFFFFF / #151515 / #0000AA / #551A8B`.

**Suggested Google Fonts.** Use browser serif, optionally [Noto Serif](https://fonts.google.com/specimen/Noto+Serif), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use semantic headings, visible underlined hyperlinks, compact indexes, document sections and tables where justified. The Daily should link from a homepage index to articles; Archive should feel like a navigable hypertext directory.

**Interaction and validation.** Use true anchors with visited states, native browser history and meaningful back links. Avoid replacing them with JS-only navigation. Serve actual static content if possible.

**Do / don't.** Do preserve native browser conventions; don't force retro tiled wallpaper, autoplay sound or fake broken images.

**Reference sites.** [CERN first website](https://info.cern.ch/) — historical hypertext; [Web Design Museum](https://www.webdesignmuseum.org/) — historical web archive.

### 7.25. Frutiger Aero

[Live monograph](https://interfaces.apps.jbl2024.com/styles/frutiger-aero.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-frutiger-aero.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-frutiger-aero.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-frutiger-aero.html)

**Assessment / direction.** The aesthetic needs environmental imagery and coherent glossy material, not just a gradient. Separate it from Apple Aqua (desktop controls) and Solarpunk (ecological systems).

**Proposed palette.** `#E4F6FC / #183B50 / #1184BD / #69A943`.

**Suggested Google Fonts.** [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), [Lato](https://fonts.google.com/specimen/Lato).

**Layout and applications.** Use locally authored nature-inspired background illustration, translucent framing and glossy accent controls surrounding opaque data surfaces. Pulse is the natural showcase with sky, water and weather cues.

**Interaction and validation.** Use distinct raised controls with obvious focus and no dependence on moving bubbles or animation. Add reduced-motion treatment and a high-contrast fallback.

**Do / don't.** Do integrate natural imagery with information; don't put small white text on a bright sky or use unlicensed stock images.

**Reference sites.** [Web Design Museum Windows websites](https://www.webdesignmuseum.org/exhibitions/windows-websites) — historical examples; [CARI](https://cari.institute/aesthetics) — aesthetic research index.

### 7.26. Y2K Futurism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/y2k.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-y2k.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-y2k.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-y2k.html)

**Assessment / direction.** Treat it as a period-specific digital-device visual language: chrome, translucent material, fluid shapes and technical optimism. It should differ from glassy Aero and green-screen Cassette Futurism.

**Proposed palette.** `#CDD5DF / #1B263B / #5557BC / #93C9D0`.

**Suggested Google Fonts.** [Michroma](https://fonts.google.com/specimen/Michroma), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk).

**Layout and applications.** Use asymmetrical device-shaped interface modules and restrained metallic edges; keep a large neutral reading surface in Archive and Daily. Pulse can have a compact digital console with one distinctive curved control housing.

**Interaction and validation.** Controls have explicit selected/pressed states and normal keyboard operation; decorative shapes must not intercept clicks. Use a static material fallback.

**Do / don't.** Do make forms feel engineered; don't use every gradient, chrome text for body copy or excessive floating bubbles.

**Reference sites.** [Web Design Museum](https://www.webdesignmuseum.org/) — period web references; [CARI](https://cari.institute/aesthetics) — aesthetic research index.

### 7.27. Windows 95

[Live monograph](https://interfaces.apps.jbl2024.com/styles/windows95.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-windows95.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-windows95.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-windows95.html)

**Assessment / direction.** Focus on the familiar desktop workflow, compact gray controls and active-window state. Its DNA should differ from monochrome Macintosh and Aqua. A faithful component vocabulary is more important than a faux wallpaper.

**Proposed palette.** `#C0C0C0 / #111111 / #000080 / #008080`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use a task/window frame, active navy title, gray toolbars, sharp bevels and clear document area. Archive can have explorer-like record list and inspector; Pulse uses property dialogs and status bar.

**Interaction and validation.** Implement actual menus or tabs and real keyboard behaviour; disabled controls have explicit semantics. Keep a window title distinct from action controls.

**Do / don't.** Do reproduce raised/recessed states and selection contrast; don't use XP gradients, modern rounded cards or nonfunctional Start buttons.

**Reference sites.** [98.css](https://jdan.github.io/98.css/) — working CSS recreation of related Windows 98 controls; [PCjs](https://www.pcjs.org/) — historical browser emulator.

### 7.28. Amiga Workbench

[Live monograph](https://interfaces.apps.jbl2024.com/styles/amiga.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-amiga.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-amiga.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-amiga.html)

**Assessment / direction.** Pick a specific Workbench era and use its distinctive palette deliberately. Don't make it a generic Unix theme with a new accent.

**Proposed palette.** `#5278A0 / #17212B / #F0A84A / #F3F3DF`.

**Suggested Google Fonts.** [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use contrasting desktop/work regions, compact title strips, icon-labelled document objects and legible data panes. Archive benefits from the object-oriented file drawer metaphor.

**Interaction and validation.** Make navigation and document selection real; retain explicit focus and selected record state. Use keyboard equivalence rather than mouse-only desktop gestures.

**Do / don't.** Do preserve high-contrast blue/orange period character; don't mix Windows title bars or require tiny original-resolution text.

**Reference sites.** [Amiga Forever](https://www.amigaforever.com/) — historical system resource; [ToastyTech GUI Gallery](https://toastytech.com/guis/) — historical interface archive.

### 7.29. OS/2 Warp

[Live monograph](https://interfaces.apps.jbl2024.com/styles/os2.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-os2.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-os2.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-os2.html)

**Assessment / direction.** Focus on Workplace Shell's object-centric environment instead of another Windows 95 clone. A precise icon/object vocabulary is the distinguishing factor.

**Proposed palette.** `#D0D0C8 / #25282A / #3D6D8C / #FFFFFF`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a workplace folder/object view, contextual properties inspector and strong title-bar grouping. Archive should distinguish container objects, individual records and properties.

**Interaction and validation.** Object selection reveals available commands; use explicit keyboard selection and a usable context menu with equivalent visible actions.

**Do / don't.** Do communicate object ownership and properties; don't use generic Explorer styling or claim true OS/2 emulation.

**Reference sites.** [ToastyTech GUI Gallery](https://toastytech.com/guis/) — historical GUI archive; [OS/2 World](https://www.os2world.com/) — community resource.

### 7.30. Apple Aqua

[Live monograph](https://interfaces.apps.jbl2024.com/styles/aqua.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-aqua.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-aqua.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-aqua.html)

**Assessment / direction.** The live monograph's pinstripes/glossy controls/white well is a good distinction. Its documented blue palette conflicts with the exact monochrome-like DNA shared by Macintosh and Windows 95; revise the scores after visual inspection.

**Proposed palette.** `#DFE5EC / #203043 / #175FAC / #F4F7FB`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans).

**Layout and applications.** Use restrained pinstriped chrome, compact toolbar, luminous blue default action and pristine document region. Maintain visual differences between sidebar, tool controls and document.

**Interaction and validation.** Use actual focus, pressed and default states; a blue button indicates default action only when supported. Avoid material effects on body text.

**Do / don't.** Do use gloss as affordance; don't make every region transparent or apply modern Apple material indiscriminately to an early Aqua study.

**Reference sites.** [Infinite Mac OS X](https://infinitemac.org/?filter=macosx) — historical working systems; [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) — modern accessibility/interaction reference.

### 7.31. MS-DOS TUI

[Live monograph](https://interfaces.apps.jbl2024.com/styles/msdos.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-msdos.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-msdos.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-msdos.html)

**Assessment / direction.** A character-mode interface should not be rated as highly physically material as cassette equipment unless the rendered version actually simulates hardware. Decide whether this is command-first DOS or an application TUI; preserve distinction from Borland.

**Proposed palette.** `#111111 / #D8D8D8 / #55FFFF / #FFFF55`.

**Suggested Google Fonts.** [VT323](https://fonts.google.com/specimen/VT323), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use fixed-width content, simple separators and command/status line. The Daily can be a document bulletin; Archive uses an input prompt and dense result table. Avoid unnecessary graphical bevels.

**Interaction and validation.** Provide actual shortcuts, visible input and clear Enter/Tab instructions. A command palette must execute real actions, not just display commands.

**Do / don't.** Do use character-cell logic and clear text; don't add fake command echoes, inaccessible blinking cursor or require an exact 80-column display.

**Reference sites.** [PCjs](https://www.pcjs.org/) — historical DOS browser environment; [FreeDOS](https://www.freedos.org/) — command-line reference.

### 7.32. Palm OS

[Live monograph](https://interfaces.apps.jbl2024.com/styles/palm.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-palm.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-palm.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-palm.html)

**Assessment / direction.** The small-screen task-centric design is the opportunity. Rather than reproducing a device image on desktop, make the software intentionally compact and direct.

**Proposed palette.** `#DCE2C5 / #293128 / #59775A`.

**Suggested Google Fonts.** [Silkscreen](https://fonts.google.com/specimen/Silkscreen), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a narrow portrait task area, single primary action, compact lists and simple two-state controls. Archive can be a record list with one record detail; Pulse shows concise status and page navigation.

**Interaction and validation.** Use tap-size controls, back action and explicit view switching. Preserve long-content reflow instead of cropping a 160px screen.

**Do / don't.** Do build one task per screen; don't shrink fonts to device resolution, require a stylus or leave fake hardware buttons.

**Reference sites.** [PalmDB](https://palmdb.net/) — historical software archive; [Internet Archive](https://archive.org/) — historical handheld software research.

### 7.33. HyperCard

[Live monograph](https://interfaces.apps.jbl2024.com/styles/hypercard.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-hypercard.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-hypercard.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-hypercard.html)

**Assessment / direction.** Its meaningful distinction is stack/card navigation and relationships, not generic card UI. Make the model explicit in the application and monograph.

**Proposed palette.** `#FAFAFA / #181818 / #777777`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [Space Mono](https://fonts.google.com/specimen/Space+Mono).

**Layout and applications.** Use a monochrome stack with labelled card count, previous/next, index and an actual reading record. The Daily can be an edition stack; Archive records have working linked cards and a contents index.

**Interaction and validation.** Make back/next and cross-card links real, preserve position and avoid circular dead ends. Provide keyboard shortcuts only with visible help.

**Do / don't.** Do treat cards as navigable documents; don't use the word card to justify a grid of unrelated SaaS panels.

**Reference sites.** [Infinite Mac](https://infinitemac.org/) — historical Mac software environment; [HyperCard Online archive](https://archive.org/details/hypercardstacks) — historical stack research.

### 7.34. Cassette Futurism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/cassette.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-cassette.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-cassette.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-cassette.html)

**Assessment / direction.** This should be modular, repairable imagined machinery, not a duplicate of Minitel service logic. The defining contrast with Giscardpunk is equipment modules and physical operations.

**Proposed palette.** `#B5A68B / #232822 / #DDA45A / #78917B`.

**Suggested Google Fonts.** [Rajdhani](https://fonts.google.com/specimen/Rajdhani), [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono), [VT323](https://fonts.google.com/specimen/VT323).

**Layout and applications.** Build a rack of labelled replaceable modules with dark recessed displays and a strip of physical-looking keys. Pulse's weather and energy channels are separate modules; the service warning is an actual labelled alert.

**Interaction and validation.** Use discrete selector positions, working keys and real signal states. Maintain text equivalents; avoid forced boot animations and scanlines.

**Do / don't.** Do design like a manufactured modular console; don't turn it into a generic green terminal, copy a movie interface verbatim or draw unusable controls.

**Reference sites.** [MiniPavi](https://www.minipavi.fr/) — adjacent period terminal technology; [DigiBarn](https://digibarn.com/) — period hardware and computing archive.

### 7.35. Space Age Modernism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/space-age.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-space-age.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-space-age.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-space-age.html)

**Assessment / direction.** The key is optimistic sculptural geometry, not only circles around values. Distinguish from Atompunk via clean late-1960s/early-1970s materials and forms.

**Proposed palette.** `#F6F4E9 / #2B3038 / #E35F27 / #91A9B6`.

**Suggested Google Fonts.** [Jost](https://fonts.google.com/specimen/Jost), [Michroma](https://fonts.google.com/specimen/Michroma).

**Layout and applications.** Use an integrated white/ivory shell and a few circular or orbital modules around a stable content axis. The Daily could use circular graphic accents but rectangular readable columns. Keep data scales honest.

**Interaction and validation.** Physical-looking selectors or push controls have real semantic states. Radial elements represent data only when meaningful; use conventional controls as equivalents.

**Do / don't.** Do make sculptural shape organize functions; don't put long paragraphs in circles, use arbitrary orbit lines or imitate science-fiction movie props literally.

**Reference sites.** [Vitra Design Museum](https://collection.design-museum.de/en/) — space-age product archive; [Cooper Hewitt](https://collection.cooperhewitt.org/) — industrial design references.

### 7.36. Corporate Dystopian

[Live monograph](https://interfaces.apps.jbl2024.com/styles/corporate-dystopian.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-corporate-dystopian.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-corporate-dystopian.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-corporate-dystopian.html)

**Assessment / direction.** A compelling design if it uses institutional restraint and procedural hierarchy. Avoid reducing it to green text and a Severance imitation; frame this as a fictional corporate system.

**Proposed palette.** `#E6E9E2 / #263932 / #426A60 / #B1C1B4`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed).

**Layout and applications.** Use strict alignment, narrow palette, formal labels and an understated task register. Archive should feel like controlled records access, Daily like an institutional bulletin, Pulse like a facility console.

**Interaction and validation.** Keep actual permissions fictional and clear; no deceptive denial or fake surveillance. Use explicit process status and simple confirm/acknowledge actions.

**Do / don't.** Do express procedural order through design; don't make usability deliberately hostile, invent security claims or copy fictional company branding.

**Reference sites.** [GOV.UK Design System](https://design-system.service.gov.uk/) — institutional structure (adjacent, not dystopian); [Carbon](https://carbondesignsystem.com/) — enterprise control patterns.

### 7.37. Cyberpunk

[Live monograph](https://interfaces.apps.jbl2024.com/styles/cyberpunk.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-cyberpunk.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-cyberpunk.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-cyberpunk.html)

**Assessment / direction.** Dense fragmented information and contrast should express urgency and technology. Distinguish it from Constructivism by digital signal logic and from Dark Industrial by expressive visual tension.

**Proposed palette.** `#10151D / #D6E4E7 / #F0C94E / #3BE3DE`.

**Suggested Google Fonts.** [Oxanium](https://fonts.google.com/specimen/Oxanium), [Rajdhani](https://fonts.google.com/specimen/Rajdhani), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use a dark functional workspace, restrained high-energy accent and angular hierarchy. Pulse's alert occupies a strong channel, while routine readings remain compact. Archive uses search and results in a structured data field.

**Interaction and validation.** Give urgent state a label and icon, use keyboard access, and limit animation to actual transitions. High-energy accents need sufficient contrast.

**Do / don't.** Do use controlled signal hierarchy; don't use neon everywhere, glitch every label, add fake hacking screens or sacrifice readable charts.

**Reference sites.** [Cyberpunk 2077 official site](https://www.cyberpunk.net/) — fictional visual reference; [Grafana Play](https://play.grafana.org/) — adjacent operational hierarchy.

### 7.38. Solarpunk

[Live monograph](https://interfaces.apps.jbl2024.com/styles/solarpunk.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-solarpunk.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-solarpunk.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-solarpunk.html)

**Assessment / direction.** The differentiator is ecological and communal systems, not merely a green theme or Frutiger Aero nature background. Show environmental relationships and local context.

**Proposed palette.** `#EDF1DD / #304332 / #4D854B / #C99B40`.

**Suggested Google Fonts.** [Manrope](https://fonts.google.com/specimen/Manrope), [Fraunces](https://fonts.google.com/specimen/Fraunces).

**Layout and applications.** Use organic but purposeful groupings, readable environmental charts and a natural material palette. Pulse should put energy/conditions in relationship; Archive might use topical collection groupings rather than generic cards.

**Interaction and validation.** Give energy units and time context; use filters and relationships as real interactions. Keep sustainability claims fictional and avoid invented environmental benefits.

**Do / don't.** Do visualise relationships and stewardship; don't rely on leaves, greenwashing badges or low-contrast text over plants.

**Reference sites.** [Our World in Data](https://ourworldindata.org/) — live environmental-data examples; [Low-tech Magazine](https://solar.lowtechmagazine.com/) — live sustainability-oriented publication.

### 7.39. LCARS-inspired Interfaces

[Live monograph](https://interfaces.apps.jbl2024.com/styles/lcars.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-lcars.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-lcars.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-lcars.html)

**Assessment / direction.** Make navigation a continuous visual structure with curved join geometry, not disconnected coloured pills. Clearly retain the 'inspired' label and avoid claiming official affiliation.

**Proposed palette.** `#121019 / #F4D6A4 / #D69BC1 / #E89A65`.

**Suggested Google Fonts.** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Antonio](https://fonts.google.com/specimen/Antonio).

**Layout and applications.** Use a left or upper continuous rail linking grouped operations and an open content region with compact labels. Functional bands align with panels. Adapt rail into stacked navigation for mobile.

**Interaction and validation.** Use semantic links/buttons beneath visual segments, selected state plus labels and predictable focus order. Provide text alternatives to colour-coded channels.

**Do / don't.** Do make connected rails functional; don't imitate nonfunctional spaceship controls, make all labels uppercase tiny or create huge dead chrome.

**Reference sites.** [The LCARS](https://www.thelcars.com/) — working HTML/CSS reference; [LCARS 47](https://www.lcars47.com/) — fictional interface project.

### 7.40. Atompunk

[Live monograph](https://interfaces.apps.jbl2024.com/styles/atompunk.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-atompunk.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-atompunk.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-atompunk.html)

**Assessment / direction.** Distinguish atomic-age industrial optimism from Space Age's smooth white futurism: warm enamel, dial faces, bold period lettering and atomic-era graphic rhythm. Avoid conflating all retro aesthetics.

**Proposed palette.** `#F4E6C7 / #302D27 / #B74834 / #337D76`.

**Suggested Google Fonts.** [Righteous](https://fonts.google.com/specimen/Righteous), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use enamel panel divisions, restrained atomic motif in the identity and calibrated analog-style readouts plus text. Pulse works as a fictional 1950s household instrument; Archive can use indexed files.

**Interaction and validation.** Make the dials read-only unless genuinely interactive; labels identify controls and unit changes. Keep decorative motifs outside text and chart regions.

**Do / don't.** Do use period-appropriate palette and instrument logic; don't copy Fallout branding, include fake radiation indicators or apply green CRT by default.

**Reference sites.** [Cooper Hewitt](https://collection.cooperhewitt.org/) — mid-century industrial references; [Fallout official site](https://fallout.bethesda.net/) — fictional reference, not a UI implementation.

### 7.41. Clinical Futurism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/clinical-futurism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-clinical-futurism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-clinical-futurism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-clinical-futurism.html)

**Assessment / direction.** Pursue precise scientific readability and quiet luminous materials. Differentiate it from Glassmorphism by sparse, controlled technical annotation and rigorous evidence hierarchy.

**Proposed palette.** `#EEF5F4 / #17333B / #167D92 / #B9D8D7`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use translucent framing only sparingly, white/off-white reading planes, calibrated graphs, micro-labels and carefully aligned numeric data. Pulse's system readings feel like scientific observations, not decorative HUD circles.

**Interaction and validation.** Provide clear labels, error states, focus and explicit data context. Avoid simulating clinical authority or diagnoses from fictional values.

**Do / don't.** Do prioritise evidence and precision; don't use illegible cyan on white, meaningless holographic overlays or fake biomedical data.

**Reference sites.** [Observable Plot examples](https://observablehq.com/@observablehq/-/collection/plot-examples) — working visualisation examples; [Carbon](https://carbondesignsystem.com/) — technical data reference.

### 7.42. Academic Publishing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/academic.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-academic.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-academic.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-academic.html)

**Assessment / direction.** The retrieved monograph proposes a main reading column and contextual margin, with #f8f6ec and dark olive ink. This is sensible, but a margin alone does not establish academic character. Build a genuine reference apparatus using available fictional metadata.

**Proposed palette.** `#F8F6EC / #282824 / #4B4D40`.

**Suggested Google Fonts.** [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3).

**Layout and applications.** Use a stable 65–75ch main text column, numbered sections, figures and a narrower annotation/metadata margin. Archive can foreground a record with bibliographic fields and actual related records. Pulse can separate observations from notes.

**Interaction and validation.** Footnote and cross-reference anchors must lead somewhere; allow return to the source paragraph and preserve reading position. Stack margins on mobile.

**Do / don't.** Do distinguish content from supporting context; don't invent DOIs, citations, journals, peer-review claims or hide real actions behind tiny superscripts.

**Reference sites.** [JSTOR](https://www.jstor.org/) — live academic discovery interface; [arXiv](https://arxiv.org/) — live scholarly document index.

### 7.43. Luxury Editorial

[Live monograph](https://interfaces.apps.jbl2024.com/styles/luxury-editorial.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-luxury-editorial.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-luxury-editorial.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-luxury-editorial.html)

**Assessment / direction.** The retrieved monograph emphasizes pacing and generous margins. The main risk is an empty marketing page. Retain the same task contract but use fewer, more carefully composed moments of emphasis than Newspaper Editorial.

**Proposed palette.** `#F8F4EA / #26211F / #81654C`.

**Suggested Google Fonts.** [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda), [DM Sans](https://fonts.google.com/specimen/DM+Sans).

**Layout and applications.** Use a high-contrast display face, restrained rules and a slow editorial sequence; keep reading and utility controls on a compact grid. The Daily is the flagship; Pulse can feature a single elegant metric followed by a quiet data digest.

**Interaction and validation.** Make navigation stable and legible; reveal detail with a simple disclosure, not a long transition. Avoid tiny secondary controls; preserve labels.

**Do / don't.** Do use high-quality original or licensed visual assets when relevant; don't make huge headlines and white space substitute for content or use hairline serif body text.

**Reference sites.** [Aesop](https://www.aesop.com/) — live refined editorial-commerce reference; [The Gentlewoman](https://thegentlewoman.co.uk/) — live editorial inspiration.

### 7.44. Modernist Book Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/modernist-book.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-modernist-book.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-modernist-book.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-modernist-book.html)

**Assessment / direction.** An interface inspired by a well-measured book should emphasize reading sequence, typographic measure and the relationship between page and margin. Distinguish it from the newspaper's multi-item hierarchy and Academic Publishing's apparatus.

**Proposed palette.** `#F6F2E6 / #24231E / #8F4034`.

**Suggested Google Fonts.** [Literata](https://fonts.google.com/specimen/Literata), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Compose a single central reading column with purposeful title page, chapter-like navigation, running heads and page references. The Daily reads as an issue with sections; Archive uses numbered contents and document view.

**Interaction and validation.** Maintain native scrolling and a persistent contents link. Optional next/previous document actions should be logical rather than simulated paper turns.

**Do / don't.** Do balance text measure and rhythm; don't force facing pages on narrow screens, use fake page turning or create artificial page breaks in flowing content.

**Reference sites.** [Standard Ebooks](https://standardebooks.org/) — live book typography and publication reference; [Project Gutenberg](https://www.gutenberg.org/) — live reading/index analogy.

### 7.45. Punk Zine

[Live monograph](https://interfaces.apps.jbl2024.com/styles/punk-zine.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-punk-zine.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-punk-zine.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-punk-zine.html)

**Assessment / direction.** An expressive handmade visual language should convey an assembly of voices, not merely noisy CSS. Distinguish it from New Wave's typographic experiment via cut-paper collage, limited printing and a DIY editorial rhythm.

**Proposed palette.** `#E8E2D6 / #1D1D1D / #D64035`.

**Suggested Google Fonts.** [Special Elite](https://fonts.google.com/specimen/Special+Elite), [Archivo Black](https://fonts.google.com/specimen/Archivo+Black), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a limited photocopied palette, irregular headline placement, short graphic blocks and a straight readable content column. The Daily is an ideal issue; Pulse can foreground alert as a pasted notice.

**Interaction and validation.** Use clear rectangular click targets and normal focus; noninteractive collage layers must not obscure content. Real selection and save controls remain plainly labelled.

**Do / don't.** Do introduce texture in editorial framing; don't degrade text legibility, rotate controls or use a collage of unlicensed photographs.

**Reference sites.** [People's Graphic Design Archive](https://peoplesgdarchive.org/) — historical visual archive; [Internet Archive](https://archive.org/) — zine research starting point.

### 7.46. Technical Manual

[Live monograph](https://interfaces.apps.jbl2024.com/styles/technical-manual.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-technical-manual.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-technical-manual.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-technical-manual.html)

**Assessment / direction.** This is one of the most promising practical directions: the interface should help people find a procedure, understand a measurement and locate a precise detail. Differentiate it from Scientific Publishing through operations rather than research evidence.

**Proposed palette.** `#F5F4EB / #24313A / #225D83`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use numbered sections, technical diagrams, labelled figures, key-value blocks and a compact table of contents. Pulse becomes a service manual with readings and status; Archive can use a procedure-like query index and inspection panel.

**Interaction and validation.** Anchor links, expandable detail and explicit state changes; diagrams should describe actual relationships. Keep procedure numbers stable and print-friendly.

**Do / don't.** Do use clear units and labels; don't write fabricated technical specifications or fill every panel with fake schematic lines.

**Reference sites.** [IBM Carbon Design System](https://carbondesignsystem.com/) — live technical documentation; [MDN](https://developer.mozilla.org/) — live reference navigation.

### 7.47. Archival Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/archival-design.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-archival-design.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-archival-design.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-archival-design.html)

**Assessment / direction.** The record and its context are the defining relationship. Distinguish from Archival Computing by physical cataloguing/graphic treatment, while Archival Computing emphasizes provenance relationships and persistent context.

**Proposed palette.** `#EFE8D4 / #2B2C27 / #745A38`.

**Suggested Google Fonts.** [Libre Baskerville](https://fonts.google.com/specimen/Libre+Baskerville), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use cataloguing slips, accession-style identifiers for fictional records, fine ruled metadata tables and grouped folders. Archive is the main specimen: searchable record list and selected record with a clearly bound metadata panel.

**Interaction and validation.** Selection preserves filters; use a clear relationship or source link when present, no fictional provenance presented as real. Keep export/read actions distinct.

**Do / don't.** Do expose record context and hierarchy; don't use illegible rubber stamps, distressed paper or arbitrary fake archival identifiers.

**Reference sites.** [Archives nationales](https://www.archives-nationales.culture.gouv.fr/) — institutional archive context; [Europeana](https://www.europeana.eu/) — live digital collection.

### 7.48. Infographic Modernism / ISOTYPE

[Live monograph](https://interfaces.apps.jbl2024.com/styles/isotype.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-isotype.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-isotype.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-isotype.html)

**Assessment / direction.** This is a method of visual explanation rather than a general decorative UI. The key is repeated comparable units, explicit legends and honest quantity encoding. The identical Ulm DNA profile should not be assumed valid.

**Proposed palette.** `#F4F2E7 / #252A27 / #BE4332 / #287A83`.

**Suggested Google Fonts.** [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3), [Barlow](https://fonts.google.com/specimen/Barlow).

**Layout and applications.** Pulse should use a repeated-unit graphic for suitable discrete or binned values, with conventional charts and exact numbers for continuous readings. Archive may show counts by category with a labelled legend; The Daily can use an explanatory graphic.

**Interaction and validation.** A unit has a fixed meaning; show data and accessible table alternatives. Tooltips supplement labels, never replace them. Use multiple colours only for meaningful categories.

**Do / don't.** Do use repetition, not changes in icon area, to indicate quantity; don't fabricate counts or use pictograms as decoration without a legend.

**Reference sites.** [Isotype Institute](https://isotypeinstitute.org/) — historical research; [Our World in Data](https://ourworldindata.org/) — live quantitative visual explanation.

### 7.49. Typographic Maximalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/typographic-maximalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-typographic-maximalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-typographic-maximalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-typographic-maximalism.html)

**Assessment / direction.** The style is useful when scale and density express hierarchy. It should not be equivalent to Digital Maximalism, which can add multiple media and surfaces. Here type itself is the main material.

**Proposed palette.** `#F2ECE0 / #151515 / #C93326`.

**Suggested Google Fonts.** [Unbounded](https://fonts.google.com/specimen/Unbounded), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a broad weight/size range, large compressed display type for lead data or article title, small but legible supporting metadata and dramatic ruled structure. Archive keeps result labels aligned while headings shift scale.

**Interaction and validation.** Navigation and selected states rely on typographic emphasis plus explicit markers; prevent layout shifts when values change. Use tabular numerals for data.

**Do / don't.** Do orchestrate scale across several levels; don't make every word a headline, overlap functional controls or truncate important labels.

**Reference sites.** [Fonts In Use](https://fontsinuse.com/) — typography archive; [It's Nice That](https://www.itsnicethat.com/) — live creative editorial references.

### 7.50. Arts and Crafts

[Live monograph](https://interfaces.apps.jbl2024.com/styles/arts-crafts.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-arts-crafts.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-arts-crafts.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-arts-crafts.html)

**Assessment / direction.** A generic warm serif palette is insufficient. The distinct contribution is craftsmanship, patterned boundaries, coherent lettering and the dignity of everyday objects. It should not share an unexamined DNA profile with Modernist Book Design.

**Proposed palette.** `#EEE5CD / #30382A / #8C4934 / #6B7547`.

**Suggested Google Fonts.** [Alegreya](https://fonts.google.com/specimen/Alegreya), [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans).

**Layout and applications.** Use original botanical or geometric border motifs at major sections, restrained paper texture and well-crafted typography. The Daily becomes a crafted publication; Archive uses a clear catalogue with ornamental section markers.

**Interaction and validation.** Ornament marks a transition, never substitutes for an interactive control. Make controls clear and readable, with flat focus indicators.

**Do / don't.** Do use original motifs and purposeful craftsmanship; don't imitate William Morris patterns without rights/context or bury forms in dense ornament.

**Reference sites.** [William Morris Gallery](https://www.wmgallery.org.uk/) — historical design context; [V&A](https://www.vam.ac.uk/) — historical decorative arts collection.

### 7.51. Letterpress

[Live monograph](https://interfaces.apps.jbl2024.com/styles/letterpress.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-letterpress.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-letterpress.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-letterpress.html)

**Assessment / direction.** The strongest premise is restricted ink, tactile printing and intentional letter spacing. Differentiate from Arts and Crafts by reduction and typographic impression rather than ornamental pattern.

**Proposed palette.** `#F4EBDD / #282521 / #9E3F31`.

**Suggested Google Fonts.** [Alegreya](https://fonts.google.com/specimen/Alegreya), [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text).

**Layout and applications.** Use two-ink typography, bold headline rhythm and fine ruled separators; add subtle impression effect to display lettering only, not small body type. The Daily is the anchor; Pulse can use a typographic printed bulletin.

**Interaction and validation.** Use underlined links and simple rectangular controls, with explicit selected marks. Avoid textures that reduce contrast or affect focus.

**Do / don't.** Do treat spacing and ink as the material; don't reproduce arbitrary print defects, make every word debossed or use noisy background images.

**Reference sites.** [Hamilton Wood Type & Printing Museum](https://woodtype.org/) — historical printing reference; [Letterform Archive](https://letterformarchive.org/) — typography and printing collection.

### 7.52. Scientific Publishing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/scientific-publishing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-scientific-publishing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-scientific-publishing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-scientific-publishing.html)

**Assessment / direction.** The focus should be evidence, scale, reproducibility and distinction between observation and interpretation. Differentiate from Academic Publishing by data figure grammar and explicit measurement context.

**Proposed palette.** `#FFFFFF / #20272A / #235E78 / #7C633D`.

**Suggested Google Fonts.** [STIX Two Text](https://fonts.google.com/specimen/STIX+Two+Text), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use labelled figures with axes, legends, units and source/context notes; arrange a main figure above concise observations. Archive can show record fields in a compact table, Daily can use figures when supported by content.

**Interaction and validation.** Accessible chart descriptions, underlying values and explicit filters; no invented uncertainty bars. Preserve exact values in comparisons.

**Do / don't.** Do make charts self-explanatory; don't add fake confidence intervals, unsupported conclusions, or irrelevant scientific symbols.

**Reference sites.** [eLife](https://elifesciences.org/) — live scientific publishing; [Observable Plot examples](https://observablehq.com/@observablehq/-/collection/plot-examples) — working visualisation reference.

### 7.53. Cartographic Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/cartographic.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-cartographic.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-cartographic.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-cartographic.html)

**Assessment / direction.** The defining grammar is a legend, layer hierarchy and meaningful spatial relations. A conventional dashboard with map-coloured cards is not enough. Be cautious with the absence of real geographic data in the shared fixture.

**Proposed palette.** `#F0EAD8 / #303E42 / #2F7191 / #B86B3D`.

**Suggested Google Fonts.** [Public Sans](https://fonts.google.com/specimen/Public+Sans), [IBM Plex Sans Condensed](https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed).

**Layout and applications.** Use cartographic label hierarchy, a legend and a schematic relationship diagram for actual service categories. Pulse can use a clearly labelled service schematic, not an invented map. Archive could arrange a topical map with equivalent list.

**Interaction and validation.** Layer toggles must reveal actual data. Explain the legend and give keyboard-accessible alternatives to spatial controls. Use symbols plus labels.

**Do / don't.** Do reserve colours for documented layer semantics; don't invent geographic coordinates, display fake maps or make the legend decorative.

**Reference sites.** [OpenStreetMap](https://www.openstreetmap.org/) — working cartography; [Esri Calcite](https://developers.arcgis.com/calcite-design-system/) — design system for spatial apps.

### 7.54. Web Brutalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/web-brutalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-web-brutalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-web-brutalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-web-brutalism.html)

**Assessment / direction.** The concept should be a raw document and exposed information structure, not the loud bordered style of Neo-Brutalism or architectural concrete. Progressive enhancement is an especially fitting part of this design.

**Proposed palette.** `#FFFFFF / #111111 / #0000CC`.

**Suggested Google Fonts.** System fonts, optionally [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use semantic HTML, direct headings, native links, simple tables, visibly functional inputs and little ornamental CSS. Archive becomes a practical index; Daily a document hierarchy; Pulse a readable data report.

**Interaction and validation.** Use native navigation, no fake loading screens, standard keyboard behaviour and clear actions. Ideally meaningful data should remain available without JavaScript.

**Do / don't.** Do expose structure and functional links; don't confuse raw design with inaccessible or intentionally broken software.

**Reference sites.** [Brutalist Websites](https://brutalistwebsites.com/) — curated web references; [Hacker News](https://news.ycombinator.com/) — live raw information-oriented interface.

### 7.55. Flat Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/flat.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-flat.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-flat.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-flat.html)

**Assessment / direction.** This should demonstrate abstraction from physical materials through clear silhouette, solid fills and visible interaction affordances. Do not equate it with low contrast or use the same geometric layout as Bauhaus.

**Proposed palette.** `#F7F9FA / #24313E / #236AC1 / #DCE7F2`.

**Suggested Google Fonts.** [Lato](https://fonts.google.com/specimen/Lato), [Open Sans](https://fonts.google.com/specimen/Open+Sans).

**Layout and applications.** Use solid colours, simple iconography, clear content regions with no simulated depth, and a consistent navigation strip. Pulse uses clear graphic metrics and inline status rows.

**Interaction and validation.** Distinct fill and border state, clear labels and a visible focus ring; use transitions sparingly. Selected and disabled controls cannot differ solely by saturation.

**Do / don't.** Do replace material cues with explicit graphic hierarchy; don't eliminate affordance, rely only on unlabeled icons or make everything a rounded card.

**Reference sites.** [Windows Design / Fluent](https://fluent2.microsoft.design/) — modern flat-derived system (adjacent); [OpenStreetMap](https://www.openstreetmap.org/) — functional flat UI analogy.

### 7.56. Material Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/material.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-material.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-material.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-material.html)

**Assessment / direction.** Material is a documented interaction and layout system, not simply soft cards with shadows. Pick an explicit version (e.g. Material 3 contemporary interpretation) and follow its semantics consistently.

**Proposed palette.** `#FAF8FF / #1C1B22 / #4C5DAA / #E1E3F8`.

**Suggested Google Fonts.** [Roboto](https://fonts.google.com/specimen/Roboto), [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex).

**Layout and applications.** Use coherent surface roles, responsive navigation rail, functional list rows, well-defined elevation and a clear primary action. Archive should have an actual adaptive list/detail pattern; Daily can use app-bar and reading surface.

**Interaction and validation.** Use defined focus, state layers, pressed feedback and responsive layout transitions with reduced-motion fallback. Keep semantic roles separate from colour appearance.

**Do / don't.** Do follow a coherent documented system; don't add a floating action button without a primary create action, or substitute a generic card theme for Material.

**Reference sites.** [Material Design 3](https://m3.material.io/) — official design reference; [Material UI](https://mui.com/material-ui/) — working component implementations.

### 7.57. Glassmorphism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/glass.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-glass.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-glass.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-glass.html)

**Assessment / direction.** The live monograph already wisely uses opaque text surfaces and translucency only in framing. Keep this distinction; transparency should demonstrate visual layer ownership, not just expensive blur. The catalogue's exact Material DNA match merits review.

**Proposed palette.** `#809AA6 / #17343D / #176074 / #F2FBFF`.

**Suggested Google Fonts.** [Manrope](https://fonts.google.com/specimen/Manrope), [Inter](https://fonts.google.com/specimen/Inter).

**Layout and applications.** Use a quiet background and one or two layered translucent frames, with strong opaque content wells and visible edges. Archive can place a transient filter/inspection layer over a stable reading area.

**Interaction and validation.** Use opaque fallback for unsupported blur and high-contrast modes; dismiss overlays reliably and preserve focus. Test text over worst-case underlying colours.

**Do / don't.** Do make translucency communicate depth; don't apply blur to every card, use white text over variable photography, or animate heavy backdrop filters.

**Reference sites.** [Fluent 2](https://fluent2.microsoft.design/) — material/layer reference; [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) — platform material guidance, adjacent.

### 7.58. Neumorphism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/neumorphism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-neumorphism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-neumorphism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-neumorphism.html)

**Assessment / direction.** This is a narrow surface-language experiment; its main problem is weak affordance and contrast. Make a few tactile controls emerge from the same material plane, not every piece of text. Reassess the exact Braun DNA duplication.

**Proposed palette.** `#E4E8EC / #273440 / #365D90 / #C2CAD1`.

**Suggested Google Fonts.** [Manrope](https://fonts.google.com/specimen/Manrope), [DM Sans](https://fonts.google.com/specimen/DM+Sans).

**Layout and applications.** Use an uninterrupted neutral surface with constrained light and dark shadows for controls, recessed input wells and readable flat content regions. Pulse can emphasize the range toggle and unit selector rather than embossed paragraphs.

**Interaction and validation.** Pressed state changes the shadow AND explicit selection/fill; keyboard focus must be independent of shadow. Test low-contrast boundaries against WCAG non-text requirements.

**Do / don't.** Do keep a consistent lighting direction; don't use near-invisible controls, subtle shadows as the only state cue or apply neumorphism to every surface.

**Reference sites.** [Neumorphism.io](https://neumorphism.io/) — interactive effect generator (not a complete accessible product); [Carbon](https://carbondesignsystem.com/) — contrast and control-state counterpoint.

### 7.59. Claymorphism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/clay.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-clay.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-clay.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-clay.html)

**Assessment / direction.** Soft volumetric objects should make a few controls and groups feel tangible. Distinguish from Memphis through depth and material, not more candy colours. Consider a more restrained palette for productive software.

**Proposed palette.** `#F1EAE6 / #382F43 / #A25377 / #85B4AE`.

**Suggested Google Fonts.** [Nunito](https://fonts.google.com/specimen/Nunito), [Fredoka](https://fonts.google.com/specimen/Fredoka).

**Layout and applications.** Use a small family of rounded moulded modules with coherent highlights and a flatter reading surface. Pulse has chunky tactile controls; Archive uses comfortable list rows, not inflated cards around every document.

**Interaction and validation.** Use actual pressed/focus states, maintain large targets and explicit selection; animations should be short or disabled under reduced motion.

**Do / don't.** Do use volume to signal actionable objects; don't inflate all content, make text look like clay, or force childish illustration on serious tasks.

**Reference sites.** [Claymorphism example collections on CodePen](https://codepen.io/search/pens?q=claymorphism) — working experimental specimens; [CARI](https://cari.institute/aesthetics) — adjacent material aesthetic research.

### 7.60. Anti-Design

[Live monograph](https://interfaces.apps.jbl2024.com/styles/anti-design.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-anti-design.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-anti-design.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-anti-design.html)

**Assessment / direction.** A useful critical study if it questions a named convention while retaining the task. Avoid repeating New Wave, Punk Zine and Deconstructivism as identical arbitrary chaos.

**Proposed palette.** `#F5F0E5 / #191919 / #C61D57 / #2445CE`.

**Suggested Google Fonts.** [Space Mono](https://fonts.google.com/specimen/Space+Mono), [Archivo Black](https://fonts.google.com/specimen/Archivo+Black).

**Layout and applications.** Choose one intentional inversion: unusually prominent status, exposed navigation, asymmetrical frame or raw control. Keep main reading content and form layout coherent. Annotate what convention the experiment challenges.

**Interaction and validation.** Use predictable keyboard order, actual labels and obvious return action even if the composition is unconventional. A user should be able to complete tasks without learning a joke.

**Do / don't.** Do make each broken convention deliberate and explain it; don't use broken links, unreadable overlap or inaccessible focus order to prove artistic intent.

**Reference sites.** [Brutalist Websites](https://brutalistwebsites.com/) — curated experimental design; [Awwwards](https://www.awwwards.com/) — research starting point for expressive sites, not usability certification.

### 7.61. Radical Minimalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/radical-minimalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-radical-minimalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-radical-minimalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-radical-minimalism.html)

**Assessment / direction.** The defining feature should be removal of unnecessary presentation, not necessarily quiet interactions (Quiet Computing) or a warm material sensibility (Japanese Functional Minimalism). Keep a full task contract.

**Proposed palette.** `#FAFAF8 / #181818 / #555555`.

**Suggested Google Fonts.** [Inter](https://fonts.google.com/specimen/Inter), [Geist](https://fonts.google.com/specimen/Geist).

**Layout and applications.** Use only essential text, a few precise rules, a single dominant task and a compact contextual secondary region. Archive foregrounds search and results; Pulse keeps readings and disruption clearly available.

**Interaction and validation.** Progressively disclose supporting details with visible controls; no hidden hover-only actions. Avoid removing helpful labels or feedback.

**Do / don't.** Do remove redundancy; don't remove navigation, focus, units or explanatory context merely to reduce visual noise.

**Reference sites.** [Vitsœ](https://www.vitsoe.com/) — live functional restraint reference; [GOV.UK](https://www.gov.uk/) — live content-first functional design.

### 7.62. Monochrome UI

[Live monograph](https://interfaces.apps.jbl2024.com/styles/monochrome.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-monochrome.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-monochrome.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-monochrome.html)

**Assessment / direction.** The interesting problem is preserving hierarchy and state without hue, not simply desaturating another design. Differentiate from Swiss by proving a complete semantic grayscale grammar.

**Proposed palette.** `#F7F7F7 / #1A1A1A / #5C5C5C / #D5D5D5`.

**Suggested Google Fonts.** [Geist](https://fonts.google.com/specimen/Geist), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use values, line weight, pattern, typography and shape to separate hierarchy. Pulse's alert gets a bold labelled marker; charts use line patterns and labels. Archive selection can be inverted.

**Interaction and validation.** Every state remains readable in grayscale; focus, selected, disabled and error all need a non-colour signal. Test forced-colours mode separately.

**Do / don't.** Do test with actual monochrome screenshots; don't make subtle gray-on-gray text or depend on a hidden coloured warning.

**Reference sites.** [Linear](https://linear.app/) — live restrained product-design reference, not strictly monochrome; [GitHub Primer](https://primer.style/) — working component state reference.

### 7.63. Bento UI

[Live monograph](https://interfaces.apps.jbl2024.com/styles/bento.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-bento.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-bento.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-bento.html)

**Assessment / direction.** A modular partition can be useful for summaries, but avoid the generic modern card grid. Its distinctive principle should be a bounded field of unequal modules reflecting task importance.

**Proposed palette.** `#F3F4EF / #232B31 / #34705D / #FFFFFF`.

**Suggested Google Fonts.** [Manrope](https://fonts.google.com/specimen/Manrope), [DM Sans](https://fonts.google.com/specimen/DM+Sans).

**Layout and applications.** Use an explicit spatial grid with two or three sizes and coherent alignment; a lead weather or alert module occupies more space than minor statuses. Modules are functional regions, not decorative tiles.

**Interaction and validation.** Allow real action within a module without turning the whole tile into conflicting nested links. Mobile stacking follows priority rather than arbitrary grid order.

**Do / don't.** Do assign size according to function and density; don't force all data into symmetric cards or use large empty modules.

**Reference sites.** [Apple](https://www.apple.com/) — live product-feature modular layout inspiration; [Material Design](https://m3.material.io/) — adaptive layout reference, adjacent.

### 7.64. Corporate Memphis

[Live monograph](https://interfaces.apps.jbl2024.com/styles/corporate-memphis.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-corporate-memphis.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-corporate-memphis.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-corporate-memphis.html)

**Assessment / direction.** The style is largely an illustration vocabulary, not inherently an interaction system. The live catalogue slogan emphasizes useful content; expand it with a functional rationale for illustration and avoid claiming Memphis furniture lineage as direct.

**Proposed palette.** `#F5F2F9 / #293048 / #7351AE / #E1A45D`.

**Suggested Google Fonts.** [DM Sans](https://fonts.google.com/specimen/DM+Sans), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans).

**Layout and applications.** Use locally authored flat abstract figures sparingly for guidance, empty states and contextual instructions; keep application controls grounded in a coherent graphic grid. Archive and Pulse need actual content first.

**Interaction and validation.** Illustration supports a real task or explanation, never acts as a button unless labelled. Respect reduced motion and provide appropriate alt or decorative markup.

**Do / don't.** Do use illustrations to clarify a task; don't insert generic celebratory people into every panel or equate this with the historical Memphis movement.

**Reference sites.** [Humaaans](https://www.humaaans.com/) — illustration reference; [unDraw](https://undraw.co/) — illustration library, not proof of full UI style.

### 7.65. Digital Maximalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/digital-maximalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-digital-maximalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-digital-maximalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-digital-maximalism.html)

**Assessment / direction.** High visual and informational intensity can be productive if there is a clear hierarchy. Unlike Typographic Maximalism, this may use layered media, graphic ornament and data simultaneously.

**Proposed palette.** `#17202F / #F6EEE1 / #F9B843 / #DA527C / #59BCD4`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Unbounded](https://fonts.google.com/specimen/Unbounded), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Create a dense, multi-region layout with one dominant signal, distinct secondary channels and rhythm through repeated graphic motifs. Pulse could combine a lead disruption, metrics and a dense chart; keep Archive searchable.

**Interaction and validation.** Give clear status and grouping, compact but adequate controls, predictable focus order and static/reduced-motion fallback. Test scanning time with competing signals.

**Do / don't.** Do edit visual intensity and organize layers; don't create indiscriminate noise, flickering overlays or unreadable status text.

**Reference sites.** [Awwwards](https://www.awwwards.com/) — experimental site research; [Bloomberg](https://www.bloomberg.com/) — live dense information hierarchy analogy.

### 7.66. Soft UI

[Live monograph](https://interfaces.apps.jbl2024.com/styles/soft-ui.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-soft-ui.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-soft-ui.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-soft-ui.html)

**Assessment / direction.** Define softness through visual and interaction tone, moderate radii and gentle colour, not automatically through neumorphic shadows. Distinguish from Radical Minimalism and Quiet Computing; those are reductions of content/attention, not surface styling.

**Proposed palette.** `#F5F5F1 / #303B42 / #446F8D / #E4E9E8`.

**Suggested Google Fonts.** [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), [DM Sans](https://fonts.google.com/specimen/DM+Sans).

**Layout and applications.** Use calm, rounded but not pill-shaped regions, readable generous typography, subtle separations and clear control hierarchy. Archive can be approachable without making each record a massive card.

**Interaction and validation.** Make selected controls clear through contrast and text; use gentle transitions only for feedback. Ensure error and alert states remain noticeable.

**Do / don't.** Do use warmth without sacrificing legibility; don't use washed-out pastels for important text or assume soft means no boundaries.

**Reference sites.** [Headspace](https://www.headspace.com/) — live calm consumer visual reference; [Fluent 2](https://fluent2.microsoft.design/) — component-state guidance.

### 7.67. Dark Industrial

[Live monograph](https://interfaces.apps.jbl2024.com/styles/dark-industrial.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-dark-industrial.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-dark-industrial.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-dark-industrial.html)

**Assessment / direction.** This should be a dense professional operational workspace, not a cyberpunk movie HUD. The primary signals are data, status and control groups; use colour economically.

**Proposed palette.** `#171E23 / #E1E7E9 / #D49D44 / #35434C`.

**Suggested Google Fonts.** [IBM Plex Sans Condensed](https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use compact toolbars, aligned tables, calibrated charts, well-defined regions and quiet dark surfaces. Pulse is an operational dashboard; Archive becomes a dense inspection workspace.

**Interaction and validation.** Status colour follows severity and always has a label. Provide meaningful focus, hover, selection and error states; avoid excessive alarm animation.

**Do / don't.** Do use dense but scannable information and semantically coded colour; don't use neon glow, purely decorative wireframes or identical dark cards.

**Reference sites.** [Grafana Play](https://play.grafana.org/) — working operations UI; [Carbon](https://carbondesignsystem.com/) — enterprise dark theme and data patterns.

### 7.68. Institutional Modernism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/institutional-modernism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-institutional-modernism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-institutional-modernism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-institutional-modernism.html)

**Assessment / direction.** An original study worth retaining if it establishes software as public infrastructure. Distinguish from Ulm's signage system and Civic Futurism's optimistic future-oriented application: focus on trust, administrative clarity and durable public-service conventions.

**Proposed palette.** `#F4F5EF / #26332E / #205E78 / #C4D0C6`.

**Suggested Google Fonts.** [Public Sans](https://fonts.google.com/specimen/Public+Sans), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3).

**Layout and applications.** Use a formal public-service heading, short explanatory copy, compact facts and strongly aligned forms. Pulse should read like an information service; Archive should make query, eligibility of filters and metadata transparent.

**Interaction and validation.** Explain each action and resulting state in plain language. Provide a clear start/return route, visible validation and consistent focus. Never invent official affiliation.

**Do / don't.** Do prioritize readable service journeys; don't mimic government crests or create intimidating bureaucracy.

**Reference sites.** [GOV.UK Design System](https://design-system.service.gov.uk/) — verified official service design; [U.S. Web Design System](https://designsystem.digital.gov/) — official public-sector design reference.

### 7.69. Scientific Rationalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/scientific-rationalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-scientific-rationalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-scientific-rationalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-scientific-rationalism.html)

**Assessment / direction.** This original study should make relationships and quantities explicit rather than simply style a scientific paper. Differentiate it from Scientific Publishing by how the whole interactive workspace communicates measurement.

**Proposed palette.** `#F4F7F7 / #24333A / #1D697B / #9A6E37`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use a calibrated multi-reading field, clear units, grouped measurements and real relationship indicators. Pulse foregrounds value, period and baseline; Archive exposes metadata and filter counts.

**Interaction and validation.** Change a filter or time range and show exactly which observation changes; use a labelled table as chart equivalent. No invented measurements or causal claims.

**Do / don't.** Do explain quantities and relations; don't add equations, fake telemetry or excessive decimal precision.

**Reference sites.** [Our World in Data](https://ourworldindata.org/) — live evidence visualization; [Observable Plot](https://observablehq.com/@observablehq/-/collection/plot-examples) — working graphics examples.

### 7.70. Paper Computing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/paper-computing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-paper-computing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-paper-computing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-paper-computing.html)

**Assessment / direction.** Software as documents is a valuable original thesis if actual documents, annotation and context define the interaction. Differentiate from Xerox Star (desktop objects) and Archival Design (record provenance).

**Proposed palette.** `#F7F3E7 / #272722 / #98613C`.

**Suggested Google Fonts.** [Literata](https://fonts.google.com/specimen/Literata), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use a workspace with sheets, an index and clearly related notes. The Daily feels like a collection of sheets; Archive opens a selected document while preserving the index, Pulse uses a compact briefing page.

**Interaction and validation.** Use real selection, save and linked notes where supported; don't introduce editing or drag affordances unless functional. Reading and navigation must remain native.

**Do / don't.** Do design a coherent document workspace; don't add faux torn edges, nested cards or page turning for its own sake.

**Reference sites.** [Standard Ebooks](https://standardebooks.org/) — live reading reference; [Notion](https://www.notion.com/) — document-centric product analogy.

### 7.71. Quiet Computing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/quiet-computing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-quiet-computing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-quiet-computing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-quiet-computing.html)

**Assessment / direction.** This should be a behavioural philosophy, not just the same palette and DNA as Radical Minimalism. Minimize unnecessary attention while retaining salient signals and control.

**Proposed palette.** `#F3F3EB / #303B36 / #467265`.

**Suggested Google Fonts.** [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible), [Manrope](https://fonts.google.com/specimen/Manrope).

**Layout and applications.** Use a stable glanceable default with quiet secondary context; a travel disruption is a restrained but clear change in priority. Keep charts and metadata compact and calm.

**Interaction and validation.** No decorative notifications or automatic motion; reveal alerts according to explicit state and let visitors acknowledge them. Preserve accessible urgency, focus and no-motion behaviour.

**Do / don't.** Do measure interruptions and scanning effort; don't suppress real alerts or hide tasks for a calmer screenshot.

**Reference sites.** [Calm Technology](https://calmtech.com/) — conceptual reference; [GOV.UK](https://www.gov.uk/) — live plain information design analogy.

### 7.72. Mechanical Digitalism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/mechanical-digitalism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-mechanical-digitalism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-mechanical-digitalism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-mechanical-digitalism.html)

**Assessment / direction.** An original study focused on how software behaves like precision machinery. Unlike Braun, its emphasis is on visible mechanism and repeatable control operations, not a specific historical manufacturer's aesthetic.

**Proposed palette.** `#D7DAD3 / #273133 / #B46D2B / #4B706A`.

**Suggested Google Fonts.** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use coherent mechanical rails, labelled selectors and separated readout/instrument channels. Pulse should foreground a precise range selector and related scale; Archive uses explicit query controls and an inspection area.

**Interaction and validation.** A mechanical-looking selector must have discrete values and keyboard-operable alternatives. Pressed and selected states differ; no moving parts without real state changes.

**Do / don't.** Do express causality between control and display; don't simulate gears, levers or uncalibrated dials as decoration.

**Reference sites.** [Vitsœ](https://www.vitsoe.com/us/about/good-design) — functional design principles; [Ableton](https://www.ableton.com/) — music instrument workflow inspiration (inspect product UI).

### 7.73. Archival Computing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/archival-computing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-archival-computing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-archival-computing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-archival-computing.html)

**Assessment / direction.** Focus on information provenance, persistent contextual relationships and inspectable metadata. Unlike Archival Design, it does not need to look like paper. The key is information architecture and relationship navigation.

**Proposed palette.** `#F2F1E9 / #2B3230 / #396B70 / #B8C6C1`.

**Suggested Google Fonts.** [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Archive's list/detail structure should explicitly expose collection, record and linked context; preserve queries and navigation history. Pulse might show measurement context, The Daily source/category relationships where supplied.

**Interaction and validation.** Provide true related-record navigation and an unambiguous return path; show missing metadata honestly. Never invent provenance. Offer a flat list equivalent to any graph.

**Do / don't.** Do make relationships navigable and persistent; don't rely on generic folder icons or graph visualizations with fake edges.

**Reference sites.** [Europeana](https://www.europeana.eu/) — live linked cultural collections; [Wikidata](https://www.wikidata.org/) — live structured information relationships.

### 7.74. Domestic Futurism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/domestic-futurism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-domestic-futurism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-domestic-futurism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-domestic-futurism.html)

**Assessment / direction.** An original study of technology belonging in everyday rooms. It should not become identical to Giscardpunk's telematics or Braun's disciplined apparatus. Human warmth, routine and glanceable household interaction matter.

**Proposed palette.** `#EEE0C8 / #323B34 / #B5613A / #789180`.

**Suggested Google Fonts.** [Jost](https://fonts.google.com/specimen/Jost), [Barlow](https://fonts.google.com/specimen/Barlow).

**Layout and applications.** Use warm materials, a few friendly domestic modules, easy-to-read daily briefings and clear environmental information. Pulse is the main showcase; Daily can be a household bulletin. Design a plausible contemporary alternative future, not a specific Minitel clone.

**Interaction and validation.** Controls fit everyday use: unit/range selection, explicit alerts and reset. Avoid implying actual appliance control in simulated data. No hidden essential information.

**Do / don't.** Do design for ordinary routines and accessibility at a glance; don't conflate all 1970s aesthetics or use fake smart-home functionality.

**Reference sites.** [Vitra Design Museum](https://collection.design-museum.de/en/) — domestic design context; [Home Assistant](https://www.home-assistant.io/) — live domestic software ecosystem reference.

### 7.75. Typographic Computing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/typographic-computing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-typographic-computing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-typographic-computing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-typographic-computing.html)

**Assessment / direction.** An original study where text is an interaction material, not simply large type (Typographic Maximalism). Use readable text controls and meaningful typography to minimize dependence on component chrome.

**Proposed palette.** `#F4F3EE / #222222 / #9E322B`.

**Suggested Google Fonts.** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [Newsreader](https://fonts.google.com/specimen/Newsreader).

**Layout and applications.** Use aligned text blocks, clearly signalled links, varying weight and syntax for information and controls. Archive can use a search prompt with typed result hierarchy; Pulse readings align on text axes.

**Interaction and validation.** Text selection and navigation have explicit focus/underline states; use native controls and actual links. Don't mistake styled text for interactive content without semantics.

**Do / don't.** Do make typographic decisions reflect operations; don't make giant decorative headings or remove necessary input boundaries.

**Reference sites.** [Fonts In Use](https://fontsinuse.com/) — typographic reference; [Hacker News](https://news.ycombinator.com/) — live text-centric interaction analogy.

### 7.76. Civic Futurism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/civic-futurism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-civic-futurism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-civic-futurism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-civic-futurism.html)

**Assessment / direction.** An original direction about optimistic, accessible public information systems. Differentiate from Institutional Modernism through visible future-oriented civic relationships and participatory clarity; from Ulm through the public-service scenario, not just pictograms.

**Proposed palette.** `#F1F4EC / #243C3B / #17748A / #D7A341`.

**Suggested Google Fonts.** [Public Sans](https://fonts.google.com/specimen/Public+Sans), [Barlow](https://fonts.google.com/specimen/Barlow).

**Layout and applications.** Use public-information signage, clear headings, a service-oriented display and compact visual statistics. Pulse can present a disruption as actionable public information with context; Archive provides transparent access to collections.

**Interaction and validation.** Use plain language and obvious status labels; provide high-contrast display and accessible keyboard controls. Don't invent participatory voting or live transport if not implemented.

**Do / don't.** Do design for broad public access, not technology enthusiasts only; don't use faux governmental authority or excessive futuristic decoration.

**Reference sites.** [Transport for London](https://tfl.gov.uk/) — live public transport information; [U.S. Web Design System](https://designsystem.digital.gov/) — public service accessibility patterns.

### 7.77. Post-Dashboard

[Live monograph](https://interfaces.apps.jbl2024.com/styles/post-dashboard.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-post-dashboard.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-post-dashboard.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-post-dashboard.html)

**Assessment / direction.** The live monograph describes a travel notice that changes document order. This is one of the most valuable studies because it changes interaction and information architecture rather than colour. Extend it into a precise and testable prioritisation model.

**Proposed palette.** `#F3F1E4 / #253A3A / #A24327 / #FFFEF2`.

**Suggested Google Fonts.** [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3), [Newsreader](https://fonts.google.com/specimen/Newsreader).

**Layout and applications.** Define a normal hierarchy and an alert-first hierarchy using the same semantic regions. When delay is shown, lead with transit, then weather and energy; secondary content remains immediately accessible. Keep DOM and visual reading order consistent.

**Interaction and validation.** Preserve focus during a reorder; announce the meaningful change without repeating all content; allow reset and show why the priority changed. Never reorder silently on incidental hover.

**Do / don't.** Do show the rule and scenario in Compare; don't make arbitrary layout changes, steal focus or hide secondary readings.

**Reference sites.** [BBC News](https://www.bbc.com/news) — live editorial priority analogy; [GOV.UK Design System](https://design-system.service.gov.uk/) — service pattern reference.

### 7.78. Technical Romanticism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/technical-romanticism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-technical-romanticism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-technical-romanticism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-technical-romanticism.html)

**Assessment / direction.** Engineering details can be aesthetically expressive, but this should not be another Technical Manual. Use accurate diagrams as visual rhetoric while preserving operational meaning.

**Proposed palette.** `#EEE8D9 / #26343A / #A05A35 / #587B89`.

**Suggested Google Fonts.** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Combine a large, carefully labelled schematic-like figure and concise factual reading panels. The Daily can feature an editorial plate with annotated genuine relationships; Pulse presents calibrated charts as an expressive structure.

**Interaction and validation.** Allow actual figure annotations and links to related information. A diagram should communicate real fixture relationships, not fabricate a technical system.

**Do / don't.** Do make detail beautiful through precision; don't draw meaningless blueprint gridlines, invented mechanical cross-sections or faux measurements.

**Reference sites.** [Cooper Hewitt](https://collection.cooperhewitt.org/) — industrial and graphic design artefacts; [Engineering and Technology History Wiki](https://ethw.org/) — technical-history research.

### 7.79. Spatial Computing

[Live monograph](https://interfaces.apps.jbl2024.com/styles/spatial-computing.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-spatial-computing.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-spatial-computing.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-spatial-computing.html)

**Assessment / direction.** An original study of information organised through position. It is not necessarily AR/VR, and it should differ from Cartographic Design's legend and Xerox's desktop objects. Demonstrate a genuine spatial model with equivalent non-spatial access.

**Proposed palette.** `#F3F4F0 / #263339 / #477D83 / #C0CFD1`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Arrange information into purposeful zones where proximity conveys actual grouping; provide a stable overview and readable detail view. Archive can present a collection landscape plus equivalent result list. Pulse groups related services spatially.

**Interaction and validation.** Allow keyboard access to spatial regions in logical order and real selection, zoom/pan only if useful. Keep conventional navigation available on mobile.

**Do / don't.** Do explain what position means; don't require dragging, invent spatial relationships or use a decorative infinite canvas for a simple list.

**Reference sites.** [Are.na](https://www.are.na/) — live collection/relationship inspiration; [Miro](https://miro.com/) — spatial workspace analogy, not a historical style.

### 7.80. Deconstructivism

[Live monograph](https://interfaces.apps.jbl2024.com/styles/deconstructivism.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-deconstructivism.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-deconstructivism.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-deconstructivism.html)

**Assessment / direction.** Clarify that the architectural and graphic traditions are distinct; this is a contemporary speculative transfer. The contribution should be visible tension between competing orders, not the same irregular template as Anti-Design or New Wave.

**Proposed palette.** `#F0EEE8 / #262626 / #AF352D / #46637E`.

**Suggested Google Fonts.** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed).

**Layout and applications.** Use two intersecting compositional systems: one stable information grid, one expressive frame or typographic axis. The Daily can use a displaced headline, while reading text remains unrotated. Pulse keeps controls in predictable regions.

**Interaction and validation.** Make navigation and focus order follow the underlying information grid. Decorative overlap cannot obstruct input or hide content. Test long labels and mobile layouts.

**Do / don't.** Do introduce tension deliberately and document its effect; don't use random transforms, broken grids or visually disconnected task flows.

**Reference sites.** [Dezeen](https://www.dezeen.com/) — architecture/design research starting point; [Design Reviewed](https://designreviewed.com/) — graphic experimentation context.

### 7.81. Borland / Turbo Vision

[Live monograph](https://interfaces.apps.jbl2024.com/styles/borland.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-borland.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-borland.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-borland.html)

**Assessment / direction.** The live description is unusually specific: character-window environment, cyan/blue workspace, grey command surfaces, double-line frames and persistent keyboard guide; documented palette #000077/#ffffdf/#ffff55/#c0c0c0. This is a strong distinction from generic green terminal and MS-DOS.

**Proposed palette.** `#000077 / #FFFFDF / #FFFF55 / #C0C0C0`.

**Suggested Google Fonts.** [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [VT323](https://fonts.google.com/specimen/VT323).

**Layout and applications.** Build an actual text-mode workspace with menu strip, distinct reading panes/dialogs and status line. Archive is ideal for query dialog and result pane; Pulse separates readout and status. Retain readable long text reflow.

**Interaction and validation.** Offer only real key shortcuts and native Tab/Enter/Space operation. Menus must open and dismiss; focus restoration is critical. Use double-line borders with CSS, not inaccessible ASCII noise in the reading tree.

**Do / don't.** Do separate commands, workspace and dialog; don't create fake File/Edit menus, claim compiler functionality or shrink to a historical fixed character count.

**Reference sites.** [Turbo Vision open-source port](https://github.com/magiblot/tvision) — working TUI library; [Bitsavers](https://bitsavers.org/) — historical programming manual archive.

### 7.82. Atari ST / GEM

[Live monograph](https://interfaces.apps.jbl2024.com/styles/atari-st.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-atari-st.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-atari-st.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-atari-st.html)

**Assessment / direction.** The outlined desktop and directory-oriented windows are distinctive if the interaction model is real. Avoid a clone of Classic Macintosh or generic Windows gray chrome; choose a historically grounded GEM-inspired monochrome/colour variant.

**Proposed palette.** `#F1F1E8 / #1D241E / #547B55 / #B9C9AC`.

**Suggested Google Fonts.** [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).

**Layout and applications.** Use crisp outlined windows, strong title bars, compact menu row and actual directory/record objects. Archive can support selected record detail and explicit file-like categories; Pulse uses named windows.

**Interaction and validation.** Click or keyboard selection opens a record; close/minimise affordances exist only if implemented. Maintain normal text metrics for long reading.

**Do / don't.** Do preserve distinct GEM outline/desktop character; don't mix Aqua or Windows 95 bevels or require exact original screen resolution.

**Reference sites.** [EmuTOS](https://emutos.sourceforge.io/) — related working GEM-compatible OS project; [ToastyTech GUI Gallery](https://toastytech.com/guis/) — historical interface reference.

### 7.83. Windows 3.1

[Live monograph](https://interfaces.apps.jbl2024.com/styles/windows31.html) · [Pulse specimen](https://interfaces.apps.jbl2024.com/showroom/pulse-windows31.html) · [The Daily](https://interfaces.apps.jbl2024.com/showroom/daily-windows31.html) · [Archive](https://interfaces.apps.jbl2024.com/showroom/archive-windows31.html)

**Assessment / direction.** The program group model should be the defining contrast with Windows 95's Start/taskbar model. Make groups organise the workspace before content opens, rather than a different bevel on the same screen.

**Proposed palette.** `#C3C3C3 / #151515 / #000080 / #FFFFFF`.

**Suggested Google Fonts.** [Arimo](https://fonts.google.com/specimen/Arimo), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

**Layout and applications.** Use Program Manager-inspired group windows, compact menus, rectangular buttons and active navy title strips; Archive groups collections then opens record details, Pulse groups readings. Distinguish inactive titles and document windows.

**Interaction and validation.** Actual group selection and navigation; no fake maximise/close controls. Preserve keyboard focus, readable text and a mobile linear fallback.

**Do / don't.** Do demonstrate group-oriented navigation; don't import Windows 95 Start menu, taskbar or rounded contemporary controls.

**Reference sites.** [PCjs](https://www.pcjs.org/) — working browser-based historical PC environments; [ToastyTech GUI Gallery](https://toastytech.com/guis/) — historical screenshots.

## 8. Cross-style differentiation: the priority comparison pairs

An 83-style collection must make the distinctions legible. A visitor should be able to identify each interpretation by structure and interaction even when the palette is removed. Use these pairs as quality gates before adding more styles. They are proposed comparison studies, not claims that current rendered specimens fail each test.

| Pair / cluster | The distinction to demonstrate | Same-state experiment |
|---|---|---|
| Swiss vs Ulm vs ISOTYPE | Alignment and type vs semantic signage vs repeated quantitative units | Pulse: discover energy context and locate status |
| Bauhaus vs De Stijl | Elementary constructive forms vs orthogonal planes | Pulse: primary and secondary regions |
| Newspaper vs Luxury vs Book vs Academic | News priority vs pacing vs continuous reading vs reference apparatus | The Daily: choose a story, read, return |
| Constructivism vs New Wave vs Punk Zine vs Deconstructivism vs Anti-Design | Direction vs disrupted type system vs DIY collage vs competing orders vs critique of a convention | The Daily: find the lead and secondary story |
| Architectural vs Web vs Neo-Brutalism | Mass/structure vs raw document vs graphic affordance | Archive: locate search, choose record, inspect |
| Braun vs Instrumentation vs Mechanical Digitalism vs Skeuomorphism | Disciplined consumer object vs calibrated instrument vs repeatable operation vs familiar physical metaphor | Pulse: switch units and reporting period |
| Giscardpunk vs Cassette vs Domestic Futurism | Service terminal vs modular machinery vs household routines | Pulse: read and acknowledge travel notice |
| Space Age vs Atompunk vs Y2K | Sculptural optimistic forms vs atomic-age industrial surfaces vs late digital-device fluidity | Pulse: visual recognition of same readings |
| Terminal vs MS-DOS vs Borland | Text-first workspace vs command-led workflow vs windowed character UI | Archive: query and open result |
| Xerox vs HyperCard vs Paper Computing | Document objects vs stack of cards vs paper/document workspace | The Daily: navigate and return |
| Classic Mac vs GEM vs Windows 3.1 vs Windows 95 vs OS/2 | Spatial windows vs GEM directory views vs program groups vs task/Start metaphor vs object properties | Archive: select collection and inspect record |
| NeXTSTEP vs Unix Workstation | Persistent inspector/shelf vs dense workspace tools | Archive: select and inspect records repeatedly |
| Aqua vs Aero vs Glass | Glossy controls vs environmental imagery vs translucent layer ownership | Pulse: locate and operate controls |
| Memphis vs Corporate Memphis vs Clay | Playful structural objects vs illustrative storytelling vs volumetric softness | Archive: distinguish content and action |
| Quiet vs Radical Minimalism vs Monochrome vs Soft UI | Attention policy vs reduction vs no hue vs gentle surface vocabulary | Pulse: read travel warning and change unit |
| Technical Manual vs Scientific Publishing vs Rationalism vs Romanticism | Procedure vs evidence figure vs quantified relationships vs expressive accurate engineering | Pulse: interpret energy range and value |
| Archival Design vs Archival Computing | Graphic record tradition vs navigable provenance/relationships | Archive: inspect metadata and retain context |
| Institutional Modernism vs Civic Futurism | Durable public service vs optimistic civic communication | Pulse: understand and respond to disruption |
| Typographic Computing vs Typographic Maximalism | Type as interaction grammar vs scale as expression | Archive: search and identify actionable text |
| Post-Dashboard vs Bento vs Newspaper | State-driven hierarchy vs fixed modular field vs edited information priority | Pulse: toggle the travel notice and compare normal/alert states |

**Test protocol:** capture the same scenario at 1440 × 900, 1024 × 768 and 390 × 844 CSS pixels. Have reviewers describe what distinguishes the two specimens without seeing the style name. Do not rank historical traditions against one another. If they cannot explain the difference beyond colour or font, improve the composition or interaction model before adding new languages. A grayscale comparison is useful but should not erase a style whose explicit premise is colour. A genuinely different treatment can share native semantic components; forcing unique HTML for its own sake is not a quality criterion.

## 9. Typography, colour and component governance

### 9.1 Font strategy

The current system-font default is good for performance and reproducibility. Adding 83 distinct font stacks would improve authenticity in some cases, but increase font payload and maintenance substantially. Use a curated library of 12–20 families first, loaded only for the active style. Example families and roles:

| Role | Google Fonts recommendations |
|---|---|
| Neutral grotesque | [Inter](https://fonts.google.com/specimen/Inter), [Archivo](https://fonts.google.com/specimen/Archivo), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) |
| Industrial / signage | [Barlow](https://fonts.google.com/specimen/Barlow), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) |
| Geometry and constructive display | [Jost](https://fonts.google.com/specimen/Jost), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) |
| Editorial reading | [Newsreader](https://fonts.google.com/specimen/Newsreader), [Literata](https://fonts.google.com/specimen/Literata), [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) |
| Editorial display | [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) |
| Monospaced data | [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono) |
| Historical-inspired display | [VT323](https://fonts.google.com/specimen/VT323), [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), [Silkscreen](https://fonts.google.com/specimen/Silkscreen) |
| Soft / organic | [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), [Manrope](https://fonts.google.com/specimen/Manrope) |
| Futuristic display | [Oxanium](https://fonts.google.com/specimen/Oxanium), [Rajdhani](https://fonts.google.com/specimen/Rajdhani) |

These are candidates rather than a verified bill of materials. Prefer one display and one reading family per style, one monospaced family only when required. For each bundled font store upstream URL, version or commit, license, author, files, subset, glyph coverage and fallback rationale. Use `font-display: swap`, appropriate fallback metrics, and `font-variant-numeric: tabular-nums` for aligned data when supported. Do not distribute proprietary fonts or imply a substitute is a faithful historical bitmap ROM. Use pixel faces on headers or short labels, not mandatory for all body text. Ensure accents, degree signs, arrows and symbols work.

### 9.2 Colour strategy

Every specimen should define roles, not just four swatches. Example token schema:

```css
:root {
  --canvas: #f3f1e8;
  --surface: #fffdf6;
  --ink: #171717;
  --secondary-ink: #55534e;
  --rule: #a7a297;
  --accent: #b62920;
  --on-accent: #ffffff;
  --focus: #1d5e98;
  --status-normal: #376a46;
  --status-warning: #855000;
  --status-error: #a52220;
}
```

This illustrative Swiss-like palette is not the current CSS. Validate every rendered pairing, including state layers, disabled/selected, hover and chart labels. For monochrome styles substitute patterns, text or shapes for the status hues. A semantic accent must not be automatically applied to error, link, selection and focus simultaneously. For historical colour restrictions, a non-colour error marker may fit better than injecting modern traffic-light colours. Do not force identical palettes across all three applications, but retain role semantics.

### 9.3 Common functional contracts, independent visual models

Keep shared data and domain actions, not a universal dashboard component tree. Define a contract for each application and a versioned implementation registry:

```js
// Proposed contract — not an extraction from the current deployed code.
const pulseScenario = {
  id: 'travel-disruption',
  state: { unit: 'C', period: 'day', travelNoticeOpen: true }
};
// Actions are semantic, not coordinate clicks or DOM selectors.
const action = { type: 'SET_PERIOD', value: 'week' };
```

A canonical state object may be serialised and hashed for visual tests. Preserve stable data and IDs, but allow independent HTML layout and styling. Distinguish shared accessibility primitives from presentation. Test that changing the style preserves semantic state. Every application should have genuine native controls or equivalents, no fake icons or inert decorative function keys. Components should express the grammar of the whole style: a Braun mechanical toggle, Borland text dialog and a Swiss textual selector do not need the same geometry or visible affordance.

### 9.4 Style-specific identity checklist

For every implementation require a named compositional system, navigation grammar, information hierarchy, typography rationale, semantic palette, state/affordance model, mobile adaptation and one signature interaction. At least one task should be performed differently or understood differently from the nearest comparable style, without changing its essential functionality. Record the rationale in the monograph and source. If a candidate cannot justify its independent entry, keep it as a variant or editorial study rather than duplicating the whole collection.

## 10. Accessibility, performance, responsive and functional verification plan

The following are acceptance criteria, not measured pass/fail results. The audit cannot execute the deployed JS, so no WCAG certification, performance claim or full functional verdict is made.

### 10.1 Accessibility baseline

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Automated checks are useful but do not establish conformance. Verify:

- Semantic HTML, landmarks, one useful page heading, descriptive links, skip link and `aria-current`.
- Keyboard access to all interactive components; no traps in frames, drawers or dialogs; focus return and logical DOM order.
- Visible focus, including historical/futuristic specimens; contrast of normal text at least 4.5:1 and large text at least 3:1 where WCAG applies; relevant UI boundaries and graphical objects at least 3:1. Confirm exceptions instead of applying thresholds blindly.
- WCAG 2.2 AA target-size requirements (24 × 24 CSS px minimum with exceptions); prefer 44 × 44 on touch where practical.
- Reflow and zoom, text spacing, reduced motion, forced colours and accessible status changes. Keep readable controls inside historical-inspired frames.
- Labelled iframes, separate page title and context, readable chart alternatives and explicit value/units. Never expose decorative ASCII or scanlines as meaningless accessible text.
- Contrast, accessibility state and interaction tests for every canonical style, not merely the neutral shell. A deliberately historical experiment with limitations must be labelled and have an accessible alternative.

### 10.2 Performance and static delivery

Use static preview images for discovery, lazy mount live specimens, and keep only active frames in memory. Load style CSS and font assets on demand. A filtered gallery should not execute 83 app scripts. Introduce a deterministic preview capture pipeline (development-only, not a runtime dependency). Cache thumbnails with versioned filenames and explicit dimensions, use responsive images, keep each thumbnail as a link when JS fails. Do not block first contentful render on comparison initialization.

Suggested targets: shell CSS + JS under roughly 150 KB compressed as an initial budget (adjust after measuring), critical font payload under roughly 150 KB, previews ~40–120 KB depending on complexity, and no more than two loaded comparison frames by default. These are engineering budgets, not current measurements. Measure representative devices and network conditions. Aim for good [Core Web Vitals](https://web.dev/articles/vitals): LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile where field data are available. Test with cold cache and disabled JavaScript; serve descriptive app metadata and static fallback previews rather than a single generic JavaScript-required sentence.

### 10.3 Complete browser test matrix

The live collection's scale makes manual ad hoc review inadequate. Use Playwright (development tooling only; deploy remains plain HTML/CSS/JS) to generate a deterministic artefact package.

| Scope | Automated coverage | Human review |
|---|---|---|
| Main editorial routes | Every route, HTTP status, console, headings, links, screenshots at three viewport sizes | Navigation, typography, visual editorial hierarchy |
| 83 monographs | Links to all three apps, component, compare, documentation, references; palette and metadata checks | Source quality and differentiation |
| 249 apps | Every style × app, canonical scenario, task sequences, screenshots at desktop/mobile; overflow and console checks | Inspect every canonical desktop preview and all failure cases |
| 996 advertised component combinations | Render and applicable rest/active/focus/disabled/error states; semantic labels and keyboard tests | Inspect representative samples and all unusual metaphors |
| Laboratory | At least one pair per style and high-value contrast pairs; sync/independent, swap, reset, deep-link restore | Interaction clarity, readable side-by-side at different widths |
| Search/catalogue | Known query aliases, no results, combination filters, URL restoration, browser Back | Findability and scan burden |
| Mobile | 320, 390, 768 CSS px; 200% zoom, touch, scroll and no clipping | Representative all styles; especially window, instrument and terminal paradigms |

For all 249 applications test the exact shared user tasks actually supported by the current implementation; the proposed scenarios in section 3 are examples. Include a reset test and state equality test. Do not enumerate 3,403 style-pair combinations (83 choose 2) for every application unless necessary: use contracts and representative pair coverage, plus pairwise sampling.

A test artifact should include route inventory, screenshot contact sheets, console errors, contrast reports, axe-core results, actual computed font stacks and palette pairs, visual diff and a short per-style checklist. A human pass should inspect screenshot contact sheets and open representative live interactions. This would enable the pixel-level critique that the current audit could not perform.

## 11. Delivery plan — from extensive catalogue to exceptional showroom

### P0 — Make the existing collection intelligible

1. Simplify the navigation to Explore / Showroom / Compare / Journal, keeping legacy routes and visible global search.
2. Add real app preview contact sheets; provide application-first and style-first entry paths.
3. Establish consistent URL state and back-navigation; preserve style when switching app.
4. Reduce first-view filters and expose advanced DNA separately; mark duplicated/provisional assessments.
5. Generate static app fallback descriptions and useful thumbnails. Fix descriptive link names and confirm sitemap.
6. Run the full browser inventory/console/link/accessibility scan and record actual screenshots for all 249 specimens.

**Done when:** a visitor can locate and compare any supported application interpretation from the landing page without understanding internal project terminology; deep links, keyboard navigation and filters work; no claim of verification exceeds evidence.

### P1 — Make comparison the signature interaction

1. Persistent comparison tray, exact preselected pairs, swap and reset.
2. Semantic state synchronization and explicit scenario control; visibly handle readiness or desynchronization.
3. Stage-first live mode and compact style rail; mobile A/B view.
4. Redesign specimen library around one component and selected styles; expose state variants and source extracts.
5. Build curated rooms and guided comparisons, e.g. The Document Desk, The Electronic Appliance and Against the Grid.

**Done when:** comparisons hold data and task state constant; independent and sync modes are clearly distinguished; mobile comparisons remain legible; all comparison URLs reproduce the intended context.

### P2 — Improve visual authenticity, not inventory count

1. Reassess DNA independently, define quality criteria and label review status.
2. Prioritize strongest contrasting candidates: Swiss, Editorial, Giscardpunk, Braun, Borland, Xerox, HyperCard, Ulm, ISOTYPE, Material, Post-Dashboard, Cartographic. The priorities are editorial choices, not measured quality ratings.
3. Rework each cluster of similar styles using section 8 and make each signature interaction explicit.
4. Introduce curated, locally hosted typefaces and actual computed palette specimens.
5. Improve monographs with contextual sources and annotated visuals. Mark studies honestly if no authentic full implementation exists.

**Done when:** the 83 styles no longer read as variants of a few generic themes; reviewers can explain their design proposition from software behaviour and not just their palette.

### P3 — Turn the publication into a durable design knowledge resource

1. Add Inspect, reusable token/source exports and reference boards.
2. Rebuild the timeline into separate period tracks and document uncertainty.
3. Expand journal studies with reproducible comparison URLs.
4. Add local saved collection, comparison history, RSS, metadata and downloadable data.
5. Publish the evidence rubric, design and source licenses, versioned contributions and reviewed implementation guides.

**Done when:** a visitor can reuse a principle, a specific component or a comparative lesson in a real project, and a maintainer can add a style without damaging navigation, functional contracts or accessibility.

## 12. Suggested AGENTS.md additions

```markdown
## Interfaces — mandatory UX and design rules

- Preserve the publication's neutral editorial shell; isolate specimen visual languages.
- Treat the visitor's context as Style × Object × Mode. Changing one coordinate must preserve the others where applicable.
- Never reduce an independent visual language to a colour/font reskin of a shared card layout. Document the distinguishing composition and interaction model.
- Preserve the shared fictional dataset and semantic task contract; do not introduce fabricated live data or unsupported functions.
- Every visible control must work, have a meaningful label and keyboard access. Decorative graphics must not imply actions.
- Use actual specimen previews for discovery, lazy-load live frames, and provide useful static fallback content.
- Do not load dozens of live specimens or all fonts at once. Self-host appropriately licensed assets; document provenance.
- Do not invent historical sources, relationships, typeface fidelity, or Visual DNA precision. Unknown is not zero.
- Keep canonical implementations separate from experiments. Changes must be resettable and shareable when relevant.
- Every new style must include its nearest contrast pair and a scenario demonstrating meaningful difference.
- Do not claim browser, accessibility, performance or interaction validation unless executed and recorded.
- Run semantic, responsive, keyboard and screenshot checks against all affected application/style combinations.
- Reject generic AI UI defaults unless justified by the specific style. Prefer editorial structure and actual task hierarchy over decorative marketing patterns.
```

## 13. Research references and evidence register

### Live-site primary sources retrieved for this review

- [Homepage](https://interfaces.apps.jbl2024.com/): eight-volume edition, six featured styles, application entry points and 83-style claim.
- [Style catalogue](https://interfaces.apps.jbl2024.com/styles.html): all 83 labels, collection assignments, filters and complete DNA table; primary evidence for duplicate vectors.
- [Showroom](https://interfaces.apps.jbl2024.com/showroom.html): controls and advertised 249 interpretation links.
- [Laboratory](https://interfaces.apps.jbl2024.com/laboratory.html): app/style/viewport selection, synchronization caveat, experiments and reset.
- [Specimen book](https://interfaces.apps.jbl2024.com/specimens.html): component/style controls and shared CSS link destinations.
- [Collections](https://interfaces.apps.jbl2024.com/collections.html), [Timeline](https://interfaces.apps.jbl2024.com/timeline.html), [Search](https://interfaces.apps.jbl2024.com/search.html), [Journal](https://interfaces.apps.jbl2024.com/journal.html), [About](https://interfaces.apps.jbl2024.com/about.html).
- All 83 monograph route URLs returned page titles and HTML records; full text was inspected for a subset, including Swiss, Newspaper, Neo-Brutalism, Skeuomorphism, Giscardpunk, Xerox, Classic Macintosh, Academic Publishing, Luxury Editorial, Braun, Aqua, Glassmorphism, Post-Dashboard and Borland. The design recommendations for other entries use their published catalogue proposition and conceptual context. See section 7 for the exact links.
- All four essays were retrieved; exact links are in section 4.8.
- Representative direct application URLs (15 checked) returned JavaScript-required fallback content in this environment, not rendered UI: Swiss Pulse, Editorial Daily, Neo-Brutalism Archive, and Pulse for Skeuomorphism, Giscardpunk, Terminal, Bauhaus, Braun, NeXTSTEP, Aqua, Cassette, Technical Manual, Material, Post-Dashboard and Borland. These are not verified functional results.

### Independently retrieved external anchor references (8 December 2026)

| Resource | What it contributes |
|---|---|
| [Poster House — The Swiss Grid](https://swissgrid.posterhouse.org/) | Historical grounding for Swiss typographic design and an online exhibition model |
| [Swiss Typefaces in use](https://www.swisstypefaces.com/in-use/) | Actual type applications, not a claim that the site itself is the canonical Swiss interface |
| [Vitra Design Museum online collection](https://collection.design-museum.de/en/) | Large collection navigation, industrial artefacts and collection context |
| [Infinite Mac](https://infinitemac.org/) | Browser-accessible historical Mac and NeXT systems, relevant to real interaction metaphors |
| [MiniPavi emulator](https://www.minipavi.fr/emulminitel/index.php) | Concrete Minitel service and terminal reference for Giscardpunk |
| [Neobrutalism components](https://www.neobrutalism.dev/docs/) | Working component treatment and examples |
| [The LCARS](https://www.thelcars.com/) / [LCARS 47](https://www.lcars47.com/) | HTML/CSS and fictional-interface examples |
| [Web Design Museum Windows websites](https://www.webdesignmuseum.org/exhibitions/windows-websites) | Historical digital aesthetics over successive releases |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | Clear public-service interaction and documented component patterns |
| [Observable Plot examples](https://observablehq.com/@observablehq/-/collection/plot-examples) | Working data visualisation examples |

Other external links in individual style reviews are editorial recommendations or adjacent examples from the design domain; their current visual implementation and link status were not exhaustively audited. Recheck before adding them to the published source collection. For a useful reference board, record the exact artifact/page, date captured, type of evidence, rights, annotated design principle and how that principle transfers to software. Do not label every museum homepage or design system as a perfect stylistic match. For an original Interfaces study, analogous real-world products support specific ideas but cannot be canonical evidence of an invented historical movement.

## 14. Final verdict

The site has already solved the hardest conceptual problem: it has a large, structured collection and a coherent reason to compare interfaces. Its next challenge is to move from **inventory** to **experience**. At 83 languages, a select list and availability matrix cannot alone communicate the beauty of the collection. Make the actual software visible at the first encounter; make browsing and comparison reversible; make editorial depth and style differences explicit; and make the live stage feel like entering an exhibit rather than opening a theme preview.

I would freeze expansion temporarily and invest in the contact-sheet showroom, context-preserving navigation, scenario-based comparison and distinct visual/interaction grammars. The original studies — particularly Post-Dashboard, Archival Computing, Quiet Computing and Typographic Computing — could become the project's most original contribution if their differences are behavioural and not cosmetic. The historical computing and industrial families deserve the same level of specificity already visible in the updated Giscardpunk and Borland monographs.

**Outstanding blocker:** a genuine pixel-by-pixel art-direction assessment of the deployed specimens requires rendered screenshots and browser interactions. The present report is deliberately honest about that gap. It gives a complete style inventory, detailed proposed directions and a verification plan, not an invented visual scorecard. No deployment, repository, original ZIP or site files were modified.
