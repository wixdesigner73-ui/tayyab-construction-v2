import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new', args: ['--no-sandbox'] });
let p = await b.newPage(); await p.setViewport({ width: 1440, height: 800 });
await p.goto('http://localhost:4180/', { waitUntil: 'networkidle0' });
const link = await p.$$('.nav-item > a'); await link[1].hover(); await new Promise(r => setTimeout(r, 500));
const vis = () => p.evaluate(() => getComputedStyle(document.querySelectorAll('.nav-item .sub')[1]).visibility);
console.log('open before click:', await vis());
const items = await p.$$('.nav-item:nth-of-type(2) .sub a'); await items[3].click(); await new Promise(r => setTimeout(r, 1800));
console.log('url', p.url(), '| menu after click:', await vis());
await p.screenshot({ path: '../_s2/n.png' });
await p.mouse.move(700, 500); await new Promise(r => setTimeout(r, 300)); await (await p.$$('.nav-item > a'))[1].hover(); await new Promise(r => setTimeout(r, 400)); console.log('reopen:', await vis());
p = await b.newPage(); await p.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true });
await p.goto('http://localhost:4180/', { waitUntil: 'networkidle0' });
console.log('mobile sw', await p.evaluate(() => document.documentElement.scrollWidth));
let i = 0; for (const y of [0, 900, 2600, 4300]) { await p.evaluate((y) => scrollTo(0, y), y); await new Promise(r => setTimeout(r, 1500)); await p.screenshot({ path: `../_s2/mm${i++}.png` }); }
const routes = [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
await p.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true }); let bad = 0;
for (const r of routes) { await p.goto('http://localhost:4180' + r, { waitUntil: 'load' }); await new Promise((r) => setTimeout(r, 250)); const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > 361) { bad++; console.log('overflow', r, sw); } }
console.log('routes', routes.length, 'overflow', bad);
await b.close();
