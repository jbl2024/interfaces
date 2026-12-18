# Unix Workstation Aesthetic

**Classification:** Interface paradigm · 1995 · Unix Front Panel design paper
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-unix-workstation.html` · `showroom/daily-unix-workstation.html` · `showroom/archive-unix-workstation.html` · `showroom/system-unix-workstation.html` (all twelve component categories on one page) · `showroom/component-unix-workstation.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.unix-workstation`; canonical composition profile `workstation` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py unix-workstation`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Dense technical workspaces inspired by historical Unix graphical environments.

A palette of sand, dusty rose and muted blue could make an expensive engineering workstation look surprisingly welcoming. On Hewlett-Packard’s Unix desktops, even a small button had a bevel deep enough to catch the light. The model for these specimens is the Common Desktop Environment (CDE) as it appeared on HP-UX workstations in the 1990s.

## Design tokens

Resolved custom properties on `body.unix-workstation`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `unix-workstation.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#496a73` | Page background |
| `--fg` | `#262522` | Primary text and foreground |
| `--surface` | `#c3b4a8` | Panel / raised surface |
| `--edge` | `#514a44` | Borders, rules, separators |
| `--accent` | `#345e6b` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#253c55` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'Cousine', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--deep` | `#514a44` | Style-specific token |
| `--desktop` | `#899ca9` | Style-specific token |
| `--desktop-dark` | `#617d8a` | Style-specific token |
| `--ink` | `#262522` | Style-specific token |
| `--light` | `#eee5d9` | Style-specific token |
| `--mono` | `'Cousine', ui-monospace, Menlo, Consolas, monospace` | Style-specific token |
| `--panel` | `#c3b4a8` | Style-specific token |
| `--paper` | `#e6ded2` | Style-specific token |
| `--rose` | `#ad8588` | Style-specific token |
| `--rose-dark` | `#79585f` | Style-specific token |
| `--sand` | `#b8a89b` | Style-specific token |
| `--shadow` | `#6d625a` | Style-specific token |
| `--teal` | `#477f8d` | Style-specific token |
| `--teal-dark` | `#345e6b` | Style-specific token |
| `--ui` | `'Arimo', Arial, Helvetica, sans-serif` | Style-specific token |

**Palette:** `#899ca9`, `#262522`, `#345e6b`, `#c3b4a8`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Arimo stack, text `#262522` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `h2` | Arimo | 12px | 700 | 15px | normal | #211b1b |
| `p` | Arimo | 13px | 400 | 17.55px | normal | #262522 |
| `.brand` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `button` | Arimo | 13px | 400 | 16.25px | normal | #262522 |
| `summary` | Arimo | 14px | 400 | 18.9px | normal | #262522 |
| `.peak` | Cousine | 12px | 400 | normal | normal | #262522 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `.peak` | 12px | 12px | 14px |
| `.axis` | 12px | 12px | 14px |

### The Daily

Body: `16px/24.8px` Arimo stack, text `#262522` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `h2` | Arimo | 17px | 700 | 22.1px | normal | #262522 |
| `h3` | Arimo | 23px | 700 | 27.6px | normal | #262522 |
| `p` | Cousine | 12px | 400 | 18px | normal | #262522 |
| `.brand` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `.kicker` | Cousine | 12px | 400 | 18px | normal | #262522 |
| `button` | Arimo | 13px | 400 | 16.25px | normal | #262522 |
| `input` | Cousine | 13px | 400 | 17.55px | normal | #262522 |
| `select` | Arimo | 13px | 400 | normal | normal | #262522 |
| `summary` | Arimo | 14px | 400 | 18.9px | normal | #262522 |
| `label` | Arimo | 12px | 700 | 16.2px | normal | #262522 |

### Archive

Body: `16px/24.8px` Arimo stack, text `#262522` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `h2` | Arimo | 17px | 700 | 22.1px | normal | #262522 |
| `p` | Cousine | 12px | 400 | 18px | normal | #262522 |
| `.brand` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `.kicker` | Cousine | 12px | 400 | 18px | normal | #262522 |
| `button` | Arimo | 13px | 400 | 16.25px | normal | #262522 |
| `input` | Cousine | 13px | 400 | 17.55px | normal | #262522 |
| `select` | Arimo | 13px | 400 | normal | normal | #262522 |
| `summary` | Arimo | 14px | 400 | 18.9px | normal | #262522 |
| `label` | Arimo | 12px | 700 | 16.2px | normal | #262522 |
| `.notice` | Arimo | 14px | 400 | 21px | normal | #262522 |

### Design System

Body: `16px/24.8px` Arimo stack, text `#262522` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `h2` | Arimo | 12px | 700 | 15px | normal | #211b1b |
| `p` | Cousine | 12px | 400 | 18px | normal | #141b25 |
| `.brand` | Arimo | 20px | 700 | 24px | normal | #262522 |
| `button` | Arimo | 13px | 400 | 16.25px | normal | #262522 |
| `input` | Cousine | 13px | 400 | 17.55px | normal | #262522 |
| `select` | Arimo | 13px | 400 | normal | normal | #262522 |
| `table` | Arimo | 13.5px | 400 | 18.225px | normal | #141b25 |
| `th` | Arimo | 13.5px | 700 | 18.225px | normal | #141b25 |
| `td` | Arimo | 13.5px | 400 | 18.225px | normal | #141b25 |
| `.badge` | Arimo | 14px | 400 | 18.9px | normal | #141b25 |
| `.state` | Arimo | 11.7px | 400 | 15.795px | normal | #141b25 |
| `summary` | Arimo | 14px | 400 | 18.9px | normal | #262522 |
| `label` | Arimo | 12px | 700 | 16.2px | normal | #141b25 |

Arimo sets 13px window titles and commands, 12px labels and 15px reading text. The Front Panel uses bold 11px labels, reduced to 10px on phones. Cousine sets technical fields, dates, chart scales and readings at regular and bold weights. Both are scalable substitutes for the proportions of the historic interface. The specimens do not ship HP or Adobe bitmap fonts.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `workstation` (entry `unix-workstation` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | block flow |
| `.weather` | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 |
| `.energy` | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 | padding 4px · top 2px solid #eee5d9 · bottom 2px solid #514a44 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | block flow |
| `.data-row` | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | block flow |
| `.data-row` | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce | flex · padding 12px · top 2px solid #83766a · bottom 2px solid #eaddce |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | block flow |
| `.panel` | padding 15px · top 1px solid #514a44 · bottom 1px solid #514a44 | padding 15px · top 1px solid #514a44 · bottom 1px solid #514a44 | padding 15px · top 1px solid #514a44 · bottom 1px solid #514a44 |
| `.component-demo` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-unix-workstation.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arimo 13px · #262522 on #c3b4a8 · border top 2px solid #eee5d9, bottom 2px solid #6d625a, left 2px solid #eee5d9, right 2px solid #6d625a · padding 5px 12px |
| Actions | `Disabled button` | Arimo 13px · #262522 on #c3b4a8 · border top 2px solid #eee5d9, bottom 2px solid #6d625a, left 2px solid #eee5d9, right 2px solid #6d625a · padding 5px 12px · opacity 0.55 |
| Form validation | `Text input` | Cousine 13px · #262522 on #e6ded2 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 7.5px 10.5px |
| Selection | `Select` | Arimo 13px · #262522 on #e6ded2 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Arimo 12px/700 · #262522 on #e6ded2 · accent-color #345e6b |
| Navigation | `Nav button` | Arimo 13px/700 · #262522 on #ad8588 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 5px 12px |
| Navigation | `Pressed nav button` | Arimo 13px/700 · #262522 on #ad8588 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 5px 12px |
| Data table | `Table` | Arimo 13.5px · #141b25 |
| Data table | `Header cell` | Arimo 13.5px/700 · #141b25 · border bottom 1px solid #514a44 · padding 10px 6px |
| Data table | `Body cell` | Arimo 13.5px · #141b25 · border bottom 1px solid #514a44 · padding 10px 6px |
| Notification | `Alert panel` | Arimo 14px · #141b25 on #c3b4a8 · border 1px solid #514a44 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arimo 14px · #262522 on #e6ded2 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 20px |
| Progress | `Progress bar` | Arimo 12px/700 · #141b25 · accent-color #345e6b |
| Progress | `Range input` | Arimo 12px/700 · #262522 on #e6ded2 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · accent-color #345e6b |
| Status indicators | `Badge` | Arimo 14px · #141b25 |
| Status indicators | `Status indicator` | Arimo 11.7px · #141b25 |
| Disclosure | `Disclosure` | Arimo 14px · #141b25 |
| Disclosure | `Summary` | Arimo 14px · #141b25 |
| Search | `Search input` | Cousine 13px · #262522 on #e6ded2 · border top 2px solid #6d625a, bottom 2px solid #eee5d9, left 2px solid #6d625a, right 2px solid #eee5d9 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Weather” | `#203957` solid 2px, offset 2px |
| Pulse | `button` “Energy” | `#203957` solid 2px, offset 2px |
| The Daily | `button` “Query” | `#203957` solid 2px, offset 2px |
| The Daily | `button` “Stories” | `#203957` solid 2px, offset 2px |
| Archive | `button` “Query” | `#203957` solid 2px, offset 2px |
| Archive | `button` “Records” | `#203957` solid 2px, offset 2px |
| Design System | `button` “Controls” | `#203957` solid 2px, offset 2px |
| Design System | `button` “Feedback” | `#203957` solid 2px, offset 2px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Weather” | bg `transparent`, text `#262522` | bg `transparent`, text `#262522`, decoration underline, filter brightness(0.93) |
| The Daily | `button` “Query” | bg `transparent`, text `#262522` | bg `transparent`, text `#262522`, decoration underline, filter brightness(0.93) |
| Archive | `button` “Query” | bg `transparent`, text `#262522` | bg `transparent`, text `#262522`, decoration underline, filter brightness(0.93) |
| Design System | `button` “Controls” | bg `transparent`, text `#262522` | bg `transparent`, text `#262522`, decoration underline, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Overview” | bg `transparent`, text `#262522`, marker none |
| Pulse | `button` “Restore workspace” (×3 identical controls) | bg `transparent`, text `#262522`, marker none |
| Pulse | `button` “°C” | bg `#ad8588`, text `#262522`, marker none |
| Pulse | `button` “Today” | bg `#ad8588`, text `#262522`, marker none |
| The Daily | `button` “Overview” | bg `transparent`, text `#262522`, marker none |
| The Daily | `button` “Restore workspace” (×3 identical controls) | bg `transparent`, text `#262522`, marker none |
| The Daily | `button.workspace` “One” | bg `#345e6b`, text `#ffffff`, marker none |
| Archive | `button` “Overview” | bg `transparent`, text `#262522`, marker none |
| Archive | `button` “Restore workspace” (×3 identical controls) | bg `transparent`, text `#262522`, marker none |
| Archive | `button.workspace` “One” | bg `#345e6b`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#262522`, marker none |
| Design System | `button` “Restore workspace” (×3 identical controls) | bg `transparent`, text `#262522`, marker none |
| Design System | `button` “Overview” | bg `#ad8588`, text `#262522`, marker none |
| Design System | `button.workspace` “One” | bg `#345e6b`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#262522` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 195 elements transition, 0 animate.
- **The Daily:** 0 of 154 elements transition, 0 animate.
- **Archive:** 0 of 175 elements transition, 0 animate.
- **Design System:** 0 of 224 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Dense tools inhabit a workspace. Use the title bar to minimise or maximise a window. Its Front Panel tile restores it without changing the data.

## Visual grammar

Sand-coloured window frames stand out against a blue-grey desktop. Teal title bars and rose section labels separate the windows from the controls inside them.

## Interaction

Use the title bar to minimise or maximise a window. Its Front Panel tile restores it without changing the data. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
| --- | --- |
| Keep the query, results and inspector in separate windows. | Clear the search when the reader closes a record. |
| Use frame colour to distinguish the active window. | Rely on frame colour alone to show which control has keyboard focus. |
| Reverse the bevel on a pressed selector. | Make every label look like a button. |
| Keep the Front Panel available in every workspace. | Make users switch workspaces to restore a window. |
| Offer the same window operations in the menu and title bar. | Draw resize handles on a window with a fixed size. |
| Use compact type for commands and more leading for articles. | Set a full article at the size of a menu label. |
| Reserve a warning colour for the delayed service. | Turn off the warning lamp when someone hides the notice. |
| Keep a record’s neighbours visible while the inspector is open. | Replace the directory with the selected record. |
| Stack windows on narrow screens. | Shrink a full desktop until the labels are hard to read. |
| Distinguish CDE, Motif, HP VUE and the X Window System. | Attribute every Unix desktop convention to CDE. |

## Application translations

Pulse places a status strip above two technical panes. Archive separates query, results and inspection. The Daily keeps utility controls in a command window.

The Design System page (`showroom/system-unix-workstation.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Dense pane boundaries can become clutter unless their functional roles remain distinct.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-unix-workstation.html`) render and reset without errors.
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
| Ornamentation | 35 |
| Information density | 75 |
| Physical materiality | 60 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 50 |

## Sources

- [*Designing a "Front Panel" for Unix: The Evolution of a Metaphor*, CHI 1995](https://www.chi1995.chistatic.hosting.acm.org/proceedings/dsgbrief/sra_bdy.htm) — the original designers' account of the development of the HP VUE and CDE Front Panel.
- [Hewlett-Packard Journal, April 1996 — Common Desktop Environment issue](https://vtda.org/pubs/HP_Journal/hpjindex.html) — contemporary engineering accounts of CDE's development and architecture.
- [Solaris documentation — What Is the Common Desktop Environment?](https://docs.oracle.com/cd/E19504-01/802-5758/6i9gbq8v6/index.html) — historical context, objectives and underlying technologies.
- [Aresluna — UI Style Guides, CDE section](https://aresluna.org/ui-style-guides/#cde) — OSF/Motif and CDE manuals.
- [Common Desktop Environment — Style Guide and Certification Checklist, 1996](https://archive.org/details/DigitalUNIX40CommonDesktopEnvironmentStyleGuideandCertificationChecklistCDECKLS) — Internet Archive reader.
- [CDE Style Guide and Certification Checklist, 1996 (PDF)](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf) — primary window diagram (p. 71), keyboard accelerators (p. 92), keyboard focus (p. 155) and window decorations (p. 197).
- [Solaris Common Desktop Environment User's Guide — CDE Desktop](https://docs.oracle.com/cd/E19455-01/806-1360/basicskills-17/index.html) — Front Panel, workspace organisation and application windows.
- [Solaris Common Desktop Environment User's Guide — Customizing Screen Appearance](https://docs.oracle.com/cd/E19455-01/806-1360/6jalch32a/index.html) — colour palettes, fonts and desktop appearance.
- [GUIdebook — Common Desktop Environment](https://archive.hillow.org/websites/guidebookgallery.org/guis/cde.html) — archived screenshots of the historical computing environment.
