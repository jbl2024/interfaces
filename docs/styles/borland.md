# Borland / Turbo Vision

**Classification:** Interface paradigm · 1990s character-interface reference
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-borland.html` · `showroom/daily-borland.html` · `showroom/archive-borland.html` · `showroom/system-borland.html` (all twelve component categories on one page) · `showroom/component-borland.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.borland`; canonical composition profile `borland` (`assets/study-profiles.js`).

## Overview

Character-based windows, command strips, framed dialogs and keyboard guidance.

A Borland-inspired text interface: a cyan reading workspace, grey command surfaces, double-line frames and a persistent keyboard guide. The reference is Turbo Vision, not a generic green terminal.

Borland’s Turbo Vision organised character interfaces around a desktop, menus, windows, dialogs and a status line. This interpretation translates that architecture into a browser reading workspace and a separate query or inspection dialog. It is not a compiler, code editor or DOS emulator.

## Design tokens

Single source of truth: the custom-property block `.borland` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ffff55` | Accent: selection, primary actions, emphasis |
| `--bg` | `#000077` | Page background |
| `--edge` | `#aaaacc` | Borders, rules, separators |
| `--fg` | `#ffffdf` | Primary text and foreground |
| `--focus` | `#ffff55` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'VT323', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#000077` | Text/icon colour on accent fills |
| `--surface` | `#000077` | Panel / raised surface |

**Palette:** `#000077`, `#ffffdf`, `#ffff55`, `#c0c0c0`

## Typography

- **Body:** `--font` = `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- **Display/headings:** `--font-display` = `'VT323', ui-monospace, Menlo, Consolas, monospace`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** blue editor and grey dialog remain visibly different. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `borland` (entry `borland` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.borland .wrap{max-width:1180px;padding-top:16px}`
- Style-specific grids: `.borland .borland-desktop{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:28px;align-items:start}`
- Finishing breakpoints: 1050px, 800px and 650px in `assets/refinements.css`; reference modules reflow to two columns and then one. Original application breakpoints remain in the base stylesheets. Narrow layouts preserve native controls and complete text.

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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.borland` scope.
- Verify any component visually on the Design System page: `showroom/system-borland.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-borland` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Style-specific focus rule: `.borland .retro-command-strip a:focus-visible{outline:2px solid #000077;outline-offset:3px;background:#ffff55}`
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

A windowed environment made of characters. Real section links occupy the command strip. Native fields and buttons retain Tab, Enter and Space operation. The bottom guide describes these working browser controls; it does not advertise unimplemented function-key shortcuts.

## Visual grammar

Use a dark cyan-and-blue workspace, grey command strips, yellow emphasis and squared double-rule frames. A reading pane and a dialog must remain visually different; use a fixed-width system font without claiming historical character-cell fidelity.

## Interaction

Real section links occupy the command strip. Native fields and buttons retain Tab, Enter and Space operation. The bottom guide describes these working browser controls; it does not advertise unimplemented function-key shortcuts.

## Do and do not

| Do | Do not |
|---|---|
| Separate command strips, reading panes and dialogs. | Reduce Borland to a blue background behind ordinary cards. |
| Show only keyboard hints that actually work. | Draw File/Edit menus, editor cursors or function-key hints that do nothing. |
| Keep the entire shared dataset and its reset actions. | Force an 80-column screen that clips text on mobile. |

## Application translations

Pulse separates a blue weather-and-energy reading pane from a grey system dialog. Archive gives query and inspection dialog-like surfaces beside a results pane. The Daily is explicitly a read-only bulletin inside a text window.

The Design System page (`showroom/system-borland.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Historical character grids and exact keyboard bindings are not emulated. Long titles reflow, and focus remains visible inside every command and dialog surface.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-borland.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 20 |
| Information density | 95 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 80 |
| Chromatic richness | 40 |

## Sources

- [Wikipedia — Turbo Vision](https://en.wikipedia.org/wiki/Turbo_Vision)
- [Borland — Turbo Vision 2.0 Programming Guide (1992), archived by Bitsavers](https://bitsavers.org/pdf/borland/Turbo_Vision_Version_2.0_Programming_Guide_1992.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
