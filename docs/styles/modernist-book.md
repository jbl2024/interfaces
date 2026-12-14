# Modernist Book Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-modernist-book.html` · `showroom/daily-modernist-book.html` · `showroom/archive-modernist-book.html` · `showroom/system-modernist-book.html` (all twelve component categories on one page) · `showroom/component-modernist-book.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.modernist-book`; canonical composition profile `book` (`assets/study-profiles.js`).

## Overview

Measured text columns, consistent typographic hierarchy and page-like composition.

A contemporary software interpretation. A sequence of well-measured pages. A quiet running head, chapter-like divisions and consistent text measure organise reading.

Book design establishes a repeatable relationship between running information, chapter openings and continuous text. This interpretation uses that sequence without fixed page sizes. Navigation remains linked and long passages remain freely scrollable.

## Design tokens

Single source of truth: the custom-property block `.modernist-book` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#7b3424` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f4f1e6` | Page background |
| `--edge` | `#beb9a8` | Borders, rules, separators |
| `--fg` | `#272722` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Literata', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f4f1e6` | Panel / raised surface |

**Palette:** `#f4f1e6`, `#272722`, `#7b3424`, `#f4f1e6`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Literata', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** running head, chapter rhythm, one text measure. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `book` (entry `modernist-book` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.modernist-book .wrap{max-width:1000px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.modernist-book` scope.
- Verify any component visually on the Design System page: `showroom/system-modernist-book.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-book` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A sequence of well-measured pages. Reflow the page; do not simulate pagination that hides content.

## Visual grammar

A quiet running head, chapter-like divisions and consistent text measure organise reading.

## Interaction

Reflow the page; do not simulate pagination that hides content. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep a consistent reading measure and chapter hierarchy. | Force continuous text into fake pages or page-turn effects. |
| Reflow the page; do not simulate pagination that hides content. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a sequence of chapter-like sections. Archive becomes a linked reference page. The Daily uses a book-like reading measure without simulated pagination.

The Design System page (`showroom/system-modernist-book.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A measured page must still adapt to larger text and narrow screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-modernist-book.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 15 |
| Information density | 55 |
| Physical materiality | 40 |
| Visual expressiveness | 30 |
| Geometric abstraction | 40 |
| Chromatic richness | 5 |

## Sources

- [MoMA — The New Typography](https://www.moma.org/calendar/exhibitions/1013)
- [Wikipedia — Book design (reference context)](https://en.wikipedia.org/wiki/Book_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
