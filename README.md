# Interfaces — The collection

An independent digital publication and functional design laboratory. Same function. Different forms. Different ways of seeing.

## Open the website

Extract the entire archive and open `index.html` in a modern browser. No installation, build, database, network API or backend is required. JavaScript is needed for interactive specimens and discovery tools; editorial content is ordinary HTML. Keep the directory structure intact.

Alternatively run the site locally with Docker Compose and Make:

```sh
make serve
```

Open `http://localhost:8000/`. This is optional; the server does not run application logic.

`make serve` runs the development Compose service in the foreground with automatic restart disabled. Local files are mounted read-only: edits appear immediately, and open browser pages refresh within about a second of changes to HTML, assets, specimens or documentation. Refreshing resets specimen state. Stop with Ctrl+C; use `make serve PORT=8080` to choose another port. Run `make down` to remove the stopped container and network.

The optional development server uses Python's standard library inside the container; Python is not required on your host. It injects a local change-checking script into served HTML only, without modifying source files or the production image. You can also run `python3 tools/dev_server.py` directly with Python 3 installed.

## Docker and Dokploy

With Docker running and Compose installed, use `make run` to build the Nginx image and serve it at `http://localhost:8000/`. Compose runs in the foreground with automatic restart disabled. Ctrl+C stops the container; `make down` removes the containers and network. Use `make run PORT=8080` to choose another local port, or `make build` to build only. Local file edits require another build when using Docker; rerun `make run` to rebuild.

In Dokploy, create an application connected to this repository, select **Dockerfile** as the build type, use the repository root as the build context and `Dockerfile` as the Dockerfile path, then deploy. Add your domain with path `/` and container port **80**. Dokploy handles HTTPS through its proxy; no host port mapping or environment variables are required. See the [Dokploy build settings](https://docs.dokploy.com/docs/core/applications/build-type) and [domain settings](https://docs.dokploy.com/docs/core/domains).

The image serves the HTML, assets, specimens and linked style documentation directly. It has no application build step or backend.

## What is included

- Eighty-three style monographs, original SVG composition studies and eighty-five Markdown implementation guides.
- Four fictional applications (Pulse, The Daily, Archive, Design System), composed across eighty-five visual languages: 340 standalone application pages. Design System renders all twelve component categories on one page per style.
- Twelve functional component categories across eighty-five styles (1,020 combinations).
- Thematic collections and seven-dimensional Visual DNA filters, explicitly labelled as subjective editorial assessments. See [the classification rubric](docs/classification.md).
- Self-hosted latin-subset fonts per style (SIL OFL/Apache licensed, provenance in `assets/fonts/README.md`, mapping in [docs/fonts.md](docs/fonts.md)); specimen pages preload only their own faces; journal essays set article text in the self-hosted Source Serif 4 (SIL OFL 1.1, `assets/fonts/sourceserif4/`); all other publication pages keep system fonts.
- A contact-sheet showroom: static captured previews of all 340 application specimens with Open and Compare links, a live stage, and a dense matrix view. Every specimen page has a static no-JavaScript fallback with a preview image and description.
- Side-by-side comparison with named scenario presets, subsequent action synchronisation, swap, reset, viewport controls; grid overlay and left accent experiment in an Inspect panel; CSS token export.
- Seven original editorial essays, grouped local search with aliases, catalogue filtering, curated collection rooms, timeline and related-style links.
- Static `sitemap.xml`, `robots.txt` and a useful `404.html`. Regenerate the sitemap with `python3 tools/make_sitemap.py` and the previews with `python3 tools/capture_previews.py` (development tools; the site itself has no build step).
- Documentation for design, goals, architecture, editorial standards, contribution and testing.

## Start here for development

Read `AGENTS.md`, `docs/goals.md`, `docs/design.md`, `docs/architecture.md` and `docs/editorial.md`. The static HTML files are the editable source of truth; there is no generated build output to regenerate. The catalogue metadata in `assets/catalog.js` must be updated when adding or changing pages.

## Boundaries

All application data and newspaper stories are fictional; no real service is contacted. The expanded collection is not an exhaustive design taxonomy. Speculative labels are explicitly identified. No third-party photos are bundled. Giscardpunk uses a locally bundled VT323 terminal face under SIL OFL 1.1; its [licence and provenance](assets/fonts/vt323/README.md) are included. Other styles and the publication retain their existing system typography. Some advanced concepts (additional overlays, full design-token editing, graph and full WCAG audit) remain future enhancements; see `docs/goals.md`.

## Rights

The archive contains original example code, text and graphic plates; third-party sources are linked, not reproduced. A project owner should choose and add an explicit code and content licence before public distribution. External links remain subject to their own terms. The journal essay illustration `assets/journal/scifi-hero.webp` is original artwork created for this edition (provenance in `assets/journal/README.md`).
