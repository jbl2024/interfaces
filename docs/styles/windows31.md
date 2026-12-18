# Windows 3.1

**Classification:** Interface paradigm · 1992 · Windows 3.1
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-windows31.html` · `showroom/daily-windows31.html` · `showroom/archive-windows31.html` · `showroom/system-windows31.html` (all twelve component categories on one page) · `showroom/component-windows31.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.windows31`; canonical composition profile `program-manager` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py windows31`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Program groups, framed windows, menu bars and early graphical desktop controls.

A Windows 3.1 interpretation centred on Program Manager-like groups: grey outer framing, white work areas, blue title bands and collections of labelled document objects.

## Design tokens

Resolved custom properties on `body.windows31`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#828282` | Page background |
| `--fg` | `#111` | Primary text and foreground |
| `--surface` | `#fff` | Panel / raised surface |
| `--edge` | `#444` | Borders, rules, separators |
| `--accent` | `#000080` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#000080` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#828282`, `#111111`, `#000080`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Arimo stack, text `#111111` on `#828282`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 57px | 500 | 62.7px | -1.995px | #111111 |
| `h2` | Arimo | 12.75px | 700 | 19.125px | normal | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #111111 |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #111111 |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #111111 |
| `.peak` | Arimo | 16px | 400 | 24.8px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 57px | 37.5px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Arimo stack, text `#111111` on `#828282`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 57px | 500 | 62.7px | -1.995px | #111111 |
| `h2` | Arimo | 25.5px | 700 | 29.325px | normal | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #111111 |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #111111 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 57px | 37.5px | 37.5px |
| `h2` | 25.5px | 25.5px | 28.5px |

### Archive

Body: `16px/24.8px` Arimo stack, text `#111111` on `#828282`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 57px | 500 | 62.7px | -1.995px | #111111 |
| `h2` | Arimo | 12.75px | 700 | 19.125px | normal | #111111 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Arimo | 18.75px | 700 | 29.0625px | normal | #111111 |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #111111 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #111111 |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 57px | 37.5px | 37.5px |

### Design System

Body: `16px/24.8px` Arimo stack, text `#111111` on `#828282`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 72px | 700 | 73.44px | -2.88px | #111111 |
| `h2` | Arimo | 14.25px | 600 | 18.525px | 1.14px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `select` | Arimo | 16px | 400 | normal | normal | #111111 |
| `table` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `th` | Arimo | 13.5px | 700 | 20.925px | normal | #111111 |
| `td` | Arimo | 13.5px | 400 | 20.925px | normal | #111111 |
| `.badge` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #111111 |
| `summary` | Arimo | 16px | 400 | 24.8px | normal | #111111 |
| `label` | Arimo | 16px | 400 | 24px | normal | #111111 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.14px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `program-manager` (entry `windows31` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.article-list` | grid · 2 × 528px · gap 24px | grid · 2 × 292px · gap 24px | block flow |
| `.footer` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 8px 12px | flex · padding 8px 12px | flex · padding 8px 12px |
| `.data-row` | padding 12px 5px | padding 12px 5px | padding 12px 5px |
| `.footer` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #444444 · bottom 1px solid #444444 | padding 15px · top 1px solid #444444 · bottom 1px solid #444444 | padding 15px · top 1px solid #444444 · bottom 1px solid #444444 |
| `.system-grid` | grid · 3 tracks · gap 24px · padding 22px | grid · 2 × 314px · gap 24px · padding 22px | grid · 1 × 349px · gap 28px · padding 22px 0px |
| `.component-demo` | padding 22px | padding 22px | padding 22px |
| `.reference-index` | flex · padding 20px | flex · padding 20px | grid · 2 × 165px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-windows31.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arimo 16px · #111111 on #c0c0c0 · padding 7.5px 10.5px · shadow #333333 1px 1px 0px 0px |
| Actions | `Disabled button` | Arimo 16px · #111111 on #c0c0c0 · padding 7.5px 10.5px · shadow #333333 1px 1px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | Arimo 16px · #111111 on #ffffff · padding 7.5px 10.5px |
| Selection | `Select` | Arimo 16px · #111111 on #c0c0c0 · padding 7.5px 10.5px · shadow #333333 1px 1px 0px 0px |
| Binary state | `Checkbox` | Arimo 16px · #111111 on #ffffff · accent-color #000080 |
| Navigation | `Nav button` | Arimo 16px · #ffffff on #000080 · padding 7.5px 10.5px · shadow #333333 1px 1px 0px 0px |
| Navigation | `Pressed nav button` | Arimo 16px · #ffffff on #000080 · padding 7.5px 10.5px · shadow #333333 1px 1px 0px 0px |
| Data table | `Table` | Arimo 13.5px · #111111 |
| Data table | `Header cell` | Arimo 13.5px/700 · #111111 · border bottom 1px solid #444444 · padding 10px 6px |
| Data table | `Body cell` | Arimo 13.5px · #111111 · border bottom 1px solid #444444 · padding 10px 6px |
| Notification | `Alert panel` | Arimo 16px · #111111 on #ffffff · border 1px solid #444444 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arimo 16px · #111111 on #c0c0c0 · padding 28px · shadow #333333 3px 3px 0px 0px |
| Progress | `Progress bar` | Arimo 16px · #111111 · accent-color #000080 |
| Progress | `Range input` | Arimo 16px · #111111 on #ffffff · accent-color #000080 |
| Status indicators | `Badge` | Arimo 16px · #111111 · border 1px solid #444444 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Arimo 11.7px · #111111 |
| Disclosure | `Disclosure` | Arimo 16px · #111111 · border bottom 1px solid #444444 · padding 12px 0px |
| Disclosure | `Summary` | Arimo 16px · #111111 |
| Search | `Search input` | Arimo 16px · #111111 on #ffffff · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “Weather” | `#000080` solid 3px, offset 4px |
| Pulse | `a` “Energy” | `#000080` solid 3px, offset 4px |
| The Daily | `input` “” | `#000080` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#000080` solid 3px, offset 4px |
| Archive | `input` “” | `#000080` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#000080` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#000080` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#000080` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#000080`, text `#ffffff`, shadow #333333 1px 1px 0px 0px | bg `#000080`, text `#ffffff`, shadow #333333 1px 1px 0px 0px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px | bg `#c0c0c0`, text `#111111`, shadow #333333 1px 1px 0px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#000080`, text `#ffffff`, shadow #333333 1px 1px 0px 0px, marker none |
| Pulse | `button` “Today” | bg `#000080`, text `#ffffff`, shadow #333333 1px 1px 0px 0px, marker none |
| Design System | `button` “Overview” | bg `#000080`, text `#ffffff`, shadow #333333 1px 1px 0px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#111111` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#828282` (light background) — Pulse · The Daily · Archive · Design System.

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

Groups organise the workspace before documents open. Group labels are headings and section links lead to real tasks. Record objects open with a single button activation. Native controls support keyboard focus; decorative system-menu and minimise/maximise controls are omitted.

## Visual grammar

Use a grey desktop, restrained raised borders and white group interiors. A blue title strip names the active work area. Group related record objects spatially, with their full titles visible beneath original document marks.

## Interaction

Group labels are headings and section links lead to real tasks. Record objects open with a single button activation. Native controls support keyboard focus; decorative system-menu and minimise/maximise controls are omitted.

## Do and do not

| Do | Do not |
|---|---|
| Use nested groups to distinguish collections from individual work areas. | Add a Windows 95 Start bar to the earlier interface reference. |
| Keep document objects labelled with their full titles. | Draw inactive system-menu, minimise or maximise controls. |
| Retain white reading areas within grey outer framing. | Hide titles beneath tiny icons or demand double-click navigation. |

## Application translations

Pulse nests its weather group beside an energy-and-system group within a named manager frame. Archive organises record objects beside a separate inspection group. The Daily collects its edition in a broad reading group beneath query controls.

The Design System page (`showroom/system-windows31.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Groups are responsive regions rather than movable child windows. The design uses system fonts and contemporary target sizes instead of reproducing historical pixels.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-windows31.html`) render and reset without errors.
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
| Ornamentation | 30 |
| Information density | 85 |
| Physical materiality | 40 |
| Visual expressiveness | 45 |
| Geometric abstraction | 85 |
| Chromatic richness | 15 |

## Sources

- [Computer History Museum — Windows 3.1 release](https://www.computerhistory.org/tdih/April/6/)
- [GUIdebook — Windows for Workgroups 3.11 tutorial](https://guidebookgallery.org/tutorials/windows311forworkgroups/windowsbasicslessons/)
- [Wikipedia — Windows 3.1](https://en.wikipedia.org/wiki/Windows_3.1)
- [GUIdebook — Windows 3.1 screenshots (reference only)](https://guidebookgallery.org/screenshots/win31/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
