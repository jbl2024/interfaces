# Giscardpunk

**Classification:** Speculative interpretation · 1980s · French Minitel services
**Family:** Speculative futurism · **Collections:** Futures That Never Happened, Foundations
**Specimens:** `showroom/pulse-retro.html` · `showroom/daily-retro.html` · `showroom/archive-retro.html` · `showroom/system-retro.html` (all twelve component categories on one page) · `showroom/component-retro.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/retro.css`, scoped to `body.retro`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py retro`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A domestic terminal for the France imagined by Florent Deloison.

On the cover of the 1983 brochure for L’annuaire électronique, a Minitel shares a wooden counter with the telephone. Upturned cups with red stripes fill the shelf above. There’s barely room for the keyboard, which sticks out over the edge.

## Design tokens

Resolved custom properties on `body.retro`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `retro.css` → `refinements.css` → `giscardpunk.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#a6a18a` | Page background |
| `--fg` | `#302d24` | Primary text and foreground |
| `--surface` | `#e9dfc8` | Panel / raised surface |
| `--edge` | `#a7987c` | Borders, rules, separators |
| `--accent` | `#b6532d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff3dc` | Text/icon colour on accent fills |
| `--focus` | `#833a1d` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue',Arial,sans-serif` | Display / heading font stack |
| `--terminal-font` | `'Interfaces Videotex','Courier New',monospace` | Terminal / character-display font stack |
| `--amber` | `#f7c779` | Style-specific token |
| `--brown` | `#302c25` | Style-specific token |
| `--cream` | `#e9dfc8` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='170' height='170'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23888' filter='url(%23n)' d='M0 0h170v170H0z' opacity='.18'/%3E%3C/svg%3E")` | Style-specific token |
| `--ink` | `#302d24` | Style-specific token |
| `--ivory` | `#d8cbb1` | Style-specific token |
| `--olive` | `#64634a` | Style-specific token |
| `--orange` | `#e29a50` | Style-specific token |

**Palette:** `#d4c6a9`, `#303229`, `#f4c078`, `#1b251e`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Helvetica Neue stack, text `#302d24` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 43px | 800 | 40.85px | -3px | #302d24 |
| `h2` | Courier New | 13px | 400 | 18.2px | 0.91px | #f7c779 |
| `.brand` | Helvetica Neue | 15px | 700 | 18px | normal | #302d24 |
| `button` | Helvetica Neue | 15px | 400 | 21.75px | 0.15px | #302d24 |
| `table` | Courier New | 12px | 400 | 17.4px | normal | #f7c779 |
| `th` | Courier New | 12px | 700 | 17.4px | normal | #f7c779 |
| `td` | Courier New | 12px | 400 | 17.4px | normal | #f7c779 |
| `summary` | Courier New | 12px | 400 | 17.4px | normal | #f7c779 |
| `.notice` | Helvetica Neue | 12px | 400 | 16.8px | normal | #f7d8aa |
| `.period-label` | Courier New | 11px | 400 | 15.95px | normal | #e9be78 |
| `.reset` | Helvetica Neue | 11px | 700 | 13.2px | 0.22px | #fff3dc |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 43px | 37px | 30px |
| `.period-label` | 11px | 11px | 9px |
| `.reset` | 11px | 11px | 10px |

### The Daily

Body: `15px/21.75px` Helvetica Neue stack, text `#302d24` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 43px | 800 | 40.85px | -2.58px | #302d24 |
| `h2` | Courier New | 27px | 700 | 33.75px | -0.675px | #f7c779 |
| `p` | Courier New | 11px | 400 | 16.5px | 0.33px | #e9be78 |
| `.brand` | Helvetica Neue | 15px | 700 | 18px | normal | #302d24 |
| `button` | Courier New | 27px | 700 | 33.75px | -0.675px | #f7c779 |
| `input` | Helvetica Neue | 13px | 400 | normal | normal | #302d24 |
| `select` | Helvetica Neue | 13px | 400 | normal | 0.13px | #302d24 |
| `label` | Helvetica Neue | 12px | 400 | normal | normal | #e5d7bc |
| `.reset` | Helvetica Neue | 12px | 600 | 15.6px | normal | #fff3dc |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 43px | 34px | 26px |
| `h2` | 27px | 27px | 23px |
| `button` | 27px | 27px | 23px |

### Archive

Body: `15px/21.75px` Helvetica Neue stack, text `#302d24` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 43px | 800 | 40.85px | -2.58px | #302d24 |
| `h2` | Courier New | 21px | 700 | 26.25px | -0.525px | #f7c779 |
| `p` | Courier New | 11px | 400 | 16.5px | 0.33px | #e9be78 |
| `.brand` | Helvetica Neue | 15px | 700 | 18px | normal | #302d24 |
| `.kicker` | Courier New | 11px | 400 | 16.5px | 0.33px | #e9be78 |
| `button` | Courier New | 21px | 700 | 26.25px | -0.525px | #f7c779 |
| `input` | Helvetica Neue | 13px | 400 | normal | normal | #302d24 |
| `select` | Helvetica Neue | 13px | 400 | normal | 0.13px | #302d24 |
| `label` | Helvetica Neue | 12px | 400 | normal | normal | #e5d7bc |
| `.notice` | Helvetica Neue | 13px | 400 | 19.5px | normal | #ffefd6 |
| `.reset` | Helvetica Neue | 12px | 600 | 15.6px | normal | #fff3dc |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 43px | 34px | 26px |
| `h2` | 21px | 21px | 18px |
| `button` | 21px | 21px | 18px |
| `.data-row` | 14px | 14px | 13px |

### Design System

Body: `15px/21.75px` Helvetica Neue stack, text `#302d24` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 43px | 800 | 40.85px | -2.58px | #302d24 |
| `h2` | Helvetica Neue | 11px | 700 | 15.4px | 1.65px | #f4e8cc |
| `p` | Helvetica Neue | 13px | 400 | 19.5px | normal | #ffefd6 |
| `.brand` | Helvetica Neue | 15px | 700 | 18px | normal | #302d24 |
| `button` | Helvetica Neue | 12px | 600 | 15.6px | normal | #302d24 |
| `input` | Helvetica Neue | 13px | 400 | normal | normal | #302d24 |
| `select` | Helvetica Neue | 13px | 400 | normal | 0.13px | #302d24 |
| `table` | Courier New | 12px | 400 | 18px | normal | #f7c779 |
| `th` | Courier New | 12px | 600 | 18px | normal | #f7c779 |
| `td` | Courier New | 12px | 400 | 18px | normal | #f7c779 |
| `.badge` | Courier New | 12px | 400 | normal | normal | #f7c779 |
| `.state` | Courier New | 13px | 400 | 19.5px | normal | #f7c779 |
| `summary` | Courier New | 12px | 400 | 18px | normal | #f7c779 |
| `label` | Helvetica Neue | 13px | 400 | 19.5px | normal | #f7c779 |
| `.reset` | Helvetica Neue | 12px | 600 | 15.6px | normal | #fff3dc |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 43px | 34px | 26px |
| `.list li` | 14px | 14px | 13px |

The interactive registers use Courier New with a monospace fallback in `assets/giscardpunk.css`. The original SVG plate uses Peter Hull’s VT323, based on DEC VT320 glyphs. The plate and `assets/retro.css` embed the font under SIL OFL 1.1. See `assets/fonts/vt323/` for the licence and provenance.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex | flex | flex |
| `.weather` | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 13px · top 1px solid #807d60 · bottom 1px solid #807d60 |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex | flex | flex |
| `.weather` | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 13px · top 1px solid #807d60 · bottom 1px solid #807d60 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex | flex | flex |
| `.weather` | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 13px · top 1px solid #807d60 · bottom 1px solid #807d60 |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #977b4c | flex · padding 20px 0px · bottom 1px solid #977b4c | flex · padding 20px 0px · bottom 1px solid #977b4c |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex | flex | flex |
| `.weather` | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 16px 17px · top 1px solid #807d60 · bottom 1px solid #807d60 | padding 13px · top 1px solid #807d60 · bottom 1px solid #807d60 |
| `.panel` | padding 14px · top 1px solid #977b4c · bottom 1px solid #977b4c | padding 14px · top 1px solid #977b4c · bottom 1px solid #977b4c | padding 14px · top 1px solid #977b4c · bottom 1px solid #977b4c |
| `.component-demo` | padding 24px 0px · bottom 1px solid #977b4c | padding 24px 0px · bottom 1px solid #977b4c | padding 24px 0px · bottom 1px solid #977b4c |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-retro.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Helvetica Neue 12px/600 · #302d24 · image data:image/svg+xml texture (inline) · border 1px solid #827763 · radius 5px · padding 9px 12px · shadow #fff3d6 0px 1px 1px 0px inset, #8e7f64 0px 3px 0px 0px |
| Actions | `Disabled button` | Helvetica Neue 12px/600 · #302d24 · image data:image/svg+xml texture (inline) · border 1px solid #827763 · radius 5px · padding 9px 12px · shadow #fff3d6 0px 1px 1px 0px inset, #8e7f64 0px 3px 0px 0px · opacity 0.5 |
| Form validation | `Text input` | Helvetica Neue 13px · #302d24 on #e9dfc8 · border 1px solid #28271e · radius 3px · padding 9px 10px · shadow rgba(48, 44, 37, 0.19) 0px 2px 3px 0px inset |
| Selection | `Select` | Helvetica Neue 13px · #302d24 on #e9dfc8 · border 1px solid #28271e · radius 3px · padding 9px 10px · shadow rgba(48, 44, 37, 0.19) 0px 2px 3px 0px inset |
| Binary state | `Checkbox` | Helvetica Neue 13px · #f7c779 on #e9dfc8 · accent-color #f4c078 |
| Navigation | `Nav button` | Helvetica Neue 12px/600 · #30251a · image data:image/svg+xml texture (inline) · border 1px solid #9c5729 · radius 5px · padding 9px 12px · shadow rgba(142, 74, 40, 0.333) 0px 2px 4px 0px inset, #92613a 0px 2px 0px 0px |
| Navigation | `Pressed nav button` | Helvetica Neue 12px/600 · #30251a · image data:image/svg+xml texture (inline) · border 1px solid #9c5729 · radius 5px · padding 9px 12px · shadow rgba(142, 74, 40, 0.333) 0px 2px 4px 0px inset, #92613a 0px 2px 0px 0px |
| Data table | `Table` | Courier New 12px · #f7c779 |
| Data table | `Header cell` | Courier New 12px/600 · #f7c779 on #3a3122 · border bottom 1px solid #80683f · padding 4px |
| Data table | `Body cell` | Courier New 12px · #f7c779 · border bottom 1px solid #80683f · padding 4px |
| Notification | `Alert panel` | Courier New 14px · #f7c779 · border 1px solid #977b4c · padding 14px |
| Modal dialog | `Dialog (opened)` | Helvetica Neue 14px · #302d24 on #d8cbb1 · border 4px solid #302c25 · radius 8px · padding 25px · shadow rgba(0, 0, 0, 0.533) 0px 10px 24px 0px |
| Progress | `Progress bar` | Helvetica Neue 13px · #f7c779 on #31432c · border 1px solid #8f9e79 · accent-color #e29a50 |
| Progress | `Range input` | Helvetica Neue 13px · #f7c779 on #e9dfc8 · border 1px solid #a7987c · accent-color #f4c078 |
| Status indicators | `Badge` | Courier New 12px · #f7c779 · border 1px solid #977b4c · padding 5px 8px |
| Status indicators | `Status indicator` | Courier New 13px · #f7c779 |
| Disclosure | `Disclosure` | Courier New 12px · #f7c779 · border top 1px dashed #7b8b68 · padding 14px 0px |
| Disclosure | `Summary` | Courier New 12px · #f7c779 · padding 5px 0px |
| Search | `Search input` | Helvetica Neue 13px · #302d24 on #e9dfc8 · border 1px solid #28271e · radius 3px · padding 9px 10px · shadow rgba(48, 44, 37, 0.19) 0px 2px 3px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `summary` “Exact readings” | `#fff1a4` solid 3px, offset 4px |
| Pulse | `button.knob` “” | `#fff1a4` solid 3px, offset 4px |
| The Daily | `button.text-button` “A new life for the public library” | `#fff1a4` solid 3px, offset 4px |
| The Daily | `button` “Save story” | `#fff1a4` solid 3px, offset 4px |
| Archive | `button.text-button` “A language of grids” | `#fff1a4` solid 3px, offset 4px |
| Archive | `button` “Save” | `#fff1a4` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#fff1a4` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#fff1a4` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| — | — | No computed change on the probed control in any application. | — |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.unit-pick` “°C” | bg `transparent`, text `#8a341b`, marker none |
| Pulse | `button.key` “TODAYDay” | bg `transparent`, text `#30251a`, shadow rgba(142, 74, 40, 0.333) 0px 2px 4px 0px inset, #92613a 0px 2px 0px…, image data:image/svg+xml texture (inline), marker none |
| Pulse | `button.key` “NOTICEVisible” | bg `transparent`, text `#30251a`, shadow rgba(142, 74, 40, 0.333) 0px 2px 4px 0px inset, #92613a 0px 2px 0px…, image data:image/svg+xml texture (inline), marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#30251a`, shadow rgba(142, 74, 40, 0.333) 0px 2px 4px 0px inset, #92613a 0px 2px 0px…, image data:image/svg+xml texture (inline), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.5 | `#302d24` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 1 of 248 elements transition, 0 animate.
- **The Daily:** 0 of 72 elements transition, 0 animate.
- **Archive:** 0 of 95 elements transition, 0 animate.
- **Design System:** 0 of 168 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The TD–79 is a fictional domestic terminal designed for Interfaces. Florent Deloison’s GiscardPunk project dates from 2013. The 1980s reference period describes the Minitel services that informed the controls.

## Visual grammar

Set the register in amber monospace type inside the dark bezel. Use sans-serif lettering for the housing and olive side panels. Pair each service lamp with a written status. Reserve seven-segment figures for the temperature.

## Interaction

On Pulse, Notice toggles the explanatory sentence. Keep the rail delay and warning lamp visible in both states. In the standalone notification example, Dismiss hides the whole message and Restore notice brings it back. In The Daily, Back to edition restores the headlines. In Archive, Close record clears the inspector while keeping the directory in place.

## Do and do not

| Do | Do not |
|---|---|
| Keep the rail delay visible when the reader dismisses the notice. | Turn the lamp green when the message closes. |
| Name the destination when a button brings back the headlines. | Label every way out “Back”. |
| Keep the selected title with its description when panels stack. | Make readers scroll back to the directory to identify a record. |

## Application translations

Pulse keeps the weather and service status beside the energy register. The Daily reuses the register for the full article. Archive keeps the results in the register and the selected record in a separate panel. In Design System, the contents link to twelve examples and the Guide panel explains how to reset them.

The Design System page (`showroom/system-retro.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On narrow screens the search form separates the directory from the selected record. Repeat the title and catalogue identifier in the inspector so the reader can identify the entry after scrolling.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-retro.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 40 |
| Information density | 75 |
| Physical materiality | 90 |
| Visual expressiveness | 65 |
| Geometric abstraction | 85 |
| Chromatic richness | 25 |

## Sources

- [Florent Deloison — GiscardPunk, project statement (2013)](https://florentdeloison.fr/en/projets/giscardpunk/)
- [Florent Deloison — Le GiscardPunk expliqué aux générations X, Y et Z, fictional chronology](https://giscardpunk.florentdeloison.fr/)
- [Ministère des PTT, Direction générale des télécommunications — L’annuaire électronique, April 1983, pp. 1–2 (PDF)](https://minitel.cquest.org/musee/minitel/1983.04%20PlaquettePresentationAnnuaireElectronique.pdf)
- [Computer History Museum — Minitel Goes Public, Timeline of Computer History](https://www.computerhistory.org/timeline/networking-the-web/)
- [France Télécom — Minitel 1 Philips, Mode d’emploi, p. 4 (PDF)](https://minitel.cquest.org/musee/minitel/documentation-utilisateurs/Minitel%201%20Philips.pdf)
- [Peter Hull — Notes on drawing VT323 from DEC VT320 glyphs](https://raw.githubusercontent.com/google/fonts/main/ofl/vt323/DESCRIPTION.en_us.html)
- [Google Fonts — VT323 source files and licence](https://github.com/google/fonts/tree/main/ofl/vt323)
