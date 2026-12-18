# Swiss Style

**Classification:** Historical movement · 1950s–1960s · Swiss graphic design
**Family:** Modernism · **Collections:** Foundations
**Specimens:** `showroom/pulse-swiss.html` · `showroom/daily-swiss.html` · `showroom/archive-swiss.html` · `showroom/system-swiss.html` (all twelve component categories on one page) · `showroom/component-swiss.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.swiss`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py swiss`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Modular grids, asymmetric composition, sans-serif typography and strong alignment.

Swiss Style, also known as the International Typographic Style, uses alignment, scale and space to show how pieces of information belong together. A headline can span several columns while a small date shares its left edge. The difference in size establishes a reading order. The shared edge connects the two.

## Design tokens

Resolved custom properties on `body.swiss`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `swiss.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#171717` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#cccccc` | Borders, rules, separators |
| `--accent` | `#c52b22` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#2055ac` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue',Helvetica,Arial,sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue',Helvetica,Arial,sans-serif` | Display / heading font stack |
| `--gap` | `24px` | Style-specific token |
| `--ink` | `#171717` | Style-specific token |
| `--line` | `#cccccc` | Style-specific token |
| `--muted` | `#595959` | Style-specific token |
| `--paper` | `#ffffff` | Style-specific token |
| `--red` | `#c52b22` | Style-specific token |

### The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#171717` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#cccccc` | Borders, rules, separators |
| `--accent` | `#c52b22` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#c52b22` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#ffffff`, `#171717`, `#c52b22`, `#cccccc`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Helvetica Neue stack, text `#171717` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 70px | 700 | 61.6px | -5.25px | #171717 |
| `h2` | Helvetica Neue | 21px | 700 | 24.36px | -0.735px | #171717 |
| `h3` | Helvetica Neue | 23px | 500 | 26.45px | -0.805px | #171717 |
| `p` | Helvetica Neue | 15px | 600 | 19.8px | normal | #171717 |
| `.reading strong` | Helvetica Neue | 138px | 700 | 113.16px | -1.275px | #171717 |
| `.total strong` | Helvetica Neue | 93px | 700 | 83.7px | -6.975px | #171717 |
| `.index` | Helvetica Neue | 12px | 700 | 17.4px | 0.18px | #171717 |
| `.sectionhead h2` | Helvetica Neue | 21px | 700 | 24.36px | -0.735px | #171717 |
| `button` | Helvetica Neue | 13px | 400 | 17.16px | normal | #171717 |
| `table` | Helvetica Neue | 13px | 400 | 18.85px | normal | #171717 |
| `th` | Helvetica Neue | 13px | 600 | 18.85px | normal | #171717 |
| `td` | Helvetica Neue | 13px | 400 | 18.85px | normal | #171717 |
| `.state` | Helvetica Neue | 12px | 400 | 17.4px | normal | #595959 |
| `summary` | Helvetica Neue | 13px | 600 | 18.85px | normal | #171717 |
| `.footer` | Helvetica Neue | 12px | 400 | 17.4px | normal | #595959 |
| `.notice` | Helvetica Neue | 12px | 400 | 17.4px | normal | #ffffff |
| `.period-label` | Helvetica Neue | 13px | 400 | 18.85px | normal | #595959 |
| `.peak` | Helvetica Neue | 15px | 400 | 18.75px | normal | #171717 |
| `.service h3` | Helvetica Neue | 14px | 600 | 15.4px | normal | #171717 |
| `.service p` | Helvetica Neue | 20px | 500 | 23.6px | -0.9px | #171717 |
| `.weather-sub h3` | Helvetica Neue | 23px | 500 | 26.45px | -0.805px | #171717 |
| `.chart-note` | Helvetica Neue | 12px | 400 | 17.4px | normal | #595959 |
| `.notice strong` | Helvetica Neue | 54px | 700 | 54px | -3.78px | #ffffff |
| `.reset` | Helvetica Neue | 13px | 400 | 17.16px | normal | #171717 |
| `.notice-toggle` | Helvetica Neue | 12px | 400 | 17.4px | normal | #171717 |
| `.seg button` | Helvetica Neue | 13px | 600 | 17.55px | normal | #ffffff |
| `.edition` | Helvetica Neue | 15px | 600 | 19.8px | normal | #171717 |
| `.date strong` | Helvetica Neue | 19px | 700 | 25.08px | -0.57px | #171717 |
| `.date time` | Helvetica Neue | 14px | 400 | 18.48px | normal | #595959 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 70px | 38.4px | 45px |
| `h2` | 21px | 19px | 18px |
| `p` | 15px | 15px | 12px |
| `.reading strong` | 138px | 86px | 116px |
| `.total strong` | 93px | 56px | 62px |
| `.sectionhead h2` | 21px | 19px | 18px |
| `.state` | 12px | 12px | 10px |
| `.footer` | 12px | 12px | 11px |
| `.service h3` | 14px | 14px | 12px |
| `.service p` | 20px | 18px | 16px |
| `.chart-note` | 12px | 12px | 11px |
| `.axis` | 11px | 11px | 9px |
| `.notice strong` | 54px | 31px | 42px |
| `.edition` | 15px | 15px | 12px |
| `.date strong` | 19px | 17px | 17px |

### The Daily

Body: `16px/24.8px` Inter stack, text `#171717` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 99px | 600 | 97.02px | -6.435px | #171717 |
| `h2` | Archivo | 37.5px | 700 | 41.25px | normal | #171717 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.brand` | Archivo | 16.5px | 700 | 25.575px | -0.33px | #171717 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #171717 |
| `input` | Inter | 11.25px | 400 | 17.4375px | normal | #171717 |
| `select` | Inter | 11.25px | 400 | normal | normal | #171717 |
| `label` | Inter | 11.25px | 400 | 17.4375px | normal | #171717 |
| `.footer` | Inter | 10.8px | 400 | 16.74px | normal | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 99px | 57.6px | 45px |
| `h2` | 37.5px | 37.5px | 28.5px |

### Archive

Body: `16px/24.8px` Inter stack, text `#171717` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 99px | 600 | 97.02px | -6.435px | #171717 |
| `h2` | Archivo | 22.5px | 500 | 24.75px | normal | #171717 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.brand` | Archivo | 16.5px | 700 | 25.575px | -0.33px | #171717 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #171717 |
| `input` | Inter | 11.25px | 400 | 17.4375px | normal | #171717 |
| `select` | Inter | 11.25px | 400 | normal | normal | #171717 |
| `label` | Inter | 11.25px | 400 | 17.4375px | normal | #171717 |
| `.footer` | Inter | 10.8px | 400 | 16.74px | normal | #171717 |
| `.notice` | Inter | 12px | 400 | 18.6px | normal | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 99px | 57.6px | 45px |

### Design System

Body: `16px/24.8px` Inter stack, text `#171717` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo | 72px | 700 | 73.44px | -2.88px | #171717 |
| `h2` | Archivo | 16.5px | 500 | 21.45px | 1.32px | #171717 |
| `p` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.kicker` | Inter | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Inter | 16px | 400 | 24.8px | normal | #171717 |
| `input` | Inter | 16px | 400 | 24px | normal | #171717 |
| `select` | Inter | 16px | 400 | normal | normal | #171717 |
| `table` | Inter | 13.5px | 400 | 20.925px | normal | #171717 |
| `th` | Inter | 13.5px | 700 | 20.925px | normal | #171717 |
| `td` | Inter | 13.5px | 400 | 20.925px | normal | #171717 |
| `.badge` | Inter | 16px | 400 | 24.8px | normal | #171717 |
| `.state` | Inter | 11.7px | 400 | 18.135px | normal | #171717 |
| `summary` | Inter | 16px | 400 | 24.8px | normal | #171717 |
| `label` | Inter | 16px | 400 | 24px | normal | #171717 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #c52b22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | grid · 12 × 80px · gap 24px · max 1320px · padding 24px 48px 18px | grid · 12 × 42.1562px · gap 18px · max 1320px · padding 24px 32px 18px | grid · 6 × 49.6562px · gap 12px · max 1320px · padding 16px |
| `.mast` | grid · 14 tracks · column 1 / -1 · padding 16px 0px 17px · top 7px solid #171717 · bottom 1px solid #171717 | grid · 14 tracks · column 1 / -1 · padding 16px 0px 17px · top 7px solid #171717 · bottom 1px solid #171717 | grid · 8 tracks · column 1 / -1 · padding 16px 0px · top 7px solid #171717 · bottom 1px solid #171717 |
| `.bar` | block flow | block flow | block flow |
| `.identity` | flex · column span 4 | flex · column span 4 | flex · column span 3 |
| `.date` | flex · column span 4 | flex · column span 4 | flex · column 1 / -1 · padding 12px 0px 0px · top 1px solid #cccccc |
| `.weather` | column span 4 · padding 19px 24px 0px 0px | column span 4 · padding 19px 18px 0px 0px | column 1 / -1 · padding 23px 0px 22px · bottom 1px solid #171717 |
| `.energy` | column span 8 · padding 19px 0px 0px | column span 8 · padding 19px 0px 0px | column 1 / -1 · padding 23px 0px 0px |
| `.lower` | grid · 14 tracks · column 1 / -1 · padding 16px 0px 0px · top 1px solid #171717 | grid · 14 tracks · column 1 / -1 · padding 16px 0px 0px · top 1px solid #171717 | grid · 8 tracks · column 1 / -1 · padding 18px 0px 0px · top 1px solid #171717 |
| `.service-grid` | grid · 3 × 253.328px · gap 24px | grid · 3 × 142.438px · gap 18px | grid · 3 tracks · gap 12px |
| `.notice-col` | flex · column span 4 | flex · column span 4 | flex · column 1 / -1 |
| `.seg` | flex · top 1px solid #171717 · bottom 1px solid #171717 | flex · top 1px solid #171717 · bottom 1px solid #171717 | flex · top 1px solid #171717 · bottom 1px solid #171717 |
| `.chart` | grid · 2 tracks · gap 9px | grid · 2 tracks · gap 9px | grid · 2 tracks · gap 5px |
| `.footer` | flex · column 1 / -1 · padding 10px 0px 0px · top 1px solid #cccccc | flex · column 1 / -1 · padding 10px 0px 0px · top 1px solid #cccccc | flex · column 1 / -1 · padding 10px 0px 0px · top 1px solid #cccccc |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #171717 | flex · padding 12px 0px · bottom 1px solid #171717 | flex · padding 12px 0px · bottom 1px solid #171717 |
| `.article-list` | grid · 2 tracks · gap 40px | grid · 2 tracks · gap 40px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #cccccc | flex · padding 9px 0px 0px · top 1px solid #cccccc | flex · padding 9px 0px 0px · top 1px solid #cccccc |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #171717 | flex · padding 12px 0px · bottom 1px solid #171717 | flex · padding 12px 0px · bottom 1px solid #171717 |
| `.archive-layout` | grid · 2 tracks · gap 48px | grid · 1 × 706.562px · gap 48px | grid · 1 × 358px · gap 48px |
| `.data-row` | grid · 2 tracks · gap 16px · padding 22px 0px · top 1px solid #171717 · bottom 1px solid #cccccc | grid · 2 tracks · gap 16px · padding 22px 0px · top 1px solid #171717 · bottom 1px solid #cccccc | grid · 1 × 358px · gap 16px · padding 22px 0px · top 1px solid #171717 · bottom 1px solid #cccccc |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #cccccc | flex · padding 9px 0px 0px · top 1px solid #cccccc | flex · padding 9px 0px 0px · top 1px solid #cccccc |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 24px 0px · top 1px solid #171717 | padding 24px 0px · top 1px solid #171717 | padding 24px 0px · top 1px solid #171717 |
| `.system-grid` | grid · 12 × 75.0625px · gap 24px | grid · 2 × 341.281px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | column span 4 · padding 18px 0px · top 2px solid #171717 | padding 18px 22px · top 2px solid #171717 | padding 22px 0px · top 2px solid #171717 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #cccccc | flex · padding 14px 0px · bottom 1px solid #cccccc | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #cccccc |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-swiss.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |
| Actions | `Disabled button` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |
| Selection | `Select` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Inter 16px · #171717 on #ffffff · accent-color #c52b22 |
| Navigation | `Nav button` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |
| Data table | `Table` | Inter 13.5px · #171717 |
| Data table | `Header cell` | Inter 13.5px/700 · #171717 · border bottom 1px solid #cccccc · padding 10px 6px |
| Data table | `Body cell` | Inter 13.5px · #171717 · border bottom 1px solid #cccccc · padding 10px 6px |
| Notification | `Alert panel` | Inter 16px · #171717 on #ffffff · border top 1px solid #171717 · padding 24px 0px |
| Modal dialog | `Dialog (opened)` | Inter 16px · #171717 on #ffffff · border 2px solid #cccccc · padding 16px |
| Progress | `Progress bar` | Inter 16px · #171717 · accent-color #c52b22 |
| Progress | `Range input` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · accent-color #c52b22 |
| Status indicators | `Badge` | Inter 16px · #171717 · border 1px solid #cccccc · padding 4.5px 9px |
| Status indicators | `Status indicator` | Inter 11.7px · #171717 |
| Disclosure | `Disclosure` | Inter 16px · #171717 |
| Disclosure | `Summary` | Inter 16px · #171717 |
| Search | `Search input` | Inter 16px · #171717 on #ffffff · border 1px solid #cccccc · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.reset` “Reset view” | `#2055ac` solid 2px, offset 4px |
| Pulse | `button` “°C” | `#2055ac` solid 2px, offset 4px |
| The Daily | `input` “” | `#c52b22` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#c52b22` solid 3px, offset 4px |
| Archive | `input` “” | `#c52b22` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#c52b22` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#c52b22` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#c52b22` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.reset` “Reset view” | bg `transparent`, text `#171717` | bg `transparent`, text `#c52b22`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#171717`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#171717`, text `#ffffff`, marker none |
| Pulse | `button.notice-toggle` “Hide travel notice” | bg `transparent`, text `#171717`, marker none |
| Design System | `button` “Overview” | bg `#ffffff`, text `#171717`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#171717` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#ffffff` (light background) — Pulse.
Computed on `body` at 1440px: `color-scheme: normal`, background `#ffffff` (light background) — The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 170 elements transition, 0 animate.
- **The Daily:** 0 of 56 elements transition, 0 animate.
- **Archive:** 0 of 70 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The designer makes relationships visible. A grid provides a common measure, but asymmetric composition can generate rhythm and tension. Typography is information, not an embellishment applied after the layout is finished.

## Visual grammar

Use a disciplined modular grid, flush-left typography, strong differences of scale, aligned baselines and a restrained accent. Treat whitespace as a measurable interval. Prefer neutral grotesques and geometric graphic devices to ornamental decoration.

## Interaction

Use visible text labels, simple rules, predictable focus order and direct selection. An active item can be indicated by a red mark and a textual state. Make errors specific; use structure rather than decorative animation to explain a transition.

## Do and do not

| Do | Do not |
|---|---|
| Establish a repeatable grid and align edges. | Make every view a symmetric card grid. |
| Use type scale and spacing before adding surfaces. | Treat red and Helvetica as sufficient evidence of Swiss design. |
| Let an accent communicate a specific hierarchy. | Suppress focus or error states in the name of neutrality. |

## Application translations

Pulse places its lead temperature in a large typographic block and aligns readings on a common axis. Archive uses an index-like list with a separate metadata column. The Daily prioritises a lead story without imitating a printed broadsheet. The nearest contrast is Newspaper Editorial: compare the same energy-period task to see Swiss’s numeric grid against a publication-led briefing.

The Design System page (`showroom/system-swiss.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-swiss.html`) render and reset without errors.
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
| Information density | 80 |
| Physical materiality | 10 |
| Visual expressiveness | 40 |
| Geometric abstraction | 90 |
| Chromatic richness | 30 |

## Sources

- [Poster House — The Swiss Grid](https://swissgrid.posterhouse.org/)
- [About Switzerland — Swiss Style forever](https://www.aboutswitzerland.eda.admin.ch/en/swiss-style-forever-the-story-of-a-graphic-design-tradition)
- [Wikipedia — International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style)
