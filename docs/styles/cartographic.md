# Cartographic Design

**Classification:** Design tradition · 1874 · Walker’s Statistical Atlas of the United States
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-cartographic.html` · `showroom/daily-cartographic.html` · `showroom/archive-cartographic.html` · `showroom/system-cartographic.html` (all twelve component categories on one page) · `showroom/component-cartographic.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cartographic`; canonical composition profile `map` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py cartographic`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Legends, layered information, spatial hierarchy and map-inspired visual conventions.

A blue line may follow a river. A brown line can join points at the same height, even where a walker would see no line at all. A map asks the reader to understand both kinds of mark.

## Design tokens

Resolved custom properties on `body.cartographic`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f0ead8` | Page background |
| `--fg` | `#303e42` | Primary text and foreground |
| `--surface` | `#f8f4dc` | Panel / raised surface |
| `--edge` | `#b9b29a` | Borders, rules, separators |
| `--accent` | `#2f7191` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#b86b3d` | Keyboard focus ring colour |
| `--font` | `'Public Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--land` | `#b86b3d` | Style-specific token |

**Palette:** `#f0ead8`, `#303e42`, `#2f7191`, `#b86b3d`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Public Sans stack, text `#303e42` on `#f0ead8`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 67.5px | 500 | 70.2px | -2.7px | #303e42 |
| `h2` | IBM Plex Sans Condensed | 11.7px | 700 | 17.55px | 0.936px | #303e42 |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `.brand` | IBM Plex Sans Condensed | 23.25px | 700 | 36.0375px | -1.395px | #303e42 |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `.metric` | IBM Plex Sans Condensed | 99px | 700 | 89.1px | -7.92px | #303e42 |
| `button` | Public Sans | 16px | 600 | 24.8px | normal | #ffffff |
| `.state` | Public Sans | 11.7px | 400 | 18.135px | normal | #303e42 |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #303e42 |
| `.notice` | Public Sans | 12px | 400 | 18.6px | normal | #303e42 |
| `.summary strong` | IBM Plex Sans Condensed | 22.5px | 700 | 34.875px | normal | #303e42 |
| `.peak` | Public Sans | 16px | 400 | 24.8px | normal | #303e42 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Public Sans stack, text `#303e42` on `#f0ead8`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 67.5px | 500 | 70.2px | -2.7px | #303e42 |
| `h2` | IBM Plex Sans Condensed | 51px | 700 | 58.65px | normal | #303e42 |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `.brand` | IBM Plex Sans Condensed | 23.25px | 700 | 36.0375px | -1.395px | #303e42 |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `button` | Public Sans | 16px | 600 | 24.8px | normal | #303e42 |
| `input` | Public Sans | 11.25px | 400 | 17.4375px | normal | #303e42 |
| `select` | Public Sans | 11.25px | 400 | normal | normal | #303e42 |
| `label` | Public Sans | 11.25px | 400 | 17.4375px | normal | #303e42 |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #303e42 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Public Sans stack, text `#303e42` on `#f0ead8`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 67.5px | 500 | 70.2px | -2.7px | #303e42 |
| `h2` | IBM Plex Sans Condensed | 11.7px | 700 | 17.55px | 0.936px | #303e42 |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `.brand` | IBM Plex Sans Condensed | 23.25px | 700 | 36.0375px | -1.395px | #303e42 |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `button` | Public Sans | 16px | 600 | 24.8px | normal | #303e42 |
| `input` | Public Sans | 11.25px | 400 | 17.4375px | normal | #303e42 |
| `select` | Public Sans | 11.25px | 400 | normal | normal | #303e42 |
| `label` | Public Sans | 11.25px | 400 | 17.4375px | normal | #303e42 |
| `.footer` | Public Sans | 10.8px | 400 | 16.74px | normal | #303e42 |
| `.notice` | Public Sans | 12px | 400 | 18.6px | normal | #303e42 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Public Sans stack, text `#303e42` on `#f0ead8`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans Condensed | 72px | 700 | 73.44px | -2.88px | #303e42 |
| `h2` | IBM Plex Sans Condensed | 13.5px | 700 | 17.55px | 0.54px | #303e42 |
| `p` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `.kicker` | Public Sans | 10.2px | 700 | 15.81px | 0.816px | #303e42 |
| `button` | Public Sans | 16px | 600 | 24.8px | normal | #303e42 |
| `input` | Public Sans | 16px | 400 | 24px | normal | #303e42 |
| `select` | Public Sans | 16px | 400 | normal | normal | #303e42 |
| `table` | Public Sans | 13.5px | 400 | 20.925px | normal | #303e42 |
| `th` | Public Sans | 13.5px | 700 | 20.925px | normal | #303e42 |
| `td` | Public Sans | 13.5px | 400 | 20.925px | normal | #303e42 |
| `.badge` | Public Sans | 16px | 400 | 24.8px | normal | #303e42 |
| `.state` | Public Sans | 11.7px | 400 | 18.135px | normal | #303e42 |
| `summary` | Public Sans | 16px | 400 | 24.8px | normal | #303e42 |
| `label` | Public Sans | 16px | 400 | 24px | normal | #303e42 |
| `.component-number` | monospace | 10.5px | 400 | normal | 0.54px | #303e42 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `map` (entry `cartographic` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a | flex · padding 12px 0px · top 6px double #303e42 · bottom 1px solid #b9b29a |
| `.data-row` | padding 16px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | padding 16px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | padding 16px · top 1px solid #b9b29a · bottom 1px solid #b9b29a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a | flex · padding 9px 0px 0px · top 1px solid #b9b29a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | padding 15px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | padding 15px · top 1px solid #b9b29a · bottom 1px solid #b9b29a |
| `.system-grid` | grid · 3 tracks · gap 24px · padding 28px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | grid · 2 × 311px · gap 24px · padding 28px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | grid · 1 × 357px · gap 28px · padding 28px 0px · top 1px solid #b9b29a · bottom 1px solid #b9b29a |
| `.component-demo` | padding 24px · top 5px solid #2f7191 · bottom 1px solid #b9b29a | padding 24px 22px · top 5px solid #2f7191 · bottom 1px solid #b9b29a | padding 22px · top 5px solid #2f7191 · bottom 1px solid #b9b29a |
| `.reference-index` | flex · padding 18px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | flex · padding 18px · top 1px solid #b9b29a · bottom 1px solid #b9b29a | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #b9b29a · bottom 1px solid #b9b29a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-cartographic.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Public Sans 16px/600 · #303e42 on #f8f4dc · border 1px solid #303e42 · radius 4px · padding 7.5px 15px |
| Actions | `Disabled button` | Public Sans 16px/600 · #303e42 on #f8f4dc · border 1px solid #303e42 · radius 4px · padding 7.5px 15px · opacity 0.55 |
| Form validation | `Text input` | Public Sans 16px · #303e42 on #f8f4dc · border 1px solid #b9b29a · padding 7.5px 10.5px |
| Selection | `Select` | Public Sans 16px · #303e42 on #f8f4dc · border 1px solid #b9b29a · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Public Sans 16px · #303e42 on #f8f4dc · accent-color #2f7191 |
| Navigation | `Nav button` | Public Sans 16px/600 · #ffffff on #2f7191 · border 1px solid #2f7191 · radius 4px · padding 7.5px 15px |
| Navigation | `Pressed nav button` | Public Sans 16px/600 · #ffffff on #2f7191 · border 1px solid #2f7191 · radius 4px · padding 7.5px 15px |
| Data table | `Table` | Public Sans 13.5px · #303e42 |
| Data table | `Header cell` | Public Sans 13.5px/700 · #303e42 · border bottom 1px solid #b9b29a · padding 10px 6px |
| Data table | `Body cell` | Public Sans 13.5px · #303e42 · border bottom 1px solid #b9b29a · padding 10px 6px |
| Notification | `Alert panel` | Public Sans 16px · #303e42 on #f8f4dc · border 1px solid #b9b29a · padding 15px |
| Modal dialog | `Dialog (opened)` | Public Sans 16px · #303e42 on #f8f4dc · border 2px solid #b9b29a · padding 28px |
| Progress | `Progress bar` | Public Sans 16px · #303e42 · accent-color #2f7191 |
| Progress | `Range input` | Public Sans 16px · #303e42 on #f8f4dc · border 1px solid #b9b29a · accent-color #2f7191 |
| Status indicators | `Badge` | Public Sans 16px · #303e42 · border 1px solid #b9b29a · padding 4.5px 9px |
| Status indicators | `Status indicator` | Public Sans 11.7px · #303e42 |
| Disclosure | `Disclosure` | Public Sans 16px · #303e42 · border bottom 1px solid #b9b29a · padding 12px 0px |
| Disclosure | `Summary` | Public Sans 16px · #303e42 |
| Search | `Search input` | Public Sans 16px · #303e42 on #f8f4dc · border 1px solid #b9b29a · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#b86b3d` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#b86b3d` solid 3px, offset 4px |
| The Daily | `input` “” | `#b86b3d` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#b86b3d` solid 3px, offset 4px |
| Archive | `input` “” | `#b86b3d` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#b86b3d` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#b86b3d` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#b86b3d` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#2f7191`, text `#ffffff` | bg `#2f7191`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f8f4dc`, text `#303e42` | bg `#f8f4dc`, text `#303e42`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f8f4dc`, text `#303e42` | bg `#f8f4dc`, text `#303e42`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f8f4dc`, text `#303e42` | bg `#f8f4dc`, text `#303e42`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#2f7191`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#2f7191`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#2f7191`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#303e42` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f0ead8` (light background) — Pulse · The Daily · Archive · Design System.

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

The reader needs to know which differences carry information. On a US Topo map, blue identifies water and brown identifies relief. A heavy contour gives a labelled reference height. The colour distinguishes kinds of feature, the weight helps the eye find a number, and the spacing describes the ground. Each variable earns its place by answering a different question.

## Visual grammar

Our software borrows the distinction between a ground and a layer of marks. A fine grid continues behind tinted areas. Heavier rules recur every five divisions. Small condensed headings sit on pale patches, like labels kept clear of dense linework. The grid has no unit of distance.

## Interaction

In Pulse the key explains the colours and the contents links take you to a section. In Archive the key itself provides a route. Follow Collection to choose a title, then Record inspector to read the selected entry. Those words still describe the destination when a narrow screen separates the two areas.

## Do and do not

| Do | Do not |
|---|---|
| Explain the meaning of each tint in its own application. | Carry the weather key into the document collection. |
| Label each work area directly. | Ask readers to recall a colour after scrolling past the key. |
| Keep grid lines behind the labelled areas. | Imply measured distances between records. |

## Application translations

Pulse assigns blue to weather, ochre to energy and grey to systems. Archive reuses the first two tints for the collection and the inspector. Each application needs its own key because the meanings change.

The Daily drops the key altogether. A small outlined number identifies each story in the current list. Filtering changes that sequence, so the headline remains the reliable way to recognise a particular article. The Design System lays its demonstrations over a common grid, with an index for finding a control by name.

The Design System page (`showroom/system-cartographic.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The tints help a reader return to the inspector after scanning the collection. Proximity between two records means very little, however. A search can move them closer together without changing anything about their subjects. Neither distance nor direction expresses a relationship in this collection.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cartographic.html`) render and reset without errors.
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
| Ornamentation | 40 |
| Information density | 80 |
| Physical materiality | 25 |
| Visual expressiveness | 70 |
| Geometric abstraction | 90 |
| Chromatic richness | 45 |

## Sources

- [Library of Congress — US Census Office and Francis Amasa Walker, Statistical Atlas, 1874, sheet on settlement](https://www.loc.gov/resource/g3701gm.gct00008/?sp=32)
- [US Geological Survey — Historical Topographic Map Collection, programme from 1884](https://www.usgs.gov/programs/national-geospatial-program/historical-topographic-maps-preserving-past)
- [US Geological Survey — US Topo Map Symbol Guide](https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide)
