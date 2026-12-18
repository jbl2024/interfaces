# Glassmorphism

**Classification:** Contemporary aesthetic · 2020 · Glassmorphism video
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-glass.html` · `showroom/daily-glass.html` · `showroom/archive-glass.html` · `showroom/system-glass.html` (all twelve component categories on one page) · `showroom/component-glass.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.glass`; canonical composition profile `orbital` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py glass`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Translucent panels, blurred backgrounds and visually separated layers.

Put a sheet of tracing paper over a newspaper. The headline survives longer than the small print. For an interface designer the interesting question is how much of yesterday’s page should still be legible through the one you have just opened.

## Design tokens

Resolved custom properties on `body.glass`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `glass.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#bbcfeb` | Page background |
| `--fg` | `#132f43` | Primary text and foreground |
| `--surface` | `#eef5fa` | Panel / raised surface |
| `--edge` | `#536e84` | Borders, rules, separators |
| `--accent` | `#17566c` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#163f5b` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Inter', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#bbcfeb`, `#132f43`, `#17566c`, `#eef5fa`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Inter stack, text `#132f43` on `#bbcfeb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Inter | 56px | 550 | 58.24px | -3.248px | #132f43 |
| `h2` | Inter | 16px | 650 | 20.8px | -0.4px | #132f43 |
| `p` | Inter | 14px | 400 | 18.2px | normal | #132f43 |
| `button` | Inter | 13px | 550 | 18.2px | normal | #ffffff |
| `input` | Inter | 12px | 400 | 16.8px | normal | #132f43 |
| `label` | Inter | 12px | 400 | 16.8px | normal | #132f43 |
| `.peak` | Inter | 11px | 400 | normal | normal | #132f43 |
| `.reset` | Inter | 12px | 550 | 16.8px | normal | #132f43 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 56px | 34px | 36px |
| `p` | 14px | 14px | 12px |
| `.peak` | 11px | 11px | 18px |

### The Daily

Body: `16px/24.8px` Inter stack, text `#132f43` on `#bbcfeb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Inter | 56px | 550 | 58.24px | -3.248px | #132f43 |
| `h2` | Inter | 14px | 400 | 21px | normal | #132f43 |
| `p` | Inter | 14px | 400 | 18.2px | normal | #132f43 |
| `button` | Inter | 13px | 550 | 18.85px | normal | #132f43 |
| `input` | Inter | 13px | 550 | 18.85px | normal | #132f43 |
| `select` | Inter | 13px | 550 | normal | normal | #132f43 |
| `label` | Inter | 12px | 550 | 18px | normal | #132f43 |
| `.reset` | Inter | 12px | 550 | 16.8px | normal | #132f43 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 56px | 34px | 36px |
| `p` | 14px | 14px | 12px |

### Archive

Body: `16px/24.8px` Inter stack, text `#132f43` on `#bbcfeb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Inter | 56px | 550 | 58.24px | -3.248px | #132f43 |
| `h2` | Inter | 16px | 650 | 24px | -0.4px | #132f43 |
| `p` | Inter | 14px | 400 | 18.2px | normal | #132f43 |
| `.kicker` | Inter | 13px | 400 | 19.5px | normal | #132f43 |
| `button` | Inter | 13px | 550 | 18.85px | normal | #132f43 |
| `input` | Inter | 13px | 550 | 18.85px | normal | #132f43 |
| `select` | Inter | 13px | 550 | normal | normal | #132f43 |
| `label` | Inter | 12px | 550 | 18px | normal | #132f43 |
| `.notice` | Inter | 14px | 400 | 21px | normal | #132f43 |
| `.reset` | Inter | 12px | 550 | 16.8px | normal | #132f43 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 56px | 34px | 36px |
| `p` | 14px | 14px | 12px |

### Design System

Body: `16px/24.8px` Inter stack, text `#132f43` on `#bbcfeb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Inter | 56px | 550 | 58.24px | -3.248px | #132f43 |
| `h2` | Inter | 16px | 650 | 24px | -0.4px | #132f43 |
| `p` | Inter | 14px | 400 | 18.2px | normal | #132f43 |
| `button` | Inter | 13px | 550 | 18.85px | normal | #ffffff |
| `input` | Inter | 13px | 550 | 18.85px | normal | #132f43 |
| `select` | Inter | 13px | 550 | normal | normal | #132f43 |
| `table` | Inter | 13.5px | 400 | 20.25px | normal | #132f43 |
| `th` | Inter | 13.5px | 700 | 20.25px | normal | #132f43 |
| `td` | Inter | 13.5px | 400 | 20.25px | normal | #132f43 |
| `.badge` | Inter | 14px | 400 | 21px | normal | #ffffff |
| `.state` | Inter | 14px | 400 | 21px | normal | #132f43 |
| `summary` | Inter | 14px | 400 | 21px | normal | #132f43 |
| `label` | Inter | 14px | 400 | 21px | normal | #132f43 |
| `.reset` | Inter | 12px | 550 | 16.8px | normal | #132f43 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 56px | 34px | 36px |
| `p` | 14px | 14px | 12px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `orbital` (entry `glass` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.weather` | flex · padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | flex · padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | flex · padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.energy` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.panel` | flex · padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | flex · padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | flex · padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.lead` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.digest` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.data-row` | flex | flex | flex |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.component-demo` | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 24px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) | padding 18px · top 1px solid rgba(255, 255, 255, 0.82) · bottom 1px solid rgba(255, 255, 255, 0.82) |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-glass.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Inter 13px/550 · #ffffff on #17566c · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |
| Actions | `Disabled button` | Inter 13px/550 · #132f43 on rgba(255, 255, 255, 0.72) · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · opacity 0.55 · accent-color #17566c |
| Form validation | `Text input` | Inter 13px/550 · #132f43 on rgba(255, 255, 255, 0.72) · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |
| Selection | `Select` | Inter 13px/550 · #132f43 on rgba(255, 255, 255, 0.72) · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |
| Binary state | `Checkbox` | Inter 14px · #132f43 on #eef5fa · accent-color #17566c |
| Navigation | `Nav button` | Inter 13px/550 · #ffffff on #17566c · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |
| Navigation | `Pressed nav button` | Inter 13px/550 · #ffffff on #17566c · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |
| Data table | `Table` | Inter 13.5px · #132f43 |
| Data table | `Header cell` | Inter 13.5px/700 · #132f43 · border bottom 1px solid #536e84 · padding 10px 6px |
| Data table | `Body cell` | Inter 13.5px · #132f43 · border bottom 1px solid #536e84 · padding 10px 6px |
| Notification | `Alert panel` | Inter 14px · #693f2b on #fff6e8 · border 1px solid rgba(255, 255, 255, 0.82) · radius 12px · padding 14px |
| Modal dialog | `Dialog (opened)` | Inter 14px · #132f43 on #eef5fa · border 1px solid rgba(255, 255, 255, 0.82) · radius 18px · padding 28px |
| Progress | `Progress bar` | Inter 14px · #132f43 · accent-color #17566c |
| Progress | `Range input` | Inter 14px · #132f43 on #eef5fa · border 1px solid #536e84 · accent-color #17566c |
| Status indicators | `Badge` | Inter 14px · #ffffff on #17566c · border 1px solid rgba(255, 255, 255, 0.82) · radius 20px · padding 4px 10px |
| Status indicators | `Status indicator` | Inter 14px · #132f43 |
| Disclosure | `Disclosure` | Inter 14px · #132f43 |
| Disclosure | `Summary` | Inter 14px · #132f43 |
| Search | `Search input` | Inter 13px/550 · #132f43 on rgba(255, 255, 255, 0.72) · border 1px solid rgba(83, 110, 132, 0.4) · radius 10px · padding 8px 13px · accent-color #17566c |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#163f5b` solid 3px, offset 3px |
| Pulse | `button` “°F” | `#163f5b` solid 3px, offset 3px |
| The Daily | `input` “” | `#163f5b` solid 3px, offset 3px |
| The Daily | `select` “AllDesignCultureTechnology” | `#163f5b` solid 3px, offset 3px |
| Archive | `input` “” | `#163f5b` solid 3px, offset 3px |
| Archive | `select` “AllDesignTechnologyCulture” | `#163f5b` solid 3px, offset 3px |
| Design System | `a` “01 Actions” | `#163f5b` solid 3px, offset 3px |
| Design System | `a` “02 Form validation” | `#163f5b` solid 3px, offset 3px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#17566c`, text `#ffffff`, shadow rgba(34, 74, 101, 0.314) 0px 1px 5px 0px | bg `#17566c`, text `#ffffff`, shadow rgba(34, 74, 101, 0.314) 0px 1px 5px 0px, decoration underline |
| The Daily | `button` “Show saved” | bg `rgba(255, 255, 255, 0.72)`, text `#132f43` | bg `rgba(255, 255, 255, 0.72)`, text `#132f43`, decoration underline |
| Archive | `button` “Show saved” | bg `rgba(255, 255, 255, 0.72)`, text `#132f43` | bg `rgba(255, 255, 255, 0.72)`, text `#132f43`, decoration underline |
| Design System | `button` “Continue” | bg `#17566c`, text `#ffffff` | bg `#17566c`, text `#ffffff`, decoration underline |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#17566c`, text `#ffffff`, shadow rgba(34, 74, 101, 0.314) 0px 1px 5px 0px, marker none |
| Pulse | `button` “Today” | bg `#17566c`, text `#ffffff`, shadow rgba(34, 74, 101, 0.314) 0px 1px 5px 0px, marker none |
| Design System | `button` “Overview” | bg `#17566c`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#132f43` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#bbcfeb` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 142 elements transition, 0 animate.
- **The Daily:** 0 of 80 elements transition, 0 animate.
- **Archive:** 0 of 92 elements transition, 0 animate.
- **Design System:** 0 of 179 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Layers remain visible through their framing. Always provide an opaque fallback and preserve contrast without blur support.

## Visual grammar

The wallpaper is visible through the gaps. A stronger tint beneath text keeps small captions distinct from the ribbon.

## Interaction

Always provide an opaque fallback and preserve contrast without blur support. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Check captions against the lightest and darkest parts of the wallpaper. | Depend on blur or transparency for text contrast. |
| Always provide an opaque fallback and preserve contrast without blur support. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily places its filters above the illustrated edition.

The Design System page (`showroom/system-glass.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Layering becomes ambiguous when too many translucent surfaces overlap.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-glass.html`) render and reset without errors.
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
| Ornamentation | 45 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 60 |
| Geometric abstraction | 60 |
| Chromatic richness | 60 |

## Sources

- [HYPE4 — Glassmorphism generator and account of the term](https://hype4.academy/tools/glassmorphism-generator)
- [Microsoft — Acrylic material, transparency and fallbacks](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic)
- [Wikipedia — Glassmorphism (reference context)](https://en.wikipedia.org/wiki/Glassmorphism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
