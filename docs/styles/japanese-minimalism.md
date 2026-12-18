# Japanese Functional Minimalism

**Classification:** Design tradition · 1980 · MUJI launches
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-japanese-minimalism.html` · `showroom/daily-japanese-minimalism.html` · `showroom/archive-japanese-minimalism.html` · `showroom/system-japanese-minimalism.html` (all twelve component categories on one page) · `showroom/component-japanese-minimalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.japanese-minimalism`; canonical composition profile `quiet` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py japanese-minimalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Quiet typography, purposeful space and the understated precision of everyday Japanese objects..

On a household thermometer, the small degree sign belongs to the figure beside it. Move it a few centimetres away and a reading becomes a puzzle. The space between the two carries information.

## Design tokens

Resolved custom properties on `body.japanese-minimalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `japanese-minimalism.css`.

| Token | Value | Role |
|---|---|---|
| `--font` | `"M PLUS 1p","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",Meiryo,sans-serif` | Body font stack |
| `--green` | `#596d5c` | Style-specific token |
| `--ink` | `#252722` | Style-specific token |
| `--line` | `#d0d1c9` | Style-specific token |
| `--muted` | `#62645e` | Style-specific token |
| `--paper` | `#f8f7f3` | Style-specific token |
| `--red` | `#a2372a` | Style-specific token |
| `--soft` | `#ecece6` | Style-specific token |
| `--width` | `1056px` | Style-specific token |

**Palette:** `#f8f7f3`, `#252722`, `#d0d1c9`, `#596d5c`, `#a2372a`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `14px/23.1px` M PLUS 1p stack, text `#252722` on `#f8f7f3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | M PLUS 1p | 40px | 500 | 51.2px | -1.6px | #252722 |
| `h2` | M PLUS 1p | 14px | 700 | 15.4px | 0.21px | #252722 |
| `p` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `.brand` | M PLUS 1p | 21px | 700 | 34.65px | 0.525px | #252722 |
| `.kicker` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `.metric` | M PLUS 1p | 92px | 400 | 92px | -6.9px | #252722 |
| `button` | M PLUS 1p | 12px | 500 | 19.8px | normal | #f8f7f3 |
| `input` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `summary` | M PLUS 1p | 12px | 500 | 19.8px | normal | #252722 |
| `label` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `.footer` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `.notice` | M PLUS 1p | 12px | 400 | 18.6px | normal | #252722 |
| `.peak` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `.notice strong` | M PLUS 1p | 12px | 700 | 18.6px | normal | #252722 |
| `.notice-toggle` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40px | 30.72px | 28px |
| `.brand` | 21px | 21px | 17px |
| `.metric` | 92px | 61.44px | 72px |

### The Daily

Body: `14px/23.1px` M PLUS 1p stack, text `#252722` on `#f8f7f3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | M PLUS 1p | 40px | 500 | 51.2px | -1.6px | #252722 |
| `h2` | M PLUS 1p | 14px | 700 | 15.4px | 0.21px | #252722 |
| `h3` | M PLUS 1p | 15.75px | 700 | 17.325px | normal | #252722 |
| `p` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `.brand` | M PLUS 1p | 21px | 700 | 34.65px | 0.525px | #252722 |
| `.kicker` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `button` | M PLUS 1p | 12px | 500 | 19.8px | normal | #252722 |
| `input` | M PLUS 1p | 13px | 400 | 21.45px | normal | #252722 |
| `select` | M PLUS 1p | 13px | 400 | normal | normal | #252722 |
| `label` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `.footer` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40px | 30.72px | 28px |
| `.brand` | 21px | 21px | 17px |

### Archive

Body: `14px/23.1px` M PLUS 1p stack, text `#252722` on `#f8f7f3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | M PLUS 1p | 40px | 500 | 51.2px | -1.6px | #252722 |
| `h2` | M PLUS 1p | 14px | 700 | 15.4px | 0.21px | #252722 |
| `p` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `.brand` | M PLUS 1p | 21px | 700 | 34.65px | 0.525px | #252722 |
| `.kicker` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `button` | M PLUS 1p | 12px | 500 | 19.8px | normal | #252722 |
| `input` | M PLUS 1p | 13px | 400 | 21.45px | normal | #252722 |
| `select` | M PLUS 1p | 13px | 400 | normal | normal | #252722 |
| `label` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `.footer` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |
| `.notice` | M PLUS 1p | 12px | 400 | 18.6px | normal | #252722 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40px | 30.72px | 28px |
| `.brand` | 21px | 21px | 17px |

### Design System

Body: `14px/23.1px` M PLUS 1p stack, text `#252722` on `#f8f7f3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | M PLUS 1p | 40px | 500 | 51.2px | -1.6px | #252722 |
| `h2` | M PLUS 1p | 14px | 700 | 15.4px | 0.21px | #252722 |
| `p` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `.brand` | M PLUS 1p | 21px | 700 | 34.65px | 0.525px | #252722 |
| `.kicker` | M PLUS 1p | 10px | 700 | 16.5px | 1.5px | #62645e |
| `button` | M PLUS 1p | 12px | 500 | 19.8px | normal | #252722 |
| `input` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `select` | M PLUS 1p | 14px | 400 | normal | normal | #252722 |
| `table` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `th` | M PLUS 1p | 14px | 700 | 23.1px | normal | #252722 |
| `td` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `.badge` | M PLUS 1p | 12px | 400 | 19.8px | normal | #252722 |
| `.state` | M PLUS 1p | 11.7px | 400 | 19.305px | normal | #252722 |
| `summary` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `label` | M PLUS 1p | 14px | 400 | 23.1px | normal | #252722 |
| `.footer` | M PLUS 1p | 11px | 400 | 18.15px | normal | #62645e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40px | 30.72px | 28px |
| `.brand` | 21px | 21px | 17px |

The Latin glyphs of M PLUS 1p carry the entire interface, including units, headings and controls. The local Latin subset includes weights 400, 500 and 700. See [font provenance](../../assets/fonts/mplus1p/README.md).

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `quiet` (entry `japanese-minimalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex | flex | flex |
| `.weather` | grid · 2 tracks · gap 42px · padding 27px 0px 34px · bottom 1px solid #d0d1c9 | grid · 2 tracks · gap 42px · padding 27px 0px 34px · bottom 1px solid #d0d1c9 | grid · 1 × 344px · gap 18px · padding 22px 0px · bottom 1px solid #d0d1c9 |
| `.energy` | block flow | block flow | block flow |
| `.footer` | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex | flex | flex |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex | flex | flex |
| `.data-row` | grid · 2 tracks · gap 7.5px · padding 15px 0px · bottom 1px solid #d0d1c9 | grid · 2 tracks · gap 7.5px · padding 15px 0px · bottom 1px solid #d0d1c9 | grid · 1 × 344px · gap 7.5px · padding 15px 0px · bottom 1px solid #d0d1c9 |
| `.footer` | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex | flex | flex |
| `.panel` | padding 15px · top 1px solid #d0d1c9 · bottom 1px solid #d0d1c9 | padding 15px · top 1px solid #d0d1c9 · bottom 1px solid #d0d1c9 | padding 15px · top 1px solid #d0d1c9 · bottom 1px solid #d0d1c9 |
| `.footer` | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 | flex · padding 18px 0px 28px · top 1px solid #252722 |
| `.component-demo` | grid · 2 tracks · gap 20px · padding 20px 0px · bottom 1px solid #d0d1c9 | grid · 2 tracks · gap 20px · padding 20px 0px · bottom 1px solid #d0d1c9 | grid · 1 × 344px · gap 10px · padding 20px 0px · bottom 1px solid #d0d1c9 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-japanese-minimalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | M PLUS 1p 12px/500 · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 7.5px 10.5px |
| Actions | `Disabled button` | M PLUS 1p 12px/500 · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 7.5px 10.5px · opacity 0.5 |
| Form validation | `Text input` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 7.5px 10.5px · accent-color #596d5c |
| Selection | `Select` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | M PLUS 1p 14px · #252722 on #f8f7f3 · accent-color #596d5c |
| Navigation | `Nav button` | M PLUS 1p 12px/500 · #f8f7f3 on #252722 · border 1px solid #d0d1c9 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | M PLUS 1p 12px/500 · #f8f7f3 on #252722 · border 1px solid #d0d1c9 · padding 7.5px 10.5px |
| Data table | `Table` | M PLUS 1p 14px · #252722 |
| Data table | `Header cell` | M PLUS 1p 14px/700 · #252722 · padding 1px |
| Data table | `Body cell` | M PLUS 1p 14px · #252722 · padding 1px |
| Notification | `Alert panel` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 15px |
| Modal dialog | `Dialog (opened)` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #252722 · padding 14px |
| Progress | `Progress bar` | M PLUS 1p 14px · #252722 · accent-color #596d5c |
| Progress | `Range input` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · accent-color #596d5c |
| Status indicators | `Badge` | M PLUS 1p 12px · #252722 · border 1px solid #d0d1c9 · padding 2px 6px |
| Status indicators | `Status indicator` | M PLUS 1p 11.7px · #252722 |
| Disclosure | `Disclosure` | M PLUS 1p 14px · #252722 |
| Disclosure | `Summary` | M PLUS 1p 14px · #252722 |
| Search | `Search input` | M PLUS 1p 14px · #252722 on #f8f7f3 · border 1px solid #d0d1c9 · padding 7.5px 10.5px · accent-color #596d5c |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a.skip` “Skip to content” | `#a2372a` solid 2px, offset 4px |
| Pulse | `a.brand` “Pulse” | `#a2372a` solid 2px, offset 4px |
| The Daily | `a.skip` “Skip to content” | `#a2372a` solid 2px, offset 4px |
| The Daily | `a.brand` “The Daily” | `#a2372a` solid 2px, offset 4px |
| Archive | `a.skip` “Skip to content” | `#a2372a` solid 2px, offset 4px |
| Archive | `a.brand` “Archive” | `#a2372a` solid 2px, offset 4px |
| Design System | `a.skip` “Skip to content” | `#a2372a` solid 2px, offset 4px |
| Design System | `a.brand` “Design System” | `#a2372a` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#252722`, text `#f8f7f3` | bg `#252722`, text `#f8f7f3`, decoration underline |
| The Daily | `button` “Show saved” | bg `#f8f7f3`, text `#252722` | bg `#f8f7f3`, text `#252722`, decoration underline |
| Archive | `button` “Show saved” | bg `#f8f7f3`, text `#252722` | bg `#f8f7f3`, text `#252722`, decoration underline |
| Design System | `button` “Continue” | bg `#f8f7f3`, text `#252722` | bg `#f8f7f3`, text `#252722`, decoration underline |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#252722`, text `#f8f7f3`, marker none |
| Pulse | `button` “Today” | bg `#252722`, text `#f8f7f3`, marker none |
| Design System | `button` “Overview” | bg `#252722`, text `#f8f7f3`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.5 | `#252722` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f8f7f3` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 8 of 128 elements transition, 0 animate.
- **The Daily:** 13 of 79 elements transition, 0 animate.
- **Archive:** 17 of 94 elements transition, 0 animate.
- **Design System:** 15 of 142 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

An everyday object should be pleasant to use without constantly drawing attention to itself.

## Visual grammar

A fine rule separates readings. A shared baseline brings a label and its value together. Small section numbers help the eye find the same information on a second visit.

## Interaction

Keep a control beside the reading it changes. Give it a visible boundary, a precise label and an unmistakable selected state.

## Do and do not

| Do | Do not |
|---|---|
| Use space to establish meaningful relationships. | Introduce empty space purely to suggest luxury. |
| Establish identity through Japanese typography. | Add decorative kanji to manufacture cultural authenticity. |
| Use a measured, consistent underlying grid. | Confuse asymmetry with arbitrary positioning. |
| Keep functional labels visible and precise. | Hide essential controls in pursuit of visual purity. |
| Use fine rules, alignment and proximity. | Enclose every piece of information in a card. |
| Reserve colour for meaningful emphasis. | Apply beige indiscriminately to every surface. |
| Preserve sufficient contrast and visible focus. | Sacrifice accessibility for delicacy. |
| Draw inspiration from ordinary functional objects. | Reduce Japanese design to bamboo, cherry blossoms or Zen stereotypes. |
| Adapt information density to the task. | Force every application into a narrow reading column. |
| Preserve the character of Japanese Latin typography. | Replace it with a generic Western minimalist typeface. |

## Application translations

Pulse leads with weather and groups energy and service readings in a disclosure. Archive pairs results with record details. The Daily aligns bylines beside headlines. Design System pairs numbered labels with working controls.

The Design System page (`showroom/system-japanese-minimalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A layout designed for a quick daily check can become frustrating during a long search. Small labels, faint dividers and widely separated controls all make the reader work harder.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-japanese-minimalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 5 |
| Information density | 45 |
| Physical materiality | 20 |
| Visual expressiveness | 30 |
| Geometric abstraction | 65 |
| Chromatic richness | 20 |

## Sources

- [MUJI — About MUJI](https://www.muji.eu/pages/about-muji.html)
- [MUJI — The Art of Simple Design](https://uk.muji.eu/pages/muji-stories/the-art-of-simple-design.html)
- [Kenya Hara — Hara Design Institute](https://hara.ndc.co.jp/en/about/)
- [Naoto Fukasawa — Official website](https://naotofukasawa.com/)
- [Japan House Los Angeles — A Perspective on the Japanese Concept of Ma](https://www.japanhousela.com/articles/a-perspective-on-the-japanese-concept-of-ma/)
- [Maxwell Bo — Subordinate Latin: The Latin inside Japanese fonts](https://maxbo.me/subordinate-latin)
- [Google Fonts — Japanese typography](https://googlefonts.github.io/japanese/)
- [M PLUS 1p — Google Fonts](https://fonts.google.com/specimen/M+PLUS+1p)
- [M PLUS Fonts — Official project](https://mplusfonts.github.io/)
- [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New)
- [BIZ UDPGothic](https://fonts.google.com/specimen/BIZ+UDPGothic)
- [Authentic Sans](https://authentic.website/)
