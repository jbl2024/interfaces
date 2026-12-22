# Web Brutalism

**Classification:** Contemporary aesthetic · 2016 · coverage of Brutalist Websites
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-web-brutalism.html` · `showroom/daily-web-brutalism.html` · `showroom/archive-web-brutalism.html` · `showroom/system-web-brutalism.html` (all twelve component categories on one page) · `showroom/component-web-brutalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.web-brutalism`; canonical composition profile `hypertext` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py web-brutalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Plain links, heavy rules and a form that borrows the browser’s voice.

When we tried this English form in Chrome, it answered in French. We had left Full name blank. Where did the French come from?

## Design tokens

Resolved custom properties on `body.web-brutalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#151515` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#151515` | Borders, rules, separators |
| `--accent` | `#0000aa` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |

**Palette:** `#ffffff`, `#151515`, `#0000aa`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Times stack, text `#151515` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial | 90px | 700 | 88.2px | -5.4px | #151515 |
| `h2` | Times | 18px | 400 | 27.9px | normal | #151515 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Times | 23.25px | 700 | 36.0375px | -1.395px | #151515 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.metric` | Times | 120px | 700 | 108px | -8.4px | #151515 |
| `button` | Times | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Times | 11.7px | 400 | 18.135px | normal | #151515 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Times | 12px | 400 | 18.6px | normal | #151515 |
| `.summary strong` | Times | 22.5px | 700 | 34.875px | normal | #151515 |
| `.peak` | Times | 16px | 400 | 24.8px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `.metric` | 120px | 76.8px | 75px |

### The Daily

Body: `16px/24.8px` Times stack, text `#151515` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial | 90px | 700 | 88.2px | -5.4px | #151515 |
| `h2` | Times | 36px | 700 | 41.4px | normal | #151515 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Times | 23.25px | 700 | 36.0375px | -1.395px | #151515 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Times | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Times | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Times | 11.25px | 400 | normal | normal | #151515 |
| `label` | Times | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Times stack, text `#151515` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial | 90px | 700 | 88.2px | -5.4px | #151515 |
| `h2` | Times | 18px | 400 | 27.9px | normal | #151515 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.brand` | Times | 23.25px | 700 | 36.0375px | -1.395px | #151515 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Times | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Times | 11.25px | 400 | 17.4375px | normal | #151515 |
| `select` | Times | 11.25px | 400 | normal | normal | #151515 |
| `label` | Times | 11.25px | 400 | 17.4375px | normal | #151515 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #151515 |
| `.notice` | Times | 12px | 400 | 18.6px | normal | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` Times stack, text `#151515` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial | 90px | 700 | 90px | -5.4px | #151515 |
| `h2` | Arial | 22.5px | 700 | normal | 1.8px | #151515 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #151515 |
| `button` | Times | 16px | 400 | 24.8px | normal | #151515 |
| `input` | Times | 16px | 400 | 24px | normal | #151515 |
| `select` | Times | 16px | 400 | normal | normal | #151515 |
| `table` | Times | 13.5px | 400 | 20.925px | normal | #151515 |
| `th` | Times | 13.5px | 700 | 20.925px | normal | #151515 |
| `td` | Times | 13.5px | 400 | 20.925px | normal | #151515 |
| `.badge` | Times | 16px | 400 | 24.8px | normal | #151515 |
| `.state` | Times | 11.7px | 400 | 18.135px | normal | #151515 |
| `summary` | Times | 16px | 400 | 24.8px | normal | #151515 |
| `label` | Times | 16px | 400 | 24px | normal | #151515 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.8px | #151515 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `hypertext` (entry `web-brutalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 | flex · padding 12px 0px · bottom 5px solid #000000 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · top 2px solid #151515 · bottom 1px solid #151515 | grid · 2 tracks · gap 16px · padding 24px 0px · top 2px solid #151515 · bottom 1px solid #151515 | grid · 1 × 358px · gap 16px · padding 22px 0px · top 2px solid #151515 · bottom 1px solid #151515 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 | flex · padding 9px 0px 0px · top 1px solid #151515 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 | padding 15px · top 1px solid #151515 · bottom 1px solid #151515 |
| `.system-grid` | max 1000px | max 1000px | grid · 1 × 358px · gap 28px · max 1000px |
| `.component-demo` | grid · 2 tracks · gap 32px · padding 26px 0px · top 3px solid #151515 | grid · 1 × 676px · gap 32px · padding 26px 22px · top 3px solid #151515 | padding 22px · top 3px solid #151515 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #151515 | flex · padding 14px 0px · bottom 1px solid #151515 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #151515 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-web-brutalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Times 16px · #151515 on #ffffff · border 2px solid #000000 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Times 16px · #151515 on #ffffff · border 2px solid #000000 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Times 16px · #151515 on #ffffff · border 1px solid #151515 · padding 7.5px 10.5px |
| Selection | `Select` | Times 16px · #151515 on #ffffff · border 1px solid #151515 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Times 16px · #151515 on #ffffff · accent-color #0000aa |
| Navigation | `Nav button` | Times 16px · #ffffff on #0000aa · border 2px solid #0000aa · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Times 16px · #ffffff on #0000aa · border 2px solid #0000aa · padding 7.5px 10.5px |
| Data table | `Table` | Times 13.5px · #151515 |
| Data table | `Header cell` | Times 13.5px/700 · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Data table | `Body cell` | Times 13.5px · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Notification | `Alert panel` | Times 16px · #151515 on #ffffff · border 1px solid #151515 · padding 15px |
| Modal dialog | `Dialog (opened)` | Times 16px · #151515 on #ffffff · border 2px solid #151515 · padding 28px |
| Progress | `Progress bar` | Times 16px · #151515 · accent-color #0000aa |
| Progress | `Range input` | Times 16px · #151515 on #ffffff · border 1px solid #151515 · accent-color #0000aa |
| Status indicators | `Badge` | Times 16px · #151515 · border 1px solid #151515 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Times 11.7px · #151515 |
| Disclosure | `Disclosure` | Times 16px · #151515 · border bottom 1px solid #151515 · padding 12px 0px |
| Disclosure | `Summary` | Times 16px · #151515 |
| Search | `Search input` | Times 16px · #151515 on #ffffff · border 1px solid #151515 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “01 Query” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “02 Collection” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#0000aa`, text `#ffffff` | bg `#0000aa`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#151515` | bg `#ffffff`, text `#151515`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#151515` | bg `#ffffff`, text `#151515`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#151515` | bg `#ffffff`, text `#151515`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#0000aa`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#0000aa`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#0000aa`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#151515` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#ffffff` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 88 elements transition, 0 animate.
- **The Daily:** 0 of 64 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The link text and the heading at its destination should make sense together even without the page layout.

## Visual grammar

Use a heavy sans serif heading above the ruled index. Underline the contents links. Preserve room for the name field and its label as the screen narrows.

## Interaction

Ordinary links jump to sections. Buttons open stories and records. The browser handles empty fields before the local submit handler runs.

## Do and do not

| Do | Do not |
|---|---|
| Repeat the section number at the link destination. | Make a reader guess where a jump landed. |
| Give every field a permanent label. | Use a sample name as the only instruction. |
| Check the empty form in a second browser language. | Assume the browser will use the language of the article. |

## Application translations

- **Pulse** — Three numbered links lead to the weather, electricity meter and services.
- **The Daily** — The small headline locates a story on the page. The large one opens it.
- **Archive** — The record link leads to the inspector even before a title is selected.
- **Design System** — Submit a blank name, then enter two letters and compare the two messages.

The Design System page (`showroom/system-web-brutalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Browser prompts vary by language and disappear. A form with several errors would benefit from a persistent list of links to the affected fields.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-web-brutalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 0 |
| Information density | 65 |
| Physical materiality | 0 |
| Visual expressiveness | 20 |
| Geometric abstraction | 20 |
| Chromatic richness | 10 |

## Sources

- [Katherine Arcement, The Washington Post — The hottest trend in Web design is making intentionally ugly, difficult sites, 9 May 2016](https://www.washingtonpost.com/news/the-intersect/wp/2016/05/09/the-hottest-trend-in-web-design-is-intentionally-ugly-unusable-sites/)
- [Brutalist Websites — Nathaniel Smith on tilde.town](https://brutalistwebsites.com/tilde.town/)
- [Debian manual pages — w3m, text-based web browser](https://manpages.debian.org/trixie/w3m/w3m.1.en.html)
- [MDN — HTMLInputElement.validationMessage](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/validationMessage)
- [GOV.UK Design System — Error summary](https://design-system.service.gov.uk/components/error-summary/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
