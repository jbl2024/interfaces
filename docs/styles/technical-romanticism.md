# Technical Romanticism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-technical-romanticism.html` · `showroom/daily-technical-romanticism.html` · `showroom/archive-technical-romanticism.html` · `showroom/system-technical-romanticism.html` (all twelve component categories on one page) · `showroom/component-technical-romanticism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.technical-romanticism`; canonical composition profile `manual` (`assets/study-profiles.js`).

## Overview

Original study using engineering annotations and technical drawing as visual references.

An original Interfaces study. Engineering detail can carry expressive beauty. Fine drafting rules and generous annotation space frame numbered instrument and document sections.

Technical Romanticism treats the organisation of a manual as an expressive material. Fine drafting rules and generous annotation space frame real readings and records. Beauty comes from clear relationships rather than imaginary machinery.

## Design tokens

Single source of truth: the custom-property block `.technical-romanticism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#366a72` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ebead9` | Page background |
| `--edge` | `#9aafb0` | Borders, rules, separators |
| `--fg` | `#264249` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Cormorant Garamond', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fcf9e9` | Panel / raised surface |

**Palette:** `#ebead9`, `#264249`, `#366a72`, `#fcf9e9`

## Typography

- **Body:** `--font` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Cormorant Garamond', Georgia, 'Times New Roman', serif`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** drafting marks and a measured annotation margin. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `manual` (entry `technical-romanticism` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.technical-romanticism` scope.
- Verify any component visually on the Design System page: `showroom/system-technical-romanticism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-manual` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Engineering detail can carry expressive beauty. Diagrams explain existing fixtures rather than inventing mechanisms or specifications.

## Visual grammar

Fine drafting rules and generous annotation space frame numbered instrument and document sections.

## Interaction

Diagrams explain existing fixtures rather than inventing mechanisms or specifications. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use drafting detail to clarify an actual relationship. | Invent mechanisms, specifications or diagrams solely for atmosphere. |
| Diagrams explain existing fixtures rather than inventing mechanisms or specifications. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a numbered reference document with a linked contents rail. Archive proceeds from query to index to record. The Daily places a contents-and-controls margin beside the text.

The Design System page (`showroom/system-technical-romanticism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Fine linework needs to remain subordinate to text and functional boundaries.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-technical-romanticism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 85 |
| Physical materiality | 20 |
| Visual expressiveness | 25 |
| Geometric abstraction | 55 |
| Chromatic richness | 10 |

## Sources

- [MIT Libraries — Engraving the Plates, Diderot’s Encyclopédie](https://libraries.mit.edu/exhibits/diderots-encyclopedia-exhibit-preview/engraving-the-plates/)
- [Wikipedia — Technical writing (reference context)](https://en.wikipedia.org/wiki/Technical_writing)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
