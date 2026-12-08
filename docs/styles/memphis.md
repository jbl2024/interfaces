# Memphis Design

**Classification:** Historical movement · 1981 · postmodern design (Milan)
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-memphis.html` · `showroom/daily-memphis.html` · `showroom/archive-memphis.html` · `showroom/system-memphis.html` (all twelve component categories on one page) · `showroom/component-memphis.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.memphis`; canonical composition profile `objects` (`assets/study-profiles.js`).

## Overview

Asymmetric geometry, saturated colours and contrasting patterns.

A contemporary software interpretation. Contrasting objects share a room. Patterned margins frame unequal panels with blocks, stripes and assertive accents.

## Design tokens

Single source of truth: the custom-property block `.memphis` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ad2664` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f8e6c6` | Page background |
| `--edge` | `#232428` | Borders, rules, separators |
| `--fg` | `#232428` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Fredoka', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f7f2e6` | Panel / raised surface |

**Palette:** `#f0e9dc`, `#222526`, `#e6a3b6`, `#284c9c`, `#f3c64f`, `#367d6b`, `#c84239`

## Typography

- **Body:** `--font` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Fredoka', Arial, Helvetica, sans-serif`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `objects` (entry `memphis` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- No style-specific grid-template rules; use the base single-column flow.
- Breakpoints: 520px and 850px media queries in the stylesheets; narrow layouts collapse grids to one column.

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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.memphis` scope.
- Verify any component visually on the Design System page: `showroom/system-memphis.html`.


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

Contrasting objects share a room. Put pattern around controls rather than behind their labels.

## Visual grammar

Patterned margins frame unequal panels with blocks, stripes and assertive accents.

## Interaction

Put pattern around controls rather than behind their labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give different task objects deliberately different geometry. | Place a busy pattern beneath a field label or paragraph. |
| Put pattern around controls rather than behind their labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse assembles a weather disc, blue energy volume and red travel notice. Archive uses a patterned query spine, staggered document trays and a blue reading stand. The Daily presents illustrated reading objects. The Design System combines circular controls, a folded notice, upright dialog stand and graduated progress instrument.

The Design System page (`showroom/system-memphis.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Strong object identities can fragment a task that needs continuous reading.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-memphis.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 80 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 90 |
| Geometric abstraction | 90 |
| Chromatic richness | 75 |

## Sources

- [Wikipedia — Memphis Group (reference context)](https://en.wikipedia.org/wiki/Memphis_Group)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.

### Supplied implementation revision — 8 December 2026

`assets/memphis.css` is the final scoped layer. Original grain, squiggle and chip SVG patterns come from the supplied implementation; no external resources are loaded. Its furniture-like offsets and shallow material edges replace the earlier thick black card shadows. The Daily retains its reading objects. Archive and the Design System now use dedicated cabinet and object-assembly compositions, with the supplied paper, pink, yellow, blue and green materials. Pulse uses the shared action engine, including laboratory messages and reset.

Nearest contrast: Corporate Memphis. Compare Pulse weather units, weekly energy and a hidden travel notice: Memphis separates angular, patterned domestic objects; Corporate Memphis uses soft illustrative planes. This is an original web interpretation, not a reconstruction of a historical Memphis product. Historical claims and new reference links from the supplied file were not imported.
