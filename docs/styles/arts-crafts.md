# Arts and Crafts

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-arts-crafts.html` · `showroom/daily-arts-crafts.html` · `showroom/archive-arts-crafts.html` · `showroom/system-arts-crafts.html` (all twelve component categories on one page) · `showroom/component-arts-crafts.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.arts-crafts`; canonical composition profile `writing` (`assets/study-profiles.js`).

## Overview

Handcrafted ornament, decorative borders and print-inspired typography.

A contemporary software interpretation. The page carries a crafted border. Leaf-like original rules and warm ink frame a measured book column.

A crafted border can frame reading without determining every element inside it. Original leaf-like rules and warm ink establish a book-like setting here. Ornament remains a margin condition while the task stays legible.

## Design tokens

Single source of truth: the custom-property block `.arts-crafts` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#71402d` | Accent: selection, primary actions, emphasis |
| `--bg` | `#eee3c5` | Page background |
| `--edge` | `#7c845f` | Borders, rules, separators |
| `--fg` | `#34432b` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Alegreya Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Alegreya', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f6eed5` | Panel / raised surface |

**Palette:** `#eee3c5`, `#34432b`, `#71402d`, `#f6eed5`

## Typography

- **Body:** `--font` = `'Alegreya Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Alegreya', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** original botanical rulework and a readable book surface. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `writing` (entry `arts-crafts` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.arts-crafts .wrap{border:6px double #7c845f;max-width:calc(100% - 24px);margin:12px auto}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.arts-crafts` scope.
- Verify any component visually on the Design System page: `showroom/system-arts-crafts.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-book` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

The page carries a crafted border. Keep ornament in the margins rather than weaving it through body text.

## Visual grammar

Leaf-like original rules and warm ink frame a measured book column.

## Interaction

Keep ornament in the margins rather than weaving it through body text. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Put ornament around the reading measure rather than through it. | Treat floral decoration as a replacement for task structure. |
| Keep ornament in the margins rather than weaving it through body text. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a sequence of chapter-like sections. Archive becomes a linked reference page. The Daily uses a book-like reading measure without simulated pagination.

The Design System page (`showroom/system-arts-crafts.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Detailed borders become visual noise if they compete with small labels.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-arts-crafts.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 70 |
| Information density | 50 |
| Physical materiality | 75 |
| Visual expressiveness | 60 |
| Geometric abstraction | 45 |
| Chromatic richness | 40 |

## Sources

- [Victoria and Albert Museum — Introducing William Morris](https://www.vam.ac.uk/articles/introducing-william-morris)
- [Metropolitan Museum of Art — William Morris, The Well at the World’s End](https://www.metmuseum.org/art/collection/search/354288)
- [Wikipedia — Arts and Crafts movement (reference context)](https://en.wikipedia.org/wiki/Arts_and_Crafts_movement)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
