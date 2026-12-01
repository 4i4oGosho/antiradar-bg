#!/bin/sh
# Copies the web app (repo root) into native/www and bundles MapLibre locally.
set -e
cd "$(dirname "$0")"
rm -rf www && mkdir -p www/lib www/snd
cp ../index.html ../app.js ../app.css ../zones.json ../manifest.webmanifest www/
cp -r ../icons www/
cp sounds/*.wav www/snd/
echo "www ready"
