# Atari ST / GEM

**Classification:** Interface paradigm · 1980s Atari TOS and GEM reference
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-atari-st.html` · `showroom/daily-atari-st.html` · `showroom/archive-atari-st.html` · `showroom/system-atari-st.html` (all twelve component categories on one page) · `showroom/component-atari-st.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.atari-st`; canonical composition profile `gem` (`assets/study-profiles.js`).

## Overview

Monochrome desktop conventions, outlined windows and directory-oriented navigation.

An Atari ST interpretation built around a green stippled desktop, sharply outlined white windows and direct directory browsing. Common commands remain outside the document field.

Atari TOS combined Digital Research’s GEM interface with the ST operating environment. Here its outlined desktop vocabulary becomes a stable directory and an adjacent information window. The specimen does not reproduce TOS, support disk operations or implement a window manager.

## Design tokens

Single source of truth: the custom-property block `.atari-st` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#111` | Accent: selection, primary actions, emphasis |
| `--bg` | `#21845d` | Page background |
| `--edge` | `#111` | Borders, rules, separators |
| `--fg` | `#111` | Primary text and foreground |
| `--focus` | `#000077` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Pixelify Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--surface` | `#fff` | Panel / raised surface |

**Palette:** `#21845d`, `#111111`, `#111111`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Pixelify Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** green desk, white directory windows, fine black rules. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `gem` (entry `atari-st` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.atari-st .study-heading{background:#fff;border:2px solid #111;padding:18px 22px;max-width:none}`; `.atari-st .article-list{display:block;max-width:75ch;margin:auto}`
- Style-specific grids: `.atari-st .gem-desktop{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:26px;align-items:start}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.atari-st` scope.
- Verify any component visually on the Design System page: `showroom/system-atari-st.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-gem` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

An outlined desktop of directories and information windows. The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. Windows are named regions, without fake close boxes, resize handles or disk icons.

## Visual grammar

Use a green desktop, fine stipple, white window interiors, black single-pixel-style rules and restrained monochrome headings. Keep outlined command buttons distinct from the surrounding directory text.

## Interaction

The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. Windows are named regions, without fake close boxes, resize handles or disk icons.

## Do and do not

| Do | Do not |
|---|---|
| Separate the directory from the information window. | Use generic metallic bevels in place of GEM’s outlined structure. |
| Use strong outlines and a clean white reading surface. | Imply a working disk, trash can or desktop window manager. |
| Give every command a real destination. | Require a mouse double-click or preserve a fixed screen resolution. |

## Application translations

Pulse groups weather and energy in a reading window beside system information. Archive presents a compact directory list and a persistent information window. The Daily uses a broad, plain reading window beneath its query controls.

The Design System page (`showroom/system-atari-st.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The green desktop references a colour presentation; GEM also supported other screen modes. This interpretation does not impose fixed historical resolutions or double-click-only actions.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-atari-st.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 15 |
| Information density | 80 |
| Physical materiality | 15 |
| Visual expressiveness | 40 |
| Geometric abstraction | 90 |
| Chromatic richness | 20 |

## Sources

- [Wikipedia — Atari TOS](https://en.wikipedia.org/wiki/Atari_TOS)
- [Wikipedia — GEM (desktop environment)](https://en.wikipedia.org/wiki/GEM_(desktop_environment))
- [Centre for Computing History — GEM on the Atari ST](https://www.computinghistory.org.uk/det/12441/GEM%20on%20the%20Atari%20ST/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
