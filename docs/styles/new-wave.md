# New Wave Typography

**Classification:** Historical reference · 1968 · Basel postgraduate design programme
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-new-wave.html` · `showroom/daily-new-wave.html` · `showroom/archive-new-wave.html` · `showroom/system-new-wave.html` (all twelve component categories on one page) · `showroom/component-new-wave.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.new-wave`; canonical composition profile `montage` (`assets/study-profiles.js`).

## Overview

Layered type, disrupted grids and unconventional spacing.

A contemporary software interpretation. Break the grid with intent. Expanded tracking and an offset headline interrupt a disciplined text measure.

Disruption is meaningful when a recognisable order remains underneath it. An offset heading and expanded spacing interrupt the page, while paragraphs and controls keep their normal direction. This offers a direct comparison with Swiss alignment.

## Design tokens

Single source of truth: the custom-property block `.new-wave` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ac1f3a` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e8e4d7` | Page background |
| `--edge` | `#182326` | Borders, rules, separators |
| `--fg` | `#182326` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f6f1e5` | Panel / raised surface |

**Palette:** `#e8e4d7`, `#182326`, `#ac1f3a`, `#f6f1e5`

## Typography

- **Body:** `--font` = `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** shifted rules, oblique annotations and a stable reading spine. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `montage` (entry `new-wave` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.new-wave .study-heading h1{letter-spacing:.08em;font-weight:400;max-width:11ch}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.new-wave` scope.
- Verify any component visually on the Design System page: `showroom/system-new-wave.html`.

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

Break the grid with intent. Keep experimental display type away from long reading passages.

## Visual grammar

Expanded tracking and an offset headline interrupt a disciplined text measure.

## Interaction

Keep experimental display type away from long reading passages. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Disrupt one level of hierarchy while stabilising the others. | Layer text over controls or confuse visual order with tab order. |
| Keep experimental display type away from long reading passages. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse sets energy against a separate weather-and-status column. Archive gives the selected record an offset position. The Daily uses varied headline placement while retaining a normal reading order.

The Design System page (`showroom/system-new-wave.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

An expressive heading can overwhelm a short application unless its supporting text stays quiet.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-new-wave.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 30 |
| Ornamentation | 65 |
| Information density | 80 |
| Physical materiality | 20 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 55 |

## Sources

- [Letterform Archive — Wolfgang Weingart and the Basel typeshop](https://letterformarchive.org/news/from-the-collection-legacies-of-swiss-style-part-2-wolfgang-weingart/)
- [AIGA Eye on Design — the Weingart Archive in Zurich](https://eyeondesign.aiga.org/museum-of-design-zurich-unveils-the-weingart-archive/)
- [Wikipedia — New Wave (design) (reference context)](https://en.wikipedia.org/wiki/New_Wave_(design))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
