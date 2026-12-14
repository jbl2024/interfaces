# Deconstructivism

**Classification:** Historical reference · 1988 · MoMA architecture exhibition
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-deconstructivism.html` · `showroom/daily-deconstructivism.html` · `showroom/archive-deconstructivism.html` · `showroom/system-deconstructivism.html` (all twelve component categories on one page) · `showroom/component-deconstructivism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.deconstructivism`; canonical composition profile `register` (`assets/study-profiles.js`).

## Overview

Fragmented composition, competing alignments and intentionally disrupted geometry.

A contemporary software interpretation. Expose the tension between competing orders. Split headline strips and dislocated framing interrupt a stable semantic text flow.

This graphic study examines tension between competing orders. Dislocated headline strips interrupt a stable semantic text flow. The reference is experimental graphic composition, not a reproduction of architectural deconstructivism or a historical magazine layout.

## Design tokens

Single source of truth: the custom-property block `.deconstructivism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#a82420` | Accent: selection, primary actions, emphasis |
| `--bg` | `#dedbd2` | Page background |
| `--edge` | `#21292b` | Borders, rules, separators |
| `--fg` | `#21292b` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f7f2df` | Panel / raised surface |

**Palette:** `#dedbd2`, `#21292b`, `#a82420`, `#f7f2df`

## Typography

- **Body:** `--font` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** split framing around an intact semantic reading order. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `register` (entry `deconstructivism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.deconstructivism .study-heading h1{font-family:var(--font-display,var(--font));font-weight:400;letter-spacing:-.07em;max-width:8ch}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.deconstructivism` scope.
- Verify any component visually on the Design System page: `showroom/system-deconstructivism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-montage` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Expose the tension between competing orders. This graphic interpretation is not architectural deconstructivism or a replica of Ray Gun.

## Visual grammar

Split headline strips and dislocated framing interrupt a stable semantic text flow.

## Interaction

This graphic interpretation is not architectural deconstructivism or a replica of Ray Gun. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Expose a deliberate conflict between two readable orders. | Break reading order simply to make the page look experimental. |
| This graphic interpretation is not architectural deconstructivism or a replica of Ray Gun. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse sets energy against a separate weather-and-status column. Archive gives the selected record an offset position. The Daily uses varied headline placement while retaining a normal reading order.

The Design System page (`showroom/system-deconstructivism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Displacement needs enough underlying structure for the reader to recover the intended sequence.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-deconstructivism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 50 |
| Information density | 70 |
| Physical materiality | 25 |
| Visual expressiveness | 90 |
| Geometric abstraction | 55 |
| Chromatic richness | 50 |

## Sources

- [MoMA — 1988 exhibition announcement (PDF)](https://www.moma.org/momaorg/shared/pdfs/docs/press_archives/6526/releases/MOMA_1988_0029_29.pdf)
- [Philip Johnson and Mark Wigley — exhibition catalogue (PDF)](https://www.moma.org/documents/moma_catalogue_1813_300062863.pdf)
- [Wikipedia — New Wave (design) (reference context)](https://en.wikipedia.org/wiki/New_Wave_(design))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
