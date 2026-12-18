# Dark Industrial

**Classification:** Contemporary aesthetic · Industrial control panels
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-dark-industrial.html` · `showroom/daily-dark-industrial.html` · `showroom/archive-dark-industrial.html` · `showroom/system-dark-industrial.html` (all twelve component categories on one page) · `showroom/component-dark-industrial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.dark-industrial`; canonical composition profile `services` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py dark-industrial`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Dark technical workspaces, compact controls and clearly separated operational states.

A contemporary software interpretation. Dense operations need clear boundaries. Dark service bays, fine steel rules and a single warning accent support grouped operations.

## Design tokens

Resolved custom properties on `body.dark-industrial`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#202a2d` | Page background |
| `--fg` | `#e4e6d3` | Primary text and foreground |
| `--surface` | `#2b373a` | Panel / raised surface |
| `--edge` | `#697e7c` | Borders, rules, separators |
| `--accent` | `#e9b45c` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#202a2d`, `#e4e6d3`, `#e9b45c`, `#2b373a`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#e4e6d3` on `#202a2d`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 72px | 600 | 72px | 2.16px | #e4e6d3 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #e4e6d3 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `.brand` | IBM Plex Sans Condensed | 19.5px | 700 | 30.225px | 2.535px | #e4e6d3 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `.metric` | IBM Plex Mono | 105px | 500 | 94.5px | -6.3px | #e4e6d3 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `.state` | IBM Plex Sans Condensed | 11.7px | 400 | 18.135px | normal | #e4e6d3 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #e4e6d3 |
| `.notice` | IBM Plex Sans Condensed | 12px | 400 | 18.6px | normal | #e4e6d3 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #e4e6d3 |
| `.peak` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42.24px | 37.5px |
| `.metric` | 105px | 67.5px | 67.5px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#e4e6d3` on `#202a2d`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 72px | 600 | 72px | 2.16px | #e4e6d3 |
| `h2` | IBM Plex Sans Condensed | 51px | 700 | 58.65px | normal | #e4e6d3 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `.brand` | IBM Plex Sans Condensed | 19.5px | 700 | 30.225px | 2.535px | #e4e6d3 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `input` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #e4e6d3 |
| `select` | IBM Plex Sans Condensed | 11.25px | 400 | normal | normal | #e4e6d3 |
| `label` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #e4e6d3 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #e4e6d3 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42.24px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#e4e6d3` on `#202a2d`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 72px | 600 | 72px | 2.16px | #e4e6d3 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #e4e6d3 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `.brand` | IBM Plex Sans Condensed | 19.5px | 700 | 30.225px | 2.535px | #e4e6d3 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `input` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #e4e6d3 |
| `select` | IBM Plex Sans Condensed | 11.25px | 400 | normal | normal | #e4e6d3 |
| `label` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #e4e6d3 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #e4e6d3 |
| `.notice` | IBM Plex Sans Condensed | 12px | 400 | 18.6px | normal | #e4e6d3 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42.24px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#e4e6d3` on `#202a2d`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 72px | 700 | 73.44px | -2.88px | #e4e6d3 |
| `h2` | IBM Plex Mono | 13.5px | 500 | normal | 0.945px | #e4e6d3 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #e4e6d3 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `input` | IBM Plex Sans Condensed | 16px | 400 | 24px | normal | #e4e6d3 |
| `select` | IBM Plex Sans Condensed | 16px | 400 | normal | normal | #e4e6d3 |
| `table` | IBM Plex Sans Condensed | 13.5px | 400 | 20.925px | normal | #e4e6d3 |
| `th` | IBM Plex Sans Condensed | 13.5px | 700 | 20.925px | normal | #e4e6d3 |
| `td` | IBM Plex Sans Condensed | 13.5px | 400 | 20.925px | normal | #e4e6d3 |
| `.badge` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `.state` | IBM Plex Sans Condensed | 11.7px | 400 | 18.135px | normal | #e4e6d3 |
| `summary` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #e4e6d3 |
| `label` | IBM Plex Sans Condensed | 16px | 400 | 24px | normal | #e4e6d3 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 0.945px | #e4e6d3 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `services` (entry `dark-industrial` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 100% · padding 20px 16px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.bar` | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 100% · padding 20px 16px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.bar` | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 100% · padding 20px 16px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.bar` | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c | flex · padding 12px 0px · bottom 5px solid #697e7c |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #697e7c · bottom 1px solid #697e7c | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #697e7c · bottom 1px solid #697e7c | grid · 1 × 302px · gap 16px · padding 22px 24px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c | flex · padding 9px 0px 0px · top 1px solid #697e7c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 1260px · padding 32px · top 1px solid #697e7c · bottom 1px solid #697e7c | max 100% · padding 20px 16px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.panel` | padding 15px · top 1px solid #697e7c · bottom 1px solid #697e7c | padding 15px · top 1px solid #697e7c · bottom 1px solid #697e7c | padding 15px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.system-grid` | grid · 3 × 382px · gap 24px | grid · 2 × 339px · gap 24px | grid · 1 × 356px · gap 28px |
| `.component-demo` | padding 24px · top 1px solid #697e7c · bottom 1px solid #697e7c | padding 24px 22px · top 1px solid #697e7c · bottom 1px solid #697e7c | padding 22px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.reference-index` | flex · padding 18px · top 1px solid #697e7c · bottom 1px solid #697e7c | flex · padding 18px · top 1px solid #697e7c · bottom 1px solid #697e7c | grid · 2 × 169px · gap 16px · padding 16px 0px · top 1px solid #697e7c · bottom 1px solid #697e7c |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-dark-industrial.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans Condensed 16px · #e4e6d3 on #354347 · border 1px solid #819797 · radius 2px · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans Condensed 16px · #e4e6d3 on #354347 · border 1px solid #819797 · radius 2px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 1px solid #697e7c · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 1px solid #697e7c · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · accent-color #e9b45c |
| Navigation | `Nav button` | IBM Plex Sans Condensed 16px · #111820 on #e9b45c · border 1px solid #e9b45c · radius 2px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans Condensed 16px · #111820 on #e9b45c · border 1px solid #e9b45c · radius 2px · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans Condensed 13.5px · #e4e6d3 |
| Data table | `Header cell` | IBM Plex Sans Condensed 13.5px/700 · #e4e6d3 · border bottom 1px solid #697e7c · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans Condensed 13.5px · #e4e6d3 · border bottom 1px solid #697e7c · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 1px solid #697e7c · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 2px solid #697e7c · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans Condensed 16px · #e4e6d3 · accent-color #e9b45c |
| Progress | `Range input` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 1px solid #697e7c · accent-color #e9b45c |
| Status indicators | `Badge` | IBM Plex Sans Condensed 16px · #e4e6d3 · border 1px solid #697e7c · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans Condensed 11.7px · #e4e6d3 |
| Disclosure | `Disclosure` | IBM Plex Sans Condensed 16px · #e4e6d3 · border bottom 1px solid #697e7c · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans Condensed 16px · #e4e6d3 |
| Search | `Search input` | IBM Plex Sans Condensed 16px · #e4e6d3 on #2b373a · border 1px solid #697e7c · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#e5c779` solid 3px, offset 4px |
| Pulse | `button` “Today” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| — | — | No computed change on the probed control in any application. | — |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “Today” | `#e9b45c` | `#111820` | none |
| Design System | `button` “Overview” | `#e9b45c` | `#111820` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#e4e6d3` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#202a2d` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 82 elements transition, 0 animate.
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

Dense operations need clear boundaries. Do not invent live monitoring, alarms or uptime figures.

## Visual grammar

Dark service bays, fine steel rules and a single warning accent support grouped operations.

## Interaction

Do not invent live monitoring, alarms or uptime figures. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give each service bay a clear operational purpose. | Invent uptime figures, alarm activity or live infrastructure data. |
| Do not invent live monitoring, alarms or uptime figures. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse exposes system status before the two measurement branches. Archive gives query and results their own framed bays. The Daily arranges the edition within an operational reading field.

The Design System page (`showroom/system-dark-industrial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A dark setting needs enough separation between adjacent surfaces and controls.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-dark-industrial.html`) render and reset without errors.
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
| Ornamentation | 30 |
| Information density | 90 |
| Physical materiality | 55 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 40 |

## Sources

- [IBM Carbon Design System — Colour and layer tokens](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview)
- [Wikipedia — Control panel (engineering) (reference context)](https://en.wikipedia.org/wiki/Control_panel_(engineering))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
