// Zero-dependency acceptance audit for the static site. Usage: node tools/audit.mjs [public_html]
// Checks: no JavaScript, complete HTML, SEO tags, headings, links, anchors, images, sitemaps, robots.
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(process.argv[2] || 'public_html');
const SITE = 'https://tayyabconstructioncompany.com';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(ROOT).map((f) => f.replace(/\\/g, '/'));
const rel = (f) => f.slice(ROOT.length).replace(/\\/g, '/');
const fileSet = new Set(files.map(rel));
const htmls = files.filter((f) => f.endsWith('.html'));
const problems = [];
const fail = (f, msg) => problems.push(`${rel(f)}: ${msg}`);
const titles = new Map(), descs = new Map();
let imgs = 0, links = 0;

const resolve = (u, from) => {
  u = u.split('#')[0].split('?')[0];
  if (!u) return rel(from);
  if (!u.startsWith('/')) return null;
  return u;
};
const exists = (u) => (u.endsWith('/') ? fileSet.has(u + 'index.html') : fileSet.has(u));
const idsOf = {};
for (const f of htmls) idsOf[rel(f)] = new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const f of htmls) {
  const h = fs.readFileSync(f, 'utf8');
  const isUtility = /404\.html$|thank-you\//.test(f);
  // --- no JavaScript
  for (const m of h.matchAll(/<script\b([^>]*)>/gi)) if (!/type="application\/ld\+json"/i.test(m[1]) && !/^\s*src="\/assets\/js\/fx\.js" defer\s*$/i.test(m[1])) fail(f, 'unexpected <script> (only the deferred /assets/js/fx.js animation file is allowed)');
  if (/<link[^>]+modulepreload/i.test(h)) fail(f, 'modulepreload present');
  if (/\son(click|load|error|mouse\w+|key\w+)=/i.test(h)) fail(f, 'inline event handler');
  if (/id="root"/.test(h)) fail(f, 'React root element present');
  if (/data-(reveal|words|parallax|zoom|slide)/.test(h)) fail(f, 'animation hook attribute left over');
  // --- document basics
  if (!/^<!DOCTYPE html>/i.test(h)) fail(f, 'missing doctype');
  if (!/<html lang="en"/.test(h)) fail(f, 'missing lang');
  const title = (h.match(/<title>([^<]+)<\/title>/) || [])[1];
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) fail(f, 'no title'); else if (title.length > 70) fail(f, `title too long (${title.length})`);
  if (!desc) fail(f, 'no meta description'); else if (desc.length > 170) fail(f, `description too long (${desc.length})`);
  if (!isUtility) {
    if (title) { if (titles.has(title)) fail(f, `duplicate title with ${titles.get(title)}`); titles.set(title, rel(f)); }
    if (desc) { if (descs.has(desc)) fail(f, `duplicate description with ${descs.get(desc)}`); descs.set(desc, rel(f)); }
    const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    const expect = SITE + rel(f).replace(/index\.html$/, '');
    if (canon !== expect) fail(f, `canonical ${canon} != ${expect}`);
    if (!/<meta name="robots" content="index, follow/.test(h)) fail(f, 'robots meta missing/not indexable');
    for (const k of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:site_name']) if (!h.includes(`property="${k}"`)) fail(f, `missing ${k}`);
    for (const k of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) if (!h.includes(`name="${k}"`)) fail(f, `missing ${k}`);
  } else if (!/noindex/.test(h)) fail(f, 'utility page must be noindex');
  // --- JSON-LD parses
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { fail(f, 'invalid JSON-LD'); } }
  // --- structure
  const hs = [...h.matchAll(/<h([1-6])\b/g)].map((m) => +m[1]);
  if (hs.filter((x) => x === 1).length !== 1) fail(f, `h1 count = ${hs.filter((x) => x === 1).length}`);
  for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) { fail(f, `heading skips h${hs[i - 1]} -> h${hs[i]}`); break; }
  for (const t of ['<main', '<header', '<nav', '<footer']) if (!h.includes(t)) fail(f, `missing ${t}>`);
  if (h.length < 3000) fail(f, 'suspiciously small HTML');
  // --- images
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    imgs++;
    if (!/\salt="[^"]+"/.test(m[0])) fail(f, 'img without alt: ' + m[0].slice(0, 80));
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0])) fail(f, 'img without width/height');
  }
  // --- links / assets
  for (const m of h.matchAll(/\b(?:href|src|action)="([^"]*)"/g)) {
    let u = m[1]; if (!u || /^(mailto:|tel:|https?:)/.test(u)) { if (/^https?:\/\/(?!tayyabconstructioncompany\.com|api\.whatsapp\.com)/.test(u)) fail(f, 'unexpected external URL ' + u); continue; }
    links++; const [p, hash] = u.split('#'); const r = resolve(u, f);
    if (r === null) { fail(f, 'relative URL ' + u); continue; }
    const target = r === rel(f) ? rel(f) : r;
    if (!exists(target) && !/send\.php$/.test(target)) fail(f, `broken link ${u}`);
    else if (hash && !(idsOf[target.endsWith('/') ? target + 'index.html' : target] || new Set()).has(hash)) fail(f, `missing anchor #${hash} on ${target}`);
    if (p && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) fail(f, `link without trailing slash would redirect: ${u}`);
  }
  for (const m of h.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(/\s+/)[0]; if (u && !fileSet.has(u)) fail(f, `missing srcset file ${u}`); }
}
// --- images on disk
for (const f of files.filter((x) => /\.(webp|avif|png)$/.test(x))) if (fs.statSync(f).size > 100 * 1024 && !/favicon/.test(f)) fail(f, `image over 100KB (${(fs.statSync(f).size / 1024).toFixed(0)}KB)`);
if (files.some((f) => /\.(js|mjs|jsx|map)$/.test(f) && !/assets\/js\/fx\.js$/.test(f.split(path.sep).join('/')))) fail(ROOT + '/', 'JavaScript file present: ' + files.filter((f) => /\.(js|mjs|jsx|map)$/.test(f) && !/assets\/js\/fx\.js$/.test(f.split(path.sep).join('/'))).map(rel).join(', '));
// --- sitemaps / robots
const robots = fileSet.has('/robots.txt') ? fs.readFileSync(ROOT + '/robots.txt', 'utf8') : '';
if (!/Sitemap: https:\/\/tayyabconstructioncompany\.com\/sitemap_index\.xml/.test(robots)) fail(ROOT + '/robots.txt', 'robots.txt does not reference the sitemap index');
let sitemapUrls = 0;
for (const sm of files.filter((f) => /sitemap[-_a-z]*\.xml$/.test(f))) {
  const x = fs.readFileSync(sm, 'utf8');
  if (!x.startsWith('<?xml')) fail(sm, 'not XML');
  for (const m of x.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1]; if (!u.startsWith(SITE)) { fail(sm, 'foreign host ' + u); continue; }
    const p = u.slice(SITE.length); sitemapUrls++;
    if (!exists(p) && !fileSet.has(p)) fail(sm, `sitemap URL has no file: ${p}`);
  }
}
for (const need of ['/sitemap_index.xml', '/sitemap.xml', '/.htaccess', '/404.html', '/robots.txt', '/assets/css/style.css', '/contact-us/send.php']) if (!fileSet.has(need)) fail(ROOT + need, 'required file missing');

console.log(`pages: ${htmls.length}  images: ${imgs}  internal refs checked: ${links}  sitemap URLs: ${sitemapUrls}`);
if (problems.length) { console.log(`\n${problems.length} PROBLEM(S):`); console.log([...new Set(problems)].slice(0, 60).join('\n')); process.exit(1); }
console.log('AUDIT PASSED: no content scripts (only the animation file), no broken links, SEO tags complete.');
