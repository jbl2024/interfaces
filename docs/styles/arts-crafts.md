# Arts and Crafts

**Classification:** Design tradition · 1891 · Kelmscott Press
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-arts-crafts.html` · `showroom/daily-arts-crafts.html` · `showroom/archive-arts-crafts.html` · `showroom/system-arts-crafts.html` (all twelve component categories on one page) · `showroom/component-arts-crafts.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.arts-crafts`; canonical composition profile `writing` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py arts-crafts`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Four drawings mark the beginnings of four stories.

The quickest way into Book III of The Well at the World’s End is by way of two short lines of red type. They give the chapter its name, “An Adventure in the Wood under the Mountains”. Just below, the first letter of the story has almost disappeared into the undergrowth.

## Design tokens

Resolved custom properties on `body.arts-crafts`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eee3c5` | Page background |
| `--fg` | `#34432b` | Primary text and foreground |
| `--surface` | `#f6eed5` | Panel / raised surface |
| `--edge` | `#7c845f` | Borders, rules, separators |
| `--accent` | `#71402d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Alegreya Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Alegreya', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#eee3c5`, `#34432b`, `#71402d`, `#f6eed5`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Alegreya Sans stack, text `#34432b` on `#eee3c5`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 67.5px | 600 | 74.25px | normal | #34432b |
| `h2` | Alegreya Sans | 10.8px | 700 | 16.2px | 0.756px | #34432b |
| `p` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `.brand` | Alegreya | 30px | 700 | normal | 1.2px | #34432b |
| `.kicker` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `.metric` | Alegreya | 99px | 700 | 89.1px | -7.92px | #34432b |
| `button` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `.state` | Alegreya Sans | 11.7px | 400 | 18.135px | normal | #34432b |
| `.footer` | Alegreya Sans | 10.8px | 400 | 16.74px | normal | #34432b |
| `.notice` | Alegreya Sans | 12px | 400 | 18.6px | normal | #34432b |
| `.summary strong` | Alegreya | 22.5px | 700 | 34.875px | normal | #34432b |
| `.peak` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Alegreya Sans stack, text `#34432b` on `#eee3c5`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 67.5px | 600 | 74.25px | normal | #34432b |
| `h2` | Alegreya | 51px | 600 | 56.1px | normal | #34432b |
| `p` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `.brand` | Alegreya | 30px | 700 | normal | 1.2px | #34432b |
| `.kicker` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `button` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `input` | Alegreya Sans | 11.25px | 400 | 17.4375px | normal | #34432b |
| `select` | Alegreya Sans | 11.25px | 400 | normal | normal | #34432b |
| `label` | Alegreya Sans | 11.25px | 400 | 17.4375px | normal | #34432b |
| `.footer` | Alegreya Sans | 10.8px | 400 | 16.74px | normal | #34432b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Alegreya Sans stack, text `#34432b` on `#eee3c5`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 67.5px | 600 | 74.25px | normal | #34432b |
| `h2` | Alegreya Sans | 10.8px | 700 | 16.2px | 0.756px | #34432b |
| `p` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `.brand` | Alegreya | 30px | 700 | normal | 1.2px | #34432b |
| `.kicker` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `button` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `input` | Alegreya Sans | 11.25px | 400 | 17.4375px | normal | #34432b |
| `select` | Alegreya Sans | 11.25px | 400 | normal | normal | #34432b |
| `label` | Alegreya Sans | 11.25px | 400 | 17.4375px | normal | #34432b |
| `.footer` | Alegreya Sans | 10.8px | 400 | 16.74px | normal | #34432b |
| `.notice` | Alegreya Sans | 12px | 400 | 18.6px | normal | #34432b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Alegreya Sans stack, text `#34432b` on `#eee3c5`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 72px | 700 | 73.44px | -2.88px | #34432b |
| `h2` | Alegreya | 21px | 600 | normal | 1.68px | #34432b |
| `p` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `.kicker` | Alegreya Sans | 10.2px | 700 | 15.81px | 0.816px | #34432b |
| `button` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `input` | Alegreya Sans | 16px | 400 | 24px | normal | #34432b |
| `select` | Alegreya Sans | 16px | 400 | normal | normal | #34432b |
| `table` | Alegreya Sans | 13.5px | 400 | 20.925px | normal | #34432b |
| `th` | Alegreya Sans | 13.5px | 700 | 20.925px | normal | #34432b |
| `td` | Alegreya Sans | 13.5px | 400 | 20.925px | normal | #34432b |
| `.badge` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `.state` | Alegreya Sans | 11.7px | 400 | 18.135px | normal | #34432b |
| `summary` | Alegreya Sans | 16px | 400 | 24.8px | normal | #34432b |
| `label` | Alegreya Sans | 16px | 400 | 24px | normal | #34432b |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.68px | #34432b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `writing` (entry `arts-crafts` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f | flex · padding 12px 0px · bottom 4px double #7c845f |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #7c845f | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid #7c845f | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #7c845f |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f | flex · padding 9px 0px 0px · top 1px solid #7c845f |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #7c845f · bottom 1px solid #7c845f | padding 15px · top 1px solid #7c845f · bottom 1px solid #7c845f | padding 15px · top 1px solid #7c845f · bottom 1px solid #7c845f |
| `.system-grid` | grid · 2 × 523px · gap 32px | grid · 2 × 331px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 3px double #7c845f · bottom 3px double #7c845f | padding 26px 22px · top 3px double #7c845f · bottom 3px double #7c845f | padding 22px · top 3px double #7c845f · bottom 3px double #7c845f |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #7c845f | flex · padding 14px 0px · bottom 1px solid #7c845f | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #7c845f |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-arts-crafts.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 7.5px 10.5px |
| Actions | `Disabled button` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 7.5px 10.5px |
| Selection | `Select` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Alegreya Sans 16px · #34432b on #f6eed5 · accent-color #71402d |
| Navigation | `Nav button` | Alegreya Sans 16px · #ffffff on #71402d · border 1px solid #71402d · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Alegreya Sans 16px · #ffffff on #71402d · border 1px solid #71402d · padding 7.5px 10.5px |
| Data table | `Table` | Alegreya Sans 13.5px · #34432b |
| Data table | `Header cell` | Alegreya Sans 13.5px/700 · #34432b · border bottom 1px solid #7c845f · padding 10px 6px |
| Data table | `Body cell` | Alegreya Sans 13.5px · #34432b · border bottom 1px solid #7c845f · padding 10px 6px |
| Notification | `Alert panel` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 15px |
| Modal dialog | `Dialog (opened)` | Alegreya Sans 16px · #34432b on #f6eed5 · border 2px solid #7c845f · padding 28px |
| Progress | `Progress bar` | Alegreya Sans 16px · #34432b · accent-color #71402d |
| Progress | `Range input` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · accent-color #71402d |
| Status indicators | `Badge` | Alegreya Sans 16px · #34432b · border 1px solid #7c845f · padding 4.5px 9px |
| Status indicators | `Status indicator` | Alegreya Sans 11.7px · #34432b |
| Disclosure | `Disclosure` | Alegreya Sans 16px · #34432b · border bottom 1px solid #7c845f · padding 12px 0px |
| Disclosure | `Summary` | Alegreya Sans 16px · #34432b |
| Search | `Search input` | Alegreya Sans 16px · #34432b on #f6eed5 · border 1px solid #7c845f · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#f6eed5`, text `#34432b` | bg `#f6eed5`, text `#34432b`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f6eed5`, text `#34432b` | bg `#f6eed5`, text `#34432b`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f6eed5`, text `#34432b` | bg `#f6eed5`, text `#34432b`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f6eed5`, text `#34432b` | bg `#f6eed5`, text `#34432b`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#71402d`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#71402d`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#71402d`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#34432b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#eee3c5` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 90 elements transition, 0 animate.
- **The Daily:** 0 of 65 elements transition, 0 animate.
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

Locate the beginning of a story twice, first by the drawing and then by the author’s name once the drawing has gone.

## Visual grammar

Fine rules enclose the wide edition. Green line drawings sit on tinted fields. The lead spans the height of two neighbouring stories.

## Interaction

Open the library headline and go back to the edition. The three openings in the façade identify the first story.

## Do and do not

| Do | Do not |
|---|---|
| Give each drawing enough room to identify the story. | Carry every illustration into the reading column. |
| Keep the byline with the headline. | Make readers remember the position of a picture. |
| Leave a clear space inside a decorated number. | Run the ornament through the digits. |

## Application translations

- **Pulse** — A double rule separates the pale reading sheet from its surroundings.
- **The Daily** — The library drawing gives way to a fine rule above Maya Keller’s byline.
- **Archive** — An atlas of signs opens while its neighbours remain in the catalogue.
- **Design System** — Leaf-shaped frames enclose the numbers above the component studies.

The Design System page (`showroom/system-arts-crafts.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The outside border identifies the extent of the sheet. It gives little help in finding a particular entry.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-arts-crafts.html`) render and reset without errors.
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
| Ornamentation | 70 |
| Information density | 50 |
| Physical materiality | 75 |
| Visual expressiveness | 60 |
| Geometric abstraction | 45 |
| Chromatic richness | 40 |

## Sources

- [William Morris, The Well at the World’s End, opening of Book III, Metropolitan Museum of Art (image)](https://collectionapi.metmuseum.org/api/collection/v1/iiif/354288/1348880/main-image)
- [Metropolitan Museum of Art, The Well at the World’s End, Kelmscott Press, 1896](https://www.metmuseum.org/art/collection/search/354288)
- [Victoria and Albert Museum, William Morris, literature and book design](https://www.vam.ac.uk/articles/william-morris-text)
- [William Morris Archive, University of Iowa, Introduction to the Kelmscott Press](https://morrisarchive.lib.uiowa.edu/exhibits/show/bookarts/kelmscottpress/bookarts-kp-introduction)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
