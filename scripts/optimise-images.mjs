// Resizes and recompresses every photo under public/assets/images.
//   node scripts/optimise-images.mjs            (run it, or: npm run optimise-images)
// - max 1600 px on the long side, WebP quality 72; steps quality/width down until the file is under 150 KB
//   (never below 1120 px wide / quality 50: a few big photos may stay a little over, and are listed)
// - writes a <name>-800.webp copy (800 px wide) for phones when the photo is wider than 800 px
// - copies each original to ../Altara1-originals-backup2 (outside /public) before touching it
// - skips SVG/PDF/documents, existing -800 files, and files already under the limit; safe to re-run
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMG = path.join(ROOT, 'public/assets/images');
const BACKUP = path.resolve(ROOT, '..', 'Altara1-originals-backup2');
const LIMIT = 150 * 1024;
const MAX = 1600;
const MOBILE = 800;

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'documents') walk(p); }
    else if (/\.(webp|jpe?g|png)$/i.test(e.name) && !/-800\.webp$/i.test(e.name)) files.push(p);
  }
})(IMG);

const encode = (buf, width, q) => sharp(buf).rotate().resize({ width, height: MAX, fit: 'inside', withoutEnlargement: true }).webp({ quality: q, effort: 5 }).toBuffer();
const rows = [['file', 'old_kb', 'new_kb', 'width', 'mobile_800_kb']];
const over = [];
let saved = 0;

for (const f of files) {
  const rel = path.relative(IMG, f).replace(/\\/g, '/');
  const bkp = path.join(BACKUP, rel);
  // always start from the untouched original when a backup exists, so re-runs never compress twice
  const src = fs.readFileSync(fs.existsSync(bkp) ? bkp : f);
  const meta = await sharp(src).metadata();
  const oldKb = Math.round(src.length / 1024);
  let out = src, newW = meta.width;

  if (src.length > LIMIT || meta.width > MAX || meta.height > MAX) {
    const bk = path.join(BACKUP, rel);
    if (!fs.existsSync(bk)) { fs.mkdirSync(path.dirname(bk), { recursive: true }); fs.copyFileSync(f, bk); }
    let width = Math.min(meta.width, MAX), q = 72, best = await encode(src, width, q);
    for (const [w, qq] of [[MAX, 66], [MAX, 60], [1440, 60], [1280, 60], [1280, 55], [1280, 50], [1120, 55], [1120, 50]]) {
      if (best.length <= LIMIT) break;
      width = Math.min(meta.width, w); q = qq; best = await encode(src, width, q);
    }
    if (best.length < src.length || meta.width > MAX) { out = best; newW = (await sharp(best).metadata()).width; }
  }
  const target = f.replace(/\.(jpe?g|png)$/i, '.webp');
  if (out !== src || target !== f || fs.existsSync(bkp)) {
    fs.writeFileSync(target, out);
    if (target !== f) fs.unlinkSync(f);
    saved += src.length - out.length;
  }
  if (out.length > LIMIT) over.push(`${rel} ${Math.round(out.length / 1024)} KB`);

  let mob = '';
  const v = target.replace(/\.webp$/, '-800.webp');
  if (newW > MOBILE && out.length > 40 * 1024) {
    const m = await encode(out, MOBILE, 70);
    if (m.length < out.length) { fs.writeFileSync(v, m); mob = Math.round(m.length / 1024); }
  }
  rows.push([rel, oldKb, Math.round(out.length / 1024), newW, mob]);
}
fs.writeFileSync(path.join(ROOT, 'scripts/optimise-report.csv'), rows.map((r) => r.join(',').replace(/(^|,)([^,]*\s[^,]*)(?=,)/, '$1"$2"')).join('\n') + '\n');
console.log(`${files.length} images checked, ${(saved / 1048576).toFixed(1)} MB saved. Backups: ${BACKUP}`);
console.log(over.length ? `Still over 150 KB:\n${over.join('\n')}` : 'Every image is under 150 KB.');
