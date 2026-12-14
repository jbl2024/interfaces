# Windows 3.1

**Classification:** Interface paradigm · 1992 · Windows 3.1
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-windows31.html` · `showroom/daily-windows31.html` · `showroom/archive-windows31.html` · `showroom/system-windows31.html` (all twelve component categories on one page) · `showroom/component-windows31.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.windows31`; canonical composition profile `program-manager` (`assets/study-profiles.js`).

## Overview

Program groups, framed windows, menu bars and early graphical desktop controls.

A Windows 3.1 interpretation centred on Program Manager-like groups: grey outer framing, white work areas, blue title bands and collections of labelled document objects.

Windows 3.1 provides a reference for Program Manager groups and application windows, distinct from the later Windows 95 desktop. Here nested groups organise the shared tasks and records. There is no Start menu, taskbar or emulated operating system.

## Design tokens

Single source of truth: the custom-property block `.windows31` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#000080` | Accent: selection, primary actions, emphasis |
| `--bg` | `#828282` | Page background |
| `--edge` | `#444` | Borders, rules, separators |
| `--fg` | `#111` | Primary text and foreground |
| `--focus` | `#000080` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--surface` | `#fff` | Panel / raised surface |

**Palette:** `#828282`, `#111111`, `#000080`, `#ffffff`

## Typography

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** nested groups inside the Program Manager, blue active titles. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `program-manager` (entry `windows31` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.windows31 .study-heading{background:#c0c0c0;border:1px solid #333;max-width:none;padding:18px 22px}`
- Style-specific grids: `.windows31 .program-group-layout{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr);gap:22px;align-items:start}`; `.windows31 .record-group .collection-section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}`; `.windows31 .program-reading .article-list{display:grid;grid-template-columns:1fr 1fr;gap:24px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.windows31` scope.
- Verify any component visually on the Design System page: `showroom/system-windows31.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-program-manager` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Groups organise the workspace before documents open. Group labels are headings and section links lead to real tasks. Record objects open with a single button activation. Native controls support keyboard focus; decorative system-menu and minimise/maximise controls are omitted.

## Visual grammar

Use a grey desktop, restrained raised borders and white group interiors. A blue title strip names the active work area. Group related record objects spatially, with their full titles visible beneath original document marks.

## Interaction

Group labels are headings and section links lead to real tasks. Record objects open with a single button activation. Native controls support keyboard focus; decorative system-menu and minimise/maximise controls are omitted.

## Do and do not

| Do | Do not |
|---|---|
| Use nested groups to distinguish collections from individual work areas. | Add a Windows 95 Start bar to the earlier interface reference. |
| Keep document objects labelled with their full titles. | Draw inactive system-menu, minimise or maximise controls. |
| Retain white reading areas within grey outer framing. | Hide titles beneath tiny icons or demand double-click navigation. |

## Application translations

Pulse nests its weather group beside an energy-and-system group within a named manager frame. Archive organises record objects beside a separate inspection group. The Daily collects its edition in a broad reading group beneath query controls.

The Design System page (`showroom/system-windows31.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Groups are responsive regions rather than movable child windows. The design uses system fonts and contemporary target sizes instead of reproducing historical pixels.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-windows31.html`) render and reset without errors.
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
| Information density | 85 |
| Physical materiality | 40 |
| Visual expressiveness | 45 |
| Geometric abstraction | 85 |
| Chromatic richness | 15 |

## Sources

- [Computer History Museum — Windows 3.1 release](https://www.computerhistory.org/tdih/April/6/)
- [GUIdebook — Windows for Workgroups 3.11 tutorial](https://guidebookgallery.org/tutorials/windows311forworkgroups/windowsbasicslessons/)
- [Wikipedia — Windows 3.1](https://en.wikipedia.org/wiki/Windows_3.1)
- [GUIdebook — Windows 3.1 screenshots (reference only)](https://guidebookgallery.org/screenshots/win31/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
