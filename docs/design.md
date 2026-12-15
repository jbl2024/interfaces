# Interfaces — Design specification

## 1. Art direction

Interfaces is the exhibition space, not the exhibition. It should resemble a contemporary independent design journal: editorial, quiet, precise, warm paper, black ink, expressive serif headings, neutral sans-serif utility text, monospaced metadata. Avoid the aesthetic of a SaaS marketing page. The masthead is typographic, not a startup logo. Exhibits supply colour and visual experimentation.

### Editorial tokens

| Role | Value |
|---|---|
| Paper | `#fafaf8` |
| Ink | `#191919` |
| Secondary | `#62625e` |
| Rule | `#cecec9` |
| Display / reading | Georgia, Times New Roman, serif |
| Utility | Arial, Helvetica, sans-serif |
| Technical | ui-monospace, Menlo, monospace |

System fonts are an intentional offline choice for the publication, with two exceptions: journal essays set article text in the self-hosted Source Serif 4 (SIL OFL 1.1, `assets/fonts/sourceserif4/`), and Giscardpunk’s display uses locally bundled VT323 under SIL OFL 1.1, isolated in its specimen stylesheet; it is a terminal interpretation rather than an exact Minitel face. A future self-hosted type system may adopt Newsreader, Inter and IBM Plex Mono with verified redistribution terms. Use type hierarchy rather than a proliferation of card containers. Titles use fluid scale; article copy stays within a comfortable measure. Navigation uses compact uppercase labels and a double rule. Use spacing and fine rules to establish groups. Do not use cards where alignment suffices.

## 2. Layout and navigation

- Three scoped layout modes on `<body>`: `browse` (max width 1440px; home, catalogue, showroom, collections, timeline, search, specimens, journal index), `reading` (monographs, journal articles, About; prose measure 70ch), `workspace` (the Compare laboratory with a compact masthead and two-row toolbar). The masthead, content shell and footer share the homepage’s 1440px maximum width and 48px gutters, reduced to 26px at 850px and 18px at 560px. Reading columns retain their own measure.
- Journal essays (`body.page-article`) refine the reading mode without touching the shared shell or masthead: the article's own `<main>` is capped at 1440px with `clamp(22px,5vw,76px)` gutters; the article head is centred (max 920px, centred lede max 720px, section label below the lede), the prose column is 680px centred, and plates (hero, specimen grids, comparisons) break out to max 1080px. Journal essays also use the larger essay type scale (H1 `clamp(38px,5.1vw,76px)`, lede `clamp(19px,2vw,24px)`, body `clamp(18px,1.7vw,20px)`/1.7, H2 `clamp(28px,3vw,36px)`) with article titles and headings in the publication serif at weight 500, body text in the self-hosted Source Serif 4 at a light 350 reading weight (strong at 600), and the lede in Source Sans 3. Monographs and About keep the shared 1440px reading shell and 70ch measure.
- Responsive shell with fluid horizontal margins. Collapse columns progressively; at 320px there is no publication-level horizontal overflow.
- Standalone specimens carry a neutral `spec-nav` shell in fixed paper/ink colours (never a style's tokens, fonts or textures); `?embed=1` removes it inside comparison panes and preview captures.
- Home, Collection, Showroom, Compare and Journal start at the masthead’s left edge. Search sits at the right edge with an outlined magnifier. The ruled bar is 48px tall on desktop. Link gaps decrease from 32px to 20px below 1024px and 16px below 768px. On phones, links wrap with 44px touch targets. Current and hovered links use a thin underline. Collections, Timeline and component Specimens remain available through Collection and the footer.
- Each primary article has a stable local HTML URL. Catalogue and lab selections are shareable through query parameters where supported by browser history.
- Prefer native HTML links and forms. Ensure keyboard navigation, visible focus, semantic landmarks and skip link.
- Motion is minimal; reduced-motion preference is respected. No parallax or scroll hijacking.

## 3. Homepage

The introduction leads to the two newest Journal essays, six featured styles, a Pulse comparison and four application links. Journal illustrations come from essay metadata when available. The homepage pairs Her and ISOTYPE. Compare live opens both in the Laboratory, where readers can change either style. Canonical Pulse screenshots fit inside 4:3 collection frames and 5:4 comparison frames without cropping.

## 4. Catalogue and monographs

Monographs are visual-first: classification/period/family/collections/revision metadata, four working-specimen preview plates (one link per plate) and the live Pulse preview appear before the long article, in document order; the article then uses a narrow contents rail beside a 70ch column. Each monograph plate uses a 4:3 frame. Fit the image to the width, align it to the top and clip excess height at the bottom. Keep the shared captures intact. The catalogue keeps primary filters (search, family, collection, sort) visible and places density, presets and Visual DNA filters behind an `Advanced filters` disclosure that shows its active count.

Catalogue entries provide a visual plate, name, family and proposition. Filter by text, family and density. A random style feature encourages discovery. Density is an editorial assessment, not measured evidence. Monographs contain definition, classification, origins, philosophy, visual grammar, interaction grammar, translation, limitations, do/don't guidance, related styles, references, palette and live application. The article itself preserves publication typography. The specimen does not.

## 5. Showroom

Application contracts define the same data and tasks, but each style determines its own spatial and visual organisation. Use distinctive layouts: Swiss grid and hierarchy, newspaper lead and digest, Neo-Brutalist assertive graphic blocks, skeuomorphic object cues, Giscardpunk telematics services, terminal textual sequences. Do not force identical DOM structures. Ensure content and task parity.

The showroom opens with a contact sheet of static captured previews (all four specimen types across all styles), with Gallery/Contact-sheet density toggles over one shared filtered set; every card thumbnail is the specimen link and keeps a distinct Compare action. Preview captures are real browser captures in clean embed mode (`?embed=1`) in the default fixture state, scaled to 800px wide, `object-fit: contain` on exhibit stages (contact-sheet and catalogue thumbnails may crop), never `cover` on an exhibited preview. Pulse captures the full document from a 1280 × 800 viewport. Other pages use a 1280 × 2000 sample. The stage follows. Controls select app, style and viewport; the selection is stored in the URL. Standalone pages work directly and carry a static no-JavaScript fallback with a preview image. A reset restores canonical fixtures. All data are fictional. The design must never imply real telemetry, live journalism or actual search of an external collection.

## 6. Laboratory

The workspace prioritises choosing and viewing two specimens: the application and both style selects sit in the first toolbar row; viewport, scenario, synchronise, swap and reset in the second; the Both/Left/Right display control sits beside the panes. Advanced inspection (grid overlay, accent experiment, token restore/export) is a collapsed disclosure. Both panes load specimens with `?embed=1`, so no publication shell repeats inside a pane; hiding a pane never reloads or resets it.

Two independently isolated frames, same reference app, independently selected styles. Fit/tablet/mobile width presets, capped by available space. Named scenario presets send the same semantic actions to both frames; swap exchanges the sides. Synchronisation forwards subsequent user actions; reset both to establish equal state. A status line reports readiness and sync mode. Grid overlay indicates a twelve-column inspection reference, not the actual grid used by every language. Accent editing changes the left experimental specimen; nested material-specific overrides may retain their own accent. Canonical code is untouched. Export the current accent as CSS. Arbitrary experimental colours are not accessibility-certified.

## 7. Specimen library

Twelve categories: actions, form validation, selection, binary state, navigation, table, notification, modal, progress, status, disclosure and search. Each uses native interactive controls, visible state and appropriate labels. Styles share a compact component demo contract, not the entire application visual layout. Include hover, active, focus, disabled and error states where relevant. Source is available via the CSS and JavaScript files. Component-specific Markdown guidance lives in the style guides and architecture notes.

## 8. Journal and discovery

Original essays should advance an argument and refer to concrete showroom examples. No filler or marketing. Search includes style descriptions, names, essays, apps and components. The timeline orders approximate historical reference periods and explicitly marks speculative inspiration; it is not a chronology of precise invention. Related styles are editorial connections unless direct influence is documented.

The Journal index lists essays by month. Each row links its original illustration, title and description as one keyboard target. At 768px and above, the text shares a common left edge even when a row has no illustration. On phones the artwork sits above the text. The introduction and closing note link to Substack.

Search opens with six example queries. All groups matching documents by language, with one preview and only the matched specimen rows. Style previews show the first 16:10 desktop viewport of the Pulse capture. Application and system matches retain their complete screenshots. The rows stop at 720px while section rules span the page. A linked parent title provides context even when the monograph did not match. Design systems sit outside the application list. Filtered results use smaller individual previews. Journal illustrations retain their original proportions without a border. Article results show editorial category, publication date and an excerpt when the query would otherwise be absent from the title and description. A light beige mark identifies matching text.

## 9. Do and do not

| Do | Do not |
|---|---|
| Use typography and hierarchy as structure | Enclose every item in a rounded card |
| Make whitespace purposeful | Confuse low density with elegance |
| Choose an explicit composition per style | Skin the same grid with new tokens |
| Make every action work and show its state | Present fake controls or metrics |
| Preserve familiar affordances and keyboard access | Sacrifice usability for authenticity |
| Use coherent materials and geometry | Mix unrelated nostalgic tropes |
| Use colour where it has meaning | Add gratuitous gradients and shadows |
| Make mobile layouts reflow | Shrink desktop layouts to illegibility |
| Attribute history and original interpretation | Invent historical lineages |
| Write specific concise prose | Generate repetitive AI filler |

Exceptions must be grounded in the language: tactile shading is appropriate in skeuomorphism; offset shadows are appropriate in Neo-Brutalism. They are not defaults for the editorial site.

## 10. Accessibility and performance

Target WCAG 2.2 AA in canonical modern interfaces, subject to audit. Use semantic HTML, labels, focus, contrast, keyboard access, accessible dialogs, meaningful state and reduced motion. Use system fonts, original compact SVG and defer scripts. Avoid full-site JS hydration. Editorial text must remain accessible with JS off. Design quality requires visual review at representative mobile and desktop widths as well as functional tests.

## 11. Style-specific specifications

See `styles/swiss.md`, `styles/editorial.md`, `styles/brutal.md`, `styles/skeuo.md`, `styles/retro.md`, `styles/terminal.md`. These define the specific visual and interaction grammar, sources and anti-patterns. Extend them when changing the relevant specimens.

## 12. Expanded collection

The collection now includes all 74 additions in the expansion brief. Apply the relevant `docs/styles/<id>.md` language, not a generic dashboard template. Composition systems are permitted to share primitives when the task relationship is equivalent; individual studies also define their own typography, reading hierarchy, material boundaries and control treatment.

Use `collections.html` for thematic reading paths and the catalogue for combined family, collection and Visual DNA discovery. The seven DNA dimensions are subjective assessments of the software interpretations. Keep the rubric, numerical values, static tables and metadata consistent. Do not rank styles by an aggregate score.

Operating-system and cinematic references use original graphics and contemporary native controls. No inert window decorations, fabricated telemetry, movie-brand assets or historical-emulation claims. Post-Dashboard may change Pulse section order based on the visible travel notice; all controls and shared fixtures remain available.

## 13. Further desktop references

Borland / Turbo Vision uses squared character-style frames, a persistent command strip and distinct reading/dialog surfaces. Its keyboard guide lists only native browser actions that work. Atari ST / GEM uses an outlined directory and information window on a green desktop. Windows 3.1 uses nested Program Manager-like groups, distinct from the Windows 95 interpretation. Early Amiga Workbench uses explicit drawers, with white work areas and orange selection on a blue surrounding desk. No title-bar control, system menu or storage indicator is drawn unless it performs a real application action.

## 14. Giscardpunk telematics revision

Giscardpunk now interprets domestic télématique rather than a generic instrument dashboard. Use the dedicated `assets/retro.css`: a warm terminal housing surrounds a character-led service screen, numbered contents, mosaic-like separators and readable inverse selection. The original analogue dial is removed. Function keys correspond to real actions; Contents is a section link and Guide is a native disclosure. No simulated telephone connection, paid service number or animation is introduced.

VT323 is embedded locally, with original TTF bytes, SIL OFL 1.1, source metadata and a recorded hash. Keep the font isolated from the publication and the other styles. Its provenance must not be described as a Minitel character ROM.


Pulse preview sizing: canonical captures now use a 1280×800 base viewport and full document height, scaled to 800px wide. Homepage images retain their intrinsic proportions within each frame. Complete specimen content stays visible without a long unused background. Other application previews retain their 1280×2000 viewport sample. Pulse capture uses the optional development Playwright installation already used for browser checks.


Collection hierarchy: the unfiltered curated view groups all styles under the eight existing collection headings in the order used by `collections.html`. Member order follows the curated catalogue order. Search, filters and alternative sorts show a flat result grid. Uniform cropped preview areas remain intentional. Style names use a stronger serif hierarchy; concise card descriptions live in `cardDescription` in `assets/catalog.js` and are also rendered in the static HTML.


Advanced browse presets are mutually exclusive toggles. The active preset uses inverse ink/paper styling and `aria-pressed=true`; clicking it again restores default advanced constraints. Switching presets replaces density/DNA constraints while preserving primary filters. Exact control values determine the highlight, including after URL restoration or manual changes.
