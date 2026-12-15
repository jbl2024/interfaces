# Unix Workstation Aesthetic

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-unix-workstation.html` · `showroom/daily-unix-workstation.html` · `showroom/archive-unix-workstation.html` · `showroom/system-unix-workstation.html` (all twelve component categories on one page) · `showroom/component-unix-workstation.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/unix-workstation.css`, scoped to `body.unix-workstation`; canonical composition profile `workstation` (`assets/study-profiles.js`).

## Overview

Dense technical workspaces inspired by historical Unix graphical environments.

This interpretation of HP-UX and the Common Desktop Environment puts specialised tools in separate windows. The Front Panel keeps them within reach.

A workstation organises several specialised tools in a shared environment. This interpretation uses a status strip and two technical panes, with teal title bars separating them from the desktop. It is not a reproduction of one particular IRIX, Motif or CDE release.

## Design tokens

The supplied HP-UX / CDE study sets the desktop, sand, rose and teal tokens in `src/styles/unix-workstation/style.css`. The dedicated sheet loads after the shared styles.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#345e6b` | Accent: selection, primary actions, emphasis |
| `--bg` | `#899ca9` | Page background |
| `--edge` | `#514a44` | Borders, rules, separators |
| `--fg` | `#262522` | Primary text and foreground |
| `--focus` | `#253c55` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'Cousine', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#c3b4a8` | Panel / raised surface |

**Palette:** `#899ca9`, `#262522`, `#345e6b`, `#c3b4a8`

## Typography

Arimo sets 13px window titles and commands, 12px labels and 15px reading text. The Front Panel uses bold 11px labels, reduced to 10px on phones. Cousine sets technical fields, dates, chart scales and readings at regular and bold weights. Both are scalable substitutes for the proportions of the historic interface. The specimens do not ship HP or Adobe bitmap fonts.

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'Cousine', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: desktop `14px/1.35`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/unix-workstation.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

The dedicated renderer in `src/styles/unix-workstation/renderer.js` adapts the supplied Pulse windows and inline SVG artwork. The 1120px desktop places Systems above Weather and Energy. The two columns stack at 620px. The Design System groups twelve examples into three windows and stacks them at 940px.

The Front Panel uses One for the overview and Two through Four for individual windows. Window menus expose the same actions as the title bars. Escape dismisses menus and help. The view and minimised windows stay local to the specimen. Shared actions synchronise readings, searches and selections. Reset also restores the initial window arrangement.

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

- Per-component styling lives in `assets/specimen.css` / `assets/unix-workstation.css` under the `.unix-workstation` scope.
- Verify any component visually on the Design System page: `showroom/system-unix-workstation.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-workstation` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/unix-workstation.css`; application composition is in `assets/apps.js`.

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

Dense tools inhabit a workspace. Use the title bar to minimise or maximise a window. Its Front Panel tile restores it without changing the data.

## Visual grammar

Sand-coloured window frames stand out against a blue-grey desktop. Teal title bars and rose section labels separate the windows from the controls inside them.

## Interaction

Use the title bar to minimise or maximise a window. Its Front Panel tile restores it without changing the data. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
| --- | --- |
| Keep the query, results and inspector in separate windows. | Clear the search when the reader closes a record. |
| Use frame colour to distinguish the active window. | Rely on frame colour alone to show which control has keyboard focus. |
| Reverse the bevel on a pressed selector. | Make every label look like a button. |
| Keep the Front Panel available in every workspace. | Make users switch workspaces to restore a window. |
| Offer the same window operations in the menu and title bar. | Draw resize handles on a window with a fixed size. |
| Use compact type for commands and more leading for articles. | Set a full article at the size of a menu label. |
| Reserve a warning colour for the delayed service. | Turn off the warning lamp when someone hides the notice. |
| Keep a record’s neighbours visible while the inspector is open. | Replace the directory with the selected record. |
| Stack windows on narrow screens. | Shrink a full desktop until the labels are hard to read. |
| Distinguish CDE, Motif, HP VUE and the X Window System. | Attribute every Unix desktop convention to CDE. |

## Application translations

Pulse places a status strip above two technical panes. Archive separates query, results and inspection. The Daily keeps utility controls in a command window.

The Design System page (`showroom/system-unix-workstation.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Dense pane boundaries can become clutter unless their functional roles remain distinct.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-unix-workstation.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 35 |
| Information density | 75 |
| Physical materiality | 60 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 50 |

## Sources

- [*Designing a "Front Panel" for Unix: The Evolution of a Metaphor*, CHI 1995](https://www.chi1995.chistatic.hosting.acm.org/proceedings/dsgbrief/sra_bdy.htm) — the original designers' account of the development of the HP VUE and CDE Front Panel.
- [Hewlett-Packard Journal, April 1996 — Common Desktop Environment issue](https://vtda.org/pubs/HP_Journal/hpjindex.html) — contemporary engineering accounts of CDE's development and architecture.
- [Solaris documentation — What Is the Common Desktop Environment?](https://docs.oracle.com/cd/E19504-01/802-5758/6i9gbq8v6/index.html) — historical context, objectives and underlying technologies.
- [Aresluna — UI Style Guides, CDE section](https://aresluna.org/ui-style-guides/#cde) — OSF/Motif and CDE manuals.
- [Common Desktop Environment — Style Guide and Certification Checklist, 1996](https://archive.org/details/DigitalUNIX40CommonDesktopEnvironmentStyleGuideandCertificationChecklistCDECKLS) — Internet Archive reader.
- [CDE Style Guide and Certification Checklist, 1996 (PDF)](https://aresluna.org/ui-style-guides/OSF%20Motif%20and%20CDE/Common%20Desktop%20Environment%20Style%20Guide%20and%20Certification%20Checklist%20(1996).pdf) — primary window diagram (p. 71), keyboard accelerators (p. 92), keyboard focus (p. 155) and window decorations (p. 197).
- [Solaris Common Desktop Environment User's Guide — CDE Desktop](https://docs.oracle.com/cd/E19455-01/806-1360/basicskills-17/index.html) — Front Panel, workspace organisation and application windows.
- [Solaris Common Desktop Environment User's Guide — Customizing Screen Appearance](https://docs.oracle.com/cd/E19455-01/806-1360/6jalch32a/index.html) — colour palettes, fonts and desktop appearance.
- [GUIdebook — Common Desktop Environment](https://archive.hillow.org/websites/guidebookgallery.org/guis/cde.html) — archived screenshots of the historical computing environment.
