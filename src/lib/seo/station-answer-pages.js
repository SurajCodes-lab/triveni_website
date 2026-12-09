// src/lib/seo/station-answer-pages.js
//
// Seven stations have two pages for one search: a root page (/new-delhi-station-taxi)
// and a railway-family page (/railway-station-taxi/new-delhi). Week 61, lever 1:
// one page is the answer and the other links to it by name; nothing is redirected.
// Which page is the answer was read from the 28-day Search Console export to
// 9 Dec 2026 (the page the engine already shows higher, by clicks and position):
//
//   new-delhi    railway 6.15 / 54 clicks   root 9.67 / 14     -> railway
//   nizamuddin   railway 3.93 / 38          root 6.12 / 35     -> railway
//   jaipur       railway 8.13 / 10          root not listed    -> railway
//   agra-cantt   railway 7.48 / 4           root 7.24 / 12     -> railway (near tie; the family with the station schema and the terms block)
//   agra-fort    neither listed                                 -> railway (family default)
//   mathura      root 5.65 / 21             railway not listed -> root
//   ajmer        root 4.67 / 8              railway not listed -> root
//
// Re-read at the next export; a pair whose answer flips is changed here, nowhere else.

export const STATION_PAIRS = {
  'new-delhi-station-taxi': { railway: 'new-delhi', answer: 'railway' },
  'hazrat-nizamuddin-station-taxi': { railway: 'nizamuddin', answer: 'railway' },
  'agra-cantt-station-taxi': { railway: 'agra-cantt', answer: 'railway' },
  'agra-fort-station-taxi': { railway: 'agra-fort', answer: 'railway' },
  'jaipur-junction-station-taxi': { railway: 'jaipur', answer: 'railway' },
  'mathura-junction-station-taxi': { railway: 'mathura', answer: 'root' },
  'ajmer-junction-station-taxi': { railway: 'ajmer', answer: 'root' },
};

/** For a root station page: the railway page to name, when the railway page is the answer. */
export function answerLinkForRoot(rootSlug, stationName) {
  const pair = STATION_PAIRS[rootSlug];
  if (!pair || pair.answer !== 'railway') return null;
  return { href: `/railway-station-taxi/${pair.railway}`, label: `${stationName} taxi: fares by destination, the pickup point and the terms` };
}

/** For a railway station page: the root page to name, when the root page is the answer. */
export function answerLinkForRailway(railwaySlug, stationName) {
  const entry = Object.entries(STATION_PAIRS).find(([, p]) => p.railway === railwaySlug && p.answer === 'root');
  if (!entry) return null;
  return { href: `/${entry[0]}`, label: `${stationName} taxi: local drops, sightseeing packages and the vehicles` };
}
