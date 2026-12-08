# Glassmorphism

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted Manrope, display Inter (latin subset; see docs/fonts.md).

**Collection:** Contemporary Digital

A contemporary software interpretation. Layers remain visible through their framing. Translucent outer panels surround opaque text surfaces with crisp boundaries.

## Context

Translucent framing can reveal that work areas occupy different layers. Essential text stays on an opaque surface, so understanding does not depend on blur support. The effect belongs to the surrounding frame rather than the data itself.

## Principles

Layers remain visible through their framing. Always provide an opaque fallback and preserve contrast without blur support.

## Visual grammar

Translucent outer panels surround opaque text surfaces with crisp boundaries.

## Interaction

Always provide an opaque fallback and preserve contrast without blur support. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily puts controls beside its reading sheet.

## Limitations

Layering becomes ambiguous when too many translucent surfaces overlap.

## Do and do not

| Do | Do not |
|---|---|
| Keep essential reading areas opaque and well bounded. | Depend on blur or transparency for text contrast. |
| Always provide an opaque fallback and preserve contrast without blur support. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 25 |
| Information density | 60 |
| Physical materiality | 30 |
| Visual expressiveness | 45 |
| Geometric abstraction | 70 |
| Chromatic richness | 30 |

## Palette

`#809aa6`, `#17343d`, `#176074`, `#f2fbff`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-sheets` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Glassmorphism (reference context)](https://en.wikipedia.org/wiki/Glassmorphism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
