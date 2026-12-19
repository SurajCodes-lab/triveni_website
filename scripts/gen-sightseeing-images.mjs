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
// Files in the bank that show a different place from the folder they sit in.
// They are never used as a hero and never listed in the gallery: the Jodhpur
// "hero" is a photograph of Amber Fort, Jaipur (seen on the 15 December 2026
// contact sheet of every folder hero) and Padam Talao is the lake in Ranthambore,
// so Mehrangarh Fort stands in as the hero.
const MISLABELLED = { Jodhpur: ['Jodhpur_Hero_section.jpg', 'Padam Talao Lake.jpg'] };
// Filenames with a comma: the image optimizer answers 400 for any src whose
// decoded path contains one (checked live, 19 December 2026), so these never
// rendered through next/image. Clean-named copies sit beside them and are the
// ones the manifest carries; the originals stay for the pages that reference
// them by path.
const UNSERVABLE = {
  Manali: ['Atal tunnel ,.jpg', 'Vashisht , manali.jpg', 'Solang Valley_Paragliding, zorbing, skiing, ropeway.jpg'],
  Spiti_Valley: ['Chandratal Lake (Moon Lake) is a stunning, crescent-shaped high-altitude lake in the Spiti Valley, Himachal Pradesh, India.jpg'],
};
// The Blue City is the one photograph in the folder that can only be Jodhpur;
// the fort files read as Jaipur's Amber Fort at card size (18 Dec 2026).
const HERO_OVERRIDE = { Jodhpur: 'Blue City_Iconic blue-painted houses in jodhpur.jpg' };
const out = {};
for (const dir of readdirSync(root)) {
  const p = join(root, dir);
  if (!statSync(p).isDirectory()) continue;
  const bad = new Set([...(MISLABELLED[dir] || []), ...(UNSERVABLE[dir] || [])]);
  const files = readdirSync(p).filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !bad.has(f)).sort();
  if (!files.length) continue;
  const heroFile = (HERO_OVERRIDE[dir] && files.includes(HERO_OVERRIDE[dir]) ? HERO_OVERRIDE[dir] : null) || files.find((f) => /hero/i.test(f)) || files[0];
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
