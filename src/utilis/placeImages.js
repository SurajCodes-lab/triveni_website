// Photographs of a place, from the bank: the hero and the gallery of its
// sightseeing folder (src/generated/sightseeing-images.json, written by
// scripts/gen-sightseeing-images.mjs), with the older hand-kept map in
// imageUtils.js as the fallback. Built for the new-pages stream so every card
// and every page can carry a real photograph of the place it names, and so a
// place with no folder returns null rather than a wrong picture.
import folders from '@/generated/sightseeing-images.json';
import { getCityImage } from './imageUtils';

const squash = (s) => String(s || '').toLowerCase().replace(/[^a-z]/g, '');

// Names the pages use that differ from the folder names.
const ALIASES = {
  corbett: 'jimcorbett', jimcorbettnationalpark: 'jimcorbett', leh: 'ladakh', lehladakh: 'ladakh', kashmir: 'kashmirvalley',
  katra: 'vaishnodevi', vaishnodevikatra: 'vaishnodevi', mcleodganj: 'dharamshala', kullumanali: 'manali', kullu: 'manali',
  solangvalley: 'manali', rohtang: 'manali', kaza: 'spitivalley', spiti: 'spitivalley', chardham: 'chardham', kedarnath: 'chardham',
  badrinath: 'chardham', gangotri: 'chardham', yamunotri: 'chardham', dodham: 'chardham', khatushyamji: 'khatushyam', khatu: 'khatushyam',
  pushkar: 'ajmerpushkar', ajmer: 'ajmerpushkar', vrindavan: 'mathuravrindavan', govardhan: 'mathuravrindavan', barsana: 'mathuravrindavan',
  mathuravrindavangovardhan: 'mathuravrindavan', mathuraandvrindavan: 'mathuravrindavan', vrindavanandgovardhan: 'mathuravrindavan',
  alwar: 'alwarsariska', sariska: 'alwarsariska', alwarandsariska: 'alwarsariska', sonmarg: 'sonamarg', goldentriangle: 'goldentriangle',
  rajasthan: 'jaipur', himachal: 'shimla', uttarakhand: 'rishikesh', punjab: 'amritsar', haryana: 'chandigarh', uttarpradesh: 'agra',
  jammukashmir: 'kashmirvalley', madhyapradesh: null, ahmedabad: 'ahmedabad', prayagrajallahabad: 'prayagraj', allahabad: 'prayagraj',
  wagahborder: 'amritsar', wagah: 'amritsar', naimisharanya: null, kurukshetra: null, pinjoremorni: 'chandigarh', pinjoreandmornihills: 'chandigarh',
  dehradunandmussoorie: 'mussoorie', haridwarandrishikesh: 'haridwar', haridwarrishikesh: 'haridwar', pushkarandajmer: 'ajmerpushkar',
  chail: 'shimla', kufri: 'kufri', narkanda: 'shimla', dalhousie: 'dalhousie', khajjiar: 'khajjiar', bir: null, birbilling: 'dharamshala',
  auli: null, chopta: null, lansdowne: 'lansdowne', kasauli: 'kasauli', moradabad: null, bareilly: null, aligarh: null, rohtak: null,
  meerut: null, sonipat: null, panipat: null, karnal: null, gwalior: null, jhansi: null, orchha: null, khajuraho: null, shivpuri: null,
};

/** The folder record for a place name or slug, or null. */
export function placeFolder(nameOrSlug) {
  const key = squash(nameOrSlug);
  if (!key) return null;
  if (folders[key]) return folders[key];
  if (key in ALIASES) return ALIASES[key] ? folders[ALIASES[key]] || null : null;
  // a two-word destination whose first word is a folder ("Jaisalmer desert"), or an alias ("Himachal adventure")
  for (const k of Object.keys(folders)) if (key.startsWith(k) && k.length >= 5) return folders[k];
  for (const k of Object.keys(ALIASES)) if (key.startsWith(k) && k.length >= 5 && ALIASES[k]) return folders[ALIASES[k]] || null;
  return null;
}

/** True for a photograph of a place from the bank (not a vehicle, not the site's generic hero). */
export function isPlacePhoto(p) {
  return typeof p === 'string' && /^\/images\/(sightseeing|packages|chardham)\//.test(p) && !/goa\.webp$/.test(p);
}

/** The site's own hero, for a page whose place has no photograph at all. */
export const SITE_HERO = '/images/HERO_SECTION_MAIN_PAGE.jpg';

/** A photograph of the place, or of the fallback place, or null. */
export function placeHero(nameOrSlug, fallbackNameOrSlug) {
  const f = placeFolder(nameOrSlug);
  if (f) return f.hero;
  const legacy = getCityImage(String(nameOrSlug || '').replace(/-/g, ' '));
  if (legacy && !/citypage_hero_section_image/.test(legacy)) return legacy;
  if (fallbackNameOrSlug) { const g = placeFolder(fallbackNameOrSlug); if (g) return g.hero; }
  return null;
}

/** Up to `limit` photographs of the place with captions, hero first. */
export function placeGallery(nameOrSlug, limit = 8) {
  const f = placeFolder(nameOrSlug);
  if (!f) return [];
  return [{ src: f.hero, caption: f.name }, ...f.gallery].slice(0, limit);
}

/** The place name a route slug ends in ("delhi-to-khatu-shyam" -> "khatu-shyam"). */
export function destinationOfSlug(slug) {
  const s = String(slug || '').replace(/^\//, '');
  const m = s.match(/-to-([a-z0-9-]+?)(?:-taxi|-by-car|-by-innova|-by-bus|-by-suv|-by-fortuner|-by-road|-shortest-route|-best-route-by-car)?$/);
  if (m) return m[1];
  const n = s.match(/^same-day-([a-z0-9-]+?)-(?:tour-)?from-[a-z-]+$/);
  if (n) return n[1];
  const h = s.match(/^honeymoon-([a-z0-9-]+?)(?:-by-car)?$/);
  if (h) return h[1];
  const t = s.match(/^([a-z0-9-]+?)-(?:trip-cost|day-trip|tour|ram-mandir-tour)-from-[a-z-]+$/);
  if (t) return t[1];
  const f = s.match(/^family-trip-([a-z0-9-]+?)-from-[a-z-]+$/);
  if (f) return f[1];
  return null;
}
