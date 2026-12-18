# Classic Macintosh

**Classification:** Interface paradigm · 1984 · original Macintosh
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-macintosh.html` · `showroom/daily-macintosh.html` · `showroom/archive-macintosh.html` · `showroom/system-macintosh.html` (all twelve component categories on one page) · `showroom/component-macintosh.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.macintosh`; canonical composition profile `desktop` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py macintosh`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Monochrome desktop graphics, menu bars, pixel icons and framed windows.

The first Macintosh system typeface had a working name that suited its weight. Susan Kare called it Elefont. By the time it reached users it was called Chicago.

## Design tokens

Resolved custom properties on `body.macintosh`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `macintosh.css`.

| Token | Value | Role |
|---|---|---|
| `--body` | `Geneva,Arial,Helvetica,sans-serif` | Style-specific token |
| `--ink` | `#000` | Style-specific token |
| `--paper` | `#fff` | Style-specific token |
| `--shadow` | `2px 2px 0 #000` | Style-specific token |
| `--stipple` | `repeating-conic-gradient(#000 0 25%,#fff 0 50%)` | Style-specific token |
| `--ui` | `Chicago,"Geneva",Arial,Helvetica,sans-serif` | Style-specific token |

**Palette:** `#000000`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/20.25px` Geneva stack, text `#000000` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Chicago | 13px | 700 | normal | normal | #000000 |
| `h2` | Chicago | 16px | 700 | 22px | -0.3px | #000000 |
| `p` | Chicago | 28px | 700 | 30.8px | -1px | #000000 |
| `.metric` | Chicago | 30px | 700 | 33px | -1px | #000000 |
| `button` | Geneva | 14px | 400 | 16.1px | normal | #000000 |
| `input` | Geneva | 14px | 400 | 18.9px | normal | #000000 |
| `summary` | Chicago | 16px | 700 | 21.6px | normal | #000000 |
| `label` | Geneva | 14px | 400 | 18.9px | normal | #000000 |
| `.peak` | Geneva | 15px | 400 | 20.25px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 13px | 13px | 12px |
| `summary` | 16px | 16px | 14px |

### The Daily

Body: `15px/20.25px` Geneva stack, text `#000000` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Chicago | 13px | 700 | normal | normal | #000000 |
| `h2` | Chicago | 16px | 700 | 22px | -0.3px | #000000 |
| `p` | Geneva | 13px | 400 | normal | normal | #000000 |
| `.kicker` | Geneva | 13px | 400 | normal | normal | #000000 |
| `button` | Geneva | 14px | 400 | 16.1px | normal | #000000 |
| `input` | Geneva | 14px | 400 | 18.9px | normal | #000000 |
| `select` | Geneva | 14px | 400 | normal | normal | #000000 |
| `summary` | Chicago | 16px | 700 | 21.6px | normal | #000000 |
| `label` | Geneva | 14px | 700 | 18.9px | normal | #000000 |
| `.edition` | Geneva | 15px | 400 | 20.25px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 13px | 13px | 12px |
| `summary` | 16px | 16px | 14px |

### Archive

Body: `15px/20.25px` Geneva stack, text `#000000` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Chicago | 13px | 700 | normal | normal | #000000 |
| `h2` | Chicago | 16px | 700 | 22px | -0.3px | #000000 |
| `p` | Geneva | 13px | 400 | normal | normal | #000000 |
| `.kicker` | Geneva | 13px | 400 | normal | normal | #000000 |
| `button` | Geneva | 14px | 400 | 16.1px | normal | #000000 |
| `input` | Geneva | 14px | 400 | 18.9px | normal | #000000 |
| `select` | Geneva | 14px | 400 | normal | normal | #000000 |
| `summary` | Chicago | 16px | 700 | 21.6px | normal | #000000 |
| `label` | Geneva | 14px | 700 | 18.9px | normal | #000000 |
| `.notice` | Geneva | 12px | 400 | 16.2px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 13px | 13px | 12px |
| `summary` | 16px | 16px | 14px |

### Design System

Body: `15px/20.25px` Geneva stack, text `#000000` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Chicago | 13px | 700 | normal | normal | #000000 |
| `h2` | Chicago | 16px | 700 | 22px | -0.3px | #000000 |
| `p` | Geneva | 12px | 400 | 16.2px | normal | #000000 |
| `button` | Geneva | 14px | 400 | 16.1px | normal | #000000 |
| `input` | Geneva | 14px | 400 | 18.9px | normal | #000000 |
| `select` | Geneva | 14px | 400 | normal | normal | #000000 |
| `table` | Geneva | 15px | 400 | 20.25px | normal | #000000 |
| `th` | Geneva | 15px | 700 | 20.25px | normal | #000000 |
| `td` | Geneva | 15px | 400 | 20.25px | normal | #000000 |
| `.badge` | Geneva | 13px | 400 | 17.55px | normal | #ffffff |
| `.state` | Geneva | 11.7px | 400 | 15.795px | normal | #000000 |
| `summary` | Chicago | 16px | 700 | 21.6px | normal | #000000 |
| `label` | Geneva | 14px | 400 | 18.9px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 13px | 13px | 12px |
| `summary` | 16px | 16px | 14px |

Menus and titles request Chicago and Geneva locally, with Arial, Helvetica and generic sans-serif fallbacks. Body text starts at 15px. The Daily uses a serif face for long reading. No historical bitmap font is bundled.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `desktop` (entry `macintosh` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | none | none |
| `.weather` | top 1px solid #000000 · bottom 1px solid #000000 | top 1px solid #000000 · bottom 1px solid #000000 | top 1px solid #000000 · bottom 1px solid #000000 |
| `.energy` | top 1px solid #000000 · bottom 1px solid #000000 | top 1px solid #000000 · bottom 1px solid #000000 | top 1px solid #000000 · bottom 1px solid #000000 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | none | none |
| `.article-list` | block flow | block flow | block flow |
| `.filter` | grid · 1 × 319.281px · gap 12px | grid · 1 × 252px · gap 12px | grid · 1 × 330px · gap 12px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | none | none |
| `.data-row` | grid · 2 tracks · gap 7.5px · padding 0px 0px 14px · bottom 1px dotted #000000 | grid · 2 tracks · gap 7.5px · padding 0px 0px 14px · bottom 1px dotted #000000 | grid · 1 × 330px · gap 7.5px · padding 0px 0px 14px · bottom 1px dotted #000000 |
| `.filter` | grid · 1 × 319.281px · gap 12px | grid · 1 × 252px · gap 12px | grid · 1 × 330px · gap 12px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | none | none |
| `.panel` | max 100% · padding 15px · top 1px solid #000000 · bottom 1px solid #000000 | max 100% · padding 15px · top 1px solid #000000 · bottom 1px solid #000000 | max 100% · padding 15px · top 1px solid #000000 · bottom 1px solid #000000 |
| `.component-demo` | padding 13.5px · top 1px solid #000000 · bottom 1px solid #000000 | padding 13.5px · top 1px solid #000000 · bottom 1px solid #000000 | padding 13.5px · top 1px solid #000000 · bottom 1px solid #000000 |
| `.actions` | flex · max 100% | flex · max 100% | flex · max 100% |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-macintosh.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Geneva 15px/600 · #000000 on #ffffff · border 1px solid #000000 · shadow #ffffff 0px 0px 0px 3px |
| Actions | `Disabled button` | Geneva 15px/600 · #000000 on #ffffff · border 1px solid #000000 · radius 5px · padding 4px 13px · opacity 0.5 |
| Form validation | `Text input` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · padding 4px 6px |
| Selection | `Select` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · padding 4px 6px |
| Binary state | `Checkbox` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · accent-color #000000 |
| Navigation | `Nav button` | Geneva 15px/600 · #ffffff on #000000 · border 1px solid #000000 · radius 5px · padding 4px 13px |
| Navigation | `Pressed nav button` | Geneva 15px/600 · #ffffff on #000000 · border 1px solid #000000 · radius 5px · padding 4px 13px |
| Data table | `Table` | Geneva 15px · #000000 |
| Data table | `Header cell` | Geneva 15px/700 · #000000 · padding 1px |
| Data table | `Body cell` | Geneva 15px · #000000 · padding 1px |
| Notification | `Alert panel` | Geneva 15px · #000000 on #ffffff · border 1px solid #000000 · padding 15px |
| Modal dialog | `Dialog (opened)` | Geneva 15px · #000000 on #ffffff · border 2px solid #000000 · padding 15px · shadow #000000 2px 2px 0px 0px |
| Progress | `Progress bar` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · accent-color #000000 |
| Progress | `Range input` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · accent-color #000000 |
| Status indicators | `Badge` | Geneva 13px · #ffffff on #000000 · border 1px solid #ffffff · padding 2px 6px |
| Status indicators | `Status indicator` | Geneva 11.7px · #000000 |
| Disclosure | `Disclosure` | Geneva 15px · #000000 |
| Disclosure | `Summary` | Geneva 15px · #000000 |
| Search | `Search input` | Geneva 14px · #000000 on #ffffff · border 1px solid #000000 · padding 4px 6px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `summary.apple` “” | `#000000` dashed 2px, offset 3px |
| Pulse | `summary` “File” | `#000000` dashed 2px, offset 3px |
| The Daily | `summary.apple` “” | `#000000` dashed 2px, offset 3px |
| The Daily | `summary` “File” | `#000000` dashed 2px, offset 3px |
| Archive | `summary.apple` “” | `#000000` dashed 2px, offset 3px |
| Archive | `summary` “File” | `#000000` dashed 2px, offset 3px |
| Design System | `summary.apple` “” | `#000000` dashed 2px, offset 3px |
| Design System | `summary` “File” | `#000000` dashed 2px, offset 3px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.close-box` “” | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px, filter brightness(0.93) |
| The Daily | `button.close-box` “” | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px, filter brightness(0.93) |
| Archive | `button.close-box` “” | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px, filter brightness(0.93) |
| Design System | `button.close-box` “” | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px | bg `#ffffff`, text `#000000`, shadow #ffffff 0px 0px 0px 3px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#ffffff`, text `#000000`, `::before` text marker "" |
| Pulse | `button` “°C” | bg `#ffffff`, text `#000000`, `::before` text marker "" |
| Design System | `button` “Overview” | bg `#000000`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.5 | `#000000` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 164 elements transition, 0 animate.
- **The Daily:** 0 of 113 elements transition, 0 animate.
- **Archive:** 0 of 137 elements transition, 0 animate.
- **Design System:** 0 of 203 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A small desktop of readable objects. Use compact system type and reserve striped title bars for the primary window.

## Visual grammar

White windows and striped title bars stand out against a black-and-white stippled desktop.

## Interaction

Use compact system type and reserve striped title bars for the primary window. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use window headings and borders to establish task ownership. | Add a close box or menu item without a working action. |
| Use compact system type and reserve striped title bars for the primary window. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs an energy chart with weather and service windows. Archive places Find documents and Get Info beside the file list. The Daily keeps search beside the edition. Design System arranges twelve working examples as control panels.

The Design System page (`showroom/system-macintosh.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Modern text metrics differ from historical screens, so this is not a pixel-accurate reconstruction.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-macintosh.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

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

The specimen uses inline SVG and CSS from the supplied proposal. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
