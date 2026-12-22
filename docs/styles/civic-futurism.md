# Civic Futurism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-civic-futurism.html` · `showroom/daily-civic-futurism.html` · `showroom/archive-civic-futurism.html` · `showroom/system-civic-futurism.html` (all twelve component categories on one page) · `showroom/component-civic-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.civic-futurism`; canonical composition profile `services` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py civic-futurism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A red dot marks a delay across the room.

Stand back from Pulse until you can just make out the degree sign. Can you still read the word “Transit”? Can you find the delay?

## Design tokens

Resolved custom properties on `body.civic-futurism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eaf3ed` | Page background |
| `--fg` | `#16394b` | Primary text and foreground |
| `--surface` | `#fafff4` | Panel / raised surface |
| `--edge` | `#8baab6` | Borders, rules, separators |
| `--accent` | `#00637d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Public Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#eaf3ed`, `#16394b`, `#00637d`, `#fafff4`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Public Sans stack, text `#16394b` on `#eaf3ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 500 | 75.6px | -3.6px | #16394b |
| `h2` | Public Sans | 10.8px | 700 | 16.2px | 0.756px | #16394b |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | 0.2325px | #16394b |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `.metric` | Barlow | 120px | 400 | 108px | -7.8px | #16394b |
| `button` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `.state` | Public Sans | 11.7px | 400 | 18.135px | normal | #16394b |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #16394b |
| `.notice` | Public Sans | 12px | 400 | 18.6px | normal | #16394b |
| `.summary strong` | Barlow | 22.5px | 700 | 34.875px | normal | #16394b |
| `.peak` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `.metric` | 120px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Public Sans stack, text `#16394b` on `#eaf3ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 500 | 75.6px | -3.6px | #16394b |
| `h2` | Barlow | 51px | 700 | 58.65px | normal | #16394b |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | 0.2325px | #16394b |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `button` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `input` | Public Sans | 11.25px | 400 | 17.4375px | normal | #16394b |
| `select` | Public Sans | 11.25px | 400 | normal | normal | #16394b |
| `label` | Public Sans | 11.25px | 400 | 17.4375px | normal | #16394b |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #16394b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Public Sans stack, text `#16394b` on `#eaf3ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 500 | 75.6px | -3.6px | #16394b |
| `h2` | Public Sans | 10.8px | 700 | 16.2px | 0.756px | #16394b |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | 0.2325px | #16394b |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `button` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `input` | Public Sans | 11.25px | 400 | 17.4375px | normal | #16394b |
| `select` | Public Sans | 11.25px | 400 | normal | normal | #16394b |
| `label` | Public Sans | 11.25px | 400 | 17.4375px | normal | #16394b |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #16394b |
| `.notice` | Public Sans | 12px | 400 | 18.6px | normal | #16394b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` Public Sans stack, text `#16394b` on `#eaf3ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 700 | 73.44px | -2.88px | #16394b |
| `h2` | Barlow | 15.75px | 500 | 20.475px | 1.26px | #16394b |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #16394b |
| `button` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `input` | Public Sans | 16px | 400 | 24px | normal | #16394b |
| `select` | Public Sans | 16px | 400 | normal | normal | #16394b |
| `table` | Public Sans | 13.5px | 400 | 20.925px | normal | #16394b |
| `th` | Public Sans | 13.5px | 700 | 20.925px | normal | #16394b |
| `td` | Public Sans | 13.5px | 400 | 20.925px | normal | #16394b |
| `.badge` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `.state` | Public Sans | 11.7px | 400 | 18.135px | normal | #16394b |
| `summary` | Public Sans | 16px | 400 | 24.8px | normal | #16394b |
| `label` | Public Sans | 16px | 400 | 24px | normal | #16394b |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.26px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `services` (entry `civic-futurism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d | flex · padding 12px 0px · top 15px solid #00637d |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #91b0ad | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #91b0ad | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #91b0ad |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 | flex · padding 9px 0px 0px · top 1px solid #8baab6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #8baab6 · bottom 1px solid #8baab6 | padding 15px · top 1px solid #8baab6 · bottom 1px solid #8baab6 | padding 15px · top 1px solid #8baab6 · bottom 1px solid #8baab6 |
| `.system-grid` | grid · 3 × 372px · gap 28px · padding 25px 0px 0px · top 12px solid #00637d | grid · 2 × 338px · gap 24px · padding 25px 0px 0px · top 12px solid #00637d | grid · 1 × 358px · gap 28px · padding 25px 0px 0px · top 12px solid #00637d |
| `.component-demo` | padding 25px · top 1px solid #91b0ad · bottom 1px solid #91b0ad | padding 25px 22px · top 1px solid #91b0ad · bottom 1px solid #91b0ad | padding 22px · top 1px solid #91b0ad · bottom 1px solid #91b0ad |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #8baab6 | flex · padding 14px 0px · bottom 1px solid #8baab6 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #8baab6 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-civic-futurism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Public Sans 16px · #16394b on #fafff4 · border 2px solid #00637d · radius 5px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Public Sans 16px · #16394b on #fafff4 · border 2px solid #00637d · radius 5px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Public Sans 16px · #16394b on #fafff4 · border 1px solid #8baab6 · padding 7.5px 10.5px |
| Selection | `Select` | Public Sans 16px · #16394b on #fafff4 · border 1px solid #8baab6 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Public Sans 16px · #16394b on #fafff4 · accent-color #00637d |
| Navigation | `Nav button` | Public Sans 16px · #ffffff on #00637d · border 2px solid #00637d · radius 5px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Public Sans 16px · #ffffff on #00637d · border 2px solid #00637d · radius 5px · padding 7.5px 10.5px |
| Data table | `Table` | Public Sans 13.5px · #16394b |
| Data table | `Header cell` | Public Sans 13.5px/700 · #16394b · border bottom 1px solid #8baab6 · padding 10px 6px |
| Data table | `Body cell` | Public Sans 13.5px · #16394b · border bottom 1px solid #8baab6 · padding 10px 6px |
| Notification | `Alert panel` | Public Sans 16px · #16394b on #fafff4 · border 1px solid #8baab6 · padding 15px |
| Modal dialog | `Dialog (opened)` | Public Sans 16px · #16394b on #fafff4 · border 2px solid #8baab6 · padding 28px |
| Progress | `Progress bar` | Public Sans 16px · #16394b · accent-color #00637d |
| Progress | `Range input` | Public Sans 16px · #16394b on #fafff4 · border 1px solid #8baab6 · accent-color #00637d |
| Status indicators | `Badge` | Public Sans 16px · #16394b · border 1px solid #8baab6 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Public Sans 11.7px · #16394b |
| Disclosure | `Disclosure` | Public Sans 16px · #16394b · border bottom 1px solid #8baab6 · padding 12px 0px |
| Disclosure | `Summary` | Public Sans 16px · #16394b |
| Search | `Search input` | Public Sans 16px · #16394b on #fafff4 · border 1px solid #8baab6 · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#fafff4`, text `#16394b` | bg `#fafff4`, text `#16394b`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fafff4`, text `#16394b` | bg `#fafff4`, text `#16394b`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fafff4`, text `#16394b` | bg `#fafff4`, text `#16394b`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fafff4`, text `#16394b` | bg `#fafff4`, text `#16394b`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#00637d`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#00637d`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#00637d`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#16394b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#eaf3ed` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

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

Check what can be recognised at a distance, then step closer to read the duration of a delay.

## Visual grammar

A strong horizontal rule separates the status strip from the readings. On wide screens a vertical rule divides the bars from the large degree sign.

## Interaction

Hide the travel notice and locate the surviving delay report. Show the notice again to recover the number of minutes.

## Do and do not

| Do | Do not |
|---|---|
| Keep the delay in words beside the dot. | Expect colour alone to explain a disruption. |
| Give the notice a way back. | Hide the service status along with its details. |
| Use a recognisable label for each destination. | Give directions that depend on a second column. |

## Application translations

- **Pulse** — The red transit dot remains visible after the fifteen-minute notice closes.
- **The Daily** — The exhibition story sits below the lead on a wide page and fourth on a phone.
- **Archive** — Search for signs to isolate the blue F above An atlas of signs.
- **Design System** — A blue fill follows the selected button in 05 Navigation.

The Design System page (`showroom/system-civic-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The weather loses its position on the right when the readings stack. The sections have numbers but no linked contents.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-civic-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 30 |
| Information density | 70 |
| Physical materiality | 15 |
| Visual expressiveness | 65 |
| Geometric abstraction | 75 |
| Chromatic richness | 55 |

## Sources

- [Design Museum, Jock Kinneir and Margaret Calvert](https://designmuseum.org/designers/jock-kinneir-and-margaret-calvert)
- [Department for Transport, Know Your Traffic Signs, Motorway signs, signals and road markings](https://www.gov.uk/government/publications/know-your-traffic-signs/motorway-signs-signals-and-road-markings)
- [Department for Transport, Know Your Traffic Signs, Direction signs on all-purpose roads](https://www.gov.uk/government/publications/know-your-traffic-signs/direction-signs-on-all-purpose-roads)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
