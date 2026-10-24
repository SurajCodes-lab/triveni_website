// scripts/week54-gen-travel-corridors.mjs
//
// Builds driving-guide records for the bookable corridors that do not have one.
//
// WHAT THE PLAN ASSUMED, AND WHAT IS ACTUALLY THERE
// ------------------------------------------------
// The week plan said "the distance, duration and route data for every one
// already exists". Two of those three are true. Measured across the 184:
//
//     km                182 / 184
//     duration          184 / 184
//     highway           182 / 184
//     named stops >= 2  149 / 184
//     bestRoute waypoints 89 / 184
//     roadCondition     122 / 184
//     bestTime          182 / 184
//     localTip          122 / 184
//     stage-by-stage roadMap    0 / 184
//
// The last line is the one that matters. Every one of the 87 existing guides
// carries a roadMap: an ordered list of segments, each with its own distance,
// its own driving time, a road-surface grade and a sentence about what is beside
// it. That was written by hand, corridor by corridor. It does not exist for
// these 184 and it cannot be derived from a total distance and a highway name.
//
// Splitting 390 km into four plausible-looking segments is exactly the method
// that was rejected for the toll pages last quarter, and for the same reason:
// the output looks like data, reads like data, and is arithmetic dressed up as
// observation. A reader cannot tell the difference and that is the problem.
//
// SO THESE PAGES HAVE A DIFFERENT SHAPE
// ------------------------------------
// roadMap is explicitly empty, and the page renders a route line instead of a
// stage table: the real ordered waypoints, the real highway, the real named
// stops, and the written road-condition, best-time and local-tip notes that the
// distance and one-way records already carry. Everything on the page came from
// somewhere; nothing is proportioned out of a total.
//
// A guide without a stage table is a thinner page than one with it. It is also
// an honest one, and the 149 corridors with two or more named stops are not
// thin by any normal standard. The stage tables can be written later, corridor
// by corridor, the way the first 87 were.
//
// WHAT THIS REFUSES TO BUILD
// --------------------------
//   * a corridor with no distance or no duration — there is nothing to say
//   * a corridor that already has a hand-written guide
//   * a corridor that is not bookable on the site (no distance, one-way or
//     round-trip page in the build manifest)
//   * a page whose two sources disagree about the distance by more than 10%,
//     because then we do not know the distance and should not print one
//
// Every refusal is listed in the output rather than passed over silently.

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { load } = require('./week48-source-loader.cjs');

const OUT = 'src/utilis/travelByCarWave3.js';

/* ---------- sources -------------------------------------------------- */

const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { distanceRoutes } = load('src/utilis/distanceData.js');
const { oneWayRoutes } = load('src/utilis/oneWayCabData.js');
const { roundTripRoutes } = load('src/utilis/roundTripData.js');
const { buildReverseDistanceRoutes } = load('src/utilis/distanceReverse.js');

let reverseDistance = {};
try {
  reverseDistance = buildReverseDistanceRoutes(distanceRoutes) || {};
} catch (err) {
  console.warn(`! reverse distance records unavailable: ${err.message}`);
}

const manifest = JSON.parse(readFileSync('src/generated/known-routes.json', 'utf8'));
const served = new Set(Array.isArray(manifest) ? manifest : manifest.routes || Object.keys(manifest));

/* ---------- helpers --------------------------------------------------- */

const txt = (v) => String(v ?? '').trim();

/** First number in a human string, thousands separators removed first. */
const num = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const m = txt(v).replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const titleCase = (slug) =>
  slug.split('-').map((w) => (w.length <= 2 && w !== 'up' ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');

/** Display names, preferring what a record already says over the slug. */
function namesFor(slug, d, o, t) {
  const [from, to] = slug.split('-to-');
  return {
    origin: txt(d?.origin) || txt(o?.from) || txt(t?.from) || titleCase(from),
    destination: txt(d?.destination) || txt(o?.to) || txt(t?.to) || titleCase(to),
  };
}

const uniq = (arr) => [...new Set(arr.map(txt).filter(Boolean))];

/** Strip the endpoints out of a waypoint list — they are not stops. */
function midpoints(listed, origin, destination) {
  const ends = [origin, destination].map((s) => s.toLowerCase());
  return uniq(listed).filter((s) => !ends.includes(s.toLowerCase()));
}

/**
 * Which vehicle to put forward. This is a recommendation rather than a fact
 * about the road, and the rule is stated here so it is reviewable: a sedan
 * below 250 km, an SUV above it or wherever the written notes describe hills.
 * It mirrors what the 87 hand-written records do, and no page claims it is
 * anything other than our recommendation.
 */
function recommendVehicle(km, notes) {
  const hilly = /\bhill|ghat|mountain|hairpin|steep|ascent|descent|altitude|pass\b/i.test(notes);
  if (hilly) return 'SUV (Innova/Ertiga)';
  if (km !== null && km >= 250) return 'SUV (Innova/Ertiga)';
  return 'Sedan (Swift Dzire)';
}

const bookable = (slug) =>
  served.has(`/distance/${slug}`) || served.has(`/one-way-cab/${slug}`) || served.has(`/round-trip/${slug}`);

/* ---------- build ----------------------------------------------------- */

// IDEMPOTENCE
// -----------
// travelByCarRoutes now includes this script's own output, because wave 3 is
// spread into it. So a second run saw all 178 of its own corridors as
// "already has a guide", skipped every one, and overwrote the output file with
// an empty object — it ate its own work. A generator that destroys its output
// when run twice is a trap, so its own slugs are subtracted from the set of
// guides that already exist.
let ownSlugs = new Set();
try {
  const prior = readFileSync(OUT, 'utf8');
  ownSlugs = new Set([...prior.matchAll(/^\s{2}'([a-z0-9-]+-to-[a-z0-9-]+)':/gm)].map((m) => m[1]));
} catch {
  // First run: no output file yet, nothing to subtract.
}

const existing = new Set([...Object.keys(travelByCarRoutes)].filter((s) => !ownSlugs.has(s)));
if (ownSlugs.size) console.log(`re-run: ignoring ${ownSlugs.size} corridors this script generated previously`);

// A SECOND index, on the journey rather than on the slug.
//
// Checking `existing.has(slug)` alone is not enough, because the build manifest
// carries more than one slug for some corridors: /distance/delhi-to-corbett and
// /distance/delhi-to-jim-corbett are both served, and both mean the same drive.
// So the first run built a second Jim Corbett guide — same 260 km, same
// destination name, same generated title as the hand-written one, and thinner
// because it has no stage table. Two URLs competing for one query.
//
// Origin and destination display names are the right key: the existing guide
// already calls its destination "Jim Corbett National Park", and so would the
// duplicate. Normalised so punctuation and the parenthetical in names like
// "Kaza (Spiti Valley)" cannot hide a match.
const journeyKey = (origin, destination) =>
  [origin, destination]
    .map((n) =>
      String(n || '')
        .toLowerCase()
        .replace(/\(.*?\)/g, ' ')
        .replace(/\b(national park|railway station|airport)\b/g, ' ')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()
    )
    .join(' -> ');

const existingJourneys = new Map();
for (const [slug, r] of Object.entries(travelByCarRoutes)) {
  if (ownSlugs.has(slug)) continue;
  const key = journeyKey(r?.origin, r?.destination);
  if (key && !existingJourneys.has(key)) existingJourneys.set(key, slug);
}
const corridors = new Set();
for (const route of served) {
  const m = String(route).match(/^\/(?:distance|one-way-cab|round-trip)\/([a-z0-9-]+-to-[a-z0-9-]+)$/);
  if (m) corridors.add(m[1]);
}

const built = [];
const skipped = [];
const duplicates = [];
let durationDisagreements = 0;

for (const slug of [...corridors].sort()) {
  if (existing.has(slug)) continue;
  if (!bookable(slug)) {
    skipped.push([slug, 'not a bookable route on the site']);
    continue;
  }

  const d = distanceRoutes[slug] || reverseDistance[slug] || null;
  const o = oneWayRoutes[slug] || null;
  const t = roundTripRoutes[slug] || null;
  if (!d && !o && !t) {
    skipped.push([slug, 'no distance, one-way or round-trip record to read']);
    continue;
  }

  const { origin, destination } = namesFor(slug, d, o, t);

  // The journey, not the slug. See existingJourneys above for why.
  //
  // A duplicate is BUILT, not skipped, and carries a canonicalSlug pointing at
  // the established guide. Skipping would be right if these had never shipped,
  // but four of them are live already, and withdrawing a published URL turns it
  // into a 404 — a worse outcome than a page that renders and declines to claim
  // it is the canonical answer. New duplicates discovered in future runs get the
  // same treatment, which costs nothing and keeps the behaviour uniform.
  const jk = journeyKey(origin, destination);
  const duplicateOf = existingJourneys.get(jk) || null;
  if (duplicateOf) {
    duplicates.push([slug, duplicateOf]);
  } else {
    // Two generated slugs can also collide with each other within one run.
    existingJourneys.set(jk, slug);
  }

  // Distance. Where two sources carry it, they must agree.
  const kmCandidates = [d?.distance?.km, num(o?.distanceNum ?? o?.distance), num(t?.distance)]
    .map(num)
    .filter((n) => n !== null && n > 0);
  if (!kmCandidates.length) {
    skipped.push([slug, 'no distance in any record']);
    continue;
  }
  const km = Math.round(kmCandidates[0]);
  const spread = Math.max(...kmCandidates) - Math.min(...kmCandidates);
  if (spread > Math.max(...kmCandidates) * 0.1) {
    skipped.push([slug, `sources disagree on distance (${kmCandidates.join(' / ')} km)`]);
    continue;
  }

  // Duration. Prefer the distance page, which is the canonical answer to the
  // question; note where the one-way record says something different, because
  // two durations for one corridor is a fault in the data worth counting.
  const durations = uniq([d?.duration, o?.time, t?.duration]);
  if (!durations.length) {
    skipped.push([slug, 'no duration in any record']);
    continue;
  }
  if (durations.length > 1) durationDisagreements += 1;
  const drivingTime = durations[0];

  const highway = txt(d?.highway) || txt(o?.highway);
  const roadCondition = txt(d?.roadCondition);
  const bestTime = txt(d?.bestTime) || txt(o?.bestTime);
  const localTip = txt(d?.localTip);
  const description = txt(o?.description);
  const routeNotes = uniq(o?.highlights || []);

  // The ordered waypoints, from bestRoute where it exists ("Delhi -> Jaipur ->
  // Dudu -> Ajmer"), else from the stop lists. No distances are attached,
  // because none of these sources carries a distance per waypoint.
  const fromBestRoute = txt(d?.bestRoute)
    ? txt(d.bestRoute).split(/→|->/).map(txt).filter(Boolean)
    : [];
  const waypoints = midpoints(
    fromBestRoute.length > 2 ? fromBestRoute : [],
    origin,
    destination
  );
  const namedStops = midpoints(
    uniq([...(d?.majorStops || []), ...(o?.popularStops || []), ...waypoints]),
    origin,
    destination
  );

  const notesBlob = [roadCondition, bestTime, localTip, description, ...routeNotes, highway].join(' ');

  built.push({
    slug,
    origin,
    destination,
    totalDistance: km,
    drivingTime,
    highway,
    roadCondition,
    bestTime,
    localTip,
    description,
    routeNotes,
    routeLine: waypoints,
    namedStops,
    bestCarType: recommendVehicle(km, notesBlob),
    canonicalSlug: duplicateOf,
  });
}

/* ---------- emit ------------------------------------------------------ */

const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ');
const strArr = (a) => (a.length ? `[${a.map((s) => `'${esc(s)}'`).join(', ')}]` : '[]');

const header = `// src/utilis/travelByCarWave3.js
//
// GENERATED by scripts/week54-gen-travel-corridors.mjs. Do not hand-edit; edit
// the generator or the underlying distance / one-way records instead.
//
// Driving guides for the ${built.length} bookable corridors that had none.
//
// WHY THESE RECORDS HAVE NO roadMap
// ---------------------------------
// The 87 guides written before these carry a stage-by-stage roadMap: each
// segment with its own distance, its own driving time, a road-surface grade and
// a line about what is beside it. Every one of those was written by hand against
// a specific corridor.
//
// None of it exists for these ${built.length}, and it cannot be derived from a total
// distance and a highway name. Cutting 390 km into four plausible segments
// produces something that looks like measurement and is not — the same method
// that was rejected for the toll pages, for the same reason.
//
// So roadMap is empty here by design, and these pages render a route line
// instead: the real ordered waypoints, the real highway, the real named stops,
// and the written road-condition, best-time and local-tip notes the records
// already carry. The stage tables can be added later, corridor by corridor, the
// way the first 87 were.
//
// seasonalWarnings is null rather than invented for the same reason. The
// records carry a bestTime note, which is published as written; they do not
// carry per-season road warnings, so the page does not show a per-season panel.

export const travelByCarWave3 = (createTravelRoute) => ({
`;

const body = built
  .map(
    (r) => `  '${r.slug}': createTravelRoute({
    slug: '${r.slug}', origin: '${esc(r.origin)}', destination: '${esc(r.destination)}',
    totalDistance: ${r.totalDistance}, drivingTime: '${esc(r.drivingTime)}',
    roadMap: [],
    seasonalWarnings: null,
    drivingTips: [],
    petrolStops: null,
    foodStops: [],
    bestCarType: '${esc(r.bestCarType)}',
    highway: ${r.highway ? `'${esc(r.highway)}'` : "''"},
    roadCondition: ${r.roadCondition ? `'${esc(r.roadCondition)}'` : "''"},
    bestTime: ${r.bestTime ? `'${esc(r.bestTime)}'` : "''"},
    localTip: ${r.localTip ? `'${esc(r.localTip)}'` : "''"},
    description: ${r.description ? `'${esc(r.description)}'` : "''"},
    routeNotes: ${strArr(r.routeNotes)},
    routeLine: ${strArr(r.routeLine)},
    namedStops: ${strArr(r.namedStops)},${r.canonicalSlug ? `
    canonicalSlug: '${esc(r.canonicalSlug)}',` : ''}
  }),`
  )
  .join('\n');

writeFileSync(OUT, `${header}${body}\n});\n`, 'utf8');

/* ---------- report ---------------------------------------------------- */

const withStops = built.filter((r) => r.namedStops.length >= 2).length;
const withWaypoints = built.filter((r) => r.routeLine.length >= 1).length;
const withCondition = built.filter((r) => r.roadCondition).length;
const withTip = built.filter((r) => r.localTip).length;
const withNotes = built.filter((r) => r.routeNotes.length).length;

console.log(`built ${built.length} corridor guides -> ${OUT}`);
console.log(`  with 2+ named stops        : ${withStops}`);
console.log(`  with ordered waypoints     : ${withWaypoints}`);
console.log(`  with a road-condition note : ${withCondition}`);
console.log(`  with a local tip           : ${withTip}`);
console.log(`  with route notes           : ${withNotes}`);
console.log(`  sources disagreeing on duration (first taken): ${durationDisagreements}`);
if (duplicates.length) {
  console.log(`
${duplicates.length} built with a canonical pointing elsewhere (same journey, different slug):`);
  for (const [slug, target] of duplicates) console.log(`  ${slug.padEnd(34)} -> ${target}`);
}
if (skipped.length) {
  console.log(`\nskipped ${skipped.length}:`);
  for (const [slug, why] of skipped) console.log(`  ${slug.padEnd(34)} ${why}`);
}
