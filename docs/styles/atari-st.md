# Atari ST / GEM

**Classification:** Interface paradigm · 1985 · Atari ST and GEM
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-atari-st.html` · `showroom/daily-atari-st.html` · `showroom/archive-atari-st.html` · `showroom/system-atari-st.html` (all twelve component categories on one page) · `showroom/component-atari-st.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.atari-st`; canonical composition profile `gem` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py atari-st`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A stippled green desktop, a screen-wide menu bar and white windows with patterned title strips.

Close the window in Pulse. The readings disappear, but the menu bar stays at the top of the screen and a program icon remains on the green desktop. Open Pulse again and the readings return. That small sequence explains how GEM divides the screen into a place to issue commands, a place to work and a place to return to.

## Design tokens

Resolved custom properties on `body.atari-st`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `atari-st.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#21845d` | Page background |
| `--fg` | `#111` | Primary text and foreground |
| `--surface` | `#fff` | Panel / raised surface |
| `--edge` | `#111` | Borders, rules, separators |
| `--accent` | `#111` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#000077` | Keyboard focus ring colour |
| `--font` | `PulseRaster,"Courier New",monospace` | Body font stack |
| `--font-display` | `'Pixelify Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--green` | `#00a05b` | Style-specific token |
| `--ink` | `#111` | Style-specific token |
| `--paper` | `#fff` | Style-specific token |
| `--px` | `2px` | Style-specific token |
| `--red` | `#bd1818` | Style-specific token |
| `--stipple` | `conic-gradient(#111 25%,#fff 0 50%,#111 0 75%,#fff 0) 0 0/4px 4px` | Style-specific token |

**Palette:** `#00a05b`, `#111111`, `#bd1818`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` PulseRaster stack, text `#111111` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `h2` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `p` | PulseRaster | 40px | 400 | 44.8px | normal | #111111 |
| `button` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `summary` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `p` | 40px | 32px | 40px |
| `summary` | 16px | 16px | 14px |

### The Daily

Body: `16px/24.8px` PulseRaster stack, text `#111111` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `h2` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `h3` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `p` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `button` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `input` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `select` | PulseRaster | 16px | 400 | normal | normal | #111111 |
| `summary` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `label` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `.edition` | PulseRaster | 16px | 400 | 24px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `summary` | 16px | 16px | 14px |

### Archive

Body: `16px/24.8px` PulseRaster stack, text `#111111` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `h2` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `p` | PulseRaster | 12px | 400 | 18px | normal | #111111 |
| `.kicker` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `button` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `input` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `select` | PulseRaster | 16px | 400 | normal | normal | #111111 |
| `summary` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `label` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `.notice` | PulseRaster | 12px | 400 | 18px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `summary` | 16px | 16px | 14px |

### Design System

Body: `16px/24.8px` PulseRaster stack, text `#111111` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `h2` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `p` | PulseRaster | 12px | 400 | 18px | normal | #111111 |
| `button` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `input` | PulseRaster | 16px | 400 | 21.6px | normal | #111111 |
| `select` | PulseRaster | 16px | 400 | normal | normal | #111111 |
| `table` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `th` | PulseRaster | 16px | 700 | 24px | normal | #111111 |
| `td` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `.badge` | PulseRaster | 16px | 400 | 24px | normal | #111111 |
| `.state` | PulseRaster | 11.7px | 400 | 17.55px | normal | #111111 |
| `summary` | PulseRaster | 16px | 400 | 22.4px | normal | #111111 |
| `label` | PulseRaster | 16px | 400 | 24px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `summary` | 16px | 16px | 14px |

PulseRaster is the bitmap-inspired WOFF2 embedded in the supplied `pulse-atari-st-gem.html`. The same embedded data serves all five pages with Courier New and monospace fallbacks. It is an interpretation, not a ROM font.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `gem` (entry `atari-st` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.weather` | flex · top 2px solid #111111 · bottom 2px solid #111111 | flex · top 2px solid #111111 · bottom 2px solid #111111 | flex · top 2px solid #111111 · bottom 2px solid #111111 |
| `.energy` | flex · column 1 / -1 · top 2px solid #111111 · bottom 2px solid #111111 | flex · column 1 / -1 · top 2px solid #111111 · bottom 2px solid #111111 | flex · top 2px solid #111111 · bottom 2px solid #111111 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.filter` | grid · 1 × 312.656px · gap 12px | grid · 1 × 684px · gap 12px | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.data-row` | grid · 2 tracks · gap 12px · padding 12px 0px · bottom 1px dotted #111111 | grid · 2 tracks · gap 12px · padding 12px 0px · bottom 1px dotted #111111 | grid · 1 × 322px · gap 8px · padding 12px 0px · bottom 1px dotted #111111 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 | padding 15px · top 1px solid #111111 · bottom 1px solid #111111 |
| `.component-demo` | flex · top 2px solid #111111 · bottom 2px solid #111111 | flex · top 2px solid #111111 · bottom 2px solid #111111 | flex · top 2px solid #111111 · bottom 2px solid #111111 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-atari-st.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | PulseRaster 16px · #111111 on #ffffff · border 2px solid #111111 · padding 4px 10px |
| Actions | `Disabled button` | PulseRaster 16px · #111111 on #ffffff · border 2px solid #111111 · padding 4px 10px · opacity 0.55 |
| Form validation | `Text input` | PulseRaster 16px · #111111 on #ffffff · border 2px solid #111111 · padding 4px 10px |
| Selection | `Select` | PulseRaster 16px · #111111 on #ffffff · border 2px solid #111111 · padding 4px 10px |
| Binary state | `Checkbox` | PulseRaster 16px · #111111 on #ffffff · accent-color #111111 |
| Navigation | `Nav button` | PulseRaster 16px · #ffffff on #111111 · border 2px solid #111111 · padding 4px 10px |
| Navigation | `Pressed nav button` | PulseRaster 16px · #ffffff on #111111 · border 2px solid #111111 · padding 4px 10px |
| Data table | `Table` | PulseRaster 16px · #111111 |
| Data table | `Header cell` | PulseRaster 16px/700 · #111111 · border bottom 1px solid #111111 · padding 4px |
| Data table | `Body cell` | PulseRaster 16px · #111111 · border bottom 1px solid #111111 · padding 4px |
| Notification | `Alert panel` | PulseRaster 16px · #111111 on #ffffff · border 1px solid #111111 · padding 15px |
| Modal dialog | `Dialog (opened)` | PulseRaster 16px · #111111 on #ffffff · border 3px double #111111 · padding 28px · shadow #111111 4px 4px 0px 0px |
| Progress | `Progress bar` | PulseRaster 16px · #111111 · accent-color #111111 |
| Progress | `Range input` | PulseRaster 16px · #111111 on #ffffff · border 1px solid #111111 · accent-color #111111 |
| Status indicators | `Badge` | PulseRaster 16px · #111111 |
| Status indicators | `Status indicator` | PulseRaster 11.7px · #111111 |
| Disclosure | `Disclosure` | PulseRaster 16px · #111111 |
| Disclosure | `Summary` | PulseRaster 16px · #111111 |
| Search | `Search input` | PulseRaster 16px · #111111 on #ffffff · border 2px solid #111111 · padding 4px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `summary` “Desk” | `#bd1818` dashed 2px, offset 2px |
| Pulse | `summary` “File” | `#bd1818` dashed 2px, offset 2px |
| The Daily | `summary` “Desk” | `#bd1818` dashed 2px, offset 2px |
| The Daily | `summary` “File” | `#bd1818` dashed 2px, offset 2px |
| Archive | `summary` “Desk” | `#bd1818` dashed 2px, offset 2px |
| Archive | `summary` “File” | `#bd1818` dashed 2px, offset 2px |
| Design System | `summary` “Desk” | `#bd1818` dashed 2px, offset 2px |
| Design System | `summary` “File” | `#bd1818` dashed 2px, offset 2px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.desktop-icon` “PULSE.PRG” | bg `transparent`, text `#111111` | bg `#111111`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button.desktop-icon` “DAILY.PRG” | bg `transparent`, text `#111111` | bg `#111111`, text `#ffffff`, filter brightness(0.93) |
| Archive | `button.desktop-icon` “ARCHIVE.PRG” | bg `transparent`, text `#111111` | bg `#111111`, text `#ffffff`, filter brightness(0.93) |
| Design System | `button.desktop-icon` “SYSTEM.PRG” | bg `transparent`, text `#111111` | bg `#111111`, text `#ffffff`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#111111`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#111111`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#111111`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#111111` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 161 elements transition, 0 animate.
- **The Daily:** 0 of 95 elements transition, 0 animate.
- **Archive:** 0 of 129 elements transition, 0 animate.
- **Design System:** 0 of 194 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

An outlined desktop of directories and information windows. The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. The square title-bar control closes the window. Its program icon reopens it, and the diamond switches between normal and expanded widths.

## Visual grammar

Use a green desktop, fine stipple, white window interiors, black single-pixel-style rules and restrained monochrome headings. Keep outlined command buttons distinct from the surrounding directory text.

## Interaction

The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. The square title-bar control closes the window. Its program icon reopens it, and the diamond switches between normal and expanded widths.

## Do and do not

| Do | Do not |
|---|---|
| Separate the directory from the information window. | Use generic metallic bevels in place of GEM’s outlined structure. |
| Use strong outlines and a clean white reading surface. | Imply a working disk, trash can or desktop window manager. |
| Give every command a real destination. | Require a mouse double-click or preserve a fixed screen resolution. |

## Application translations

Pulse places weather and service status above a full-width consumption chart. Archive pairs a directory with a record inspector. The Daily keeps edition filters beside the headlines or open story. The Design System lists its numbered examples in the View menu.

The Design System page (`showroom/system-atari-st.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The green desktop references a colour presentation; GEM also supported other screen modes. This interpretation does not impose fixed historical resolutions or double-click-only actions.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-atari-st.html`) render and reset without errors.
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
| Ornamentation | 15 |
| Information density | 80 |
| Physical materiality | 15 |
| Visual expressiveness | 40 |
| Geometric abstraction | 90 |
| Chromatic richness | 20 |

## Sources

- [Jack Powell — *Meet GEM Desktop*, Antic, August 1985, Classic Computer Magazine Archive](https://www.atarimagazines.com/v4n4/gem.php)
- [*COMPUTE!* — The Editor’s Notes, issue 70, comparing ST and Amiga display modes](https://www.atarimagazines.com/compute/issue70/049_1_Editors_Notes.php)
- [Wikipedia — Atari TOS](https://en.wikipedia.org/wiki/Atari_TOS)
- [Wikipedia — GEM (desktop environment)](https://en.wikipedia.org/wiki/GEM_(desktop_environment))
- [Centre for Computing History — GEM on the Atari ST](https://www.computinghistory.org.uk/det/12441/GEM%20on%20the%20Atari%20ST/)

The program icon, title controls, rain symbol and stipple patterns adapt the supplied HTML example. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
