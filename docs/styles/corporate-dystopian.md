# Corporate Dystopian

**Classification:** Speculative interpretation · 2022 · Severance production design
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-corporate-dystopian.html` · `showroom/daily-corporate-dystopian.html` · `showroom/archive-corporate-dystopian.html` · `showroom/system-corporate-dystopian.html` (all twelve component categories on one page) · `showroom/component-corporate-dystopian.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.corporate-dystopian`; canonical composition profile `bureau` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py corporate-dystopian`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A household weather report on a terminal that belongs to the department.

Before you get to the weather you pass the seal of the Department of Domestic Records, the words “Internal use only” and a reminder, printed on the ivory case, that the machine belongs to the department. All you wanted to know was whether it was raining.

## Design tokens

Resolved custom properties on `body.corporate-dystopian`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `corporate-dystopian.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#193b35` | Page background |
| `--fg` | `#193f46` | Primary text and foreground |
| `--surface` | `#f0f1e9` | Panel / raised surface |
| `--edge` | `#497f8e` | Borders, rules, separators |
| `--accent` | `#e5e5ad` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#092638` | Text/icon colour on accent fills |
| `--focus` | `#fff3a7` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue',Arial,sans-serif` | Display / heading font stack |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath d='M0 0h160v160H0z' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E")` | Style-specific token |
| `--ink` | `#193f46` | Style-specific token |
| `--ivory` | `#e5e8e0` | Style-specific token |
| `--line` | `#497f8e` | Style-specific token |
| `--mono` | `"Courier New",monospace` | Style-specific token |
| `--muted` | `#89b7be` | Style-specific token |
| `--paper` | `#f0f1e9` | Style-specific token |
| `--phosphor` | `#b2e8e9` | Style-specific token |
| `--sans` | `"Helvetica Neue",Arial,sans-serif` | Style-specific token |
| `--screen` | `#092638` | Style-specific token |
| `--teal` | `#215b64` | Style-specific token |

**Palette:** `#e5e8e0`, `#193f46`, `#092638`, `#b2e8e9`, `#e5e5ad`, `#215b64`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Helvetica Neue stack, text `#193f46` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 21px | 600 | 24.15px | -0.525px | #e3e9de |
| `h2` | Courier New | 12px | 700 | 18px | 0.84px | #b2e8e9 |
| `p` | Helvetica Neue | 10px | 400 | 14.5px | 1.7px | #e3e9de |
| `.metric` | Courier New | 63px | 400 | 63px | -5.67px | #b2e8e9 |
| `.index` | Courier New | 11px | 400 | 13.2px | 0.84px | #89b7be |
| `button` | Courier New | 12px | 700 | 15.6px | 0.42px | #092638 |
| `.state` | Courier New | 11.7px | 700 | 16.965px | 0.3px | #b2e8e9 |
| `summary` | Helvetica Neue | 11px | 400 | 15.95px | normal | #d0ddd1 |
| `.peak` | Courier New | 15px | 400 | 21.75px | normal | #b2e8e9 |
| `.seg button` | Courier New | 12px | 700 | 15.6px | 0.42px | #092638 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 21px | 21px | 16px |
| `h2` | 12px | 12px | 11px |
| `p` | 10px | 10px | 8px |
| `.metric` | 63px | 38.4px | 48px |
| `.index` | 11px | 11px | 10px |
| `button` | 12px | 12px | 11px |
| `.state` | 11.7px | 11.7px | 9px |
| `.seg button` | 12px | 12px | 11px |

### The Daily

Body: `15px/21.75px` Helvetica Neue stack, text `#193f46` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 21px | 600 | 24.15px | -0.525px | #e3e9de |
| `h2` | Courier New | 12px | 700 | 18px | 0.84px | #b2e8e9 |
| `p` | Helvetica Neue | 10px | 400 | 14.5px | 1.7px | #e3e9de |
| `.kicker` | Courier New | 10px | 400 | 15px | 0.35px | #89b7be |
| `.index` | Courier New | 11px | 400 | 13.2px | 0.84px | #89b7be |
| `button` | Courier New | 12px | 400 | 15.6px | 0.42px | #b2e8e9 |
| `input` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `select` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `.state` | Courier New | 11.7px | 700 | 16.965px | 0.3px | #b2e8e9 |
| `summary` | Helvetica Neue | 11px | 400 | 15.95px | normal | #d0ddd1 |
| `label` | Courier New | 11px | 400 | 16.5px | normal | #b2e8e9 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 21px | 21px | 16px |
| `h2` | 12px | 12px | 11px |
| `p` | 10px | 10px | 8px |
| `.index` | 11px | 11px | 10px |
| `button` | 12px | 12px | 11px |
| `.state` | 11.7px | 11.7px | 9px |

### Archive

Body: `15px/21.75px` Helvetica Neue stack, text `#193f46` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 21px | 600 | 24.15px | -0.525px | #e3e9de |
| `h2` | Courier New | 12px | 700 | 18px | 0.84px | #b2e8e9 |
| `p` | Helvetica Neue | 10px | 400 | 14.5px | 1.7px | #e3e9de |
| `.kicker` | Courier New | 10px | 400 | 15px | 0.35px | #89b7be |
| `.index` | Courier New | 11px | 400 | 13.2px | 0.84px | #89b7be |
| `button` | Courier New | 12px | 400 | 15.6px | 0.42px | #b2e8e9 |
| `input` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `select` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `.state` | Courier New | 11.7px | 700 | 16.965px | 0.3px | #b2e8e9 |
| `summary` | Helvetica Neue | 11px | 400 | 15.95px | normal | #d0ddd1 |
| `label` | Courier New | 11px | 400 | 16.5px | normal | #b2e8e9 |
| `.notice` | Courier New | 12px | 400 | 20.4px | normal | #89b7be |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 21px | 21px | 16px |
| `h2` | 12px | 12px | 11px |
| `p` | 10px | 10px | 8px |
| `.index` | 11px | 11px | 10px |
| `button` | 12px | 12px | 11px |
| `.state` | 11.7px | 11.7px | 9px |

### Design System

Body: `15px/21.75px` Helvetica Neue stack, text `#193f46` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 21px | 600 | 24.15px | -0.525px | #e3e9de |
| `h2` | Courier New | 12px | 700 | 18px | 0.48px | #b2e8e9 |
| `p` | Helvetica Neue | 10px | 400 | 14.5px | 1.7px | #e3e9de |
| `.index` | Courier New | 11px | 400 | 13.2px | 0.48px | #89b7be |
| `button` | Courier New | 12px | 400 | 15.6px | 0.42px | #b2e8e9 |
| `input` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `select` | Courier New | 12px | 400 | normal | normal | #b2e8e9 |
| `table` | Courier New | 12px | 400 | 18px | normal | #b2e8e9 |
| `th` | Courier New | 12px | 700 | 18px | normal | #b2e8e9 |
| `td` | Courier New | 12px | 400 | 18px | normal | #b2e8e9 |
| `.badge` | Courier New | 11px | 400 | 15.95px | normal | #b2e8e9 |
| `.state` | Courier New | 11.7px | 700 | 16.965px | 0.3px | #b2e8e9 |
| `summary` | Courier New | 12px | 400 | 17.4px | normal | #b2e8e9 |
| `label` | Courier New | 12px | 400 | 18px | normal | #b2e8e9 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 21px | 21px | 16px |
| `h2` | 12px | 12px | 11px |
| `p` | 10px | 10px | 8px |
| `.index` | 11px | 11px | 10px |
| `button` | 12px | 12px | 11px |
| `.state` | 11.7px | 11.7px | 9px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `bureau` (entry `corporate-dystopian` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | column 1 / -1 | column 1 / -1 | column 1 / -1 |
| `.weather` | padding 17px 20px 17px 0px | padding 17px 14px 17px 0px | padding 13px 0px · bottom 1px solid #497f8e |
| `.energy` | padding 17px 0px 17px 22px | padding 17px 0px 17px 14px | padding 13px 0px |
| `.service-grid` | grid · 3 tracks · gap 8px | grid · 3 × 207.328px · gap 8px | grid · 3 × 100px · gap 4px |
| `.seg` | flex | flex | flex |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.article-list` | grid · 2 tracks · gap 24px | grid · 2 tracks · gap 24px | block flow |
| `.filter` | grid · 2 tracks · gap 14px · max 700px | grid · 2 tracks · gap 14px · max 700px | flex · max 700px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.data-row` | grid · 2 tracks · gap 12px · padding 14px · top 1px solid #497f8e · bottom 1px solid #497f8e | grid · 2 tracks · gap 12px · padding 14px · top 1px solid #497f8e · bottom 1px solid #497f8e | grid · 1 × 278px · gap 12px · padding 14px · top 1px solid #497f8e · bottom 1px solid #497f8e |
| `.filter` | grid · 3 tracks · gap 14px | grid · 3 tracks · gap 14px | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 16px · top 1px solid #e5e5ad · bottom 1px solid #e5e5ad | padding 16px · top 1px solid #e5e5ad · bottom 1px solid #e5e5ad | padding 16px · top 1px solid #e5e5ad · bottom 1px solid #e5e5ad |
| `.component-demo` | padding 0px 0px 24px · bottom 1px solid #497f8e | padding 0px 0px 24px · bottom 1px solid #497f8e | padding 0px 0px 24px · bottom 1px solid #497f8e |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-corporate-dystopian.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Courier New 12px · #b2e8e9 · border 1px solid #497f8e · padding 8px 12px |
| Actions | `Disabled button` | Courier New 12px · #b2e8e9 · border 1px solid #497f8e · padding 8px 12px · opacity 0.55 |
| Form validation | `Text input` | Courier New 12px · #b2e8e9 on #082437 · border 1px solid #497f8e · padding 9px · accent-color #b2e8e9 |
| Selection | `Select` | Courier New 12px · #b2e8e9 on #082437 · border 1px solid #497f8e · padding 9px · accent-color #b2e8e9 |
| Binary state | `Checkbox` | Courier New 12px · #b2e8e9 on #082437 · accent-color #b2e8e9 |
| Navigation | `Nav button` | Courier New 12px/700 · #092638 on #b2e8e9 · border 1px solid #b2e8e9 · padding 8px 12px |
| Navigation | `Pressed nav button` | Courier New 12px/700 · #092638 on #b2e8e9 · border 1px solid #b2e8e9 · padding 8px 12px |
| Data table | `Table` | Courier New 12px · #b2e8e9 |
| Data table | `Header cell` | Courier New 12px/700 · #b2e8e9 · border bottom 1px solid #497f8e · padding 10px 6px |
| Data table | `Body cell` | Courier New 12px · #b2e8e9 · border bottom 1px solid #497f8e · padding 10px 6px |
| Notification | `Alert panel` | Courier New 15px · #e5e5ad · border 1px solid #e5e5ad · padding 16px |
| Modal dialog | `Dialog (opened)` | Courier New 15px · #b2e8e9 on #092638 · border 2px solid #b2e8e9 · padding 26px · shadow #123b50 0px 0px 0px 7px |
| Progress | `Progress bar` | Courier New 15px · #b2e8e9 on #092638 · border 1px solid #497f8e · accent-color #b2e8e9 |
| Progress | `Range input` | Courier New 12px · #b2e8e9 on #082437 · border 1px solid #497f8e · accent-color #b2e8e9 |
| Status indicators | `Badge` | Courier New 11px · #b2e8e9 · border 1px solid #497f8e · padding 5px 8px |
| Status indicators | `Status indicator` | Courier New 12px · #b2e8e9 |
| Disclosure | `Disclosure` | Courier New 12px · #b2e8e9 · border bottom 1px solid #497f8e · padding 12px 0px |
| Disclosure | `Summary` | Courier New 12px · #b2e8e9 · padding 4px 0px |
| Search | `Search input` | Courier New 12px · #b2e8e9 on #082437 · border 1px solid #497f8e · padding 9px · accent-color #b2e8e9 |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#fff3a7` solid 2px, offset 4px |
| Pulse | `button` “°F” | `#fff3a7` solid 2px, offset 4px |
| The Daily | `input` “” | `#fff3a7` solid 2px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#fff3a7` solid 2px, offset 4px |
| Archive | `input` “” | `#fff3a7` solid 2px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#fff3a7` solid 2px, offset 4px |
| Design System | `a` “01Actions” | `#fff3a7` solid 2px, offset 4px |
| Design System | `a` “02Form validation” | `#fff3a7` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#b2e8e9`, text `#092638` | bg `rgba(178, 232, 233, 0.1)`, text `#092638` |
| The Daily | `button` “Show saved” | bg `transparent`, text `#b2e8e9` | bg `rgba(178, 232, 233, 0.1)`, text `#b2e8e9` |
| Archive | `button` “Show saved” | bg `transparent`, text `#b2e8e9` | bg `rgba(178, 232, 233, 0.1)`, text `#b2e8e9` |
| Design System | `button` “Continue” | bg `transparent`, text `#b2e8e9` | bg `rgba(178, 232, 233, 0.1)`, text `#b2e8e9` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#b2e8e9`, text `#092638`, marker none |
| Pulse | `button` “Today” | bg `#b2e8e9`, text `#092638`, marker none |
| Design System | `button` “Overview” | bg `#b2e8e9`, text `#092638`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#b2e8e9` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 207 elements transition, 0 animate.
- **The Daily:** 0 of 98 elements transition, 0 animate.
- **Archive:** 0 of 128 elements transition, 0 animate.
- **Design System:** 0 of 202 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The department owns the machine. The person using it chooses which notices to read and can reverse that decision.

## Visual grammar

Place the seal outside the navy bezel. Set the interval readings in two ruled rows of six. Use the same cyan type for times and quantities.

## Interaction

Keep the notice action on the deck below the screen. Its label changes between Hide travel notice and Show travel notice. The service record remains visible.

## Do and do not

| Do | Do not |
|---|---|
| Keep the notice number visible after dismissal. | Change the transit record when hiding a message. |
| Label the key that restores a notice. | Require a reset to see it again. |
| Return focus to the control that opened a dialog. | Make a reader confirm a choice to leave the dialog. |

## Application translations

- **Pulse** — Hide notice 03–01 and check the transit entry in the service register.
- **The Daily** — The operator key takes you to the internal bulletin. Each headline opens a story.
- **Archive** — The keys beneath the screen link to the query and the selected record.
- **Design System** — Escape closes the eighth study’s dialog and returns focus to its button.

The Design System page (`showroom/system-corporate-dystopian.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The case implies an institutional audience. Keep the local demonstration label in view. No notice or choice is sent to a department.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-corporate-dystopian.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 98 |
| Ornamentation | 5 |
| Information density | 45 |
| Physical materiality | 20 |
| Visual expressiveness | 20 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [Hugh Hart, The Credits — Severance production designer Jeremy Hindle’s dystopian office space, 2022](https://www.motionpictures.org/2022/06/severance-production-designer-jeremy-hindle/)
- [Jacob Ridley, PC Gamer — The keyboards in the TV show Severance have no Escape key and that’s profoundly creepy, 2022](https://www.pcgamer.com/the-keyboards-in-the-tv-show-severance-have-no-escape-key-and-thats-profoundly-creepy/)
- [Rachel Bartgis, US National Archives — Holding It Together, Before Passwords — Ribbons and Seals for Document Security, 2021](https://prologue.blogs.archives.gov/2021/10/14/holding-it-together-before-passwords-ribbons-and-seals-for-document-security/)
- [W3C, ARIA Authoring Practices Guide — Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.

### Supplied implementation revision — 8 December 2026

Original housing, seal, weather drawing and grain derive from the user-supplied `corporate-dystopian-pulse.html`. The navy bezel, cyan text, exact ruled record matrix and tactile deck are intentional physical materials, not generic interface decoration. The screen locally overrides `--fg`, `--surface` and `--edge` for readable native controls; the physical deck uses the housing ink.

The supplied seven-day series is not imported. Pulse keeps the canonical twelve illustrative readings in both modes, calculated in integer thousandths of kWh. Raw interval values and peak labels agree with the chart; the weekly display explicitly says “Week sample”. Reset restores all shared preferences and state. No fabricated session, authentication, surveillance or transmission is added. “Sample loaded” and “Display ready” describe the local demonstration.

Deck buttons perform notice/reset actions; Archive keys link to real query and inspection sections, Daily to its bulletin reader, and the control manual to its index. Standalone components reuse the same control renderers, including a labelled native dialog and progress control. Reduced motion suppresses transitions and animation; scanlines are static, with no flicker.

Nearest contrast: Terminal UI. Compare weekly energy, a hidden notice and an inspected archive record: Corporate Dystopian uses an ivory physical workstation and separate operator deck, while Terminal UI presents a bare textual command environment. The relationship is an editorial comparison. Existing Visual DNA values remain provisional and have not been re-scored for this revision. New historical claims and reference links from the supplied file were not imported.
