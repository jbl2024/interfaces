#!/bin/sh
# Run before nginx starts. Keep the image independent of the deployment.
set -eu
cd /usr/share/nginx/html

google=${GOOGLE_SITE_VERIFICATION:-}
key=${INDEXNOW_KEY:-}
case "$google" in
    *[!A-Za-z0-9_-]*) echo 'Invalid GOOGLE_SITE_VERIFICATION' >&2; exit 1 ;;
esac
if [ -n "$key" ]; then
    case "$key" in
        *[!a-f0-9]*) echo 'Invalid INDEXNOW_KEY' >&2; exit 1 ;;
    esac
    [ "${#key}" = 32 ] || { echo 'Invalid INDEXNOW_KEY length' >&2; exit 1; }
    printf '%s' "$key" > "./$key.txt"
fi

if [ -n "$google" ]; then
    # A container restart must not duplicate the tag.
    sed -i '/<meta name="google-site-verification"/d
        /<meta charset="utf-8">/a <meta name="google-site-verification" content="'"$google"'" />' index.html
fi
