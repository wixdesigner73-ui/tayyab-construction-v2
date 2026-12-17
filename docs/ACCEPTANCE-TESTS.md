# Acceptance test results (measured locally, 2026-12-17)

Run against a local gzip static server serving `public_html/` (the production domain was not reachable from the build machine, so tests 2 and 4 on the live URL must be repeated after upload).

| Test | Result |
|---|---|
| 1. JavaScript disabled (headless Edge, JS off) | Home, service, projects, contact pages render fully; FAQ and mobile menu work via `<details>`; no script requests |
| 3. Scripts | Only `<script src="/assets/js/fx.js" defer>` (animation enhancement, no content) plus `application/ld+json`; the audit fails on any other script or JS file |
| 5. Mobile, no JS | 49 pages checked at 360px: no horizontal overflow |
| 6. SEO validation (`tools/audit.mjs`) | 51 pages: unique title/description, canonical, robots, OG, Twitter, one h1, no skipped heading levels, alt/width/height on all images, 6,215 internal refs and 108 sitemap URLs resolve |
| 7. Lighthouse (home, local, default throttling, 3 runs) | Mobile: Perf 97, A11y 100, BP 100, SEO 100; LCP 2.5 s, CLS 0.002, TBT 0–40 ms. Desktop: 100/100/100/100; LCP 0.6 s, CLS 0.019, TBT 0 |

Notes: mobile LCP sits at the 2.5 s boundary under Lighthouse's simulated slow-4G. Real-server numbers will differ; re-run on production. INP was not measured (no JS runs on the pages).
Not tested: live-server behaviour, `mail()` delivery, existing server `.htaccess`.

**Update (animations added):** `assets/js/fx.js` was added at the user's request. Browser test with JS on: all 4 sampled pages animate with no console errors and every hidden element reveals. Lighthouse mobile afterwards varied run to run on this machine (LCP 3.0–3.1 s, perf 74–93, TBT 40–770 ms); the previously committed no-JS version measured the same range on the same day (LCP 3.0–3.1 s, perf 82–93), so the earlier 2.5 s / 97 reading was not reproducible and should be treated as best case. Desktop: perf 99–100, A11y/BP/SEO 100, LCP 0.8 s.
