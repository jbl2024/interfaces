FROM nginx:stable-alpine

RUN rm -rf /usr/share/nginx/html/*
COPY *.html /usr/share/nginx/html/
COPY README.md AGENTS.md /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY styles/ /usr/share/nginx/html/styles/
COPY journal/ /usr/share/nginx/html/journal/
COPY showroom/ /usr/share/nginx/html/showroom/
COPY docs/ /usr/share/nginx/html/docs/

COPY sitemap.xml robots.txt /usr/share/nginx/html/
RUN chmod 0644 /usr/share/nginx/html/sitemap.xml /usr/share/nginx/html/robots.txt

COPY nginx/gzip.conf /etc/nginx/conf.d/gzip.conf

EXPOSE 80
