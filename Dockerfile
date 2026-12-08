FROM nginx:stable-alpine

RUN rm -rf /usr/share/nginx/html/*
COPY *.html /usr/share/nginx/html/
COPY README.md AGENTS.md /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY styles/ /usr/share/nginx/html/styles/
COPY journal/ /usr/share/nginx/html/journal/
COPY showroom/ /usr/share/nginx/html/showroom/
COPY docs/ /usr/share/nginx/html/docs/

EXPOSE 80
