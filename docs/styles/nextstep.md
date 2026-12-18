# NeXTSTEP

**Classification:** Interface paradigm · 1988 · NeXT computer unveiling
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-nextstep.html` · `showroom/daily-nextstep.html` · `showroom/archive-nextstep.html` · `showroom/system-nextstep.html` (all twelve component categories on one page) · `showroom/component-nextstep.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.nextstep`; canonical composition profile `inspector` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py nextstep`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Grayscale workspaces, bevelled controls, document windows and inspectors.

Move a slider and a number changes. In a 1997 demonstration, Steve Jobs showed the audience the part you seldom see. He dragged a line from the slider to a text field and chose the message one should send the other. He had just built the little application.

## Design tokens

Resolved custom properties on `body.nextstep`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#626266` | Page background |
| `--fg` | `#111111` | Primary text and foreground |
| `--surface` | `#c5c5c5` | Panel / raised surface |
| `--edge` | `#252525` | Borders, rules, separators |
| `--accent` | `#384b60` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#626266`, `#111111`, `#384b60`, `#c5c5c5`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Arimo stack, text `#111111` on `#626266`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 60px | 600 | 62.4px | -2.4px | #ffffff |
| `h2` | Arimo | 10.8px | 700 | 16.2px | 0.756px | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #111111 |
| `.peak` | Arimo | 16px | 400 | 24.8px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Arimo stack, text `#111111` on `#626266`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 60px | 600 | 62.4px | -2.4px | #ffffff |
| `h2` | Arimo | 36px | 700 | 41.4px | normal | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #111111 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Arimo stack, text `#111111` on `#626266`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 60px | 600 | 62.4px | -2.4px | #ffffff |
| `h2` | Arimo | 10.8px | 700 | 16.2px | 0.756px | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #111111 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |

### Design System

Body: `16px/24.8px` Arimo stack, text `#111111` on `#626266`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 72px | 700 | 73.44px | -2.88px | #ffffff |
| `h2` | Arimo | 14.25px | 600 | 18.525px | 1.14px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `select` | Arimo | 16px | 400 | normal | normal | #111111 |
| `table` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `th` | Arimo | 13.5px | 700 | 20.925px | normal | #111111 |
| `td` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `.badge` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `summary` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `label` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.14px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `inspector` (entry `nextstep` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 16px | flex · padding 10px 16px | flex · padding 10px 16px |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 16px | flex · padding 10px 16px | flex · padding 10px 16px |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 16px | flex · padding 10px 16px | flex · padding 10px 16px |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #252525 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #252525 | grid · 1 × 304px · gap 16px · padding 22px 0px · bottom 1px solid #252525 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 | flex · padding 9px 0px 0px · top 1px solid #252525 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #252525 · bottom 1px solid #252525 | padding 15px · top 1px solid #252525 · bottom 1px solid #252525 | padding 15px · top 1px solid #252525 · bottom 1px solid #252525 |
| `.system-grid` | grid · 3 × 350px · gap 25px | grid · 2 × 348.969px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px | padding 22px | padding 22px |
| `.reference-index` | flex · padding 18px | flex · padding 18px | grid · 2 × 169px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-nextstep.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arimo 16px · #111111 on #c8c8c8 · padding 7.5px 10.5px · shadow #222222 1px 1px 0px 0px |
| Actions | `Disabled button` | Arimo 16px · #111111 on #c8c8c8 · padding 7.5px 10.5px · shadow #222222 1px 1px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | Arimo 16px · #111111 on #c5c5c5 · border 1px solid #252525 · padding 7.5px 10.5px |
| Selection | `Select` | Arimo 16px · #111111 on #c8c8c8 · padding 7.5px 10.5px · shadow #222222 1px 1px 0px 0px |
| Binary state | `Checkbox` | Arimo 16px · #111111 on #c5c5c5 · accent-color #384b60 |
| Navigation | `Nav button` | Arimo 16px · #111111 on #999999 · padding 7.5px 10.5px · shadow #222222 1px 1px 0px 0px |
| Navigation | `Pressed nav button` | Arimo 16px · #111111 on #999999 · padding 7.5px 10.5px · shadow #222222 1px 1px 0px 0px |
| Data table | `Table` | Arimo 13.5px · #111111 |
| Data table | `Header cell` | Arimo 13.5px/700 · #111111 · border bottom 1px solid #252525 · padding 10px 6px |
| Data table | `Body cell` | Arimo 13.5px · #111111 · border bottom 1px solid #252525 · padding 10px 6px |
| Notification | `Alert panel` | Arimo 16px · #111111 on #c5c5c5 · border 1px solid #252525 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arimo 16px · #111111 on #c5c5c5 · border 2px solid #252525 · padding 28px |
| Progress | `Progress bar` | Arimo 16px · #111111 · accent-color #384b60 |
| Progress | `Range input` | Arimo 16px · #111111 on #c5c5c5 · border 1px solid #252525 · accent-color #384b60 |
| Status indicators | `Badge` | Arimo 16px · #111111 · border 1px solid #252525 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Arimo 11.7px · #111111 |
| Disclosure | `Disclosure` | Arimo 16px · #111111 · border bottom 1px solid #252525 · padding 12px 0px |
| Disclosure | `Summary` | Arimo 16px · #111111 |
| Search | `Search input` | Arimo 16px · #111111 on #c5c5c5 · border 1px solid #252525 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#e5c779` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Today” | bg `#999999`, text `#111111`, shadow #222222 1px 1px 0px 0px | bg `#999999`, text `#111111`, shadow #222222 1px 1px 0px 0px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px | bg `#c8c8c8`, text `#111111`, shadow #222222 1px 1px 0px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#999999`, text `#111111`, shadow #222222 1px 1px 0px 0px, marker none |
| Pulse | `button` “°C” | bg `#999999`, text `#111111`, shadow #222222 1px 1px 0px 0px, marker none |
| Design System | `button` “Overview” | bg `#999999`, text `#111111`, shadow #222222 1px 1px 0px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#111111` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#626266` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 90 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
- **Archive:** 0 of 79 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Selection and inspection coexist. Keep an inspector visible beside results when width permits.

## Visual grammar

A dark command rail, grey bevels and a separate inspector give records stable locations.

## Interaction

Keep an inspector visible beside results when width permits. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep selected records and their inspector visible together. | Hide metadata behind a window that only looks interactive. |
| Keep an inspector visible beside results when width permits. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates the main readings from a persistent status inspector. Archive gives results and the selected record adjacent panes. The Daily places commands beside a dedicated reading window.

The Design System page (`showroom/system-nextstep.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Adjacent panes need to stack in a clear reading order when space is limited.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-nextstep.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 20 |
| Information density | 90 |
| Physical materiality | 55 |
| Visual expressiveness | 35 |
| Geometric abstraction | 70 |
| Chromatic richness | 10 |

## Sources

- [Computer History Museum — The deep history of your apps](https://computerhistory.org/blog/the-deep-history-of-your-apps-steve-jobs-nextstep-and-early-object-oriented-programming/)
- [Computer History Museum — NeXT computer introduction](https://www.computerhistory.org/tdih/October/12/)
- [GUIdebook — NeXTSTEP version timeline](https://guidebookgallery.org/timelines/nextstep/)
- [Wikipedia — NeXTSTEP (reference context)](https://en.wikipedia.org/wiki/NeXTSTEP)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
