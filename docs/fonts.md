# Fonts

Specimen pages (`showroom/*.html`) load `assets/fonts/fonts.css`, which declares self-hosted latin-subset
WOFF2 faces fetched by `tools/fetch_fonts.py`. No font is requested from the network at runtime. Publication
pages (index, monographs, journal, catalogue) intentionally keep system fonts, so the editorial shell stays
fast and unchanged. Each specimen page preloads only its own body and display files.

Each style maps to one reading family (`--font`), at most one display family (`--font-display`, used by
headings and the brand mark) and optionally one data/monospace family (`--font-mono`, used by metrics and
section titles). All faces use `font-display: swap` with metric-compatible system fallbacks; metrics use
`font-variant-numeric: tabular-nums`. Glyph coverage is the latin subset; accents, degree signs and arrows
are covered by the unicode-range. Licenses, upstream URLs, font versions and file hashes are recorded in
`assets/fonts/README.md` (SIL OFL 1.1, except Special Elite under Apache-2.0. See the [embedded notices](../assets/fonts/notices.md)).

## Style → family map

| Style | §7 suggestion | Body (--font) | Display (--font-display) | Mono/data (--font-mono) |
|---|---|---|---|---|
| Swiss Style | Inter, Archivo | Inter | Archivo | — |
| Newspaper Editorial | Newsreader, Source Sans 3 | Source Sans 3 | Newsreader | — |
| Neo-Brutalism | Space Grotesk, Archivo Black | Space Grotesk | Archivo Black | — |
| Skeuomorphism | Lora, IBM Plex Sans | IBM Plex Sans | Lora | — |
| Giscardpunk | VT323, Barlow Condensed | System (Helvetica Neue, Arial) | Same as body | Courier New (registers) |
| Terminal UI | IBM Plex Mono, Share Tech Mono | IBM Plex Mono | Share Tech Mono | IBM Plex Mono |
| Bauhaus | Jost, Barlow | Barlow | Jost | — |
| Constructivism | Oswald, PT Sans | PT Sans | Oswald | — |
| De Stijl | Archivo, Work Sans | Work Sans | Archivo | — |
| Art Deco | Poiret One, Cormorant Garamond, Source Sans 3 | Source Sans 3 | Poiret One | — |
| New Wave Typography | Space Grotesk, IBM Plex Sans Condensed | IBM Plex Sans Condensed | Space Grotesk | — |
| Memphis Design | Local system stack | Century Gothic / Futura / Avenir Next / Arial | Same system stack | Courier New |
| Ulm School / Systematic Design | Barlow, IBM Plex Sans | IBM Plex Sans | Barlow | — |
| Braun Functionalism | Barlow, IBM Plex Sans | IBM Plex Sans | Barlow | — |
| Olivetti Modernism | Figtree, IBM Plex Mono | Figtree | — | IBM Plex Mono |
| High-Tech Architecture | Barlow Condensed, IBM Plex Mono | Barlow Condensed | — | IBM Plex Mono |
| Architectural Brutalism | Archivo, Barlow Condensed | Barlow Condensed | Archivo | — |
| Instrumentation Design | Barlow Condensed, IBM Plex Mono | Barlow Condensed | — | IBM Plex Mono |
| Japanese Functional Minimalism | [M PLUS 1p](../assets/fonts/mplus1p/README.md) | M PLUS 1p | M PLUS 1p | — |
| Xerox PARC / Star | IBM Plex Sans, IBM Plex Mono | IBM Plex Sans | — | IBM Plex Mono |
| Classic Macintosh | Pixelify Sans, IBM Plex Sans | IBM Plex Sans | Pixelify Sans | — |
| NeXTSTEP | Arimo, IBM Plex Mono | Arimo | — | IBM Plex Mono |
| Unix Workstation Aesthetic | Arimo, Cousine | Arimo | — | Cousine |
| Early Web / Hypertext | browser serif, IBM Plex Mono | system | — | IBM Plex Mono |
| Frutiger Aero | Segoe UI, Selawik | Selawik | Selawik | — |
| Y2K Futurism | Michroma, Space Grotesk | Space Grotesk | Michroma | — |
| Windows 95 | Arimo, IBM Plex Mono | Arimo | — | IBM Plex Mono |
| Amiga Workbench | Pixelify Sans, IBM Plex Mono | system (Courier New) | — | — |
| OS/2 Warp | Arimo, IBM Plex Sans | Arimo | IBM Plex Sans | — |
| Apple Aqua | Arimo, Nunito Sans | Arimo | Nunito Sans | — |
| MS-DOS TUI | VT323, IBM Plex Mono | IBM Plex Mono | VT323 | IBM Plex Mono |
| Palm OS | Silkscreen, IBM Plex Sans | IBM Plex Sans | Silkscreen | — |
| HyperCard | IBM Plex Sans, Space Mono | IBM Plex Sans | — | Space Mono |
| Cassette Futurism | Rajdhani, Share Tech Mono, VT323 | Share Tech Mono | Rajdhani | — |
| Space Age Modernism | Jost, Michroma | Jost | Michroma | — |
| Corporate Dystopian | Local system stacks | Helvetica Neue / Arial | Same housing stack | Courier New / monospace |
| Cyberpunk | Oxanium, Rajdhani, IBM Plex Mono | Rajdhani | Oxanium | IBM Plex Mono |
| Solarpunk | Manrope, Fraunces | Manrope | Fraunces | — |
| LCARS-inspired Interfaces | Barlow Condensed, Antonio | Barlow Condensed | Antonio | — |
| Atompunk | Righteous, Barlow Condensed, IBM Plex Mono | Barlow Condensed | Righteous | IBM Plex Mono |
| Clinical Futurism | Space Grotesk, IBM Plex Mono | Space Grotesk | — | IBM Plex Mono |
| Academic Publishing | Source Serif 4, Source Sans 3 | Source Sans 3 | Source Serif 4 | — |
| Luxury Editorial | Bodoni Moda, DM Sans | DM Sans | Bodoni Moda | — |
| Modernist Book Design | Literata, IBM Plex Sans | IBM Plex Sans | Literata | — |
| Punk Zine | Special Elite, Archivo Black, IBM Plex Sans | Special Elite | Archivo Black | — |
| Technical Manual | IBM Plex Sans, IBM Plex Mono | IBM Plex Sans | — | IBM Plex Mono |
| Archival Design | Libre Baskerville, IBM Plex Mono | Libre Baskerville | — | IBM Plex Mono |
| Infographic Modernism / ISOTYPE | Local system stack | Trebuchet MS / Arial | Futura / Century Gothic / Trebuchet MS / Arial | — |
| Typographic Maximalism | Unbounded, Barlow Condensed, IBM Plex Sans | IBM Plex Sans | Unbounded | — |
| Arts and Crafts | Alegreya, Alegreya Sans | Alegreya Sans | Alegreya | — |
| Letterpress | Alegreya, Libre Caslon Text | Libre Caslon Text | Alegreya | — |
| Scientific Publishing | STIX Two Text, IBM Plex Sans, IBM Plex Mono | IBM Plex Sans | STIX Two Text | IBM Plex Mono |
| Cartographic Design | Public Sans, IBM Plex Sans Condensed | Public Sans | IBM Plex Sans Condensed | — |
| Web Brutalism | system fonts | system | — | — |
| Flat Design | Lato, Open Sans | Lato | — | — |
| Material Design | Roboto, Roboto Flex | Roboto | — | — |
| Glassmorphism | Manrope, Inter | Manrope | Inter | — |
| Neumorphism | Manrope, DM Sans | Manrope | DM Sans | — |
| Claymorphism | Nunito, Fredoka | Nunito | Fredoka | — |
| Anti-Design | Space Mono, Archivo Black | Space Mono | Archivo Black | — |
| Radical Minimalism | Inter, Geist | Inter | Geist | — |
| Monochrome UI | Geist, IBM Plex Mono | Geist | — | IBM Plex Mono |
| Bento UI | Manrope, DM Sans | Manrope | DM Sans | — |
| Corporate Memphis | DM Sans, Plus Jakarta Sans | DM Sans | Plus Jakarta Sans | — |
| Digital Maximalism | Space Grotesk, Unbounded, IBM Plex Mono | Space Grotesk | Unbounded | IBM Plex Mono |
| Soft UI | Nunito Sans, DM Sans | Nunito Sans | DM Sans | — |
| Dark Industrial | IBM Plex Sans Condensed, IBM Plex Mono | IBM Plex Sans Condensed | — | IBM Plex Mono |
| Institutional Modernism | Public Sans, Source Sans 3 | Source Sans 3 | Public Sans | — |
| Scientific Rationalism | IBM Plex Sans, IBM Plex Mono | IBM Plex Sans | — | IBM Plex Mono |
| Paper Computing | Literata, IBM Plex Sans | IBM Plex Sans | Literata | — |
| Quiet Computing | Atkinson Hyperlegible, Manrope | Atkinson Hyperlegible | Manrope | — |
| Mechanical Digitalism | Barlow Condensed, IBM Plex Mono | Barlow Condensed | — | IBM Plex Mono |
| Archival Computing | Source Sans 3, IBM Plex Mono | Source Sans 3 | — | IBM Plex Mono |
| Domestic Futurism | Jost, Barlow | Barlow | Jost | — |
| Typographic Computing | IBM Plex Sans, IBM Plex Mono, Newsreader | IBM Plex Sans | Newsreader | IBM Plex Mono |
| Civic Futurism | Public Sans, Barlow | Public Sans | Barlow | — |
| Post-Dashboard | Source Sans 3, Newsreader | Source Sans 3 | Newsreader | — |
| Technical Romanticism | Barlow Condensed, Cormorant Garamond, IBM Plex Mono | Barlow Condensed | Cormorant Garamond | IBM Plex Mono |
| Spatial Computing | Space Grotesk, IBM Plex Sans | IBM Plex Sans | Space Grotesk | — |
| Deconstructivism | Space Grotesk, Barlow Condensed | Space Grotesk | Barlow Condensed | — |
| Borland / Turbo Vision | IBM Plex Mono, VT323 | IBM Plex Mono | VT323 | IBM Plex Mono |
| Atari ST / GEM | Supplied embedded WOFF2 | PulseRaster | PulseRaster | — |
| Windows 3.1 | Arimo, IBM Plex Mono | Arimo | — | IBM Plex Mono |

Roboto Flex (§7.56) is substituted by Roboto; Open Sans (§7.55) by Lato; Noto Serif (§7.24) by the
system serif; Web Brutalism keeps system fonts per §7.54; Amiga Workbench substitutes the system
monospace stack (Courier New) for its §7 suggestion — Pixelify Sans stays bundled for Classic Macintosh, and Topaz is not bundled because its licence is unconfirmed. Substitutions are documented
here rather than silently shipped.

Nosedive-inspired Pastel uses the user-supplied system stack (Helvetica Neue / Clear Sans / Arial), without new embedded font assets. Availability and weight rendering depend on installed fonts; no episode typeface fidelity is claimed.

Her follows the supplied Lato / Avenir Next / Helvetica Neue / Arial stack. Lato Light 300 is self-hosted in `assets/fonts/lato/lato-300.ttf` and loaded only by `assets/her.css`; existing local 400/700 faces provide body and emphasis. Source: `https://fonts.gstatic.com/s/lato/v25/S6u9w4BMUTPHh7USew8.ttf` (v25), retrieved 8 December 2026; SHA-256 `28c4399152f47d2699fd28e8f4021cbd897a80b07d5a4b9c74edd96532e212a6`. SIL OFL 1.1 is included in `assets/fonts/lato/OFL.txt`. No programme typeface fidelity is claimed.

PulseRaster comes from the user-supplied `pulse-atari-st-gem.html`. The WOFF2 is embedded unchanged in the Atari ST stylesheet for local use. The example identifies it as an original bitmap-inspired design. No separate font licence was supplied.
