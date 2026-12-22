# Institutional Modernism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-institutional-modernism.html` · `showroom/daily-institutional-modernism.html` · `showroom/archive-institutional-modernism.html` · `showroom/system-institutional-modernism.html` (all twelve component categories on one page) · `showroom/component-institutional-modernism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.institutional-modernism`; canonical composition profile `wayfinding` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py institutional-modernism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The third link points to the first report.

Two arrows point away from one another. The word “Exit” sits to the right of both. This is the second example on page 59 of the New York City Transit Authority Graphics Standards Manual. Which way out? Either will do.

## Design tokens

Resolved custom properties on `body.institutional-modernism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eceee3` | Page background |
| `--fg` | `#153644` | Primary text and foreground |
| `--surface` | `#fafbf0` | Panel / raised surface |
| `--edge` | `#a0b6bc` | Borders, rules, separators |
| `--accent` | `#005d87` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Public Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#eceee3`, `#153644`, `#005d87`, `#fafbf0`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Source Sans 3 stack, text `#153644` on `#eceee3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Public Sans | 72px | 400 | 76.32px | -2.52px | #153644 |
| `h2` | Source Sans 3 | 15px | 700 | 22.5px | normal | #ffffff |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `.brand` | Public Sans | 23.25px | 700 | 36.0375px | -1.395px | #153644 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `.metric` | Public Sans | 99px | 700 | 89.1px | -7.92px | #153644 |
| `button` | Source Sans 3 | 16px | 700 | 24.8px | normal | #153644 |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #153644 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #153644 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #153644 |
| `.summary strong` | Public Sans | 22.5px | 700 | 34.875px | normal | #153644 |
| `.peak` | Source Sans 3 | 16px | 400 | 24.8px | normal | #153644 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `.metric` | 99px | 69.12px | 78px |

### The Daily

Body: `16px/24.8px` Source Sans 3 stack, text `#153644` on `#eceee3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Public Sans | 72px | 400 | 76.32px | -2.52px | #153644 |
| `h2` | Public Sans | 36px | 700 | 41.4px | normal | #153644 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `.brand` | Public Sans | 23.25px | 700 | 36.0375px | -1.395px | #153644 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `button` | Source Sans 3 | 16px | 700 | 24.8px | normal | #153644 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #153644 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #153644 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #153644 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #153644 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Source Sans 3 stack, text `#153644` on `#eceee3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Public Sans | 72px | 400 | 76.32px | -2.52px | #153644 |
| `h2` | Source Sans 3 | 15px | 700 | 22.5px | normal | #ffffff |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `.brand` | Public Sans | 23.25px | 700 | 36.0375px | -1.395px | #153644 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `button` | Source Sans 3 | 16px | 700 | 24.8px | normal | #153644 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #153644 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #153644 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #153644 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #153644 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #153644 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` Source Sans 3 stack, text `#153644` on `#eceee3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Public Sans | 72px | 700 | 73.44px | -2.88px | #153644 |
| `h2` | Public Sans | 16.5px | 500 | 21.45px | 1.32px | #153644 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #153644 |
| `button` | Source Sans 3 | 16px | 700 | 24.8px | normal | #153644 |
| `input` | Source Sans 3 | 16px | 400 | 24px | normal | #153644 |
| `select` | Source Sans 3 | 16px | 400 | normal | normal | #153644 |
| `table` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #153644 |
| `th` | Source Sans 3 | 13.5px | 700 | 20.925px | normal | #153644 |
| `td` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #153644 |
| `.badge` | Source Sans 3 | 16px | 400 | 24.8px | normal | #153644 |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #153644 |
| `summary` | Source Sans 3 | 16px | 400 | 24.8px | normal | #153644 |
| `label` | Source Sans 3 | 16px | 400 | 24px | normal | #153644 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `wayfinding` (entry `institutional-modernism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 | flex · padding 12px 0px · top 18px solid #005d87 · bottom 2px solid #005d87 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a8b5b6 | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a8b5b6 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #a8b5b6 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc | flex · padding 9px 0px 0px · top 1px solid #a0b6bc |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a0b6bc · bottom 1px solid #a0b6bc | padding 15px · top 1px solid #a0b6bc · bottom 1px solid #a0b6bc | padding 15px · top 1px solid #a0b6bc · bottom 1px solid #a0b6bc |
| `.system-grid` | grid · 3 tracks · gap 30px · padding 0px 0px 0px 24px | grid · 2 × 320px · gap 24px · padding 0px 0px 0px 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px 0px · top 6px solid #005d87 | padding 24px 22px · top 6px solid #005d87 | padding 22px 0px · top 6px solid #005d87 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #a0b6bc | flex · padding 14px 0px · bottom 1px solid #a0b6bc | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #a0b6bc |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-institutional-modernism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Source Sans 3 16px/700 · #153644 on #fafbf0 · border 2px solid #005d87 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Source Sans 3 16px/700 · #153644 on #fafbf0 · border 2px solid #005d87 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Source Sans 3 16px · #153644 on #fafbf0 · border 1px solid #a0b6bc · padding 7.5px 10.5px |
| Selection | `Select` | Source Sans 3 16px · #153644 on #fafbf0 · border 1px solid #a0b6bc · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Source Sans 3 16px · #153644 on #fafbf0 · accent-color #005d87 |
| Navigation | `Nav button` | Source Sans 3 16px/700 · #ffffff on #005d87 · border 2px solid #005d87 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Source Sans 3 16px/700 · #ffffff on #005d87 · border 2px solid #005d87 · padding 7.5px 10.5px |
| Data table | `Table` | Source Sans 3 13.5px · #153644 |
| Data table | `Header cell` | Source Sans 3 13.5px/700 · #153644 · border bottom 1px solid #a0b6bc · padding 10px 6px |
| Data table | `Body cell` | Source Sans 3 13.5px · #153644 · border bottom 1px solid #a0b6bc · padding 10px 6px |
| Notification | `Alert panel` | Source Sans 3 16px · #153644 on #fafbf0 · border 1px solid #a0b6bc · padding 15px |
| Modal dialog | `Dialog (opened)` | Source Sans 3 16px · #153644 on #fafbf0 · border 2px solid #a0b6bc · padding 28px |
| Progress | `Progress bar` | Source Sans 3 16px · #153644 · accent-color #005d87 |
| Progress | `Range input` | Source Sans 3 16px · #153644 on #fafbf0 · border 1px solid #a0b6bc · accent-color #005d87 |
| Status indicators | `Badge` | Source Sans 3 16px · #153644 · border 1px solid #a0b6bc · padding 4.5px 9px |
| Status indicators | `Status indicator` | Source Sans 3 11.7px · #153644 |
| Disclosure | `Disclosure` | Source Sans 3 16px · #153644 · border bottom 1px solid #a0b6bc · padding 12px 0px |
| Disclosure | `Summary` | Source Sans 3 16px · #153644 |
| Search | `Search input` | Source Sans 3 16px · #153644 on #fafbf0 · border 1px solid #a0b6bc · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “01 Query” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “02 Collection” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#fafbf0`, text `#153644` | bg `#fafbf0`, text `#153644`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fafbf0`, text `#153644` | bg `#fafbf0`, text `#153644`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fafbf0`, text `#153644` | bg `#fafbf0`, text `#153644`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fafbf0`, text `#153644` | bg `#fafbf0`, text `#153644`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#005d87`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#005d87`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#005d87`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#153644` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#eceee3` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
- **Archive:** 0 of 86 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Give the next person setting a heading a repeatable position for the number and subject. Compare the third position across applications.

## Visual grammar

Small squares mark the Pulse index. Broader bands carry the section labels. Archive joins the squares into a single blue strip.

## Interaction

Choose 03 Systems on Pulse and 03 Record in Archive. In the latter, select a book and follow the link again to read the entry.

## Do and do not

| Do | Do not |
|---|---|
| Repeat each number with its subject. | Assume the first visible section is 01. |
| Match a contents link to the heading it reaches. | Expect 03 to mean Systems in every application. |
| Distinguish choosing a tab from following a link. | Promise a settings page in a selection demo. |

## Application translations

- **Pulse** — The third link leads to Systems at the head of the report.
- **The Daily** — A vertical rule divides search and category controls from the numbered stories.
- **Archive** — The third link on the blue strip leads to the record inspector.
- **Design System** — Choose Settings to move the blue fill and update the confirmation line.

The Design System page (`showroom/system-institutional-modernism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The same position has a different purpose in The Daily. Story numbers identify places in a filtered list and have no corresponding contents links.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-institutional-modernism.html`) render and reset without errors.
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
| Ornamentation | 10 |
| Information density | 75 |
| Physical materiality | 10 |
| Visual expressiveness | 45 |
| Geometric abstraction | 80 |
| Chromatic richness | 40 |

## Sources

- [New York City Transit Authority, Graphics Standards Manual, 1970, pp. 56 and 59 (PDF)](https://attachments.are.na/47684762/1e16a53fb8c5272ab99869501bdf8547.pdf)
- [Standards Manual, New York City Transit Authority Graphics Standards Manual, design credits](https://standardsmanual.com/pages/about)
- [Order, NYCTA Graphics Standards Manual Reissue](https://order.design/project/nycta-graphics-standards-manual-reissue)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
