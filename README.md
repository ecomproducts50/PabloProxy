# Pablo Prox

Node server that hosts the Pablo Prox page with Ultraviolet, Epoxy, and a Wisp tunnel.

Run locally: `npm install && npm start`, then open http://localhost:8080 in a Chromium browser.

Railway: push this folder to a GitHub repo, create a new project from the repo, and deploy. Railway sets PORT for you.
Render: push to GitHub, create a Web Service from the repo (Build: `npm install`, Start: `npm start`), or use render.yaml.

The page needs HTTPS (or localhost) for the service worker, which both hosts provide.
