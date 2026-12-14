# Amiga Workbench

**Classification:** Interface paradigm · 1988 · Workbench 1.3
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-amiga.html` · `showroom/daily-amiga.html` · `showroom/archive-amiga.html` · `showroom/system-amiga.html` (all twelve component categories on one page) · `showroom/component-amiga.html?component=<category>`
**Styles:** Shared specimen sheets and `assets/amiga.css`, scoped to `body.amiga`; canonical composition profile `workbench` (`assets/study-profiles.js`).

## Overview

Desktop shortcuts across the top lead to separate windows on a blue screen. White stripes identify title bars, and orange picks out the selected setting or peak reading.

## Design tokens

Edit the `.amiga` block in `src/shared/css/studies.0080-canonical-material-and-typography-definitions.css` and regenerate `assets/studies.css`. Keep the inline SVG icons in `src/styles/amiga/renderer.js` in step with the palette.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ff8800` | Accent: selection, primary actions, emphasis |
| `--bg` | `#0055aa` | Page background |
| `--edge` | `#ffffff` | Borders, rules, separators |
| `--fg` | `#ffffff` | Primary text and foreground |
| `--focus` | `#ff8800` | Keyboard focus ring colour |
| `--font` | `'Courier New',monospace` | Body font stack |
| `--font-display` | `'Courier New',monospace` | Display / heading font stack |
| `--font-mono` | `'Courier New',monospace` | Monospace stack |
| `--on-accent` | `#000000` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#0055aa`, `#ffffff`, `#000000`, `#ff8800`

## Typography

- **Body:** `--font` = `'Courier New',monospace`
- **Display/headings:** `--font-display` = `'Courier New',monospace`
- **Monospace:** `'Courier New',monospace`

The dedicated `body.amiga` rule uses 17px with 1.45 line height, dropping to 15px at 650px. Courier New is a local substitute for the original Topaz. No webfont is bundled for this style.

## Layout and composition

The dedicated renderer and stylesheet live in `src/styles/amiga/`. Inside `.desk-grid`, the icon row appears above the workspace. Each application stacks its windows in one column. The Design System alone nests a three-column grid of examples, falling to two at 950px and one at 650px.

## Components

All specimens implement the same twelve component categories (shared markup in `componentHTML`, `assets/apps.js`):

- **Actions** (`button`)
- **Form validation** (`input`)
- **Selection** (`select`)
- **Binary state** (`toggle`)
- **Navigation** (`navigation`)
- **Data table** (`table`)
- **Notification** (`alert`)
- **Modal dialog** (`dialog`)
- **Progress** (`progress`)
- **Status indicators** (`badge`)
- **Disclosure** (`accordion`)
- **Search** (`search`)

- Per-component styling lives in `src/styles/amiga/style.css` under the `.amiga` scope.
- Verify any component visually on the Design System page: `showroom/system-amiga.html`.


## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Contrasting work areas remain separate. Drawer boundaries explain task ownership, while orange selection distinguishes the control being used.

## Visual grammar

Use blue surroundings, white outlined drawers, compact white title strips and orange selected controls. Keep white text on blue inside the drawers and blue text on white in editable fields.

## Interaction

Drawer names are headings; section commands lead to actual content. Titles open records with a single activation, keyboard focus stays visible, and the complete fixtures remain resettable. The window corners and striped title-bar ornaments are hidden from assistive technology and take no focus.

## Do and do not

| Do | Do not |
|---|---|
| Give each drawer a labelled shortcut to its window. | Simulate disk activity or memory figures as decoration. |
| Pair the orange peak bar with its value in the legend. | Use orange alone to identify a reading. |
| Keep a record’s details in the Information window. | Replace the directory every time someone inspects a record. |

## Application translations

Pulse stacks Weather, Status and Energy. The chart uses twelve shared readings and labels its scale from zero at the bottom to 0.6 kWh for Today or 0.9 kWh for the illustrative week. Archive puts Find and Information above the Collection drawer. The Daily keeps the Reading list above the Edition drawer while a story is open. The Components shortcut targets the outer Design System window, whose numbered index links to each example.

The Design System page (`showroom/system-amiga.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A small palette has to support focus, selection and warning without merging their meanings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-amiga.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 30 |
| Information density | 95 |
| Physical materiality | 45 |
| Visual expressiveness | 40 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Greg Donner — *Workbench Nostalgia*, Release 1.3, 1988 screens and disk labels](https://gregdonner.org/workbench/wb_13.html)
- [AmigaOS manual — Additional Amiga Directories, including the FONTS directory](https://wiki.amigaos.net/wiki/AmigaOS_Manual%3A_AmigaDOS_Additional_Amiga_Directories)
- [Wikipedia — Workbench (AmigaOS), Workbench 1.x](https://en.wikipedia.org/wiki/Workbench_(AmigaOS)#Workbench_1.x)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
