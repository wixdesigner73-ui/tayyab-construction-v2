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

## Deploy to your own server (after cloning)

```
git clone https://github.com/wixdesigner73-ui/tayyab-construction-v2.git
cd tayyab-construction-v2
cp .env.example .env        # set VITE_SITE_URL to the live domain
npm ci
npm run build               # -> dist/ (49 fully rendered HTML pages + sitemaps + robots.txt)
```

Upload the **contents of `dist/`** to the web root of the server (it is plain static HTML/CSS/JS/images, no Node needed on the server).

- Apache / cPanel: `dist/.htaccess` is included (HTTPS, caching, compression, real 404 page).
- Nginx: see `deploy/nginx.conf`.
- Netlify / Vercel / Cloudflare Pages: build command `npm run build`, publish directory `dist`, env var `VITE_SITE_URL`.
- After going live, submit `https://<your-domain>/sitemap_index.xml` in Google Search Console and Bing Webmaster Tools.

Always link to pages with a trailing slash (`/about-us/`); every page is a folder with its own `index.html`, so the server answers 200 with no redirects.

## GitHub Pages

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (it sets `BASE_PATH` and `VITE_SITE_URL` for the project-site address). For a custom domain at the root, remove `BASE_PATH` there and set `VITE_SITE_URL` to the domain.
