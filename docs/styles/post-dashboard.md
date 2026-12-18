# Post-Dashboard

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-post-dashboard.html` · `showroom/daily-post-dashboard.html` · `showroom/archive-post-dashboard.html` · `showroom/system-post-dashboard.html` (all twelve component categories on one page) · `showroom/component-post-dashboard.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.post-dashboard`; canonical composition profile `priority` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py post-dashboard`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Original study that promotes active notices ahead of routine dashboard readings.

An original Interfaces study. Relevance can change the entire composition. An active travel notice moves the status region ahead of weather and energy; hiding it restores the ordinary reading hierarchy.

## Design tokens

Resolved custom properties on `body.post-dashboard`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f3f1e4` | Page background |
| `--fg` | `#253a3a` | Primary text and foreground |
| `--surface` | `#fffef2` | Panel / raised surface |
| `--edge` | `#a6b6ac` | Borders, rules, separators |
| `--accent` | `#a24327` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Newsreader', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#f3f1e4`, `#253a3a`, `#a24327`, `#fffef2`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Source Sans 3 stack, text `#253a3a` on `#f3f1e4`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 64.5px | 400 | 72.24px | -2.58px | #253a3a |
| `h2` | Source Sans 3 | 15px | 700 | 22.5px | 1.05px | #253a3a |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `.brand` | Newsreader | 27px | 400 | normal | normal | #253a3a |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `.metric` | Newsreader | 99px | 700 | 89.1px | -7.92px | #253a3a |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #253a3a |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #253a3a |
| `.notice` | Source Sans 3 | 24px | 700 | 37.2px | normal | #fffef2 |
| `.summary strong` | Newsreader | 22.5px | 700 | 34.875px | normal | #253a3a |
| `.peak` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Source Sans 3 stack, text `#253a3a` on `#f3f1e4`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 64.5px | 400 | 72.24px | -2.58px | #253a3a |
| `h2` | Newsreader | 51px | 700 | 58.65px | normal | #253a3a |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `.brand` | Newsreader | 27px | 400 | normal | normal | #253a3a |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #253a3a |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #253a3a |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #253a3a |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #253a3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 42px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Source Sans 3 stack, text `#253a3a` on `#f3f1e4`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 64.5px | 400 | 72.24px | -2.58px | #253a3a |
| `h2` | Source Sans 3 | 10.8px | 700 | 16.2px | 0.756px | #253a3a |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `.brand` | Newsreader | 27px | 400 | normal | normal | #253a3a |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `input` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #253a3a |
| `select` | Source Sans 3 | 11.25px | 400 | normal | normal | #253a3a |
| `label` | Source Sans 3 | 11.25px | 400 | 17.4375px | normal | #253a3a |
| `.footer` | Source Sans 3 | 10.8px | 400 | 16.74px | normal | #253a3a |
| `.notice` | Source Sans 3 | 12px | 600 | 18.6px | normal | #fffef2 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Source Sans 3 stack, text `#253a3a` on `#f3f1e4`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 72px | 700 | 73.44px | -2.88px | #253a3a |
| `h2` | Newsreader | 19.5px | 400 | normal | 1.56px | #253a3a |
| `p` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `.kicker` | Source Sans 3 | 10.2px | 700 | 15.81px | 0.816px | #253a3a |
| `button` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `input` | Source Sans 3 | 16px | 400 | 24px | normal | #253a3a |
| `select` | Source Sans 3 | 16px | 400 | normal | normal | #253a3a |
| `table` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #253a3a |
| `th` | Source Sans 3 | 13.5px | 700 | 20.925px | normal | #253a3a |
| `td` | Source Sans 3 | 13.5px | 400 | 20.925px | normal | #253a3a |
| `.badge` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `.state` | Source Sans 3 | 11.7px | 400 | 18.135px | normal | #253a3a |
| `summary` | Source Sans 3 | 16px | 400 | 24.8px | normal | #253a3a |
| `label` | Source Sans 3 | 16px | 400 | 24px | normal | #253a3a |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.56px | #253a3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `priority` (entry `post-dashboard` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac | flex · padding 12px 0px · bottom 1px solid #a6b6ac |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #a6b6ac | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #a6b6ac | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #a6b6ac |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac | flex · padding 9px 0px 0px · top 1px solid #a6b6ac |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a6b6ac · bottom 1px solid #a6b6ac | padding 15px · top 1px solid #a6b6ac · bottom 1px solid #a6b6ac | padding 15px · top 1px solid #a6b6ac · bottom 1px solid #a6b6ac |
| `.system-grid` | grid · 2 × 500px · gap 32px | grid · 2 × 328px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px 0px · top 1px solid #a6b6ac | padding 26px 22px · top 1px solid #a6b6ac | padding 22px 0px · top 1px solid #a6b6ac |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #a6b6ac | flex · padding 14px 0px · bottom 1px solid #a6b6ac | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #a6b6ac |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-post-dashboard.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 7.5px 10.5px |
| Actions | `Disabled button` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 7.5px 10.5px |
| Selection | `Select` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Source Sans 3 16px · #253a3a on #fffef2 · accent-color #a24327 |
| Navigation | `Nav button` | Source Sans 3 16px · #ffffff on #a24327 · border 1px solid #a24327 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Source Sans 3 16px · #ffffff on #a24327 · border 1px solid #a24327 · padding 7.5px 10.5px |
| Data table | `Table` | Source Sans 3 13.5px · #253a3a |
| Data table | `Header cell` | Source Sans 3 13.5px/700 · #253a3a · border bottom 1px solid #a6b6ac · padding 10px 6px |
| Data table | `Body cell` | Source Sans 3 13.5px · #253a3a · border bottom 1px solid #a6b6ac · padding 10px 6px |
| Notification | `Alert panel` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 15px |
| Modal dialog | `Dialog (opened)` | Source Sans 3 16px · #253a3a on #fffef2 · border 2px solid #a6b6ac · padding 28px |
| Progress | `Progress bar` | Source Sans 3 16px · #253a3a · accent-color #a24327 |
| Progress | `Range input` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · accent-color #a24327 |
| Status indicators | `Badge` | Source Sans 3 16px · #253a3a · border 1px solid #a6b6ac · padding 4.5px 9px |
| Status indicators | `Status indicator` | Source Sans 3 11.7px · #253a3a |
| Disclosure | `Disclosure` | Source Sans 3 16px · #253a3a · border bottom 1px solid #a6b6ac · padding 12px 0px |
| Disclosure | `Summary` | Source Sans 3 16px · #253a3a |
| Search | `Search input` | Source Sans 3 16px · #253a3a on #fffef2 · border 1px solid #a6b6ac · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#fffef2`, text `#253a3a` | bg `#fffef2`, text `#253a3a`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fffef2`, text `#253a3a` | bg `#fffef2`, text `#253a3a`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fffef2`, text `#253a3a` | bg `#fffef2`, text `#253a3a`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fffef2`, text `#253a3a` | bg `#fffef2`, text `#253a3a`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#a24327`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#a24327`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#a24327`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#253a3a` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f3f1e4` (light background) — Pulse · The Daily · Archive · Design System.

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

Relevance can change the entire composition. Reordering follows explicit user state and keeps all tasks available.

## Visual grammar

An active travel notice moves the status region ahead of weather and energy; hiding it restores the ordinary reading hierarchy.

## Interaction

Reordering follows explicit user state and keeps all tasks available. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Explain the state that changes the document order. | Reorder content unpredictably without an observable cause. |
| Reordering follows explicit user state and keeps all tasks available. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse changes its document order when the travel notice is shown or hidden. Archive places query, collection and inspection in a shared field. The Daily retains the complete edition and reading view.

The Design System page (`showroom/system-post-dashboard.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A changing hierarchy needs reliable focus and must not remove secondary tasks.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-post-dashboard.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 10 |
| Information density | 70 |
| Physical materiality | 5 |
| Visual expressiveness | 60 |
| Geometric abstraction | 45 |
| Chromatic richness | 25 |

## Sources

- [GOV.UK Design System — Notification banner, use and limitations](https://design-system.service.gov.uk/components/notification-banner/)
- [Wikipedia — Information design (reference context)](https://en.wikipedia.org/wiki/Information_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
