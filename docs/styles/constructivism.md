# Constructivism

**Classification:** Historical reference · 1923 · El Lissitzky’s For the Voice
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-constructivism.html` · `showroom/daily-constructivism.html` · `showroom/archive-constructivism.html` · `showroom/system-constructivism.html` (all twelve component categories on one page) · `showroom/component-constructivism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.constructivism`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py constructivism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Diagonal composition, bold geometric shapes and directional typography.

Suppose you have to find a poem while an audience waits. In 1923 El Lissitzky gave a book of verse a device familiar from an address book. He cut a thumb index into the pages. You could open the book at the poem you wanted without first looking up a page number.

## Design tokens

Resolved custom properties on `body.constructivism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `constructivism.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#c9c0ae` | Page background |
| `--fg` | `#201e1a` | Primary text and foreground |
| `--surface` | `#f8efd9` | Panel / raised surface |
| `--edge` | `#817767` | Borders, rules, separators |
| `--accent` | `#b72b23` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#f8efd9` | Text/icon colour on accent fills |
| `--focus` | `#23618b` | Keyboard focus ring colour |
| `--font` | `Arial,sans-serif` | Body font stack |
| `--font-display` | `Impact,'Arial Black','Liberation Sans Narrow',sans-serif` | Display / heading font stack |
| `--body` | `'Arial',sans-serif` | Style-specific token |
| `--display` | `Impact,'Arial Black','Liberation Sans Narrow',sans-serif` | Style-specific token |
| `--ink` | `#201e1a` | Style-specific token |
| `--light` | `#f8efd9` | Style-specific token |
| `--paper` | `#e9dfc7` | Style-specific token |
| `--red` | `#b72b23` | Style-specific token |
| `--rule` | `#817767` | Style-specific token |

**Palette:** `#e9dfc7`, `#201e1a`, `#b72b23`, `#f8efd9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/23.2px` Arial stack, text `#201e1a` on `#c9c0ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Impact | 152px | 900 | 120.08px | -9.88px | #201e1a |
| `h2` | Impact | 75px | 900 | 66px | -1.875px | #f8efd9 |
| `p` | Arial | 16px | 700 | 23.2px | normal | #f8efd9 |
| `.kicker` | Arial | 12px | 900 | 17.4px | 1.56px | #f8efd9 |
| `button` | Arial | 14px | 700 | 16.1px | normal | #201e1a |
| `table` | Arial | 13px | 400 | 18.85px | normal | #f8efd9 |
| `th` | Arial | 13px | 700 | 18.85px | normal | #f8efd9 |
| `td` | Arial | 13px | 400 | 18.85px | normal | #f8efd9 |
| `summary` | Arial | 13px | 400 | 18.85px | normal | #f8efd9 |
| `.footer` | Arial | 10.8px | 400 | 15.66px | normal | #201e1a |
| `.chart-note` | Arial | 12px | 400 | 17.4px | normal | #f8efd9 |
| `.edition` | Arial | 13px | 700 | 20.15px | normal | #201e1a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 152px | 99.84px | 54.6px |
| `h2` | 75px | 40.704px | 39px |
| `.edition` | 13px | 13px | 10px |

### The Daily

Body: `16px/23.2px` Arial stack, text `#201e1a` on `#c9c0ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Impact | 110px | 900 | 99px | -5.5px | #201e1a |
| `h2` | Arial | 18px | 900 | 19.8px | 0.45px | #201e1a |
| `p` | Arial | 12px | 900 | 17.4px | 1.56px | #b72b23 |
| `.kicker` | Arial | 12px | 900 | 17.4px | 1.56px | #b72b23 |
| `button` | Arial | 14px | 700 | 16.1px | normal | #201e1a |
| `input` | Arial | 14px | 400 | normal | normal | #201e1a |
| `select` | Arial | 14px | 400 | normal | normal | #201e1a |
| `label` | Arial | 13px | 700 | 19.5px | normal | #201e1a |
| `.footer` | Arial | 10.8px | 400 | 15.66px | normal | #201e1a |
| `.edition` | Arial | 13px | 700 | 20.15px | normal | #201e1a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 110px | 65.28px | 48px |
| `.edition` | 13px | 13px | 10px |

### Archive

Body: `16px/23.2px` Arial stack, text `#201e1a` on `#c9c0ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Impact | 110px | 900 | 99px | -5.5px | #201e1a |
| `h2` | Impact | 75px | 900 | 65.25px | -1.875px | #f8efd9 |
| `p` | Arial | 12px | 900 | 17.4px | 1.56px | #b72b23 |
| `.kicker` | Arial | 12px | 900 | 17.4px | 1.56px | #f8efd9 |
| `button` | Arial | 14px | 700 | 16.1px | normal | #201e1a |
| `input` | Arial | 14px | 400 | normal | normal | #201e1a |
| `select` | Arial | 14px | 400 | normal | normal | #201e1a |
| `label` | Arial | 13px | 700 | 19.5px | normal | #201e1a |
| `.footer` | Arial | 10.8px | 400 | 15.66px | normal | #201e1a |
| `.notice` | Arial | 14px | 400 | 20.3px | normal | #f8efd9 |
| `.edition` | Arial | 13px | 700 | 20.15px | normal | #201e1a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 110px | 65.28px | 48px |
| `h2` | 75px | 46.08px | 42px |
| `.edition` | 13px | 13px | 10px |

### Design System

Body: `16px/23.2px` Arial stack, text `#201e1a` on `#c9c0ae`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Impact | 110px | 900 | 99px | -5.5px | #201e1a |
| `h2` | Arial | 18px | 900 | 19.8px | 0.45px | #f8efd9 |
| `p` | Arial | 13px | 400 | 18.85px | normal | #201e1a |
| `button` | Arial | 14px | 700 | 16.1px | normal | #201e1a |
| `input` | Arial | 14px | 400 | normal | normal | #201e1a |
| `select` | Arial | 14px | 400 | normal | normal | #201e1a |
| `table` | Arial | 13px | 400 | 18.85px | normal | #201e1a |
| `th` | Arial | 13px | 700 | 18.85px | normal | #201e1a |
| `td` | Arial | 13px | 400 | 18.85px | normal | #201e1a |
| `.badge` | Arial | 12px | 400 | 17.4px | normal | #f8efd9 |
| `.state` | Arial | 12px | 400 | 17.4px | normal | #201e1a |
| `summary` | Arial | 16px | 400 | 23.2px | normal | #201e1a |
| `label` | Arial | 13px | 700 | 19.5px | normal | #201e1a |
| `.footer` | Arial | 10.8px | 400 | 15.66px | normal | #201e1a |
| `.edition` | Arial | 13px | 700 | 20.15px | normal | #201e1a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 110px | 65.28px | 48px |
| `.edition` | 13px | 13px | 10px |

The supplied display stack is Impact, Arial Black and Liberation Sans Narrow; the reading stack is Arial. Heavy condensed display headings contrast with upright sans-serif paragraphs, labels and buttons. Installed fonts determine rendering. No specimen font preloads or external font requests are needed.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `dispatch` (entry `constructivism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1180px · padding 30px 38px 24px | max 1180px · padding 24px | max 1180px · padding 16px 14px |
| `.mast` | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 8px solid #b72b23 · bottom 5px solid #201e1a |
| `.weather` | padding 0px 0px 19px · bottom 3px solid #201e1a | padding 0px 0px 19px · bottom 3px solid #201e1a | padding 0px 0px 19px · bottom 3px solid #201e1a |
| `.energy` | padding 20px 24px 16px | padding 18px | padding 16px |
| `.lead` | grid · 2 tracks · bottom 5px solid #201e1a | grid · 2 tracks · bottom 5px solid #201e1a | grid · 1 × 362px · bottom 5px solid #201e1a |
| `.footer` | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1180px · padding 30px 38px 24px | max 1180px · padding 24px | max 1180px · padding 16px 14px |
| `.mast` | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 1 × 362px · gap 12px · padding 10px 0px 15px · top 8px solid #b72b23 · bottom 5px solid #201e1a |
| `.footer` | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a |
| `.filter` | flex | flex | grid · 2 × 175px · gap 12px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1180px · padding 30px 38px 24px | max 1180px · padding 24px | max 1180px · padding 16px 14px |
| `.mast` | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 1 × 362px · gap 12px · padding 10px 0px 15px · top 8px solid #b72b23 · bottom 5px solid #201e1a |
| `.data-row` | flex · padding 18px 0px · bottom 1px solid #817767 | flex · padding 18px 0px · bottom 1px solid #817767 | flex · padding 18px 0px · bottom 1px solid #817767 |
| `.footer` | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a |
| `.filter` | flex | flex | grid · 2 × 175px · gap 12px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1180px · padding 30px 38px 24px | max 1180px · padding 24px | max 1180px · padding 16px 14px |
| `.mast` | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 2 tracks · gap 12px · padding 10px 0px 15px · top 11px solid #b72b23 · bottom 5px solid #201e1a | grid · 1 × 362px · gap 12px · padding 10px 0px 15px · top 8px solid #b72b23 · bottom 5px solid #201e1a |
| `.panel` | padding 14px · top 3px solid #b72b23 · bottom 3px solid #b72b23 | padding 14px · top 3px solid #b72b23 · bottom 3px solid #b72b23 | padding 14px · top 3px solid #b72b23 · bottom 3px solid #b72b23 |
| `.footer` | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a | flex · padding 12px 0px 0px · top 5px solid #201e1a |
| `.component-demo` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-constructivism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arial 14px/700 · #201e1a · border 2px solid #201e1a · padding 10px 15px |
| Actions | `Disabled button` | Arial 14px/700 · #201e1a · border 2px solid #201e1a · padding 10px 15px · opacity 0.55 |
| Form validation | `Text input` | Arial 14px · #201e1a on #f8efd9 · border 2px solid #201e1a · padding 8px |
| Selection | `Select` | Arial 14px · #201e1a on #f8efd9 · border 2px solid #201e1a · padding 8px |
| Binary state | `Checkbox` | Arial 13px/700 · #201e1a on #f8efd9 · accent-color #b72b23 |
| Navigation | `Nav button` | Arial 14px/700 · #f8efd9 on #201e1a · border 2px solid #201e1a · padding 10px 15px |
| Navigation | `Pressed nav button` | Arial 14px/700 · #f8efd9 on #201e1a · border 2px solid #201e1a · padding 10px 15px |
| Data table | `Table` | Arial 13px · #201e1a |
| Data table | `Header cell` | Arial 13px/700 · #201e1a · border bottom 1px solid #777064 · padding 5px |
| Data table | `Body cell` | Arial 13px · #201e1a · border bottom 1px solid #777064 · padding 5px |
| Notification | `Alert panel` | Arial 16px · #201e1a on #f8efd9 · border 3px solid #b72b23 · padding 14px |
| Modal dialog | `Dialog (opened)` | Arial 16px · #201e1a on #e9dfc7 · border top 12px solid #b72b23, bottom 5px solid #201e1a, left 5px solid #201e1a, right 5px solid #201e1a · padding 24px |
| Progress | `Progress bar` | Arial 13px/700 · #201e1a · accent-color #b72b23 |
| Progress | `Range input` | Arial 13px/700 · #201e1a on #f8efd9 · border 1px solid #817767 · accent-color #b72b23 |
| Status indicators | `Badge` | Arial 12px · #f8efd9 on #201e1a · padding 5px 8px |
| Status indicators | `Status indicator` | Arial 12px · #201e1a · padding 5px 0px |
| Disclosure | `Disclosure` | Arial 16px · #201e1a · border bottom 1px solid #817767 · padding 12px 0px |
| Disclosure | `Summary` | Arial 16px · #201e1a |
| Search | `Search input` | Arial 14px · #201e1a on #f8efd9 · border 2px solid #201e1a · padding 8px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#f8efd9` dashed 3px, offset 4px |
| Pulse | `button` “°C” | `#23618b` dashed 3px, offset 4px |
| The Daily | `input` “” | `#23618b` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#23618b` solid 3px, offset 4px |
| Archive | `input` “” | `#23618b` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#23618b` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#f8b5a3` dashed 3px, offset 4px |
| Design System | `a` “02Form validation” | `#f8b5a3` dashed 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#f8efd9`, text `#201e1a` | bg `#f8efd9`, text `#201e1a`, outline #f8efd9 solid 2px 2px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#201e1a` | bg `transparent`, text `#201e1a`, outline #201e1a solid 2px 2px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#201e1a` | bg `transparent`, text `#201e1a`, outline #201e1a solid 2px 2px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#201e1a` | bg `transparent`, text `#201e1a`, outline #201e1a solid 2px 2px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#201e1a`, text `#f8efd9`, marker none |
| Pulse | `button` “Today” | bg `#f8efd9`, text `#201e1a`, marker none |
| Design System | `button` “Overview” | bg `#201e1a`, text `#f8efd9`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#201e1a` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#c9c0ae` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 184 elements transition, 0 animate.
- **The Daily:** 0 of 59 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 156 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Direction establishes priority. Angle the framing, never paragraphs or form fields.

## Visual grammar

Oversized upright display type, diagonal red framing, converging tracks, coarse paper grain and square controls establish a directional hierarchy. Pale hatched bars sit inside a dark energy field.

## Interaction

Angle the framing, never paragraphs or form fields. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make the reading direction and lead item unmistakable. | Rotate body text or force readers to decode diagonals. |
| Angle the framing, never paragraphs or form fields. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse leads with the rail disruption montage above weather, a service list and the dark energy register. Archive pairs a red search brief with a collection register and dark inspection column. The Daily gives its lead story a slanted red field beside dark secondary dispatches. Design System uses a red numbered index and twelve ruled component studies.

The Design System page (`showroom/system-constructivism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Directional emphasis becomes noise when several elements compete to be the entry point.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-constructivism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 85 |
| Physical materiality | 10 |
| Visual expressiveness | 85 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [MoMA — Constructivism](https://www.moma.org/collection/terms/constructivism)
- [Tate Archive — Naum Gabo papers, biographical history](https://archive.tate.org.uk/Record.aspx?id=TGA+9313&src=CalmView.Catalog)
- [Wikipedia — Constructivism (art) (reference context)](https://en.wikipedia.org/wiki/Constructivism_(art))

Supplied SVG/CSS provenance is recorded in `assets/constructivism/provenance.json`. References supply context; no historical screen assets or external fonts are required.
