# New Wave Typography

**Classification:** Historical reference · 1968 · Basel postgraduate design programme
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-new-wave.html` · `showroom/daily-new-wave.html` · `showroom/archive-new-wave.html` · `showroom/system-new-wave.html` (all twelve component categories on one page) · `showroom/component-new-wave.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.new-wave`; canonical composition profile `montage` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py new-wave`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Wolfgang Weingart’s experiments in Basel and the space between letters.

On a wide screen the last word of “The daily edition” gets a line to itself. On a phone all three words fit on one line. Look at the gaps between the letters in “edition”.

## Design tokens

Resolved custom properties on `body.new-wave`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e8e4d7` | Page background |
| `--fg` | `#182326` | Primary text and foreground |
| `--surface` | `#f6f1e5` | Panel / raised surface |
| `--edge` | `#182326` | Borders, rules, separators |
| `--accent` | `#ac1f3a` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#e8e4d7`, `#182326`, `#ac1f3a`, `#f6f1e5`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#182326` on `#e8e4d7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 82.5px | 400 | 86.625px | 5.3625px | #182326 |
| `h2` | IBM Plex Sans Condensed | 10.8px | 700 | 16.2px | 0.756px | #182326 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #182326 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `.metric` | Space Grotesk | 99px | 700 | 89.1px | -7.92px | #182326 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans Condensed | 11.7px | 400 | 18.135px | normal | #182326 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #182326 |
| `.notice` | IBM Plex Sans Condensed | 12px | 400 | 18.6px | normal | #182326 |
| `.summary strong` | Space Grotesk | 22.5px | 700 | 34.875px | normal | #182326 |
| `.peak` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 82.5px | 46.08px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#182326` on `#e8e4d7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 82.5px | 400 | 86.625px | 5.3625px | #182326 |
| `h2` | Space Grotesk | 60px | 700 | 69px | normal | #182326 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #182326 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |
| `input` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #182326 |
| `select` | IBM Plex Sans Condensed | 11.25px | 400 | normal | normal | #182326 |
| `label` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #182326 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #182326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 82.5px | 46.08px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#182326` on `#e8e4d7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 82.5px | 400 | 86.625px | 5.3625px | #182326 |
| `h2` | IBM Plex Sans Condensed | 10.8px | 700 | 16.2px | 0.756px | #182326 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `.brand` | Space Grotesk | 23.25px | 700 | 36.0375px | -1.395px | #182326 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |
| `input` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #182326 |
| `select` | IBM Plex Sans Condensed | 11.25px | 400 | normal | normal | #182326 |
| `label` | IBM Plex Sans Condensed | 11.25px | 400 | 17.4375px | normal | #182326 |
| `.footer` | IBM Plex Sans Condensed | 10.8px | 400 | 16.74px | normal | #182326 |
| `.notice` | IBM Plex Sans Condensed | 12px | 400 | 18.6px | normal | #182326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 82.5px | 46.08px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans Condensed stack, text `#182326` on `#e8e4d7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 72px | 700 | 73.44px | -2.88px | #182326 |
| `h2` | Space Grotesk | 13.5px | 400 | 17.55px | 1.35px | #182326 |
| `p` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `.kicker` | IBM Plex Sans Condensed | 10.2px | 700 | 15.81px | 0.816px | #182326 |
| `button` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |
| `input` | IBM Plex Sans Condensed | 16px | 400 | 24px | normal | #182326 |
| `select` | IBM Plex Sans Condensed | 16px | 400 | normal | normal | #182326 |
| `table` | IBM Plex Sans Condensed | 13.5px | 400 | 20.925px | normal | #182326 |
| `th` | IBM Plex Sans Condensed | 13.5px | 700 | 20.925px | normal | #182326 |
| `td` | IBM Plex Sans Condensed | 13.5px | 400 | 20.925px | normal | #182326 |
| `.badge` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |
| `.state` | IBM Plex Sans Condensed | 11.7px | 400 | 18.135px | normal | #182326 |
| `summary` | IBM Plex Sans Condensed | 16px | 400 | 24.8px | normal | #182326 |
| `label` | IBM Plex Sans Condensed | 16px | 400 | 24px | normal | #182326 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.35px | #182326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `montage` (entry `new-wave` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 |
| `.article-list` | grid · 2 tracks · gap 40px | grid · 2 tracks · gap 40px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 | flex · padding 12px 0px · bottom 1px solid #182326 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #182326 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #182326 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #182326 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 | flex · padding 9px 0px 0px · top 1px solid #182326 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #182326 · bottom 1px solid #182326 | padding 15px · top 1px solid #182326 · bottom 1px solid #182326 | padding 15px · top 1px solid #182326 · bottom 1px solid #182326 |
| `.system-grid` | grid · 3 tracks · gap 36px | grid · 2 × 348.969px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px 0px · top 2px solid #182326 | padding 22px · top 2px solid #182326 | padding 22px 0px · top 2px solid #182326 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #182326 | flex · padding 14px 0px · bottom 1px solid #182326 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #182326 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-new-wave.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · accent-color #ac1f3a |
| Navigation | `Nav button` | IBM Plex Sans Condensed 16px · #ffffff on #ac1f3a · border 1px solid #ac1f3a · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans Condensed 16px · #ffffff on #ac1f3a · border 1px solid #ac1f3a · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans Condensed 13.5px · #182326 |
| Data table | `Header cell` | IBM Plex Sans Condensed 13.5px/700 · #182326 · border bottom 1px solid #182326 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans Condensed 13.5px · #182326 · border bottom 1px solid #182326 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 2px solid #182326 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans Condensed 16px · #182326 · accent-color #ac1f3a |
| Progress | `Range input` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · accent-color #ac1f3a |
| Status indicators | `Badge` | IBM Plex Sans Condensed 16px · #182326 · border 1px solid #182326 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans Condensed 11.7px · #182326 |
| Disclosure | `Disclosure` | IBM Plex Sans Condensed 16px · #182326 · border bottom 1px solid #182326 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans Condensed 16px · #182326 |
| Search | `Search input` | IBM Plex Sans Condensed 16px · #182326 on #f6f1e5 · border 1px solid #182326 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Today” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “Week” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Today” | bg `#ac1f3a`, text `#ffffff` | bg `#ac1f3a`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f6f1e5`, text `#182326` | bg `#f6f1e5`, text `#182326`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f6f1e5`, text `#182326` | bg `#f6f1e5`, text `#182326`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f6f1e5`, text `#182326` | bg `#f6f1e5`, text `#182326`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#ac1f3a`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#ac1f3a`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#ac1f3a`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#182326` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e8e4d7` (light background) — Pulse · The Daily · Archive · Design System.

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

Compare the gaps within words with the spaces between words before choosing the tracking.

## Visual grammar

At 1440px the edition title is indented and widely spaced. At 390px it aligns with the search field and uses tighter tracking.

## Interaction

Opening the library story reduces the headline size. The paragraphs and the return button use normal letter spacing.

## Do and do not

| Do | Do not |
|---|---|
| Try extra letter spacing on a short title. | Apply the setting to the whole article. |
| Check where the longest word breaks on a phone. | Assume that smaller type alone will make it fit. |
| Keep the headline with its byline. | Let a change of alignment suggest the wrong author. |

## Application translations

- **Pulse** — The broad heading puts “information” on a second line at desktop width.
- **The Daily** — The title closes up on a phone while the red story numbers stay widely spaced.
- **Archive** — Alternate entries in the register start a little further to the right.
- **Design System** — Red and black rules separate the numbered control groups.

The Design System page (`showroom/system-new-wave.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A heading that fits on one line on a phone can occupy two lines on a wider screen. Check both settings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-new-wave.html`) render and reset without errors.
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
| Ornamentation | 65 |
| Information density | 80 |
| Physical materiality | 20 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 55 |

## Sources

- [Letterform Archive — Legacies of Swiss Style, Part 2, Wolfgang Weingart](https://letterformarchive.org/news/from-the-collection-legacies-of-swiss-style-part-2-wolfgang-weingart/)
- [AIGA Eye on Design — Museum of Design Zurich Unveils the Wolfgang Weingart Archive](https://eyeondesign.aiga.org/museum-of-design-zurich-unveils-the-weingart-archive/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
