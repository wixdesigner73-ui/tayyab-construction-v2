# Acceptance test results (measured locally, 2026-12-17)

Run against a local gzip static server serving `public_html/` (the production domain was not reachable from the build machine, so tests 2 and 4 on the live URL must be repeated after upload).

| Test | Result |
|---|---|
| 1. JavaScript disabled (headless Edge, JS off) | Home, service, projects, contact pages render fully; FAQ and mobile menu work via `<details>`; no script requests |
| 3. No script elements / JS files | 0 `<script>` other than `application/ld+json`; 0 `.js` files (`tools/audit.mjs`) |
| 5. Mobile, no JS | 49 pages checked at 360px: no horizontal overflow |
| 6. SEO validation (`tools/audit.mjs`) | 51 pages: unique title/description, canonical, robots, OG, Twitter, one h1, no skipped heading levels, alt/width/height on all images, 6,215 internal refs and 108 sitemap URLs resolve |
| 7. Lighthouse (home, local, default throttling, 3 runs) | Mobile: Perf 97, A11y 100, BP 100, SEO 100; LCP 2.5 s, CLS 0.002, TBT 0–40 ms. Desktop: 100/100/100/100; LCP 0.6 s, CLS 0.019, TBT 0 |

Notes: mobile LCP sits at the 2.5 s boundary under Lighthouse's simulated slow-4G. Real-server numbers will differ; re-run on production. INP was not measured (no JS runs on the pages).
Not tested: live-server behaviour, `mail()` delivery, existing server `.htaccess`.
