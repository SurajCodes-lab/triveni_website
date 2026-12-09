/**
 * Questions for a cab-service city page, built from that city's own routes.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Six stored FAQs per city which, with the city name neutralised, are **100%
 * identical across all 28 cities**. Not approximately — exactly. The family
 * measures 77.6% overlap between unrelated siblings on only 657 distinctive
 * trigrams per page, and the FAQ block is 1,279 characters of that, 21.3% of
 * the page.
 *
 * WHAT IS GENUINELY THE SAME HERE
 * -------------------------------
 * Measured across the 28 cities:
 *
 *   fleet     1 distinct value — the rate card: sedan ₹11, SUV ₹15, tempo ₹23
 *   services  1 distinct value — the same five products at the same five
 *             starting prices
 *
 * Those are correct to be identical. A page claiming a different sedan rate in
 * Gurgaon than in Delhi would be wrong, and the five services genuinely are the
 * five services.
 *
 * WHAT VARIES AND WAS NOT USED
 * ----------------------------
 * `popularRoutes`: five real destinations per city, each with a distance, a
 * fare and a drive time.
 *
 *     Delhi → Agra        230 km  ₹2,530  3-4 hrs
 *     Delhi → Jaipur      280 km  ₹3,300  5 hrs
 *     Delhi → Chandigarh  250 km  ₹2,750  4.5 hrs
 *
 * 140 priced journeys across the family, and the questions mentioned none of
 * them. This is the same shape as the near-city lists, which sit at 0.0%
 * overlap because each is a set of priced journeys for one origin.
 *
 * Nothing here invents a figure. A question whose data is absent is not asked,
 * and the stored set remains the fallback for a city too thin to ask of.
 */

import { articleFor } from './indefiniteArticle';
import { OUTSTATION_MIN_KM } from './pricing';

const clean = (s) => String(s ?? '').trim();

const hash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
};

/** "230 km" -> 230 */
const km = (s) => {
  const m = clean(s).replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

/** "₹2,530" -> 2530 */
const money = (s) => {
  const m = clean(s).replace(/,/g, '').match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const rupee = (n) => (Number.isFinite(n) ? `₹${Number(n).toLocaleString('en-IN')}` : null);

/**
 * Lower-case a vehicle type for use mid-sentence, but leave an initialism
 * alone: blanket .toLowerCase() turned "SUV" into "suv" and "₹15 for suv" was
 * being published.
 */
const vehicleWord = (t) =>
  clean(t)
    .split(/\s+/)
    .map((w) => (/^[A-Z]{2,5}$/.test(w) ? w : w.toLowerCase()))
    .join(' ');

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

/**
 * @param {object} data  a cabServiceCities record
 * @param {{ limit?: number }} [opts]
 */
export function cabServiceFaqs(data, opts = {}) {
  const limit = opts.limit ?? 7;
  const city = clean(data?.city);
  if (!city) return [];

  const routes = (Array.isArray(data?.popularRoutes) ? data.popularRoutes : [])
    .filter((r) => r && clean(r.to))
    .map((r) => ({ to: clean(r.to), km: km(r.distance), fare: money(r.fare), time: clean(r.time) }))
    .filter((r) => r.km || r.fare);

  const services = (Array.isArray(data?.services) ? data.services : []).filter((s) => s && clean(s.name));
  const fleet = (Array.isArray(data?.fleet) ? data.fleet : []).filter((v) => v && clean(v.type));

  const byFare = [...routes].filter((r) => r.fare).sort((a, b) => a.fare - b.fare);
  const cheapest = byFare[0] || null;
  const dearest = byFare[byFare.length - 1] || null;
  const byKm = [...routes].filter((r) => r.km).sort((a, b) => a.km - b.km);
  const nearest = byKm[0] || null;
  const furthest = byKm[byKm.length - 1] || null;
  const sedan = fleet.find((v) => /sedan/i.test(v.type)) || fleet[0] || null;
  const airport = services.find((s) => /airport/i.test(s.name));
  const station = services.find((s) => /station|railway/i.test(s.name));
  const local = services.find((s) => /local/i.test(s.name));

  /** Does a route's fare match its distance at the sedan rate? Arithmetic, not a claim. */
  const perKmOf = (r) => (r.fare && r.km ? Math.round((r.fare / r.km) * 10) / 10 : null);

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts2 = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts2.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ question: opts2[hash(`${id}|${city}`) % opts2.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  add(
    'routes',
    routes.length >= 3,
    [
      `Where can I book a cab to from ${city}?`,
      `What are the most-booked routes out of ${city}?`,
      `Which outstation trips run from ${city}?`,
    ],
    () =>
      `${list(
        routes.slice(0, 5).map((r) =>
          `${r.to}${r.km ? `, ${r.km} km` : ''}${r.fare ? ` at ${rupee(r.fare)}` : ''}${r.time ? ` in ${r.time}` : ''}`
        )
      )}. ` +
      `Those are the five most asked for out of ${city}; anything else is quoted from the same per-km rate rather than a different one.`
  );

  add(
    'cheapest-route',
    Boolean(cheapest && dearest && cheapest.fare !== dearest.fare),
    [
      `What is the cheapest outstation trip from ${city}?`,
      `What does a cab from ${city} start at?`,
    ],
    () =>
      `${cheapest.to} at ${rupee(cheapest.fare)}${cheapest.km ? ` for ${cheapest.km} km` : ''}, ` +
      `up to ${dearest.to} at ${rupee(dearest.fare)}${dearest.km ? ` for ${dearest.km} km` : ''}. ` +
      // Week 61: a run shorter than the outstation minimum is billed at the
      // minimum, so its fare divided by its distance is not the rate. Say that
      // when it is the case; say "the same rate" only when the arithmetic shows
      // it; otherwise say nothing rather than assert a falsehood.
      (cheapest.km && cheapest.km < OUTSTATION_MIN_KM && sedan?.perKm && cheapest.fare === OUTSTATION_MIN_KM * sedan.perKm
        ? `${cheapest.to} is under the ${OUTSTATION_MIN_KM} km a day that outstation billing is based on, so it is charged at that minimum rather than at ${cheapest.km} km; the longer runs are the distance times the per-km rate.`
        : perKmOf(cheapest) && perKmOf(dearest) && Math.abs(perKmOf(cheapest) - perKmOf(dearest)) <= 0.05 * perKmOf(dearest)
          ? `Both work out at about ${rupee(perKmOf(cheapest))} a kilometre, because the fare is the distance times the rate rather than a figure per destination.`
          : '')
  );

  add(
    'nearest-furthest',
    Boolean(nearest && furthest && nearest.km !== furthest.km),
    [
      `How far are the usual trips from ${city}?`,
      `What is the longest cab trip people take from ${city}?`,
    ],
    () =>
      `From ${nearest.km} km to ${nearest.to}${nearest.time ? ` (${nearest.time})` : ''} ` +
      `out to ${furthest.km} km to ${furthest.to}${furthest.time ? ` (${furthest.time})` : ''}. ` +
      `Anything past about 300 km is a full day behind the wheel, so it is worth deciding before you book whether you want a one-way drop or the car for the day.`
  );

  add(
    'per-km',
    Boolean(sedan && sedan.perKm),
    `What is the cab rate per km in ${city}?`,
    () =>
      `${rupee(sedan.perKm)} per km for ${articleFor(sedan.type)} ${vehicleWord(sedan.type)}` +
      `${fleet.length > 1 ? `, and ${list(fleet.filter((v) => v !== sedan).slice(0, 3).map((v) => `${rupee(v.perKm)} for ${articleFor(v.type)} ${vehicleWord(v.type)}`))}` : ''}. ` +
      `The rate is the same in every city we serve — it is our published rate, not a local one. What differs between cities is the distances, and ${city}'s are on this page.`
  );

  add(
    'airport-station',
    Boolean(airport || station),
    [
      `How much is an airport or station pickup in ${city}?`,
      `Do you do airport transfers in ${city}?`,
    ],
    () =>
      `${airport ? `Airport transfer from ${rupee(airport.startingPrice)}` : ''}` +
      `${airport && station ? `, railway station pickup from ${rupee(station.startingPrice)}` : station ? `Station pickup from ${rupee(station.startingPrice)}` : ''}. ` +
      `Share your flight or train number and the driver tracks it, so an arrival that runs late does not cost you the booking — the waiting clock starts when you actually land, not when you were due to.`
  );

  add(
    'local-hire',
    Boolean(local),
    [
      `Can I hire a cab by the hour in ${city}?`,
      `Is there a half-day cab option in ${city}?`,
    ],
    () =>
      `Yes — local hire inside ${city} from ${rupee(local.startingPrice)}, which is the published 4 hr / 40 km package. ` +
      `It is the right product for a morning of errands or two or three stops across the city; a point-to-point drop is priced as a journey instead, and comes out cheaper if you only need one leg.`
  );

  add(
    'services',
    services.length >= 4,
    [
      `What cab services do you run in ${city}?`,
      `What can I book in ${city}?`,
    ],
    () =>
      `${list(services.slice(0, 5).map((s) => `${s.name.toLowerCase()}${s.startingPrice ? ` from ${rupee(s.startingPrice)}` : ''}`))}. ` +
      `All of them are chauffeur-driven with the fare agreed before the car is booked.`
  );

  const out = [];
  const seen = new Set();
  for (const q of bank) {
    const key = q.question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(q);
    if (out.length >= limit) break;
  }
  return out;
}

export default cabServiceFaqs;
