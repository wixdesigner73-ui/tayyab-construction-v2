// Static site generation + SEO files. Runs after the client and SSR builds:
//  - renders every route's React tree to real HTML and writes it into the page shell
//  - writes <title>, description, robots, canonical, Open Graph, Twitter and JSON-LD per page
//  - generates sitemap_index.xml plus separate sitemaps (pages, services, projects, blogs, images) and robots.txt
// Everything is regenerated on each build, so sitemaps always match the pages that actually exist.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { PAGES, BASE, BRAND, serviceTitle, clipDesc } from '../src/data/meta.mjs';

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const services = JSON.parse(fs.readFileSync('src/data/services.json', 'utf8'));
const tpl = fs.readFileSync('dist/index.html', 'utf8');
const basePath = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const today = new Date().toISOString().slice(0, 10);
const imgPath = (src) => (basePath && src.startsWith(basePath + '/') ? src.slice(basePath.length) : src);

const routes = { ...PAGES };
for (const s of services) if (s.path !== '/our-services/') routes[s.path] = { title: serviceTitle(s), desc: clipDesc(s.desc) };

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const imagesOf = (html) => {
  const seen = new Set(), list = [];
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const a = attrs(m[0]);
    if (!a.src || !a.src.includes('/img/') || seen.has(a.src)) continue;
    seen.add(a.src); list.push({ src: imgPath(a.src), alt: a.alt || '', w: a.width, h: a.height, hero: /\b(phero-bg|hero-bg)\b/.test(a.class || '') });
  }
  return list;
};
const KINDS = { pages: [], services: [], projects: [], blogs: [], images: [] };
let n = 0, bytes = 0;

for (const [p, m] of Object.entries(routes)) {
  const { html, ld } = render(p);
  if (html.length < 2000) throw new Error('empty render for ' + p);
  const imgs = imagesOf(html);
  const og = imgs.find((i) => i.hero) || imgs.find((i) => !/\/img\/logo/.test(i.src) && !/crane\.webp/.test(i.src)) || imgs[0];
  const url = BASE + p;
  let h = tpl.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`).replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.desc)}" />`);
  const jsonld = ld.map((j) => `<script type="application/ld+json" data-seo="1">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  const head = [
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en-pk" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(BRAND)}" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:type" content="${p === '/' ? 'website' : 'article'}" />`.replace('article', 'website'),
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.desc)}" />`,
    `<meta property="og:url" content="${url}" />`,
    og && `<meta property="og:image" content="${BASE}${og.src}" />\n<meta property="og:image:secure_url" content="${BASE}${og.src}" />\n<meta property="og:image:type" content="image/webp" />${og.w ? `\n<meta property="og:image:width" content="${og.w}" />\n<meta property="og:image:height" content="${og.h}" />` : ''}\n<meta property="og:image:alt" content="${esc(og.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.desc)}" />`,
    og && `<meta name="twitter:image" content="${BASE}${og.src}" />\n<meta name="twitter:image:alt" content="${esc(og.alt)}" />`,
    jsonld,
  ].filter(Boolean).join('\n');
  h = h.replace('</head>', `${head}\n</head>`).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (p !== '/') { const dir = path.join('dist', p); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), h); } else fs.writeFileSync('dist/index.html', h);
  n++; bytes += h.length;

  const kind = p.startsWith('/our-services/') ? 'services' : p.startsWith('/projects/') ? 'projects' : p.startsWith('/blogs/') ? 'blogs' : 'pages';
  const pri = p === '/' ? '1.0' : kind === 'services' ? (p.split('/').filter(Boolean).length <= 2 ? '0.8' : '0.7') : ['/legal', '/privacy-policy/', '/terms-and-conditions/', '/license-and-certificates/'].includes(p) ? '0.3' : '0.6';
  KINDS[kind].push({ loc: url, pri, freq: p === '/' ? 'weekly' : 'monthly' });
  if (imgs.length) KINDS.images.push({ loc: url, imgs });
}

// 404 shell: not indexable
{ const nf = render('/__not-found__'); fs.writeFileSync('dist/404.html', tpl.replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | ' + BRAND + '</title>').replace('</head>', '<meta name="robots" content="noindex, follow" />\n</head>').replace('<div id="root"></div>', () => '<div id="root">' + nf.html + '</div>')); }

// sitemaps
const head = '<?xml version="1.0" encoding="UTF-8"?>\n';
const urlset = (items) => `${head}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.map((i) => `  <url><loc>${esc(i.loc)}</loc><lastmod>${today}</lastmod><changefreq>${i.freq}</changefreq><priority>${i.pri}</priority></url>`).join('\n')}\n</urlset>\n`;
const files = {};
// blogs: the blog index (individual articles will be listed here automatically once they have their own routes)
files['sitemap-pages.xml'] = urlset(KINDS.pages);
files['sitemap-services.xml'] = urlset(KINDS.services);
files['sitemap-projects.xml'] = urlset(KINDS.projects);
files['sitemap-blogs.xml'] = urlset(KINDS.blogs);
files['sitemap-images.xml'] = `${head}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${KINDS.images.map((e) => `  <url><loc>${esc(e.loc)}</loc>\n${e.imgs.map((i) => `    <image:image><image:loc>${esc(BASE + i.src)}</image:loc>${i.alt ? `<image:title>${esc(i.alt)}</image:title><image:caption>${esc(i.alt)}</image:caption>` : ''}</image:image>`).join('\n')}\n  </url>`).join('\n')}\n</urlset>\n`;
files['sitemap_index.xml'] = `${head}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(files).map((f) => `  <sitemap><loc>${BASE}/${f}</loc><lastmod>${today}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>\n`;
for (const [f, c] of Object.entries(files)) fs.writeFileSync(path.join('dist', f), c);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: ${basePath}/404.html\n\nSitemap: ${BASE}/sitemap_index.xml\n`);

fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerendered', n, 'routes | avg', Math.round(bytes / n / 1024), 'KB | sitemaps:', Object.keys(files).join(', '));
