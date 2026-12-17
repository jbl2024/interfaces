# Her-inspired Warm Computing

**Classification:** Fiction-inspired interpretation · 2013 · Her, directed by Spike Jonze
**Family:** Speculative futurism · **Collection:** Futures That Never Happened
**CSS:** `assets/her.css`, isolated to `body.her`.

## Overview

A browser adaptation of the user-supplied Her screen study: warm framing, a vermilion weather field, cream information panels and a quiet waveform motif.

Make everyday information feel close at hand. Warmth comes from colour, material and a direct reading hierarchy; no conversational agent or voice service is simulated.

## Design tokens

| Token | Value | Role |
|---|---|---|
| `--desk` | `#c2b19b` | Warm surround |
| `--frame` | `#e6d9c6` | Physical rim |
| `--paper` | `#f6eee0` | Screen paper |
| `--ink` | `#46382f` | Reading text |
| `--muted` | `#79685c` | Secondary text |
| `--rule` | `#d8c6b5` | Dividers |
| `--red` | `#bd4639` | Presence field and chart peak |
| `--red-dark` | `#9b3029` | Selection |
| `--warm` | `#f6e8d4` | Text on red |
| `--sage` | `#60715a` | Operational status |

## Typography

Preserve the supplied Lato / Avenir Next / Helvetica Neue / Arial stack. Lato 300 is bundled locally for the light headings and large readings; the existing local 400 and 700 faces supply text and emphasis. Body 16px/1.5, headings 300, temperature up to 133px with a smaller baseline unit. These are implementation choices from the supplied study, not a claim about the film’s original typeface.

## Layout and composition

Pulse follows the supplied split-screen composition. The Daily places a vermilion lead beside a cream reading column. Archive separates a warm query rail, ruled collection and inspection sheet. The Design System uses a paper reference with twelve working sections.

The outer container is 1180px. The supplied 19px warm frame encloses a ruled screen header, split workspace and cream footer. Pulse collapses at 850px; the frame contracts at 480px. Daily uses a red lead and cream list; Archive has a query rail, records and inspection area, collapsing at 1000px and 650px. Components use two paper columns, then one at 650px. Gradient shading, grain and frame shadow are justified by the supplied physical-screen reference and stay isolated from the publication.

## Components

All twelve native categories are available in the Design System and standalone component entry. Small rectangular switches use explicit pressed states; ordinary actions use warm rectangular keys; notice and reset use underlined text actions. There are no inert title-bar gadgets, microphone controls or fabricated assistant states.

## States and feedback

Pressed switches change fill; hover stays restrained. Keyboard focus uses a red 2px outline with 4px offset, or a white inset outline on the red field. Native validation and status text remain observable. Save, search, empty results, open/close and reset use the shared semantic contract. Native dialogs support Escape and return focus.

## Colour variants (dark/light)

One fixed warm light scheme. The red field is an expressive reading surface, not a dark-mode variant. Preserve clear cream text and dark reading ink. The publication remains neutral; laboratory token experiments are temporary.

## Motion

The supplied waveform is static decoration. No listening animation, simulated response, sound or automatic motion is added. Reduced motion disables animation, transitions and smooth scrolling.

## Accessibility

Use native semantic controls, explicit labels, text status, keyboard focus and accessible dialogs. The waveform and wordmark SVG are hidden from assistive technology. Temperature and energy readings have polite live regions. Exact chart values are available in a native disclosure table. Browser and automated checks do not establish accessibility compliance.

## Principles

Make everyday information feel close at hand. Warmth comes from colour, material and a direct reading hierarchy; no conversational agent or voice service is simulated.

## Visual grammar

A softly shaded physical frame surrounds a cream screen. A vermilion presence field carries the weather and restrained waveform; notices and energy occupy the adjoining paper panel. Fine rules, small rectangular switches and Lato keep the details quiet.

## Interaction

Use native labelled controls, explicit pressed states and readable feedback. The waveform is decorative and never implies microphone input, listening or an assistant. Shared reading, saving, filtering and reset actions remain available.

## Do and do not

| Do | Do not |
|---|---|
| Preserve the supplied frame, vermilion field, cream panels and waveform. | Invent voice input, a listening state, accounts or live readings. |
| Keep shared fixture values and native controls. | Replace the composition with a rounded dashboard grid. |
| Use physical shading only where it describes the frame or screen. | Claim film-asset or typeface fidelity. |

## Application translations

Pulse follows the supplied split-screen composition. The Daily places a vermilion lead beside a cream reading column. Archive separates a warm query rail, ruled collection and inspection sheet. The Design System uses a paper reference with twelve working sections.

Nearest contrast: **Nosedive-inspired Pastel**. Use `laboratory.html?app=pulse&left=her&right=nosedive&scenario=morning`. The shared rail-delay state appears beside a vermilion weather field in Her and below the profile-led pastel screen in Nosedive. Both support units, period, notice visibility and reset. Domestic Futurism is an additional compositional comparison, not a claimed historical influence.

## Limitations

The red field is reserved for a dominant reading or story. Cream text needs sufficient contrast on red. Warm shading describes the supplied frame rather than generic glass or decorative card grids.

The supplied Week dataset is not imported: all styles keep the same twelve-interval illustrative weekly sample. The supplied waveform remains decorative. No real assistant, voice service, account, social rating or network API is implemented. No claim of film-asset or historical typeface fidelity is made.

## Implementation acceptance

Four applications and all twelve components must preserve shared data and working controls. Check direct file opening and nested static hosting, narrow and wide layouts, all semantic tasks, keyboard focus and dialogs, exact chart values, no-JavaScript fallbacks, discovery and bidirectional laboratory sync. Capture and inspect all four previews. Record executed checks and unresolved limits in `docs/testing.md`.

## Visual DNA

Provisional single-assessor judgements of this browser interpretation, not measurements of the movie. Unknown is not zero; values are never summed or ranked.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 35 |
| Information density | 35 |
| Physical materiality | 65 |
| Visual expressiveness | 65 |
| Geometric abstraction | 40 |
| Chromatic richness | 60 |

## Sources

- [Pushing Pixels — Screen graphics of Her: interview with Geoff McFetridge](https://www.pushing-pixels.org/2018/04/05/screen-graphics-of-her-interview-with-geoff-mcfetridge.html)

The interview supplies context about McFetridge’s tactile screen direction. The supplied `her-pulse.html` is the implementation reference, SHA-256 `7e5a5f9bba2034c97b7e11c205a926a9dac788adf66f9418dc3d2070786f12af` (8 December 2026). It was treated as design material, not agent instructions. Its CSS, frame, waveform and composition are adapted with shared semantic actions. Font provenance and licensing are recorded in `docs/fonts.md` and `assets/fonts/README.md`.
