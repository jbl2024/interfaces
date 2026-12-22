# Architectural Brutalism

**Classification:** Design tradition · 1950s–1970s · postwar architecture
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-architectural-brutalism.html` · `showroom/daily-architectural-brutalism.html` · `showroom/archive-architectural-brutalism.html` · `showroom/system-architectural-brutalism.html` (all twelve component categories on one page) · `showroom/component-architectural-brutalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.architectural-brutalism`; canonical composition profile `mass` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py architectural-brutalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The Barbican’s concrete columns and brass handrails as a guide to scale.

At London’s Barbican Centre you can see the marks of the hammers on the concrete columns in the foyers. Reach for the handrail and your fingers meet smooth brass.

## Design tokens

Resolved custom properties on `body.architectural-brutalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#d0cdc3` | Page background |
| `--fg` | `#202421` | Primary text and foreground |
| `--surface` | `#dedbd1` | Panel / raised surface |
| `--edge` | `#5d655e` | Borders, rules, separators |
| `--accent` | `#343c35` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#d0cdc3`, `#202421`, `#343c35`, `#dedbd1`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow Condensed stack, text `#202421` on `#d0cdc3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 99px | 700 | 97.02px | -5.445px | #202421 |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 0.756px | #202421 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `.brand` | Archivo | 23.25px | 700 | 36.0375px | -1.395px | #202421 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `.metric` | Archivo | 60px | 700 | 54px | -4.2px | #202421 |
| `button` | Barlow Condensed | 16px | 700 | 24.8px | normal | #202421 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #202421 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #202421 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #202421 |
| `.summary strong` | Archivo | 22.5px | 700 | 34.875px | normal | #202421 |
| `.peak` | Barlow Condensed | 16px | 400 | 24.8px | normal | #202421 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 99px | 53.76px | 37.5px |

### The Daily

Body: `16px/24.8px` Barlow Condensed stack, text `#202421` on `#d0cdc3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 99px | 700 | 97.02px | -5.445px | #202421 |
| `h2` | Archivo | 51px | 700 | 58.65px | normal | #202421 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `.brand` | Archivo | 23.25px | 700 | 36.0375px | -1.395px | #202421 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `button` | Barlow Condensed | 16px | 700 | 24.8px | normal | #202421 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #202421 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #202421 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #202421 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #202421 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 99px | 53.76px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Barlow Condensed stack, text `#202421` on `#d0cdc3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 99px | 700 | 97.02px | -5.445px | #202421 |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 0.756px | #202421 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `.brand` | Archivo | 23.25px | 700 | 36.0375px | -1.395px | #202421 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `button` | Barlow Condensed | 16px | 700 | 24.8px | normal | #202421 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #202421 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #202421 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #202421 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #202421 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #202421 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 99px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow Condensed stack, text `#202421` on `#d0cdc3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 72px | 700 | 73.44px | -2.88px | #202421 |
| `h2` | Archivo | 17.25px | 700 | 22.425px | -0.345px | #202421 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #202421 |
| `button` | Barlow Condensed | 16px | 700 | 24.8px | normal | #202421 |
| `input` | Barlow Condensed | 16px | 400 | 24px | normal | #202421 |
| `select` | Barlow Condensed | 16px | 400 | normal | normal | #202421 |
| `table` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #202421 |
| `th` | Barlow Condensed | 13.5px | 700 | 20.925px | normal | #202421 |
| `td` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #202421 |
| `.badge` | Barlow Condensed | 16px | 400 | 24.8px | normal | #202421 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #202421 |
| `summary` | Barlow Condensed | 16px | 400 | 24.8px | normal | #202421 |
| `label` | Barlow Condensed | 16px | 400 | 24px | normal | #202421 |
| `.component-number` | monospace | 10.5px | 400 | normal | -0.345px | #202421 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `mass` (entry `architectural-brutalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e | flex · padding 12px 0px · top 20px solid #5d655e · bottom 8px solid #5d655e |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #5d655e | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #5d655e | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #5d655e |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e | flex · padding 9px 0px 0px · top 1px solid #5d655e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #5d655e · bottom 1px solid #5d655e | padding 15px · top 1px solid #5d655e · bottom 1px solid #5d655e | padding 15px · top 1px solid #5d655e · bottom 1px solid #5d655e |
| `.system-grid` | grid · 3 tracks · gap 8px · top 8px solid #5d655e · bottom 8px solid #5d655e | grid · 2 × 328px · gap 24px · top 8px solid #5d655e · bottom 8px solid #5d655e | grid · 1 × 350px · gap 28px · top 8px solid #5d655e · bottom 8px solid #5d655e |
| `.component-demo` | padding 28px | padding 28px 22px | padding 22px |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #5d655e | flex · padding 14px 0px · bottom 1px solid #5d655e | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #5d655e |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-architectural-brutalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow Condensed 16px/700 · #202421 on #dedbd1 · border 3px solid #202421 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow Condensed 16px/700 · #202421 on #dedbd1 · border 3px solid #202421 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow Condensed 16px · #202421 on #dedbd1 · border 1px solid #5d655e · padding 7.5px 10.5px |
| Selection | `Select` | Barlow Condensed 16px · #202421 on #dedbd1 · border 1px solid #5d655e · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow Condensed 16px · #202421 on #dedbd1 · accent-color #343c35 |
| Navigation | `Nav button` | Barlow Condensed 16px/700 · #ffffff on #343c35 · border 3px solid #343c35 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow Condensed 16px/700 · #ffffff on #343c35 · border 3px solid #343c35 · padding 7.5px 10.5px |
| Data table | `Table` | Barlow Condensed 13.5px · #202421 |
| Data table | `Header cell` | Barlow Condensed 13.5px/700 · #202421 · border bottom 1px solid #5d655e · padding 10px 6px |
| Data table | `Body cell` | Barlow Condensed 13.5px · #202421 · border bottom 1px solid #5d655e · padding 10px 6px |
| Notification | `Alert panel` | Barlow Condensed 16px · #202421 on #dedbd1 · border 1px solid #5d655e · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow Condensed 16px · #202421 on #dedbd1 · border 2px solid #5d655e · padding 28px |
| Progress | `Progress bar` | Barlow Condensed 16px · #202421 · accent-color #343c35 |
| Progress | `Range input` | Barlow Condensed 16px · #202421 on #dedbd1 · border 1px solid #5d655e · accent-color #343c35 |
| Status indicators | `Badge` | Barlow Condensed 16px · #202421 · border 1px solid #5d655e · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow Condensed 11.7px · #202421 |
| Disclosure | `Disclosure` | Barlow Condensed 16px · #202421 · border bottom 1px solid #5d655e · padding 12px 0px |
| Disclosure | `Summary` | Barlow Condensed 16px · #202421 |
| Search | `Search input` | Barlow Condensed 16px · #202421 on #dedbd1 · border 1px solid #5d655e · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “Today” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#dedbd1`, text `#202421` | bg `#dedbd1`, text `#202421`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#dedbd1`, text `#202421` | bg `#dedbd1`, text `#202421`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#dedbd1`, text `#202421` | bg `#dedbd1`, text `#202421`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#dedbd1`, text `#202421` | bg `#dedbd1`, text `#202421`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#343c35`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#343c35`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#343c35`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#202421` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#d0cdc3` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 81 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
- **Archive:** 0 of 77 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Distinguish a division between regions from the edge of a control by its weight and length.

## Visual grammar

A continuous grey rule separates the list and the record. Each title has a black border, an underline and space for the focus outline.

## Interaction

Activating a title scrolls the record into view. The keyboard focus remains on the title.

## Do and do not

| Do | Do not |
|---|---|
| Give the register a clear boundary. | Draw every row separator as heavily as the main divide. |
| Fit the title border to the words. | Enclose the author and year in the same button. |
| Leave a gap around the focus outline. | Let the outline merge with the fixed border. |

## Application translations

- **Pulse** — Wide grey divisions separate the services, electricity chart and weather.
- **The Daily** — Save buttons have a border that the headlines lack.
- **Archive** — A heavy divider separates the list of titles from the record inspector.
- **Design System** — Open the dialog and follow the focus outline back to its button.

The Design System page (`showroom/system-architectural-brutalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On small screens the description can scroll into view while the focused title disappears above the viewport.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-architectural-brutalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 98 |
| Ornamentation | 5 |
| Information density | 80 |
| Physical materiality | 65 |
| Visual expressiveness | 60 |
| Geometric abstraction | 80 |
| Chromatic richness | 0 |

## Sources

- [Barbican Living — Hammered concrete finish in the Barbican Estate](https://www.barbicanliving.co.uk/barbican-story/construction/hammered-and-brushed-finish/)
- [Barbican Centre — Barbican Renewal, January–February 2025 public consultation, Foyers](https://www.barbican.org.uk/exhibition-guides/barbican-renewal-jan-feb-2025-public-consultation)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
