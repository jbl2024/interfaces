# Space Age Modernism

**Classification:** Speculative interpretation · 1960s · Space Age product design
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-space-age.html` · `showroom/daily-space-age.html` · `showroom/archive-space-age.html` · `showroom/system-space-age.html` (all twelve component categories on one page) · `showroom/component-space-age.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.space-age`; canonical composition profile `orbital` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py space-age`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Rounded geometric enclosures, light surfaces and space-age instrumentation.

The future once came in moulded plastic. Televisions resembled astronauts’ helmets, chairs became spherical rooms and Italian designers drew up plans for entire flats furnished with a handful of machines. What might a household computer have looked like in 1970? We imagined a manufacturer building one for the same living room as a Brionvega television.

## Design tokens

Resolved custom properties on `body.space-age`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `space-age.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e9e4d7` | Page background |
| `--fg` | `#243a35` | Primary text and foreground |
| `--surface` | `#f6f2e7` | Panel / raised surface |
| `--edge` | `#aaa798` | Borders, rules, separators |
| `--accent` | `#ac3713` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#963c19` | Keyboard focus ring colour |
| `--font` | `'Jost', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Michroma', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--amber` | `#ffb975` | Style-specific token |
| `--glass` | `#1f302c` | Style-specific token |
| `--green` | `#417a51` | Style-specific token |
| `--ink` | `#243a35` | Style-specific token |
| `--ivory` | `#f6f2e7` | Style-specific token |
| `--muted` | `#52635b` | Style-specific token |
| `--orange` | `#ec6025` | Style-specific token |
| `--paper` | `#e9e4d7` | Style-specific token |

**Palette:** `#f6f2e7`, `#243a35`, `#ec6025`, `#ffb975`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/22.4px` Century Gothic stack, text `#243a35` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 52px | 700 | 46.8px | -5.46px | #243a35 |
| `h2` | Arial | 11px | 700 | 15.4px | 1.65px | #41554d |
| `h3` | Arial | 10px | 700 | 14px | 1.1px | #243a35 |
| `p` | Michroma | 10px | 700 | 16px | 1.3px | #243a35 |
| `.brand` | Michroma | 23.25px | 700 | 32.55px | normal | #243a35 |
| `.index` | Arial | 11px | 400 | 15.4px | 0.88px | #66746b |
| `button` | Arial | 12px | 700 | 14.4px | 0.48px | #fffdf1 |
| `.peak` | Century Gothic | 16px | 400 | 22.4px | normal | #e3e7d4 |
| `.service h3` | Arial | 10px | 700 | 14px | 1.1px | #243a35 |
| `.service p` | Arial | 13px | 400 | 18.2px | normal | #3e5148 |
| `.reset` | Arial | 11px | 700 | 14.3px | 0.55px | #59675d |
| `.notice-toggle` | Arial | 11px | 700 | 14.85px | normal | #243a35 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 52px | 45px | 37px |
| `h3` | 10px | 10px | 9px |
| `p` | 10px | 9px | 9px |
| `.service h3` | 10px | 10px | 9px |
| `.service p` | 13px | 13px | 11px |
| `.notice-toggle` | 11px | 11px | 10px |

### The Daily

Body: `16px/22.4px` Century Gothic stack, text `#243a35` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 700 | 45px | -3.25px | #243a35 |
| `h2` | Jost | 56px | 700 | 63.28px | -1.4px | #ffb975 |
| `p` | Michroma | 10px | 700 | 16px | 1.3px | #243a35 |
| `.brand` | Michroma | 23.25px | 700 | 34.875px | normal | #243a35 |
| `.kicker` | Arial | 11px | 700 | 16.5px | 1.32px | #243a35 |
| `button` | Arial | 14px | 700 | normal | normal | #243a35 |
| `input` | Jost | 11.25px | 600 | 16.875px | normal | #243a35 |
| `select` | Jost | 11.25px | 600 | normal | normal | #243a35 |
| `label` | Jost | 11.25px | 600 | 16.875px | normal | #243a35 |
| `.reset` | Arial | 11px | 700 | 14.3px | 0.55px | #59675d |
| `.edition` | Jost | 17px | 400 | 25.5px | normal | #243a35 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 38.4px | 28px |
| `h2` | 56px | 32px | 32px |
| `p` | 10px | 9px | 9px |

### Archive

Body: `16px/22.4px` Century Gothic stack, text `#243a35` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 700 | 45px | -3.25px | #243a35 |
| `h2` | Jost | 25px | 700 | 28.25px | -0.625px | #243a35 |
| `p` | Michroma | 10px | 700 | 16px | 1.3px | #243a35 |
| `.brand` | Michroma | 23.25px | 700 | 34.875px | normal | #243a35 |
| `.kicker` | Arial | 11px | 700 | 16.5px | 1.32px | #243a35 |
| `button` | Arial | 14px | 700 | normal | normal | #243a35 |
| `input` | Jost | 11.25px | 600 | 16.875px | normal | #243a35 |
| `select` | Jost | 11.25px | 600 | normal | normal | #243a35 |
| `label` | Jost | 11.25px | 600 | 16.875px | normal | #243a35 |
| `.notice` | Jost | 12px | 400 | 18px | normal | #f6f2e7 |
| `.reset` | Arial | 11px | 700 | 14.3px | 0.55px | #59675d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 38.4px | 28px |
| `p` | 10px | 9px | 9px |

### Design System

Body: `16px/22.4px` Century Gothic stack, text `#243a35` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 700 | 45px | -3.25px | #243a35 |
| `h2` | Arial | 13px | 700 | normal | 1.3px | #41554d |
| `p` | Michroma | 10px | 700 | 16px | 1.3px | #243a35 |
| `.brand` | Michroma | 23.25px | 700 | 34.875px | normal | #243a35 |
| `button` | Arial | 14px | 700 | normal | normal | #243a35 |
| `input` | Jost | 17px | 600 | 25.5px | normal | #243a35 |
| `select` | Jost | 17px | 600 | normal | normal | #243a35 |
| `table` | Jost | 13.5px | 400 | 20.25px | normal | #243a35 |
| `th` | Jost | 13.5px | 700 | 20.25px | normal | #243a35 |
| `td` | Jost | 13.5px | 400 | 20.25px | normal | #243a35 |
| `.badge` | Jost | 17px | 400 | 25.5px | normal | #243a35 |
| `.state` | Jost | 11.7px | 400 | 17.55px | normal | #243a35 |
| `summary` | Jost | 17px | 400 | 25.5px | normal | #243a35 |
| `label` | Jost | 17px | 600 | 25.5px | normal | #243a35 |
| `.reset` | Arial | 11px | 700 | 14.3px | 0.55px | #59675d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 38.4px | 28px |
| `p` | 10px | 9px | 9px |

The supplied Pulse design uses Century Gothic, Trebuchet MS and Arial fallbacks. Companion apps use Jost for body text and Michroma for display details.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `orbital` (entry `space-age` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.weather` | grid · 1 × 448.5px | grid · 1 × 297.156px | grid · 1 × 338px |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.data-row` | flex · padding 19px 0px · top 1px solid #bcb7aa | flex · padding 19px 0px · top 1px solid #bcb7aa | flex · padding 19px 0px · top 1px solid #bcb7aa |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #aaa798 · bottom 1px solid #aaa798 | padding 15px · top 1px solid #aaa798 · bottom 1px solid #aaa798 | padding 15px · top 1px solid #aaa798 · bottom 1px solid #aaa798 |
| `.component-demo` | padding 19px 0px · top 1px solid #bcb7aa | padding 19px 0px · top 1px solid #bcb7aa | padding 19px 0px · top 1px solid #bcb7aa |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-space-age.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arial 14px/700 · #243a35 · image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)) · border 1px solid #aba798 · radius 50px · padding 10px 18px · shadow #918d7e 0px 2px 1px 0px |
| Actions | `Disabled button` | Arial 14px/700 · #243a35 · image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)) · border 1px solid #aba798 · radius 50px · padding 10px 18px · shadow #918d7e 0px 2px 1px 0px · opacity 0.55 |
| Form validation | `Text input` | Jost 17px/600 · #243a35 on #fffdf6 · border 1px solid #aaa798 · radius 12px · padding 7.5px 10.5px · shadow rgba(70, 63, 48, 0.2) 0px 2px 4px 0px inset |
| Selection | `Select` | Jost 17px/600 · #243a35 on #fffdf6 · border 1px solid #aaa798 · radius 12px · padding 7.5px 10.5px · shadow rgba(70, 63, 48, 0.2) 0px 2px 4px 0px inset |
| Binary state | `Checkbox` | Jost 17px/600 · #243a35 on #f6f2e7 · accent-color #ac3713 |
| Navigation | `Nav button` | Arial 14px/700 · #ffffff · image linear-gradient(rgb(197, 74, 24), rgb(172, 55, 19)) · border 1px solid #aba798 · radius 50px · padding 10px 18px · shadow #702806 0px 2px 3px 0px inset |
| Navigation | `Pressed nav button` | Arial 14px/700 · #ffffff · image linear-gradient(rgb(197, 74, 24), rgb(172, 55, 19)) · border 1px solid #aba798 · radius 50px · padding 10px 18px · shadow #702806 0px 2px 3px 0px inset |
| Data table | `Table` | Jost 13.5px · #243a35 |
| Data table | `Header cell` | Jost 13.5px/700 · #243a35 · border bottom 1px solid #aaa798 · padding 10px 6px |
| Data table | `Body cell` | Jost 13.5px · #243a35 · border bottom 1px solid #aaa798 · padding 10px 6px |
| Notification | `Alert panel` | Jost 17px · #243a35 on #f6f2e7 · border 1px solid #aaa798 · padding 15px |
| Modal dialog | `Dialog (opened)` | Jost 17px · #243a35 on #f6f2e7 · border 2px solid #aaa798 · padding 28px |
| Progress | `Progress bar` | Jost 17px/600 · #243a35 · accent-color #ac3713 |
| Progress | `Range input` | Jost 17px/600 · #243a35 on #fffdf6 · border 1px solid #aaa798 · radius 12px · shadow rgba(70, 63, 48, 0.2) 0px 2px 4px 0px inset · accent-color #ac3713 |
| Status indicators | `Badge` | Jost 17px · #243a35 |
| Status indicators | `Status indicator` | Jost 11.7px · #243a35 |
| Disclosure | `Disclosure` | Jost 17px · #243a35 |
| Disclosure | `Summary` | Jost 17px · #243a35 |
| Search | `Search input` | Jost 17px/600 · #243a35 on #fffdf6 · border 1px solid #aaa798 · radius 12px · padding 7.5px 10.5px · shadow rgba(70, 63, 48, 0.2) 0px 2px 4px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#1a514b` solid 2px, offset 5px |
| Pulse | `button` “°F” | `#1a514b` solid 2px, offset 5px |
| The Daily | `input` “” | `#963c19` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#963c19` solid 3px, offset 4px |
| Archive | `input` “” | `#963c19` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#963c19` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#ffb975` solid 2px, offset 5px |
| Design System | `a` “02 Form validation” | `#ffb975` solid 2px, offset 5px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#fffdf1`, shadow rgba(20, 40, 30, 0.44) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0…, image linear-gradient(rgb(40, 63, 54), rgb(67, 89, 77)) | bg `transparent`, text `#fffdf1`, shadow rgba(20, 40, 30, 0.44) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0…, image linear-gradient(rgb(40, 63, 54), rgb(67, 89, 77)), filter brightness(0.97) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)) | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)), filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)) | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)), filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)) | bg `transparent`, text `#243a35`, shadow #918d7e 0px 2px 1px 0px, image linear-gradient(rgb(255, 253, 243), rgb(231, 225, 211)), filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#fffdf1`, shadow rgba(20, 40, 30, 0.44) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0…, image linear-gradient(rgb(40, 63, 54), rgb(67, 89, 77)), marker none |
| Pulse | `button` “Today” | bg `transparent`, text `#fffdf1`, shadow rgba(20, 40, 30, 0.44) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0…, image linear-gradient(rgb(211, 82, 32), rgb(169, 55, 22)), marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#ffffff`, shadow #702806 0px 2px 3px 0px inset, image linear-gradient(rgb(197, 74, 24), rgb(172, 55, 19)), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#243a35` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 4 of 131 elements transition, 0 animate.
- **The Daily:** 0 of 73 elements transition, 0 animate.
- **Archive:** 0 of 100 elements transition, 0 animate.
- **Design System:** 0 of 178 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The housing gives each instrument a shape that fits its task. A temperature fits inside a circle. Twelve consecutive readings need a horizontal scale.

## Visual grammar

An orange rim draws the eye to the temperature. A chrome bezel frames the amber electricity display. Below both instruments, three lamps pair each service with a written status.

## Interaction

Circular framing cannot crop essential text at narrow widths. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
| --- | --- |
| Carry the outer seam around the whole console. | Put a separate housing around every reading. |
| Give a single figure the centre of a dial. | Fit the bars of a chart against a curved edge. |
| Put the unit selector directly below the temperature. | Group unrelated switches together to fill a gap. |
| Give polished metal a sharper highlight than plastic. | Let a reflection obscure a reading. |
| Use the orange rim to draw attention to the thermometer. | Give every instrument the same bright surround. |
| Keep the delay visible when the notice is hidden. | Use colour alone to distinguish a delay from normal service. |
| Stack the instruments on small screens. | Shrink the type to keep the instruments side by side. |
| Identify the historical objects that informed the design. | Describe Model 70 as a product sold in 1970. |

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
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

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
