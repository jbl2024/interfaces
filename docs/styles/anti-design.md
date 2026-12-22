# Anti-Design

**Classification:** Contemporary aesthetic · Deliberate breaks with design conventions
**Family:** Digital-native · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-anti-design.html` · `showroom/daily-anti-design.html` · `showroom/archive-anti-design.html` · `showroom/system-anti-design.html` (all twelve component categories on one page) · `showroom/component-anti-design.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.anti-design`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py anti-design`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Staggered headlines, heavy red rules and a yellow page.

A headline can pull your eye across the page. Should the next press of the Tab key take you there too?

## Design tokens

Resolved custom properties on `body.anti-design`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#fff69a` | Page background |
| `--fg` | `#151515` | Primary text and foreground |
| `--surface` | `#fffcec` | Panel / raised surface |
| `--edge` | `#151515` | Borders, rules, separators |
| `--accent` | `#ab1043` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'Archivo Black', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#fff69a`, `#151515`, `#ab1043`, `#fffcec`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Space Mono stack, text `#151515` on `#fff69a`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 90px | 900 | 82.8px | -4.05px | #151515 |
| `h2` | Space Mono | 10.8px | 700 | 16.2px | 0.756px | #151515 |
| `p` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Archivo Black | 45px | 700 | 69.75px | -2.7px | #151515 |
| `.kicker` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.metric` | Archivo Black | 99px | 700 | 89.1px | -7.92px | #151515 |
| `button` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `.state` | Space Mono | 11.7px | 400 | 18.135px | normal | #151515 |
| `.footer` | Space Mono | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Space Mono | 12px | 400 | 18.6px | normal | #151515 |
| `.summary strong` | Archivo Black | 22.5px | 700 | 34.875px | normal | #151515 |
| `.peak` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Space Mono stack, text `#151515` on `#fff69a`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 90px | 900 | 82.8px | -4.05px | #151515 |
| `h2` | Archivo Black | 60px | 700 | 69px | normal | #151515 |
| `p` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Archivo Black | 45px | 700 | 69.75px | -2.7px | #151515 |
| `.kicker` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Mono | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Space Mono | 11.25px | 400 | normal | normal | #151515 |
| `label` | Space Mono | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Space Mono | 10.8px | 400 | 16.74px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` Space Mono stack, text `#151515` on `#fff69a`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 90px | 900 | 82.8px | -4.05px | #151515 |
| `h2` | Space Mono | 10.8px | 700 | 16.2px | 0.756px | #151515 |
| `p` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Archivo Black | 45px | 700 | 69.75px | -2.7px | #151515 |
| `.kicker` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Mono | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Space Mono | 11.25px | 400 | normal | normal | #151515 |
| `label` | Space Mono | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Space Mono | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Space Mono | 12px | 400 | 18.6px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` Space Mono stack, text `#151515` on `#fff69a`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 72px | 700 | 73.44px | -2.88px | #151515 |
| `h2` | Archivo Black | 21px | 800 | normal | 1.68px | #151515 |
| `p` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.kicker` | Space Mono | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Mono | 16px | 400 | 24px | normal | #151515 |
| `select` | Space Mono | 16px | 400 | normal | normal | #151515 |
| `table` | Space Mono | 13.5px | 400 | 20.925px | normal | #151515 |
| `th` | Space Mono | 13.5px | 700 | 20.925px | normal | #151515 |
| `td` | Space Mono | 13.5px | 400 | 20.925px | normal | #151515 |
| `.badge` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `.state` | Space Mono | 11.7px | 400 | 18.135px | normal | #151515 |
| `summary` | Space Mono | 16px | 400 | 24.8px | normal | #151515 |
| `label` | Space Mono | 16px | 400 | 24px | normal | #151515 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.68px | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `dispatch` (entry `anti-design` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 |
| `.article-list` | grid · 2 tracks · gap 32px | grid · 2 tracks · gap 32px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 | flex · padding 12px 0px · bottom 12px solid #151515 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #151515 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #151515 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #151515 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 |
| `.system-grid` | grid · 3 tracks · gap 30px | grid · 2 × 342px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px 22px · top 3px solid #151515 · bottom 3px solid #151515 | padding 22px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #151515 | flex · padding 14px 0px · bottom 1px solid #151515 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #151515 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-anti-design.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Space Mono 16px · #151515 on #fffcec · border 3px solid #151515 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Space Mono 16px · #151515 on #fffcec · border 3px solid #151515 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Space Mono 16px · #151515 on #fffcec · border 1px solid #151515 · padding 7.5px 10.5px |
| Selection | `Select` | Space Mono 16px · #151515 on #fffcec · border 1px solid #151515 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Space Mono 16px · #151515 on #fffcec · accent-color #ab1043 |
| Navigation | `Nav button` | Space Mono 16px · #ffffff on #ab1043 · border 3px solid #ab1043 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Space Mono 16px · #ffffff on #ab1043 · border 3px solid #ab1043 · padding 7.5px 10.5px |
| Data table | `Table` | Space Mono 13.5px · #151515 |
| Data table | `Header cell` | Space Mono 13.5px/700 · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Data table | `Body cell` | Space Mono 13.5px · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Notification | `Alert panel` | Space Mono 16px · #151515 on #fffcec · border 1px solid #151515 · padding 15px |
| Modal dialog | `Dialog (opened)` | Space Mono 16px · #151515 on #fffcec · border 2px solid #151515 · padding 28px |
| Progress | `Progress bar` | Space Mono 16px · #151515 · accent-color #ab1043 |
| Progress | `Range input` | Space Mono 16px · #151515 on #fffcec · border 1px solid #151515 · accent-color #ab1043 |
| Status indicators | `Badge` | Space Mono 16px · #151515 · border 1px solid #151515 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Space Mono 11.7px · #151515 |
| Disclosure | `Disclosure` | Space Mono 16px · #151515 · border bottom 1px solid #151515 · padding 12px 0px |
| Disclosure | `Summary` | Space Mono 16px · #151515 |
| Search | `Search input` | Space Mono 16px · #151515 on #fffcec · border 1px solid #151515 · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#fffcec`, text `#151515` | bg `#fffcec`, text `#151515`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fffcec`, text `#151515` | bg `#fffcec`, text `#151515`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fffcec`, text `#151515` | bg `#fffcec`, text `#151515`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fffcec`, text `#151515` | bg `#fffcec`, text `#151515`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#ab1043`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#ab1043`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#ab1043`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#151515` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#fff69a` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 78 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The newspaper invites readers to scan down either column. Keyboard users move across each row before starting the next.

## Visual grammar

Thick red rules pick out alternating stories against yellow. The inset remains when the two columns collapse.

## Interaction

Keep each headline and its Save story button together in the document. The index links in the component study go to named sections.

## Do and do not

| Do | Do not |
|---|---|
| Give the indented headlines a common edge. | Reorder the buttons to follow the largest type. |
| Keep each save button with its story. | Put all four save buttons at the end of the edition. |
| Check how the narrower headlines wrap on a phone. | Cut off a title to keep two rows level. |

## Application translations

- **Pulse** — Service status comes first in the keyboard order, ahead of the large temperature.
- **The Daily** — Heavy red rules set the second and fourth stories apart.
- **Archive** — Alternate titles move inwards while the Save buttons stay in line.
- **Design System** — A numbered index leads to twelve staggered examples.

The Design System page (`showroom/system-anti-design.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The inset narrows every other story on small screens. Allow for extra lines in long titles.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-anti-design.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 30 |
| Ornamentation | 40 |
| Information density | 70 |
| Physical materiality | 20 |
| Visual expressiveness | 85 |
| Geometric abstraction | 40 |
| Chromatic richness | 45 |

## Sources

- [Angelica Frey, Eye on Design — The Era of Rebellious Web Design Is Here](https://eyeondesign.aiga.org/the-era-of-nonchalant-web-design-is-here/)
- [Kate Moran, Nielsen Norman Group — Brutalism and Antidesign](https://www.nngroup.com/articles/brutalism-antidesign/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
