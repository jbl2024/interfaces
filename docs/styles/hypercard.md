# HyperCard

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-hypercard.html` · `showroom/daily-hypercard.html` · `showroom/archive-hypercard.html` · `showroom/system-hypercard.html` (all twelve component categories on one page) · `showroom/component-hypercard.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.hypercard`; canonical composition profile `cards` (`assets/study-profiles.js`).

## Overview

Linked cards, stack-based navigation and document-like interaction.

A stack can be read in sequence or entered through an index. This HyperCard study lets the reader switch between those two ways of finding a document.

Each application is a stack: one card visible at a time, a card index (01, 02, 03…) with a pressed state, a "Card n of m" status line, and previous/next card buttons that wrap around. Filters and search re-order the stack; reset returns to the first card. The card metaphor changes browsing structure without introducing invisible hotspots.

## Design tokens

Single source of truth: the custom-property block `.hypercard` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#181818` | Accent: selection, primary actions, emphasis |
| `--bg` | `#fafafa` | Page background |
| `--edge` | `#777777` | Borders, rules, separators |
| `--fg` | `#181818` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'Space Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#fafafa`, `#181818`, `#777777`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'Space Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** a stack has an index, a card and a real navigation row. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `cards` (entry `hypercard` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `/* HyperCard: monochrome stack window, one card at a time with index, count and prev/next. */
.hypercard .wrap{border:2px solid #181818;background:#fff;box-shadow:6px 6px #181818;margin:12px auto;max-width:calc(100% - 24px)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.hypercard` scope.
- Verify any component visually on the Design System page: `showroom/system-hypercard.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-cards` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Browse a stack of related cards. Use linked headings and explicit return actions instead of hidden hotspots.

## Visual grammar

A white stack window with a 2px black frame and hard offset shadow sits on a near-white desktop. Inside, the card count and index use the monospaced data face; the visible card is separated from the index by a dotted rule; commands are rounded rectangles with a 2px shadow that collapses when pressed.

## Interaction

Use linked headings and explicit return actions instead of hidden hotspots. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep the card index and return actions discoverable. | Hide navigation in unlabelled regions of a card. |
| Use linked headings and explicit return actions instead of hidden hotspots. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a three-card stack (Weather, Systems, Energy). Archive is a stack of record cards driven by search, category and sort. The Daily is an edition stack of four full story cards with save actions.

The Design System page (`showroom/system-hypercard.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Card boundaries should not split a continuous text merely to imitate a physical stack.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-hypercard.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 30 |
| Information density | 55 |
| Physical materiality | 50 |
| Visual expressiveness | 45 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Sources

- [Computer History Museum — 1987 timeline, Apple HyperCard](https://www.computerhistory.org/timeline/1987/)
- [Wikipedia — HyperCard (reference context)](https://en.wikipedia.org/wiki/HyperCard)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
