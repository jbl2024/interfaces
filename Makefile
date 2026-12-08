.DEFAULT_GOAL := help

PORT ?= 8000
IMAGE ?= interfaces:local
export PORT IMAGE

.PHONY: help serve build run down

help:
	@echo "make run    Build and run Compose in the foreground at http://localhost:$(PORT)"
	@echo "make serve  Alias for make run"
	@echo "make build  Build the Compose image ($(IMAGE))"
	@echo "make down   Remove the Compose containers and network"
	@echo "Override defaults with PORT=8080 or IMAGE=interfaces:dev. Stop with Ctrl+C."

serve: run

build:
	docker compose build

run:
	docker compose up --build

down:
	docker compose down
