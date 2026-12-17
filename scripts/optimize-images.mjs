// Converts every image in public/img to WebP and keeps each file under 100,000 bytes (already-compliant WebP files are left untouched).
// Run after adding new photos:  node scripts/optimize-images.mjs
// Also writes src/data/img-meta.json (intrinsic width/height) so <img> tags always carry dimensions.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
const DIR = 'public/img', LIMIT = 100000, MAXW = 1600;
const meta = {};
for (const f of fs.readdirSync(DIR)) {
  const ext = path.extname(f).toLowerCase();
  if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const name = path.basename(f, ext), src = path.join(DIR, f), out = path.join(DIR, name + '.webp');
  const input = fs.readFileSync(src);
  if (ext === '.webp' && input.length <= LIMIT) { const m0 = await sharp(input).metadata(); meta[f] = [m0.width, m0.height]; continue; } // already compliant
  const isLogo = name.startsWith('logo');
  let w = Math.min(isLogo ? 256 : MAXW, (await sharp(input).metadata()).width), q = isLogo ? 92 : 80, buf;
  for (;;) {
    buf = await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6, alphaQuality: 90 }).toBuffer();
    if (buf.length <= LIMIT) break;
    if (q > 46) q -= 6; else { w = Math.round(w * 0.88); q = 70; }
  }
  fs.writeFileSync(out, buf);
  if (ext !== '.webp') fs.unlinkSync(src);
  const m = await sharp(buf).metadata();
  meta[name + '.webp'] = [m.width, m.height];
  console.log(name.padEnd(24), (buf.length / 1024).toFixed(0).padStart(4), 'KB', m.width + 'x' + m.height);
}
fs.writeFileSync('src/data/img-meta.json', JSON.stringify(meta, null, 1));
await sharp('public/img/logo-transparent.webp').resize(64, 64, { fit: 'contain', background: { r: 18, g: 34, b: 59, alpha: 1 } }).png({ compressionLevel: 9, palette: true }).toFile('public/favicon.png');
