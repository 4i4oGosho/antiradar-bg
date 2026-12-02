#!/bin/sh
# Copies the web app (repo root) into native/www and bundles MapLibre + fonts locally.
set -e
cd "$(dirname "$0")"
rm -rf www && mkdir -p www/lib www/snd
cp ../index.html ../app.js ../app.css ../zones.json ../manifest.webmanifest www/
cp -r ../icons ../fonts www/
cp node_modules/maplibre-gl/dist/maplibre-gl.js node_modules/maplibre-gl/dist/maplibre-gl.css www/lib/
cp sounds/*.wav www/snd/
sed -i 's#https://unpkg.com/maplibre-gl@5.24.1/dist/#lib/#g' www/index.html
grep -q 'lib/maplibre-gl.js' www/index.html
echo "www ready"
