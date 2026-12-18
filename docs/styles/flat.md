# Flat Design

**Classification:** Contemporary aesthetic · 2013 · iOS 7 redesign
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-flat.html` · `showroom/daily-flat.html` · `showroom/archive-flat.html` · `showroom/system-flat.html` (all twelve component categories on one page) · `showroom/component-flat.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.flat`; canonical composition profile `modules` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py flat`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Solid colours, simplified shapes and minimal representation of physical depth.

A contemporary software interpretation. Shape replaces simulated material. Solid colour fields and flat controls establish hierarchy without relief or texture.

## Design tokens

Resolved custom properties on `body.flat`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ecf1ed` | Page background |
| `--fg` | `#203d46` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#a3b8bd` | Borders, rules, separators |
| `--accent` | `#006573` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Lato', Arial, Helvetica, sans-serif` | Body font stack |

**Palette:** `#ecf1ed`, `#203d46`, `#006573`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Lato stack, text `#203d46` on `#ecf1ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 72px | 600 | 75.6px | -3.24px | #203d46 |
| `h2` | Lato | 10.8px | 700 | 16.2px | 0.756px | #ffffff |
| `p` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `.brand` | Lato | 23.25px | 700 | 36.0375px | -1.395px | #203d46 |
| `.kicker` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `.metric` | Lato | 135px | 400 | 121.5px | -7.425px | #ffffff |
| `button` | Lato | 16px | 400 | 24.8px | normal | #006573 |
| `.state` | Lato | 11.7px | 400 | 18.135px | normal | #203d46 |
| `.footer` | Lato | 10.8px | 400 | 16.74px | normal | #203d46 |
| `.notice` | Lato | 12px | 400 | 18.6px | normal | #203d46 |
| `.summary strong` | Lato | 22.5px | 700 | 34.875px | normal | #203d46 |
| `.peak` | Lato | 16px | 400 | 24.8px | normal | #203d46 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `.metric` | 135px | 84.48px | 60px |

### The Daily

Body: `16px/24.8px` Lato stack, text `#203d46` on `#ecf1ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 72px | 600 | 75.6px | -3.24px | #203d46 |
| `h2` | Lato | 51px | 700 | 58.65px | normal | #203d46 |
| `p` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `.brand` | Lato | 23.25px | 700 | 36.0375px | -1.395px | #203d46 |
| `.kicker` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `button` | Lato | 16px | 400 | 24.8px | normal | #203d46 |
| `input` | Lato | 11.25px | 400 | 17.4375px | normal | #203d46 |
| `select` | Lato | 11.25px | 400 | normal | normal | #203d46 |
| `label` | Lato | 11.25px | 400 | 17.4375px | normal | #203d46 |
| `.footer` | Lato | 10.8px | 400 | 16.74px | normal | #203d46 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Lato stack, text `#203d46` on `#ecf1ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 72px | 600 | 75.6px | -3.24px | #203d46 |
| `h2` | Lato | 10.8px | 700 | 16.2px | 0.756px | #203d46 |
| `p` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `.brand` | Lato | 23.25px | 700 | 36.0375px | -1.395px | #203d46 |
| `.kicker` | Lato | 10.2px | 700 | 15.81px | 0.816px | #203d46 |
| `button` | Lato | 16px | 400 | 24.8px | normal | #203d46 |
| `input` | Lato | 11.25px | 400 | 17.4375px | normal | #203d46 |
| `select` | Lato | 11.25px | 400 | normal | normal | #203d46 |
| `label` | Lato | 11.25px | 400 | 17.4375px | normal | #203d46 |
| `.footer` | Lato | 10.8px | 400 | 16.74px | normal | #203d46 |
| `.notice` | Lato | 12px | 400 | 18.6px | normal | #203d46 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` Lato stack, text `#203d46` on `#ecf1ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 72px | 700 | 73.44px | -2.88px | #ffffff |
| `h2` | Lato | 16.5px | 600 | 21.45px | 1.32px | #203d46 |
| `p` | Lato | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.kicker` | Lato | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Lato | 16px | 400 | 24.8px | normal | #203d46 |
| `input` | Lato | 16px | 400 | 24px | normal | #203d46 |
| `select` | Lato | 16px | 400 | normal | normal | #203d46 |
| `table` | Lato | 13.5px | 400 | 20.925px | normal | #203d46 |
| `th` | Lato | 13.5px | 700 | 20.925px | normal | #203d46 |
| `td` | Lato | 13.5px | 400 | 20.925px | normal | #203d46 |
| `.badge` | Lato | 16px | 400 | 24.8px | normal | #203d46 |
| `.state` | Lato | 11.7px | 400 | 18.135px | normal | #203d46 |
| `summary` | Lato | 16px | 400 | 24.8px | normal | #203d46 |
| `label` | Lato | 16px | 400 | 24px | normal | #203d46 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #203d46 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `modules` (entry `flat` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd | flex · padding 12px 0px · bottom 1px solid #a3b8bd |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #a3b8bd | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #a3b8bd | grid · 1 × 302px · gap 16px · padding 22px 0px · bottom 1px solid #a3b8bd |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd | flex · padding 9px 0px 0px · top 1px solid #a3b8bd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a3b8bd · bottom 1px solid #a3b8bd | padding 15px · top 1px solid #a3b8bd · bottom 1px solid #a3b8bd | padding 15px · top 1px solid #a3b8bd · bottom 1px solid #a3b8bd |
| `.system-grid` | grid · 3 tracks | grid · 2 × 338px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 4px solid #006573 | padding 26px 22px · top 4px solid #006573 | padding 22px · top 4px solid #006573 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #a3b8bd | flex · padding 14px 0px · bottom 1px solid #a3b8bd | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #a3b8bd |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-flat.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Lato 16px · #203d46 on #ffffff · border 2px solid #006573 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Lato 16px · #203d46 on #ffffff · border 2px solid #006573 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Lato 16px · #203d46 on #ffffff · border 1px solid #a3b8bd · padding 7.5px 10.5px |
| Selection | `Select` | Lato 16px · #203d46 on #ffffff · border 1px solid #a3b8bd · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Lato 16px · #203d46 on #ffffff · accent-color #006573 |
| Navigation | `Nav button` | Lato 16px · #ffffff on #006573 · border 2px solid #006573 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Lato 16px · #ffffff on #006573 · border 2px solid #006573 · padding 7.5px 10.5px |
| Data table | `Table` | Lato 13.5px · #203d46 |
| Data table | `Header cell` | Lato 13.5px/700 · #203d46 · border bottom 1px solid #a3b8bd · padding 10px 6px |
| Data table | `Body cell` | Lato 13.5px · #203d46 · border bottom 1px solid #a3b8bd · padding 10px 6px |
| Notification | `Alert panel` | Lato 16px · #203d46 on #ffffff · border 1px solid #a3b8bd · padding 15px |
| Modal dialog | `Dialog (opened)` | Lato 16px · #203d46 on #ffffff · border 2px solid #a3b8bd · padding 28px |
| Progress | `Progress bar` | Lato 16px · #203d46 · accent-color #006573 |
| Progress | `Range input` | Lato 16px · #203d46 on #ffffff · border 1px solid #a3b8bd · accent-color #006573 |
| Status indicators | `Badge` | Lato 16px · #203d46 · border 1px solid #a3b8bd · padding 4.5px 9px |
| Status indicators | `Status indicator` | Lato 11.7px · #203d46 |
| Disclosure | `Disclosure` | Lato 16px · #203d46 · border bottom 1px solid #a3b8bd · padding 12px 0px |
| Disclosure | `Summary` | Lato 16px · #203d46 |
| Search | `Search input` | Lato 16px · #203d46 on #ffffff · border 1px solid #a3b8bd · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#ffffff` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#ffffff` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#ffffff`, text `#006573` | bg `#ffffff`, text `#006573`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#203d46` | bg `#ffffff`, text `#203d46`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#203d46` | bg `#ffffff`, text `#203d46`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#203d46` | bg `#ffffff`, text `#203d46`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#ffffff`, text `#006573`, marker none |
| Pulse | `button` “Today” | bg `#006573`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#006573`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#203d46` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#ecf1ed` (light background) — Pulse · The Daily · Archive · Design System.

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

Shape replaces simulated material. Visible borders and text must still distinguish controls from labels.

## Visual grammar

Solid colour fields and flat controls establish hierarchy without relief or texture.

## Interaction

Visible borders and text must still distinguish controls from labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use shape and contrast to distinguish controls from readings. | Remove every boundary and expect users to infer interactivity. |
| Visible borders and text must still distinguish controls from labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse gives weather more area than the energy and status modules. Archive divides its collection field from inspection. The Daily gives the lead story a larger module than secondary stories.

The Design System page (`showroom/system-flat.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Flat surfaces need deliberate hierarchy to avoid making labels and controls look alike.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-flat.html`) render and reset without errors.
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
| Ornamentation | 10 |
| Information density | 65 |
| Physical materiality | 5 |
| Visual expressiveness | 50 |
| Geometric abstraction | 90 |
| Chromatic richness | 40 |

## Sources

- [Nielsen Norman Group — Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)
- [Wikipedia — Flat design (reference context)](https://en.wikipedia.org/wiki/Flat_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
