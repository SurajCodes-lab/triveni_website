/**
 * Questions for a city taxi-fare page, derived from that city's own fare table.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Every one of the 18 taxi-fare cities carried six stored FAQs, and measured
 * with the city name neutralised they are **95.3% identical to each other**.
 * The family is the most duplicated on the site: 81.4% of an unrelated
 * sibling's text in common, 13.6% unique share.
 *
 * Compared block by block, Agra against Amritsar, the FAQ block is **1,613
 * characters and 100% identical** — the largest single block on the page and
 * the largest contributor to the family's overlap.
 *
 * WHAT IS GENUINELY THE SAME, AND STAYS THE SAME
 * ----------------------------------------------
 * Measured across all 18 cities:
 *
 *   baseFare          1 distinct value  — the rate card, ₹11 / ₹15 / ₹23
 *   minimumFare       1 distinct value  — ₹300
 *   surcharges        1 distinct value  — night 25% after 11 PM, holiday 10%,
 *                                        airport ₹100
 *   comparisonWithOla 9 distinct values
 *
 * Those are policy, not local colour. A page saying the sedan rate is ₹11/km in
 * Agra and in Amritsar is correct, and manufacturing a difference would be
 * inventing one. The per-km block, the surcharge block and the fleet block are
 * therefore left exactly as they are.
 *
 * WHAT IS GENUINELY LOCAL, AND WAS NOT BEING USED
 * -----------------------------------------------
 *   popularFares  EIGHT real named journeys per city with a distance and a
 *                 fare: "Taj Mahal to Agra Fort, 4 km, ₹300", "Agra Cantt
 *                 Station to Taj Mahal, 6 km, ₹300", "Agra to Mathura, 58 km,
 *                 ₹650". 144 journeys across the family, every one specific to
 *                 its city, and none of it reached the questions.
 *   relatedCities the cities a reader of this page would plausibly go on to
 *   comparisonWithOla  nine distinct values across eighteen cities
 *
 * This is the same shape as the near-city lists, which are the one family on
 * the site at 0.0% overlap: fifteen priced journeys for one origin, and two of
 * them share nothing measurable. The data was already here.
 *
 * Nothing in this file invents a fare, a distance or a place. Every figure comes
 * from the city's record, and a question whose data is missing is not asked.
 */

import { articleFor } from './indefiniteArticle';

const clean = (s) => String(s ?? '').trim();

const hash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
};

const rupee = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

const titleCase = (slug) =>
  String(slug || '').split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

/**
 * @param {object} data  a taxiFareCities record
 * @param {{ limit?: number }} [opts]
 * @returns {{question:string, answer:string}[]}
 */
export function taxiFareFaqs(data, opts = {}) {
  const limit = opts.limit ?? 8;
  const city = clean(data?.city);
  if (!city) return [];

  const fares = (Array.isArray(data?.popularFares) ? data.popularFares : []).filter(
    (f) => f && clean(f.from) && clean(f.to) && Number(f.fare) > 0
  );
  const perKm = data?.baseFare || {};
  const minFare = Number(data?.minimumFare) || null;
  const sur = data?.surcharges || {};
  const ola = data?.comparisonWithOla || {};
  const near = (Array.isArray(data?.relatedCities) ? data.relatedCities : []).map(clean).filter(Boolean);

  // Facts derived from this city's own table, not asserted.
  const sorted = [...fares].sort((a, b) => Number(a.fare) - Number(b.fare));
  const cheapest = sorted[0] || null;
  const dearest = sorted[sorted.length - 1] || null;
  const byDistance = [...fares].sort((a, b) => Number(a.distance) - Number(b.distance));
  const shortest = byDistance[0] || null;
  const longest = byDistance[byDistance.length - 1] || null;
  // Journeys that cost the same despite different distances — the clearest
  // illustration of a minimum fare, and it falls out of the data.
  const atMinimum = fares.filter((f) => minFare && Number(f.fare) <= minFare);
  const airportRun = fares.find((f) => /airport/i.test(`${f.from} ${f.to}`));
  const stationRun = fares.find((f) => /station|cantt|junction|railway/i.test(`${f.from} ${f.to}`));

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts2 = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts2.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ id, question: opts2[hash(`${id}|${city}`) % opts2.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  /* The query the page exists for. Kept in its generated shape — it is the
   * search term, and the rate is the same in every city, which is the honest
   * answer rather than a reason to vary the wording. */
  add(
    'per-km',
    Boolean(perKm.sedan),
    `What is the taxi fare per km in ${city}?`,
    () =>
      `${rupee(perKm.sedan)} per km for an AC sedan${perKm.suv ? `, ${rupee(perKm.suv)} for an SUV` : ''}` +
      `${perKm.tempo ? ` and ${rupee(perKm.tempo)} for a tempo traveller` : ''}. ` +
      (minFare ? `There is a ${rupee(minFare)} minimum, which is what a short hop inside ${city} actually costs. ` : '') +
      `The rate is our published one rather than a local one; what changes between cities is the distances, and ${city}'s are below.`
  );

  /* Everything from here reads this city's own journeys. */
  add(
    'what-trips-cost',
    fares.length >= 3,
    [
      `What do the common ${city} taxi journeys cost?`,
      `How much is a taxi for the usual trips in ${city}?`,
      `What are the fares for popular ${city} routes?`,
    ],
    () =>
      `${list(
        fares.slice(0, 4).map((f) => `${clean(f.from)} to ${clean(f.to)}, ${f.distance} km, ${rupee(f.fare)}`)
      )}. ` +
      (fares.length > 4 ? `${fares.length} of the most-asked ${city} journeys are priced on this page. ` : '') +
      `Fares for the journey, not a meter estimate.`
  );

  add(
    'minimum-fare',
    Boolean(minFare && atMinimum.length >= 2),
    [
      `Why do short ${city} trips cost the same?`,
      `Is there a minimum taxi fare in ${city}?`,
      `What is the smallest fare for ${articleFor(city)} ${city} taxi?`,
    ],
    () =>
      `There is a ${rupee(minFare)} minimum, and ${atMinimum.length} of the ${city} journeys on this page sit at it — ` +
      `${list(atMinimum.slice(0, 3).map((f) => `${clean(f.from)} to ${clean(f.to)} at ${f.distance} km`))}. ` +
      `A ${shortest && Number(shortest.distance) ? `${shortest.distance} km` : 'very short'} hop and a slightly longer one therefore cost the same, ` +
      `because below a certain distance the cost is the car and the driver being committed to you rather than the kilometres covered.`
  );

  add(
    'cheapest-dearest',
    Boolean(cheapest && dearest && Number(dearest.fare) > Number(cheapest.fare)),
    [
      `What is the range of taxi fares in ${city}?`,
      `What is the cheapest and the most expensive ${city} taxi trip?`,
    ],
    () =>
      `From ${rupee(cheapest.fare)} for ${clean(cheapest.from)} to ${clean(cheapest.to)} (${cheapest.distance} km), ` +
      `up to ${rupee(dearest.fare)} for ${clean(dearest.from)} to ${clean(dearest.to)} (${dearest.distance} km). ` +
      (longest && Number(longest.distance) >= 40
        ? `Anything at ${longest.distance} km is really an outstation run rather than a city trip, and it is priced that way.`
        : `Everything on this page is a city or near-city trip; longer journeys are priced from the per-km rate.`)
  );

  add(
    'airport',
    Boolean(airportRun),
    [
      `How much is a taxi to the airport in ${city}?`,
      `What does an airport transfer cost in ${city}?`,
    ],
    () =>
      `${clean(airportRun.from)} to ${clean(airportRun.to)} is ${airportRun.distance} km at ${rupee(airportRun.fare)}. ` +
      (sur.airport ? `An airport pickup carries ${clean(sur.airport)}, which covers the parking and the entry charge at the terminal. ` : '') +
      `The waiting clock on an arrival starts when your flight actually lands rather than when it was scheduled to, so a tracked delay is not a surcharge.`
  );

  add(
    'station',
    Boolean(stationRun),
    [
      `What does a taxi from the station cost in ${city}?`,
      `How much is a railway station pickup in ${city}?`,
    ],
    () =>
      `${clean(stationRun.from)} to ${clean(stationRun.to)} is ${stationRun.distance} km at ${rupee(stationRun.fare)}. ` +
      `Share your train number when you book and the driver tracks it, so an arrival that runs late does not cost you the booking.`
  );

  add(
    'night-holiday',
    Boolean(sur.night || sur.holiday),
    [
      `Is ${articleFor(city)} ${city} taxi more expensive at night?`,
      `Are there surcharges on ${articleFor(city)} ${city} taxi?`,
    ],
    () =>
      `${sur.night ? `A night surcharge of ${clean(sur.night)}` : ''}` +
      `${sur.night && sur.holiday ? `, and ${clean(sur.holiday)} on public holidays` : sur.holiday ? `A holiday surcharge of ${clean(sur.holiday)}` : ''}. ` +
      `Those are the only two time-based additions, and they are stated before you book.`
  );

  add(
    'vs-app',
    Boolean(ola.ola && ola.triveni),
    [
      `Is ${articleFor(city)} ${city} taxi cheaper than Ola or Uber?`,
      `How does ${articleFor(city)} ${city} taxi compare with an app cab?`,
    ],
    () =>
      `On the per-km rate, ${clean(ola.triveni)} against ${clean(ola.ola)} for an app cab in ${city}` +
      `${ola.savings ? ` — about ${clean(ola.savings)} less` : ''}. ` +
      `An app rate also moves with demand and ours does not, so the gap is widest when you most need a car.`
  );

  add(
    'nearby',
    near.length >= 2,
    [
      `Which other cities nearby have published fares?`,
      `Where else can I see taxi fares near ${city}?`,
    ],
    () =>
      `${list(near.slice(0, 4).map(titleCase))} each have their own fare page with their own journeys priced. ` +
      `The per-km rate is the same across all of them; the journeys and the distances are not, which is why they are separate pages rather than one.`
  );

  const out = [];
  const seen = new Set();
  for (const q of bank) {
    const key = q.question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ question: q.question, answer: q.answer });
    if (out.length >= limit) break;
  }
  return out;
}

export default taxiFareFaqs;
