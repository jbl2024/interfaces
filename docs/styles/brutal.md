# Neo-Brutalism

**Classification:** Contemporary aesthetic · 2023 · Neubrutalism in web design
**Family:** Digital-native · **Collections:** Foundations
**Specimens:** `showroom/pulse-brutal.html` · `showroom/daily-brutal.html` · `showroom/archive-brutal.html` · `showroom/system-brutal.html` (all twelve component categories on one page) · `showroom/component-brutal.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.brutal`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py brutal`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Large type for the whole edition and small print for the selection.

“Four stories. One edition.” The Daily makes a small promise in a very large purple box. Choose Technology and see how many stories you can find.

## Design tokens

Resolved custom properties on `body.brutal`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f5de78` | Page background |
| `--fg` | `#151515` | Primary text and foreground |
| `--surface` | `#fffdf4` | Panel / raised surface |
| `--edge` | `#151515` | Borders, rules, separators |
| `--accent` | `#c7b5ee` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#151515` | Text/icon colour on accent fills |
| `--focus` | `#1b39c4` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo Black', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#f5de78`, `#151515`, `#c7b5ee`, `#fffdf4`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Space Grotesk stack, text `#151515` on `#f5de78`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 112.5px | 700 | 101.25px | -7.875px | #151515 |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Archivo Black | 30px | 700 | 46.5px | -1.8px | #151515 |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.metric` | Archivo Black | 150px | 700 | 150px | -12px | #151515 |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #151515 |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #151515 |
| `.summary strong` | Archivo Black | 22.5px | 700 | 34.875px | normal | #151515 |
| `.peak` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 112.5px | 61.44px | 45px |
| `.metric` | 150px | 84.48px | 75px |

### The Daily

Body: `16px/24.8px` Space Grotesk stack, text `#151515` on `#f5de78`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 112.5px | 700 | 101.25px | -7.875px | #151515 |
| `h2` | Archivo Black | 20.25px | 700 | 22.275px | normal | #151515 |
| `p` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `.brand` | Archivo Black | 30px | 700 | 46.5px | -1.8px | #151515 |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #151515 |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 112.5px | 61.44px | 45px |
| `h2` | 20.25px | 20.25px | 28.5px |

### Archive

Body: `16px/24.8px` Space Grotesk stack, text `#151515` on `#f5de78`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 112.5px | 700 | 101.25px | -7.875px | #151515 |
| `h2` | Archivo Black | 20.25px | 700 | 22.275px | normal | #151515 |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Archivo Black | 30px | 700 | 46.5px | -1.8px | #151515 |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #151515 |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 112.5px | 61.44px | 45px |

### Design System

Body: `16px/24.8px` Space Grotesk stack, text `#151515` on `#f5de78`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Archivo Black | 72px | 700 | 73.44px | -2.88px | #151515 |
| `h2` | Archivo Black | 18.75px | 700 | 24.375px | 1.5px | #151515 |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Space Grotesk | 16px | 400 | 24px | normal | #151515 |
| `select` | Space Grotesk | 16px | 400 | normal | normal | #151515 |
| `table` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #151515 |
| `th` | Space Grotesk | 13.5px | 700 | 20.925px | normal | #151515 |
| `td` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #151515 |
| `.badge` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #151515 |
| `summary` | Space Grotesk | 16px | 400 | 24.8px | normal | #151515 |
| `label` | Space Grotesk | 16px | 400 | 24px | normal | #151515 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.5px | #151515 |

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
| `.bar` | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 |
| `.energy` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.pulse-layout` | grid · 2 tracks · gap 26px | grid · 2 tracks · gap 26px | grid · 1 × 358px · gap 26px |
| `.panel` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.lead` | column span 2 · padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | column span 2 · padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.digest` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 |
| `.article-list` | grid · 2 × 604.5px · gap 15px | grid · 2 × 348.5px · gap 15px | block flow |
| `.lead` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 | flex · padding 12px 0px · bottom 5px solid #151515 |
| `.archive-layout` | block flow | block flow | block flow |
| `.lead` | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 | padding 24px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 9.75px · top 2px solid #151515 · bottom 2px solid #151515 | grid · 2 tracks · gap 16px · padding 9.75px · top 2px solid #151515 · bottom 2px solid #151515 | grid · 1 × 334.5px · gap 16px · padding 9.75px · top 2px solid #151515 · bottom 2px solid #151515 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 2px solid #151515 · bottom 2px solid #151515 | padding 15px · top 2px solid #151515 · bottom 2px solid #151515 | padding 15px · top 2px solid #151515 · bottom 2px solid #151515 |
| `.system-grid` | grid · 3 tracks · gap 22px | grid · 2 × 344px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px · top 3px solid #151515 · bottom 3px solid #151515 | padding 22px · top 3px solid #151515 · bottom 3px solid #151515 | padding 22px · top 3px solid #151515 · bottom 3px solid #151515 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #151515 | flex · padding 14px 0px · bottom 1px solid #151515 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #151515 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-brutal.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |
| Actions | `Disabled button` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |
| Selection | `Select` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |
| Binary state | `Checkbox` | Space Grotesk 16px · #151515 on #fffdf4 · shadow #151515 3px 3px 0px 0px · accent-color #c7b5ee |
| Navigation | `Nav button` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |
| Navigation | `Pressed nav button` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |
| Data table | `Table` | Space Grotesk 13.5px · #151515 |
| Data table | `Header cell` | Space Grotesk 13.5px/700 · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Data table | `Body cell` | Space Grotesk 13.5px · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Notification | `Alert panel` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 15px · shadow #151515 3px 3px 0px 0px |
| Modal dialog | `Dialog (opened)` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 16px |
| Progress | `Progress bar` | Space Grotesk 16px · #151515 · accent-color #c7b5ee |
| Progress | `Range input` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · shadow #151515 3px 3px 0px 0px · accent-color #c7b5ee |
| Status indicators | `Badge` | Space Grotesk 16px · #151515 · border 1px solid #151515 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Space Grotesk 11.7px · #151515 |
| Disclosure | `Disclosure` | Space Grotesk 16px · #151515 |
| Disclosure | `Summary` | Space Grotesk 16px · #151515 |
| Search | `Search input` | Space Grotesk 16px · #151515 on #fffdf4 · border 2px solid #151515 · padding 7.5px 10.5px · shadow #151515 3px 3px 0px 0px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#1b39c4` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#1b39c4` solid 3px, offset 4px |
| The Daily | `input` “” | `#1b39c4` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#1b39c4` solid 3px, offset 4px |
| Archive | `input` “” | `#1b39c4` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#1b39c4` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#1b39c4` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#1b39c4` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#c7b5ee`, text `#151515`, shadow #151515 3px 3px 0px 0px | bg `#c7b5ee`, text `#151515`, shadow #151515 3px 3px 0px 0px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#c7b5ee`, text `#151515`, shadow #151515 3px 3px 0px 0px, marker none |
| Pulse | `button` “Today” | bg `#c7b5ee`, text `#151515`, shadow #151515 3px 3px 0px 0px, marker none |
| Design System | `button` “Overview” | bg `#fffdf4`, text `#151515`, shadow #151515 3px 3px 0px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#151515` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f5de78` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 73 elements transition, 0 animate.
- **The Daily:** 0 of 58 elements transition, 0 animate.
- **Archive:** 0 of 69 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Give the changing information enough space to compete with the headings. The number of records found is often more useful than the size of the collection.

## Visual grammar

Set the largest words in Archivo Black. Black borders divide the yellow page into lilac and cream areas. Offset shadows sit below and to the right of the panels.

## Interaction

Keep the title and Save button separately reachable. A filter can move an illustration from a half-width slot into the full-width lead. Check both sizes.

## Do and do not

| Do | Do not |
|---|---|
| Distinguish the edition size from the current result count. | Leave the reader to count a long list by hand. |
| Keep the title close to its illustration. | Make the whole picture look like a button when only the title opens the story. |
| Check the focus outline against the black border. | Use a permanent shadow as the only sign of keyboard focus. |

## Application translations

- **Pulse** — The temperature takes up most of a lilac panel. The unit keys sit inside its lower edge.
- **The Daily** — Filter by Technology to move the computer illustration into the lead position.
- **Archive** — The result count sits below the search field in the same heavy frame.
- **Design System** — Compare a single step on the progress slider with the thickness of the frame around it.

The Design System page (`showroom/system-brutal.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The newspaper masthead reports the size of the complete edition even when the selection is empty. The catalogue has a separate count that updates as the reader types.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-brutal.html`) render and reset without errors.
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
| Ornamentation | 25 |
| Information density | 65 |
| Physical materiality | 10 |
| Visual expressiveness | 90 |
| Geometric abstraction | 80 |
| Chromatic richness | 65 |

## Sources

- [Eric Chung, LogRocket — 2023 · Neubrutalism in web design](https://blog.logrocket.com/ux-design/neubrutalism-web-design/)
- [Kate Moran, Nielsen Norman Group — Brutalism and Antidesign, 2017](https://www.nngroup.com/articles/brutalism-antidesign/)
- [Hayat Sheikh, Nielsen Norman Group — Neobrutalism, Definition and Best Practices, 2025](https://www.nngroup.com/articles/neobrutalism/)
- [Tori Hinn, Figma — Bringing new life to Figma’s brand, 2019](https://www.figma.com/blog/bringing-new-life-to-figmas-brand/)
