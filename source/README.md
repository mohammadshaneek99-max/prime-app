# Prime Cinemas app — source

The app is a single HTML page built from these sources and served from GitHub Pages.
The iOS app (Capacitor, TestFlight) loads https://mohammadshaneek99-max.github.io/prime-app/ live,
so any change pushed to `www/` reaches the TestFlight app without a new build.

## Build and deploy
```
cd source && npm ci
python3 app2/build.py                       # -> app2/Prime-Cinemas-App-v2.html
cp app2/Prime-Cinemas-App-v2.html ../www/app.html && date +%s > ../www/version.txt && rm -rf ../www/a ../www/g && cp -r app2/a ../www/a && cp -r app2/g ../www/g
cd .. && git add -A && git commit -m "..." && git push   # Pages redeploys in ~1 min
```
Edit `app2/index.src.html` (markup + CSS) and `app2/main.js` (logic). Images: `app2/img2`, `app/img`, `demo2`.
Journey photos are served from `www/j/` (referenced as `j/...`).
