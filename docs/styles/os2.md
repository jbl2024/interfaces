# OS/2 Warp

**Classification:** Interface paradigm · 1994 · OS/2 Warp
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-os2.html` · `showroom/daily-os2.html` · `showroom/archive-os2.html` · `showroom/system-os2.html` (all twelve component categories on one page) · `showroom/component-os2.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.os2`; canonical composition profile `documents` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py os2`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A teal desktop where a saved title keeps its letter as the collection changes order.

There’s room for a printer in the folder with the annual accounts. The same printer can sit in another folder beside the artwork for the office Christmas card. In OS/2 Warp you could put a shadow of the printer in each.

## Design tokens

Resolved custom properties on `body.os2`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#087d80` | Page background |
| `--fg` | `#151619` | Primary text and foreground |
| `--surface` | `#c0c0c0` | Panel / raised surface |
| `--edge` | `#222127` | Borders, rules, separators |
| `--accent` | `#512d78` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#211038` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--lit` | `#f8f8f8` | Style-specific token |
| `--paper` | `#f4f4ef` | Style-specific token |
| `--selection` | `#f4dc83` | Style-specific token |
| `--shadow` | `#66666b` | Style-specific token |

**Palette:** `#087d80`, `#c0c0c0`, `#512d78`, `#f4dc83`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Arimo stack, text `#151619` on `#087d80`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 30px | 700 | 34.5px | normal | #ffffff |
| `h2` | Arimo | 12px | 700 | 18px | 0.84px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `.metric` | IBM Plex Sans | 48px | 700 | 43.2px | -0.96px | #151619 |
| `button` | Arimo | 13.05px | 400 | 20.2275px | normal | #151619 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #151619 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #151619 |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #151619 |
| `.summary strong` | IBM Plex Sans | 22.5px | 700 | 34.875px | normal | #151619 |
| `.peak` | Arimo | 16px | 400 | 24.8px | normal | #151619 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 21px | 37.5px |
| `.metric` | 48px | 33px | 33px |

### The Daily

Body: `16px/24.8px` Arimo stack, text `#151619` on `#087d80`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 30px | 700 | 34.5px | normal | #ffffff |
| `h2` | IBM Plex Sans | 20.25px | 700 | 25.3125px | normal | #151619 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `button` | Arimo | 13.05px | 400 | 20.2275px | normal | #151619 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #151619 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #151619 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #151619 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #151619 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 21px | 37.5px |
| `h2` | 20.25px | 15.75px | 15.75px |

### Archive

Body: `16px/24.8px` Arimo stack, text `#151619` on `#087d80`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 30px | 700 | 34.5px | normal | #ffffff |
| `h2` | Arimo | 10.8px | 700 | 16.2px | 0.756px | #151619 |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | normal | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #f0eafa |
| `button` | Arimo | 13.05px | 400 | 20.2275px | normal | #151619 |
| `input` | Arimo | 11.25px | 400 | 17.4375px | normal | #151619 |
| `select` | Arimo | 11.25px | 400 | normal | normal | #151619 |
| `label` | Arimo | 11.25px | 400 | 17.4375px | normal | #151619 |
| `.footer` | Arimo | 10.8px | 400 | 16.74px | normal | #151619 |
| `.notice` | Arimo | 12px | 400 | 18.6px | normal | #151619 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 21px | 37.5px |

### Design System

Body: `16px/24.8px` Arimo stack, text `#151619` on `#087d80`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 30px | 700 | 34.5px | normal | #ffffff |
| `h2` | IBM Plex Sans | 12px | 700 | 15.6px | 0.96px | #ffffff |
| `p` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `.kicker` | Arimo | 10.2px | 700 | 15.81px | 0.816px | #ffffff |
| `button` | Arimo | 13.05px | 400 | 20.2275px | normal | #151619 |
| `input` | Arimo | 16px | 400 | 24px | normal | #151619 |
| `select` | Arimo | 16px | 400 | normal | normal | #151619 |
| `table` | Arimo | 13.5px | 400 | 20.925px | normal | #151619 |
| `th` | Arimo | 13.5px | 700 | 20.925px | normal | #151619 |
| `td` | Arimo | 13.5px | 400 | 20.925px | normal | #151619 |
| `.badge` | Arimo | 16px | 400 | 24.8px | normal | #151619 |
| `.state` | Arimo | 11.7px | 400 | 18.135px | normal | #151619 |
| `summary` | Arimo | 16px | 400 | 24.8px | normal | #151619 |
| `label` | Arimo | 16px | 400 | 24px | normal | #151619 |
| `.component-number` | monospace | 10.5px | 400 | normal | 0.96px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `documents` (entry `os2` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | padding 8px · top 1px solid #797979 · bottom 1px solid #797979 | padding 8px · top 1px solid #797979 · bottom 1px solid #797979 | padding 8px · top 1px solid #797979 · bottom 1px solid #797979 |
| `.footer` | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 |
| `.article-list` | grid · 2 × 538px · gap 24px | grid · 2 × 348.969px · gap 24px | block flow |
| `.footer` | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.filter` | flex · padding 18px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 18px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 18px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 | flex · padding 6px 10px · top 1px solid #352443 · bottom 1px solid #352443 |
| `.data-row` | padding 16px · top 1px solid #222127 · bottom 1px solid #222127 | padding 16px · top 1px solid #222127 · bottom 1px solid #222127 | padding 16px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.footer` | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 6px 8px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #222127 · bottom 1px solid #222127 | padding 15px · top 1px solid #222127 · bottom 1px solid #222127 | padding 15px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.system-grid` | grid · 3 tracks · gap 24px | grid · 2 × 348.969px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px · top 1px solid #222127 · bottom 1px solid #222127 | padding 22px · top 1px solid #222127 · bottom 1px solid #222127 | padding 22px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.reference-index` | flex · padding 18px · top 1px solid #222127 · bottom 1px solid #222127 | flex · padding 18px · top 1px solid #222127 · bottom 1px solid #222127 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #222127 · bottom 1px solid #222127 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-os2.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arimo 13.05px · #151619 on #c0c0c0 · border 1px solid #343438 · padding 4px 15px · shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset |
| Actions | `Disabled button` | Arimo 13.05px · #767676 on #c0c0c0 · border 1px solid #343438 · padding 4px 15px · shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset · opacity 0.55 |
| Form validation | `Text input` | Arimo 16px · #151619 on #f4f4ef · border 1px solid #777777 · padding 7.5px 10.5px · shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset |
| Selection | `Select` | Arimo 16px · #151619 on #f4f4ef · border 1px solid #777777 · padding 7.5px 10.5px · shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset |
| Binary state | `Checkbox` | Arimo 16px · #151619 on #f4f4ef · border 1px solid #343438 · padding 7.5px 10.5px · shadow #999999 1px 1px 0px 0px inset, #ffffff -1px -1px 0px 0px inset · accent-color #512d78 |
| Navigation | `Nav button` | Arimo 13.05px · #151619 on #f4dc83 · border 1px solid #806b3c · padding 4px 15px · shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset |
| Navigation | `Pressed nav button` | Arimo 13.05px · #151619 on #f4dc83 · border 1px solid #806b3c · padding 4px 15px · shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset |
| Data table | `Table` | Arimo 13.5px · #151619 |
| Data table | `Header cell` | Arimo 13.5px/700 · #151619 · border bottom 1px solid #222127 · padding 10px 6px |
| Data table | `Body cell` | Arimo 13.5px · #151619 · border bottom 1px solid #222127 · padding 10px 6px |
| Notification | `Alert panel` | Arimo 16px · #151619 on #c0c0c0 · border 1px solid #222127 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arimo 16px · #151619 on #c0c0c0 · border 2px solid #222127 · padding 28px |
| Progress | `Progress bar` | Arimo 16px · #151619 · accent-color #512d78 |
| Progress | `Range input` | Arimo 16px · #151619 on #c0c0c0 · border 1px solid #222127 · accent-color #512d78 |
| Status indicators | `Badge` | Arimo 16px · #151619 · border 1px solid #222127 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Arimo 11.7px · #151619 |
| Disclosure | `Disclosure` | Arimo 16px · #151619 · border bottom 1px solid #222127 · padding 12px 0px |
| Disclosure | `Summary` | Arimo 16px · #151619 |
| Search | `Search input` | Arimo 16px · #151619 on #f4f4ef · border 1px solid #777777 · padding 7.5px 10.5px · shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#211038` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#211038` solid 3px, offset 4px |
| The Daily | `input` “” | `#211038` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#211038` solid 3px, offset 4px |
| Archive | `input` “” | `#211038` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#211038` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#211038` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#211038` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#f4dc83`, text `#151619`, shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset | bg `#d3d3d3`, text `#151619`, shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c0c0c0`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset | bg `#d3d3d3`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c0c0c0`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset | bg `#d3d3d3`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c0c0c0`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset | bg `#d3d3d3`, text `#151619`, shadow #f8f8f8 2px 2px 0px 0px inset, #66666b -2px -2px 0px 0px inset, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#f4dc83`, text `#151619`, shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset, marker none |
| Pulse | `button` “Today” | bg `#f4dc83`, text `#151619`, shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset, marker none |
| Design System | `button` “Overview” | bg `#f4dc83`, text `#151619`, shadow #66666b 1px 1px 0px 0px inset, #f8f8f8 -1px -1px 0px 0px inset, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#767676` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#087d80` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
- **Archive:** 0 of 79 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The letter identifies a catalogue entry in every sort order. The saved view filters a single collection. Warp shadows are the historical comparison for seeing one object in several places.

## Visual grammar

On a wide screen two columns of grey tiles sit on teal beside the inspector. Violet title bars mark the different areas and a yellow button with a tick marks a saved entry.

## Interaction

Save A language of grids. Sort by year, show the saved list and open the title. Removing the saved mark leaves the inspector open even when the list is empty.

## Do and do not

| Do | Do not |
|---|---|
| Keep the record letter with the title when sorting. | Use the position in the list as a permanent identifier. |
| Give the saved entry a tick and a text label. | Use yellow alone to distinguish a saved record. |
| Name the record in a confirmation question. | Expect readers to identify it from a window behind the dialog. |

## Application translations

- **Pulse** — The Weather link and the violet title bar repeat a small sun and cloud.
- **The Daily** — The printed journal story moves from 02 to 01 when it is the only saved story on view.
- **Archive** — Sorting by year moves A language of grids from first to last. The A and the saved mark follow it.
- **Design System** — The modal asks about a record without naming it. Escape returns focus to Open dialog.

The Design System page (`showroom/system-os2.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A count of zero in the filtered list can coexist with a full description in the inspector. Show all restores the complete list.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-os2.html`) render and reset without errors.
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
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 75 |
| Visual expressiveness | 35 |
| Geometric abstraction | 75 |
| Chromatic richness | 70 |

## Sources

- [OS/2 Museum — OS/2 Timeline, October 1994](https://www.os2museum.com/wp/os2-history/os2-timeline/)
- [IBM — WorkSpace On-Demand 2.0 Handbook, glossary, Workplace Shell, p. 376](https://public.dhe.ibm.com/software/network/workspace/publications/sg24511700.pdf)
- [Peter G. Magid and Ira H. Schneider — OS/2 Warp Uncensored, IDG Books, 1995, pp. 132–133, figures 5-4 and 5-5](https://ftpmirror.your.org/pub/misc/bitsavers/pdf/ibm/pc/os2/OS2_3.x/Magid_-_OS2_Warp_Uncensored_1995.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
