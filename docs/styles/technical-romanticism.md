# Technical Romanticism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-technical-romanticism.html` · `showroom/daily-technical-romanticism.html` · `showroom/archive-technical-romanticism.html` · `showroom/system-technical-romanticism.html` (all twelve component categories on one page) · `showroom/component-technical-romanticism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.technical-romanticism`; canonical composition profile `manual` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py technical-romanticism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Original study using engineering annotations and technical drawing as visual references.

An original Interfaces study. Engineering detail can carry expressive beauty. Fine drafting rules and generous annotation space frame numbered instrument and document sections.

## Design tokens

Resolved custom properties on `body.technical-romanticism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ebead9` | Page background |
| `--fg` | `#264249` | Primary text and foreground |
| `--surface` | `#fcf9e9` | Panel / raised surface |
| `--edge` | `#9aafb0` | Borders, rules, separators |
| `--accent` | `#366a72` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Cormorant Garamond', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#ebead9`, `#264249`, `#366a72`, `#fcf9e9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow Condensed stack, text `#264249` on `#ebead9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Cormorant Garamond | 67.5px | 400 | 76.275px | -2.7px | #264249 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 1.728px | #366a72 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `.brand` | Cormorant Garamond | 28.5px | 400 | normal | normal | #264249 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #264249 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #264249 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #264249 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #264249 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #264249 |
| `.peak` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Barlow Condensed stack, text `#264249` on `#ebead9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Cormorant Garamond | 67.5px | 400 | 76.275px | -2.7px | #264249 |
| `h2` | Cormorant Garamond | 36px | 700 | 41.4px | normal | #264249 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `.brand` | Cormorant Garamond | 28.5px | 400 | normal | normal | #264249 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #264249 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #264249 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #264249 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #264249 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Barlow Condensed stack, text `#264249` on `#ebead9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Cormorant Garamond | 67.5px | 400 | 76.275px | -2.7px | #264249 |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 1.728px | #366a72 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `.brand` | Cormorant Garamond | 28.5px | 400 | normal | normal | #264249 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #264249 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #264249 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #264249 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #264249 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #264249 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow Condensed stack, text `#264249` on `#ebead9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Cormorant Garamond | 72px | 700 | 73.44px | -2.88px | #264249 |
| `h2` | Cormorant Garamond | 18px | 400 | normal | 0.63px | #264249 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #264249 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |
| `input` | Barlow Condensed | 16px | 400 | 24px | normal | #264249 |
| `select` | Barlow Condensed | 16px | 400 | normal | normal | #264249 |
| `table` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #264249 |
| `th` | Barlow Condensed | 13.5px | 700 | 20.925px | normal | #264249 |
| `td` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #264249 |
| `.badge` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #264249 |
| `summary` | Barlow Condensed | 16px | 400 | 24.8px | normal | #264249 |
| `label` | Barlow Condensed | 16px | 400 | 24px | normal | #264249 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 0.63px | #366a72 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `manual` (entry `technical-romanticism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | padding 16px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 | padding 16px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 | padding 16px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 | flex · padding 12px 0px · top 6px double #264249 · bottom 1px solid #9aafb0 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #9aafb0 | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #9aafb0 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #9aafb0 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 | flex · padding 9px 0px 0px · top 1px solid #9aafb0 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 | padding 15px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 | padding 15px · top 1px solid #9aafb0 · bottom 1px solid #9aafb0 |
| `.system-grid` | grid · 2 × 540px · gap 32px | grid · 2 × 328px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 3px double #366a72 · bottom 1px solid #9aafb0 | padding 26px 22px · top 3px double #366a72 · bottom 1px solid #9aafb0 | padding 22px · top 3px double #366a72 · bottom 1px solid #9aafb0 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #9aafb0 | flex · padding 14px 0px · bottom 1px solid #9aafb0 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #9aafb0 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-technical-romanticism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 7.5px 10.5px |
| Selection | `Select` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow Condensed 16px · #264249 on #fcf9e9 · accent-color #366a72 |
| Navigation | `Nav button` | Barlow Condensed 16px · #ffffff on #366a72 · border 1px solid #366a72 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow Condensed 16px · #ffffff on #366a72 · border 1px solid #366a72 · padding 7.5px 10.5px |
| Data table | `Table` | Barlow Condensed 13.5px · #264249 |
| Data table | `Header cell` | Barlow Condensed 13.5px/700 · #264249 · border bottom 1px solid #9aafb0 · padding 10px 6px |
| Data table | `Body cell` | Barlow Condensed 13.5px · #264249 · border bottom 1px solid #9aafb0 · padding 10px 6px |
| Notification | `Alert panel` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 2px solid #9aafb0 · padding 28px |
| Progress | `Progress bar` | Barlow Condensed 16px · #264249 · accent-color #366a72 |
| Progress | `Range input` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · accent-color #366a72 |
| Status indicators | `Badge` | Barlow Condensed 16px · #264249 · border 1px solid #9aafb0 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow Condensed 11.7px · #264249 |
| Disclosure | `Disclosure` | Barlow Condensed 16px · #264249 · border bottom 1px solid #9aafb0 · padding 12px 0px |
| Disclosure | `Summary` | Barlow Condensed 16px · #264249 |
| Search | `Search input` | Barlow Condensed 16px · #264249 on #fcf9e9 · border 1px solid #9aafb0 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#366a72`, text `#ffffff` | bg `#366a72`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fcf9e9`, text `#264249` | bg `#fcf9e9`, text `#264249`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fcf9e9`, text `#264249` | bg `#fcf9e9`, text `#264249`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fcf9e9`, text `#264249` | bg `#fcf9e9`, text `#264249`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#366a72`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#366a72`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#366a72`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#264249` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#ebead9` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 64 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Engineering detail can carry expressive beauty. Diagrams explain existing fixtures rather than inventing mechanisms or specifications.

## Visual grammar

Fine drafting rules and generous annotation space frame numbered instrument and document sections.

## Interaction

Diagrams explain existing fixtures rather than inventing mechanisms or specifications. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use drafting detail to clarify an actual relationship. | Invent mechanisms, specifications or diagrams solely for atmosphere. |
| Diagrams explain existing fixtures rather than inventing mechanisms or specifications. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a numbered reference document with a linked contents rail. Archive proceeds from query to index to record. The Daily places a contents-and-controls margin beside the text.

The Design System page (`showroom/system-technical-romanticism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Fine linework needs to remain subordinate to text and functional boundaries.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-technical-romanticism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 85 |
| Physical materiality | 20 |
| Visual expressiveness | 25 |
| Geometric abstraction | 55 |
| Chromatic richness | 10 |

## Sources

- [MIT Libraries — Engraving the Plates, Diderot’s Encyclopédie](https://libraries.mit.edu/exhibits/diderots-encyclopedia-exhibit-preview/engraving-the-plates/)
- [Wikipedia — Technical writing (reference context)](https://en.wikipedia.org/wiki/Technical_writing)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
