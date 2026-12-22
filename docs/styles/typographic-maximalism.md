# Typographic Maximalism

**Classification:** Design tradition · Expressive display typography
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-typographic-maximalism.html` · `showroom/daily-typographic-maximalism.html` · `showroom/archive-typographic-maximalism.html` · `showroom/system-typographic-maximalism.html` (all twelve component categories on one page) · `showroom/component-typographic-maximalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.typographic-maximalism`; canonical composition profile `typewall` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py typographic-maximalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Five words take five lines in the exhibition headline.

“An” has a whole line to itself. So does “exhibition”. By the time the fourth headline in The Daily gets to “signs”, five words have taken up five lines. The longer headline above it in the right column fits into four.

## Design tokens

Resolved custom properties on `body.typographic-maximalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#efe5cc` | Page background |
| `--fg` | `#221e25` | Primary text and foreground |
| `--surface` | `#f7efd9` | Panel / raised surface |
| `--edge` | `#221e25` | Borders, rules, separators |
| `--accent` | `#7d214c` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Unbounded', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#efe5cc`, `#221e25`, `#7d214c`, `#f7efd9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#221e25` on `#efe5cc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 127.5px | 900 | 114.75px | -9.5625px | #221e25 |
| `h2` | IBM Plex Sans | 15px | 700 | 22.5px | 1.05px | #221e25 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #221e25 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `.metric` | Unbounded | 180px | 700 | 180px | -15.3px | #221e25 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #221e25 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #221e25 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #221e25 |
| `.summary strong` | Unbounded | 22.5px | 700 | 34.875px | normal | #221e25 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 127.5px | 72.96px | 37.5px |
| `.metric` | 180px | 130.56px | 89.7px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#221e25` on `#efe5cc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 127.5px | 900 | 114.75px | -9.5625px | #221e25 |
| `h2` | Unbounded | 60px | 900 | 57px | -2.7px | #221e25 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #221e25 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #221e25 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #221e25 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #221e25 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #221e25 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 127.5px | 72.96px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#221e25` on `#efe5cc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 127.5px | 900 | 114.75px | -9.5625px | #221e25 |
| `h2` | IBM Plex Sans | 15px | 700 | 22.5px | 1.05px | #221e25 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #221e25 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #221e25 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #221e25 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #221e25 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #221e25 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #221e25 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 127.5px | 72.96px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#221e25` on `#efe5cc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 127.5px | 900 | 114.75px | -9.5625px | #221e25 |
| `h2` | Unbounded | 36px | 900 | 36px | -1.8px | #221e25 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #221e25 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #221e25 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #221e25 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #221e25 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #221e25 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #221e25 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #221e25 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #221e25 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #221e25 |
| `.component-number` | monospace | 10.5px | 400 | normal | -1.8px | #221e25 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 127.5px | 53.76px | 39px |
| `h2` | 36px | 22.5px | 22.5px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `typewall` (entry `typographic-maximalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 |
| `.article-list` | grid · 2 tracks · gap 32px | grid · 2 tracks · gap 32px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 | flex · padding 12px 0px · bottom 8px solid #221e25 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · top 2px solid #221e25 · bottom 1px solid #221e25 | grid · 2 tracks · gap 16px · padding 25px 0px · top 2px solid #221e25 · bottom 1px solid #221e25 | grid · 1 × 358px · gap 16px · padding 22px 0px · top 2px solid #221e25 · bottom 1px solid #221e25 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 | flex · padding 9px 0px 0px · top 1px solid #221e25 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #221e25 · bottom 1px solid #221e25 | padding 15px · top 1px solid #221e25 · bottom 1px solid #221e25 | padding 15px · top 1px solid #221e25 · bottom 1px solid #221e25 |
| `.system-grid` | grid · 3 tracks · gap 30px | grid · 2 × 342px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px 0px · top 6px solid #221e25 | padding 24px 22px · top 6px solid #221e25 | padding 22px · top 6px solid #221e25 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #221e25 | flex · padding 14px 0px · bottom 1px solid #221e25 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #221e25 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-typographic-maximalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #221e25 on #f7efd9 · accent-color #7d214c |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #7d214c · border 1px solid #7d214c · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #7d214c · border 1px solid #7d214c · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #221e25 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #221e25 · border bottom 1px solid #221e25 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #221e25 · border bottom 1px solid #221e25 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 2px solid #221e25 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #221e25 · accent-color #7d214c |
| Progress | `Range input` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · accent-color #7d214c |
| Status indicators | `Badge` | IBM Plex Sans 16px · #221e25 · border 1px solid #221e25 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #221e25 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #221e25 · border bottom 1px solid #221e25 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #221e25 |
| Search | `Search input` | IBM Plex Sans 16px · #221e25 on #f7efd9 · border 1px solid #221e25 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#7d214c`, text `#ffffff` | bg `#7d214c`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f7efd9`, text `#221e25` | bg `#f7efd9`, text `#221e25`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f7efd9`, text `#221e25` | bg `#f7efd9`, text `#221e25`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f7efd9`, text `#221e25` | bg `#f7efd9`, text `#221e25`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#7d214c`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#7d214c`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#7d214c`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#221e25` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#efe5cc` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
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

Use the same edition at both widths. Compare the longest title with the one that takes the most lines.

## Visual grammar

Two wide columns give way to a single stack. The secondary headlines shrink from 72 pixels at 1,440 to 28.5 at 390.

## Interaction

Open the exhibition story. The heading shrinks in the wide layout and grows slightly on a phone.

## Do and do not

| Do | Do not |
|---|---|
| Test the headlines with the intended typeface loaded. | Predict line count from character count. |
| Read the final word at both widths. | Assume a narrower window means more lines. |
| Keep the summary clear of the last line. | Make the headline cover the save button. |

## Application translations

- **Pulse** — Four characters fill the weather reading at 180 pixels on a wide screen.
- **The Daily** — At 1,440 pixels the five words of the exhibition headline occupy five lines.
- **Archive** — A large underlined title returns at a smaller size in the left inspector.
- **Design System** — A small percentage below the slider records a one-point change.

The Design System page (`showroom/system-typographic-maximalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The tested wraps depend on font metrics, available width and zoom. The short word An can fill a line by itself.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-typographic-maximalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 50 |
| Ornamentation | 55 |
| Information density | 95 |
| Physical materiality | 5 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 35 |

## Sources

- [Letterform Archive, The Proliferation of Wood Type and Its Impact on Typographic Norms](https://letterformarchive.org/events/view/the-proliferation-of-19th-and-20th-century-wood-type-and-its-impact-on-typographic-norms/)
- [Hamilton Wood Type & Printing Museum, What Is Wood Type?](https://woodtype.org/pages/what-is-wood-type)
- [Rob Roy Kelly American Wood Type Collection, University of Texas at Austin, Antique XXX Condensed, box 031](https://rrk.finearts.utexas.edu/woodtype/antique/egyptian/antique-xxx-condensed/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
