// scripts/gen-sightseeing-images.mjs
//
// Writes src/generated/sightseeing-images.json: every folder under
// public/images/sightseeing with its hero (the file named *hero*, else the
// first) and the rest as a gallery, keyed by the folder name squashed to
// letters ("Ajmer_Pushkar" -> "ajmerpushkar"). placeImages.js reads it so a
// page can show a place's own photographs without a hand-kept map, and a new
// folder in the bank reaches the pages on the next run.
//
//   node scripts/gen-sightseeing-images.mjs
import { readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'public', 'images', 'sightseeing');
const out = {};
for (const dir of readdirSync(root)) {
  const p = join(root, dir);
  if (!statSync(p).isDirectory()) continue;
  const files = readdirSync(p).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  if (!files.length) continue;
  const heroFile = files.find((f) => /hero/i.test(f)) || files[0];
  const caption = (f) => f.replace(/\.(jpe?g|png|webp)$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
    .split(' ').map((w) => (w.length > 2 && w === w.toUpperCase() ? w.charAt(0) + w.slice(1).toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
  const key = dir.toLowerCase().replace(/[^a-z]/g, '');
  out[key] = {
    folder: dir,
    name: dir.replace(/_/g, ' '),
    hero: `/images/sightseeing/${dir}/${heroFile}`,
    gallery: files.filter((f) => f !== heroFile && !/hero/i.test(f)).map((f) => ({ src: `/images/sightseeing/${dir}/${f}`, caption: caption(f) })),
  };
}
mkdirSync(join(process.cwd(), 'src', 'generated'), { recursive: true });
writeFileSync(join(process.cwd(), 'src', 'generated', 'sightseeing-images.json'), JSON.stringify(out));
console.log(`sightseeing folders: ${Object.keys(out).length}, photos: ${Object.values(out).reduce((n, v) => n + 1 + v.gallery.length, 0)}`);
