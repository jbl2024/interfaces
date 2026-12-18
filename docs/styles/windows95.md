# Windows 95

**Classification:** Interface paradigm · 1995 · Windows 95
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-windows95.html` · `showroom/daily-windows95.html` · `showroom/archive-windows95.html` · `showroom/system-windows95.html` (all twelve component categories on one page) · `showroom/component-windows95.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.windows95`; canonical composition profile `program-manager` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py windows95`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Grey bevelled controls, framed windows and classic desktop conventions.

You have opened a program twice. The first copy was underneath another window. Now there are two copies and a fresh question. Which one contains the work you were doing?

## Design tokens

Resolved custom properties on `body.windows95`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#008080` | Page background |
| `--fg` | `#111111` | Primary text and foreground |
| `--surface` | `#c0c0c0` | Panel / raised surface |
| `--edge` | `#111111` | Borders, rules, separators |
| `--accent` | `#000080` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#008080`, `#111111`, `#000080`, `#c0c0c0`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Arimo stack, text `#111111` on `#008080`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 49.5px | 700 | 54.45px | -1.485px | #111111 |
| `h2` | Arimo | 10.8px | 700 | 16.2px | 0.756px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 19.5px | 700 | 30.225px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #111111 |
| `.peak` | Arimo | 16px | 400 | 24.8px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 49.5px | 30.72px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Arimo stack, text `#111111` on `#008080`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 49.5px | 700 | 54.45px | -1.485px | #111111 |
| `h2` | Arimo | 36px | 700 | 41.4px | normal | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 19.5px | 700 | 30.225px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #000000 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #000000 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 49.5px | 30.72px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Arimo stack, text `#111111` on `#008080`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 49.5px | 700 | 54.45px | -1.485px | #111111 |
| `h2` | Arimo | 10.8px | 700 | 16.2px | 0.756px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 19.5px | 700 | 30.225px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #000000 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #000000 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #ffffff |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 49.5px | 30.72px | 37.5px |

### Design System

Body: `16px/24.8px` Arimo stack, text `#111111` on `#008080`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 72px | 700 | 73.44px | -2.88px | #ffffff |
| `h2` | Arimo | 13.5px | 700 | 17.55px | 1.08px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #000000 |
| `input` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `select` | Arimo | 16px | 400 | normal | normal | #000000 |
| `table` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `th` | Arimo | 13.5px | 700 | 20.925px | normal | #111111 |
| `td` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `.badge` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `summary` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `label` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.08px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `program-manager` (entry `windows95` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #111111 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #111111 | grid · 1 × 266px · gap 16px · padding 22px 0px · bottom 1px solid #111111 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 | flex · padding 9px 0px 0px · top 1px solid #111111 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 |
| `.system-grid` | grid · 3 tracks · gap 24px | grid · 2 × 348.969px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px | padding 22px | padding 22px |
| `.reference-index` | flex · padding 18px | flex · padding 18px | grid · 2 × 168px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-windows95.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arimo 16px · #000000 on #c0c0c0 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Arimo 16px · #000000 on #c0c0c0 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Arimo 16px · #111111 on #c0c0c0 · border 1px solid #111111 · padding 7.5px 10.5px |
| Selection | `Select` | Arimo 16px · #000000 on #c0c0c0 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Arimo 16px · #111111 on #c0c0c0 · accent-color #000080 |
| Navigation | `Nav button` | Arimo 16px · #ffffff on #000080 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Arimo 16px · #ffffff on #000080 · padding 7.5px 10.5px |
| Data table | `Table` | Arimo 13.5px · #111111 |
| Data table | `Header cell` | Arimo 13.5px/700 · #111111 · border bottom 1px solid #111111 · padding 10px 6px |
| Data table | `Body cell` | Arimo 13.5px · #111111 · border bottom 1px solid #111111 · padding 10px 6px |
| Notification | `Alert panel` | Arimo 16px · #111111 on #c0c0c0 · border 1px solid #111111 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arimo 16px · #111111 on #c0c0c0 · border 2px solid #111111 · padding 28px |
| Progress | `Progress bar` | Arimo 16px · #111111 · accent-color #000080 |
| Progress | `Range input` | Arimo 16px · #111111 on #c0c0c0 · border 1px solid #111111 · accent-color #000080 |
| Status indicators | `Badge` | Arimo 16px · #111111 · border 1px solid #111111 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Arimo 11.7px · #111111 |
| Disclosure | `Disclosure` | Arimo 16px · #111111 · border bottom 1px solid #111111 · padding 12px 0px |
| Disclosure | `Summary` | Arimo 16px · #111111 |
| Search | `Search input` | Arimo 16px · #111111 on #c0c0c0 · border 1px solid #111111 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “Weather” | `#e5c779` solid 3px, offset 4px |
| Pulse | `a` “Energy” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#000080`, text `#ffffff` | bg `#000080`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c0c0c0`, text `#000000` | bg `#c0c0c0`, text `#000000`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c0c0c0`, text `#000000` | bg `#c0c0c0`, text `#000000`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c0c0c0`, text `#000000` | bg `#c0c0c0`, text `#000000`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#000080`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#000080`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#000080`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#000000` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#008080` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 56 elements transition, 0 animate.
- **Archive:** 0 of 81 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Tasks live in explicit windows. Window titles are headings; do not draw nonfunctional close buttons.

## Visual grammar

Grey relief borders, navy title bars and compact utility controls divide the workspace.

## Interaction

Window titles are headings; do not draw nonfunctional close buttons. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use title bars to name real work areas. | Create a pretend Start menu or inactive window decorations. |
| Window titles are headings; do not draw nonfunctional close buttons. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse distributes information across three named work windows. Archive separates document objects from inspection. The Daily places selection in a command area beside a reading window.

The Design System page (`showroom/system-windows95.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Period styling must not inherit the small target sizes of older screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-windows95.html`) render and reset without errors.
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
| Ornamentation | 35 |
| Information density | 75 |
| Physical materiality | 55 |
| Visual expressiveness | 50 |
| Geometric abstraction | 75 |
| Chromatic richness | 15 |

## Sources

- [Wikipedia — Windows 95 (reference context)](https://en.wikipedia.org/wiki/Windows_95)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
