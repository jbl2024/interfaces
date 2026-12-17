# Borland / Turbo Vision

**Classification:** Interface paradigm · 1992 · Turbo Vision 2.0 Programming Guide
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-borland.html` · `showroom/daily-borland.html` · `showroom/archive-borland.html` · `showroom/system-borland.html` (all twelve component categories on one page) · `showroom/component-borland.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/borland.css`, scoped to `body.borland`; canonical composition profile `borland` (`assets/study-profiles.js`).

## Overview

Character-based windows, command strips, framed dialogs and keyboard guidance.

A Borland-inspired text interface: a stippled blue desktop, numbered windows, grey menus and a status line. The reference is Turbo Vision, not a generic green terminal.

Borland’s Turbo Vision organised character interfaces around a desktop, menus, windows, dialogs and a status line. This interpretation translates that architecture into a browser reading workspace and a separate query or inspection dialog. It is not a compiler, code editor or DOS emulator.

## Design tokens

The desktop uses the supplied `pulse-turbovision.html` palette in `assets/borland.css`. Blue (#0000aa) and white define the reading window. Grey (#aaaaaa) carries secondary windows and commands. Yellow marks emphasis, cyan marks the peak sample and green marks a selected command.

## Typography

The supplied VGA and console font stack falls back to local IBM Plex Mono and generic monospace. Type scales from 15 to 22 pixels. No original DOS font is bundled.

## Layout and composition

The full-width desktop uses a 1.65:1 split for Pulse, Daily and Archive. Design System uses equal columns. At 800 pixels and below, windows stack in numerical order. The neutral specimen navigation remains outside the desktop.

Pulse retains the collection’s initial Today period, weather, travel notice and twelve energy samples per period. The log shows up to four recent local or synchronised actions. Reset restores the initial entry. No extra forecasts or timed events are simulated.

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

- Per-component styling lives in `assets/specimen.css` / `assets/borland.css` under the `.borland` scope.
- Verify any component visually on the Design System page: `showroom/system-borland.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-borland` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/borland.css`; application composition is in `assets/apps.js`.

## States and feedback

- Black outlines on grey windows and yellow outlines on the blue reading surface indicate keyboard focus.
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

A windowed environment made of characters. The Window menu and status line link to each numbered pane. Tab moves between commands. Escape closes an open menu or dialog.

## Visual grammar

Use a blue workspace with cyan selections, grey command strips, yellow emphasis and squared double-rule frames. A reading pane and a dialog must remain visually different; use a fixed-width system font without claiming historical character-cell fidelity.

## Interaction

The Window menu and status line link to each numbered pane. Tab moves between commands. Escape closes an open menu or dialog.

## Do and do not

| Do | Do not |
|---|---|
| Separate command strips, reading panes and dialogs. | Reduce Borland to a blue background behind ordinary cards. |
| Show only keyboard hints that actually work. | Draw File/Edit menus, editor cursors or function-key hints that do nothing. |
| Keep the entire shared dataset and its reset actions. | Force an 80-column screen that clips text on mobile. |

## Application translations

Pulse puts weather, energy, systems and a session log in four windows. Archive places the query above the results and record inspector. The Daily pairs a bulletin with a reading list. Design System gives each control group its own window.

The Design System page (`showroom/system-borland.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Historical character grids and exact keyboard bindings are not emulated. Long titles reflow, and focus remains visible inside every command and dialog surface.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-borland.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring .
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
