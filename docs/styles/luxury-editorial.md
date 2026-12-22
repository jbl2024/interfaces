# Luxury Editorial

**Classification:** Design tradition · 1934–1958 · Brodovitch at Harper’s Bazaar
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-luxury-editorial.html` · `showroom/daily-luxury-editorial.html` · `showroom/archive-luxury-editorial.html` · `showroom/system-luxury-editorial.html` (all twelve component categories on one page) · `showroom/component-luxury-editorial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.luxury-editorial`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py luxury-editorial`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Fine serif type and broad margins around a single illustrated story.

Cover the photograph on the left of Beauties of Our Time and you can still make out Marella Agnelli’s silhouette. It follows the changing line lengths on the facing page.

## Design tokens

Resolved custom properties on `body.luxury-editorial`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f4eee0` | Page background |
| `--fg` | `#292523` | Primary text and foreground |
| `--surface` | `#f4eee0` | Panel / raised surface |
| `--edge` | `#b9ad9a` | Borders, rules, separators |
| `--accent` | `#79624a` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'DM Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Bodoni Moda', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#f4eee0`, `#292523`, `#79624a`, `#f4eee0`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.metric` | Bodoni Moda | 165px | 400 | 165px | -9.9px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #292523 |
| `.summary strong` | Bodoni Moda | 22.5px | 700 | 34.875px | normal | #292523 |
| `.peak` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |
| `.metric` | 165px | 99.84px | 90px |

### The Daily

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | Bodoni Moda | 63px | 400 | 66.78px | -1.89px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #292523 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |
| `h2` | 63px | 38.4px | 28.5px |

### Archive

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #292523 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |

### Design System

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | Bodoni Moda | 25.5px | 400 | normal | 2.04px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 16px | 400 | 24px | normal | #292523 |
| `select` | DM Sans | 16px | 400 | normal | normal | #292523 |
| `table` | DM Sans | 13.5px | 400 | 20.925px | normal | #292523 |
| `th` | DM Sans | 13.5px | 700 | 20.925px | normal | #292523 |
| `td` | DM Sans | 13.5px | 400 | 20.925px | normal | #292523 |
| `.badge` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #292523 |
| `summary` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `label` | DM Sans | 16px | 400 | 24px | normal | #292523 |
| `.component-number` | monospace | 10.5px | 400 | normal | 2.04px | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `ceremony` (entry `luxury-editorial` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.data-row` | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #b7ad9a | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #b7ad9a | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #b7ad9a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a |
| `.system-grid` | grid · 2 × 520px · gap 60px | grid · 2 × 325.922px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px 0px · top 1px solid #b7ad9a | padding 26px 22px · top 1px solid #b7ad9a | padding 22px 0px · top 1px solid #b7ad9a |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #b9ad9a | flex · padding 14px 0px · bottom 1px solid #b9ad9a | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #b9ad9a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-luxury-editorial.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | DM Sans 16px · #292523 · border bottom 1px solid #79624a · padding 10.5px 0px |
| Actions | `Disabled button` | DM Sans 16px · #292523 · border bottom 1px solid #79624a · padding 10.5px 0px · opacity 0.55 |
| Form validation | `Text input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |
| Selection | `Select` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |
| Binary state | `Checkbox` | DM Sans 16px · #292523 on #f4eee0 · accent-color #79624a |
| Navigation | `Nav button` | DM Sans 16px · #ffffff on #79624a · border bottom 1px solid #79624a · padding 10.5px 0px |
| Navigation | `Pressed nav button` | DM Sans 16px · #ffffff on #79624a · border bottom 1px solid #79624a · padding 10.5px 0px |
| Data table | `Table` | DM Sans 13.5px · #292523 |
| Data table | `Header cell` | DM Sans 13.5px/700 · #292523 · border bottom 1px solid #b9ad9a · padding 10px 6px |
| Data table | `Body cell` | DM Sans 13.5px · #292523 · border bottom 1px solid #b9ad9a · padding 10px 6px |
| Notification | `Alert panel` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 15px |
| Modal dialog | `Dialog (opened)` | DM Sans 16px · #292523 on #f4eee0 · border 2px solid #b9ad9a · padding 28px |
| Progress | `Progress bar` | DM Sans 16px · #292523 · accent-color #79624a |
| Progress | `Range input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · accent-color #79624a |
| Status indicators | `Badge` | DM Sans 16px · #292523 · border 1px solid #b9ad9a · padding 4.5px 9px |
| Status indicators | `Status indicator` | DM Sans 11.7px · #292523 |
| Disclosure | `Disclosure` | DM Sans 16px · #292523 · border bottom 1px solid #b9ad9a · padding 12px 0px |
| Disclosure | `Summary` | DM Sans 16px · #292523 |
| Search | `Search input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#79624a`, text `#ffffff` | bg `#79624a`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#79624a`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#79624a`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#79624a`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#292523` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f4eee0` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 66 elements transition, 0 animate.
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

The length of the interval between an illustration and its headline depends on the height of the window as well as the space on the page.

## Visual grammar

The large serif headline sits below a drawing in brown on beige. In the reading view the byline and title lead directly into the summary.

## Interaction

Open the library story and compare the distance to the first sentence. In Archive selecting a title fills the space above the list.

## Do and do not

| Do | Do not |
|---|---|
| Check where the headline falls on a phone. | Assume the picture and headline fit in the first view. |
| Leave the byline beside the title when the drawing goes. | Repeat a large illustration above the article text. |
| Keep related dates close enough to compare. | Give every table row the space of a lead story. |

## Application translations

- **Pulse** — Small unit controls sit below the centred temperature. Energy and Systems follow.
- **The Daily** — The library roof comes into view before the headline. Opening the story removes the illustration.
- **Archive** — The selected description appears above the first title in the collection.
- **Design System** — Short table rows bring the two dates together below the sort control.

The Design System page (`showroom/system-luxury-editorial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A page turn can reveal a complete spread. A phone may show only part of the picture before the reader has to scroll.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-luxury-editorial.html`) render and reset without errors.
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
| Ornamentation | 65 |
| Information density | 35 |
| Physical materiality | 45 |
| Visual expressiveness | 65 |
| Geometric abstraction | 90 |
| Chromatic richness | 25 |

## Sources

- [The Metropolitan Museum of Art — Alexey Brodovitch, Modern Art Index Project](https://www.metmuseum.org/research-centers/leonard-a-lauder-research-center/research-resources/modern-art-index-project/brodovitch)
- [The Metropolitan Museum of Art — Richard Avedon, Marella Agnelli, 1953, printed 1981](https://www.metmuseum.org/art/collection/search/265032)
- [Phillips — Richard Avedon, Marella Agnelli, lot 36, catalogue essay on Beauties of Our Time](https://www.phillips.com/detail/richard-avedon/UK040213/36)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
