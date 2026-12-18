# Paper Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-paper-computing.html` · `showroom/daily-paper-computing.html` · `showroom/archive-paper-computing.html` · `showroom/system-paper-computing.html` (all twelve component categories on one page) · `showroom/component-paper-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.paper-computing`; canonical composition profile `documents` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py paper-computing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Original study organised around document-like surfaces and print-derived navigation.

An original Interfaces study. Software as a collection of documents. Paper-like sheets and a narrow shared command rail distinguish files from controls.

## Design tokens

Resolved custom properties on `body.paper-computing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#d7d0bc` | Page background |
| `--fg` | `#3a382e` | Primary text and foreground |
| `--surface` | `#fff8e7` | Panel / raised surface |
| `--edge` | `#9d947d` | Borders, rules, separators |
| `--accent` | `#69563d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Literata', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#d7d0bc`, `#3a382e`, `#69563d`, `#fff8e7`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#3a382e` on `#d7d0bc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 67.5px | 400 | 74.25px | -2.7px | #3a382e |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #3a382e |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `.brand` | Literata | 28.5px | 400 | normal | normal | #3a382e |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `.metric` | Literata | 99px | 700 | 89.1px | -7.92px | #3a382e |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #3a382e |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #3a382e |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #3a382e |
| `.summary strong` | Literata | 22.5px | 700 | 34.875px | normal | #3a382e |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#3a382e` on `#d7d0bc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 67.5px | 400 | 74.25px | -2.7px | #3a382e |
| `h2` | Literata | 36px | 700 | 41.4px | normal | #3a382e |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `.brand` | Literata | 28.5px | 400 | normal | normal | #3a382e |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #3a382e |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #3a382e |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #3a382e |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #3a382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#3a382e` on `#d7d0bc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 67.5px | 400 | 74.25px | -2.7px | #3a382e |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #3a382e |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `.brand` | Literata | 28.5px | 400 | normal | normal | #3a382e |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #3a382e |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #3a382e |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #3a382e |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #3a382e |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #3a382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#3a382e` on `#d7d0bc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 72px | 700 | 73.44px | -2.88px | #3a382e |
| `h2` | Literata | 18px | 400 | normal | 1.44px | #3a382e |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #3a382e |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #3a382e |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #3a382e |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #3a382e |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #3a382e |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #3a382e |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #3a382e |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #3a382e |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #3a382e |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.44px | #3a382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `documents` (entry `paper-computing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d |
| `.article-list` | grid · 2 × 574px · gap 24px | grid · 2 × 338px · gap 24px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d | flex · padding 12px 0px · bottom 1px solid #9d947d |
| `.data-row` | padding 18px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d | padding 18px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d | padding 18px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d | flex · padding 9px 0px 0px · top 1px solid #9d947d |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #9d947d · bottom 1px solid #9d947d | padding 15px · top 1px solid #9d947d · bottom 1px solid #9d947d | padding 15px · top 1px solid #9d947d · bottom 1px solid #9d947d |
| `.system-grid` | grid · 3 × 372px · gap 28px | grid · 2 × 338px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d | padding 26px 22px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d | padding 22px · top 6px solid #d1c6a9 · bottom 1px solid #9d947d |
| `.reference-index` | flex · padding 20px · top 1px solid #9d947d · bottom 1px solid #9d947d | flex · padding 20px · top 1px solid #9d947d · bottom 1px solid #9d947d | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #9d947d · bottom 1px solid #9d947d |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-paper-computing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #3a382e on #fff8e7 · accent-color #69563d |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #69563d · border 1px solid #69563d · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #69563d · border 1px solid #69563d · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #3a382e |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #3a382e · border bottom 1px solid #9d947d · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #3a382e · border bottom 1px solid #9d947d · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 2px solid #9d947d · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #3a382e · accent-color #69563d |
| Progress | `Range input` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · accent-color #69563d |
| Status indicators | `Badge` | IBM Plex Sans 16px · #3a382e · border 1px solid #9d947d · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #3a382e |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #3a382e · border bottom 1px solid #9d947d · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #3a382e |
| Search | `Search input` | IBM Plex Sans 16px · #3a382e on #fff8e7 · border 1px solid #9d947d · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#69563d`, text `#ffffff` | bg `#69563d`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fff8e7`, text `#3a382e` | bg `#fff8e7`, text `#3a382e`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fff8e7`, text `#3a382e` | bg `#fff8e7`, text `#3a382e`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fff8e7`, text `#3a382e` | bg `#fff8e7`, text `#3a382e`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#69563d`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#69563d`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#69563d`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#3a382e` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#d7d0bc` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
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

Software as a collection of documents. Do not force dragging, paper page sizes or other physical limitations.

## Visual grammar

Paper-like sheets and a narrow shared command rail distinguish files from controls.

## Interaction

Do not force dragging, paper page sizes or other physical limitations. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep common commands separate from the document field. | Require dragging or fake page sizes to work with records. |
| Do not force dragging, paper page sizes or other physical limitations. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse becomes a set of labelled sheets with shared contents. Archive separates selectable documents from a reading pane. The Daily treats the edition as a collection of document objects.

The Design System page (`showroom/system-paper-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A sheet metaphor can become cumbersome if every piece of metadata becomes another document.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-paper-computing.html`) render and reset without errors.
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
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 60 |
| Visual expressiveness | 35 |
| Geometric abstraction | 75 |
| Chromatic richness | 5 |

## Sources

- [Microsoft Research — Abigail Sellen and Richard Harper, The Myth of the Paperless Office](https://www.microsoft.com/en-us/research/publication/myth-paperless-office/)
- [Kenton O’Hara and Abigail Sellen — A comparison of reading on-line and paper documents, CHI 1997](https://www.microsoft.com/en-us/research/publication/a-comparison-of-reading-on-line-and-paper-documents/)
- [Wikipedia — Book design (reference context)](https://en.wikipedia.org/wiki/Book_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
