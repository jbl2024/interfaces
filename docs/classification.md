# Collections and Visual DNA

The catalogue contains 85 design languages. A historical desktop can be explored as an interface paradigm. Its period identifies the edition in view, its family describes visual affinities and its collections suggest reading paths. Every entry links to Pulse, The Daily, Archive and the twelve component categories. Classification describes the reference being interpreted; it does not certify the historical authenticity of the software.

## Thematic collections

| Collection | Reading path |
|---|---|
| Foundations | The six original contrasts; Giscardpunk and Terminal UI also lead into the future and computer collections |
| Systems of Order | Historical graphic systems, industrial objects and architectural organisation |
| Futures That Never Happened | Original interpretations of fictional technologies and alternative futures |
| Forgotten Computers | Operating-system references, document paradigms, hypertext and consumer computing aesthetics |
| Against the Grid | Directional, layered and disruptive graphic composition |
| The Printed Interface | Book, manual, archival and editorial organisation |
| Contemporary Digital | Current descriptive aesthetics, including overlapping labels |
| Original Studies | Design propositions developed specifically for Interfaces |

These groups are navigation paths, not a claim that every reference belongs to one historical movement. The catalogue's family, collection and DNA filters can be combined. Entries remain ordinary static HTML when JavaScript is unavailable.

## Visual DNA rubric

Each value is a subjective editorial assessment of the current application interpretations on a 0–100 scale. It is not a measured statistic, a quality score or a property shared by every example of a historical tradition. Small numerical differences are not meaningful. There is deliberately no overall score.

| Dimension | Lower end | Higher end |
|---|---|---|
| Structural rigidity | Loose or displaced relationships | Repeated alignment and stable compartments |
| Ornamentation | Little framing beyond function | Pattern, relief, material simulation or decorative framing |
| Information density | Few simultaneous items and generous space | Compact controls, records and annotations visible together |
| Physical materiality | Abstract digital marks | References to objects, paper, enclosures or instruments |
| Visual expressiveness | Quiet hierarchy | Strong contrasts of scale, placement and visual form |
| Geometric abstraction | Text-led or organic composition | Elementary shapes, orthogonal planes and diagrammatic organisation |
| Chromatic richness | Monochrome or one restrained accent | Multiple strong colour relationships |

Filter bands are low (0–33), medium (34–66) and high (67–100). The comparison table follows the same filters as the catalogue. Monographs show the seven values with native meter elements and textual numbers. Scores live in `assets/catalog.js`; update the static monograph and guide when changing an assessment.

### Assessment governance (added 8 December 2026)

Scores carry a version and a status in the `dnaMeta` block of `assets/catalog.js`. The default is provisional. The per-style review record takes precedence. A rescored entry has received another editorial pass and still awaits independent review. The lists below document earlier rounds, so use the current catalogue for comparisons.

- **Anchors.** If numeric scores are retained, 0/25/50/75/100 are the defined anchor points; intermediate values are interpolations, not measurements.
- **Status values.** `reviewed` (independently re-scored against rendered specimens), `provisional` (inherited or single-assessor value), `unknown` (no assessment). Unknown is never silently mapped to low.
- **Known provisional clusters.** Several v1 vectors are exactly duplicated across dissimilar designs, which marks inherited defaults rather than independent evidence: 85/35/65/85/40/55/20 (Braun, Instrumentation, Neumorphism, Mechanical Digitalism, Domestic Futurism); 85/30/80/50/45/80/5 (Classic Macintosh, Windows 95, Apple Aqua); 90/40/85/90/60/65/25 (MS-DOS TUI, Cassette Futurism); 95/10/75/10/45/80/40 (Ulm, ISOTYPE, Institutional Modernism, Civic Futurism); 70/5/25/10/15/35/5 (Japanese Functional Minimalism, Radical Minimalism, Soft UI, Quiet Computing); 80/15/55/40/30/40/5 (Modernist Book Design, Arts and Crafts, Letterpress); 40/80/55/45/90/90/75 (Memphis, Claymorphism, Corporate Memphis); 80/25/60/30/45/70/30 (Material Design, Glassmorphism); 30/65/80/20/95/65/55 (New Wave, Punk Zine, Anti-Design, Deconstructivism). These clusters are queued for independent re-scoring before any value is marked `reviewed`.
- **Definitions.** Ornamentation means non-functional visual embellishment; physical materiality means simulated physical surface or object cues, not historical hardware; information density means visible meaningful facts and actions per viewport at a defined size; expressiveness means visible typographic, compositional or material departure from a neutral baseline. A style can vary by application.
- **No ranking.** DNA values must never be summed into an overall score or used to rank styles. Similarity, if used, must apply a documented distance measure with adjustable weights and omit unknown dimensions.
- **Workflow.** Re-scoring records date and assessor, bumps `dnaMeta.version`, and updates the static monograph, the Markdown guide and the catalogue together. Browsing should use the low/medium/high bands and meaningful contrast pairs, not the raw numbers.

### Re-scoring round v2 (8 December 2026, P2 rework round)

Eleven styles were reworked against the rendered specimens in the P2 authenticity round and then re-scored: Frutiger Aero, Braun, Xerox Star, HyperCard, Ulm, ISOTYPE, Material, Post-Dashboard, Cartographic, Swiss and Newspaper Editorial. Their per-style entries in the `dnaMeta.review` map now carry `version: 2, status: rescored` with a note naming the change; the CSV export and the showroom Inspect panel read this map, so they report `rescored v2` for these styles and `provisional v1` for the rest. The Ulm/ISOTYPE duplicate vector is broken (Ulm 95/25/75/15/55/85/50 vs ISOTYPE 90/15/80/10/50/75/45). The remaining duplicated v1 clusters listed above are still queued; they stay `provisional` until independently re-scored.

### Cluster differentiation round v3 (8 December 2026)

Seventeen members of the duplicated clusters above were moved to distinct composition vocabularies (see `docs/testing.md`) and re-scored to `version: 3, status: rescored` in `dnaMeta.review`. The v1 duplicate vectors no longer exist in the catalogue; any style not in the review map remains `provisional` v1.


## Boundaries and overlapping names

- Architectural Brutalism, Web Brutalism and Neo-Brutalism have separate entries. Shared terminology does not establish a direct historical lineage.
- Soft UI overlaps Neumorphism. Its interpretation foregrounds quiet spacing, whereas the Neumorphism specimen foregrounds raised and recessed controls.
- MS-DOS TUI explores a full-screen blue-panel arrangement; the original Terminal UI remains a text-report interpretation.
- The operating-system references are not emulators. There are no fake desktop commands, copied screen assets, disk activity indicators or decorative close buttons.
- Spatial Computing in Original Studies is a two-dimensional layout experiment. It does not implement immersive computing, AR, VR or spatial tracking.
- Corporate Dystopian borrows an atmosphere from fictional office design while retaining accessible controls and user agency. There are no fake permission gates, surveillance or deliberately disabled tasks.
- Post-Dashboard changes the Pulse section order when the travel notice is shown or hidden. The notice remains the same fictional fixture and does not simulate a live incident feed.

## Graphics and provenance

All plates are original vector composition studies. Operating-system, film, museum and design-history references are linked for context. No supplied image proxy, copyrighted screenshot, logo or production-design asset is copied into the site. Most interpretations use native system fonts as deliberate offline substitutes. Giscardpunk uses the locally bundled VT323 font under SIL OFL 1.1; its source and provenance are recorded in `assets/fonts/vt323/README.md`. It is based on DEC terminal glyphs, not the Minitel character ROM.

## Further computer references

Borland / Turbo Vision separates command strips, reading panes and dialogs. Atari ST / GEM separates a directory from an information window on an outlined green desktop. Windows 3.1 uses nested Program Manager-like groups, distinct from the Windows 95 specimen. The existing Amiga Workbench entry now explicitly interprets early Workbench drawers; it is not duplicated as a second generic Amiga style. All four keep the shared application actions and use original CSS and graphics.

## Nosedive-inspired Pastel

Added as a fiction-inspired interpretation, referencing the 2016 Black Mirror episode. Its seven DNA values are an initial, provisional single-assessor judgement of the software composition. The documented pastel/matte direction is separated from our original layouts. Its nearest contrast is Soft UI; the shared travel-notice scenario demonstrates the difference.

Her-inspired Warm Computing is a fiction-inspired interpretation with a 2013 film reference, not a historical movement or official OS reproduction. Its nearest contrast is Nosedive-inspired Pastel; DNA values are initial provisional judgements. The current inventory is 85 styles.
