// src/utilis/tempoPhotos.js
//
// Photographs for the tempo traveller family (the December 2026 revamp): the
// vehicle photographs on disk, and a place photograph for every destination a
// tempo page names, read from the sightseeing bank through placeImages.js. A
// multi-word destination ("Shimla Manali Kullu Kasol", "Haridwar Rishikesh
// Dehradun Mussoorie") takes the first place in it that has a folder. Nothing
// here is a new picture: a place with no photograph returns null and the card
// falls back to the vehicle.
import { placeHero, placeGallery, placeFolder } from './placeImages';

export const TEMPO_SEATS = [12, 16, 17, 20, 26];

/** The photograph of a seater on disk. */
export const tempoPhoto = (seats) => `/images/tempo/${seats}_seater.jpg`;

const words = (name) => String(name || '').replace(/[()]/g, ' ').split(/[\s,/&-]+/).filter((w) => w.length > 2);

/** A photograph of the place a destination names, or of the first place in a circuit name, or null. */
export function destinationPhoto(name) {
  const direct = placeHero(name);
  if (direct) return direct;
  const ws = words(name);
  for (let i = 0; i < ws.length; i++) {
    const two = ws.slice(i, i + 2).join(' ');
    const f2 = placeFolder(two);
    if (f2) return f2.hero;
    const f1 = placeFolder(ws[i]);
    if (f1) return f1.hero;
  }
  return null;
}

/** Up to `limit` captioned photographs of the destination (or of the first place in a circuit). */
export function destinationGallery(name, limit = 8) {
  const own = placeGallery(name, limit);
  if (own.length) return own;
  const ws = words(name);
  for (let i = 0; i < ws.length; i++) {
    const g2 = placeGallery(ws.slice(i, i + 2).join(' '), limit);
    if (g2.length) return g2;
    const g1 = placeGallery(ws[i], limit);
    if (g1.length) return g1;
  }
  return [];
}

/** The display name of a place folder, for a caption ("Jim Corbett"). */
export function placeDisplayName(name) {
  const f = placeFolder(name);
  return f ? f.name : null;
}
