# Classic Macintosh

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-macintosh.html` · `showroom/daily-macintosh.html` · `showroom/archive-macintosh.html` · `showroom/system-macintosh.html` (all twelve component categories on one page) · `showroom/component-macintosh.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/macintosh.css`, scoped to `body.macintosh`; canonical composition profile `desktop` (`assets/study-profiles.js`).

## Overview

Monochrome desktop graphics, menu bars, pixel icons and framed windows.

A contemporary software interpretation. A small desktop of readable objects. White windows and striped title bars stand out against a black-and-white stippled desktop.

A monochrome desktop can distinguish work areas through outlines, pattern and selection. Here named windows contain real application tasks; there are no decorative title-bar buttons. Offline system fonts substitute for historical bitmap typography.

## Design tokens

The supplied `pulse-classic-macintosh.html` provides the desktop, menu, disk, rain, warning and About artwork. The CSS uses black and white. A four-pixel repeating tile makes the desktop and chart fills appear grey. A solid bar identifies the peak.

## Typography

Menus and titles request Chicago and Geneva locally, with Arial, Helvetica and generic sans-serif fallbacks. Body text starts at 15px. The Daily uses a serif face for long reading. No historical bitmap font is bundled.

## Layout and composition

The primary document and accessory windows share a 1120px desktop. At 620px and below they stack. Design System uses two equal columns on wider screens. The neutral specimen navigation remains outside the desktop.

The close box hides the primary document. Its Open button, disk link and Window menu restore it. The zoom box expands it across both columns. View restores all windows. Reset also restores the shared fixture state. Pulse uses the shared twelve readings per period, with sample numbers for the week because the fixture supplies no daily breakdown.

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

- Per-component styling lives in `assets/specimen.css` / `assets/macintosh.css` under the `.macintosh` scope.
- Verify any component visually on the Design System page: `showroom/system-macintosh.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-desktop` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/macintosh.css`; application composition is in `assets/apps.js`.

## States and feedback

- Dashed focus outlines identify keyboard targets. The small title controls use a solid outline.
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

A small desktop of readable objects. Use compact system type and reserve striped title bars for the primary window.

## Visual grammar

White windows and striped title bars stand out against a black-and-white stippled desktop.

## Interaction

Use compact system type and reserve striped title bars for the primary window. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use window headings and borders to establish task ownership. | Add a close box or menu item without a working action. |
| Use compact system type and reserve striped title bars for the primary window. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs an energy chart with weather and service windows. Archive places Find documents and Get Info beside the file list. The Daily keeps search beside the edition. Design System arranges twelve working examples as control panels.

The Design System page (`showroom/system-macintosh.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Modern text metrics differ from historical screens, so this is not a pixel-accurate reconstruction.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-macintosh.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 30 |
| Information density | 80 |
| Physical materiality | 50 |
| Visual expressiveness | 45 |
| Geometric abstraction | 80 |
| Chromatic richness | 5 |

## Sources

- [Wikipedia — Classic Mac OS (reference context)](https://en.wikipedia.org/wiki/Classic_Mac_OS)

The specimen uses inline SVG and CSS from the supplied proposal. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
