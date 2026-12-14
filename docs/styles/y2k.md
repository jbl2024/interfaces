# Y2K Futurism

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-y2k.html` · `showroom/daily-y2k.html` · `showroom/archive-y2k.html` · `showroom/system-y2k.html` (all twelve component categories on one page) · `showroom/component-y2k.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.y2k`; canonical composition profile `capsule` (`assets/study-profiles.js`).

## Overview

Metallic surfaces, fluid geometry and translucent consumer-electronics forms.

A contemporary software interpretation. Software becomes an unusual device. Silver capsules, acidic accents and narrow technical lettering frame a central display.

An unconventional enclosure can give software a physical identity. Here a silver capsule wraps a central display and separate control compartment. The controls retain ordinary labels and geometry even when the outside silhouette is asymmetric.

## Design tokens

Single source of truth: the custom-property block `.y2k` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#246061` | Accent: selection, primary actions, emphasis |
| `--bg` | `#a7b3bd` | Page background |
| `--edge` | `#445d62` | Borders, rules, separators |
| `--fg` | `#10252a` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Michroma', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#dfe9e8` | Panel / raised surface |

**Palette:** `#a7b3bd`, `#10252a`, `#246061`, `#dfe9e8`

## Typography

- **Body:** `--font` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Michroma', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** silver extrusions and a dark cyan reading core. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `capsule` (entry `y2k` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.y2k` scope.
- Verify any component visually on the Design System page: `showroom/system-y2k.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-capsule` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Software becomes an unusual device. Organic housings must still reflow and expose standard labelled controls.

## Visual grammar

Silver capsules, acidic accents and narrow technical lettering frame a central display.

## Interaction

Organic housings must still reflow and expose standard labelled controls. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Reserve unusual geometry for the enclosure around the task. | Clip a field or label to preserve a futuristic outline. |
| Organic housings must still reflow and expose standard labelled controls. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse encloses a primary reading beside a compact control compartment. Archive separates query and records into bounded work areas. The Daily keeps controls around its central reading display.

The Design System page (`showroom/system-y2k.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A distinctive silhouette must yield to reflow on small screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-y2k.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 65 |
| Ornamentation | 75 |
| Information density | 75 |
| Physical materiality | 90 |
| Visual expressiveness | 85 |
| Geometric abstraction | 95 |
| Chromatic richness | 50 |

## Sources

- [Consumer Aesthetics Research Institute — Attribution guidelines, Y2K research](https://cari.institute/attribution-guidelines)
- [Apple — Apple Ships 5 Millionth iMac, 2001](https://www.apple.com/newsroom/2001/04/19Apple-Ships-5-Millionth-iMac/)
- [Wikipedia — Y2K aesthetic (reference context)](https://en.wikipedia.org/wiki/Y2K_aesthetic)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
