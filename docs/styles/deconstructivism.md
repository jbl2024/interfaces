# Deconstructivism

**Classification:** Historical reference · 1988 · MoMA architecture exhibition
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-deconstructivism.html` · `showroom/daily-deconstructivism.html` · `showroom/archive-deconstructivism.html` · `showroom/system-deconstructivism.html` (all twelve component categories on one page) · `showroom/component-deconstructivism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.deconstructivism`; canonical composition profile `register` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py deconstructivism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Every other title steps in behind a red line.

There’s a perfectly ordinary bungalow in Frank Gehry’s drawing of his house in Santa Monica. You can trace the ridge of its pitched roof almost from end to end. Try doing the same with the front wall.

## Design tokens

Resolved custom properties on `body.deconstructivism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#dedbd2` | Page background |
| `--fg` | `#21292b` | Primary text and foreground |
| `--surface` | `#f7f2df` | Panel / raised surface |
| `--edge` | `#21292b` | Borders, rules, separators |
| `--accent` | `#a82420` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#dedbd2`, `#21292b`, `#a82420`, `#f7f2df`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Space Grotesk stack, text `#21292b` on `#dedbd2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 90px | 400 | 85.5px | -5.85px | #21292b |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #21292b |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #21292b |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `.metric` | Barlow Condensed | 99px | 700 | 89.1px | -7.92px | #21292b |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #21292b |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #21292b |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #21292b |
| `.summary strong` | Barlow Condensed | 22.5px | 700 | 34.875px | normal | #21292b |
| `.peak` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Space Grotesk stack, text `#21292b` on `#dedbd2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 90px | 400 | 85.5px | -5.85px | #21292b |
| `h2` | Barlow Condensed | 36px | 700 | 41.4px | normal | #21292b |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #21292b |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #21292b |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #21292b |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #21292b |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #21292b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Space Grotesk stack, text `#21292b` on `#dedbd2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 90px | 400 | 85.5px | -5.85px | #21292b |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #21292b |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #21292b |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #21292b |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #21292b |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #21292b |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #21292b |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #21292b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` Space Grotesk stack, text `#21292b` on `#dedbd2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 72px | 700 | 73.44px | -2.88px | #21292b |
| `h2` | Barlow Condensed | 22.5px | 400 | normal | -0.9px | #21292b |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #21292b |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `input` | Space Grotesk | 16px | 400 | 24px | normal | #21292b |
| `select` | Space Grotesk | 16px | 400 | normal | normal | #21292b |
| `table` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #21292b |
| `th` | Space Grotesk | 13.5px | 700 | 20.925px | normal | #21292b |
| `td` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #21292b |
| `.badge` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #21292b |
| `summary` | Space Grotesk | 16px | 400 | 24.8px | normal | #21292b |
| `label` | Space Grotesk | 16px | 400 | 24px | normal | #21292b |
| `.component-number` | monospace | 10.5px | 400 | normal | -0.9px | #21292b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `register` (entry `deconstructivism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b | flex · padding 12px 0px · bottom 12px solid #21292b |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · top 2px solid #21292b · bottom 1px solid #21292b | grid · 2 tracks · gap 16px · padding 25px 0px · top 2px solid #21292b · bottom 1px solid #21292b | grid · 1 × 358px · gap 16px · padding 22px 0px · top 2px solid #21292b · bottom 1px solid #21292b |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b | flex · padding 9px 0px 0px · top 1px solid #21292b |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #21292b · bottom 1px solid #21292b | padding 15px · top 1px solid #21292b · bottom 1px solid #21292b | padding 15px · top 1px solid #21292b · bottom 1px solid #21292b |
| `.system-grid` | grid · 3 tracks · gap 32px | grid · 2 × 338px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px 0px · top 6px solid #21292b | padding 24px 22px · top 6px solid #21292b | padding 22px · top 6px solid #21292b |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #21292b | flex · padding 14px 0px · bottom 1px solid #21292b | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #21292b |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-deconstructivism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 7.5px 10.5px |
| Actions | `Disabled button` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 7.5px 10.5px |
| Selection | `Select` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Space Grotesk 16px · #21292b on #f7f2df · accent-color #a82420 |
| Navigation | `Nav button` | Space Grotesk 16px · #ffffff on #a82420 · border 1px solid #a82420 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Space Grotesk 16px · #ffffff on #a82420 · border 1px solid #a82420 · padding 7.5px 10.5px |
| Data table | `Table` | Space Grotesk 13.5px · #21292b |
| Data table | `Header cell` | Space Grotesk 13.5px/700 · #21292b · border bottom 1px solid #21292b · padding 10px 6px |
| Data table | `Body cell` | Space Grotesk 13.5px · #21292b · border bottom 1px solid #21292b · padding 10px 6px |
| Notification | `Alert panel` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 15px |
| Modal dialog | `Dialog (opened)` | Space Grotesk 16px · #21292b on #f7f2df · border 2px solid #21292b · padding 28px |
| Progress | `Progress bar` | Space Grotesk 16px · #21292b · accent-color #a82420 |
| Progress | `Range input` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · accent-color #a82420 |
| Status indicators | `Badge` | Space Grotesk 16px · #21292b · border 1px solid #21292b · padding 4.5px 9px |
| Status indicators | `Status indicator` | Space Grotesk 11.7px · #21292b |
| Disclosure | `Disclosure` | Space Grotesk 16px · #21292b · border bottom 1px solid #21292b · padding 12px 0px |
| Disclosure | `Summary` | Space Grotesk 16px · #21292b |
| Search | `Search input` | Space Grotesk 16px · #21292b on #f7f2df · border 1px solid #21292b · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#f7f2df`, text `#21292b` | bg `#f7f2df`, text `#21292b`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f7f2df`, text `#21292b` | bg `#f7f2df`, text `#21292b`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f7f2df`, text `#21292b` | bg `#f7f2df`, text `#21292b`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f7f2df`, text `#21292b` | bg `#f7f2df`, text `#21292b`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#a82420`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#a82420`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#a82420`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#21292b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#dedbd2` (light background) — Pulse · The Daily · Archive · Design System.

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

Compare the alternating left edge with the steady right edge. Use a filter to separate position from record identity.

## Visual grammar

A red stroke and extra inset move every second title to the right. The save buttons share a vertical axis.

## Interaction

Open An atlas of signs, search for atlas and open it again. The record keeps its letter F when it moves to the first row.

## Do and do not

| Do | Do not |
|---|---|
| Leave one continuous edge on the list. | Stagger the save buttons as well as the titles. |
| Repeat the letter and title in the inspector. | Read an even row’s red line as a selection mark. |
| Measure the gap to the result on a phone. | Assume the inspector will stay alongside the list. |

## Application translations

- **Pulse** — Systems starts farther in than the temperature below it.
- **The Daily** — The second and fourth headlines sit behind red vertical rules.
- **Archive** — Filtering to one title removes the red edge from An atlas of signs.
- **Design System** — A lowered form keeps Submit one tab stop from the name field.

The Design System page (`showroom/system-deconstructivism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

At phone width the inspector follows every result. The gap below the second title can exceed a thousand pixels.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-deconstructivism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 50 |
| Information density | 70 |
| Physical materiality | 25 |
| Visual expressiveness | 90 |
| Geometric abstraction | 55 |
| Chromatic richness | 50 |

## Sources

- [Philip Johnson and Mark Wigley, Deconstructivist Architecture, MoMA, 1988, p. 24, fig. 2 (PDF)](https://www.moma.org/documents/moma_catalogue_1813_300062863.pdf)
- [Museum of Modern Art, Deconstructivist Architecture, exhibition fact sheet and project list, March 1988 (PDF)](https://www.moma.org/momaorg/shared/pdfs/docs/press_archives/6526/releases/MOMA_1988_0029_29.pdf)
- [Museum of Modern Art, Frank O. Gehry, artist biography](https://www.moma.org/artists/2108-frank-o-gehry)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
