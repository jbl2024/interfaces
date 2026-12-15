# Bundled specimen fonts

All files are latin-subset WOFF2 fetched from Google Fonts by `tools/fetch_fonts.py`.
No font is loaded from the network at runtime; `assets/fonts/fonts.css` is linked only by
specimen pages (`showroom/*.html`). Publication pages keep system fonts.

Retrieved: 2026-12-08, except Cousine v31 (2026-12-15). Licenses verified against the `google/fonts` repository layout;
the font version is the `vNN` segment of the gstatic URL. sha256 is truncated to 16 hex chars.

| Family | License | Version | Files (sha256[:16], bytes) | Upstream |
|---|---|---|---|---|
| Inter | SIL Open Font License 1.1 | inter | inter/inter-var.woff2 `c940764593d0fe5d` 48432B w100 900 | https://fonts.google.com/specimen/Inter |
| Archivo | SIL Open Font License 1.1 | archivo | archivo/archivo-var.woff2 `7150c0ec5ad35645` 34940B w100 900 | https://fonts.google.com/specimen/Archivo |
| Archivo Black | SIL Open Font License 1.1 | archivoblack | archivoblack/archivoblack-400.woff2 `4eca2abdbbc1998c` 9792B w400 | https://fonts.google.com/specimen/Archivo+Black |
| Source Sans 3 | SIL Open Font License 1.1 | sourcesans3 | sourcesans3/sourcesans3-var.woff2 `587435ca9d90732b` 28804B w200 900 | https://fonts.google.com/specimen/Source+Sans+3 |
| Barlow | SIL Open Font License 1.1 | barlow | barlow/barlow-400.woff2 `7a686e76312866b7` 15656B w400, barlow/barlow-500.woff2 `80e7dc5605dd451b` 15640B w500, barlow/barlow-600.woff2 `488b58098126c00b` 15832B w600, barlow/barlow-700.woff2 `98aa8b5c2582107d` 15744B w700, barlow/barlow-900.woff2 `6acec3ba2ea19cb5` 14852B w900 | https://fonts.google.com/specimen/Barlow |
| Barlow Condensed | SIL Open Font License 1.1 | barlowcondensed | barlowcondensed/barlowcondensed-400.woff2 `0e2a408159b32d81` 14672B w400, barlowcondensed/barlowcondensed-500.woff2 `31ff5e6e96a096fd` 14680B w500, barlowcondensed/barlowcondensed-600.woff2 `5bc49d41f32810a1` 14844B w600, barlowcondensed/barlowcondensed-700.woff2 `e3e520cb7468f2ef` 14888B w700, barlowcondensed/barlowcondensed-900.woff2 `2036f7f4aacc7759` 13940B w900 | https://fonts.google.com/specimen/Barlow+Condensed |
| IBM Plex Sans | SIL Open Font License 1.1 | ibmplexsans | ibmplexsans/ibmplexsans-400.woff2 `056e4e2459f57a00` 40240B w400, ibmplexsans/ibmplexsans-700.woff2 `056e4e2459f57a00` 40240B w700 | https://fonts.google.com/specimen/IBM+Plex+Sans |
| IBM Plex Sans Condensed | SIL Open Font License 1.1 | ibmplexsanscondensed | ibmplexsanscondensed/ibmplexsanscondensed-400.woff2 `9427f9b040d9de07` 14524B w400, ibmplexsanscondensed/ibmplexsanscondensed-700.woff2 `308af9f2ec9f6477` 14004B w700 | https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed |
| IBM Plex Mono | SIL Open Font License 1.1 | ibmplexmono | ibmplexmono/ibmplexmono-400.woff2 `52de70091213c9ea` 10016B w400, ibmplexmono/ibmplexmono-500.woff2 `f17f51948d10b67d` 10056B w500, ibmplexmono/ibmplexmono-700.woff2 `2ad2a36f5c970b63` 10128B w700 | https://fonts.google.com/specimen/IBM+Plex+Mono |
| Share Tech Mono | SIL Open Font License 1.1 | sharetechmono | sharetechmono/sharetechmono-400.woff2 `73b87eb7b02dfec4` 7408B w400 | https://fonts.google.com/specimen/Share+Tech+Mono |
| Space Grotesk | SIL Open Font License 1.1 | spacegrotesk | spacegrotesk/spacegrotesk-var.woff2 `a0d054c4af557de2` 22320B w300 700 | https://fonts.google.com/specimen/Space+Grotesk |
| Jost | SIL Open Font License 1.1 | jost | jost/jost-var.woff2 `235d8f8964bfdf10` 26588B w100 900 | https://fonts.google.com/specimen/Jost |
| Oswald | SIL Open Font License 1.1 | oswald | oswald/oswald-var.woff2 `c36937da4c390497` 28456B w200 700 | https://fonts.google.com/specimen/Oswald |
| PT Sans | SIL Open Font License 1.1 | ptsans | ptsans/ptsans-400.woff2 `5f81586551e5053b` 11464B w400, ptsans/ptsans-700.woff2 `38d3aa3b6c9ccdc9` 11624B w700 | https://fonts.google.com/specimen/PT+Sans |
| Work Sans | SIL Open Font License 1.1 | worksans | worksans/worksans-var.woff2 `72cd8f67849cc714` 50524B w100 900 | https://fonts.google.com/specimen/Work+Sans |
| Poiret One | SIL Open Font License 1.1 | poiretone | poiretone/poiretone-400.woff2 `ccb57541581cc106` 7820B w400 | https://fonts.google.com/specimen/Poiret+One |
| Cormorant Garamond | SIL Open Font License 1.1 | cormorantgaramond | cormorantgaramond/cormorantgaramond-500.woff2 `5d618c462b7a5b74` 37776B w500, cormorantgaramond/cormorantgaramond-600.woff2 `5d618c462b7a5b74` 37776B w600 | https://fonts.google.com/specimen/Cormorant+Garamond |
| Fredoka | SIL Open Font License 1.1 | fredoka | fredoka/fredoka-var.woff2 `27d49d7c8362279b` 29704B w300 700 | https://fonts.google.com/specimen/Fredoka |
| Figtree | SIL Open Font License 1.1 | figtree | figtree/figtree-var.woff2 `8330490a01c60c19` 20184B w300 900 | https://fonts.google.com/specimen/Figtree |
| Pixelify Sans | SIL Open Font License 1.1 | pixelifysans | pixelifysans/pixelifysans-var.woff2 `0f2216c1b7bf13b7` 12008B w400 700 | https://fonts.google.com/specimen/Pixelify+Sans |
| Arimo | SIL Open Font License 1.1 | arimo | arimo/arimo-400.woff2 `f2dd3a54402a0ab9` 20204B w400, arimo/arimo-700.woff2 `f2dd3a54402a0ab9` 20204B w700 | https://fonts.google.com/specimen/Arimo |
| Cousine | SIL Open Font License 1.1 | v31 | cousine/cousine-400.woff2 `239eb7721bf6ecda` 9420B w400, cousine/cousine-700.woff2 `13cf61f6bd507000` 9428B w700 | https://fonts.google.com/specimen/Cousine |
| Nunito Sans | SIL Open Font License 1.1 | nunitosans | nunitosans/nunitosans-var.woff2 `ba40dacf915737fd` 49612B w200 1000 | https://fonts.google.com/specimen/Nunito+Sans |
| Nunito | SIL Open Font License 1.1 | nunito | nunito/nunito-var.woff2 `20fc9b6fc618e7c3` 39152B w200 1000 | https://fonts.google.com/specimen/Nunito |
| Lato | SIL Open Font License 1.1 | lato | lato/lato-400.woff2 `d4ae5188a65370ec` 13980B w400, lato/lato-700.woff2 `7a7ce1a34f3e9944` 14168B w700, lato/lato-900.woff2 `bd9a6192274f8f2f` 13724B w900 | https://fonts.google.com/specimen/Lato |
| Michroma | SIL Open Font License 1.1 | michroma | michroma/michroma-400.woff2 `b12098180dae0e6c` 11620B w400 | https://fonts.google.com/specimen/Michroma |
| Silkscreen | SIL Open Font License 1.1 | silkscreen | silkscreen/silkscreen-400.woff2 `17bb6d80eeea10c6` 3528B w400, silkscreen/silkscreen-700.woff2 `30ad65d8dff39d91` 3208B w700 | https://fonts.google.com/specimen/Silkscreen |
| Rajdhani | SIL Open Font License 1.1 | rajdhani | rajdhani/rajdhani-500.woff2 `4745b75b6e92d917` 8964B w500, rajdhani/rajdhani-600.woff2 `35f7e628ec8e7dd3` 9400B w600, rajdhani/rajdhani-700.woff2 `7597c31a957ae3d2` 9304B w700 | https://fonts.google.com/specimen/Rajdhani |
| Antonio | SIL Open Font License 1.1 | antonio | antonio/antonio-600.woff2 `36f69209fa73db22` 26548B w600, antonio/antonio-700.woff2 `36f69209fa73db22` 26548B w700 | https://fonts.google.com/specimen/Antonio |
| Righteous | SIL Open Font License 1.1 | righteous | righteous/righteous-400.woff2 `17bb3e21ead29ad2` 12136B w400 | https://fonts.google.com/specimen/Righteous |
| Oxanium | SIL Open Font License 1.1 | oxanium | oxanium/oxanium-var.woff2 `d2992b4edf87fd11` 12340B w200 800 | https://fonts.google.com/specimen/Oxanium |
| Manrope | SIL Open Font License 1.1 | manrope | manrope/manrope-var.woff2 `8bd97e6bbbc1f602` 24436B w200 800 | https://fonts.google.com/specimen/Manrope |
| Fraunces | SIL Open Font License 1.1 | fraunces | fraunces/fraunces-var.woff2 `48282a415ec22e31` 67388B w300 900 | https://fonts.google.com/specimen/Fraunces |
| Source Serif 4 | SIL Open Font License 1.1 | sourceserif4 | sourceserif4/sourceserif4-var.woff2 `2a24bad466f09b88` 122168B w200 900 | https://fonts.google.com/specimen/Source+Serif+4 |
| Newsreader | SIL Open Font License 1.1 | newsreader | newsreader/newsreader-var.woff2 `01817351be3edfc1` 131848B w200 800 | https://fonts.google.com/specimen/Newsreader |
| Literata | SIL Open Font License 1.1 | literata | literata/literata-var.woff2 `55c10c2e8178fb96` 110296B w200 900 | https://fonts.google.com/specimen/Literata |
| Bodoni Moda | SIL Open Font License 1.1 | bodonimoda | bodonimoda/bodonimoda-var.woff2 `fe710b15e2acd1f3` 46248B w400 900 | https://fonts.google.com/specimen/Bodoni+Moda |
| DM Sans | SIL Open Font License 1.1 | dmsans | dmsans/dmsans-var.woff2 `aa530716b0d35186` 62556B w100 1000 | https://fonts.google.com/specimen/DM+Sans |
| Special Elite | Apache License 2.0 | specialelite | specialelite/specialelite-400.woff2 `3cf06771841c778d` 53040B w400 | https://fonts.google.com/specimen/Special+Elite |
| Alegreya | SIL Open Font License 1.1 | alegreya | alegreya/alegreya-var.woff2 `34d902fd33b23ea3` 43420B w400 900 | https://fonts.google.com/specimen/Alegreya |
| Alegreya Sans | SIL Open Font License 1.1 | alegreyasans | alegreyasans/alegreyasans-400.woff2 `624ea7e85a53f6bc` 17136B w400, alegreyasans/alegreyasans-500.woff2 `dedb7e4dce28b07c` 17232B w500, alegreyasans/alegreyasans-700.woff2 `1a2f3006ecc70434` 17172B w700, alegreyasans/alegreyasans-900.woff2 `0ad97159f77daca9` 16400B w900 | https://fonts.google.com/specimen/Alegreya+Sans |
| Libre Baskerville | SIL Open Font License 1.1 | librebaskerville | librebaskerville/librebaskerville-400.woff2 `b62b98ef69e6e55b` 33852B w400, librebaskerville/librebaskerville-700.woff2 `b62b98ef69e6e55b` 33852B w700 | https://fonts.google.com/specimen/Libre+Baskerville |
| Libre Caslon Text | SIL Open Font License 1.1 | librecaslontext | librecaslontext/librecaslontext-400.woff2 `1471d8a9f22ba5c4` 16984B w400 | https://fonts.google.com/specimen/Libre+Caslon+Text |
| STIX Two Text | SIL Open Font License 1.1 | stixtwotext | stixtwotext/stixtwotext-400.woff2 `889d958dfc639d2b` 28448B w400, stixtwotext/stixtwotext-700.woff2 `889d958dfc639d2b` 28448B w700 | https://fonts.google.com/specimen/STIX+Two+Text |
| Public Sans | SIL Open Font License 1.1 | publicsans | publicsans/publicsans-var.woff2 `c1b6da516e0062e9` 26636B w100 900 | https://fonts.google.com/specimen/Public+Sans |
| Roboto | SIL Open Font License 1.1 | roboto | roboto/roboto-400.woff2 `0a44e0bb6ba5c853` 37520B w400, roboto/roboto-500.woff2 `0a44e0bb6ba5c853` 37520B w500, roboto/roboto-700.woff2 `0a44e0bb6ba5c853` 37520B w700 | https://fonts.google.com/specimen/Roboto |
| Geist | SIL Open Font License 1.1 | geist | geist/geist-var.woff2 `9b6f5ff45b278c74` 29288B w100 900 | https://fonts.google.com/specimen/Geist |
| Unbounded | SIL Open Font License 1.1 | unbounded | unbounded/unbounded-var.woff2 `d7f07f8a308ce0a7` 50892B w200 900 | https://fonts.google.com/specimen/Unbounded |
| Space Mono | SIL Open Font License 1.1 | spacemono | spacemono/spacemono-400.woff2 `e0c8e616bda27642` 9464B w400, spacemono/spacemono-700.woff2 `af7cf6d2b897ec45` 9552B w700 | https://fonts.google.com/specimen/Space+Mono |
| Atkinson Hyperlegible | SIL Open Font License 1.1 | atkinsonhyperlegible | atkinsonhyperlegible/atkinsonhyperlegible-400.woff2 `a60206dd4793eb88` 11208B w400, atkinsonhyperlegible/atkinsonhyperlegible-700.woff2 `1cc7c0c5fbf16d1b` 11364B w700 | https://fonts.google.com/specimen/Atkinson+Hyperlegible |
| Plus Jakarta Sans | SIL Open Font License 1.1 | plusjakartasans | plusjakartasans/plusjakartasans-var.woff2 `cd8db90cd950e26b` 27272B w200 800 | https://fonts.google.com/specimen/Plus+Jakarta+Sans |
| Zen Kaku Gothic New | SIL Open Font License 1.1 | zenkakugothicnew | zenkakugothicnew/zenkakugothicnew-400.woff2 `5b1bfc34d603aef6` 9752B w400, zenkakugothicnew/zenkakugothicnew-500.woff2 `e4ab8e9dc6984461` 9588B w500, zenkakugothicnew/zenkakugothicnew-700.woff2 `3be1f563567099c0` 9680B w700, zenkakugothicnew/zenkakugothicnew-900.woff2 `9b7779306c604c1c` 9564B w900 | https://fonts.google.com/specimen/Zen+Kaku+Gothic+New |
| Noto Serif JP | SIL Open Font License 1.1 | notoserifjp | notoserifjp/notoserifjp-400.woff2 `13fe53f32a68bba5` 33388B w400, notoserifjp/notoserifjp-700.woff2 `13fe53f32a68bba5` 33388B w700 | https://fonts.google.com/specimen/Noto+Serif+JP |

| Selawik | SIL Open Font License 1.1 | 1.01 | selawik/selawik-400.woff2 `0f11afe1e85c8fd5` 14632B w400, selawik/selawik-600.woff2 `83767c05ef6b99e0` 14896B w600, selawik/selawik-700.woff2 `e8e9896309b2b003` 14424B w700 | https://github.com/microsoft/Selawik/releases/tag/1.01 |

VT323 is bundled separately under `assets/fonts/vt323/` (SIL OFL 1.1, see its README).
Selawik is bundled separately under `assets/fonts/selawik/` (SIL OFL 1.1, Microsoft's openly licensed Segoe UI-compatible face; see its README and LICENSE.txt).

### Her screen study — Lato Light

Added the full TTF Lato v25 weight 300 from `https://fonts.gstatic.com/s/lato/v25/S6u9w4BMUTPHh7USew8.ttf`, retrieved 2026-12-08. SHA-256 `28c4399152f47d2699fd28e8f4021cbd897a80b07d5a4b9c74edd96532e212a6`. Licence: SIL Open Font License 1.1, original `google/fonts/ofl/lato/OFL.txt` included alongside the font. Loaded locally only by the Her stylesheet.

### Licence check, 14 December 2026

The 92 WOFF2 files were checked against their embedded name records. Arimo and Roboto identify the Open Font License. Special Elite identifies Apache 2.0. The earlier inventory overrode Arimo and Roboto with an Apache label. The corresponding upstream texts are included in each family directory from [Google Fonts](https://github.com/google/fonts), under `ofl/<family>/OFL.txt` or `apache/specialelite/LICENSE.txt`. The current upstream notices can have a different year from a distributed subset. [Embedded notices](notices.md) retain the copyright strings from those binaries.
