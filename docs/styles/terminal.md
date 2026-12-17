# Terminal UI

**Classification:** Interface paradigm · 1964 · IBM 2260 display station
**Family:** Digital archaeology · **Collections:** Forgotten Computers, Foundations
**Specimens:** `showroom/pulse-terminal.html` · `showroom/daily-terminal.html` · `showroom/archive-terminal.html` · `showroom/system-terminal.html` (all twelve component categories on one page) · `showroom/component-terminal.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.terminal`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

Monospaced text, command-oriented interaction and compact status readouts.

A text-first interface inspired by character terminals and command-line environments. Fixed-width typography, explicit state and compact textual organisation make operations visible.

## Design tokens

Single source of truth: the custom-property block `.terminal` in `assets/specimen.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#e8c477` | Accent: selection, primary actions, emphasis |
| `--bg` | `#101c16` | Page background |
| `--edge` | `#587663` | Borders, rules, separators |
| `--fg` | `#bce9c7` | Primary text and foreground |
| `--focus` | `#e8c477` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#142019` | Text/icon colour on accent fills |
| `--surface` | `#15251c` | Panel / raised surface |

**Palette:** `#101c16`, `#bce9c7`, `#e8c477`, `#365445`

## Typography

- **Body:** `--font` = `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- **Display/headings:** `--font-display` = `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** command reference and aligned output, no decorative CRT effects. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Composition and reference-module geometry are refined in the style’s named block in `assets/refinements.css`; keep its task hierarchy when extending it.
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.terminal` scope.
- Verify any component visually on the Design System page: `showroom/system-terminal.html`.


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

Commands and results form a readable conversation. A consistent textual structure lets the user inspect state, repeat actions and understand errors. Density is useful when it preserves scanability.

## Visual grammar

Use a monospace grid, limited high-contrast colours, explicit separators and consistent labels. Distinguish data from commands through hierarchy and textual markers, not colour alone. Avoid fake scanlines that impair reading.

## Interaction

Offer visible keyboard shortcuts or command syntax alongside ordinary controls. Show feedback as a concise result, keep focus predictable and never trap the keyboard. Make destructive actions explicit and reversible where possible.

## Do and do not

| Do | Do not |
|---|---|
| Align comparable values in columns. | Imitate a hacker movie rather than a usable terminal. |
| Offer visible command hints and labelled controls. | Use green text as the only signal. |
| Keep status messages meaningful and concise. | Require memorising commands for basic tasks. |

## Application translations

Pulse presents readings as a status report. Archive becomes a query console with tabular results, while The Daily is a text bulletin with selectable sections and a reading pane.

The Design System page (`showroom/system-terminal.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-terminal.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 5 |
| Information density | 95 |
| Physical materiality | 0 |
| Visual expressiveness | 30 |
| Geometric abstraction | 75 |
| Chromatic richness | 10 |

## Sources

- [Computer History Museum — Video displays](https://www.computerhistory.org/revolution/input-output/14/349)
- [Columbia University — Computing history](https://www.cc.columbia.edu/cu/computinghistory/index.html)
- [Wikipedia — Text-based user interface](https://en.wikipedia.org/wiki/Text-based_user_interface)
