# Academic Publishing

**Classification:** Design tradition · Scholarly books and journals
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-academic.html` · `showroom/daily-academic.html` · `showroom/archive-academic.html` · `showroom/system-academic.html` (all twelve component categories on one page) · `showroom/component-academic.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.academic`; canonical composition profile `marginalia` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py academic`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Numbered entries and marginal notes for readers moving between a text and its index.

Which copy of Hilary Mantel’s Wolf Hall have you got? The Booker Prizes website gives 30 April 2009. In the Modern Language Association’s example of a book by one author the date is 2010. Read back a word or two in each entry and you’ll find two publishers, 4th Estate and Picador.

## Design tokens

Resolved custom properties on `body.academic`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f8f6ec` | Page background |
| `--fg` | `#282824` | Primary text and foreground |
| `--surface` | `#f8f6ec` | Panel / raised surface |
| `--edge` | `#b9b8ab` | Borders, rules, separators |
| `--accent` | `#4b4d40` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Source Serif 4', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#f8f6ec`, `#282824`, `#4b4d40`, `#f8f6ec`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Source Sans 3 stack, text `#282824` on `#f8f6ec`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Serif 4 | 63px | 400 | 70.56px | -2.205px | #282824 |
| `h2` | Source Serif 4 | 12px | 700 | normal | normal | #282824 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `.brand` | Source Serif 4 | 27px | 400 | normal | normal | #282824 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `.metric` | Source Serif 4 | 97.5px | 400 | 87.75px | -7.8px | #282824 |
| `button` | Source Serif 4 | 16.5px | 400 | 25.575px | normal | #ffffff |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #282824 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #282824 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #282824 |
| `.summary strong` | Source Serif 4 | 22.5px | 700 | 34.875px | normal | #282824 |
| `.peak` | Source Serif 4 | 16.5px | 400 | 25.575px | normal | #282824 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 39px | 37.5px |
| `.metric` | 97.5px | 60px | 60px |

### The Daily

Body: `16px/24.8px` Source Sans 3 stack, text `#282824` on `#f8f6ec`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Serif 4 | 63px | 400 | 70.56px | -2.205px | #282824 |
| `h2` | Source Serif 4 | 40.5px | 400 | 48.6px | normal | #282824 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `.brand` | Source Serif 4 | 27px | 400 | normal | normal | #282824 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `button` | Source Sans 3 | 12px | 400 | 18.6px | normal | #282824 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #282824 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #282824 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #282824 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #282824 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 39px | 37.5px |
| `h2` | 40.5px | 27px | 28.5px |

### Archive

Body: `16px/24.8px` Source Sans 3 stack, text `#282824` on `#f8f6ec`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Serif 4 | 63px | 400 | 70.56px | -2.205px | #282824 |
| `h2` | Source Serif 4 | 12px | 700 | normal | normal | #282824 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `.brand` | Source Serif 4 | 27px | 400 | normal | normal | #282824 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #282824 |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #282824 |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #282824 |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #282824 |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #282824 |
| `.notice` | Source Sans 3 | 12px | 400 | 18.6px | normal | #282824 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 39px | 37.5px |

### Design System

Body: `16px/24.8px` Source Sans 3 stack, text `#282824` on `#f8f6ec`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Source Serif 4 | 72px | 400 | 73.44px | -2.88px | #282824 |
| `h2` | Source Serif 4 | 18px | 400 | normal | 1.44px | #282824 |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #282824 |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #282824 |
| `input` | Source Sans 3 | 16px | 400 | 24px | normal | #282824 |
| `select` | Source Sans 3 | 16px | 400 | normal | normal | #282824 |
| `table` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #282824 |
| `th` | Source Sans 3 | 13.5px | 700 | 20.925px | normal | #282824 |
| `td` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #282824 |
| `.badge` | Source Sans 3 | 16px | 400 | 24.8px | normal | #282824 |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #282824 |
| `summary` | Source Sans 3 | 16px | 400 | 24.8px | normal | #282824 |
| `label` | Source Sans 3 | 16px | 400 | 24px | normal | #282824 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.44px | #282824 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `marginalia` (entry `academic` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab | flex · padding 12px 0px · bottom 1px solid #b9b8ab |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #b9bcae | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #b9bcae | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #b9bcae |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab | flex · padding 9px 0px 0px · top 1px solid #b9b8ab |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b9b8ab · bottom 1px solid #b9b8ab | padding 15px · top 1px solid #b9b8ab · bottom 1px solid #b9b8ab | padding 15px · top 1px solid #b9b8ab · bottom 1px solid #b9b8ab |
| `.system-grid` | block flow | block flow | grid · 1 × 358px · gap 28px |
| `.component-demo` | grid · 2 tracks · gap 32px · padding 28px 0px · top 1px solid #b9bcae | grid · 1 × 636px · gap 32px · padding 28px 22px · top 1px solid #b9bcae | padding 22px 0px · top 1px solid #b9bcae |
| `.reference-index` | padding 18px 0px · top 3px double #8e9383 · bottom 1px solid #b9b8ab | padding 18px 0px · top 3px double #8e9383 · bottom 1px solid #b9b8ab | grid · 2 × 171px · gap 16px · padding 16px 0px · top 3px double #8e9383 · bottom 1px solid #b9b8ab |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-academic.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 7.5px 10.5px |
| Actions | `Disabled button` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 7.5px 10.5px |
| Selection | `Select` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Source Sans 3 16px · #282824 on #f8f6ec · accent-color #4b4d40 |
| Navigation | `Nav button` | Source Sans 3 16px · #ffffff on #4b4d40 · border 1px solid #4b4d40 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Source Sans 3 16px · #ffffff on #4b4d40 · border 1px solid #4b4d40 · padding 7.5px 10.5px |
| Data table | `Table` | Source Sans 3 13.5px · #282824 |
| Data table | `Header cell` | Source Sans 3 13.5px/700 · #282824 · border bottom 1px solid #b9b8ab · padding 10px 6px |
| Data table | `Body cell` | Source Sans 3 13.5px · #282824 · border bottom 1px solid #b9b8ab · padding 10px 6px |
| Notification | `Alert panel` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 15px |
| Modal dialog | `Dialog (opened)` | Source Sans 3 16px · #282824 on #f8f6ec · border 2px solid #b9b8ab · padding 28px |
| Progress | `Progress bar` | Source Sans 3 16px · #282824 · accent-color #4b4d40 |
| Progress | `Range input` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · accent-color #4b4d40 |
| Status indicators | `Badge` | Source Sans 3 16px · #282824 · border 1px solid #b9b8ab · padding 4.5px 9px |
| Status indicators | `Status indicator` | Source Sans 3 11.7px · #282824 |
| Disclosure | `Disclosure` | Source Sans 3 16px · #282824 · border bottom 1px solid #b9b8ab · padding 12px 0px |
| Disclosure | `Summary` | Source Sans 3 16px · #282824 |
| Search | `Search input` | Source Sans 3 16px · #282824 on #f8f6ec · border 1px solid #b9b8ab · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#4b4d40`, text `#ffffff` | bg `#4b4d40`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f8f6ec`, text `#282824` | bg `#f8f6ec`, text `#282824`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f8f6ec`, text `#282824` | bg `#f8f6ec`, text `#282824`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f8f6ec`, text `#282824` | bg `#f8f6ec`, text `#282824`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#4b4d40`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#4b4d40`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#4b4d40`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#282824` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f8f6ec` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 90 elements transition, 0 animate.
- **The Daily:** 0 of 64 elements transition, 0 animate.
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

A short reference has to lead to the right entry. The numbered links in the margin repeat the numbers above the headlines.

## Visual grammar

Small labels set off the author and year beneath each serif title. A vertical rule divides the desktop list from the record inspector.

## Interaction

Choose 02 in the newspaper index to jump to the journal story. In Archive the underlined title opens a description of the work.

## Do and do not

| Do | Do not |
|---|---|
| Repeat the index number above the byline. | Leave the reader to match long headlines by eye alone. |
| Keep the year beside the author as the list narrows. | Hide the date in the inspector. |
| Identify the category in the filter menu. | Treat a subject heading as evidence of a publisher. |

## Application translations

- **Pulse** — The rail notice moves from the right margin to a place below the chart.
- **The Daily** — The contents list moves above the stories on a phone. The numbers still match.
- **Archive** — The entry and inspector both give E. Martin, 1974 and the subject of the work.
- **Design System** — Sort the two rows by year to put Atlas above Index.

The Design System page (`showroom/system-academic.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

These fictional entries omit the publisher. A title, author and date can leave the edition in doubt.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-academic.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 10 |
| Information density | 90 |
| Physical materiality | 15 |
| Visual expressiveness | 30 |
| Geometric abstraction | 40 |
| Chromatic richness | 0 |

## Sources

- [MLA Style Center — Citations by Format, Books](https://style.mla.org/works-cited/citations-by-format/)
- [The Booker Prizes — Wolf Hall by Hilary Mantel](https://thebookerprizes.com/the-booker-library/books/wolf-hall)
- [MLA Style Center — In-Text Citations, An Overview](https://style.mla.org/in-text-citations-overview/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
