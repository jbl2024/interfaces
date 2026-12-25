# Journal illustrations

Original editorial artwork supplied by the publication's author for the
journal essays; no third-party rights:

- `scifi-hero.webp` — "The Beautiful Cage", hero of `journal/2026-12-09-science-fiction-interfaces.html`
  (WebP, 1774×887). Added 2026-12-09. sha256:
  `9fa5c1dd9bce458e9f4597e23ed18b7b40647cc197d61cbb7443b3e6cbdbc2a8`
- `giscardpunk-hero.webp` — "The future we were supposed to have", hero of
  `journal/2026-12-09-giscardpunk.html` (WebP, 1774×887). Added 2026-12-09. sha256:
  `9ea23c90be4c95bf2541cdc35717d14a51b88c93f6fda0ec0801da21e73f8b66`
- `built-with-ai-hero.webp` — "Yes, this website was built with AI", hero of
  `journal/2026-12-12-built-with-ai.html` (WebP, 1774×887). AI-generated editorial
  illustration supplied by the author. Added 2026-12-12; moved from
  `ai-website-hero.webp` without altering image bytes. sha256:
  `174aa581ad22c5fa789ed672717084bc42749764d95885913c473747f5bf2c08`

Third-party photographs bundled under their Creative Commons licences
(downscaled to max 1200px with `sips`; source pages linked from the article
captions). Recorded 2026-12-09:

- `minitel-keyboard.jpg` (1200×797) — "Minitel keyboard", Frédérique
  Voisin-Demery, CC BY 2.0.
  Source: https://commons.wikimedia.org/wiki/File:Minitel_keyboard.jpg
- `minitel-1-1982.jpg` (1066×1200) — "Minitel 1", Deep silence (Mikaël
  Restoux), CC BY 2.5 / CC BY-SA 3.0.
  Source: https://commons.wikimedia.org/wiki/File:Minitel_1.JPG
- `minitel-1-alcatel.jpg` (800×1200) — "Minitel 1 Alcatel, France, 1982,
  Musée des Confluences", Ismoon, CC BY-SA 4.0.
  Source: https://commons.wikimedia.org/wiki/File:Minitel_1._Alcatel._France._1982._Mus%C3%A9e_des_Confluences_.jpg

Historical Minitel material without a confirmed licence (e.g. the 3615 ULLA
advertisement, the overhead keyboard PNG, minitel.us archive pages) is
linked from the essay's references, not reproduced.

## Dark mode palette comparisons — 12 December 2026

`atom-one-dark-palette.png` (1612×862) and `saturated-black-palette.png` (1574×788) are user-supplied comparison images copied unchanged from the supplied screenshots. They illustrate the Atom discussion in `journal/2026-12-12-dark-mode.html`. Captions distinguish the characteristic One Dark palette from the saturated black-background comparison. Original filenames, dimensions and hashes are recorded in `dark-mode-palette-provenance.json`. No separate licence was supplied.

## Dated article folders

Article-specific files now live under the same `YYYY-MM-DD-slug` as their canonical journal page:

- `2026-12-09-giscardpunk/`: hero and three Minitel photographs listed above; their recorded credits and licences are unchanged.
- `2026-12-09-science-fiction-interfaces/`: supplied sci-fi essay hero.
- `2026-12-12-dark-mode/`: supplied Dark Mode hero, two palette comparisons and their provenance record.
- `2026-12-12-built-with-ai/`: supplied hero, moved from `ai-website-hero.webp` and renamed `built-with-ai-hero.webp`.
- `2026-12-19-interfaces-still-a-thing/the-war-nobody-won.webp`: author-supplied hero, unchanged (1774 × 887). SHA-256 `824a3922245cd525c25eaa3c65bb4f9d1514508e8aa9570054576a27de1ba538`.
- `2026-12-24-all-i-wanted-was-a-rectangle/rectangle-hero.webp` is the original 1774 × 887 illustration credited to OpenAI ImageGen in the essay.

The 480 × 240 and 800 × 400 WebP files are resized copies of the corresponding illustrations. They share the original credits. Run `make homepage` after adding or replacing a hero to prepare both sizes.

Files were moved without altering image bytes. New articles place assets in their own dated folder; articles without assets need no empty directory.
