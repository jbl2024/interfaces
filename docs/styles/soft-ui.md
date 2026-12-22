# Soft UI

**Classification:** Contemporary aesthetic · Low-contrast digital surfaces
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-soft-ui.html` · `showroom/daily-soft-ui.html` · `showroom/archive-soft-ui.html` · `showroom/system-soft-ui.html` (all twelve component categories on one page) · `showroom/component-soft-ui.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.soft-ui`; canonical composition profile `capsule` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py soft-ui`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Two pale buttons, only one of them disabled.

Cover the labels on the first two buttons in the Design System. One of them is disabled. Can you tell which?

## Design tokens

Resolved custom properties on `body.soft-ui`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eeece3` | Page background |
| `--fg` | `#3b453c` | Primary text and foreground |
| `--surface` | `#f8f6ed` | Panel / raised surface |
| `--edge` | `#a5af9c` | Borders, rules, separators |
| `--accent` | `#526c54` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Nunito Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'DM Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#eeece3`, `#3b453c`, `#526c54`, `#f8f6ed`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Nunito Sans stack, text `#3b453c` on `#eeece3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 66px | 400 | 71.28px | -2.97px | #3b453c |
| `h2` | Nunito Sans | 10.8px | 700 | 16.2px | 0.756px | #3b453c |
| `p` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `.brand` | DM Sans | 23.25px | 400 | 36.0375px | normal | #3b453c |
| `.kicker` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `.metric` | DM Sans | 112.5px | 400 | 101.25px | -7.3125px | #3b453c |
| `button` | Nunito Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Nunito Sans | 11.7px | 400 | 18.135px | normal | #3b453c |
| `.footer` | Nunito Sans | 10.8px | 400 | 16.74px | normal | #3b453c |
| `.notice` | Nunito Sans | 12px | 400 | 18.6px | normal | #3b453c |
| `.summary strong` | DM Sans | 22.5px | 700 | 34.875px | normal | #3b453c |
| `.peak` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |
| `.metric` | 112.5px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Nunito Sans stack, text `#3b453c` on `#eeece3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 66px | 400 | 71.28px | -2.97px | #3b453c |
| `h2` | DM Sans | 36px | 700 | 41.4px | normal | #3b453c |
| `p` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `.brand` | DM Sans | 23.25px | 400 | 36.0375px | normal | #3b453c |
| `.kicker` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `button` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |
| `input` | Nunito Sans | 11.25px | 400 | 17.4375px | normal | #3b453c |
| `select` | Nunito Sans | 11.25px | 400 | normal | normal | #3b453c |
| `label` | Nunito Sans | 11.25px | 400 | 17.4375px | normal | #3b453c |
| `.footer` | Nunito Sans | 10.8px | 400 | 16.74px | normal | #3b453c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Nunito Sans stack, text `#3b453c` on `#eeece3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 66px | 400 | 71.28px | -2.97px | #3b453c |
| `h2` | Nunito Sans | 10.8px | 700 | 16.2px | 0.756px | #3b453c |
| `p` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `.brand` | DM Sans | 23.25px | 400 | 36.0375px | normal | #3b453c |
| `.kicker` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `button` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |
| `input` | Nunito Sans | 11.25px | 400 | 17.4375px | normal | #3b453c |
| `select` | Nunito Sans | 11.25px | 400 | normal | normal | #3b453c |
| `label` | Nunito Sans | 11.25px | 400 | 17.4375px | normal | #3b453c |
| `.footer` | Nunito Sans | 10.8px | 400 | 16.74px | normal | #3b453c |
| `.notice` | Nunito Sans | 12px | 400 | 18.6px | normal | #3b453c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Nunito Sans stack, text `#3b453c` on `#eeece3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 700 | 73.44px | -2.88px | #3b453c |
| `h2` | DM Sans | 15.75px | 500 | 20.475px | 1.26px | #3b453c |
| `p` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `.kicker` | Nunito Sans | 10.2px | 700 | 15.81px | 0.816px | #3b453c |
| `button` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |
| `input` | Nunito Sans | 16px | 400 | 24px | normal | #3b453c |
| `select` | Nunito Sans | 16px | 400 | normal | normal | #3b453c |
| `table` | Nunito Sans | 13.5px | 400 | 20.925px | normal | #3b453c |
| `th` | Nunito Sans | 13.5px | 700 | 20.925px | normal | #3b453c |
| `td` | Nunito Sans | 13.5px | 400 | 20.925px | normal | #3b453c |
| `.badge` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |
| `.state` | Nunito Sans | 11.7px | 400 | 18.135px | normal | #3b453c |
| `summary` | Nunito Sans | 16px | 400 | 24.8px | normal | #3b453c |
| `label` | Nunito Sans | 16px | 400 | 24px | normal | #3b453c |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.26px | #3b453c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `capsule` (entry `soft-ui` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 | flex · padding 12px 0px · bottom 1px solid #c0c6b6 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #c6cdbd | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #c6cdbd | grid · 1 × 304px · gap 16px · padding 22px 0px · bottom 1px solid #c6cdbd |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c | flex · padding 9px 0px 0px · top 1px solid #a5af9c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a5af9c · bottom 1px solid #a5af9c | padding 15px · top 1px solid #a5af9c · bottom 1px solid #a5af9c | padding 15px · top 1px solid #a5af9c · bottom 1px solid #a5af9c |
| `.system-grid` | grid · 3 × 358px · gap 25px | grid · 2 × 334px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd | padding 26px 22px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd | padding 22px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd |
| `.reference-index` | flex · padding 20px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd | flex · padding 20px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #c6cdbd · bottom 1px solid #c6cdbd |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-soft-ui.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · radius 12px · padding 7.5px 10.5px · shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px |
| Actions | `Disabled button` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · radius 12px · padding 7.5px 10.5px · shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px · opacity 0.55 |
| Form validation | `Text input` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · padding 7.5px 10.5px |
| Selection | `Select` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Nunito Sans 16px · #3b453c on #f8f6ed · accent-color #526c54 |
| Navigation | `Nav button` | Nunito Sans 16px · #ffffff on #526c54 · border 1px solid #526c54 · radius 12px · padding 7.5px 10.5px · shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px |
| Navigation | `Pressed nav button` | Nunito Sans 16px · #ffffff on #526c54 · border 1px solid #526c54 · radius 12px · padding 7.5px 10.5px · shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px |
| Data table | `Table` | Nunito Sans 13.5px · #3b453c |
| Data table | `Header cell` | Nunito Sans 13.5px/700 · #3b453c · border bottom 1px solid #a5af9c · padding 10px 6px |
| Data table | `Body cell` | Nunito Sans 13.5px · #3b453c · border bottom 1px solid #a5af9c · padding 10px 6px |
| Notification | `Alert panel` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · padding 15px |
| Modal dialog | `Dialog (opened)` | Nunito Sans 16px · #3b453c on #f8f6ed · border 2px solid #a5af9c · padding 28px |
| Progress | `Progress bar` | Nunito Sans 16px · #3b453c · accent-color #526c54 |
| Progress | `Range input` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · accent-color #526c54 |
| Status indicators | `Badge` | Nunito Sans 16px · #3b453c · border 1px solid #a5af9c · padding 4.5px 9px |
| Status indicators | `Status indicator` | Nunito Sans 11.7px · #3b453c |
| Disclosure | `Disclosure` | Nunito Sans 16px · #3b453c · border bottom 1px solid #a5af9c · padding 12px 0px |
| Disclosure | `Summary` | Nunito Sans 16px · #3b453c |
| Search | `Search input` | Nunito Sans 16px · #3b453c on #f8f6ed · border 1px solid #a5af9c · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#526c54`, text `#ffffff`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px | bg `#526c54`, text `#ffffff`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px | bg `#f8f6ed`, text `#3b453c`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#526c54`, text `#ffffff`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, marker none |
| Pulse | `button` “Today” | bg `#526c54`, text `#ffffff`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, marker none |
| Design System | `button` “Overview” | bg `#526c54`, text `#ffffff`, shadow rgba(77, 89, 66, 0.133) 0px 2px 4px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#3b453c` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#eeece3` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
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

A pale control might be unselected or unavailable. Use words and keyboard behaviour to distinguish the two.

## Visual grammar

Use cream faces and grey-green outlines. Both action buttons have a single shadow. The disabled example fades the entire button to 55 per cent opacity.

## Interaction

Keep the disabled action out of the tab order. The unit keys remain operable in both states. The saved mark follows its item through filtering.

## Do and do not

| Do | Do not |
|---|---|
| Keep both temperature keys in the tab order. | Treat the unselected unit as disabled. |
| Keep the saved tick beside its label. | Use a change of shadow alone to acknowledge a save. |
| Check where Tab goes after Continue. | Let focus stop on Unavailable. |

## Application translations

- **Pulse** — The paler temperature key is the one that changes the reading.
- **The Daily** — A small tick appears on the button below the story description when it is saved.
- **Archive** — The Save button runs down the right edge of each catalogue row.
- **Design System** — Tab from Continue to the name field and watch which button is skipped.

The Design System page (`showroom/system-soft-ui.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Both the unavailable action and the unselected temperature unit look pale. The disabled example never becomes available. The next form is an independent study.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-soft-ui.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 65 |
| Ornamentation | 30 |
| Information density | 45 |
| Physical materiality | 35 |
| Visual expressiveness | 45 |
| Geometric abstraction | 60 |
| Chromatic richness | 35 |

## Sources

- [Adrian Bece, CSS-Tricks — Neumorphism and CSS, 2020](https://css-tricks.com/neumorphism-and-css/)
- [GOV.UK Design System — Button, guidance on disabled buttons](https://design-system.service.gov.uk/components/button/)
- [MDN — The disabled attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled)
- [W3C Web Accessibility Initiative — Understanding Success Criterion 1.4.11, Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
