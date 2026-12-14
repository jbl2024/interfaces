# Typographic Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-typographic-computing.html` · `showroom/daily-typographic-computing.html` · `showroom/archive-typographic-computing.html` · `showroom/system-typographic-computing.html` (all twelve component categories on one page) · `showroom/component-typographic-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.typographic-computing`; canonical composition profile `typewall` (`assets/study-profiles.js`).

## Overview

Original study using text, scale and typographic alignment as primary interface elements.

A title can name a document and open it. This original Interfaces study asks how scale, alignment and wording can make both roles clear.

Typographic Computing makes scale, alignment and actionable text the primary interface material. Large readings coexist with smaller commands rather than pictorial widgets. A title can be an action while remaining recognisable as a button or link.

## Design tokens

Single source of truth: the custom-property block `.typographic-computing` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#8b2f24` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f2eee2` | Page background |
| `--edge` | `#8f9c95` | Borders, rules, separators |
| `--fg` | `#1e2827` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Newsreader', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f2eee2` | Panel / raised surface |

**Palette:** `#f2eee2`, `#1e2827`, `#8b2f24`, `#f2eee2`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Newsreader', Georgia, 'Times New Roman', serif`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** aligned textual commands and a dominant actionable title. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `typewall` (entry `typographic-computing` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.typographic-computing .study-heading h1{font:400 clamp(3rem,7vw,5rem) var(--font-display,var(--font));max-width:11ch}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.typographic-computing` scope.
- Verify any component visually on the Design System page: `showroom/system-typographic-computing.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-typewall` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Let the words a reader recognises in the index become the control that opens the document. Preserve the full title when it wraps.

## Visual grammar

Large actionable titles and aligned textual readouts establish hierarchy without pictorial widgets.

## Interaction

Links and buttons retain visible focus and recognisable action labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give each text scale a functional role. | Make interactive titles indistinguishable from passive headings. |
| Links and buttons retain visible focus and recognisable action labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse contrasts a dominant typographic reading with secondary text fields. Archive puts inspection and query in opposing columns. The Daily builds hierarchy from headline scale.

The Design System page (`showroom/system-typographic-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Expressive text must wrap naturally and preserve readable paragraphs.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-typographic-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 50 |
| Ornamentation | 55 |
| Information density | 95 |
| Physical materiality | 5 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 35 |

## Sources

- [Home Office Design Manual — Operable, guidance on link text](https://design.homeoffice.gov.uk/accessibility/standard/operable)
- [GOV.UK Design System — Headings and type hierarchy](https://design-system.service.gov.uk/styles/headings/)
- [Wikipedia — Typography (reference context)](https://en.wikipedia.org/wiki/Typography)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
