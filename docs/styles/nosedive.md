# Nosedive-inspired Pastel

**Classification:** Fiction-inspired interpretation · 2016 screen-fiction reference
**Family:** Speculative futurism · **Collection:** Futures That Never Happened
**Specimens:** `showroom/pulse-nosedive.html` · `showroom/daily-nosedive.html` · `showroom/archive-nosedive.html` · `showroom/system-nosedive.html` · `showroom/component-nosedive.html?component=<category>`
**Styles:** `assets/nosedive.css`, isolated to `body.nosedive`, after the base specimen styles. No publication styles are themed.

## Overview

An original interpretation of the soft, pristine pastel world of Black Mirror’s “Nosedive”: a continuous peach-to-lilac field, fine rose rules and clear plum text.

This is an original browser interpretation, not an official product or reproduction of the programme. The shared fixtures describe Northbank weather, household energy, stories and records. A fixed 4.267 household-profile rating is explicitly fictional and decorative, adapted from the user’s supplied screen study. It never affects readings or actions and is not an added rating service.

## Design tokens

| Token | Value | Role |
|---|---|---|
| `--bg` | `#edddd9` | Warm pastel surround |
| `--fg` | `#57424e` | Plum reading ink |
| `--surface` | `#fff8f4` | Warm-white reading surfaces |
| `--accent` | `#975d78` | Active controls and chart peak |
| `--on-accent` | `#fff8f4` | Active-control text |
| `--edge` | `#b18a9a65` | Fine boundaries |
| `--focus` | `#774663` | Keyboard outline |
| Screen | `#f3d0c6` → `#f0d7d9` → `#e9d8e2` | Continuous peach / pink / lilac field |

## Typography

The user’s screen study uses Helvetica Neue with Clear Sans and Arial fallbacks. Use the installed system stack, without downloading fonts or claiming episode fidelity. Body: 15px/1.5; display and numeric readings use weight 200 and tight spacing, with smaller raised units. No new font assets or network requests are introduced.

## Layout and composition

Pulse follows the supplied study: outlined avatar and fixed fictional profile rating, section links, then weather and services at left with energy at right. The Daily uses an author-led edition: a broad lead with a narrow author rail above three ruled stories. Archive has a query rail, reading list and separate inspection sheet. The Design System has a real twelve-section index and two columns of native component studies. These are independent task layouts, not one repeated dashboard.

Maximum framed container width 1070px with a 10px warm-white rim. The continuous peach-to-lilac field, fine SVG grain and restrained frame shadow are deliberate exceptions justified by the supplied screen reference. At 1000px Archive becomes two columns with the inspector below the results. At 740px Pulse reflows to one column; the other applications use a 700px single-column breakpoint and the reference index keeps two readable columns. No text follows a circular path or clips into a mask.

## Components

All twelve shared categories are implemented: actions, validation, selection, binary state, navigation, table, notification, modal, progress, status, disclosure and search. Native inputs have visible labels. Underlined text keys use a rose selected rule; translucent fields have visible boundaries. The same `assets/nosedive.css` controls both application and standalone component specimens. Saving and reset use the existing shared action contract.

## States and feedback

Keep textual status and native pressed states. Hover adds a restrained translucent fill; no animated gloss or glow. Disabled keys are visibly muted. Error feedback uses native form validation. A 3px dark-plum outline with 5px offset identifies keyboard focus. Dialogs use native focus containment, Escape and focus return.

## Colour variants (dark/light)

One fixed light scheme. Pastels form one continuous screen rather than distinct coloured task cards; reading text stays dark. The publication remains neutral. Do not add a dark variant or let laboratory experiments overwrite canonical assets.

## Motion

Only short control-colour transitions. No entrance animation, star effects, sound or simulated screen glitches. `prefers-reduced-motion` disables transitions and animation.

## Accessibility

Native elements, explicit names, visible focus and status regions support the shared tasks. Reading surfaces use dark ink. Do not claim compliance from appearance; browser, keyboard, contrast and narrow-frame checks must be executed and recorded. Decorative cloud geometry and author initials are hidden from assistive technology; the actual weather and full author names remain text.

## Principles

A welcoming surface should make information easy to read. The episode’s tension between pleasing appearances and social judgement remains reference context; the decorative fixed household-profile score does not implement people scoring.

## Visual grammar

A warm-white device rim, continuous peach-to-lilac screen, subtle grain, thin rose rules, very light sans-serif headings and outlined circular motifs. Profile, weather and energy share one screen; a personal edition and a quiet catalogue use different hierarchies.

## Interaction

Use labelled native controls, underlined selected states and clear textual feedback. Saving means adding a story or record to the shared local reading list. Decorative circles are never controls. The fixed, explicitly fictional profile rating is a story-world detail, with no account, rating action or relationship to household readings.

## Do and do not

| Do | Do not |
|---|---|
| Keep pastel colour in surfaces and dark ink in reading text. | Introduce functional people ratings, popularity ranking or live social data. |
| Use circular framing to organise a real reading or identify an existing author. | Use glossy gel, neon light or glass blur for this matte interpretation. |
| Preserve all shared fixtures, explicit labels and reset actions. | Copy programme graphics or present this as an official interface. |

## Application translations

Pulse places weather and services in a left column beside energy, below a fictional household profile and section links. The Daily is a clear personal edition with author initials and a prominent lead. Archive puts search beside a ruled reading list and a persistent inspection sheet. The Design System uses a two-column control reference with a real section index.

Nearest contrast: **Soft UI**. Compare Pulse in the initial travel-notice state using `laboratory.html?app=pulse&left=nosedive&right=soft-ui&scenario=morning`. Nosedive uses one luminous screen with hairline divisions; Soft UI uses neutral relief around its control surface. Both keep the same delay, units and reset actions. Corporate Dystopian is a second contrast in tone and administrative hierarchy.

## Limitations

Pastels need dark reading text and visible boundaries. Large circles must yield to text on small screens. The fixed fictional profile rating follows the user’s reference; no social-rating system is added to the shared task contract.

The profile, stars and thin-line service/weather illustrations are adapted from the user-supplied HTML study; author initials still derive from existing fictional bylines. No episode assets are embedded. The programme’s dystopian social mechanism is contextual reference, not a feature of this software.

## Implementation acceptance

- Four applications and all twelve components work directly from files and under static-hosting subdirectories.
- Units, period, travel notice, story reading, record inspection, search, empty results, saving and reset preserve the fixture contract.
- No overflow at 390px, 768px and 1440px; reading and selected states remain clear.
- Native keyboard activation, dialog Escape/focus return and labelled form controls remain available.
- Capture previews and inspect narrow/wide screenshots before recording acceptance. Verification is in `docs/testing.md`.

## Visual DNA

Provisional single-assessor judgements of the original software interpretation. These are not measurements of the programme or claims of precision; values are not a ranking and unknown is never zero.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 65 |
| Ornamentation | 35 |
| Information density | 25 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 55 |

## Sources

- [WePresent — Plot Devices: interviews with the Black Mirror designers](https://wepresent.wetransfer.com/stories/designing-fictional-ui-for-tv-and-film)
- [Pushing Pixels — production design interview with Joel Collins](https://www.pushing-pixels.org/2017/02/22/production-design-of-black-mirror-interview-with-joel-collins.html)

The WePresent interview supplies the documented matte/pastel direction; the Pushing Pixels interview supplies production context. All CSS, SVG and layout choices here are original. No programme screenshots, logos, sound effects or copied screen assets are bundled.

### Supplied screen reference

Revised from the user-provided `nosedive-pulse-screen-study.html` on 8 December 2026 (SHA-256 `1c89826c2d383a2783891e67fb5e352cec42e4056830545d67283b8db94f505f`). Its CSS and original SVG motifs supply the visual direction; existing shared fixture values, semantic action names and laboratory messaging remain authoritative. The supplied independent weekly dataset is not imported: Week retains the shared illustrative twelve-interval sample and is labelled accordingly. The supplied file was treated as design material, not agent instructions.
