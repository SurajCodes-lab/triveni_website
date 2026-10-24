/**
 * Questions for a vehicle-hire route page, from the route and the vehicle.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Ten stored FAQs per entry across 105 entries, measured on both axes with the
 * place names neutralised:
 *
 *                              faqs    whyThisVehicle
 *   same vehicle, diff route   93.8%        92.3%
 *   diff vehicle, same route   85.7%         1.4%
 *   both different             81.6%         0.0%
 *
 * The `whyThisVehicle` block is exactly right: 92.3% shared between two routes
 * for the same vehicle, because it is about the vehicle, and 0.0% between two
 * different vehicles on different routes. It is the model for what this family
 * should look like.
 *
 * The FAQs were 81–94% shared on every axis — the only block on the page that
 * varied with neither the route nor the vehicle. The family reports 60.6%
 * overlap at **4.3% unique share**, and this was the cause.
 *
 * WHAT THE RECORD HOLDS
 * ---------------------
 * Route axis: distance, duration, the highway by name, five named stops.
 * Vehicle axis: seating, luggage, fuel type, what it is ideal for, features.
 * Both: the one-way fare, the per-km rate, the round-trip fare, a six-line fare
 * breakdown, and per-entry inclusions and exclusions.
 *
 * Every answer below combines the two, so changing either axis changes the text.
 *
 * A DISCREPANCY DELIBERATELY NOT "FIXED"
 * --------------------------------------
 * Three of the six vehicle types price differently here from pricing.js:
 *
 *   innova               ₹14/km   rate card says 18
 *   ertiga               ₹13/km   rate card says 15
 *   traveller-12-seater  ₹20/km   rate card says 23 (tempo)
 *   innova-crysta        ₹18/km   matches
 *   dzire                ₹11/km   matches
 *
 * The Innova pair is probably not an error: this family distinguishes a plain
 * Innova from an Innova Crysta, and the card's single `innova: 18` matches the
 * Crysta, so ₹14 for the older model is a coherent two-tier offer. The Ertiga
 * and tempo gaps are harder to explain that way.
 *
 * Nothing was changed, because either direction risks publishing a wrong price
 * and the data cannot settle which is right. The fares on these pages are
 * computed from the per-km values stored here, so this file reads them rather
 * than asserting any rate of its own. It is raised in the week's record for a
 * decision.
 */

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
 * @param {object} e     a vehicle-route entry
 * @param {object} spec  the vehicle spec (name, seating, luggage, fuelType, idealFor, features)
 */
export function vehicleHireFaqs(e, spec) {
  const a = clean(e?.origin);
  const b = clean(e?.destination);
  const name = clean(spec?.name) || clean(e?.vehicleType);
  if (!a || !b || !name) return [];

  const km = Number(e?.distanceKm) || null;
  const duration = clean(e?.duration);
  const highway = clean(e?.highway);
  const stops = (Array.isArray(e?.stops) ? e.stops : []).map(clean).filter(Boolean);
  const fare = Number(e?.fare) || null;
  const perKm = Number(e?.perKm) || null;
  const roundTrip = Number(e?.roundTripFare) || null;
  const inclusions = (Array.isArray(e?.inclusions) ? e.inclusions : []).map(clean).filter(Boolean);
  const exclusions = (Array.isArray(e?.exclusions) ? e.exclusions : []).map(clean).filter(Boolean);
  const why = (Array.isArray(e?.whyThisVehicle) ? e.whyThisVehicle : []).filter((w) => w && clean(w.title));

  const seats = clean(spec?.seating);
  const luggage = clean(spec?.luggage);
  const fuel = clean(spec?.fuelType);
  const idealFor = clean(spec?.idealFor);
  const features = (Array.isArray(spec?.features) ? spec.features : []).map(clean).filter(Boolean);

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ question: opts[hash(`${id}|${name}|${a}|${b}`) % opts.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  /* The query the page exists for. Both axes in one sentence. */
  add(
    'fare',
    Boolean(fare && km),
    `How much does it cost to hire ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name} from ${a} to ${b}?`,
    () =>
      `${rupee(fare)} one way for the ${km} km${perKm ? `, which is the ${rupee(perKm)} per km rate for ${name}` : ''}. ` +
      `${roundTrip ? `A round trip is ${rupee(roundTrip)} rather than double, because the return leg is billed at the same rate over the same distance and the vehicle is already with you. ` : ''}` +
      `${duration ? `Allow ${duration} for the drive. ` : ''}` +
      `${inclusions.length ? `The fare covers ${list(inclusions.slice(0, 3).map((x) => x.toLowerCase()))}.` : ''}`
  );

  add(
    'why-this-vehicle',
    why.length >= 2 && Boolean(km),
    [
      `Is ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name} the right choice for ${a} to ${b}?`,
      `Why hire ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name} for this route?`,
    ],
    () =>
      `${clean(why[0].desc || why[0].title)} ` +
      `${why.length > 1 ? `${clean(why[1].desc || why[1].title)} ` : ''}` +
      `Over ${km} km${duration ? ` and ${duration}` : ''} that is the part you notice.`
  );

  add(
    'capacity',
    Boolean(seats && km),
    [
      `How many people and how much luggage fit for ${a} to ${b}?`,
      `Will our group and bags fit in ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name} to ${b}?`,
    ],
    () =>
      `${seats}${luggage ? ` with ${luggage}` : ''}. ` +
      `${idealFor ? `It suits ${idealFor.toLowerCase()}. ` : ''}` +
      `On ${km} km the luggage matters more than the seat count — a vehicle full to its seating limit with bags on knees is a different journey from the same vehicle one passenger lighter, and we would rather move you up a size than have you find that out on the road.`
  );

  add(
    'route',
    Boolean(highway && stops.length >= 2),
    [
      `What route does the ${a} to ${b} drive take?`,
      `Which road and which stops, ${a} to ${b}?`,
    ],
    () =>
      `${highway}, through ${list(stops.slice(0, 4))}${stops.length > 4 ? ` and ${stops.length - 4} more` : ''}. ` +
      `${km && duration ? `${km} km and ${duration} with normal breaks. ` : ''}` +
      `${fuel ? `The ${name} runs on ${fuel.toLowerCase()}, so refuelling on this route is routine rather than something to plan around.` : ''}`
  );

  add(
    'round-trip',
    Boolean(roundTrip && fare),
    [
      `Is a round trip cheaper than two one-way hires, ${a} to ${b}?`,
      `What does the return journey cost?`,
    ],
    () =>
      `${rupee(roundTrip)} for the round trip against ${rupee(fare)} one way, so the return leg costs ${rupee(roundTrip - fare)} rather than another full fare. ` +
      `A round trip keeps the same ${name} and the same driver for both legs, which is the practical reason to book it as one job rather than two.`
  );

  add(
    'features',
    features.length >= 3,
    [
      `What is in the ${name} we would get?`,
      `What condition and features does the ${name} come with?`,
    ],
    () =>
      `${list(features.slice(0, 5).map((f) => f.toLowerCase()))}. ` +
      `${seats ? `${seats}${luggage ? `, ${luggage}` : ''}. ` : ''}` +
      `We send photos of the actual vehicle at confirmation rather than a stock image, because a model name is not a condition report.`
  );

  add(
    'excluded',
    exclusions.length >= 2,
    [
      `What is not in the ${a} to ${b} fare?`,
      `What costs extra on this hire?`,
    ],
    () =>
      `${list(exclusions.slice(0, 4).map((x) => x.toLowerCase()))}. ` +
      `${inclusions.length ? `Everything else — ${list(inclusions.slice(0, 4).map((x) => x.toLowerCase()))} — is inside the ${rupee(fare)}.` : ''}`
  );

  add(
    'booking',
    true,
    `How do I book the ${name} for ${a} to ${b}?`,
    `Call or WhatsApp +91 7668570551 with the date, the pickup address and the passenger count. The ${rupee(fare)} is fixed at booking, and the driver's details come through before the journey rather than on the morning.`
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

export default vehicleHireFaqs;
