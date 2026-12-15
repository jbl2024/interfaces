# Space Age Modernism

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-space-age.html` · `showroom/daily-space-age.html` · `showroom/archive-space-age.html` · `showroom/system-space-age.html` (all twelve component categories on one page) · `showroom/component-space-age.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.space-age`; canonical composition profile `orbital` (`assets/study-profiles.js`).

## Overview

Rounded geometric enclosures, light surfaces and space-age instrumentation.

Model 70 imagines a domestic console with a dial for a single reading and a dark screen for information that needs more room.

Smooth instrument pods and axial composition can suggest a carefully controlled domestic future. Weather occupies the primary pod, with supporting observations beside it. The geometry belongs to the housing, not to the text's reading direction.

## Design tokens

The dedicated stylesheet in `src/styles/space-age/style.css` loads after the shared study rules.

## Typography

The supplied Pulse design uses Century Gothic, Trebuchet MS and Arial fallbacks. Companion apps use Jost for body text and Michroma for display details.

| Token | Value | Role |
|---|---|---|
| `--ivory` | `#f6f2e7` | Instrument housing |
| `--ink` | `#243a35` | Text |
| `--orange` | `#ec6025` | Dial reference |
| `--amber` | `#ffb975` | Readings on glass |
| `--focus` | `#963c19` | Focus on ivory |

## Layout and composition

The supplied Pulse HTML is adapted in `src/styles/space-age/renderer.js`. The 1080px housing pairs a circular weather instrument with an SVG plot generated from shared energy samples. Pressed buttons select units and period. The instrument pair stacks at 760px.

The Daily puts the lead story on glass beside the other stories. Archive pairs a register with a record viewer. The component index sits beside twelve numbered control trays. Companion columns stack at 850px.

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

- Per-component styling lives in `assets/specimen.css` / `assets/space-age.css` under the `.space-age` scope.
- Verify any component visually on the Design System page: `showroom/system-space-age.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-orbital` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/space-age.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- Switches have a short shadow transition. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

The housing gives each instrument a shape that fits its task. A temperature fits inside a circle. Twelve consecutive readings need a horizontal scale.

## Visual grammar

An orange rim draws the eye to the temperature. A chrome bezel frames the amber electricity display. Below both instruments, three lamps pair each service with a written status.

## Interaction

Circular framing cannot crop essential text at narrow widths. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
| --- | --- |
| Treat the application as a coherent manufactured object. | Apply large border radii to an otherwise conventional dashboard. |
| Use circular enclosures for individual readings. | Force paragraphs or structured data into circular shapes. |
| Integrate controls beside their corresponding instruments. | Scatter unrelated controls across the enclosure. |
| Use material changes to distinguish displays, controls and structural surfaces. | Add reflections and gradients without a consistent material logic. |
| Preserve the expressive qualities of coloured plastic. | Reduce the entire aesthetic to white surfaces and orange accents. |
| Keep status indicators functionally meaningful. | Use the same warning colour for normal and abnormal conditions. |
| Adapt the enclosure to smaller screens. | Sacrifice readability to preserve a decorative silhouette. |
| Draw from documented historical objects. | Present a contemporary software interpretation as an original historical interface. |

## Application translations

Pulse centres the weather reading and places secondary readings beside it. Archive gives the record a distinct work area. The Daily uses geometric framing without circular text or clipped content.

The Design System page (`showroom/system-space-age.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On a phone the instruments stack. The labels stay beside their controls, but comparing the two readings can require scrolling.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-space-age.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 75 |
| Ornamentation | 40 |
| Information density | 40 |
| Physical materiality | 85 |
| Visual expressiveness | 85 |
| Geometric abstraction | 90 |
| Chromatic richness | 55 |

## Sources

- [Victoria and Albert Museum — Space-Age Chairs](https://www.vam.ac.uk/articles/space-age-chairs)
- [Eero Aarnio Originals — The Ball Chair](https://www.aarniooriginals.com/products/ball-chair)
- [Cooper Hewitt, Smithsonian Design Museum — Algol 11 before Apollo 11: Sapper and Zanuso's TV Set for Brionvega](https://www.cooperhewitt.org/2017/03/06/algol-11-before-apollo-11-sapper-and-zanusos-tv-set-for-brionvega/)
- [Powerhouse Museum — JVC Videosphere Television, c. 1970](https://collection.powerhouse.com.au/object/11192)
- [Vitra Design Museum — Joe Colombo: Inventing the Future](https://www.design-museum.de/en/exhibitions/detailpages/joe-colombo.html)
- [Vitra Design Museum — Visiona](https://www.design-museum.de/en/exhibitions/detailpages/visiona.html)
- [Vitra Design Museum — Verner Panton: Form, Colour, Space](https://www.design-museum.de/en/exhibitions/detailpages/verner-panton-form-colour-space.html)
- [Vitra Design Museum — Science Fiction Design: From Space Age to Metaverse](https://www.design-museum.de/en/exhibitions/detailpages/science-fiction-design.html)

The historical references document the objects and design traditions discussed here. The software specimens are contemporary interpretations created for Interfaces; they do not reproduce an original Space Age computer interface.
