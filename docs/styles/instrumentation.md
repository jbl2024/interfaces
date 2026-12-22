# Instrumentation Design

**Classification:** Design tradition · 1969 · Apollo 11 display and keyboard
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-instrumentation.html` · `showroom/daily-instrumentation.html` · `showroom/archive-instrumentation.html` · `showroom/system-instrumentation.html` (all twelve component categories on one page) · `showroom/component-instrumentation.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.instrumentation`; canonical composition profile `instrument` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py instrumentation`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A Celsius dial with a window that also reads Fahrenheit.

Set the thermometer to Fahrenheit. The needle points to 12. The window beneath it says 54. Before you send the thermometer back, look at the small print just above the window.

## Design tokens

Resolved custom properties on `body.instrumentation`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#393c39` | Page background |
| `--fg` | `#f2e5c4` | Primary text and foreground |
| `--surface` | `#454b43` | Panel / raised surface |
| `--edge` | `#939984` | Borders, rules, separators |
| `--accent` | `#efb657` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#393c39`, `#f2e5c4`, `#efb657`, `#454b43`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow Condensed stack, text `#f2e5c4` on `#393c39`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 60px | 500 | 63px | 2.4px | #f2e5c4 |
| `h2` | Barlow Condensed | 12px | 700 | 18px | 1.8px | #25382b |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #f2e5c4 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `.metric` | IBM Plex Mono | 24.75px | 500 | 29.7px | -1.2375px | #e8e8be |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #111820 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #f2e5c4 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #f2e5c4 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #f2e5c4 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #f2e5c4 |
| `.peak` | Barlow Condensed | 16px | 400 | 24.8px | normal | #f2e5c4 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |

### The Daily

Body: `16px/24.8px` Barlow Condensed stack, text `#f2e5c4` on `#393c39`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 60px | 500 | 63px | 2.4px | #f2e5c4 |
| `h2` | Barlow Condensed | 36px | 700 | 41.4px | normal | #f2e5c4 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #f2e5c4 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #25382b |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #f2e5c4 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #f2e5c4 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #f2e5c4 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #f2e5c4 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Barlow Condensed stack, text `#f2e5c4` on `#393c39`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 60px | 500 | 63px | 2.4px | #f2e5c4 |
| `h2` | Barlow Condensed | 12px | 700 | 18px | 1.8px | #f2e5c4 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #f2e5c4 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #25382b |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #f2e5c4 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #f2e5c4 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #f2e5c4 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #f2e5c4 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #f2e5c4 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow Condensed stack, text `#f2e5c4` on `#393c39`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 72px | 700 | 73.44px | -2.88px | #f2e5c4 |
| `h2` | Barlow Condensed | 13.5px | 700 | 17.55px | 1.62px | #f2e5c4 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #f2e5c4 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #25382b |
| `input` | Barlow Condensed | 16px | 400 | 24px | normal | #f2e5c4 |
| `select` | Barlow Condensed | 16px | 400 | normal | normal | #f2e5c4 |
| `table` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #f2e5c4 |
| `th` | Barlow Condensed | 13.5px | 700 | 20.925px | normal | #f2e5c4 |
| `td` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #f2e5c4 |
| `.badge` | Barlow Condensed | 16px | 400 | 24.8px | normal | #f2e5c4 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #f2e5c4 |
| `summary` | Barlow Condensed | 16px | 400 | 24.8px | normal | #f2e5c4 |
| `label` | Barlow Condensed | 16px | 400 | 24px | normal | #f2e5c4 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.62px | #f2e5c4 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `instrument` (entry `instrumentation` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 | flex · padding 16px 0px · top 2px solid #939984 · bottom 2px solid #939984 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #939984 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #939984 | grid · 1 × 252px · gap 16px · padding 22px 0px · bottom 1px solid #939984 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 | flex · padding 9px 0px 0px · top 1px solid #939984 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #939984 · bottom 1px solid #939984 | padding 15px · top 1px solid #939984 · bottom 1px solid #939984 | padding 15px · top 1px solid #939984 · bottom 1px solid #939984 |
| `.system-grid` | grid · 3 × 378px · gap 18px | grid · 2 × 332px · gap 24px | grid · 1 × 356px · gap 28px |
| `.component-demo` | padding 22px · top 1px solid #939984 · bottom 1px solid #939984 | padding 22px · top 1px solid #939984 · bottom 1px solid #939984 | padding 22px · top 1px solid #939984 · bottom 1px solid #939984 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #939984 | flex · padding 14px 0px · bottom 1px solid #939984 | grid · 2 × 170px · gap 16px · padding 16px 0px · bottom 1px solid #939984 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-instrumentation.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow Condensed 16px · #25382b on #e0d7b6 · radius 3px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow Condensed 16px · #25382b on #e0d7b6 · radius 3px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 1px solid #939984 · padding 7.5px 10.5px |
| Selection | `Select` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 1px solid #939984 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow Condensed 16px · #f2e5c4 on #454b43 · accent-color #efb657 |
| Navigation | `Nav button` | Barlow Condensed 16px · #111820 on #efb657 · radius 3px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow Condensed 16px · #111820 on #efb657 · radius 3px · padding 7.5px 10.5px |
| Data table | `Table` | Barlow Condensed 13.5px · #f2e5c4 |
| Data table | `Header cell` | Barlow Condensed 13.5px/700 · #f2e5c4 · border bottom 1px solid #939984 · padding 10px 6px |
| Data table | `Body cell` | Barlow Condensed 13.5px · #f2e5c4 · border bottom 1px solid #939984 · padding 10px 6px |
| Notification | `Alert panel` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 1px solid #939984 · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 2px solid #939984 · padding 28px |
| Progress | `Progress bar` | Barlow Condensed 16px · #f2e5c4 · accent-color #efb657 |
| Progress | `Range input` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 1px solid #939984 · accent-color #efb657 |
| Status indicators | `Badge` | Barlow Condensed 16px · #f2e5c4 · border 1px solid #939984 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow Condensed 11.7px · #f2e5c4 |
| Disclosure | `Disclosure` | Barlow Condensed 16px · #f2e5c4 · border bottom 1px solid #939984 · padding 12px 0px |
| Disclosure | `Summary` | Barlow Condensed 16px · #f2e5c4 |
| Search | `Search input` | Barlow Condensed 16px · #f2e5c4 on #454b43 · border 1px solid #939984 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#efb657`, text `#111820` | bg `#efb657`, text `#111820`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#e0d7b6`, text `#25382b` | bg `#e0d7b6`, text `#25382b`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#e0d7b6`, text `#25382b` | bg `#e0d7b6`, text `#25382b`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#e0d7b6`, text `#25382b` | bg `#e0d7b6`, text `#25382b`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#efb657`, text `#111820`, marker none |
| Pulse | `button` “Today” | bg `#efb657`, text `#111820`, marker none |
| Design System | `button` “Overview” | bg `#efb657`, text `#111820`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#25382b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#393c39` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 138 elements transition, 0 animate.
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

A mark can identify a position, a record or a measured quantity. Keep the label that explains it beside the mark.

## Visual grammar

The original SVG thermometer has a cream face and a metal rim. Forty-one tick marks cover −10 to 30 °C. The pointer sits two divisions clockwise of ten. A separate bank holds the electricity chart and service indicators.

## Interaction

The pointer represents a fixed 12 °C sample. Switching units changes the selected key, numerical window and accessible reading. The Fahrenheit value rounds from 53.6 to 54.

## Do and do not

| Do | Do not |
|---|---|
| Print the fixed unit on the dial. | Move the pointer on a scale that still reads Celsius. |
| Repeat the selected unit inside the window. | Leave a bare 54 below the Celsius legend. |
| Label the current sort order below the key. | Use one arrow for both the current order and the next action. |

## Application translations

- **Pulse** — The pointer stays two divisions past ten as the window changes to 54°F.
- **The Daily** — Choose Technology to move the home computer story into position 01.
- **Archive** — A search for domestic leaves record B in the first row.
- **Design System** — The sort arrow indicates the next order. The readout gives the current one.

The Design System page (`showroom/system-instrumentation.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The printed Celsius legend and the switchable window are close together. Losing the suffix in the window could lead a reader to apply the dial unit to both.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-instrumentation.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 35 |
| Information density | 65 |
| Physical materiality | 85 |
| Visual expressiveness | 40 |
| Geometric abstraction | 55 |
| Chromatic richness | 20 |

## Sources

- [NASA, Apollo 11 Lunar Surface Journal — The First Lunar Landing, transcript, 102:38:26–102:38:53](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.landing.html)
- [Fred H. Martin — Apollo 11, 25 Years Later, July 1994](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-fm.html)
- [NASA — Computers in Spaceflight, chapter 2, the display and keyboard](https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-7.html)
- [National Institute of Standards and Technology — SI Units, Temperature, conversion table](https://www.nist.gov/pml/owm/si-units-temperature)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
