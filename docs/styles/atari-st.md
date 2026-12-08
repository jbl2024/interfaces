# Atari ST / GEM

**Classification:** Interface paradigm · 1980s Atari TOS and GEM reference

**Typography:** specimens use self-hosted IBM Plex Sans, display Pixelify Sans (latin subset; see docs/fonts.md).

**Collection:** Forgotten Computers

An Atari ST interpretation built around a green stippled desktop, sharply outlined white windows and direct directory browsing. Common commands remain outside the document field.

## Context

Atari TOS combined Digital Research’s GEM interface with the ST operating environment. Here its outlined desktop vocabulary becomes a stable directory and an adjacent information window. The specimen does not reproduce TOS, support disk operations or implement a window manager.

## Principles

An outlined desktop of directories and information windows. The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. Windows are named regions, without fake close boxes, resize handles or disk icons.

## Visual grammar

Use a green desktop, fine stipple, white window interiors, black single-pixel-style rules and restrained monochrome headings. Keep outlined command buttons distinct from the surrounding directory text.

## Interaction

The command strip contains real section destinations. A record title opens its information pane with one activation; keyboard access is equivalent. Windows are named regions, without fake close boxes, resize handles or disk icons.

## Translation

Pulse groups weather and energy in a reading window beside system information. Archive presents a compact directory list and a persistent information window. The Daily uses a broad, plain reading window beneath its query controls.

## Limitations

The green desktop references a colour presentation; GEM also supported other screen modes. This interpretation does not impose fixed historical resolutions or double-click-only actions.

## Do and do not

| Do | Do not |
|---|---|
| Separate the directory from the information window. | Use generic metallic bevels in place of GEM’s outlined structure. |
| Use strong outlines and a clean white reading surface. | Imply a working disk, trash can or desktop window manager. |
| Give every command a real destination. | Require a mouse double-click or preserve a fixed screen resolution. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 15 |
| Information density | 80 |
| Physical materiality | 15 |
| Visual expressiveness | 40 |
| Geometric abstraction | 90 |
| Chromatic richness | 20 |

## Palette

`#21845d`, `#111111`, `#111111`, `#ffffff`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-gem` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Atari TOS](https://en.wikipedia.org/wiki/Atari_TOS)
- [Wikipedia — GEM (desktop environment)](https://en.wikipedia.org/wiki/GEM_(desktop_environment))
- [Centre for Computing History — GEM on the Atari ST](https://www.computinghistory.org.uk/det/12441/GEM%20on%20the%20Atari%20ST/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
