// One-off: renames images with spaces / camera codes to lowercase-hyphenated names and rewrites every reference.
// Usage: node scripts/rename-images.mjs [--dry]
// Also writes update-image-paths.sql (for the D1 database: review it, then run it yourself).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const IMG = path.join(ROOT, 'public/assets/images');
const dry = process.argv.includes('--dry');

// Hand-picked descriptive names (the camera-coded files, plus the ones named in the brief).
const named = {
  'image/3FA5DDFB-03FE-4521-A66C-303533FFFD96.webp': 'cham-dance-festival-ground.webp',
  'image/421CFA6A-D7A0-4E98-A80A-67671A7ABFBE.webp': 'cham-dancers-yellow-costumes.webp',
  'image/A80EBBF4-3C5B-47A3-9583-512173EE2EFE.webp': 'cham-dancer-yellow-mask.webp',
  'image/Ben-Richards-Tourism-Bhutan-049.webp': 'monastery-on-hillside.webp',
  'image/DD0DD3DC-AED7-4D26-B432-E3DCC0AFA3EA.webp': 'cham-dance-festival-arena.webp',
  'image/FCDEEF70-22C4-469D-B937-1904D537AC19.webp': 'festival-dancers-teal-floor.webp',
  'image/DSC00463.webp': 'highland-festival-venue-snow-peaks.webp',
  'image/DSC00561.webp': 'festival-visitors-masked-dancer.webp',
  'image/DSC00702.webp': 'woman-in-traditional-highland-dress.webp',
  'image/DSC01367.webp': 'highland-festival-ground-mountains.webp',
  'image/LLL02736.webp': 'highland-festival-photographers.webp',
  'image/LLL02796.webp': 'highland-festival-dancers-snow-peaks.webp',
  'image/LLL03236.webp': 'highland-festival-village-tents.webp',
  'image/LLL03302.webp': 'highland-festival-yak-parade.webp',
  'image/LLL03327.webp': 'yak-and-herder-highland-festival.webp',
  'image/LLL03360.webp': 'yak-herder-festival-ground.webp',
  'image/LLL03397.webp': 'yak-rider-boy-highland-festival.webp',
  'image/LLL03486.webp': 'yak-rider-closeup.webp',
  'image/LLL05035.webp': 'highland-pasture-mountains.webp',
  'image/LLL05083.webp': 'highland-prayer-flags-peak.webp',
  'image/LLL05108.webp': 'highland-festival-crowd-dancing.webp',
  'image/LLL05202.webp': 'yak-and-herder-snow-mountains.webp',
  'image/LLL05267.webp': 'highland-festival-gathering-tents.webp',
  'image/LLL05315.webp': 'child-in-traditional-gho.webp',
  'image/LLL05865.webp': 'young-monk-red-robe.webp',
  'image/LLL06030.webp': 'highland-women-seated-festival.webp',
  'image/LLL06671.webp': 'yak-rider-highland-pasture.webp',
  'image/LLL07249.webp': 'resting-yak-festival.webp',
  'image/LLL08134.webp': 'yaks-and-herders-snow-peaks.webp',
  'image/RAFTING4.webp': 'river-rafting-below-dzong.webp',
  'image/Untitled-1.webp': 'motorcycle-yak-herd-road.webp',
  'image/Untitled-2.webp': 'aerial-village-river-valley.webp',
  'image/WattBryan-20170720-1254p50.webp': 'women-farmers-group.webp',
  'image/WattBryan-20180929-3791.webp': 'villagers-sorting-harvest.webp',
  'image/WattBryan-20180930-4997.webp': 'farmer-holding-harvest.webp',
  'image/WattBryan-20181005-9868.webp': 'temple-eaves-valley-view.webp',
  'image/WattBryan-20181005-9971.webp': 'community-tree-planting.webp',
  'image/_MG_3663-Enhanced-NR-Edit.webp': 'horse-rider-misty-valley.webp',
  'image/_MG_5946-Enhanced-NR-Edit.webp': 'dzong-courtyard-cham-dancers.webp',
  'image/_MG_6172-Enhanced-NR-Edit.webp': 'cham-dancer-with-drum.webp',
  'image/_MG_6371-Enhanced-NR-Edit.webp': 'cham-dance-dzong-courtyard.webp',
  'image/_MG_9934-Enhanced-NR-Edit.webp': 'young-monk-prayer-hall.webp',
  'image/_SCH1460.webp': 'monastery-forested-hill.webp',
  'image/_SCH1635.webp': 'monks-group-portrait.webp',
  'image/_SCH5631.webp': 'hands-holding-incense.webp',
  'image/_SCH5872.webp': 'incense-burner-altar.webp',
  'image/image00005.webp': 'cham-dancer-colourful-brocade.webp',
  'image/image00010.webp': 'cham-dancers-umbrellas-rain.webp',
  'image/Thimphu festival header2.webp': 'thimphu-tshechu-festival.webp',
  'image/punakha dzong.webp': 'punakha-dzong.webp',
  'image/bycycle.webp': 'cycling-in-bhutan.webp',
  'home/bycycle.webp': 'cycling-in-bhutan.webp',
  'home/guide-assocation-of-bhutan.webp': 'guide-association-of-bhutan.webp',
  'home/lll03360.webp': 'yak-herder-festival-ground.webp',
};

const slug = (n) => {
  const ext = path.extname(n);
  let b = n.slice(0, -ext.length)
    .replace(/By Leewang Tobgay, President, The Badgers Motorcycle Club/i, 'badgers motorcycle club')
    .replace(/^By Marcus Westberg/i, 'marcus westberg');
  b = b.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return b + ext.toLowerCase();
};

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'documents') walk(p); } else files.push(p);
  }
})(IMG);

const plan = []; // {dir, from, to}
const taken = new Set(files.map((f) => path.relative(IMG, f).replace(/\\/g, '/').toLowerCase()));
for (const f of files) {
  const rel = path.relative(IMG, f).replace(/\\/g, '/');
  const dir = path.dirname(rel);
  const base = path.basename(rel);
  if (/\.svg$/i.test(base)) continue;
  let to = named[rel] ?? (/[^a-z0-9.\-]/.test(base) ? slug(base) : base);
  if (to === base) continue;
  let n = 2, cand = to;
  while (taken.has((dir + '/' + cand).toLowerCase()) && (dir + '/' + cand).toLowerCase() !== rel.toLowerCase()) {
    cand = to.replace(/(\.[a-z]+)$/, `-${n++}$1`);
  }
  to = cand;
  taken.add((dir + '/' + to).toLowerCase());
  plan.push({ dir, from: base, to });
}
console.log(`${plan.length} files to rename`);
if (dry) { for (const p of plan.slice(0, 400)) console.log(`${p.dir}/${p.from} -> ${p.to}`); process.exit(0); }

// 1. rename on disk (git mv keeps history)
import { execFileSync } from 'node:child_process';
for (const p of plan) {
  const a = path.join(IMG, p.dir, p.from), t = a + '.renaming';
  execFileSync('git', ['mv', a, t], { cwd: ROOT });
  execFileSync('git', ['mv', t, path.join(IMG, p.dir, p.to)], { cwd: ROOT });
}

// 2. rewrite references
const variants = (dir, name) => {
  const raw = `/assets/images/${dir}/${name}`;
  const enc = raw.split('/').map((s) => encodeURIComponent(s)).join('/');
  return [...new Set([raw, raw.replace(/ /g, '%20'), enc])];
};
const textFiles = [];
const roots = ['src', 'public', '.'];
(function walk(d, top) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (['node_modules', 'dist', '.git', '.astro', '.wrangler', '.claude', 'docs', 'static-preview', 'assets', 'migrations', 'scripts'].includes(e.name)) continue;
      if (top && !['src', 'public'].includes(e.name)) continue;
      walk(p, false);
    } else if (/\.(astro|ts|js|css|html|sql|md|json|txt|xml)$/i.test(e.name) && !/^package(-lock)?\.json$/.test(e.name)) textFiles.push(p);
  }
})(ROOT, true);
const changed = new Map();
for (const f of textFiles) {
  let s = fs.readFileSync(f, 'utf8'), o = s;
  for (const p of plan) for (const v of variants(p.dir, p.from)) {
    if (s.includes(v)) s = s.split(v).join(`/assets/images/${p.dir}/${p.to}`);
  }
  if (s !== o) { fs.writeFileSync(f, s); changed.set(path.relative(ROOT, f), 1); }
}
console.log('files rewritten:\n' + [...changed.keys()].join('\n'));

// 3. SQL for the database
const cols = [['tours', 'cover_image_url'], ['posts', 'cover_image_url'], ['posts', 'body_html'], ['tour_categories', 'hero_image'], ['tour_categories', 'cta_image'], ['gallery_images', 'image_url']];
let sql = '-- Image files were renamed (seo-fixes-dec-2026). Run on the database that holds these paths:\n--   wrangler d1 execute altara-db --local  --file=update-image-paths.sql\n--   wrangler d1 execute altara-db --remote --file=update-image-paths.sql   (only after the new code is deployed)\n-- Safe to re-run: it only replaces old paths.\n\n';
for (const [t, c] of cols) for (const p of plan) {
  const olds = variants(p.dir, p.from), nw = `/assets/images/${p.dir}/${p.to}`;
  for (const o of olds) sql += `UPDATE ${t} SET ${c} = replace(${c}, '${o.replace(/'/g, "''")}', '${nw}') WHERE instr(${c}, '${o.replace(/'/g, "''")}') > 0;\n`;
}
fs.writeFileSync(path.join(ROOT, 'update-image-paths.sql'), sql);
fs.writeFileSync(path.join(ROOT, 'scripts/image-renames.json'), JSON.stringify(plan, null, 1));
console.log('wrote update-image-paths.sql, scripts/image-renames.json');
