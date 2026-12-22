# Archival Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-archival-computing.html` · `showroom/daily-archival-computing.html` · `showroom/archive-archival-computing.html` · `showroom/system-archival-computing.html` (all twelve component categories on one page) · `showroom/component-archival-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.archival-computing`; canonical composition profile `register` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py archival-computing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A saved record moves from first to last when the catalogue changes order.

On 16 January 1894 a Pension Office clerk finished sorting a widow’s pension file, fastened the papers together and left a note for the next person. The clerk hoped to spare a colleague the “annoyance and drudgery” of doing the job again.

## Design tokens

Resolved custom properties on `body.archival-computing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e9e2cd` | Page background |
| `--fg` | `#373d32` | Primary text and foreground |
| `--surface` | `#faf5df` | Panel / raised surface |
| `--edge` | `#aba68d` | Borders, rules, separators |
| `--accent` | `#655736` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#e9e2cd`, `#373d32`, `#655736`, `#faf5df`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Source Sans 3 stack, text `#373d32` on `#e9e2cd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Sans 3 | 66px | 400 | 72.6px | -2.64px | #373d32 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 1.296px | #373d32 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `.brand` | Source Sans 3 | 27px | 400 | normal | normal | #373d32 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #373d32 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #373d32 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #373d32 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #373d32 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #373d32 |
| `.peak` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 40.5px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Source Sans 3 stack, text `#373d32` on `#e9e2cd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Sans 3 | 66px | 400 | 72.6px | -2.64px | #373d32 |
| `h2` | Source Sans 3 | 36px | 700 | 41.4px | normal | #373d32 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `.brand` | Source Sans 3 | 27px | 400 | normal | normal | #373d32 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #373d32 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #373d32 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #373d32 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #373d32 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 40.5px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Source Sans 3 stack, text `#373d32` on `#e9e2cd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Sans 3 | 66px | 400 | 72.6px | -2.64px | #373d32 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 1.296px | #373d32 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `.brand` | Source Sans 3 | 27px | 400 | normal | normal | #373d32 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #373d32 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #373d32 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #373d32 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #373d32 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #373d32 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 40.5px | 37.5px |

### Design System

Body: `16px/24.8px` Source Sans 3 stack, text `#373d32` on `#e9e2cd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Sans 3 | 72px | 700 | 73.44px | -2.88px | #373d32 |
| `h2` | Source Sans 3 | 17.25px | 400 | normal | 1.38px | #373d32 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #373d32 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `input` | Source Sans 3 | 16px | 400 | 24px | normal | #373d32 |
| `select` | Source Sans 3 | 16px | 400 | normal | normal | #373d32 |
| `table` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #373d32 |
| `th` | Source Sans 3 | 13.5px | 700 | 20.925px | normal | #373d32 |
| `td` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #373d32 |
| `.badge` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #373d32 |
| `summary` | Source Sans 3 | 16px | 400 | 24.8px | normal | #373d32 |
| `label` | Source Sans 3 | 16px | 400 | 24px | normal | #373d32 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.38px | #373d32 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `register` (entry `archival-computing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d | flex · padding 12px 0px · bottom 1px solid #aba68d |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #aba68d · bottom 1px solid #aba68d | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #aba68d · bottom 1px solid #aba68d | grid · 1 × 304px · gap 16px · padding 22px 24px · top 1px solid #aba68d · bottom 1px solid #aba68d |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d | flex · padding 9px 0px 0px · top 1px solid #aba68d |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #aba68d · bottom 1px solid #aba68d | padding 15px · top 1px solid #aba68d · bottom 1px solid #aba68d | padding 15px · top 1px solid #aba68d · bottom 1px solid #aba68d |
| `.system-grid` | block flow | block flow | grid · 1 × 358px · gap 28px |
| `.component-demo` | grid · 2 tracks · gap 30px · padding 24px · top 1px solid #aba68d · bottom 1px solid #aba68d | grid · 1 × 646px · gap 30px · padding 24px 22px · top 1px solid #aba68d · bottom 1px solid #aba68d | padding 22px · top 1px solid #aba68d · bottom 1px solid #aba68d |
| `.reference-index` | flex · padding 20px · top 1px solid #aba68d · bottom 1px solid #aba68d | flex · padding 20px · top 1px solid #aba68d · bottom 1px solid #aba68d | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #aba68d · bottom 1px solid #aba68d |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-archival-computing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 7.5px 10.5px |
| Actions | `Disabled button` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 7.5px 10.5px |
| Selection | `Select` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Source Sans 3 16px · #373d32 on #faf5df · accent-color #655736 |
| Navigation | `Nav button` | Source Sans 3 16px · #ffffff on #655736 · border 1px solid #655736 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Source Sans 3 16px · #ffffff on #655736 · border 1px solid #655736 · padding 7.5px 10.5px |
| Data table | `Table` | Source Sans 3 13.5px · #373d32 |
| Data table | `Header cell` | Source Sans 3 13.5px/700 · #373d32 · border bottom 1px solid #aba68d · padding 10px 6px |
| Data table | `Body cell` | Source Sans 3 13.5px · #373d32 · border bottom 1px solid #aba68d · padding 10px 6px |
| Notification | `Alert panel` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 15px |
| Modal dialog | `Dialog (opened)` | Source Sans 3 16px · #373d32 on #faf5df · border 2px solid #aba68d · padding 28px |
| Progress | `Progress bar` | Source Sans 3 16px · #373d32 · accent-color #655736 |
| Progress | `Range input` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · accent-color #655736 |
| Status indicators | `Badge` | Source Sans 3 16px · #373d32 · border 1px solid #aba68d · padding 4.5px 9px |
| Status indicators | `Status indicator` | Source Sans 3 11.7px · #373d32 |
| Disclosure | `Disclosure` | Source Sans 3 16px · #373d32 · border bottom 1px solid #aba68d · padding 12px 0px |
| Disclosure | `Summary` | Source Sans 3 16px · #373d32 |
| Search | `Search input` | Source Sans 3 16px · #373d32 on #faf5df · border 1px solid #aba68d · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#faf5df`, text `#373d32` | bg `#faf5df`, text `#373d32`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#faf5df`, text `#373d32` | bg `#faf5df`, text `#373d32`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#faf5df`, text `#373d32` | bg `#faf5df`, text `#373d32`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#faf5df`, text `#373d32` | bg `#faf5df`, text `#373d32`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#655736`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#655736`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#655736`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#373d32` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e9e2cd` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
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

Use a change of order to test which labels belong to a work and which describe its place in a particular list.

## Visual grammar

The thick edge on each record aligns the letters above the underlined titles. A finer rule divides the list from the inspector.

## Interaction

Save A, sort by year and check the last row. The inspector clears. Show saved brings the book back to the top.

## Do and do not

| Do | Do not |
|---|---|
| Attach the saved mark to the record. | Store a row number in the reading list. |
| State which order the table is in. | Expect the arrow for the next sort to explain the present one. |
| Distinguish a story’s position from its title. | Cite a filtered result by its position alone. |

## Application translations

- **Pulse** — Systems heads the page with the section number 03.
- **The Daily** — The home computer story changes from 03 to 01 in the Technology selection.
- **Archive** — A language of grids keeps the letter A when a sort by year puts it last.
- **Design System** — In 06 Data table a sentence reports the current order below the sort button.

The Design System page (`showroom/system-archival-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The saved list retains the book but drops its neighbours. Neither sort documents how the collection was assembled.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-archival-computing.html`) render and reset without errors.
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
| Information density | 85 |
| Physical materiality | 35 |
| Visual expressiveness | 25 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Sources

- [US National Archives, Logical Order, A Pension Office Clerk’s Lament, Prologue, Summer 2013](https://www.archives.gov/publications/prologue/2013/summer/poh-logical-order)
- [Society of American Archivists, Dictionary of Archives Terminology, “original order”](https://dictionary.archivists.org/entry/original-order.html)
- [John F. Kennedy Presidential Library and Museum, Walter Sheridan Personal Papers, Series 1](https://jfk.blogs.archives.gov/2025/08/12/collection-opening-walter-sheridan-personal-papers/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
