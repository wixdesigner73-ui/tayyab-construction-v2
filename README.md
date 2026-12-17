# Tayyab Construction Company — static website

Pure HTML5 + CSS3. Every page is a physical `index.html` with all content, SEO, links, forms, menu and FAQ in the HTML. No framework, no build step. A single small deferred file, `assets/js/fx.js`, adds animations only (scroll reveals, word-by-word headings, count-up stats, parallax, cursor, magnetic buttons); with JS off the site is complete and identical, just without motion.

- `public_html/` — the only folder that goes on the server (cPanel document root).
- `css-source/style.css` — readable (unminified) copy of the stylesheet.
- `tools/audit.mjs` — zero-dependency acceptance audit: `node tools/audit.mjs public_html`.
- `docs/DEPLOYMENT.md` — cPanel deployment steps. `docs/ACCEPTANCE-TESTS.md` — test results.

The previous React/Vite version is preserved in git tag `react-spa-final`.
Production domain: https://tayyabconstructioncompany.com/
