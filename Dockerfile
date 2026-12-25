FROM python:3.13-alpine AS builder
COPY --from=ghcr.io/astral-sh/uv:0.11.6 /uv /usr/local/bin/uv
ENV UV_PROJECT_ENVIRONMENT=/opt/venv PATH="/opt/venv/bin:$PATH" PYTHONDONTWRITEBYTECODE=1
WORKDIR /site
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project

FROM builder AS publication
COPY . .
RUN python tools/build_site.py

FROM nginx:stable-alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=publication /site/dist/ /usr/share/nginx/html/
COPY nginx/ /etc/nginx/conf.d/
COPY --chmod=755 tools/verification.sh /docker-entrypoint.d/40-verification.sh
EXPOSE 80
