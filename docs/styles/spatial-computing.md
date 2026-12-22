# Spatial Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-spatial-computing.html` · `showroom/daily-spatial-computing.html` · `showroom/archive-spatial-computing.html` · `showroom/system-spatial-computing.html` (all twelve component categories on one page) · `showroom/component-spatial-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.spatial-computing`; canonical composition profile `map` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py spatial-computing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A two-dimensional study of how readers find a record when its position changes.

The atlas is the second title in the collection. Ask someone where to find it and you might well say “top right”. It’s a good answer if you both have wide screens and neither of you has sorted the books by year.

## Design tokens

Resolved custom properties on `body.spatial-computing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#dce4dd` | Page background |
| `--fg` | `#29423b` | Primary text and foreground |
| `--surface` | `#f7f6e5` | Panel / raised surface |
| `--edge` | `#97ada1` | Borders, rules, separators |
| `--accent` | `#416d55` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#dce4dd`, `#29423b`, `#416d55`, `#f7f6e5`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#29423b` on `#dce4dd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 72px | 400 | 74.88px | -3.6px | #29423b |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #29423b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #29423b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `.metric` | Space Grotesk | 99px | 700 | 89.1px | -7.92px | #29423b |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #29423b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #29423b |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #29423b |
| `.summary strong` | Space Grotesk | 22.5px | 700 | 34.875px | normal | #29423b |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#29423b` on `#dce4dd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 72px | 400 | 74.88px | -3.6px | #29423b |
| `h2` | Space Grotesk | 51px | 700 | 58.65px | normal | #29423b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #29423b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #29423b |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #29423b |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #29423b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #29423b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#29423b` on `#dce4dd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 72px | 400 | 74.88px | -3.6px | #29423b |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #29423b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #29423b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #29423b |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #29423b |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #29423b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #29423b |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #29423b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#29423b` on `#dce4dd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 72px | 700 | 73.44px | -2.88px | #29423b |
| `h2` | Space Grotesk | 15px | 500 | 19.5px | 1.2px | #29423b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #29423b |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #29423b |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #29423b |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #29423b |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #29423b |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #29423b |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #29423b |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #29423b |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #29423b |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.2px | #29423b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `map` (entry `spatial-computing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 | flex · padding 12px 0px · bottom 2px solid #416d55 |
| `.data-row` | padding 24px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 24px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 24px · top 1px solid #97ada1 · bottom 1px solid #97ada1 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 | flex · padding 9px 0px 0px · top 1px solid #97ada1 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 15px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 15px · top 1px solid #97ada1 · bottom 1px solid #97ada1 |
| `.system-grid` | grid · 3 × 366px · gap 26px · padding 30px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | grid · 2 × 307px · gap 24px · padding 30px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | grid · 1 × 357px · gap 28px · padding 30px 0px · top 1px solid #97ada1 · bottom 1px solid #97ada1 |
| `.component-demo` | padding 26px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 26px 22px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | padding 22px · top 1px solid #97ada1 · bottom 1px solid #97ada1 |
| `.reference-index` | flex · padding 20px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | flex · padding 20px · top 1px solid #97ada1 · bottom 1px solid #97ada1 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #97ada1 · bottom 1px solid #97ada1 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-spatial-computing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #29423b on #f7f6e5 · accent-color #416d55 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #416d55 · border 1px solid #416d55 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #416d55 · border 1px solid #416d55 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #29423b |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #29423b · border bottom 1px solid #97ada1 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #29423b · border bottom 1px solid #97ada1 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 2px solid #97ada1 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #29423b · accent-color #416d55 |
| Progress | `Range input` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · accent-color #416d55 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #29423b · border 1px solid #97ada1 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #29423b |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #29423b · border bottom 1px solid #97ada1 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #29423b |
| Search | `Search input` | IBM Plex Sans 16px · #29423b on #f7f6e5 · border 1px solid #97ada1 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#416d55`, text `#ffffff` | bg `#416d55`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f7f6e5`, text `#29423b` | bg `#f7f6e5`, text `#29423b`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f7f6e5`, text `#29423b` | bg `#f7f6e5`, text `#29423b`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f7f6e5`, text `#29423b` | bg `#f7f6e5`, text `#29423b`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#416d55`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#416d55`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#416d55`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#29423b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#dce4dd` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 100 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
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

A region can keep its name while the contents change. The two legend links address regions and each title selects an individual record.

## Visual grammar

At desktop width two columns of cream slips sit to the left of the inspector. At phone width the inspector follows a single column of titles.

## Interaction

Use Collection to reach the slips. Open the atlas, follow Record inspector and sort by year. The atlas moves to the first slot and the inspector clears.

## Do and do not

| Do | Do not |
|---|---|
| Name both destinations in the strip above the results. | Refer to the inspector only as the area on the right. |
| Retain the title and year when results move. | Use a slot number as a permanent record identifier. |
| Show the selection prompt after sorting clears the inspector. | Leave the previous description under a new selection. |

## Application translations

- **Pulse** — Numbered links lead to Weather, Energy and Systems.
- **The Daily** — At desktop width the computer story follows the printed journal in the right column.
- **Archive** — Collection and Record inspector link to the same two regions when the columns stack.
- **Design System** — Closing the dialog with Escape returns focus to the button that opened it.

The Design System page (`showroom/system-spatial-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A remembered position can go stale after a sort. This flat browser study offers no control over depth or manual placement.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-spatial-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 75 |
| Physical materiality | 20 |
| Visual expressiveness | 65 |
| Geometric abstraction | 80 |
| Chromatic richness | 35 |

## Sources

- [George Robertson and colleagues — Data Mountain, Using Spatial Memory for Document Management, 1998, PDF](https://www.microsoft.com/en-us/research/wp-content/uploads/1998/01/p153-robertson.pdf)
- [Apple — Principles of spatial design, WWDC 2023, 5 min 26 s](https://developer.apple.com/videos/play/wwdc2023/10072/)
- [W3C — Understanding Success Criterion 1.4.10, Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
