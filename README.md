# Antiradar BG

Speed-camera alerts for every road in Bulgaria. It runs as an installable web app (PWA) on Android and iPhone.

- Downloads all speed, average-speed and red-light cameras in Bulgaria from OpenStreetMap, and refreshes them weekly
- Warns you about 2 minutes before a camera based on your current speed (you can pick 1, 2 or 3 min), then again at 300 m
- Says "slow down" if you're over the limit, and tracks your average speed inside average-speed zones
- Only warns about cameras ahead of you and facing your direction
- Report a camera or a mobile radar with "+ Camera", and share your list with friends
- Has a demo drive so you can test the alerts at home

## Install
1. Host this folder on any HTTPS site. Netlify Drop is the easiest: drag the folder onto app.netlify.com/drop. GitHub Pages works too.
2. Open the link on your phone.
   - Android (Chrome): menu ⋮ → "Install app" / "Add to Home screen"
   - iPhone (Safari): Share → "Add to Home Screen"
3. Open it from the home screen, allow Location, and tap Start. Keep it open on screen while you drive.

Camera data © OpenStreetMap contributors (ODbL).
