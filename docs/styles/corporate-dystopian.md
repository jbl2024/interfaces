# Corporate Dystopian

**Classification:** Speculative interpretation · Contemporary fictional office reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-corporate-dystopian.html` · `showroom/daily-corporate-dystopian.html` · `showroom/archive-corporate-dystopian.html` · `showroom/system-corporate-dystopian.html` (all twelve component categories on one page) · `showroom/component-corporate-dystopian.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/corporate-dystopian.css`, scoped to `body.corporate-dystopian`; canonical composition profile `bureau` (`assets/study-profiles.js`).

## Overview

Institutional signage, rigid layouts, sparse controls and restrained colour.

A contemporary fictional workstation interpretation. An ivory institutional housing encloses a recessed navy display with cyan records and a separate operator deck.

The supplied study combines an original fictional department and seal with physical terminal materials. These are contemporary browser graphics, not production artwork or a historical reconstruction.

## Design tokens

Single source of truth: the final `body.corporate-dystopian` and `.screen` blocks in `assets/corporate-dystopian.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#e5e5ad` | Accent: selection, primary actions, emphasis |
| `--bg` | `#193b35` | Page background |
| `--edge` | `#497f8e` | Borders, rules, separators |
| `--fg` | `#193f46` | Primary text and foreground |
| `--focus` | `#fff3a7` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue', Arial, sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue', Arial, sans-serif` | Display / heading font stack |
| `--on-accent` | `#092638` | Text/icon colour on accent fills |
| `--surface` | `#f0f1e9` | Panel / raised surface |

**Palette:** `#193b35`, `#193f46`, `#e5e5ad`, `#f0f1e9`

## Typography

- **Body:** `--font` = `'Helvetica Neue', Arial, sans-serif`
- **Display/headings:** `--font-display` = `'Helvetica Neue', Arial, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Housing labels use the supplied Helvetica Neue/Arial system stack. Display content uses Courier New/monospace. Font preloads are removed; no font download is required.

## Layout and composition

**Supplied-workstation revision (8 December 2026):** `assets/corporate-dystopian.css` loads last and replaces the former administrative sheet. `corporateFrame()` supplies the housing, bezel, screen and physical control deck. Dedicated app renderers supply its contents. All labels, charts, forms and state changes remain real HTML/SVG; the publication shell is unaffected.

- Composition profile: `bureau` (entry `corporate-dystopian` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- The final `.wrap` has no border, padding or minimum height; it contains the specimen navigation and 1180px workstation. Body padding is 26px, then 18px at 850px and 10px at 620px. The bezel and housing shrink independently; the screen reflows.
- Pulse uses two readout columns, a twelve-cell interval matrix and service register. Archive uses query above index/inspection; Daily uses an edition query and asymmetric bulletin columns; the manual uses an index beside twelve ruled control sections.
- At 850px the archive inspector moves below its index. At 620px readouts, bulletins and the operator manual become single columns, the interval matrix has three columns and the index retains two columns. Controls remain labelled and keyboard-operable.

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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.corporate-dystopian` scope.
- Verify any component visually on the Design System page: `showroom/system-corporate-dystopian.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The legacy `composition-bureau` class does not prescribe the final DOM. Dedicated Corporate Dystopian renderers in `assets/apps.js` preserve shared domain actions; the isolated stylesheet owns the final presentation.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single fixed scheme: light housing and dark cyan display** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Institutional order becomes atmosphere. Preserve user agency; no fake approvals, surveillance or deliberately blocked actions.

## Visual grammar

An ivory housing, deep blue bezel, cyan monospaced records, exact interval matrix and tactile operator keys establish the hierarchy.

## Interaction

Preserve user agency; no fake approvals, surveillance or deliberately blocked actions. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use blank space and order to establish atmosphere. | Create fake approvals, surveillance or deliberately blocked tasks. |
| Preserve user agency; no fake approvals, surveillance or deliberately blocked actions. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse displays environmental and electrical records with an exact interval matrix. Archive separates record query, index and inspection. The Daily uses an internal bulletin reader. The Design System is a numbered operator manual inside the same workstation.

The Design System page (`showroom/system-corporate-dystopian.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

An oppressive visual setting must never become an oppressive interaction contract.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-corporate-dystopian.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 98 |
| Ornamentation | 5 |
| Information density | 45 |
| Physical materiality | 20 |
| Visual expressiveness | 20 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [The Credits — Severance production design](https://www.motionpictures.org/2022/06/severance-production-designer-jeremy-hindle/)
- [Wikipedia — Retrofuturism (broader context)](https://en.wikipedia.org/wiki/Retrofuturism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.

### Supplied implementation revision — 8 December 2026

Original housing, seal, weather drawing and grain derive from the user-supplied `corporate-dystopian-pulse.html`. The navy bezel, cyan text, exact ruled record matrix and tactile deck are intentional physical materials, not generic interface decoration. The screen locally overrides `--fg`, `--surface` and `--edge` for readable native controls; the physical deck uses the housing ink.

The supplied seven-day series is not imported. Pulse keeps the canonical twelve illustrative readings in both modes, calculated in integer thousandths of kWh. Raw interval values and peak labels agree with the chart; the weekly display explicitly says “Week sample”. Reset restores all shared preferences and state. No fabricated session, authentication, surveillance or transmission is added. “Sample loaded” and “Display ready” describe the local demonstration.

Deck buttons perform notice/reset actions; Archive keys link to real query and inspection sections, Daily to its bulletin reader, and the control manual to its index. Standalone components reuse the same control renderers, including a labelled native dialog and progress control. Reduced motion suppresses transitions and animation; scanlines are static, with no flicker.

Nearest contrast: Terminal UI. Compare weekly energy, a hidden notice and an inspected archive record: Corporate Dystopian uses an ivory physical workstation and separate operator deck, while Terminal UI presents a bare textual command environment. The relationship is an editorial comparison. Existing Visual DNA values remain provisional and have not been re-scored for this revision. New historical claims and reference links from the supplied file were not imported.
