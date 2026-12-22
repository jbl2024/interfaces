# Radical Minimalism

**Classification:** Contemporary aesthetic · Reduced interface controls
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-radical-minimalism.html` · `showroom/daily-radical-minimalism.html` · `showroom/archive-radical-minimalism.html` · `showroom/system-radical-minimalism.html` (all twelve component categories on one page) · `showroom/component-radical-minimalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.radical-minimalism`; canonical composition profile `mass` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py radical-minimalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Plain type, underlined actions and a travel notice that folds down to a line.

The train in Northbank is running fifteen minutes late. There’s time to buy a paper and a cup of coffee. Fold up the travel notice and all you know is that the train is late.

## Design tokens

Resolved custom properties on `body.radical-minimalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#242721` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#c4c7bd` | Borders, rules, separators |
| `--accent` | `#404638` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Geist', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#ffffff`, `#242721`, `#404638`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Inter stack, text `#242721` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 55.5px | 400 | 61.05px | -2.22px | #242721 |
| `h2` | Inter | 10.8px | 400 | 16.2px | normal | #242721 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `.brand` | Geist | 15px | 700 | 23.25px | 0.6px | #242721 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `.metric` | Inter | 60px | 400 | 66px | -3.9px | #242721 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `.state` | Inter | 11.7px | 400 | 18.135px | normal | #242721 |
| `.footer` | Inter | 10.8px | 400 | 16.74px | normal | #242721 |
| `.notice` | Inter | 12px | 400 | 18.6px | normal | #242721 |
| `.summary strong` | Geist | 22.5px | 700 | 34.875px | normal | #242721 |
| `.peak` | Inter | 16px | 400 | 24.8px | normal | #242721 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 55.5px | 36px | 37.5px |

### The Daily

Body: `16px/24.8px` Inter stack, text `#242721` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 55.5px | 400 | 61.05px | -2.22px | #242721 |
| `h2` | Geist | 51px | 400 | 58.65px | -2.04px | #242721 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `.brand` | Geist | 15px | 700 | 23.25px | 0.6px | #242721 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `input` | Inter | 11.25px | 400 | 17.4375px | normal | #242721 |
| `select` | Inter | 11.25px | 400 | normal | normal | #242721 |
| `label` | Inter | 11.25px | 400 | 17.4375px | normal | #242721 |
| `.footer` | Inter | 10.8px | 400 | 16.74px | normal | #242721 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 55.5px | 36px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Inter stack, text `#242721` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 55.5px | 400 | 61.05px | -2.22px | #242721 |
| `h2` | Inter | 10.8px | 400 | 16.2px | normal | #242721 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `.brand` | Geist | 15px | 700 | 23.25px | 0.6px | #242721 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `input` | Inter | 11.25px | 400 | 17.4375px | normal | #242721 |
| `select` | Inter | 11.25px | 400 | normal | normal | #242721 |
| `label` | Inter | 11.25px | 400 | 17.4375px | normal | #242721 |
| `.footer` | Inter | 10.8px | 400 | 16.74px | normal | #242721 |
| `.notice` | Inter | 12px | 400 | 18.6px | normal | #242721 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 55.5px | 36px | 37.5px |

### Design System

Body: `16px/24.8px` Inter stack, text `#242721` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 60px | 400 | 61.2px | -2.4px | #242721 |
| `h2` | Geist | 15.75px | 400 | 20.475px | 1.26px | #242721 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #242721 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `input` | Inter | 16px | 400 | 24px | normal | #242721 |
| `select` | Inter | 16px | 400 | normal | normal | #242721 |
| `table` | Inter | 13.5px | 400 | 20.925px | normal | #242721 |
| `th` | Inter | 13.5px | 700 | 20.925px | normal | #242721 |
| `td` | Inter | 13.5px | 400 | 20.925px | normal | #242721 |
| `.badge` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `.state` | Inter | 11.7px | 400 | 18.135px | normal | #242721 |
| `summary` | Inter | 16px | 400 | 24.8px | normal | #242721 |
| `label` | Inter | 16px | 400 | 24px | normal | #242721 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.26px | #242721 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `mass` (entry `radical-minimalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.article-list` | grid · 2 tracks · gap 28px · max 656.094px | grid · 2 tracks · gap 28px · max 656.094px | max 656.094px |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.data-row` | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #c6c9bf | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #c6c9bf | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #c6c9bf |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd | flex · padding 9px 0px 0px · top 1px solid #c4c7bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #c4c7bd · bottom 1px solid #c4c7bd | padding 15px · top 1px solid #c4c7bd · bottom 1px solid #c4c7bd | padding 15px · top 1px solid #c4c7bd · bottom 1px solid #c4c7bd |
| `.system-grid` | max 706.562px | max 706.562px | grid · 1 × 358px · gap 28px · max 706.562px |
| `.component-demo` | padding 32px 0px · top 1px solid #c6c9bf | padding 32px 22px · top 1px solid #c6c9bf | padding 22px 0px · top 1px solid #c6c9bf |
| `.reference-index` | flex · max 503.426px · padding 0px 0px 20px | flex · max 503.426px · padding 0px 0px 20px | grid · 2 × 171px · gap 16px · max 503.426px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-radical-minimalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Inter 16px · #242721 · border bottom 1px solid #404638 · padding 7.5px 0px |
| Actions | `Disabled button` | Inter 16px · #242721 · border bottom 1px solid #404638 · padding 7.5px 0px · opacity 0.55 |
| Form validation | `Text input` | Inter 16px · #242721 on #ffffff · border 1px solid #c4c7bd · padding 7.5px 10.5px |
| Selection | `Select` | Inter 16px · #242721 on #ffffff · border 1px solid #c4c7bd · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Inter 16px · #242721 on #ffffff · accent-color #404638 |
| Navigation | `Nav button` | Inter 16px · #ffffff on #404638 · border bottom 1px solid #404638 · padding 7.5px 0px |
| Navigation | `Pressed nav button` | Inter 16px · #ffffff on #404638 · border bottom 1px solid #404638 · padding 7.5px 0px |
| Data table | `Table` | Inter 13.5px · #242721 |
| Data table | `Header cell` | Inter 13.5px/700 · #242721 · border bottom 1px solid #c4c7bd · padding 10px 6px |
| Data table | `Body cell` | Inter 13.5px · #242721 · border bottom 1px solid #c4c7bd · padding 10px 6px |
| Notification | `Alert panel` | Inter 16px · #242721 on #ffffff · border 1px solid #c4c7bd · padding 15px |
| Modal dialog | `Dialog (opened)` | Inter 16px · #242721 on #ffffff · border 2px solid #c4c7bd · padding 28px |
| Progress | `Progress bar` | Inter 16px · #242721 · accent-color #404638 |
| Progress | `Range input` | Inter 16px · #242721 on #ffffff · border 1px solid #c4c7bd · accent-color #404638 |
| Status indicators | `Badge` | Inter 16px · #242721 · border 1px solid #c4c7bd · padding 4.5px 9px |
| Status indicators | `Status indicator` | Inter 11.7px · #242721 |
| Disclosure | `Disclosure` | Inter 16px · #242721 · border bottom 1px solid #c4c7bd · padding 12px 0px |
| Disclosure | `Summary` | Inter 16px · #242721 |
| Search | `Search input` | Inter 16px · #242721 on #ffffff · border 1px solid #c4c7bd · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `transparent`, text `#242721` | bg `transparent`, text `#242721`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#242721` | bg `transparent`, text `#242721`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#242721` | bg `transparent`, text `#242721`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#242721` | bg `transparent`, text `#242721`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#404638`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#404638`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#404638`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#242721` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#ffffff` (light background) — Pulse · The Daily · Archive · Design System.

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

The collapsed notice still reports a delay. The cost of the shorter view is an extra action to recover the number of minutes.

## Visual grammar

Fine rules divide the three readings. Red marks the delay and a dark fill picks out the selected unit and interval.

## Interaction

Hide travel notice removes the fifteen-minute detail. Show travel notice restores it. The chart and weather remain available throughout.

## Do and do not

| Do | Do not |
|---|---|
| Keep the delay visible when the notice closes. | Hide the only warning behind a generic label. |
| Name the notice in both button states. | Leave a bare arrow where the action used to be. |
| Distinguish the selected interval with a solid fill. | Make readers infer the interval from the height of the bars. |

## Application translations

- **Pulse** — Systems, Energy and Weather run down the page in reverse numerical order.
- **The Daily** — The headline and summary share the column without a drawing between them.
- **Archive** — Underlined titles lead to the record description. A separate action saves each entry.
- **Design System** — Two disclosure headings remain visible when their paragraphs close.

The Design System page (`showroom/system-radical-minimalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The chart separates the warning from the weather. Checking both on a phone means scrolling past the energy readings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-radical-minimalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 0 |
| Information density | 20 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 40 |
| Chromatic richness | 0 |

## Sources

- [Vitsœ — Dieter Rams’s ten principles for good design](https://www.vitsoe.com/us/about/good-design)
- [Design Museum — Dieter Rams and the Braun SK4](https://designmuseum.org/designers/dieter-rams)
- [WHATWG — HTML Standard, §4.11.1, The details element](https://html.spec.whatwg.org/multipage/interactive-elements.html)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
