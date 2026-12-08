# Interfaces — Design specification

## 1. Art direction

Interfaces is the exhibition space, not the exhibition. It should resemble a contemporary independent design journal: editorial, quiet, precise, warm paper, black ink, expressive serif headings, neutral sans-serif utility text, monospaced metadata. Avoid the aesthetic of a SaaS marketing page. The masthead is typographic, not a startup logo. Exhibits supply colour and visual experimentation.

### Editorial tokens

| Role | Value |
|---|---|
| Paper | `#f7f6f1` |
| Ink | `#1d1d1b` |
| Secondary | `#625e57` |
| Rule | `#c9c6bd` |
| Display / reading | Georgia, Times New Roman, serif |
| Utility | Arial, Helvetica, sans-serif |
| Technical | ui-monospace, Menlo, monospace |

System fonts are an intentional offline choice. A future self-hosted type system may adopt Newsreader, Inter and IBM Plex Mono with verified redistribution terms. Use type hierarchy rather than a proliferation of card containers. Titles use fluid scale; article copy stays within a comfortable measure. Navigation uses compact uppercase labels and a double rule. Use spacing and fine rules to establish groups. Do not use cards where alignment suffices.

## 2. Layout and navigation

- Responsive shell, max width 1320px, fluid horizontal margins. Editorial home uses an asymmetric two-column feature, collection of three columns and split editorial sections. Collapse to two columns then one on small screens.
- Global masthead and navigation remain consistent. Standalone specimens are independent and provide an exit link.
- Each primary article has a stable local HTML URL. Catalogue and lab selections are shareable through query parameters where supported by browser history.
- Prefer native HTML links and forms. Ensure keyboard navigation, visible focus, semantic landmarks and skip link.
- Motion is minimal; reduced-motion preference is respected. No parallax or scroll hijacking.

## 3. Homepage

A front page, not a marketing hero. Featured monograph (Swiss), collection, three applications, comparative study and journal. Original graphic plates represent the languages rather than stock illustrations. Images are accompanied by descriptive alternative text. No external images or fonts.

## 4. Catalogue and monographs

Catalogue entries provide a visual plate, name, family and proposition. Filter by text, family and density. A random style feature encourages discovery. Density is an editorial assessment, not measured evidence. Monographs contain definition, classification, origins, philosophy, visual grammar, interaction grammar, translation, limitations, do/don't guidance, related styles, references, palette and live application. The article itself preserves publication typography. The specimen does not.

## 5. Showroom

Application contracts define the same data and tasks, but each style determines its own spatial and visual organisation. Use distinctive layouts: Swiss grid and hierarchy, newspaper lead and digest, Neo-Brutalist assertive graphic blocks, skeuomorphic object cues, Giscardpunk instrumentation, terminal textual sequences. Do not force identical DOM structures. Ensure content and task parity.

Controls select app, style and viewport. Standalone pages work directly. A reset restores canonical fixtures. All data are fictional. The design must never imply real telemetry, live journalism or actual search of an external collection.

## 6. Laboratory

Two independently isolated frames, same reference app, independently selected styles. Fit/tablet/mobile width presets, capped by available space. Synchronisation forwards subsequent user actions; reset both to establish equal state. Grid overlay indicates a twelve-column inspection reference, not the actual grid used by every language. Accent editing changes the left experimental specimen; nested material-specific overrides may retain their own accent. Canonical code is untouched. Export the current accent as CSS. Arbitrary experimental colours are not accessibility-certified.

## 7. Specimen library

Twelve categories: actions, form validation, selection, binary state, navigation, table, notification, modal, progress, status, disclosure and search. Each uses native interactive controls, visible state and appropriate labels. Styles share a compact component demo contract, not the entire application visual layout. Include hover, active, focus, disabled and error states where relevant. Source is available via the CSS and JavaScript files. Component-specific Markdown guidance lives in the style guides and architecture notes.

## 8. Journal and discovery

Original essays should advance an argument and refer to concrete showroom examples. No filler or marketing. Search includes style descriptions, names, essays, apps and components. The timeline orders approximate historical reference periods and explicitly marks speculative inspiration; it is not a chronology of precise invention. Related styles are editorial connections unless direct influence is documented.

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
