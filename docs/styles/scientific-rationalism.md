# Scientific Rationalism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-scientific-rationalism.html` · `showroom/daily-scientific-rationalism.html` · `showroom/archive-scientific-rationalism.html` · `showroom/system-scientific-rationalism.html` (all twelve component categories on one page) · `showroom/component-scientific-rationalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.scientific-rationalism`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py scientific-rationalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The gap between a temperature and its unit.

A thermometer reads 12°C. A line on a drawing slopes at 12°. Put a space before the degree sign in one of those examples. Which one?

## Design tokens

Resolved custom properties on `body.scientific-rationalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f3f8f7` | Page background |
| `--fg` | `#213d48` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#9fb5bd` | Borders, rules, separators |
| `--accent` | `#1b6279` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#f3f8f7`, `#213d48`, `#1b6279`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#213d48` on `#f3f8f7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 67.5px | 400 | 70.2px | -3.0375px | #213d48 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | normal | #213d48 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #213d48 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `.metric` | IBM Plex Mono | 54px | 400 | 59.4px | -3.78px | #213d48 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #213d48 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #213d48 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #213d48 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #213d48 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#213d48` on `#f3f8f7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 67.5px | 400 | 70.2px | -3.0375px | #213d48 |
| `h2` | IBM Plex Sans | 36px | 700 | 41.4px | normal | #213d48 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #213d48 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #213d48 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #213d48 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #213d48 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #213d48 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#213d48` on `#f3f8f7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 67.5px | 400 | 70.2px | -3.0375px | #213d48 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | normal | #213d48 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #213d48 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #213d48 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #213d48 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #213d48 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #213d48 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #213d48 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#213d48` on `#f3f8f7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 72px | 700 | 73.44px | -2.88px | #213d48 |
| `h2` | IBM Plex Mono | 13.5px | 400 | normal | 1.08px | #213d48 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #213d48 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #213d48 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #213d48 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #213d48 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #213d48 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #213d48 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #213d48 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #213d48 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #213d48 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.08px | #213d48 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `laboratory` (entry `scientific-rationalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | bottom 2px solid #213d48 | bottom 2px solid #213d48 | bottom 2px solid #213d48 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd | flex · padding 12px 0px · top 3px solid #213d48 · bottom 1px solid #9fb5bd |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #9fb5bd | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #9fb5bd | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #9fb5bd |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd | flex · padding 9px 0px 0px · top 1px solid #9fb5bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd | padding 15px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd | padding 15px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd |
| `.system-grid` | grid · 3 × 366px · gap 25px | grid · 2 × 336px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px · top 4px solid #1b6279 · bottom 1px solid #9fb5bd | padding 24px 22px · top 4px solid #1b6279 · bottom 1px solid #9fb5bd | padding 22px · top 4px solid #1b6279 · bottom 1px solid #9fb5bd |
| `.reference-index` | flex · padding 18px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd | flex · padding 18px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #9fb5bd · bottom 1px solid #9fb5bd |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-scientific-rationalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #213d48 on #ffffff · accent-color #1b6279 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #1b6279 · border 1px solid #1b6279 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #1b6279 · border 1px solid #1b6279 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #213d48 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #213d48 · border bottom 1px solid #9fb5bd · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #213d48 · border bottom 1px solid #9fb5bd · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #213d48 on #ffffff · border 2px solid #9fb5bd · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #213d48 · accent-color #1b6279 |
| Progress | `Range input` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · accent-color #1b6279 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #213d48 · border 1px solid #9fb5bd · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #213d48 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #213d48 · border bottom 1px solid #9fb5bd · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #213d48 |
| Search | `Search input` | IBM Plex Sans 16px · #213d48 on #ffffff · border 1px solid #9fb5bd · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Today” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “Week” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Today” | bg `#1b6279`, text `#ffffff` | bg `#1b6279`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#213d48` | bg `#ffffff`, text `#213d48`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#213d48` | bg `#ffffff`, text `#213d48`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#213d48` | bg `#ffffff`, text `#213d48`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#1b6279`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#1b6279`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#1b6279`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#213d48` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f3f8f7` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
- **The Daily:** 0 of 56 elements transition, 0 animate.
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

Read each number with its unit and the period or category it describes. Test the narrowest column after changing units.

## Visual grammar

The energy plot occupies the wide column. Large weather figures and smaller status lines share the other. On a phone the weather follows the chart.

## Interaction

Choose °F. The unit and number change together, while the period and total beside the energy plot stay put.

## Do and do not

| Do | Do not |
|---|---|
| Keep a reading and its unit on one line. | Leave the unit stranded at the start of the next line. |
| Name the period covered by a total. | Make readers guess how much time a figure covers. |
| Check the arithmetic before rounding. | Treat extra decimal places as proof of accuracy. |

## Application translations

- **Pulse** — The temperature changes from 12°C to 54°F while the energy total stays at 3.24 kWh.
- **The Daily** — The number of matching stories appears above a note on the size of the edition.
- **Archive** — The publication year follows the author into the inspector.
- **Design System** — Two dates in the data table share a single Year heading.

The Design System page (`showroom/system-scientific-rationalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The weather display omits the space before °C used in SI typography. Decimal places alone tell us little about measurement error.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-scientific-rationalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 5 |
| Information density | 85 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [BIPM, The International System of Units, ninth edition, §5.4.3, Formatting the value of a quantity (PDF)](https://www.bipm.org/documents/20126/41483022/SI-Brochure-9.pdf/fcf090b2-04e6-88cc-1149-c3e029ad8232)
- [NIST, Guide to the SI, §7.2, Space between numerical value and unit symbol](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-7-rules-and-style-conventions-expressing-values)
- [NIST, SI Units, Temperature, exact conversions](https://www.nist.gov/pml/owm/si-units-temperature)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
