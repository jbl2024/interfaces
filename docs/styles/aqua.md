# Apple Aqua

**Classification:** Interface paradigm · 2001 · Mac OS X release with Aqua
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-aqua.html` · `showroom/daily-aqua.html` · `showroom/archive-aqua.html` · `showroom/system-aqua.html` (all twelve component categories on one page) · `showroom/component-aqua.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.aqua`; canonical composition profile `inspector` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py aqua`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Glossy controls, layered translucent surfaces and early Mac OS X styling.

A contemporary software interpretation. Controls sit above the document. Pinstriped framing and glossy blue buttons surround a clean white content well.

## Design tokens

Resolved custom properties on `body.aqua`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `aqua.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#dfe5ec` | Page background |
| `--fg` | `#202020` | Primary text and foreground |
| `--surface` | `#f9f9f9` | Panel / raised surface |
| `--edge` | `#aaa` | Borders, rules, separators |
| `--accent` | `#146ad3` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#1c6dcc` | Keyboard focus ring colour |
| `--font` | `'Lucida Grande','Lucida Sans Unicode','Lucida Sans',Verdana,Arial,sans-serif` | Body font stack |
| `--font-display` | `'Lucida Grande','Lucida Sans Unicode','Lucida Sans',Verdana,Arial,sans-serif` | Display / heading font stack |
| `--blue` | `#146ad3` | Style-specific token |
| `--line` | `#aaa` | Style-specific token |
| `--stripe` | `repeating-linear-gradient(0deg,#f7f7f7 0px,#f7f7f7 2px,#e6e6e6 2px,#e6e6e6 3px,#f1f1f1 3px,#f1f1f1 4px)` | Style-specific token |
| `--text` | `#202020` | Style-specific token |

**Palette:** `#3569ae`, `#202020`, `#146ad3`, `#f7f7f7`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `13px/18.85px` Lucida Grande stack, text `#202020` on `#3569ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lucida Grande | 13px | 700 | 15.6px | normal | #222222 |
| `h2` | Lucida Grande | 13px | 700 | 16.9px | normal | #202020 |
| `p` | Lucida Grande | 12px | 400 | 17.4px | normal | #444444 |
| `button` | Lucida Grande | 13px | 400 | 18.85px | normal | #6b1511 |
| `input` | Lucida Grande | 12px | 400 | 17.4px | normal | #202020 |
| `table` | Lucida Grande | 11px | 400 | 15.95px | normal | #202020 |
| `th` | Lucida Grande | 11px | 700 | 15.95px | normal | #202020 |
| `td` | Lucida Grande | 11px | 400 | 15.95px | normal | #202020 |
| `summary` | Lucida Grande | 11px | 400 | 15.95px | normal | #333333 |
| `label` | Lucida Grande | 12px | 400 | 17.4px | normal | #202020 |
| `.footer` | Lucida Grande | 10.8px | 400 | 15.66px | normal | #202020 |
| `.notice` | Lucida Grande | 12px | 400 | 17.4px | normal | #202020 |
| `.summary strong` | Lucida Grande | 15px | 700 | 21.75px | normal | #134e93 |
| `.peak` | Lucida Grande | 12px | 400 | 17.4px | normal | #202020 |
| `.notice strong` | Lucida Grande | 12px | 700 | 17.4px | normal | #202020 |

### The Daily

Body: `13px/18.85px` Lucida Grande stack, text `#202020` on `#3569ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lucida Grande | 24px | 600 | 28.8px | -0.72px | #202020 |
| `h2` | Lucida Grande | 36px | 700 | 41.4px | normal | #202020 |
| `p` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `.brand` | Lucida Grande | 23.25px | 700 | 33.7125px | -1.395px | #202020 |
| `.kicker` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `button` | Lucida Grande | 13px | 400 | 18.85px | normal | #6b1511 |
| `input` | Lucida Grande | 11.25px | 400 | 16.3125px | normal | #202020 |
| `select` | Lucida Grande | 11.25px | 400 | normal | normal | #202020 |
| `label` | Lucida Grande | 11.25px | 400 | 16.3125px | normal | #202020 |
| `.footer` | Lucida Grande | 10.8px | 400 | 15.66px | normal | #202020 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `13px/18.85px` Lucida Grande stack, text `#202020` on `#3569ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lucida Grande | 24px | 600 | 28.8px | -0.72px | #202020 |
| `h2` | Lucida Grande | 10.8px | 700 | 16.2px | normal | #202020 |
| `p` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `.brand` | Lucida Grande | 23.25px | 700 | 33.7125px | -1.395px | #202020 |
| `.kicker` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `button` | Lucida Grande | 13px | 400 | 18.85px | normal | #6b1511 |
| `input` | Lucida Grande | 11.25px | 400 | 16.3125px | normal | #202020 |
| `select` | Lucida Grande | 11.25px | 400 | normal | normal | #202020 |
| `label` | Lucida Grande | 11.25px | 400 | 16.3125px | normal | #202020 |
| `.footer` | Lucida Grande | 10.8px | 400 | 15.66px | normal | #202020 |
| `.notice` | Lucida Grande | 12px | 400 | 17.4px | normal | #202020 |

### Design System

Body: `13px/18.85px` Lucida Grande stack, text `#202020` on `#3569ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lucida Grande | 24px | 600 | 28.8px | -0.72px | #202020 |
| `h2` | Lucida Grande | 13.5px | 600 | 17.55px | normal | #202020 |
| `p` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `.kicker` | Lucida Grande | 10.2px | 700 | 14.79px | 0.816px | #202020 |
| `button` | Lucida Grande | 13px | 400 | 18.85px | normal | #6b1511 |
| `input` | Lucida Grande | 13px | 400 | 19.5px | normal | #202020 |
| `select` | Lucida Grande | 13px | 400 | normal | normal | #202020 |
| `table` | Lucida Grande | 13.5px | 400 | 19.575px | normal | #202020 |
| `th` | Lucida Grande | 13.5px | 700 | 19.575px | normal | #202020 |
| `td` | Lucida Grande | 13.5px | 400 | 19.575px | normal | #202020 |
| `.badge` | Lucida Grande | 13px | 400 | 18.85px | normal | #202020 |
| `.state` | Lucida Grande | 11.7px | 400 | 16.965px | normal | #202020 |
| `summary` | Lucida Grande | 13px | 400 | 18.85px | normal | #202020 |
| `label` | Lucida Grande | 13px | 400 | 19.5px | normal | #202020 |
| `.component-number` | monospace | 10.5px | 400 | normal | normal | #202020 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `inspector` (entry `aqua` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | max 31px · top 1px solid #4388c9 | max 31px · top 1px solid #4388c9 | max 31px · top 1px solid #4388c9 |
| `.date` | block flow | block flow | block flow |
| `.energy` | block flow | block flow | block flow |
| `.footer` | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 12px 15px · top 1px solid #b4b4b4 |
| `.summary` | flex · padding 0px 0px 12px | flex · padding 0px 0px 12px | flex · padding 0px 0px 12px |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 12px 15px · top 1px solid #b4b4b4 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | flex · padding 14px · top 1px solid #8d9bac · bottom 1px solid #8d9bac |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #aaaaaa | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #aaaaaa | grid · 1 × 334px · gap 16px · padding 22px 0px · bottom 1px solid #aaaaaa |
| `.footer` | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 11px 22px · top 1px solid #b4b4b4 | flex · padding 12px 15px · top 1px solid #b4b4b4 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #aaaaaa · bottom 1px solid #aaaaaa | padding 15px · top 1px solid #aaaaaa · bottom 1px solid #aaaaaa | padding 15px · top 1px solid #aaaaaa · bottom 1px solid #aaaaaa |
| `.system-grid` | grid · 3 tracks · gap 14px | grid · 2 × 340px · gap 14px | grid · 1 × 352px · gap 14px |
| `.component-demo` | padding 24px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | padding 24px 22px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | padding 22px · top 1px solid #8d9bac · bottom 1px solid #8d9bac |
| `.reference-index` | flex · padding 18px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | flex · padding 18px · top 1px solid #8d9bac · bottom 1px solid #8d9bac | grid · 2 × 167px · gap 16px · padding 16px 0px · top 1px solid #8d9bac · bottom 1px solid #8d9bac |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-aqua.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Lucida Grande 13px · #122c46 · image linear-gradient(rgb(248, 255, 255), rgb(146, 190, 231) 48%, rgb(86, 151, 209) 50%, rgb(… · border 1px solid #527da8 · radius 20px · padding 7.5px 10.5px · shadow #ffffff 0px 1px 0px 0px inset |
| Actions | `Disabled button` | Lucida Grande 13px · #122c46 · image linear-gradient(rgb(248, 255, 255), rgb(146, 190, 231) 48%, rgb(86, 151, 209) 50%, rgb(… · border 1px solid #527da8 · radius 20px · padding 7.5px 10.5px · shadow #ffffff 0px 1px 0px 0px inset · opacity 0.55 |
| Form validation | `Text input` | Lucida Grande 13px · #202020 on #f9f9f9 · border 1px solid #aaaaaa · padding 7.5px 10.5px |
| Selection | `Select` | Lucida Grande 13px · #202020 on #f9f9f9 · border 1px solid #aaaaaa · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Lucida Grande 13px · #202020 on #f9f9f9 · accent-color #146ad3 |
| Navigation | `Nav button` | Lucida Grande 13px · #ffffff on #146ad3 · border 1px solid #146ad3 · radius 20px · padding 7.5px 10.5px · shadow #ffffff 0px 1px 0px 0px inset |
| Navigation | `Pressed nav button` | Lucida Grande 13px · #ffffff on #146ad3 · border 1px solid #146ad3 · radius 20px · padding 7.5px 10.5px · shadow #ffffff 0px 1px 0px 0px inset |
| Data table | `Table` | Lucida Grande 13.5px · #202020 |
| Data table | `Header cell` | Lucida Grande 13.5px/700 · #202020 · border bottom 1px solid #aaaaaa · padding 10px 6px |
| Data table | `Body cell` | Lucida Grande 13.5px · #202020 · border bottom 1px solid #aaaaaa · padding 10px 6px |
| Notification | `Alert panel` | Lucida Grande 13px · #202020 on #f9f9f9 · border 1px solid #aaaaaa · padding 15px |
| Modal dialog | `Dialog (opened)` | Lucida Grande 13px · #202020 on #f9f9f9 · border 2px solid #aaaaaa · padding 28px |
| Progress | `Progress bar` | Lucida Grande 13px · #202020 · accent-color #146ad3 |
| Progress | `Range input` | Lucida Grande 13px · #202020 on #f9f9f9 · border 1px solid #aaaaaa · accent-color #146ad3 |
| Status indicators | `Badge` | Lucida Grande 13px · #202020 · border 1px solid #aaaaaa · padding 4.5px 9px |
| Status indicators | `Status indicator` | Lucida Grande 11.7px · #202020 |
| Disclosure | `Disclosure` | Lucida Grande 13px · #202020 · border bottom 1px solid #aaaaaa · padding 12px 0px |
| Disclosure | `Summary` | Lucida Grande 13px · #202020 |
| Search | `Search input` | Lucida Grande 13px · #202020 on #f9f9f9 · border 1px solid #aaaaaa · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.light close` “×” | `#154f98` solid 3px, offset 2px |
| Pulse | `button.light min` “−” | `#154f98` solid 3px, offset 2px |
| The Daily | `button.light close` “×” | `#154f98` solid 3px, offset 2px |
| The Daily | `button.light min` “−” | `#154f98` solid 3px, offset 2px |
| Archive | `button.light close` “×” | `#154f98` solid 3px, offset 2px |
| Archive | `button.light min` “−” | `#154f98` solid 3px, offset 2px |
| Design System | `button.light close` “×” | `#154f98` solid 3px, offset 2px |
| Design System | `button.light min` “−” | `#154f98` solid 3px, offset 2px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.light close` “×” | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)… | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)…, filter brightness(0.93) |
| The Daily | `button.light close` “×” | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)… | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)…, filter brightness(0.93) |
| Archive | `button.light close` “×” | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)… | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)…, filter brightness(0.93) |
| Design System | `button.light close` “×” | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)… | bg `transparent`, text `#6b1511`, shadow rgba(255, 255, 255, 0.6) 0px 1px 2px 0px inset, rgba(0, 0, 0, 0.133…, image radial-gradient(at 50% 80%, rgb(255, 193, 183) 0%, rgba(0, 0, 0, 0)…, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.tab` “Today” | bg `transparent`, text `#102b46`, shadow #ffffff 0px 1px 2px 0px inset, rgba(255, 255, 255, 0.467) 0px -1px …, image linear-gradient(rgb(244, 252, 255) 0%, rgb(194, 230, 255) 20%, rgb(…, marker none |
| Design System | `button` “Overview” | bg `#146ad3`, text `#ffffff`, shadow #ffffff 0px 1px 0px 0px inset, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#122c46` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#3569ae` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 263 elements transition, 0 animate.
- **The Daily:** 0 of 88 elements transition, 0 animate.
- **Archive:** 0 of 112 elements transition, 0 animate.
- **Design System:** 0 of 186 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Controls sit above the document. Apply the glossy treatment to controls, not long text.

## Visual grammar

Pinstriped framing and glossy blue buttons surround a clean white content well.

## Interaction

Apply the glossy treatment to controls, not long text. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use gloss to distinguish a manipulable control from a document. | Apply shiny material treatment to every paragraph container. |
| Apply the glossy treatment to controls, not long text. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse uses a pinstriped household window with a weather group, tabbed energy pane and service register on a blue desktop. Archive separates document objects from inspection. The Daily places selection in a command area beside a reading window.

The Design System page (`showroom/system-aqua.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Gradients do not replace explicit focus and pressed states.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-aqua.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 50 |
| Information density | 70 |
| Physical materiality | 60 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 30 |

## Sources

- [Wikipedia — Aqua (user interface) (reference context)](https://en.wikipedia.org/wiki/Aqua_(user_interface))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
