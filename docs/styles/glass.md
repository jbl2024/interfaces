# Glassmorphism

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-glass.html` · `showroom/daily-glass.html` · `showroom/archive-glass.html` · `showroom/system-glass.html` (all twelve component categories on one page) · `showroom/component-glass.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.glass`; canonical composition profile `orbital` (`assets/study-profiles.js`).

## Overview

Translucent panels, blurred backgrounds and visually separated layers.

A contemporary software interpretation. Layers remain visible through their framing. Translucent outer panels surround opaque text surfaces with crisp boundaries.

Translucent framing can reveal that work areas occupy different layers. Essential text stays on an opaque surface, so understanding does not depend on blur support. The effect belongs to the surrounding frame rather than the data itself.

## Design tokens

Single source of truth: the custom-property block `.glass` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#176074` | Accent: selection, primary actions, emphasis |
| `--bg` | `#809aa6` | Page background |
| `--edge` | `#5c7f8e` | Borders, rules, separators |
| `--fg` | `#17343d` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Manrope', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Inter', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f2fbff` | Panel / raised surface |

**Palette:** `#809aa6`, `#17343d`, `#176074`, `#f2fbff`

## Typography

- **Body:** `--font` = `'Manrope', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Inter', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** transparent framing with opaque reading wells, no floating bare text. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `orbital` (entry `glass` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.glass` scope.
- Verify any component visually on the Design System page: `showroom/system-glass.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-sheets` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Layers remain visible through their framing. Always provide an opaque fallback and preserve contrast without blur support.

## Visual grammar

Translucent outer panels surround opaque text surfaces with crisp boundaries.

## Interaction

Always provide an opaque fallback and preserve contrast without blur support. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep essential reading areas opaque and well bounded. | Depend on blur or transparency for text contrast. |
| Always provide an opaque fallback and preserve contrast without blur support. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily puts controls beside its reading sheet.

The Design System page (`showroom/system-glass.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Layering becomes ambiguous when too many translucent surfaces overlap.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-glass.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 45 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 60 |
| Geometric abstraction | 60 |
| Chromatic richness | 60 |

## Sources

- [HYPE4 — Glassmorphism generator and account of the term](https://hype4.academy/tools/glassmorphism-generator)
- [Microsoft — Acrylic material, transparency and fallbacks](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic)
- [Wikipedia — Glassmorphism (reference context)](https://en.wikipedia.org/wiki/Glassmorphism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
