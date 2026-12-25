.DEFAULT_GOAL := help

PORT ?= 8000
IMAGE ?= interfaces:local
PYTHON := uv run --locked python
PUBLISH := uv run --locked $(if $(wildcard .env),--env-file .env) python
export PORT IMAGE STYLE NAME

.PHONY: help serve build run down dist generate homepage check test test-browser new-style add-style style-previews style-docs list-styles substack indexnow

help:
	@echo "make test-release                            Audit dist and capture contact sheets (ARGS='--engine firefox')"
	@echo "make serve     Build and watch dist/ at http://localhost:$(PORT) (Compose, foreground)"
	@echo "make run       Build and run the production image (Compose, foreground)"
	@echo "make build     Build the production image ($(IMAGE)) from source"
	@echo "make down      Remove the Compose containers and network"
	@echo "make dist      Generate the static publication in dist/ using uv"
	@echo "make homepage  Rebuild dist/ with the two newest Journal essays and refresh the catalogue"
	@echo "make generate  Refresh dist/ and the committed snapshots (assets/catalog.js + assets/ assembled from src/)"
	@echo "make check     Validate sources and the committed catalogue and specimen snapshots"
	@echo "make test      Run checks and the regression suite"
	@echo 'make indexnow ARGS="--previous ../before/dist"  Preview changed URLs (add --send after deployment)'
	@echo 'make substack ARGS="dark-mode"               Export a journal essay as Substack-ready Markdown (dev-only, no API)'
	@echo 'make new-style STYLE=my-style NAME="My Style"  Create an unpublished design draft'
	@echo 'make style-previews STYLE=my-style             Capture the four app previews'
	@echo 'make style-docs STYLE=my-style                  Regenerate the implementation guide from rendered specs'
	@echo 'make add-style STYLE=my-style                  Register a completed draft and rebuild'
	@echo 'make list-styles                               List registered IDs and draft names'
	@echo 'make test-browser                              Run browser journeys + specimen smoke against dist/ (set CHROME if no chromium/google-chrome on PATH)'
	@echo "Override defaults with PORT=8080 or IMAGE=interfaces:dev. Stop with Ctrl+C."

serve:
	docker compose -f compose.dev.yaml up --build

build:
	docker compose build

run:
	docker compose up --build

down:
	docker compose down

dist:
	$(PUBLISH) tools/build_site.py

homepage: generate

generate:
	$(PUBLISH) tools/build_site.py --update

check:
	$(PYTHON) tools/build_site.py --check

test: check
	$(PYTHON) -m unittest discover -s tests

# Optional: needs development Playwright and a Chrome/Chromium binary (CHROME).
test-browser: dist check
	uv run --locked --with playwright python tests/journeys.py
	uv run --locked --with playwright --with beautifulsoup4 python tests/inline_smoke.py

.PHONY: test-release
test-release: dist check
	uv run --locked --with playwright --with beautifulsoup4 python tests/release.py $(ARGS)

new-style list-styles:
	$(PYTHON) -m tools.style $@

substack:
	$(PYTHON) -m tools.substack_export $(ARGS)

indexnow: dist
	$(PUBLISH) -m tools.indexnow $(ARGS)

style-previews add-style:
	uv run --locked --with playwright python -m tools.style $@

# Optional: needs development Playwright and a Chrome/Chromium binary (CHROME).
# Without STYLE, regenerates every guide; without Playwright the tool falls
# back to stylesheet scraping (run python3 tools/build_style_docs.py directly).
style-docs:
	uv run --locked --with playwright python tools/build_style_docs.py $(STYLE)
