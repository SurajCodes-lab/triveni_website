/**
 * Questions for a round-trip route, computed from that route's own numbers.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Six stored FAQs per route. Measured across the 79 routes with the place names
 * neutralised:
 *
 *   faqs                91.2%
 *   suggestedItinerary   6.6%
 *   localTip             0.0%
 *   bestTime             0.0%
 *
 * The same pattern as every family audited this week: the hand-written content
 * is genuinely per-route and the questions were not reading it. The family
 * reports 69.9% overlap at 15.4% unique share.
 *
 * THE FACT THIS FAMILY ALONE HAS
 * ------------------------------
 * A round-trip record carries both `totalRoundTripKm` and `totalBillableKm`, and
 * on most routes they differ:
 *
 *     Delhi to Lansdowne   500 km travelled   600 km billed
 *
 * That gap is the 300 km per day minimum, and it is the single most useful thing
 * on the page — it is what makes a round trip cost more than twice a one-way on
 * a short route, and it is the question a customer actually has when the quote
 * arrives. It was in the data and in none of the questions.
 *
 * The night halt is the same kind of fact: `nightHalt` and `driverAllowance` are
 * per-route and decide whether the ₹300 applies at all.
 *
 * Nothing here invents a figure. Every number is on the record or is arithmetic
 * over it, and a question whose data is absent is not asked.
 */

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

const rupee = (n) => (Number.isFinite(Number(n)) ? `₹${Number(n).toLocaleString('en-IN')}` : null);

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

/**
 * @param {object} r  a roundTripRoutes record
 */
export function roundTripFaqs(r) {
  const a = clean(r?.origin);
  const b = clean(r?.destination);
  if (!a || !b) return [];

  const oneWayKm = Number(r?.distanceKm) || null;
  const tripKm = Number(r?.totalRoundTripKm) || (oneWayKm ? oneWayKm * 2 : null);
  const billedKm = Number(r?.totalBillableKm) || null;
  const duration = clean(r?.duration);
  const highway = clean(r?.highway);
  const fares = r?.cabFares || {};
  const sedan = clean(fares.sedan);
  const suv = clean(fares.suv);
  const tempo = clean(fares.tempo);
  const sedanRaw = Number(r?.sedanRaw) || null;
  const allowance = clean(r?.driverAllowance);
  const halt = Boolean(r?.nightHalt);
  const itinerary = (Array.isArray(r?.suggestedItinerary) ? r.suggestedItinerary : []).filter((d) => d && clean(d.title));
  const inclusions = (Array.isArray(r?.inclusions) ? r.inclusions : []).map(clean).filter(Boolean);
  const exclusions = (Array.isArray(r?.exclusions) ? r.exclusions : []).map(clean).filter(Boolean);
  const bestTime = clean(r?.bestTime);
  const tip = clean(r?.localTip);

  const days = itinerary.length || null;
  const padding = billedKm && tripKm && billedKm > tripKm ? billedKm - tripKm : 0;

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ question: opts[hash(`${id}|${a}|${b}`) % opts.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  /* The query, answered with this route's figures. */
  add(
    'fare',
    Boolean(sedan && tripKm),
    `What does a round trip cab from ${a} to ${b} cost?`,
    () =>
      `${sedan} in a sedan${suv ? `, ${suv} in an SUV` : ''}${tempo ? ` and ${tempo} in a tempo traveller` : ''} ` +
      `for the ${tripKm} km there and back. ` +
      `${duration ? `Each leg is about ${duration}. ` : ''}` +
      `${exclusions.length ? `${list(exclusions.slice(0, 3).map((x) => x.toLowerCase().replace(/\s*\(.*?\)\s*/g, '')))} are charged at actual on top.` : ''}`
  );

  /* The fact only a round-trip page has. */
  add(
    'billable',
    padding > 0 && Boolean(billedKm && tripKm),
    [
      `Why is the ${a} to ${b} round trip billed for more kilometres than it covers?`,
      `What is the billable distance on a ${a} to ${b} round trip?`,
    ],
    () =>
      `You travel ${tripKm} km and the fare is calculated on ${billedKm} km, a difference of ${padding} km. ` +
      `That is the ${OUTSTATION_MIN_KM} km per day minimum: an outstation hire bills ${OUTSTATION_MIN_KM} km a day whether or not the car covers it, ` +
      `because for ${days ? `${days} days` : 'the period'} the vehicle and the driver are committed to you and cannot take other work. ` +
      `${sedanRaw && billedKm ? `At ${rupee(Math.round(sedanRaw / billedKm))} a kilometre on the sedan, the ${padding} km you are not driving is what the standing time costs. ` : ''}` +
      `It is stated here rather than discovered when the quote arrives.`
  );

  add(
    'no-padding',
    padding === 0 && Boolean(billedKm && tripKm),
    [
      `Is the ${a} to ${b} round trip billed on actual distance?`,
      `What distance is the ${a} to ${b} round trip charged on?`,
    ],
    () =>
      `Yes — ${tripKm} km travelled and ${billedKm} km billed, the same figure. ` +
      `At this distance the journey already exceeds the ${OUTSTATION_MIN_KM} km per day minimum, so the minimum never comes into it and you pay for the road you actually cover. ` +
      `On shorter round trips the two numbers diverge and the fare looks higher than the distance suggests.`
  );

  add(
    'nights',
    Boolean(halt && allowance),
    [
      `Does the ${a} to ${b} round trip need an overnight stay?`,
      `Is there a night charge on the ${a} to ${b} round trip?`,
    ],
    () =>
      `Yes — ${days ? `the suggested itinerary is ${days} days` : 'this is an overnight trip'}, so the driver's night allowance of ${allowance.replace(/^₹/, '₹')} applies. ` +
      `It goes to the driver for his food and bed rather than to us, which is why it is itemised instead of folded into the fare. ` +
      `${inclusions.length ? `The fare itself covers ${list(inclusions.slice(0, 3).map((x) => x.toLowerCase()))}.` : ''}`
  );

  add(
    'same-day',
    Boolean(!halt && tripKm),
    [
      `Can the ${a} to ${b} round trip be done in a day?`,
      `Is ${a} to ${b} and back a same-day trip?`,
    ],
    () =>
      `Yes — ${tripKm} km${duration ? ` with about ${duration} each way` : ''} is a long day but a normal one with a chauffeur. ` +
      `No night allowance applies on a same-day return, however late the car gets back. ` +
      `An early start is the whole trick: the hour saved at the beginning is the hour you are not driving in the dark at the end.`
  );

  add(
    'itinerary',
    itinerary.length >= 2,
    [
      `What does the ${a} to ${b} itinerary look like?`,
      `How are the days split on a ${a} to ${b} round trip?`,
    ],
    () =>
      `${itinerary
        .slice(0, 3)
        .map((d) => `Day ${d.day || ''}: ${clean(d.title)} — ${clean(d.description).split(/(?<=[.!?])\s/)[0]}`)
        .join(' ')} ` +
      `That is a suggestion rather than a fixed package; tell us what you want to add or drop and the driver is briefed before the day.`
  );

  add(
    'best-time',
    Boolean(bestTime),
    [
      `When is the best time for the ${a} to ${b} round trip?`,
      `What season suits a ${b} trip?`,
    ],
    () => `${bestTime}${/[.!?]$/.test(bestTime) ? '' : '.'}`
  );

  add(
    'local',
    Boolean(tip),
    [
      `Anything worth knowing about ${b} before we go?`,
      `What should we know about ${b} itself?`,
    ],
    () => `${tip}${/[.!?]$/.test(tip) ? '' : '.'}`
  );

  add(
    'driver-stays',
    true,
    [
      `Does the same driver stay for the whole ${a} to ${b} trip?`,
      `Do we keep the same car and driver?`,
    ],
    () =>
      `Yes, the same ${highway ? 'vehicle and driver' : 'car and driver'} for both legs and everything in between. ` +
      `${highway ? `They know ${highway} and will not be reading it off a phone. ` : ''}` +
      `That is most of the point of booking it as one hire rather than two one-ways — the driver learns your timings on the first day instead of starting cold on the second.`
  );

  const out = [];
  const seen = new Set();
  for (const q of bank) {
    const key = q.question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(q);
  }
  return out;
}

export default roundTripFaqs;
