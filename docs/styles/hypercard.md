# HyperCard

**Classification:** Interface paradigm · 1987 · Apple HyperCard
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-hypercard.html` · `showroom/daily-hypercard.html` · `showroom/archive-hypercard.html` · `showroom/system-hypercard.html` (all twelve component categories on one page) · `showroom/component-hypercard.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.hypercard`; canonical composition profile `cards` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py hypercard`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Linked cards, stack-based navigation and document-like interaction.

A stack can be read in sequence or entered through an index. This HyperCard study lets the reader switch between those two ways of finding a document.

## Design tokens

Resolved custom properties on `body.hypercard`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#fafafa` | Page background |
| `--fg` | `#181818` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#777777` | Borders, rules, separators |
| `--accent` | `#181818` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'Space Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#fafafa`, `#181818`, `#777777`, `#ffffff`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#181818` on `#fafafa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 62.4px | -2.4px | #181818 |
| `h2` | IBM Plex Sans | 45px | 700 | 51.75px | 3.15px | #181818 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `.brand` | IBM Plex Sans | 19.5px | 700 | normal | normal | #181818 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `.metric` | Space Mono | 99px | 700 | 89.1px | -7.92px | #181818 |
| `button` | Space Mono | 11.25px | 400 | 17.4375px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #181818 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #181818 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #181818 |
| `.summary strong` | Space Mono | 22.5px | 700 | 34.875px | normal | #181818 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |
| `h2` | 45px | 30px | 30px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#181818` on `#fafafa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 62.4px | -2.4px | #181818 |
| `h2` | IBM Plex Sans | 45px | 700 | 51.75px | normal | #181818 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `.brand` | IBM Plex Sans | 19.5px | 700 | normal | normal | #181818 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #181818 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #181818 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #181818 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #181818 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |
| `h2` | 45px | 30px | 30px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#181818` on `#fafafa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 62.4px | -2.4px | #181818 |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #181818 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `.brand` | IBM Plex Sans | 19.5px | 700 | normal | normal | #181818 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #181818 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #181818 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #181818 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #181818 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#181818` on `#fafafa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 72px | 700 | 73.44px | -2.88px | #181818 |
| `h2` | IBM Plex Sans | 16.5px | 700 | 21.45px | 1.32px | #181818 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #181818 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #181818 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #181818 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #181818 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #181818 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #181818 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #181818 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #181818 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #181818 |
| `.component-number` | Space Mono | 10.5px | 400 | normal | 1.32px | #181818 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `cards` (entry `hypercard` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 100% · padding 20px 16px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.bar` | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 100% · padding 20px 16px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.bar` | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 100% · padding 20px 16px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.bar` | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 | flex · padding 10px 16px · bottom 2px solid #181818 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 1160px · padding 28px · top 2px solid #181818 · bottom 2px solid #181818 | max 100% · padding 20px 16px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.panel` | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 |
| `.system-grid` | grid · 2 × 536px · gap 28px | grid · 2 × 342px · gap 24px | grid · 1 × 354px · gap 28px |
| `.component-demo` | padding 24px · top 2px solid #181818 · bottom 2px solid #181818 | padding 24px 22px · top 2px solid #181818 · bottom 2px solid #181818 | padding 22px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.reference-index` | flex · padding 20px · top 2px solid #181818 · bottom 2px solid #181818 | flex · padding 20px · top 2px solid #181818 · bottom 2px solid #181818 | grid · 2 × 167px · gap 16px · padding 16px 0px · top 2px solid #181818 · bottom 2px solid #181818 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-hypercard.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #181818 on #ffffff · border 2px solid #181818 · radius 6px · padding 7.5px 10.5px · shadow #181818 2px 2px 0px 0px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #181818 on #ffffff · border 2px solid #181818 · radius 6px · padding 7.5px 10.5px · shadow #181818 2px 2px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #181818 on #ffffff · border 1px solid #777777 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #181818 on #ffffff · border 1px solid #777777 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #181818 on #ffffff · accent-color #181818 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #181818 · border 2px solid #181818 · radius 6px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #181818 · border 2px solid #181818 · radius 6px · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #181818 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #181818 · border bottom 1px solid #777777 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #181818 · border bottom 1px solid #777777 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #181818 on #ffffff · border 1px solid #777777 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #181818 on #ffffff · border 2px solid #777777 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #181818 · accent-color #181818 |
| Progress | `Range input` | IBM Plex Sans 16px · #181818 on #ffffff · border 1px solid #777777 · accent-color #181818 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #181818 · border 1px solid #777777 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #181818 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #181818 · border bottom 1px solid #777777 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #181818 |
| Search | `Search input` | IBM Plex Sans 16px · #181818 on #ffffff · border 1px solid #777777 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.card-index-btn` “01 · Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `button.card-index-btn` “02 · Systems” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| — | — | No computed change on the probed control in any application. | — |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button.card-index-btn` “01 · Weather” | `#181818` | `#ffffff` | none |
| The Daily | `button.card-index-btn` “01 · A new life for the public” | `#181818` | `#ffffff` | none |
| Archive | `button.card-index-btn` “A · A language of grids” | `#181818` | `#ffffff` | none |
| Design System | `button` “Overview” | `#181818` | `#ffffff` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#181818` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#fafafa` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 93 elements transition, 0 animate.
- **The Daily:** 0 of 42 elements transition, 0 animate.
- **Archive:** 0 of 48 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Browse a stack of related cards. Use linked headings and explicit return actions instead of hidden hotspots.

## Visual grammar

A white stack window with a 2px black frame and hard offset shadow sits on a near-white desktop. Inside, the card count and index use the monospaced data face; the visible card is separated from the index by a dotted rule; commands are rounded rectangles with a 2px shadow that collapses when pressed.

## Interaction

Use linked headings and explicit return actions instead of hidden hotspots. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep the card index and return actions discoverable. | Hide navigation in unlabelled regions of a card. |
| Use linked headings and explicit return actions instead of hidden hotspots. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a three-card stack (Weather, Systems, Energy). Archive is a stack of record cards driven by search, category and sort. The Daily is an edition stack of four full story cards with save actions.

The Design System page (`showroom/system-hypercard.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Card boundaries should not split a continuous text merely to imitate a physical stack.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-hypercard.html`) render and reset without errors.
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
| Information density | 55 |
| Physical materiality | 50 |
| Visual expressiveness | 45 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Sources

- [Computer History Museum — 1987 timeline, Apple HyperCard](https://www.computerhistory.org/timeline/1987/)
- [Wikipedia — HyperCard (reference context)](https://en.wikipedia.org/wiki/HyperCard)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
