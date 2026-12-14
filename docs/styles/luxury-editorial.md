# Luxury Editorial

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-luxury-editorial.html` · `showroom/daily-luxury-editorial.html` · `showroom/archive-luxury-editorial.html` · `showroom/system-luxury-editorial.html` (all twelve component categories on one page) · `showroom/component-luxury-editorial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.luxury-editorial`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

## Overview

High-contrast serif type, restrained palettes and generous editorial spacing.

A contemporary software interpretation. Pacing gives content its weight. Large serif headlines and unusually generous margins establish a slow reading sequence.

Editorial pacing can make a small amount of content feel consequential. Large serif headlines and generous intervals create a slow sequence of entrances. Utility information remains available in a quieter, readable register.

## Design tokens

Single source of truth: the custom-property block `.luxury-editorial` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#79624a` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f4eee0` | Page background |
| `--edge` | `#b9ad9a` | Borders, rules, separators |
| `--fg` | `#292523` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'DM Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Bodoni Moda', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f4eee0` | Panel / raised surface |

**Palette:** `#f4eee0`, `#292523`, `#79624a`, `#f4eee0`

## Typography

- **Body:** `--font` = `'DM Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Bodoni Moda', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** scale, margin and a restrained art-directed reading sequence. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `ceremony` (entry `luxury-editorial` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.luxury-editorial .wrap{padding-top:48px;max-width:1080px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.luxury-editorial` scope.
- Verify any component visually on the Design System page: `showroom/system-luxury-editorial.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-ceremony` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Pacing gives content its weight. Keep utility controls legible instead of reducing them to hairline text.

## Visual grammar

Large serif headlines and unusually generous margins establish a slow reading sequence.

## Interaction

Keep utility controls legible instead of reducing them to hairline text. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Let whitespace establish pacing between substantial elements. | Shrink utility text to preserve a luxurious-looking page. |
| Keep utility controls legible instead of reducing them to hairline text. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse puts weather on the main axis before secondary readings. Archive starts with the selected reading slip. The Daily uses a generous central reading surface.

The Design System page (`showroom/system-luxury-editorial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The composition becomes empty marketing if typographic drama exceeds the value of the content.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-luxury-editorial.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 65 |
| Information density | 35 |
| Physical materiality | 45 |
| Visual expressiveness | 65 |
| Geometric abstraction | 90 |
| Chromatic richness | 25 |

## Sources

- [Metropolitan Museum of Art — Alexey Brodovitch](https://www.metmuseum.org/es/research-centers/leonard-a-lauder-research-center/research-resources/modern-art-index-project/brodovitch)
- [Wikipedia — Book design (reference context)](https://en.wikipedia.org/wiki/Book_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
