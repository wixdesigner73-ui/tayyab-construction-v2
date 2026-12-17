# Tayyab Construction Company — static website

Pure HTML5 + CSS3. No JavaScript, no framework, no build step in production. Every page is a physical `index.html`.

- `public_html/` — the only folder that goes on the server (cPanel document root).
- `css-source/style.css` — readable (unminified) copy of the stylesheet.
- `tools/audit.mjs` — zero-dependency acceptance audit: `node tools/audit.mjs public_html`.
- `docs/DEPLOYMENT.md` — cPanel deployment steps. `docs/ACCEPTANCE-TESTS.md` — test results.

The previous React/Vite version is preserved in git tag `react-spa-final`.
Production domain: https://tayyabconstructioncompany.com/
