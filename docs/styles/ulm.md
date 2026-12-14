# Ulm School / Systematic Design

**Classification:** Historical reference · 1953–1968 school reference
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-ulm.html` · `showroom/daily-ulm.html` · `showroom/archive-ulm.html` · `showroom/system-ulm.html` (all twelve component categories on one page) · `showroom/component-ulm.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.ulm`; canonical composition profile `wayfinding` (`assets/study-profiles.js`).

## Overview

Modular systems, pictograms, functional colour coding and rational layouts.

An airline timetable and the tail of an aircraft have little in common as surfaces for printing. How can a passenger recognise that they belong together? That question brings us close to the work of the Hochschule für Gestaltung in Ulm.

## Design tokens

Single source of truth: the custom-property block `.ulm` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#146a91` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f5f5ef` | Page background |
| `--edge` | `#c8ccc4` | Borders, rules, separators |
| `--fg` | `#20282b` | Primary text and foreground |
| `--focus` | `#d66a28` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--sign2` | `#d66a28` | Style-specific token |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#f5f5ef`, `#20282b`, `#146a91`, `#d66a28`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** visible information routes, no decorative controls. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `wayfinding` (entry `ulm` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Composition and reference-module geometry are refined in the style’s named block in `assets/refinements.css`; keep its task hierarchy when extending it.
- Finishing breakpoints: 1050px, 800px and 650px in `assets/refinements.css`; reference modules reflow to two columns and then one. Original application breakpoints remain in the base stylesheets. Narrow layouts preserve native controls and complete text.

## Components

All specimens implement the same twelve component categories (shared markup in `componentHTML`, `assets/apps.js`):

- **Actions** (`button`)
- **Form validation** (`input`)
- **Selection** (`select`)
- **Binary state** (`toggle`)
- **Navigation** (`navigation`)
- **Data table** (`table`)
- **Notification** (`alert`)
- **Modal dialog** (`dialog`)
- **Progress** (`progress`)
- **Status indicators** (`badge`)
- **Disclosure** (`accordion`)
- **Search** (`search`)

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.ulm` scope.
- Verify any component visually on the Design System page: `showroom/system-ulm.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-wayfinding` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Consider how far away the reader stands. A mark that has to register across an airfield can occupy most of a tail fin. On a timetable, destinations and departure times need the space. The designer has to decide which relationships will survive that change of scale. This is the aspect of systematic design we chose to explore in software.

## Visual grammar

Our Pulse uses a blue vertical line to connect dark heading strips. A disc, a lightning bolt and a stack of stripes distinguish three destinations. Each sign changes colour as it moves from a pale link to a dark strip. Its outline still identifies the destination. These simple shapes were drawn for the application.

Barlow headings and IBM Plex Sans labels give the route a different rhythm from the readings. The large, lightly weighted temperature is easy to pick out between the heavier bands.

## Interaction

Follow the orange bolt in the contents. At the electricity section, the same bolt appears in white beside the heading. The repetition confirms arrival. Within the section a filled button indicates the chosen period, a separate decision from where you are on the page.

## Do and do not

| Do | Do not |
|---|---|
| Repeat the outline of each destination sign at its heading. | Ask colour alone to distinguish a route or state. |
| Keep destination numbers stable when moving a stop. | Renumber a heading without changing its index link. |
| Reserve the large light numerals for readings. | Give sign labels the same scale as temperatures. |

## Application translations

Pulse puts systems first in the main column even though its index starts with weather. The numbers identify destinations, so a visitor can jump directly to a reading. In Archive the route follows the work more closely. Query, collection and record take the reader from a filter to a particular document.

The Daily keeps filters and a story count beside a blue line. Open a story and the article occupies the same side of the line as the numbered list it replaces. The Design System pairs a numbered index with twelve demonstrations, each beginning at a heavy horizontal rule.

## Limitations

A repeat visitor can find electricity by its bolt before reading a word. Stripes are a less obvious sign for systems. Without the adjacent label they could just as easily suggest a menu. The difference is a useful test of how much work a pictogram can actually do.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-ulm.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 25 |
| Information density | 75 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 50 |

## Sources

- [HfG-Archiv Ulm, Museum Ulm — History of the school and the Ulm Model](https://hfg-archiv.museumulm.de/en/the-hfg-archive/history/)
- [HfG-Archiv Ulm — Erscheinungsbild der Lufthansa, 1962, publication index §4.1.4, p. 80 (PDF, German)](https://hfg-archiv.museumulm.de/wp-content/uploads/2022/07/li_03_ulm-und-output-neu-2022.pdf#page=80)
