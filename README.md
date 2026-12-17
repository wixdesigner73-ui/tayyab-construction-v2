# Tayyab Construction Company — Website v2

Builtup-style layout (navy / ice-blue / green, Manrope + DM Sans). Page URLs match the existing tayyabconstructioncompany.com site.

- React 19 + Vite + react-router with **static site generation**: `npm run build` renders every route to real HTML (headings, text, links, images, JSON-LD) and the browser hydrates it. JavaScript is used only for animation and interaction.
- Per-page `<title>`, description, robots, canonical, hreflang, Open Graph and Twitter tags are written at build time (`scripts/prerender.mjs`; titles and descriptions live in `src/data/meta.mjs`).
- **Sitemaps** are regenerated on every build into `dist/`: `sitemap_index.xml` (root) → `sitemap-pages.xml`, `sitemap-services.xml`, `sitemap-projects.xml`, `sitemap-blogs.xml`, `sitemap-images.xml`. `robots.txt` is generated with it.
- **Images**: all WebP, each ≤ 100 KB, served from `public/img`. After adding photos run `node scripts/optimize-images.mjs` (converts, compresses, writes `src/data/img-meta.json`), then add descriptive alt text in `src/data/alt.js`. Use the `Pic` component so alt text and width/height are always present.
- **Fonts** are self-hosted in `public/fonts`.
- Contextual internal links are added automatically by `src/components/Linked.jsx` from the service catalogue.
- Content: `src/data/site.js`, `src/data/services.json`. Public URL: set `VITE_SITE_URL` in `.github/workflows/deploy.yml` (canonicals, sitemaps and OG tags use it); change it to the custom domain once DNS is connected. The site works with JavaScript disabled: navigation, the mobile menu, FAQ answers and stats are plain HTML and CSS.

```
npm install
npm run dev
npm run build      # outputs dist/ (deploy this folder)
```

Deploy: GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on every push to `main`. For a custom domain served from the root, remove `BASE_PATH` from that workflow.
