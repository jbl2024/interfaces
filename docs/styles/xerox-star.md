# Xerox PARC / Star

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-xerox-star.html` · `showroom/daily-xerox-star.html` · `showroom/archive-xerox-star.html` · `showroom/system-xerox-star.html` (all twelve component categories on one page) · `showroom/component-xerox-star.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.xerox-star`; canonical composition profile `documents` (`assets/study-profiles.js`).

## Overview

A document-centred desktop inspired by the Xerox Star office system.

Choose the document first, then decide what to do with it. Our reading of the Xerox Star puts the objects of office work ahead of the commands.

Document-centred computing makes the object of work more prominent than the surrounding navigation. Here record-shaped objects share a small command vocabulary and open into an inspection area. The browser does not emulate Star or require a mouse-driven desktop.

## Design tokens

Single source of truth: the custom-property block `.xerox-star` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#202820` | Accent: selection, primary actions, emphasis |
| `--bg` | `#d4d4c9` | Page background |
| `--edge` | `#252b25` | Borders, rules, separators |
| `--fg` | `#101410` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#d4d4c9`, `#101410`, `#202820`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** document objects and explicit command edges. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `documents` (entry `xerox-star` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.xerox-star` scope.
- Verify any component visually on the Design System page: `showroom/system-xerox-star.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-documents` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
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

Begin with the document. Document-shaped buttons open records; decoration is never a fake file action.

## Visual grammar

Monochrome document sheets and shared commands organise the collection as objects.

## Interaction

Document-shaped buttons open records; decoration is never a fake file action. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make each document object open a real record. | Draw file objects whose apparent actions are unavailable. |
| Document-shaped buttons open records; decoration is never a fake file action. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse becomes a set of labelled sheets with shared contents. Archive separates selectable documents from a reading pane. The Daily treats the edition as a collection of document objects.

The Design System page (`showroom/system-xerox-star.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The object metaphor must remain usable without dragging or spatial memory.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-xerox-star.html`) render and reset without errors.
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
| Information density | 65 |
| Physical materiality | 60 |
| Visual expressiveness | 40 |
| Geometric abstraction | 80 |
| Chromatic richness | 5 |

## Sources

- [Computer History Museum — The Final Demonstration of the Xerox ‘Star’ Computer, recorded in 1998 (PDF, p. 14)](https://archive.computerhistory.org/resources/access/text/2015/09/102737965-05-01-acc.pdf#page=14)
- [Wikipedia — Xerox Star (reference context)](https://en.wikipedia.org/wiki/Xerox_Star)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
