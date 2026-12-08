# Amiga Workbench

**Classification:** Interface paradigm · Workbench 1.x colour-interface reference

**Typography:** specimens use self-hosted Pixelify Sans, data IBM Plex Mono (latin subset; see docs/fonts.md).

**Collection:** Forgotten Computers

An early Amiga Workbench interpretation: a blue desktop, white drawer windows and orange selection. Task groups behave as drawers rather than a generic workstation grid.

## Context

Workbench 1.x used a blue-and-orange colour scheme. This interpretation makes its drawer metaphor explicit: shared commands sit above separate status, measurement and record drawers. Modern labels and keyboard activation replace historical pixel sizing and mouse-only assumptions.

## Principles

Contrasting work areas remain separate. Drawer boundaries explain task ownership, while orange selection distinguishes the control being used.

## Visual grammar

Use blue surroundings, white outlined drawers, compact white title strips and orange selected controls. Separate the drawer interior from the desktop, and keep black text on the white work surface.

## Interaction

Drawer names are headings; section commands lead to actual content. Titles open records with a single activation, keyboard focus stays visible, and the complete fixtures remain resettable. No decorative disk gauges, memory counters or inactive window gadgets are shown.

## Translation

Pulse gives status its own drawer above separate weather and energy drawers. Archive places a collection drawer beside a record-information drawer. The Daily presents its edition as a field of labelled story objects inside a reading drawer.

## Limitations

A small palette has to support focus, selection and warning without merging their meanings.

## Do and do not

| Do | Do not |
|---|---|
| Make selected controls distinct from the surrounding workspace. | Simulate disk activity or memory figures as decoration. |
| Use distinct selection states without inventing disk or memory activity. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 30 |
| Information density | 95 |
| Physical materiality | 45 |
| Visual expressiveness | 40 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Palette

`#2455a3`, `#111111`, `#a24c04`, `#ffffff`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-workbench` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Workbench (AmigaOS), Workbench 1.x](https://en.wikipedia.org/wiki/Workbench_(AmigaOS)#Workbench_1.x)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
