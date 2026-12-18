# Newspaper Editorial

**Classification:** Design tradition · Newspaper layout and typesetting
**Family:** Publishing · **Collections:** Foundations
**Specimens:** `showroom/pulse-editorial.html` · `showroom/daily-editorial.html` · `showroom/archive-editorial.html` · `showroom/system-editorial.html` (all twelve component categories on one page) · `showroom/component-editorial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.editorial`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py editorial`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Columns, serif headlines, fine rules and a clear hierarchy of stories.

A way of arranging information through the language of publishing: mastheads, headlines, columns, captions, rules and a clear editorial hierarchy. Its digital interpretation balances browsing, scanning and deep reading.

## Design tokens

Resolved custom properties on `body.editorial`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `editorial.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#faf7ee` | Page background |
| `--fg` | `#23201c` | Primary text and foreground |
| `--surface` | `#faf7ee` | Panel / raised surface |
| `--edge` | `#c8c0b4` | Borders, rules, separators |
| `--accent` | `#8d3027` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#faf7ee` | Text/icon colour on accent fills |
| `--focus` | `#286585` | Keyboard focus ring colour |
| `--font` | `Georgia,'Times New Roman',serif` | Body font stack |
| `--font-display` | `Georgia,'Times New Roman',serif` | Display / heading font stack |
| `--brown` | `#75503a` | Style-specific token |
| `--ink` | `#23201c` | Style-specific token |
| `--muted` | `#665f56` | Style-specific token |
| `--paper` | `#faf7ee` | Style-specific token |
| `--rule` | `#c8c0b4` | Style-specific token |
| `--sans` | `'Arial',sans-serif` | Style-specific token |
| `--serif` | `'Georgia','Times New Roman',serif` | Style-specific token |

**Palette:** `#faf7ee`, `#23201c`, `#75503a`, `#c8c0b4`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24px` Georgia stack, text `#23201c` on `#faf7ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 110px | 700 | 91.3px | -6.05px | #23201c |
| `h2` | Georgia | 65px | 700 | 66.3px | -2.925px | #23201c |
| `h3` | Georgia | 17px | 700 | 19.55px | normal | #23201c |
| `p` | Georgia | 13px | 400 | 19.5px | 0.39px | #23201c |
| `.brand` | Georgia | 16px | 400 | 24px | normal | #23201c |
| `.total strong` | Georgia | 62px | 400 | 65.1px | -3.72px | #23201c |
| `.index` | Arial | 11px | 700 | 14.3px | 0.77px | #23201c |
| `button` | Arial | 12px | 600 | 14.4px | normal | #8d3027 |
| `table` | Arial | 13px | 400 | 18.2px | normal | #23201c |
| `th` | Arial | 13px | 700 | 18.2px | normal | #23201c |
| `td` | Arial | 13px | 400 | 18.2px | normal | #23201c |
| `summary` | Arial | 12px | 700 | 18px | normal | #23201c |
| `.footer` | Arial | 11px | 400 | 16.5px | normal | #665f56 |
| `.seg button` | Arial | 12px | 600 | 14.4px | normal | #faf7ee |
| `.edition` | Arial | 12px | 400 | 18.6px | normal | #23201c |
| `.date strong` | Arial | 12px | 700 | 19.2px | normal | #23201c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 110px | 80px | 83px |
| `h2` | 65px | 38.4px | 44px |
| `.total strong` | 62px | 54px | 54px |
| `.index` | 11px | 11px | 10px |

### The Daily

Body: `16px/24px` Georgia stack, text `#23201c` on `#faf7ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 80px | 700 | 76px | -4.4px | #23201c |
| `h2` | Georgia | 61px | 700 | 62.83px | -1.83px | #23201c |
| `p` | Georgia | 13px | 400 | 19.5px | 0.39px | #23201c |
| `.brand` | Georgia | 16px | 400 | 24px | normal | #23201c |
| `.index` | Arial | 11px | 700 | 14.3px | 0.77px | #23201c |
| `button` | Arial | 12px | 600 | 14.4px | normal | #23201c |
| `input` | Arial | 13px | 400 | normal | normal | #23201c |
| `select` | Arial | 13px | 400 | normal | normal | #23201c |
| `label` | Arial | 12px | 400 | 18px | normal | #23201c |
| `.footer` | Arial | 11px | 400 | 16.5px | normal | #665f56 |
| `.edition` | Arial | 12px | 400 | 18.6px | normal | #23201c |
| `.date strong` | Arial | 12px | 700 | 19.2px | normal | #23201c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 80px | 50.688px | 43px |
| `h2` | 61px | 36.096px | 36px |
| `.index` | 11px | 11px | 10px |

### Archive

Body: `16px/24px` Georgia stack, text `#23201c` on `#faf7ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 80px | 700 | 76px | -4.4px | #23201c |
| `h2` | Georgia | 26px | 700 | 31.2px | -0.65px | #23201c |
| `p` | Georgia | 13px | 400 | 19.5px | 0.39px | #23201c |
| `.brand` | Georgia | 16px | 400 | 24px | normal | #23201c |
| `.kicker` | Arial | 11px | 400 | 16.5px | 0.44px | #665f56 |
| `.index` | Arial | 11px | 700 | 14.3px | 0.77px | #23201c |
| `button` | Arial | 12px | 600 | 14.4px | normal | #23201c |
| `input` | Arial | 13px | 400 | normal | normal | #23201c |
| `select` | Arial | 13px | 400 | normal | normal | #23201c |
| `label` | Arial | 12px | 400 | 18px | normal | #23201c |
| `.footer` | Arial | 11px | 400 | 16.5px | normal | #665f56 |
| `.notice` | Georgia | 16px | 400 | 24px | normal | #665f56 |
| `.edition` | Arial | 12px | 400 | 18.6px | normal | #23201c |
| `.date strong` | Arial | 12px | 700 | 19.2px | normal | #23201c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 80px | 50.688px | 43px |
| `.index` | 11px | 11px | 10px |

### Design System

Body: `16px/24px` Georgia stack, text `#23201c` on `#faf7ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 80px | 700 | 76px | -4.4px | #23201c |
| `h2` | Georgia | 29px | 700 | 31.9px | -0.725px | #23201c |
| `p` | Georgia | 13px | 400 | 19.5px | 0.39px | #23201c |
| `.brand` | Georgia | 16px | 400 | 24px | normal | #23201c |
| `button` | Arial | 12px | 600 | 14.4px | normal | #23201c |
| `input` | Arial | 13px | 400 | normal | normal | #23201c |
| `select` | Arial | 13px | 400 | normal | normal | #23201c |
| `table` | Arial | 13px | 400 | 18.2px | normal | #23201c |
| `th` | Arial | 13px | 700 | 18.2px | normal | #23201c |
| `td` | Arial | 13px | 400 | 18.2px | normal | #23201c |
| `.badge` | Arial | 12px | 400 | normal | normal | #23201c |
| `.state` | Arial | 13px | 400 | normal | normal | #23201c |
| `summary` | Arial | 12px | 700 | 18px | normal | #23201c |
| `label` | Arial | 12px | 400 | 18px | normal | #23201c |
| `.footer` | Arial | 11px | 400 | 16.5px | normal | #665f56 |
| `.edition` | Arial | 12px | 400 | 18.6px | normal | #23201c |
| `.date strong` | Arial | 12px | 700 | 19.2px | normal | #23201c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 80px | 50.688px | 43px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | column 2 |
| `.weather` | column span 4 · padding 22px 0px 24px | column span 5 · padding 22px 0px 24px | column span 5 · padding 19px 0px |
| `.energy` | column span 8 · padding 20px 24px 17px 0px | column span 7 · padding 20px 16px 17px 0px | column span 7 · padding 19px 0px · bottom 1px solid #23201c |
| `.lower` | grid · 12 × 70px · gap 24px · top 3px double #23201c | grid · 12 × 45.1562px · gap 16px · top 3px double #23201c | top 3px double #23201c |
| `.lead` | column span 8 · padding 22px 24px 24px 0px | column span 7 · padding 22px 16px 24px 0px | column span 7 · padding 19px 0px |
| `.digest` | padding 13px 0px 0px 15px · top 3px double #c8c0b4 | padding 13px 0px 0px 15px · top 3px double #c8c0b4 | padding 13px 0px 0px · top 3px double #c8c0b4 |
| `.seg` | flex | flex | flex |
| `.footer` | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | column 2 |
| `.footer` | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | column 2 |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #c8c0b4 | flex · padding 20px 0px · bottom 1px solid #c8c0b4 | flex · padding 20px 0px · bottom 1px solid #c8c0b4 |
| `.footer` | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | column 2 |
| `.panel` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c | flex · padding 12px 0px 0px · top 3px double #23201c |
| `.component-demo` | padding 24px 0px · bottom 1px solid #c8c0b4 | padding 24px 0px · bottom 1px solid #c8c0b4 | padding 24px 0px · bottom 1px solid #c8c0b4 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-editorial.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arial 12px/600 · #23201c · border 1px solid #c8c0b4 · padding 10px 13px |
| Actions | `Disabled button` | Arial 12px/600 · #23201c · border 1px solid #c8c0b4 · padding 10px 13px · opacity 0.55 |
| Form validation | `Text input` | Arial 13px · #23201c on #fffdf6 · border 1px solid #c8c0b4 · padding 9px 10px |
| Selection | `Select` | Arial 13px · #23201c on #fffdf6 · border 1px solid #c8c0b4 · padding 9px 10px |
| Binary state | `Checkbox` | Georgia 12px · #23201c on #faf7ee · accent-color #8d3027 |
| Navigation | `Nav button` | Arial 12px/600 · #faf7ee on #23201c · border 1px solid #23201c · padding 10px 13px |
| Navigation | `Pressed nav button` | Arial 12px/600 · #faf7ee on #23201c · border 1px solid #23201c · padding 10px 13px |
| Data table | `Table` | Arial 13px · #23201c |
| Data table | `Header cell` | Arial 13px/700 · #23201c · border bottom 1px solid #c8c0b4 · padding 9px 5px |
| Data table | `Body cell` | Arial 13px · #23201c · border bottom 1px solid #c8c0b4 · padding 9px 5px |
| Notification | `Alert panel` | Georgia 16px · #23201c |
| Modal dialog | `Dialog (opened)` | Georgia 16px · #23201c on #faf7ee · border top 5px solid #23201c, bottom 1px solid #23201c, left 1px solid #23201c, right 1px solid #23201c · padding 25px |
| Progress | `Progress bar` | Arial 12px · #23201c · accent-color #75503a |
| Progress | `Range input` | Georgia 12px · #23201c on #faf7ee · border 1px solid #c8c0b4 · accent-color #8d3027 |
| Status indicators | `Badge` | Arial 12px · #23201c · border 1px solid #c8c0b4 · padding 5px 8px |
| Status indicators | `Status indicator` | Arial 13px · #23201c |
| Disclosure | `Disclosure` | Georgia 16px · #23201c · border top 1px solid #c8c0b4 |
| Disclosure | `Summary` | Arial 12px/700 · #23201c · padding 12px 0px |
| Search | `Search input` | Arial 13px · #23201c on #fffdf6 · border 1px solid #c8c0b4 · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “Transport” | `#286585` solid 2px, offset 4px |
| Pulse | `a` “Weather” | `#286585` solid 2px, offset 4px |
| The Daily | `a` “Edition selection” | `#286585` solid 2px, offset 4px |
| The Daily | `a` “Stories” | `#286585` solid 2px, offset 4px |
| Archive | `a` “Find a record” | `#286585` solid 2px, offset 4px |
| Archive | `a` “Bibliography” | `#286585` solid 2px, offset 4px |
| Design System | `a` “01Actions” | `#286585` solid 2px, offset 4px |
| Design System | `a` “02Form validation” | `#286585` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.linkbutton` “Hide travel notice” | bg `transparent`, text `#8d3027` | bg `transparent`, text `#23201c`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#23201c` | bg `transparent`, text `#23201c`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#23201c` | bg `transparent`, text `#23201c`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#23201c` | bg `transparent`, text `#23201c`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#23201c`, text `#faf7ee`, marker none |
| Pulse | `button` “Today” | bg `#23201c`, text `#faf7ee`, marker none |
| Design System | `button` “Overview” | bg `#23201c`, text `#faf7ee`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#23201c` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#faf7ee` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 193 elements transition, 0 animate.
- **The Daily:** 0 of 62 elements transition, 0 animate.
- **Archive:** 0 of 86 elements transition, 0 animate.
- **Design System:** 0 of 158 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The page is an edited argument about what matters. A lead story deserves greater prominence than a routine update. Typography, grouping and placement create relationships that let readers choose their own path.

## Visual grammar

Combine expressive serif headlines with compact sans-serif labels, fine rules, off-white paper and asymmetric columns. Keep paragraphs at a readable measure. Use distinct headline, deck, byline and caption treatments.

## Interaction

Use legible links, section navigation and discreet utility controls. Keep the reading position stable when switching sections. Forms should feel like functional instruments rather than typographic ornaments.

## Do and do not

| Do | Do not |
|---|---|
| Edit the hierarchy before designing the grid. | Use tiny text to mimic a physical newspaper. |
| Use rules to separate groups instead of boxing every item. | Make every headline the same size. |
| Allow mobile reading to flow in one clear column. | Confuse a serif font with editorial composition. |

## Application translations

Pulse leads with the transport disruption beside weather, followed by an energy data desk and service digest. The Daily presents a lead story beside a secondary news column. Archive pairs an annotated bibliography with catalogue notes. Design System uses a reference edition with a numbered contents index and working studies.

The Design System page (`showroom/system-editorial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-editorial.html`) render and reset without errors.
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
| Ornamentation | 20 |
| Information density | 90 |
| Physical materiality | 30 |
| Visual expressiveness | 60 |
| Geometric abstraction | 60 |
| Chromatic richness | 10 |

## Sources

- [Smashing Magazine — What Newspapers Can Teach Us About Web Design](https://www.smashingmagazine.com/2019/11/newspapers-teach-web-design/)
- [Wikipedia — News design](https://en.wikipedia.org/wiki/News_design)
