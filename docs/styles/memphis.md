# Memphis Design

**Classification:** Historical movement · 1980–1981 · formation and first Milan exhibition
**Family:** Physical & industrial · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-memphis.html` · `showroom/daily-memphis.html` · `showroom/archive-memphis.html` · `showroom/system-memphis.html` (all twelve component categories on one page) · `showroom/component-memphis.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/memphis.css`, scoped to `body.memphis`; canonical composition profile `objects` (`assets/study-profiles.js`).

## Overview

Asymmetric geometry, saturated colours and contrasting patterns.

A shelf can hold books at an angle. It can also look like an arm raised in greeting. The pleasure of Ettore Sottsass’s *Carlton* lies in how easily the eye moves between those two readings.

## Design tokens

Single source of truth: the custom-property block `body.memphis` in `src/styles/memphis/style.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#284c9c` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f0e9dc` | Page background |
| `--edge` | `#80776b` | Borders, rules, separators |
| `--fg` | `#222526` | Primary text and foreground |
| `--focus` | `#222526` | Keyboard focus ring colour |
| `--font` | `'Century Gothic',Futura,'Avenir Next',Arial,sans-serif` | Body font stack |
| `--font-display` | `var(--font)` | Display / heading font stack |
| `--on-accent` | `#fff8e6` | Text/icon colour on accent fills |
| `--surface` | `#fff2d6` | Panel / raised surface |

**Palette:** `#f0e9dc`, `#222526`, `#e6a3b6`, `#284c9c`, `#f3c64f`, `#367d6b`, `#c84239`

## Typography

Use the local geometric sans stack for headings, controls and readings. Tray tabs use Courier New with a monospace fallback.

## Layout and composition

Edit `src/styles/memphis/renderer.js` and `src/styles/memphis/style.css` for the Pulse assembly, Archive cabinet and component workshop. The Daily uses the shared illustrated story list. Keep the document trays in reading order when the inspector moves below them.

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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.memphis` scope.
- Verify any component visually on the Design System page: `showroom/system-memphis.html`.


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

A description of *Carlton* as a bookcase misses the drawers. Calling it a partition leaves out the way it holds books. Even its materials send mixed signals. In the Met’s account, inexpensive laminate covers an object made with considerable craft for an expensive market. This willingness to leave several readings open makes Memphis an instructive case of postmodern design.

Our translation starts with the idea that a room can hold several unmistakably different objects. Software imposes a limit on that freedom. A visitor can enjoy guessing what a piece of furniture resembles. Guessing which shape changes a setting quickly becomes tiresome.

## Visual grammar

A pink surround frames a sheet of black squiggles behind the yellow disc. Dark outlines separate the pieces where their edges meet. The broad circular weather display and the rectangular chart occupy unequal volumes. A geometric sans serif runs through both, with small monospaced labels on the Archive trays. The pattern sits on the surround, leaving a quiet surface under each reading.

## Interaction

The weather disc is the largest circle in Pulse, yet the two much smaller unit buttons beneath it do the work. Press one and the number changes in place. A similar division applies to the red notice. Its colour helps you find the delay, while a labelled button lets you hide the message. The transit line still reports the delay.

## Do and do not

| Do | Do not |
|---|---|
| Give each task a recognisable silhouette. | Place a busy pattern beneath a field label or paragraph. |
| Keep the unit buttons close to the weather disc. | Style the reading itself as a button. |
| Use a consistent tab for each document identifier. | Stagger the lines within a document to match its tray. |

## Application translations

Pulse places the weather disc and blue electricity panel above a green support. Archive uses a different piece of furniture. A search panel stands at one end of a set of staggered document trays. Choose a title and its details appear on a blue reading stand. Saving the item is a separate action on the tray.

The Daily gives each story an illustration and a number. Opening the story clears the neighbouring objects to make room for reading. The Design System brings the objects back together. Look for the graduated scale above the progress indicator, where a repeated graphic mark helps estimate a value.

## Limitations

The weather and electricity readings are hard to confuse, even at a glance. In Archive the reverse problem appears. Offset trays make it harder to run the eye down a column of dates. The cost of giving each record a silhouette becomes clearer as the list grows.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-memphis.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 80 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 90 |
| Geometric abstraction | 90 |
| Chromatic richness | 75 |

## Sources

- [Vitra Design Museum — Memphis, 40 Years of Kitsch and Elegance (PDF)](https://www.design-museum.de/fileadmin/user_upload/Downloads/Presseseite/Pressetexte/VDM-Memphis-Press-release-EN.pdf)
- [The Metropolitan Museum of Art — Ettore Sottsass, Carlton Room Divider, 1981](https://www.metmuseum.org/art/collection/search/486989)
- [Design Museum, London — Memphis, including Bedin’s Superlamp and Sowden’s Oberoi, 1981](https://designmuseum.org/memphis)
