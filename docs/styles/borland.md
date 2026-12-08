# Borland / Turbo Vision

**Classification:** Interface paradigm · 1990s character-interface reference

**Typography:** specimens use self-hosted IBM Plex Mono, display VT323, data IBM Plex Mono (latin subset; see docs/fonts.md).

**Collection:** Forgotten Computers

A Borland-inspired text interface: a cyan reading workspace, grey command surfaces, double-line frames and a persistent keyboard guide. The reference is Turbo Vision, not a generic green terminal.

## Context

Borland’s Turbo Vision organised character interfaces around a desktop, menus, windows, dialogs and a status line. This interpretation translates that architecture into a browser reading workspace and a separate query or inspection dialog. It is not a compiler, code editor or DOS emulator.

## Principles

A windowed environment made of characters. Real section links occupy the command strip. Native fields and buttons retain Tab, Enter and Space operation. The bottom guide describes these working browser controls; it does not advertise unimplemented function-key shortcuts.

## Visual grammar

Use a dark cyan-and-blue workspace, grey command strips, yellow emphasis and squared double-rule frames. A reading pane and a dialog must remain visually different; use a fixed-width system font without claiming historical character-cell fidelity.

## Interaction

Real section links occupy the command strip. Native fields and buttons retain Tab, Enter and Space operation. The bottom guide describes these working browser controls; it does not advertise unimplemented function-key shortcuts.

## Translation

Pulse separates a blue weather-and-energy reading pane from a grey system dialog. Archive gives query and inspection dialog-like surfaces beside a results pane. The Daily is explicitly a read-only bulletin inside a text window.

## Limitations

Historical character grids and exact keyboard bindings are not emulated. Long titles reflow, and focus remains visible inside every command and dialog surface.

## Do and do not

| Do | Do not |
|---|---|
| Separate command strips, reading panes and dialogs. | Reduce Borland to a blue background behind ordinary cards. |
| Show only keyboard hints that actually work. | Draw File/Edit menus, editor cursors or function-key hints that do nothing. |
| Keep the entire shared dataset and its reset actions. | Force an 80-column screen that clips text on mobile. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 20 |
| Information density | 95 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 80 |
| Chromatic richness | 40 |

## Palette

`#000077`, `#ffffdf`, `#ffff55`, `#c0c0c0`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-borland` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Turbo Vision](https://en.wikipedia.org/wiki/Turbo_Vision)
- [Borland — Turbo Vision 2.0 Programming Guide (1992), archived by Bitsavers](https://bitsavers.org/pdf/borland/Turbo_Vision_Version_2.0_Programming_Guide_1992.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
