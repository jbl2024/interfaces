# Punk Zine

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-punk-zine.html` · `showroom/daily-punk-zine.html` · `showroom/archive-punk-zine.html` · `showroom/system-punk-zine.html` (all twelve component categories on one page) · `showroom/component-punk-zine.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.punk-zine`; canonical composition profile `typewall` (`assets/study-profiles.js`).

## Overview

Photocopy-inspired textures, collage and deliberately irregular typography.

A contemporary software interpretation. The page is an assembly of voices. Rough-edged headline strips, photocopy-like rules and type contrasts interrupt the page.

An assembled page can make the presence of different voices visible. Headline strips and sharply contrasting type treatments create that assembly here. Paragraphs and controls remain clean enough to read, rather than inheriting the damage of a photocopy.

## Design tokens

Single source of truth: the custom-property block `.punk-zine` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#a11b31` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e7e5d7` | Page background |
| `--edge` | `#161716` | Borders, rules, separators |
| `--fg` | `#161716` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Special Elite', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo Black', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f8f6eb` | Panel / raised surface |

**Palette:** `#e7e5d7`, `#161716`, `#a11b31`, `#f8f6eb`

## Typography

- **Body:** `--font` = `'Special Elite', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Archivo Black', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** pasted headings, photocopied figures and an operable document. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `typewall` (entry `punk-zine` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.punk-zine .study-heading h1{font-family:var(--font-display,var(--font));font-weight:900;max-width:9ch;border-bottom:16px solid #a11b31}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.punk-zine` scope.
- Verify any component visually on the Design System page: `showroom/system-punk-zine.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-montage` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

The page is an assembly of voices. Keep the reading surface clean and the tab order predictable.

## Visual grammar

Rough-edged headline strips, photocopy-like rules and type contrasts interrupt the page.

## Interaction

Keep the reading surface clean and the tab order predictable. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use contrasting headline materials to distinguish voices. | Distress letterforms until the text becomes difficult to read. |
| Keep the reading surface clean and the tab order predictable. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse sets energy against a separate weather-and-status column. Archive gives the selected record an offset position. The Daily uses varied headline placement while retaining a normal reading order.

The Design System page (`showroom/system-punk-zine.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Collage can interrupt scanning unless one readable order survives underneath it.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-punk-zine.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 35 |
| Ornamentation | 70 |
| Information density | 75 |
| Physical materiality | 35 |
| Visual expressiveness | 90 |
| Geometric abstraction | 70 |
| Chromatic richness | 60 |

## Sources

- [Wikipedia — Zine (reference context)](https://en.wikipedia.org/wiki/Zine)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
