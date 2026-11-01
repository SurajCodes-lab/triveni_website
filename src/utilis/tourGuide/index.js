// src/utilis/tourGuide/index.js
//
// One import surface for the guide-hire family, and the slug lists the sitemap
// and the route manifest read.
//
// The family is:
//
//   /tour-guide                               the service hub (pre-existing, rebuilt)
//   /tour-guide-charges                       the published rate card
//   /private-tour-with-guide-and-driver       guide + vehicle + driver
//   /{city}-tour-guide                        8 city guide-hire pages
//   /{language}-speaking-tour-guide-{city}    80 city x language pages
//   /{monument}-guide                         10 monument guide-fee pages
//   /licensed-tour-guides-india               the licence explainer
//   /how-to-hire-a-tour-guide-in-india        the how-to
//   /our-tour-guides                          the guide roster
//   /tour-guide-reviews                       the review page
//   /tours-with-guide/*                       the pre-existing tour pages
//
// Every slug below is derived from the data rather than hardcoded, which is the
// lesson of Week 53: five families that grew that week kept their stale
// hardcoded sitemap lists and the new pages fell through to the catch-all
// sweep at priority 0.6.

export {
  GUIDE_DAY_RATE, HALF_DAY_FACTOR, GUIDE_RATE_RANGE,
  HALF_DAY_VEHICLE, FULL_DAY_VEHICLE, VEHICLE_LABELS,
  guideDayRate, guideHalfDayRate, guideRates, rateCardRows,
} from './rates';

export {
  GUIDE_LANGUAGES, GUIDE_LANGUAGE_ORDER, LICENCE_BASIS,
  getLanguage, allLanguages, languagesByRate,
} from './languages';

export {
  GUIDE_CITIES, GUIDE_CITY_ORDER, CITY_GUIDE_SLUGS,
  getCity, allCities, ticketedMonuments,
  cityMonuments, monumentImage,
} from './cities';

export { CITY_LANGUAGE_NOTES, getCityLanguageNote } from './cityLanguageNotes';

export {
  MONUMENT_GUIDES, MONUMENT_GUIDE_ORDER, MONUMENT_GUIDE_SLUGS,
  getMonumentGuide, getMonumentGuideBySlug, allMonumentGuides, monumentCity,
} from './monuments';

import { GUIDE_CITIES, GUIDE_CITY_ORDER } from './cities';
import { GUIDE_LANGUAGE_ORDER, GUIDE_LANGUAGES } from './languages';
import { MONUMENT_GUIDES, MONUMENT_GUIDE_ORDER } from './monuments';

/** `/spanish-speaking-tour-guide-delhi` from ('spanish','delhi'). */
export function cityLanguageSlug(langKey, cityKey) {
  return `${langKey}-speaking-tour-guide-${cityKey}`;
}

/** Reverse of cityLanguageSlug. Returns null for anything that is not one. */
export function parseCityLanguageSlug(slug) {
  const m = /^([a-z]+)-speaking-tour-guide-([a-z]+)$/.exec(String(slug || ''));
  if (!m) return null;
  const [, langKey, cityKey] = m;
  if (!GUIDE_LANGUAGES[langKey] || !GUIDE_CITIES[cityKey]) return null;
  return { langKey, cityKey };
}

/** All 80 city-and-language slugs, language-major so the order is stable. */
export const CITY_LANGUAGE_SLUGS = GUIDE_LANGUAGE_ORDER.flatMap((lang) =>
  GUIDE_CITY_ORDER.map((city) => cityLanguageSlug(lang, city))
);

/** The commercial, trust and hub pages, which are hand-built rather than generated. */
export const GUIDE_STATIC_PAGES = [
  { path: '/tour-guide', layer: 'Service hub' },
  { path: '/tour-guide-charges', layer: 'Commercial' },
  { path: '/private-tour-with-guide-and-driver', layer: 'Commercial' },
  { path: '/licensed-tour-guides-india', layer: 'Trust' },
  { path: '/how-to-hire-a-tour-guide-in-india', layer: 'Trust' },
  { path: '/our-tour-guides', layer: 'Trust' },
  { path: '/tour-guide-reviews', layer: 'Trust' },
];

/** The three multi-day guided itineraries added under the tours hub. */
export const GUIDE_ITINERARY_SLUGS = [
  'golden-triangle-4-day-with-guide',
  'golden-triangle-6-day-with-guide',
  'golden-triangle-with-ranthambore-guide',
];

/**
 * Every path in the guide-hire family that this build produces, for the sitemap.
 * Does NOT include /tours-with-guide/* — that family enumerates itself from
 * toursWithGuideData and is already listed.
 */
export function allGuideHirePaths() {
  return [
    ...GUIDE_STATIC_PAGES.map((p) => p.path),
    ...GUIDE_CITY_ORDER.map((k) => `/${GUIDE_CITIES[k].slug}`),
    ...MONUMENT_GUIDE_ORDER.map((k) => `/${MONUMENT_GUIDES[k].slug}`),
    ...CITY_LANGUAGE_SLUGS.map((s) => `/${s}`),
  ];
}

/** Count by layer, used by the hub page to state the size of the surface honestly. */
export function guideFamilySize() {
  return {
    cities: GUIDE_CITY_ORDER.length,
    languages: GUIDE_LANGUAGE_ORDER.length,
    cityLanguage: CITY_LANGUAGE_SLUGS.length,
    monuments: MONUMENT_GUIDE_ORDER.length,
    total: allGuideHirePaths().length,
  };
}
