# Classic Macintosh

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-macintosh.html` · `showroom/daily-macintosh.html` · `showroom/archive-macintosh.html` · `showroom/system-macintosh.html` (all twelve component categories on one page) · `showroom/component-macintosh.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.macintosh`; canonical composition profile `desktop` (`assets/study-profiles.js`).

## Overview

Monochrome desktop graphics, menu bars, pixel icons and framed windows.

A contemporary software interpretation. A small desktop of readable objects. Black outlines, stippled headers and sharp white workspaces recall monochrome desktops.

A monochrome desktop can distinguish work areas through outlines, pattern and selection. Here named windows contain real application tasks; there are no decorative title-bar buttons. Offline system fonts substitute for historical bitmap typography.

## Design tokens

Single source of truth: the custom-property block `.macintosh` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#222222` | Accent: selection, primary actions, emphasis |
| `--bg` | `#cccccc` | Page background |
| `--edge` | `#111111` | Borders, rules, separators |
| `--fg` | `#111111` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Pixelify Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#cccccc`, `#111111`, `#222222`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Pixelify Sans', Arial, Helvetica, sans-serif`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `desktop` (entry `macintosh` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.macintosh` scope.
- Verify any component visually on the Design System page: `showroom/system-macintosh.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-desktop` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A small desktop of readable objects. Use system monospace as an offline interpretation, not a claimed bitmap font.

## Visual grammar

Black outlines, stippled headers and sharp white workspaces recall monochrome desktops.

## Interaction

Use system monospace as an offline interpretation, not a claimed bitmap font. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use window headings and borders to establish task ownership. | Add a close box or menu item without a working action. |
| Use system monospace as an offline interpretation, not a claimed bitmap font. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse distributes information across three named work windows. Archive separates document objects from inspection. The Daily places selection in a command area beside a reading window.

The Design System page (`showroom/system-macintosh.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Modern text metrics differ from historical screens, so this is not a pixel-accurate reconstruction.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-macintosh.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 30 |
| Information density | 80 |
| Physical materiality | 50 |
| Visual expressiveness | 45 |
| Geometric abstraction | 80 |
| Chromatic richness | 5 |

## Sources

- [Wikipedia — Classic Mac OS (reference context)](https://en.wikipedia.org/wiki/Classic_Mac_OS)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
