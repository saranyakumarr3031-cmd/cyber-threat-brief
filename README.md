# Cyber Threat Landscape Brief

A responsive, two-page cyber threat brief and one-page cybersecurity awareness poster for students and small businesses.

## Project files
- `public/index.html` — two-page brief with five common threats, protection methods, India reporting details and references.
- `public/poster.html` — cybersecurity awareness poster.
- `public/styles.css` — responsive dark-tech visual design and A4 print styles.
- `server.js` — lightweight Node.js web server (no third-party dependencies).
- `scripts/check.js` — basic build validation.
- `render.yaml` — Render deployment configuration.

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3000` for the brief and `http://localhost:3000/poster` for the poster.

## Deploy on Render
1. Push the complete project folder to a GitHub repository.
2. In Render, select **New + → Blueprint** and connect that repository. Render reads `render.yaml` automatically.
3. Confirm the service settings and deploy. The site uses Render's `PORT` automatically.

You can also create a **Web Service** manually with build command `npm install && npm run build` and start command `npm start`.

## India cybercrime reporting
Call **1930** immediately for financial cyber fraud, and report at https://cybercrime.gov.in.

## Sources
The brief includes links to reports and advisories from FBI IC3, Verizon DBIR, CISA, ENISA, the US Department of Justice, US FTC, UK ICO, New York DFS, NPR and the Government of India. See the references on page 2.
