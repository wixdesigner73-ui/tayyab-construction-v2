// Static site generation: renders every route's React tree to real HTML (content, headings, links, images),
// writes it into the page shell with correct <title>, description, canonical, OG tags and JSON-LD,
// and emits 404.html. The client then hydrates this HTML.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { PAGES, BASE, BRAND } from '../src/data/meta.mjs';
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const services = JSON.parse(fs.readFileSync('src/data/services.json', 'utf8'));
const tpl = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const routes = { ...PAGES };
for (const s of services) if (s.path !== '/our-services/') routes[s.path] = { title: `${s.seoTitle.replace(/\s*[|–-]\s*Tayyab Construction Company.*$/i, '')} | ${BRAND}`, desc: s.desc };
let n = 0, bytes = 0;
for (const [p, m] of Object.entries(routes)) {
  const { html, ld } = render(p);
  if (html.length < 2000) throw new Error('empty render for ' + p);
  let h = tpl.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`).replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.desc)}" />`);
  const jsonld = ld.map((j) => `<script type="application/ld+json" data-seo="1">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  h = h.replace('</head>', `<link rel="canonical" href="${BASE}${p}" />\n<meta property="og:title" content="${esc(m.title)}" />\n<meta property="og:description" content="${esc(m.desc)}" />\n<meta property="og:type" content="website" />\n<meta property="og:site_name" content="${esc(BRAND)}" />\n<meta property="og:url" content="${BASE}${p}" />\n<meta property="og:image" content="${BASE}/img/project-villa.webp" />\n<meta name="twitter:card" content="summary_large_image" />\n${jsonld}\n</head>`);
  h = h.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (p !== '/') { const dir = path.join('dist', p); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), h); } else fs.writeFileSync('dist/index.html', h);
  n++; bytes += h.length;
}
fs.writeFileSync('dist/404.html', tpl);
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerendered', n, 'routes with full HTML, avg', Math.round(bytes / n / 1024), 'KB');
