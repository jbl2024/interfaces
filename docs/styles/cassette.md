# Cassette Futurism

**Classification:** Speculative interpretation · 1970s–1980s · cassette-era hardware references
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-cassette.html` · `showroom/daily-cassette.html` · `showroom/archive-cassette.html` · `showroom/system-cassette.html` (all twelve component categories on one page) · `showroom/component-cassette.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cassette`; canonical composition profile `workbench` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py cassette`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Recessed instruments in a charcoal case with raised selector keys.

Why put a microphone on a cassette player that cannot record? Sony’s first Walkman had two headphone sockets. If you and a friend were listening to the same tape, a button let you speak to each other through the microphone without taking off your headphones.

## Design tokens

Resolved custom properties on `body.cassette`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#30342f` | Page background |
| `--fg` | `#d4e4b7` | Primary text and foreground |
| `--surface` | `#151f19` | Panel / raised surface |
| `--edge` | `#788467` | Borders, rules, separators |
| `--accent` | `#ecb363` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'Rajdhani', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#30342f`, `#d4e4b7`, `#ecb363`, `#151f19`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Share Tech Mono stack, text `#d4e4b7` on `#30342f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Rajdhani | 70.5px | 500 | 70.5px | 1.7625px | #d4e4b7 |
| `h2` | ui-monospace | 10.8px | 700 | 16.2px | 1.404px | #d4e4b7 |
| `p` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `.brand` | Rajdhani | 23.25px | 700 | 36.0375px | -1.395px | #d4e4b7 |
| `.kicker` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `.metric` | Rajdhani | 112.5px | 700 | 101.25px | -7.875px | #d4e4b7 |
| `button` | Share Tech Mono | 16px | 400 | 24.8px | normal | #242c24 |
| `.state` | Share Tech Mono | 11.7px | 400 | 18.135px | normal | #d4e4b7 |
| `.footer` | Share Tech Mono | 10.8px | 400 | 16.74px | normal | #d4e4b7 |
| `.notice` | Share Tech Mono | 12px | 400 | 18.6px | normal | #d4e4b7 |
| `.summary strong` | Rajdhani | 22.5px | 700 | 34.875px | normal | #d4e4b7 |
| `.peak` | Share Tech Mono | 16px | 400 | 24.8px | normal | #d4e4b7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 70.5px | 42.24px | 37.5px |
| `.metric` | 112.5px | 67.5px | 67.5px |

### The Daily

Body: `16px/24.8px` Share Tech Mono stack, text `#d4e4b7` on `#30342f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Rajdhani | 70.5px | 500 | 70.5px | 1.7625px | #d4e4b7 |
| `h2` | Rajdhani | 36px | 700 | 41.4px | normal | #d4e4b7 |
| `p` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `.brand` | Rajdhani | 23.25px | 700 | 36.0375px | -1.395px | #d4e4b7 |
| `.kicker` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `button` | Share Tech Mono | 16px | 400 | 24.8px | normal | #242c24 |
| `input` | Share Tech Mono | 11.25px | 400 | 17.4375px | normal | #d4e4b7 |
| `select` | Share Tech Mono | 11.25px | 400 | normal | normal | #d4e4b7 |
| `label` | Share Tech Mono | 11.25px | 400 | 17.4375px | normal | #d4e4b7 |
| `.footer` | Share Tech Mono | 10.8px | 400 | 16.74px | normal | #d4e4b7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 70.5px | 42.24px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Share Tech Mono stack, text `#d4e4b7` on `#30342f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Rajdhani | 70.5px | 500 | 70.5px | 1.7625px | #d4e4b7 |
| `h2` | ui-monospace | 10.8px | 700 | 16.2px | 1.404px | #d4e4b7 |
| `p` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `.brand` | Rajdhani | 23.25px | 700 | 36.0375px | -1.395px | #d4e4b7 |
| `.kicker` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `button` | Share Tech Mono | 16px | 400 | 24.8px | normal | #242c24 |
| `input` | Share Tech Mono | 11.25px | 400 | 17.4375px | normal | #d4e4b7 |
| `select` | Share Tech Mono | 11.25px | 400 | normal | normal | #d4e4b7 |
| `label` | Share Tech Mono | 11.25px | 400 | 17.4375px | normal | #d4e4b7 |
| `.footer` | Share Tech Mono | 10.8px | 400 | 16.74px | normal | #d4e4b7 |
| `.notice` | Share Tech Mono | 12px | 400 | 18.6px | normal | #d4e4b7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 70.5px | 42.24px | 37.5px |

### Design System

Body: `16px/24.8px` Share Tech Mono stack, text `#d4e4b7` on `#30342f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Rajdhani | 72px | 700 | 73.44px | -2.88px | #d4e4b7 |
| `h2` | Rajdhani | 12.75px | 700 | 16.575px | 1.53px | #d4e4b7 |
| `p` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `.kicker` | Share Tech Mono | 10.2px | 700 | 15.81px | 0.816px | #d4e4b7 |
| `button` | Share Tech Mono | 16px | 400 | 24.8px | normal | #242c24 |
| `input` | Share Tech Mono | 16px | 400 | 24px | normal | #d4e4b7 |
| `select` | Share Tech Mono | 16px | 400 | normal | normal | #d4e4b7 |
| `table` | Share Tech Mono | 13.5px | 400 | 20.925px | normal | #d4e4b7 |
| `th` | Share Tech Mono | 13.5px | 700 | 20.925px | normal | #d4e4b7 |
| `td` | Share Tech Mono | 13.5px | 400 | 20.925px | normal | #d4e4b7 |
| `.badge` | Share Tech Mono | 16px | 400 | 24.8px | normal | #d4e4b7 |
| `.state` | Share Tech Mono | 11.7px | 400 | 18.135px | normal | #d4e4b7 |
| `summary` | Share Tech Mono | 16px | 400 | 24.8px | normal | #d4e4b7 |
| `label` | Share Tech Mono | 16px | 400 | 24px | normal | #d4e4b7 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.53px | #d4e4b7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `workbench` (entry `cassette` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 | flex · padding 12px 0px 16px · bottom 1px solid #788467 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #788467 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #788467 | grid · 1 × 292px · gap 16px · padding 22px 0px · bottom 1px solid #788467 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 | flex · padding 9px 0px 0px · top 1px solid #788467 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #788467 · bottom 1px solid #788467 | padding 15px · top 1px solid #788467 · bottom 1px solid #788467 | padding 15px · top 1px solid #788467 · bottom 1px solid #788467 |
| `.system-grid` | grid · 3 tracks · gap 24px | grid · 2 × 330px · gap 24px | grid · 1 × 356px · gap 28px |
| `.component-demo` | padding 22px | padding 22px | padding 22px |
| `.reference-index` | flex · padding 18px | flex · padding 18px | grid · 2 × 167px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-cassette.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Share Tech Mono 16px · #242c24 on #c9c7aa · radius 2px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Share Tech Mono 16px · #242c24 on #c9c7aa · radius 2px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 1px solid #788467 · padding 7.5px 10.5px |
| Selection | `Select` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 1px solid #788467 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Share Tech Mono 16px · #d4e4b7 on #151f19 · accent-color #ecb363 |
| Navigation | `Nav button` | Share Tech Mono 16px · #18221a on #ecb363 · radius 2px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Share Tech Mono 16px · #18221a on #ecb363 · radius 2px · padding 7.5px 10.5px |
| Data table | `Table` | Share Tech Mono 13.5px · #d4e4b7 |
| Data table | `Header cell` | Share Tech Mono 13.5px/700 · #d4e4b7 · border bottom 1px solid #788467 · padding 10px 6px |
| Data table | `Body cell` | Share Tech Mono 13.5px · #d4e4b7 · border bottom 1px solid #788467 · padding 10px 6px |
| Notification | `Alert panel` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 1px solid #788467 · padding 15px |
| Modal dialog | `Dialog (opened)` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 2px solid #788467 · padding 28px |
| Progress | `Progress bar` | Share Tech Mono 16px · #d4e4b7 · accent-color #ecb363 |
| Progress | `Range input` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 1px solid #788467 · accent-color #ecb363 |
| Status indicators | `Badge` | Share Tech Mono 16px · #d4e4b7 · border 1px solid #788467 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Share Tech Mono 11.7px · #d4e4b7 |
| Disclosure | `Disclosure` | Share Tech Mono 16px · #d4e4b7 · border bottom 1px solid #788467 · padding 12px 0px |
| Disclosure | `Summary` | Share Tech Mono 16px · #d4e4b7 |
| Search | `Search input` | Share Tech Mono 16px · #d4e4b7 on #151f19 · border 1px solid #788467 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “Status drawer” | `#e5c779` solid 3px, offset 4px |
| Pulse | `a` “Weather” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `a` “Find” | `#e5c779` solid 3px, offset 4px |
| Archive | `a` “Collection drawer” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#c9c7aa`, text `#242c24` | bg `#c9c7aa`, text `#242c24`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c9c7aa`, text `#242c24` | bg `#c9c7aa`, text `#242c24`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c9c7aa`, text `#242c24` | bg `#c9c7aa`, text `#242c24`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c9c7aa`, text `#242c24` | bg `#c9c7aa`, text `#242c24`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#ecb363`, text `#18221a`, marker none |
| Pulse | `button` “Today” | bg `#ecb363`, text `#18221a`, marker none |
| Design System | `button` “Overview” | bg `#ecb363`, text `#18221a`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#242c24` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#30342f` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
- **Archive:** 0 of 84 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Group controls by the part of the machine they operate. A person looking at the meter should be able to find both period keys inside its rim.

## Visual grammar

Pale type sits in a dark recess. The raised keys catch the light along their upper edges. Amber marks the selected unit and period, and picks out the peak on the chart.

## Interaction

The top strip links to sections. Keep the anchors reachable by Tab. The controls inside each recess change readings or open records in place.

## Do and do not

| Do | Do not |
|---|---|
| Put the period keys inside the meter housing. | Make readers cross the panel to check which period is active. |
| Give each bank of keys its own selection. | Clear the temperature selection when the period changes. |
| Label links with the compartment they lead to. | Draw a switch beside a reading the user cannot change. |

## Application translations

- **Pulse** — A narrow bay holds the service lights. The meter sits below the weather display.
- **The Daily** — A category selector above the edition drawer filters four headlines.
- **Archive** — Find, Collection drawer and Information link to three parts of the catalogue.
- **Design System** — Try the notification switch and read the confirmation below it.

The Design System page (`showroom/system-cassette.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On a tall screen a link to a compartment already in view may produce little movement. On a narrow one, reduce the casing before reducing the type.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cassette.html`) render and reset without errors.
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
| Ornamentation | 55 |
| Information density | 70 |
| Physical materiality | 80 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 35 |

## Sources

- [Sony Design — Pressman TCM-100B, 1978](https://www.sony.com/en/SonyInfo/design/gallery/TCM-100B/)
- [Sony Group History — A New Market Born from the Walkman](https://www.sony.com/en/SonyInfo/CorporateInfo/History/SonyHistory/2-03.html)
- [MoMA — Sony Walkman TPS-L2, 1979](https://www.moma.org/collection/works/185344)
- [Sony Design — Walkman WM-2, 1981](https://www.sony.com/en/SonyInfo/design/gallery/WM-2/)
- [Consumer Aesthetics Research Institute — Cassette Futurism](https://cari.institute/aesthetics/cassette-futurism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
