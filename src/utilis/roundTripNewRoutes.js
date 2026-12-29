// Round-trip route pages, the list's second set (new-pages list, phases 8 and 9,
// 21 December 2026): /round-trip/{origin}-to-{destination} for 113 corridors
// the round-trip family did not have a page for, though the root corridor page
// of each already carried a round-trip column. The records are not typed: the
// distance, the drive time and the corridor notes come from the same records
// the root corridor page reads (cityRoutesData.js, the distance and one-way
// datasets through resolveRouteMetrics, the same-day records where a corridor
// is only there), and the fare is the family's own calcRoundTripFares(), two
// engine one-way fares with the published minimum on each leg. The city pages
// (/round-trip/{city}) read the same resolver for every corridor out of a city.
import knownRoutes from '@/generated/known-routes.json';
import { resolveRouteMetrics } from './routeMetrics';
import { getOneWayRoute } from './oneWayCabData';
import { getDistanceRoute } from './distanceData';
import { allCityRoutes } from './cityRoutesData';
import * as sameDayA from './sameDayTourData';
import * as sameDayB from './sameDayToursPhase2';
import { roundTripRoutes, calcRoundTripFares } from './roundTripData';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, rupees } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { placeHero, placeGallery } from './placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription, DISPLAY_BUDGET } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const titleCase = (s) => String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

export const NEW_ROUND_TRIP_SLUGS = [
  // phase 8
  'agra-to-ahmedabad', 'agra-to-amritsar', 'agra-to-ayodhya', 'agra-to-bharatpur', 'agra-to-chandigarh', 'agra-to-dehradun', 'agra-to-delhi', 'agra-to-fatehpur-sikri', 'agra-to-haridwar', 'agra-to-jodhpur', 'agra-to-lucknow', 'agra-to-manali', 'agra-to-ranthambore', 'agra-to-rishikesh', 'agra-to-shimla', 'agra-to-udaipur', 'agra-to-varanasi', 'agra-to-vrindavan',
  'chandigarh-to-agra', 'chandigarh-to-ahmedabad', 'chandigarh-to-ayodhya', 'chandigarh-to-dehradun', 'chandigarh-to-delhi', 'chandigarh-to-dharamshala', 'chandigarh-to-haridwar', 'chandigarh-to-jaipur', 'chandigarh-to-jodhpur', 'chandigarh-to-kasol', 'chandigarh-to-nainital', 'chandigarh-to-rishikesh', 'chandigarh-to-udaipur',
  'delhi-to-ahmedabad', 'delhi-to-jim-corbett',
  'faridabad-to-agra', 'faridabad-to-haridwar', 'faridabad-to-jaipur', 'faridabad-to-manali', 'faridabad-to-mathura', 'faridabad-to-nainital', 'faridabad-to-rishikesh', 'faridabad-to-shimla',
  'ghaziabad-to-agra', 'ghaziabad-to-chandigarh', 'ghaziabad-to-dehradun', 'ghaziabad-to-haridwar', 'ghaziabad-to-jaipur', 'ghaziabad-to-jim-corbett', 'ghaziabad-to-kasauli', 'ghaziabad-to-lansdowne', 'ghaziabad-to-manali', 'ghaziabad-to-mathura', 'ghaziabad-to-mussoorie', 'ghaziabad-to-nainital', 'ghaziabad-to-rishikesh', 'ghaziabad-to-shimla',
  // phase 9
  'ghaziabad-to-vrindavan',
  'greater-noida-to-agra', 'greater-noida-to-dehradun', 'greater-noida-to-haridwar', 'greater-noida-to-jaipur', 'greater-noida-to-jim-corbett', 'greater-noida-to-mathura', 'greater-noida-to-rishikesh', 'greater-noida-to-vrindavan',
  'gurgaon-to-agra', 'gurgaon-to-amritsar', 'gurgaon-to-chandigarh', 'gurgaon-to-dehradun', 'gurgaon-to-haridwar', 'gurgaon-to-jaipur', 'gurgaon-to-jim-corbett', 'gurgaon-to-manali', 'gurgaon-to-mathura', 'gurgaon-to-mussoorie', 'gurgaon-to-nainital', 'gurgaon-to-rishikesh', 'gurgaon-to-shimla', 'gurgaon-to-udaipur',
  'jaipur-to-agra', 'jaipur-to-ahmedabad', 'jaipur-to-amritsar', 'jaipur-to-ayodhya', 'jaipur-to-chandigarh', 'jaipur-to-dehradun', 'jaipur-to-delhi', 'jaipur-to-haridwar', 'jaipur-to-lucknow', 'jaipur-to-mathura', 'jaipur-to-rishikesh', 'jaipur-to-shimla', 'jaipur-to-varanasi',
  'lucknow-to-agra', 'lucknow-to-chandigarh', 'lucknow-to-dehradun', 'lucknow-to-delhi', 'lucknow-to-haridwar', 'lucknow-to-jaipur', 'lucknow-to-rishikesh',
  'noida-to-agra', 'noida-to-amritsar', 'noida-to-chandigarh', 'noida-to-dehradun', 'noida-to-haridwar', 'noida-to-jaipur', 'noida-to-jim-corbett', 'noida-to-lucknow', 'noida-to-manali', 'noida-to-mathura', 'noida-to-mussoorie', 'noida-to-nainital', 'noida-to-rishikesh', 'noida-to-shimla', 'noida-to-varanasi',
  // phase 13 (24 December 2026)
  'ahmedabad-to-delhi', 'ahmedabad-to-jaipur', 'ahmedabad-to-jodhpur', 'ahmedabad-to-mount-abu', 'ahmedabad-to-udaipur', 'ajmer-to-agra', 'ajmer-to-ahmedabad', 'ajmer-to-delhi', 'ajmer-to-jaipur', 'ajmer-to-jodhpur', 'ajmer-to-pushkar', 'ajmer-to-udaipur', 'amritsar-to-agra', 'amritsar-to-chandigarh', 'amritsar-to-dalhousie', 'amritsar-to-delhi', 'amritsar-to-haridwar', 'amritsar-to-jaipur', 'amritsar-to-manali', 'amritsar-to-shimla', 'ayodhya-to-agra', 'ayodhya-to-delhi', 'ayodhya-to-haridwar', 'ayodhya-to-jaipur', 'ayodhya-to-lucknow', 'ayodhya-to-mathura', 'ayodhya-to-prayagraj', 'ayodhya-to-varanasi', 'bharatpur-to-delhi', 'bharatpur-to-jaipur', 'bikaner-to-delhi', 'bikaner-to-jaipur', 'bikaner-to-jaisalmer', 'bikaner-to-jodhpur', 'bodhgaya-to-agra', 'bodhgaya-to-delhi', 'bodhgaya-to-jaipur', 'dalhousie-to-agra', 'dalhousie-to-jaipur', 'dehradun-to-agra', 'dehradun-to-ahmedabad', 'dehradun-to-amritsar', 'dehradun-to-ayodhya', 'dehradun-to-chandigarh', 'dehradun-to-delhi', 'dehradun-to-haridwar', 'dehradun-to-jaipur',
  // phase 14 (29 December 2026)
  'dehradun-to-jodhpur', 'dehradun-to-manali', 'dehradun-to-shimla', 'dehradun-to-udaipur', 'dharamshala-to-amritsar', 'dharamshala-to-chandigarh', 'dharamshala-to-delhi', 'dharamshala-to-shimla', 'gulmarg-to-agra', 'gulmarg-to-delhi', 'gulmarg-to-jaipur', 'gwalior-to-agra', 'gwalior-to-delhi', 'gwalior-to-jaipur', 'gwalior-to-jhansi', 'gwalior-to-khajuraho', 'gwalior-to-mathura', 'gwalior-to-orchha', 'gwalior-to-shivpuri', 'haridwar-to-agra', 'haridwar-to-chandigarh', 'haridwar-to-dehradun', 'haridwar-to-delhi', 'haridwar-to-jaipur', 'haridwar-to-jim-corbett', 'haridwar-to-lucknow', 'haridwar-to-mussoorie', 'haridwar-to-nainital', 'haridwar-to-shimla', 'haridwar-to-varanasi', 'jaisalmer-to-bikaner', 'jaisalmer-to-delhi', 'jaisalmer-to-jaipur', 'jaisalmer-to-jodhpur', 'jaisalmer-to-udaipur', 'jim-corbett-to-agra', 'jim-corbett-to-dehradun', 'jim-corbett-to-delhi', 'jim-corbett-to-haridwar', 'jim-corbett-to-nainital', 'jim-corbett-to-rishikesh', 'jodhpur-to-agra', 'jodhpur-to-ahmedabad', 'jodhpur-to-ajmer', 'jodhpur-to-bikaner', 'jodhpur-to-delhi', 'jodhpur-to-jaipur', 'jodhpur-to-jaisalmer', 'jodhpur-to-mount-abu', 'jodhpur-to-pushkar', 'jodhpur-to-udaipur', 'kasauli-to-agra', 'kasauli-to-delhi', 'kasauli-to-jaipur', 'kasol-to-amritsar', 'kasol-to-delhi', 'kasol-to-dharamshala', 'kasol-to-haridwar', 'kasol-to-kullu', 'kasol-to-shimla', 'leh-ladakh-to-agra', 'leh-ladakh-to-delhi', 'leh-ladakh-to-jaipur', 'manali-to-agra', 'manali-to-amritsar', 'manali-to-chandigarh', 'manali-to-dehradun', 'manali-to-delhi', 'manali-to-dharamshala', 'manali-to-jaipur', 'manali-to-shimla', 'mathura-to-agra', 'mathura-to-ayodhya', 'mathura-to-delhi', 'mathura-to-haridwar', 'mathura-to-jaipur', 'mathura-to-varanasi', 'mcleodganj-to-agra', 'mcleodganj-to-jaipur', 'meerut-to-agra', 'meerut-to-dehradun', 'meerut-to-haridwar', 'meerut-to-jim-corbett', 'meerut-to-mathura', 'meerut-to-mussoorie', 'meerut-to-nainital', 'meerut-to-rishikesh', 'mount-abu-to-ahmedabad', 'mount-abu-to-delhi', 'mount-abu-to-jaipur', 'mount-abu-to-jodhpur', 'mount-abu-to-udaipur', 'mussoorie-to-agra', 'mussoorie-to-chandigarh', 'mussoorie-to-dehradun', 'mussoorie-to-delhi', 'mussoorie-to-haridwar', 'nainital-to-agra', 'nainital-to-dehradun', 'nainital-to-delhi',
  // phase 15 (29 December 2026)
  'nainital-to-haridwar', 'nainital-to-jaipur', 'nainital-to-lucknow', 'nainital-to-rishikesh', 'pahalgam-to-agra', 'pahalgam-to-delhi', 'pahalgam-to-jaipur', 'prayagraj-to-agra', 'prayagraj-to-ayodhya', 'prayagraj-to-chitrakoot', 'prayagraj-to-delhi', 'prayagraj-to-jaipur', 'prayagraj-to-kanpur', 'prayagraj-to-lucknow', 'prayagraj-to-varanasi', 'pushkar-to-agra', 'pushkar-to-ajmer', 'pushkar-to-delhi', 'pushkar-to-jaipur', 'pushkar-to-jodhpur', 'pushkar-to-udaipur', 'ranthambore-to-agra', 'ranthambore-to-bharatpur', 'ranthambore-to-delhi', 'ranthambore-to-jaipur', 'rishikesh-to-agra', 'rishikesh-to-ahmedabad', 'rishikesh-to-amritsar', 'rishikesh-to-ayodhya', 'rishikesh-to-chandigarh', 'rishikesh-to-delhi', 'rishikesh-to-haridwar', 'rishikesh-to-jaipur', 'rishikesh-to-jodhpur', 'rishikesh-to-manali', 'rishikesh-to-shimla', 'rishikesh-to-udaipur', 'shimla-to-agra', 'shimla-to-ahmedabad', 'shimla-to-amritsar', 'shimla-to-ayodhya', 'shimla-to-chandigarh', 'shimla-to-dehradun', 'shimla-to-delhi', 'shimla-to-haridwar', 'shimla-to-jaipur', 'shimla-to-jodhpur', 'shimla-to-rishikesh', 'shimla-to-udaipur', 'srinagar-to-agra', 'srinagar-to-jaipur', 'udaipur-to-agra', 'udaipur-to-ahmedabad', 'udaipur-to-ajmer', 'udaipur-to-delhi', 'udaipur-to-jaipur', 'udaipur-to-jaisalmer', 'udaipur-to-jodhpur', 'udaipur-to-mount-abu', 'udaipur-to-pushkar', 'varanasi-to-agra', 'varanasi-to-ayodhya', 'varanasi-to-bodhgaya', 'varanasi-to-delhi', 'varanasi-to-haridwar', 'varanasi-to-jaipur', 'varanasi-to-lucknow', 'varanasi-to-rishikesh', 'vrindavan-to-jaipur',
];
const NEW_SET = new Set(NEW_ROUND_TRIP_SLUGS);
export function isNewRoundTrip(slug) { return NEW_SET.has(slug); }
export function getNewRoundTripParams() { return NEW_ROUND_TRIP_SLUGS.map((route) => ({ route })); }

export const CARS = [
  { key: 'sedan', name: 'Sedan (Dzire)', seats: '4 + driver', image: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'Ertiga', seats: '6 + driver', image: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'Innova Crysta', seats: '7 + driver', image: '/images/car/innova_crysta.jpg' },
];

// The same-day records, which hold a distance for a few corridors nothing else does.
const recordsOf = (mod) => { for (const v of Object.values(mod)) { if (!v || typeof v !== 'object') continue; const list = Array.isArray(v) ? v : Object.values(v); if (list.length && list.every((r) => r && typeof r === 'object' && r.slug)) return list; } return []; };
let SAME_DAY = null;
const sameDay = () => { if (!SAME_DAY) SAME_DAY = [...recordsOf(sameDayA), ...recordsOf(sameDayB)]; return SAME_DAY; };
const cityKey = (slug) => Object.keys(allCityRoutes).find((k) => slugify(k) === slug);
const corridorRecord = (a, b) => { const k = cityKey(a); if (!k) return null; return (allCityRoutes[k] || []).find((x) => slugify(x.destination) === b) || null; };

/**
 * Everything the site records about one corridor, origin slug to destination
 * slug: the one-way distance in km, the drive time, the highway, the stops and
 * the notes, each from the first record that holds it. Null km means the site
 * records no distance and a page must not price the journey.
 */
// Corridor distances the site's own legs contradict, agreed with the SEO stream
// on 24 December 2026 and consulted before the records until the forward records
// are corrected at the source: Amritsar–Haridwar (recorded 680; Amritsar–Rishikesh
// is 380 with Haridwar on the way), Ayodhya–Haridwar (recorded 900; Ayodhya–Dehradun
// is 750 with Haridwar nearer), Mathura–Haridwar (recorded 280; Haridwar–Meerut 150
// plus Meerut–Mathura). Keyed by the pair in either order.
const CORRECTED = { 'amritsar|haridwar': { km: 400, time: '8-9 hours' }, 'ayodhya|haridwar': { km: 640, time: '12-13 hours' }, 'haridwar|mathura': { km: 340, time: '6-7 hours' } };
const corrected = (a, b) => CORRECTED[[a, b].sort().join('|')] || null;

export function resolveCorridor(a, b) {
  const A = titleCase(a); const B = titleCase(b);
  const fix = corrected(a, b);
  const m = resolveRouteMetrics({ slug: `${a}-to-${b}`, origin: A, destination: B }) || {};
  const mr = resolveRouteMetrics({ slug: `${b}-to-${a}`, origin: B, destination: A }) || {};
  const c = corridorRecord(a, b); const cr = corridorRecord(b, a);
  const sd = sameDay().find((x) => slugify(x.origin) === a && slugify(x.destination) === b);
  const o = getOneWayRoute(`${a}-to-${b}`) || getOneWayRoute(`${b}-to-${a}`);
  const d = getDistanceRoute(`${a}-to-${b}`) || getDistanceRoute(`${b}-to-${a}`);
  const km = fix ? fix.km : (parseInt(m.distance, 10) || parseInt(mr.distance, 10) || (c && parseInt(c.distance, 10)) || (cr && parseInt(cr.distance, 10)) || (sd && parseInt(sd.distance, 10)) || null);
  const time = fix ? fix.time : (m.duration || mr.duration || c?.time || cr?.time || sd?.driveTime || null);
  const rec = c || null;
  return {
    km: Number.isFinite(km) && km > 0 ? km : null,
    time: time || null,
    highway: o?.highway || d?.highway || null,
    stops: (o?.popularStops || rec?.popularStops || d?.majorStops || []).slice(0, 4),
    tags: rec?.tags || [],
    highlights: rec?.routeHighlights || null,
    bestTime: rec?.bestTimeToTravel || d?.bestTime || o?.bestTime || null,
    tip: rec?.localTip || d?.localTip || null,
    description: rec?.description || null,
  };
}

/** The round-trip figures for one distance, the family's own arithmetic plus the Innova Crysta. */
export function roundTripFares(km) {
  const f = calcRoundTripFares(km);
  const innova = fareFor(km, 'innova').amount * 2;
  return { sedan: f.sedanRaw, ertiga: f.suvRaw, innova, tempo: f.tempoRaw, totalKm: f.totalBillableKm, legSedan: fareFor(km, 'sedan').amount, extraDay: { sedan: fareFor(OUTSTATION_MIN_KM, 'sedan').amount, ertiga: fareFor(OUTSTATION_MIN_KM, 'ertiga').amount, innova: fareFor(OUTSTATION_MIN_KM, 'innova').amount }, localPackage: fareFor(km, 'sedan').localPackage };
}

// Places with no city record take their name from the slug; the ones whose
// spelling the slug cannot give are listed here (phase 14, 29 December 2026).
const SLUG_NAMES = { mcleodganj: 'McLeodganj', 'leh-ladakh': 'Leh Ladakh', 'jim-corbett': 'Jim Corbett' };
const cityName = (slug) => resolveTempoSeaterCity(slug)?.name || SLUG_NAMES[slug] || titleCase(slug);

export function getNewRoundTripData(slug) {
  if (!isNewRoundTrip(slug)) return null;
  const [a, b] = slug.split('-to-');
  const origin = cityName(a); const destination = cityName(b);
  const c = resolveCorridor(a, b);
  if (!c.km) return null;
  const f = roundTripFares(c.km);
  const sameDayOk = c.tags.some((t) => /same.day/i.test(t));

  const destHero = placeHero(destination) || placeHero(b);
  const originHero = placeHero(origin) || placeHero(a);
  const image = destHero || originHero || CARS[2].image;
  const inset = destHero ? (originHero ? { src: originHero, alt: `${origin}, where the trip starts` } : { src: CARS[0].image, alt: 'Sedan with driver' }) : { src: CARS[0].image, alt: 'Sedan with driver' };
  const gallery = destHero ? placeGallery(destination, 8).length ? placeGallery(destination, 8) : placeGallery(b, 8) : [];

  // Origins without a round-trip city page (Bodhgaya, Dalhousie, Bharatpur among them) crumb and link to the hub.
  const cityHref = routeExists(`/round-trip/${a}`) ? `/round-trip/${a}` : '/round-trip';
  const links = [
    { href: `/${a}-to-${b}`, label: `${origin} to ${destination} cab`, note: 'the corridor page' },
    { href: `/one-way-cab/${a}-to-${b}`, label: `${origin} to ${destination} one way`, note: 'a drop only' },
    { href: `/distance/${a}-to-${b}`, label: `${origin} to ${destination} distance`, note: 'the road' },
    { href: `/round-trip/${b}-to-${a}`, label: `${destination} to ${origin} round trip`, note: 'the other way' },
    { href: `/tempo-traveller/${a}-to-${b}`, label: `${origin} to ${destination} tempo traveller`, note: 'for a group' },
    { href: cityHref, label: cityHref === '/round-trip' ? 'Every round-trip route' : `Round trips from ${origin}`, note: cityHref === '/round-trip' ? 'the hub' : 'every destination' },
    { href: `/one-way-cab/${a}`, label: `One-way cabs from ${origin}`, note: 'drops' },
    { href: `/${a}`, label: `Cabs in ${origin}`, note: 'the hub' },
    { href: `/${b}`, label: `Cabs in ${destination}`, note: 'at the other end' },
  ].filter((l) => routeExists(l.href));
  const others = [...Object.values(roundTripRoutes).filter((r) => slugify(r.origin) === a).map((r) => ({ href: `/round-trip/${r.slug}`, label: `${origin} to ${r.destination}`, note: `${r.distanceKm} km` })), ...NEW_ROUND_TRIP_SLUGS.filter((s) => s !== slug && s.startsWith(`${a}-to-`)).map((s) => ({ href: `/round-trip/${s}`, label: `${origin} to ${cityName(s.split('-to-')[1])}` }))].filter((x) => routeExists(x.href)).slice(0, 16);

  const intro = `A round trip from ${origin} to ${destination} and back is ${c.km} km each way${c.time ? `, about ${c.time} on the road in each direction` : ''}, and the same car and driver stay with you from the first pickup to the last drop. The fare is two one-way fares from the published card, each leg carrying the ${OUTSTATION_MIN_KM} km minimum: ${rupees(f.sedan)} for a sedan, ${rupees(f.ertiga)} for an Ertiga, ${rupees(f.innova)} for an Innova Crysta, and ${rupees(f.tempo)} for a 12-seater tempo traveller billed on the distance both ways. ${sameDayOk ? 'The corridor record marks a same-day return as possible; ' : ''}a night at ${destination} changes nothing in the fare except the driver's allowance, which is at actual and on the written fare. Fuel, the driver and AC are included; tolls, parking and state taxes are at actual.`;
  const lead = [`${c.km} km each way`, c.time ? `${c.time} one way` : `${f.totalKm} km billed`, `sedan ${rupees(f.sedan)} round trip`, 'same car and driver throughout'].join(' · ');

  const faqs = [
    { question: `What does a ${origin} to ${destination} round trip cost?`, answer: `${rupees(f.sedan)} for a sedan, ${rupees(f.ertiga)} for an Ertiga, ${rupees(f.innova)} for an Innova Crysta: two one-way fares at ₹${PER_KM.sedan}, ₹${PER_KM.ertiga} and ₹${PER_KM.innova} per km on ${c.km} km, each leg on the ${OUTSTATION_MIN_KM} km minimum. A 12-seater tempo traveller is ${rupees(f.tempo)}, billed on the distance both ways. Tolls, parking and state taxes are at actual.` },
    { question: `How far is ${destination} from ${origin}, and how long is the drive?`, answer: `${c.km} km by road${c.highway ? ` via ${c.highway}` : ''}${c.time ? `, about ${c.time} each way` : ''}; the round trip covers ${c.km * 2} km.${c.stops.length ? ` ${c.stops.join(', ')} lie on the way.` : ''}` },
    { question: `Can the trip be done in a day, or is a night at ${destination} needed?`, answer: sameDayOk ? `The corridor record marks a same-day return as possible${c.time ? ` with ${c.time} of driving each way` : ''}. Staying the night costs nothing more in the fare; only the driver's night allowance is added, at actual, on the written fare.` : `That is your call: the fare is the same whether you return the same evening or after a night, because a round trip is two one-way fares. If you stay, the driver's night allowance is added at actual and is on the written fare before the day; each further day the car waits is a day on the ${OUTSTATION_MIN_KM} km minimum, ${rupees(f.extraDay.sedan)} for a sedan.` },
    { question: 'Does the same driver stay for the whole trip?', answer: `Yes. One car and one driver from the pickup in ${origin} to the drop back in ${origin}; the driver waits at ${destination} while you are there, and stops on the way cost nothing beyond the kilometres they add.` },
    { question: `Can I add a day or a second destination to the ${origin} to ${destination} round trip?`, answer: `Yes. An extra day with the car is a day on the ${OUTSTATION_MIN_KM} km minimum (${rupees(f.extraDay.sedan)} sedan, ${rupees(f.extraDay.ertiga)} Ertiga, ${rupees(f.extraDay.innova)} Innova Crysta), and a detour adds its kilometres at the per-km rate; both go on the written fare before you leave.` },
    { question: 'What is included, and what is extra?', answer: 'Included: the car, fuel, the driver and AC for both legs. At actual and itemised on the written fare: tolls, parking, state entry taxes where a border is crossed, and the driver\'s night allowance for each night away. No booking fee, no surge.' },
  ];
  // The distance joins the title only when the whole phrase fits the display
  // budget; a word-wise cut used to leave titles ending in a bare number
  // ("Sedan ₹6,600, 260") or in "Each" on a third of the family (fixed 29
  // December 2026, phase 14).
  const titleBase = `${origin} to ${destination} Round Trip Cab | Sedan ${rupees(f.sedan)}`;
  const titleLong = `${titleBase}, ${c.km} km each way`;
  const titleShort = `${titleBase}, ${c.km} km`;
  const title = tightenTitle(titleLong.length <= DISPLAY_BUDGET ? titleLong : titleShort.length <= DISPLAY_BUDGET ? titleShort : titleBase);
  const description = tightenDescription(`${origin} to ${destination} round trip by cab: ${c.km} km each way${c.time ? `, ${c.time}` : ''}; sedan ${rupees(f.sedan)}, Ertiga ${rupees(f.ertiga)}, Innova Crysta ${rupees(f.innova)}, two card fares with the same car and driver throughout. Call 7668570551.`);
  return { slug, a, b, origin, destination, cityHref, c, f, sameDayOk, image, inset, hasDestPhoto: !!destHero, gallery, links, others, intro, lead, faqs, pageSlug: `round-trip/${slug}`, meta: { title, description, keywords: `${origin.toLowerCase()} to ${destination.toLowerCase()} round trip cab, ${origin.toLowerCase()} ${destination.toLowerCase()} round trip taxi fare, ${origin.toLowerCase()} to ${destination.toLowerCase()} and back by car, two way cab ${origin.toLowerCase()} ${destination.toLowerCase()}, ${origin.toLowerCase()} to ${destination.toLowerCase()} taxi return` } };
}

export function buildNewRoundTripMetadata(slug) {
  const d = getNewRoundTripData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.origin} to ${d.destination} Round Trip Cab | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildNewRoundTripJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.origin} to ${d.destination} Round Trip Cab`;
  const howTo = getHowToSchema({
    name: `How to book a ${d.origin} to ${d.destination} round trip`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say the dates', text: `Call 7668570551 or WhatsApp the pickup point in ${d.origin}, the day out and the day back.` },
      { name: 'Get the fare in writing', text: `${rupees(d.f.sedan)} for a sedan, two one-way fares on ${d.c.km} km; tolls, parking and the driver's night allowance listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'Out and back', text: `The same car and driver from ${d.origin} to ${d.destination} and home again.` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the fare, the drive and the days`, description: d.meta.description, image: d.image, datePublished: '2026-12-21', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Round Trip Cabs', item: `${SITE_URL}/round-trip` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const places = [getCityPlaceSchema(d.a, { idSlug: `${d.pageSlug}#origin` }), getCityPlaceSchema(d.b, { idSlug: `${d.pageSlug}#destination` })].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Round trip intercity cab', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.origin }, { '@type': 'City', name: d.destination }],
        offers: [...CARS.map((c) => ({ '@type': 'Offer', url, name: `${c.name}, ${d.origin} to ${d.destination} round trip`, priceCurrency: 'INR', price: String(d.f[c.key]), availability: 'https://schema.org/InStock' })), { '@type': 'Offer', url, name: `12-seater tempo traveller, ${d.origin} to ${d.destination} round trip`, priceCurrency: 'INR', price: String(d.f.tempo), availability: 'https://schema.org/InStock' }],
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...places,
    ],
  };
}

// --------------------------------------------------------------------------
// Round trips by city: /round-trip/{city}
// --------------------------------------------------------------------------
export const ROUND_TRIP_CITY_SLUGS = ['agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];
export function isRoundTripCity(slug) { return ROUND_TRIP_CITY_SLUGS.includes(slug); }
export function getRoundTripCityParams() { return ROUND_TRIP_CITY_SLUGS.map((route) => ({ route })); }
export function getRoundTripCities() { return ROUND_TRIP_CITY_SLUGS.map((s) => ({ slug: s, name: cityName(s), href: `/round-trip/${s}` })); }

export function getRoundTripCityData(citySlug) {
  if (!isRoundTripCity(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const name = city.name || city.displayName;
  const byDest = new Map();
  // the family's own pages out of the city, then the new ones, then the root corridors
  for (const r of Object.values(roundTripRoutes)) { if (slugify(r.origin) !== citySlug) continue; byDest.set(slugify(r.destination), { href: `/round-trip/${r.slug}`, kind: 'page', name: r.destination, slug: slugify(r.destination), km: r.distanceKm, time: r.duration, nightHalt: r.nightHalt }); }
  for (const s of NEW_ROUND_TRIP_SLUGS) { if (!s.startsWith(`${citySlug}-to-`)) continue; const b = s.split('-to-')[1]; if (byDest.has(b)) continue; const c = resolveCorridor(citySlug, b); if (!c.km) continue; byDest.set(b, { href: `/round-trip/${s}`, kind: 'page', name: cityName(b), slug: b, km: c.km, time: c.time }); }
  for (const p of knownRoutes) { if (!new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p)) continue; const b = p.slice(citySlug.length + 5); if (byDest.has(b)) continue; const c = resolveCorridor(citySlug, b); if (!c.km) continue; byDest.set(b, { href: p, kind: 'corridor', name: cityName(b), slug: b, km: c.km, time: c.time }); }
  const routes = [...byDest.values()].filter((r) => routeExists(r.href)).map((r) => ({ ...r, f: roundTripFares(r.km), image: placeHero(r.name) || placeHero(r.slug) })).sort((x, y) => x.km - y.km);
  const nearest = routes[0] || null; const farthest = routes[routes.length - 1] || null;
  const pages = routes.filter((r) => r.kind === 'page').length;
  const pickupAreas = (city.pickupAreas || []).slice(0, 14);
  const cityPhoto = placeHero(name) || placeHero(citySlug);
  const image = cityPhoto || CARS[2].image;
  const gallery = cityPhoto ? placeGallery(name, 8) : [];
  const links = [
    { href: '/round-trip', label: 'Every round-trip route', note: 'the hub' },
    { href: `/one-way-cab/${citySlug}`, label: `One-way cabs from ${name}`, note: 'drops only' },
    { href: `/${citySlug}`, label: `Cabs in ${name}`, note: 'the city hub' },
    { href: `/outstation-cabs/${citySlug}`, label: `Outstation from ${name}`, note: 'every corridor' },
    { href: `/taxi-fare/${citySlug}`, label: `${name} taxi fares`, note: 'the card' },
    { href: `/tour-packages-from-${citySlug}`, label: `Tour packages from ${name}`, note: 'with the days set out' },
    { href: `/dzire-hire/${citySlug}`, label: `Dzire hire in ${name}`, note: `₹${PER_KM.sedan}/km` },
    { href: `/innova-crysta-hire/${citySlug}`, label: `Innova Crysta hire in ${name}`, note: `₹${PER_KM.innova}/km` },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${name}`, note: 'billed both ways' },
    { href: '/one-way-vs-round-trip-cab', label: 'One way or round trip', note: 'the comparison' },
  ].filter((l) => routeExists(l.href));
  const others = getRoundTripCities().filter((c) => c.slug !== citySlug);
  const sedanDay = fareFor(OUTSTATION_MIN_KM, 'sedan').amount;
  const intro = `A round trip from ${name} keeps one car and one driver from the pickup to the drop back home, and is billed as two one-way fares from the published card, each leg on the ${OUTSTATION_MIN_KM} km minimum: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga, ₹${PER_KM.innova}/km for an Innova Crysta, and a 12-seater tempo traveller at ₹${rateFrom('deluxe', 12)}/km on the distance both ways. ${nearest ? `${name} to ${nearest.name} at ${nearest.km} km is ${rupees(nearest.f.sedan)} in a sedan` : ''}${farthest && farthest !== nearest ? `; ${name} to ${farthest.name} at ${farthest.km} km is ${rupees(farthest.f.sedan)}` : ''}. ${routes.length} destinations out of ${name} are below, each with the distance the site records and the round-trip fare for the four vehicles; a night away adds only the driver's allowance, at actual.`;
  const lead = [`${routes.length} round trips out of ${name}`, `sedan ₹${PER_KM.sedan}/km, two legs`, nearest ? `${nearest.name} ${rupees(nearest.f.sedan)}` : `${OUTSTATION_MIN_KM} km a day minimum`, 'same car and driver throughout'].join(' · ');
  const faqs = [
    { question: `How much is a round trip cab from ${name}?`, answer: `Two one-way fares from the card, each leg on the ${OUTSTATION_MIN_KM} km minimum: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga, ₹${PER_KM.innova}/km for an Innova Crysta. ${nearest ? `${name} to ${nearest.name} and back (${nearest.km} km each way) is ${rupees(nearest.f.sedan)}, ${rupees(nearest.f.ertiga)} and ${rupees(nearest.f.innova)}.` : ''} Tolls, parking and the driver's night allowance are at actual.` },
    { question: 'Is a round trip cheaper than two one-way cabs?', answer: `It is the same arithmetic, two one-way fares, with one difference that matters: the same car and driver stay with you, wait at the destination and bring you home, so there is no second booking and no waiting for a return car. A group vehicle is the exception, billed on the distance both ways whether you return or not.` },
    { question: `What if I stay a night, or several, at the destination?`, answer: `The round-trip fare does not change for a night away; the driver's night allowance is added at actual and shown on the written fare. Each further day the car waits is a day on the ${OUTSTATION_MIN_KM} km minimum, ${rupees(sedanDay)} for a sedan, ${rupees(fareFor(OUTSTATION_MIN_KM, 'innova').amount)} for an Innova Crysta.` },
    { question: `Can the round trip take in two places?`, answer: 'Yes. A second destination adds its kilometres at the per-km rate and, if it needs a day, a day on the minimum; dispatch writes the whole route and figure before you leave. Several corridors below have the two-stop version on their own page.' },
    { question: `Where in ${name} does the car pick up?`, answer: pickupAreas.length ? `Anywhere: ${pickupAreas.slice(0, 6).join(', ')} and the rest of ${name}, the railway station and the airport where there is one. The driver's name and number are shared before the pickup.` : `Anywhere in ${name}: a home, a hotel, the railway station or the airport. The driver's name and number are shared before the pickup.` },
    { question: 'What is included in a round-trip fare?', answer: 'The car, fuel, the driver and AC for both legs and the waiting at the destination. At actual and itemised: tolls, parking, state entry taxes where a border is crossed, and the driver\'s night allowance for each night away. No booking fee, no surge.' },
  ];
  const title = tightenTitle(`Round Trip Cab from ${name} | ${routes.length} Destinations, Sedan ₹${PER_KM.sedan}/km`);
  const description = tightenDescription(`Round trip cabs from ${name}: ${routes.length} destinations, the same car and driver out and back, two card fares (sedan ₹${PER_KM.sedan}/km, Innova Crysta ₹${PER_KM.innova}/km)${nearest ? `; ${name} to ${nearest.name} ${rupees(nearest.f.sedan)}` : ''}. Call 7668570551.`);
  return { citySlug, city, name, state: city.state, routes, pages, nearest, farthest, pickupAreas, image, hasCityPhoto: !!cityPhoto, gallery, links, others, sedanDay, intro, lead, faqs, pageSlug: `round-trip/${citySlug}`, meta: { title, description, keywords: `round trip cab ${name.toLowerCase()}, ${name.toLowerCase()} round trip taxi, two way cab from ${name.toLowerCase()}, return taxi ${name.toLowerCase()}, ${name.toLowerCase()} to outstation round trip, weekend round trip from ${name.toLowerCase()}` } };
}

export function buildRoundTripCityMetadata(citySlug) {
  const d = getRoundTripCityData(citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `Round Trip Cab from ${d.name} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildRoundTripCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `Round Trip Cab from ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to book a round trip from ${d.name}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say where and for how long', text: `Call 7668570551 or WhatsApp the pickup point in ${d.name}, the destination, the day out and the day back.` },
      { name: 'Get the fare in writing', text: `Two one-way fares on the recorded distance, each on the ${OUTSTATION_MIN_KM} km minimum; tolls, parking and the night allowance listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'Out and back', text: 'The same car and driver throughout, waiting at the destination.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: every destination, the distance and the two-way fare`, description: d.meta.description, image: d.image, datePublished: '2026-12-21', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Round Trip Cabs', item: `${SITE_URL}/round-trip` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Round trip intercity cab', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.name }, ...(d.state ? [{ '@type': 'State', name: d.state }] : [])],
        offers: CARS.map((c) => ({ '@type': 'Offer', url, name: `${c.name}, round trip from ${d.name}, per km each leg`, priceCurrency: 'INR', price: String(PER_KM[c.key]), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PER_KM[c.key]), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km, each leg' } })),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      ...(d.routes.length ? [{ '@type': 'ItemList', '@id': `${url}#routes`, name: `Round trips from ${d.name}`, itemListElement: d.routes.slice(0, 20).map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} to ${r.name} round trip`, url: `${SITE_URL}${r.href}` })) }] : []),
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
