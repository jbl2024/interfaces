# Dark Industrial

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-dark-industrial.html` · `showroom/daily-dark-industrial.html` · `showroom/archive-dark-industrial.html` · `showroom/system-dark-industrial.html` (all twelve component categories on one page) · `showroom/component-dark-industrial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.dark-industrial`; canonical composition profile `services` (`assets/study-profiles.js`).

## Overview

Dark technical workspaces, compact controls and clearly separated operational states.

A contemporary software interpretation. Dense operations need clear boundaries. Dark service bays, fine steel rules and a single warning accent support grouped operations.

A professional tool can use dark service bays to separate operational groups. Fine steel-like rules and one warm accent organise a dense reading field here. The equipment vocabulary does not imply a live monitoring connection.

## Design tokens

Single source of truth: the custom-property block `.dark-industrial` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#e9b45c` | Accent: selection, primary actions, emphasis |
| `--bg` | `#202a2d` | Page background |
| `--edge` | `#697e7c` | Borders, rules, separators |
| `--fg` | `#e4e6d3` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--surface` | `#2b373a` | Panel / raised surface |

**Palette:** `#202a2d`, `#e4e6d3`, `#e9b45c`, `#2b373a`

## Typography

- **Body:** `--font` = `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** steel service bays, serial rhythm and warning-only amber. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `services` (entry `dark-industrial` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.dark-industrial` scope.
- Verify any component visually on the Design System page: `showroom/system-dark-industrial.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-services` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Dense operations need clear boundaries. Do not invent live monitoring, alarms or uptime figures.

## Visual grammar

Dark service bays, fine steel rules and a single warning accent support grouped operations.

## Interaction

Do not invent live monitoring, alarms or uptime figures. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give each service bay a clear operational purpose. | Invent uptime figures, alarm activity or live infrastructure data. |
| Do not invent live monitoring, alarms or uptime figures. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse exposes system status before the two measurement branches. Archive gives query and results their own framed bays. The Daily arranges the edition within an operational reading field.

The Design System page (`showroom/system-dark-industrial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A dark setting needs enough separation between adjacent surfaces and controls.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-dark-industrial.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 30 |
| Information density | 90 |
| Physical materiality | 55 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 40 |

## Sources

- [IBM Carbon Design System — Colour and layer tokens](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview)
- [Wikipedia — Control panel (engineering) (reference context)](https://en.wikipedia.org/wiki/Control_panel_(engineering))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
