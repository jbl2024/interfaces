# Quiet Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-quiet-computing.html` · `showroom/daily-quiet-computing.html` · `showroom/archive-quiet-computing.html` · `showroom/system-quiet-computing.html` (all twelve component categories on one page) · `showroom/component-quiet-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.quiet-computing`; canonical composition profile `quiet` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py quiet-computing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The difference between a signal you can ignore and a reading you have to uncover.

You’ve checked how much electricity you used today. Fold the chart away and you also hide the news that your train is running fifteen minutes late.

## Design tokens

Resolved custom properties on `body.quiet-computing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f4f3e9` | Page background |
| `--fg` | `#394139` | Primary text and foreground |
| `--surface` | `#f4f3e9` | Panel / raised surface |
| `--edge` | `#bdc5b6` | Borders, rules, separators |
| `--accent` | `#51614c` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Atkinson Hyperlegible', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Manrope', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#f4f3e9`, `#394139`, `#51614c`, `#f4f3e9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Atkinson Hyperlegible stack, text `#394139` on `#f4f3e9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Manrope | 60px | 400 | 69px | -2.4px | #394139 |
| `h2` | Atkinson Hyperlegible | 10.8px | 700 | 16.2px | 0.756px | #394139 |
| `p` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `.brand` | Manrope | 18px | 400 | normal | 1.8px | #394139 |
| `.kicker` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `.metric` | Atkinson Hyperlegible | 120px | 300 | 138px | -9px | #394139 |
| `button` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Atkinson Hyperlegible | 11.7px | 400 | 18.135px | normal | #394139 |
| `summary` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `.footer` | Atkinson Hyperlegible | 10.8px | 400 | 16.74px | normal | #394139 |
| `.notice` | Atkinson Hyperlegible | 12px | 400 | 18.6px | normal | #394139 |
| `.summary strong` | Manrope | 22.5px | 700 | 34.875px | normal | #394139 |
| `.peak` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |
| `.metric` | 120px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Atkinson Hyperlegible stack, text `#394139` on `#f4f3e9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Manrope | 60px | 400 | 69px | -2.4px | #394139 |
| `h2` | Manrope | 40.5px | 400 | 50.625px | normal | #394139 |
| `p` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `.brand` | Manrope | 18px | 400 | normal | 1.8px | #394139 |
| `.kicker` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `button` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `input` | Atkinson Hyperlegible | 11.25px | 400 | 17.4375px | normal | #394139 |
| `select` | Atkinson Hyperlegible | 11.25px | 400 | normal | normal | #394139 |
| `label` | Atkinson Hyperlegible | 11.25px | 400 | 17.4375px | normal | #394139 |
| `.footer` | Atkinson Hyperlegible | 10.8px | 400 | 16.74px | normal | #394139 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |
| `h2` | 40.5px | 29.184px | 28.5px |

### Archive

Body: `16px/24.8px` Atkinson Hyperlegible stack, text `#394139` on `#f4f3e9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Manrope | 60px | 400 | 69px | -2.4px | #394139 |
| `h2` | Atkinson Hyperlegible | 10.8px | 700 | 16.2px | 0.756px | #394139 |
| `p` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `.brand` | Manrope | 18px | 400 | normal | 1.8px | #394139 |
| `.kicker` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `button` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `input` | Atkinson Hyperlegible | 11.25px | 400 | 17.4375px | normal | #394139 |
| `select` | Atkinson Hyperlegible | 11.25px | 400 | normal | normal | #394139 |
| `label` | Atkinson Hyperlegible | 11.25px | 400 | 17.4375px | normal | #394139 |
| `.footer` | Atkinson Hyperlegible | 10.8px | 400 | 16.74px | normal | #394139 |
| `.notice` | Atkinson Hyperlegible | 12px | 400 | 18.6px | normal | #394139 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |

### Design System

Body: `16px/24.8px` Atkinson Hyperlegible stack, text `#394139` on `#f4f3e9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Manrope | 72px | 400 | 73.44px | -2.88px | #394139 |
| `h2` | Manrope | 16.5px | 400 | 21.45px | 1.32px | #394139 |
| `p` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `.kicker` | Atkinson Hyperlegible | 10.2px | 700 | 15.81px | 0.816px | #394139 |
| `button` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `input` | Atkinson Hyperlegible | 16px | 400 | 24px | normal | #394139 |
| `select` | Atkinson Hyperlegible | 16px | 400 | normal | normal | #394139 |
| `table` | Atkinson Hyperlegible | 13.5px | 400 | 20.925px | normal | #394139 |
| `th` | Atkinson Hyperlegible | 13.5px | 700 | 20.925px | normal | #394139 |
| `td` | Atkinson Hyperlegible | 13.5px | 400 | 20.925px | normal | #394139 |
| `.badge` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `.state` | Atkinson Hyperlegible | 11.7px | 400 | 18.135px | normal | #394139 |
| `summary` | Atkinson Hyperlegible | 16px | 400 | 24.8px | normal | #394139 |
| `label` | Atkinson Hyperlegible | 16px | 400 | 24px | normal | #394139 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #394139 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `quiet` (entry `quiet-computing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex | flex | flex |
| `.data-row` | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #bdc5b6 | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #bdc5b6 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #bdc5b6 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 | flex · padding 9px 0px 0px · top 1px solid #bdc5b6 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #bdc5b6 · bottom 1px solid #bdc5b6 | padding 15px · top 1px solid #bdc5b6 · bottom 1px solid #bdc5b6 | padding 15px · top 1px solid #bdc5b6 · bottom 1px solid #bdc5b6 |
| `.system-grid` | grid · 2 × 452.5px · gap 45px | grid · 2 × 317px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 25px 0px · top 1px solid #bdc5b6 | padding 25px 22px · top 1px solid #bdc5b6 | padding 22px 0px · top 1px solid #bdc5b6 |
| `.reference-index` | flex · padding 0px 0px 20px | flex · padding 0px 0px 20px | grid · 2 × 171px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-quiet-computing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Atkinson Hyperlegible 16px · #394139 · border 1px solid #bdc5b6 · radius 2px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Atkinson Hyperlegible 16px · #394139 · border 1px solid #bdc5b6 · radius 2px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 1px solid #bdc5b6 · padding 7.5px 10.5px |
| Selection | `Select` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 1px solid #bdc5b6 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · accent-color #51614c |
| Navigation | `Nav button` | Atkinson Hyperlegible 16px · #ffffff on #51614c · border 1px solid #51614c · radius 2px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Atkinson Hyperlegible 16px · #ffffff on #51614c · border 1px solid #51614c · radius 2px · padding 7.5px 10.5px |
| Data table | `Table` | Atkinson Hyperlegible 13.5px · #394139 |
| Data table | `Header cell` | Atkinson Hyperlegible 13.5px/700 · #394139 · border bottom 1px solid #bdc5b6 · padding 10px 6px |
| Data table | `Body cell` | Atkinson Hyperlegible 13.5px · #394139 · border bottom 1px solid #bdc5b6 · padding 10px 6px |
| Notification | `Alert panel` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 1px solid #bdc5b6 · padding 15px |
| Modal dialog | `Dialog (opened)` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 2px solid #bdc5b6 · padding 28px |
| Progress | `Progress bar` | Atkinson Hyperlegible 16px · #394139 · accent-color #51614c |
| Progress | `Range input` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 1px solid #bdc5b6 · accent-color #51614c |
| Status indicators | `Badge` | Atkinson Hyperlegible 16px · #394139 · border 1px solid #bdc5b6 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Atkinson Hyperlegible 11.7px · #394139 |
| Disclosure | `Disclosure` | Atkinson Hyperlegible 16px · #394139 · border bottom 1px solid #bdc5b6 · padding 12px 0px |
| Disclosure | `Summary` | Atkinson Hyperlegible 16px · #394139 |
| Search | `Search input` | Atkinson Hyperlegible 16px · #394139 on #f4f3e9 · border 1px solid #bdc5b6 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#51614c`, text `#ffffff` | bg `#51614c`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#394139` | bg `transparent`, text `#394139`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#394139` | bg `transparent`, text `#394139`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#394139` | bg `transparent`, text `#394139`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#51614c`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#51614c`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#51614c`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#394139` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f4f3e9` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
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

A peripheral signal can still draw attention when it changes. Hidden content requires the reader to go looking.

## Visual grammar

A large temperature and a smaller humidity reading precede an initially open panel. The chart fills the space between the weather and services.

## Interaction

The disclosure hides both energy and services. Hide travel notice removes only the message with the number of minutes.

## Do and do not

| Do | Do not |
|---|---|
| Name the services inside a folded panel. | Make passengers guess that a train delay is filed under system readings. |
| Keep the transit status near the main reading. | Hide every trace of a delay with the chart. |
| Give each story a short summary. | Make readers open a story to discover its subject. |

## Application translations

- **Pulse** — Collapse the chart and compare the humidity reading with the missing travel notice.
- **The Daily** — A sentence beneath each headline helps readers choose a story.
- **Archive** — The year beneath each title allows a comparison before opening any records.
- **Design System** — The two disclosure labels distinguish design principles from implementation.

The Design System page (`showroom/system-quiet-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

When the panel is closed, neither the service status nor the duration of a rail delay is visible.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-quiet-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 5 |
| Information density | 25 |
| Physical materiality | 10 |
| Visual expressiveness | 15 |
| Geometric abstraction | 35 |
| Chromatic richness | 5 |

## Sources

- [Mark Weiser and John Seely Brown — Designing Calm Technology, Xerox PARC, 1995](https://calmtech.com/papers/designing-calm-technology)
- [W3C, ARIA Authoring Practices Guide — Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
