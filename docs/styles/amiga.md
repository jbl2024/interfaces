# Amiga Workbench

**Classification:** Interface paradigm · 1988 · Workbench 1.3
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-amiga.html` · `showroom/daily-amiga.html` · `showroom/archive-amiga.html` · `showroom/system-amiga.html` (all twelve component categories on one page) · `showroom/component-amiga.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.amiga`; canonical composition profile `workbench` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py amiga`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Striped title bars divide a blue desktop into working windows, with orange highlights for selection.

Open Archive and select a title in the Collection drawer. The list stays in place while the Information window fills with the record’s details. Select another title and only the contents of that window change. This is the organising idea behind our Amiga Workbench study. Each part of a task has a place of its own.

## Design tokens

Resolved custom properties on `body.amiga`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `amiga.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0055aa` | Page background |
| `--fg` | `#ffffff` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#ffffff` | Borders, rules, separators |
| `--accent` | `#ff8800` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#000000` | Text/icon colour on accent fills |
| `--focus` | `#ff8800` | Keyboard focus ring colour |
| `--font` | `'Courier New',monospace` | Body font stack |
| `--font-display` | `'Courier New',monospace` | Display / heading font stack |
| `--font-mono` | `'Courier New',monospace` | Monospace stack |

**Palette:** `#0055aa`, `#ffffff`, `#000000`, `#ff8800`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `17px/24.65px` Courier New stack, text `#ffffff` on `#0055aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier New | 26px | 700 | 28.6px | -0.7px | #ffffff |
| `h2` | Courier New | 16px | 700 | 19.2px | normal | #0055aa |
| `p` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |
| `button` | Courier New | 17px | 700 | 22.1px | normal | #0055aa |
| `table` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |
| `th` | Courier New | 13px | 700 | 18.85px | normal | #ffffff |
| `td` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |
| `summary` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |
| `.footer` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |
| `.notice` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |
| `.peak` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `.notice strong` | Courier New | 14px | 700 | 20.3px | normal | #ff8800 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 26px | 26px | 22px |
| `h2` | 16px | 16px | 15px |
| `p` | 14px | 14px | 11px |
| `button` | 17px | 17px | 15px |
| `.footer` | 13px | 13px | 12px |
| `.peak` | 17px | 17px | 15px |

### The Daily

Body: `17px/24.65px` Courier New stack, text `#ffffff` on `#0055aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier New | 26px | 700 | 28.6px | -0.7px | #ffffff |
| `h2` | Courier New | 16px | 700 | 19.2px | normal | #0055aa |
| `p` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |
| `.kicker` | Courier New | 10.2px | 700 | 14.79px | 0.816px | #ffffff |
| `button` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `input` | Courier New | 11.25px | 500 | 16.3125px | normal | #0055aa |
| `select` | Courier New | 11.25px | 500 | normal | normal | #0055aa |
| `label` | Courier New | 11.25px | 500 | 16.3125px | normal | #ffffff |
| `.footer` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 26px | 26px | 22px |
| `h2` | 16px | 16px | 15px |
| `p` | 14px | 14px | 11px |
| `button` | 17px | 17px | 15px |
| `.footer` | 13px | 13px | 12px |

### Archive

Body: `17px/24.65px` Courier New stack, text `#ffffff` on `#0055aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier New | 26px | 700 | 28.6px | -0.7px | #ffffff |
| `h2` | Courier New | 16px | 700 | 19.2px | normal | #0055aa |
| `p` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |
| `.kicker` | Courier New | 10.2px | 700 | 14.79px | 0.816px | #ffffff |
| `button` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `input` | Courier New | 11.25px | 500 | 16.3125px | normal | #0055aa |
| `select` | Courier New | 11.25px | 500 | normal | normal | #0055aa |
| `label` | Courier New | 11.25px | 500 | 16.3125px | normal | #ffffff |
| `.footer` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |
| `.notice` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 26px | 26px | 22px |
| `h2` | 16px | 16px | 15px |
| `p` | 14px | 14px | 11px |
| `button` | 17px | 17px | 15px |
| `.footer` | 13px | 13px | 12px |
| `.data-row` | 17px | 17px | 15px |

### Design System

Body: `17px/24.65px` Courier New stack, text `#ffffff` on `#0055aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier New | 26px | 700 | 28.6px | -0.7px | #ffffff |
| `h2` | Courier New | 16px | 700 | 19.2px | normal | #0055aa |
| `p` | Courier New | 14px | 500 | 20.3px | normal | #ffffff |
| `button` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `input` | Courier New | 17px | 500 | 25.5px | normal | #ffffff |
| `select` | Courier New | 17px | 500 | normal | normal | #0055aa |
| `table` | Courier New | 13.5px | 500 | 19.575px | normal | #ffffff |
| `th` | Courier New | 13.5px | 700 | 19.575px | normal | #ffffff |
| `td` | Courier New | 13.5px | 500 | 19.575px | normal | #ffffff |
| `.badge` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `.state` | Courier New | 11.7px | 500 | 16.965px | normal | #ffffff |
| `summary` | Courier New | 17px | 500 | 24.65px | normal | #ffffff |
| `label` | Courier New | 17px | 500 | 25.5px | normal | #ffffff |
| `.footer` | Courier New | 13px | 500 | 18.85px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 26px | 26px | 22px |
| `h2` | 16px | 16px | 15px |
| `p` | 14px | 14px | 11px |
| `button` | 17px | 17px | 15px |
| `input` | 17px | 17px | 15px |
| `select` | 17px | 17px | 15px |
| `.badge` | 17px | 17px | 15px |
| `summary` | 17px | 17px | 15px |
| `label` | 17px | 17px | 15px |
| `.footer` | 13px | 13px | 12px |
| `.list li` | 17px | 17px | 15px |

The dedicated `body.amiga` rule uses 17px with 1.45 line height, dropping to 15px at 650px. Courier New is a local substitute for the original Topaz. No webfont is bundled for this style.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `workbench` (entry `amiga` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.footer` | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #ffffff | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #ffffff | grid · 1 × 332px · gap 16px · padding 22px 0px · bottom 1px solid #ffffff |
| `.footer` | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #ffffff · bottom 1px solid #ffffff | padding 15px · top 1px solid #ffffff · bottom 1px solid #ffffff | padding 15px · top 1px solid #ffffff · bottom 1px solid #ffffff |
| `.footer` | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff | flex · padding 12px 0px 0px · top 2px solid #ffffff |
| `.system-grid` | grid · 3 tracks · gap 20px | grid · 2 × 336px · gap 20px | grid · 1 × 332px · gap 20px |
| `.component-demo` | block flow | block flow | block flow |
| `.reference-index` | flex · padding 18px · top 2px solid #111111 · bottom 2px solid #111111 | flex · padding 18px · top 2px solid #111111 · bottom 2px solid #111111 | flex · padding 16px 0px · top 2px solid #111111 · bottom 2px solid #111111 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-amiga.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Courier New 17px/500 · #ffffff on #0055aa · border 2px solid #ffffff · padding 5px 12px |
| Actions | `Disabled button` | Courier New 17px/500 · #ffffff on #0055aa · border 2px solid #ffffff · padding 5px 12px · opacity 0.55 |
| Form validation | `Text input` | Courier New 17px/500 · #ffffff on #ffffff · border 1px solid #ffffff · padding 7.5px 10.5px |
| Selection | `Select` | Courier New 17px/500 · #0055aa on #ffffff · border 1px solid #0055aa · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Courier New 17px/500 · #ffffff on #ffffff · accent-color #ff8800 |
| Navigation | `Nav button` | Courier New 17px/500 · #000000 on #ff8800 · border 2px solid #ff8800 · padding 5px 12px |
| Navigation | `Pressed nav button` | Courier New 17px/500 · #000000 on #ff8800 · border 2px solid #ff8800 · padding 5px 12px |
| Data table | `Table` | Courier New 13.5px/500 · #ffffff |
| Data table | `Header cell` | Courier New 13.5px/700 · #ffffff · border bottom 1px solid #ffffff · padding 10px 6px |
| Data table | `Body cell` | Courier New 13.5px/500 · #ffffff · border bottom 1px solid #ffffff · padding 10px 6px |
| Notification | `Alert panel` | Courier New 17px/500 · #ffffff on #ffffff · border 1px solid #ffffff · padding 15px |
| Modal dialog | `Dialog (opened)` | Courier New 17px/500 · #ffffff on #ffffff · border 2px solid #ffffff · padding 28px |
| Progress | `Progress bar` | Courier New 17px/500 · #ffffff · accent-color #ff8800 |
| Progress | `Range input` | Courier New 17px/500 · #ffffff on #ffffff · border 1px solid #ffffff · accent-color #ff8800 |
| Status indicators | `Badge` | Courier New 17px/500 · #ffffff |
| Status indicators | `Status indicator` | Courier New 11.7px/500 · #ffffff |
| Disclosure | `Disclosure` | Courier New 17px/500 · #ffffff |
| Disclosure | `Summary` | Courier New 17px/500 · #ffffff |
| Search | `Search input` | Courier New 17px/500 · #0055aa on #ffffff · border 1px solid #0055aa · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.toggle` “°C” | `#ff8800` dashed 2px, offset 3px |
| Pulse | `button.toggle` “°F” | `#ff8800` dashed 2px, offset 3px |
| The Daily | `input` “” | `#ff8800` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#ff8800` solid 3px, offset 4px |
| Archive | `input` “” | `#ff8800` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#ff8800` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#ff8800` dashed 2px, offset 4px |
| Design System | `a` “02 Form validation” | `#ff8800` dashed 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.toggle` “°C” | bg `#ffffff`, text `#0055aa`, shadow #ff8800 0px -3px 0px 0px inset | bg `#ffffff`, text `#0055aa`, shadow #ff8800 0px -3px 0px 0px inset, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#0055aa`, text `#ffffff` | bg `#0055aa`, text `#ffffff`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#0055aa`, text `#ffffff` | bg `#0055aa`, text `#ffffff`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#0055aa`, text `#ffffff` | bg `#0055aa`, text `#ffffff`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.toggle` “°C” | bg `#ffffff`, text `#0055aa`, shadow #ff8800 0px -3px 0px 0px inset, marker none |
| Pulse | `button.toggle` “Today” | bg `#ffffff`, text `#0055aa`, shadow #ff8800 0px -3px 0px 0px inset, marker none |
| Design System | `button` “Overview” | bg `#ff8800`, text `#000000`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#ffffff` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#0055aa` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 202 elements transition, 0 animate.
- **The Daily:** 0 of 106 elements transition, 0 animate.
- **Archive:** 0 of 151 elements transition, 0 animate.
- **Design System:** 0 of 325 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Contrasting work areas remain separate. Drawer boundaries explain task ownership, while orange selection distinguishes the control being used.

## Visual grammar

Use blue surroundings, white outlined drawers, compact white title strips and orange selected controls. Keep white text on blue inside the drawers and blue text on white in editable fields.

## Interaction

Drawer names are headings; section commands lead to actual content. Titles open records with a single activation, keyboard focus stays visible, and the complete fixtures remain resettable. The window corners and striped title-bar ornaments are hidden from assistive technology and take no focus.

## Do and do not

| Do | Do not |
|---|---|
| Give each drawer a labelled shortcut to its window. | Simulate disk activity or memory figures as decoration. |
| Pair the orange peak bar with its value in the legend. | Use orange alone to identify a reading. |
| Keep a record’s details in the Information window. | Replace the directory every time someone inspects a record. |

## Application translations

Pulse stacks Weather, Status and Energy. The chart uses twelve shared readings and labels its scale from zero at the bottom to 0.6 kWh for Today or 0.9 kWh for the illustrative week. Archive puts Find and Information above the Collection drawer. The Daily keeps the Reading list above the Edition drawer while a story is open. The Components shortcut targets the outer Design System window, whose numbered index links to each example.

The Design System page (`showroom/system-amiga.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A small palette has to support focus, selection and warning without merging their meanings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-amiga.html`) render and reset without errors.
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
| Ornamentation | 30 |
| Information density | 95 |
| Physical materiality | 45 |
| Visual expressiveness | 40 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Greg Donner — *Workbench Nostalgia*, Release 1.3, 1988 screens and disk labels](https://gregdonner.org/workbench/wb_13.html)
- [AmigaOS manual — Additional Amiga Directories, including the FONTS directory](https://wiki.amigaos.net/wiki/AmigaOS_Manual%3A_AmigaDOS_Additional_Amiga_Directories)
- [Wikipedia — Workbench (AmigaOS), Workbench 1.x](https://en.wikipedia.org/wiki/Workbench_(AmigaOS)#Workbench_1.x)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
