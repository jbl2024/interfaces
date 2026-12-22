# Bento UI

**Classification:** Contemporary aesthetic · Modular interface layouts
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-bento.html` · `showroom/daily-bento.html` · `showroom/archive-bento.html` · `showroom/system-bento.html` (all twelve component categories on one page) · `showroom/component-bento.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.bento`; canonical composition profile `modules` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py bento`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A service notice as tall as the weather and the meter together.

The largest compartment in Pulse belongs to three lines about the household services and a short notice about the trains. Weather and electricity have to share the other half of the page.

## Design tokens

Resolved custom properties on `body.bento`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#dfe5df` | Page background |
| `--fg` | `#263d3d` | Primary text and foreground |
| `--surface` | `#f5f8ee` | Panel / raised surface |
| `--edge` | `#99afa6` | Borders, rules, separators |
| `--accent` | `#205d56` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Manrope', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'DM Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#dfe5df`, `#263d3d`, `#205d56`, `#f5f8ee`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Manrope stack, text `#263d3d` on `#dfe5df`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 500 | 75.6px | -3.96px | #263d3d |
| `h2` | Manrope | 10.8px | 700 | 16.2px | 0.756px | #263d3d |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263d3d |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `.metric` | DM Sans | 135px | 500 | 121.5px | -10.125px | #263d3d |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Manrope | 11.7px | 400 | 18.135px | normal | #263d3d |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263d3d |
| `.notice` | Manrope | 12px | 400 | 18.6px | normal | #263d3d |
| `.summary strong` | DM Sans | 22.5px | 700 | 34.875px | normal | #263d3d |
| `.peak` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `.metric` | 135px | 84.48px | 60px |

### The Daily

Body: `16px/24.8px` Manrope stack, text `#263d3d` on `#dfe5df`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 500 | 75.6px | -3.96px | #263d3d |
| `h2` | DM Sans | 51px | 700 | 58.65px | normal | #263d3d |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263d3d |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |
| `input` | Manrope | 11.25px | 400 | 17.4375px | normal | #263d3d |
| `select` | Manrope | 11.25px | 400 | normal | normal | #263d3d |
| `label` | Manrope | 11.25px | 400 | 17.4375px | normal | #263d3d |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Manrope stack, text `#263d3d` on `#dfe5df`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 500 | 75.6px | -3.96px | #263d3d |
| `h2` | Manrope | 10.8px | 700 | 16.2px | 0.756px | #263d3d |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263d3d |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |
| `input` | Manrope | 11.25px | 400 | 17.4375px | normal | #263d3d |
| `select` | Manrope | 11.25px | 400 | normal | normal | #263d3d |
| `label` | Manrope | 11.25px | 400 | 17.4375px | normal | #263d3d |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263d3d |
| `.notice` | Manrope | 12px | 400 | 18.6px | normal | #263d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` Manrope stack, text `#263d3d` on `#dfe5df`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 700 | 73.44px | -2.88px | #263d3d |
| `h2` | DM Sans | 15.75px | 500 | 20.475px | 1.26px | #263d3d |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263d3d |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |
| `input` | Manrope | 16px | 400 | 24px | normal | #263d3d |
| `select` | Manrope | 16px | 400 | normal | normal | #263d3d |
| `table` | Manrope | 13.5px | 400 | 20.925px | normal | #263d3d |
| `th` | Manrope | 13.5px | 700 | 20.925px | normal | #263d3d |
| `td` | Manrope | 13.5px | 400 | 20.925px | normal | #263d3d |
| `.badge` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |
| `.state` | Manrope | 11.7px | 400 | 18.135px | normal | #263d3d |
| `summary` | Manrope | 16px | 400 | 24.8px | normal | #263d3d |
| `label` | Manrope | 16px | 400 | 24px | normal | #263d3d |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.26px | #263d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `modules` (entry `bento` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 | flex · padding 12px 0px · bottom 1px solid #99afa6 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #99afa6 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #99afa6 | grid · 1 × 306px · gap 16px · padding 22px 0px · bottom 1px solid #99afa6 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 | flex · padding 9px 0px 0px · top 1px solid #99afa6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #99afa6 · bottom 1px solid #99afa6 | padding 15px · top 1px solid #99afa6 · bottom 1px solid #99afa6 | padding 15px · top 1px solid #99afa6 · bottom 1px solid #99afa6 |
| `.system-grid` | grid · 6 tracks · gap 18px | grid · 2 × 340px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | column span 2 · padding 26px | padding 26px 22px | padding 22px |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #99afa6 | flex · padding 14px 0px · bottom 1px solid #99afa6 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #99afa6 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-bento.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Manrope 16px · #263d3d on #e2eee5 · border 1px solid #99afa6 · radius 8px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Manrope 16px · #263d3d on #e2eee5 · border 1px solid #99afa6 · radius 8px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Manrope 16px · #263d3d on #f5f8ee · border 1px solid #99afa6 · padding 7.5px 10.5px |
| Selection | `Select` | Manrope 16px · #263d3d on #f5f8ee · border 1px solid #99afa6 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Manrope 16px · #263d3d on #f5f8ee · accent-color #205d56 |
| Navigation | `Nav button` | Manrope 16px · #ffffff on #205d56 · border 1px solid #205d56 · radius 8px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Manrope 16px · #ffffff on #205d56 · border 1px solid #205d56 · radius 8px · padding 7.5px 10.5px |
| Data table | `Table` | Manrope 13.5px · #263d3d |
| Data table | `Header cell` | Manrope 13.5px/700 · #263d3d · border bottom 1px solid #99afa6 · padding 10px 6px |
| Data table | `Body cell` | Manrope 13.5px · #263d3d · border bottom 1px solid #99afa6 · padding 10px 6px |
| Notification | `Alert panel` | Manrope 16px · #263d3d on #f5f8ee · border 1px solid #99afa6 · padding 15px |
| Modal dialog | `Dialog (opened)` | Manrope 16px · #263d3d on #f5f8ee · border 2px solid #99afa6 · padding 28px |
| Progress | `Progress bar` | Manrope 16px · #263d3d · accent-color #205d56 |
| Progress | `Range input` | Manrope 16px · #263d3d on #f5f8ee · border 1px solid #99afa6 · accent-color #205d56 |
| Status indicators | `Badge` | Manrope 16px · #263d3d · border 1px solid #99afa6 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Manrope 11.7px · #263d3d |
| Disclosure | `Disclosure` | Manrope 16px · #263d3d · border bottom 1px solid #99afa6 · padding 12px 0px |
| Disclosure | `Summary` | Manrope 16px · #263d3d |
| Search | `Search input` | Manrope 16px · #263d3d on #f5f8ee · border 1px solid #99afa6 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#205d56`, text `#ffffff` | bg `#205d56`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#e2eee5`, text `#263d3d` | bg `#e2eee5`, text `#263d3d`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#e2eee5`, text `#263d3d` | bg `#e2eee5`, text `#263d3d`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#e2eee5`, text `#263d3d` | bg `#e2eee5`, text `#263d3d`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#205d56`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#205d56`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#205d56`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#263d3d` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#dfe5df` (light background) — Pulse · The Daily · Archive · Design System.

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

Give a panel more space when its contents need room. Check how much space it inherits from adjacent panels.

## Visual grammar

On a wide display, weather and energy each span two of four columns. The mint service panel occupies the other two columns for both rows.

## Interaction

Keep weather, energy and services in that order for keyboard navigation and the narrow layout. Check where focus moves after the Fahrenheit key.

## Do and do not

| Do | Do not |
|---|---|
| Check which panel sets the bottom of a shared row. | Expect a shorter notice to shrink its neighbours. |
| Follow the unit and period keys with Tab. | Assume focus travels across the top row first. |
| Check where the train notice lands in one column. | Rely on its position beside the weather to keep it visible. |

## Application translations

- **Pulse** — The tall service panel comes after the meter when the three sections stack.
- **The Daily** — One lead story spans the height of two smaller stories beside it.
- **Archive** — A blank inspector reserves space for the next selected title.
- **Design System** — Dismiss the notification and check the position of the next row beneath the table.

The Design System page (`showroom/system-bento.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On a narrow screen, the service controls follow the entire chart. A short notice can be a long scroll from the temperature.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-bento.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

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

- [Microsoft, Windows Experience Blog — The story behind the Windows Phone 8 Start screen, 2012](https://blogs.windows.com/windowsexperience/2012/11/02/the-story-behind-the-windows-phone-8-start-screen/)
- [Jayhan Sim — Web design trend, bento box, 2023](https://www.jay-han.com/2023/03/19/web-design-trend-bento-box/)
- [MDN — Basic concepts of grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts)
- [MDN — Grid layout and accessibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Accessibility)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
