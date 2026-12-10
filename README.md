# Cyber Threat Landscape Brief

A plain-language, two-page cyber threat brief and a one-page awareness poster (**STAY SAFE ONLINE**) for students and small businesses.

## Contents
- `public/index.html` - Two-page brief. Page 1: introduction and five threats. Page 2: protection methods, recommendations, references.
- `public/poster.html` - One-page awareness poster.
- `public/styles.css` - Shared responsive and print styles.
- `server.js` - Zero-dependency Node static server.
- `scripts/check.js` - Build/test check (files and local links).
- `render.yaml` - Render configuration.

## Run locally
```
npm install
npm run build
npm start
```
Open http://localhost:3000 (brief) and http://localhost:3000/poster (poster).
To get the printed 2-page brief or 1-page poster, use the browser's Print > Save as PDF (A4).

## Deploy on Render
1. Push this repo to GitHub.
2. In Render, choose **New > Web Service** and connect the repo (or use **Blueprint** with `render.yaml`).
3. Build command: `npm install && npm run build`. Start command: `npm start`.
4. No environment variables are required (Render sets `PORT` automatically).

## Sources
CISA, FBI IC3, ENISA and Verizon DBIR. Full links are on page 2 of the brief. Statistics are quoted from those reports for the years stated.
