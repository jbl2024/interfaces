# Quiet Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-quiet-computing.html` · `showroom/daily-quiet-computing.html` · `showroom/archive-quiet-computing.html` · `showroom/system-quiet-computing.html` (all twelve component categories on one page) · `showroom/component-quiet-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.quiet-computing`; canonical composition profile `quiet` (`assets/study-profiles.js`).

## Overview

Original study using restrained visual emphasis and low-distraction information display.

An original Interfaces study. Demand as little attention as the task allows. A restrained text column exposes the current reading before secondary operations.

Quiet Computing asks for attention only when a task needs it. The primary reading appears first, with secondary observations available through disclosure. This is a calm presentation experiment rather than a claim that relevant warnings can be hidden.

## Design tokens

Single source of truth: the custom-property block `.quiet-computing` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#51614c` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f4f3e9` | Page background |
| `--edge` | `#bdc5b6` | Borders, rules, separators |
| `--fg` | `#394139` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Atkinson Hyperlegible', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Manrope', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f4f3e9` | Panel / raised surface |

**Palette:** `#f4f3e9`, `#394139`, `#51614c`, `#f4f3e9`

## Typography

- **Body:** `--font` = `'Atkinson Hyperlegible', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Manrope', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** the current reading is primary, secondary detail stays available. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `quiet` (entry `quiet-computing` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.quiet-computing .wrap{max-width:950px;padding-top:55px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.quiet-computing` scope.
- Verify any component visually on the Design System page: `showroom/system-quiet-computing.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-quiet` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Demand as little attention as the task allows. Keep warnings visible; calm presentation cannot silently suppress relevant state.

## Visual grammar

A restrained text column exposes the current reading before secondary operations.

## Interaction

Keep warnings visible; calm presentation cannot silently suppress relevant state. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Reduce competition around the current task. | Suppress an important status merely to preserve a quiet surface. |
| Keep warnings visible; calm presentation cannot silently suppress relevant state. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse shows its main reading before a native disclosure containing secondary readings. Archive places record inspection before the collection. The Daily uses a single measured reading column.

The Design System page (`showroom/system-quiet-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Calmness can turn into uncertainty if the user cannot tell what changed.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-quiet-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 5 |
| Information density | 25 |
| Physical materiality | 10 |
| Visual expressiveness | 15 |
| Geometric abstraction | 35 |
| Chromatic richness | 5 |

## Sources

- [Mark Weiser and John Seely Brown — Designing Calm Technology, 1995 (PDF hosted by MIT)](https://people.csail.mit.edu/rudolph/Teaching/weiser.pdf)
- [Wikipedia — Calm technology (reference context)](https://en.wikipedia.org/wiki/Calm_technology)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
