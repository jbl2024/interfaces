# Atari ST / GEM

**Classification:** Interface paradigm · 1985 · Atari ST and GEM
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-atari-st.html` · `showroom/daily-atari-st.html` · `showroom/archive-atari-st.html` · `showroom/system-atari-st.html` (all twelve component categories on one page) · `showroom/component-atari-st.html?component=<category>`
**Styles:** Shared specimen sheets and `assets/atari-st.css`, scoped to `body.atari-st`; canonical composition profile `gem` (`assets/study-profiles.js`).

## Overview

An Atari ST interpretation built around a green stippled desktop, sharply outlined white windows and direct directory browsing. Common commands remain outside the document field.

Atari TOS combined Digital Research’s GEM interface with the ST operating environment. Here its outlined desktop vocabulary becomes a stable directory and an adjacent information window. The specimen does not reproduce TOS, support disk operations or implement a window manager.

## Design tokens

The dedicated sheet in `src/styles/atari-st/style.css` is published as `assets/atari-st.css` after the shared styles. It scopes the GEM desktop to this style and keeps publication navigation outside the window.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#111111` | Type, outlines and selected keys |
| `--paper` | `#ffffff` | Window and menu surfaces |
| `--green` | `#00a05b` | Stippled desktop |
| `--red` | `#bd1818` | Alert and focus indicators |

## Typography

PulseRaster is the bitmap-inspired WOFF2 embedded in the supplied `pulse-atari-st-gem.html`. The same embedded data serves all five pages with Courier New and monospace fallbacks. It is an interpretation, not a ROM font.

## Layout and composition

The dedicated `gem` renderer keeps the screen menu above a stippled desktop. File closes, reopens or resets the document. View jumps to sections, including all twelve examples in the Design System. Options changes window width. The program icon reopens a closed window even at narrow widths. Escape dismisses an open menu.

At 850px and below the program icon yields its column to the document. At 620px the Pulse panels stack. The chart and total use the shared twelve readings for both periods. Weekly readings are illustrative.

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

- Per-component styling lives in `src/styles/atari-st/style.css` under the `.atari-st` scope.
- Verify any component visually on the Design System page: `showroom/system-atari-st.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-gem` describes a layout vocabulary, not a required DOM template. The style directory contains the dedicated renderer and stylesheet.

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

An outlined desktop of directories and information windows. The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. The square title-bar control closes the window. Its program icon reopens it, and the diamond switches between normal and expanded widths.

## Visual grammar

Use a green desktop, fine stipple, white window interiors, black single-pixel-style rules and restrained monochrome headings. Keep outlined command buttons distinct from the surrounding directory text.

## Interaction

The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. The square title-bar control closes the window. Its program icon reopens it, and the diamond switches between normal and expanded widths.

## Do and do not

| Do | Do not |
|---|---|
| Separate the directory from the information window. | Use generic metallic bevels in place of GEM’s outlined structure. |
| Use strong outlines and a clean white reading surface. | Imply a working disk, trash can or desktop window manager. |
| Give every command a real destination. | Require a mouse double-click or preserve a fixed screen resolution. |

## Application translations

Pulse places weather and service status above a full-width consumption chart. Archive pairs a directory with a record inspector. The Daily keeps edition filters beside the headlines or open story. The Design System lists its numbered examples in the View menu.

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

- [Jack Powell — *Meet GEM Desktop*, Antic, August 1985, Classic Computer Magazine Archive](https://www.atarimagazines.com/v4n4/gem.php)
- [*COMPUTE!* — The Editor’s Notes, issue 70, comparing ST and Amiga display modes](https://www.atarimagazines.com/compute/issue70/049_1_Editors_Notes.php)
- [Wikipedia — Atari TOS](https://en.wikipedia.org/wiki/Atari_TOS)
- [Wikipedia — GEM (desktop environment)](https://en.wikipedia.org/wiki/GEM_(desktop_environment))
- [Centre for Computing History — GEM on the Atari ST](https://www.computinghistory.org.uk/det/12441/GEM%20on%20the%20Atari%20ST/)

The program icon, title controls, rain symbol and stipple patterns adapt the supplied HTML example. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
