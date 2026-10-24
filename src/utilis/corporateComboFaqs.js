/**
 * Questions for a corporate city × industry page, built from both halves.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Corporate service is 140 pages at **2.2% unique share** — the worst figure in
 * the whole uniqueness audit. 97.8% of each page appears on a sibling, on only
 * 787 distinctive trigrams.
 *
 * The cause is structural rather than lazy. A page is a city crossed with an
 * industry, and both halves are shared in one direction:
 *
 *   Delhi × IT   shares its IT half with Jaipur × IT
 *                shares its Delhi half with Delhi × BPO
 *
 * Its FAQ was three generated questions that used only the city NAME and the
 * industry NAME in otherwise fixed prose, plus four questions taken whole from
 * the industry record and therefore identical across every city that industry
 * appears in.
 *
 * WHAT WAS AVAILABLE AND UNUSED
 * -----------------------------
 * `corporateCityLocal` holds genuinely local operating facts for all 9 combo
 * cities and the combo page never imported it. For Delhi:
 *
 *   commuteCorridors  five named corridors — "Nehru Place and Kalkaji, with
 *                     pick-ups from South Delhi, Faridabad and the Badarpur
 *                     side"; "Aerocity, which runs on its own rhythm"
 *   shiftPattern      "largely a single general shift, 9 to 10 and 6 to 7, with
 *                     extended evening cover for professional services"
 *   industryMix       what the city's corporate demand is actually weighted to
 *   airportAccess     the airport, its terminals, and real door-to-door timings
 *   localNote         "Delhi is the one city on this list where the vehicle
 *                     itself is a compliance question" — vehicle age limits, and
 *                     a Gurgaon or Noida leg needing the right state permit
 *
 * The industry record meanwhile holds its own `challenges` array — the specific
 * operating problems that industry has.
 *
 * THE POINT OF THE COMBINATION
 * ----------------------------
 * The content that belongs to Delhi × IT and to nothing else is where this
 * industry's shift pattern meets this city's commute reality and permit rules.
 * That is what these questions ask, so a page answers something its two
 * neighbours cannot.
 *
 * Nothing is invented. Every fact comes from one of the two records, and a
 * question whose data is absent is not asked.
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

/** First sentence of a longer note, so an answer can lead with it. */
const firstSentence = (s) => {
  const t = clean(s);
  const m = t.match(/^.+?[.!?](?=\s|$)/);
  return m ? m[0] : t;
};

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

/** A corridor line is prose; take the place names at the front of it. */
const corridorName = (s) => {
  const t = clean(s);
  const m = t.match(/^([^,]{3,60}?)(?:,| offices| which| drawing| with)/i);
  return m ? clean(m[1]) : t.split(',')[0];
};

/**
 * @param {object} city   a corporateCities record  (name, businessAreas…)
 * @param {object} item   the industry or use-case record (name, challenges, faqs…)
 * @param {object} local  a corporateCityLocal record, or null
 * @param {string} kind   'industry' | 'use-case'
 */
export function corporateComboFaqs(city, item, local, kind = 'industry') {
  const cityName = clean(city?.name);
  const what = clean(item?.name);
  if (!cityName || !what) return [];

  const corridors = (Array.isArray(local?.commuteCorridors) ? local.commuteCorridors : [])
    .map(clean)
    .filter(Boolean);
  const shift = clean(local?.shiftPattern);
  const mix = clean(local?.industryMix);
  const note = clean(local?.localNote);
  const air = local?.airportAccess && typeof local.airportAccess === 'object' ? local.airportAccess : null;
  const challenges = (Array.isArray(item?.challenges) ? item.challenges : []).filter((c) => c && clean(c.title));
  const areas = (Array.isArray(city?.businessAreas) ? city.businessAreas : [])
    .map((a) => clean(a?.name || a))
    .filter(Boolean);
  const fleet = (Array.isArray(item?.fleet) ? item.fleet : []).filter((f) => f && clean(f.type));
  const pricing = (Array.isArray(item?.pricing) ? item.pricing : []).filter((p) => p && clean(p.model));

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ question: opts[hash(`${id}|${cityName}|${what}`) % opts.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  /* ── the combination, which neither neighbour page can answer ─────────── */

  add(
    'corridors',
    corridors.length >= 3,
    [
      `Which ${cityName} corridors would our ${what} roster run on?`,
      `Where do ${what} employees in ${cityName} actually commute from?`,
      `Which parts of ${cityName} do you cover for ${what} transport?`,
    ],
    () =>
      `${challenges.length ? `${what} rosters are shaped by ${clean(challenges[0].title).toLowerCase()} — ${clean(challenges[0].description)} ` : ''}` +
      `Against that, the ${cityName} corridors a roster actually runs on are ` +
      `${list(corridors.slice(0, 4).map(corridorName))}` +
      `${corridors.length > 4 ? `, and ${corridors.length - 4} more` : ''}. ` +
      `${clean(corridors[0])}. ` +
      `${challenges.length > 1 ? `Routing has to hold ${clean(challenges[1].title).toLowerCase()} as well, which is what decides the vehicle count rather than the headcount. ` : ''}` +
      `Send us your addresses and we route against those corridors rather than starting from scratch.`
  );

  add(
    'shift-fit',
    Boolean(shift && challenges.length),
    [
      `Does ${cityName} shift timing suit ${what} operations?`,
      `How do ${what} shifts work against ${cityName} traffic?`,
    ],
    () =>
      `${what} runs into this first: ${clean(challenges[0].description || challenges[0].title)} ` +
      `In ${cityName} specifically — ${shift} ` +
      `${challenges.length > 2 ? `${clean(challenges[2].title)} is the other one that changes the shape of the roster. ` : ''}` +
      `A roster built on a general shift and one built on round-the-clock cover are different operations, and the vehicle count and the per-trip cost differ with them.`
  );

  add(
    'permits',
    Boolean(note),
    [
      `Is there anything specific to ${cityName} we should know?`,
      `What is different about running corporate transport in ${cityName}?`,
    ],
    () =>
      `${note} ` +
      `${fleet.length ? `For ${what} that lands on the fleet mix — ${list(fleet.slice(0, 3).map((f) => `${clean(f.type)} for ${clean(f.useCase || f.capacity).toLowerCase()}`))} — because the compliance question is per vehicle, not per contract. ` : ''}` +
      `We raise it before the contract rather than after the first month's invoice.`
  );

  add(
    'airport',
    Boolean(air && clean(air.airport)),
    [
      `How do airport transfers work for our ${cityName} ${what} office?`,
      `What should we allow for airport runs in ${cityName}?`,
    ],
    () =>
      `${clean(air.airport)}. ${clean(air.note)} ` +
      `${mix ? `${firstSentence(mix)} ` : ''}` +
      `How much of a ${what} contract is airport work follows from that — on some the transfers are the contract and on others they are an occasional executive run, and the two are priced differently.`
  );

  add(
    'industry-mix',
    Boolean(mix),
    [
      `Is ${cityName} a ${what} city?`,
      `How much ${what} work is there in ${cityName}?`,
    ],
    () =>
      `${mix} ` +
      `${challenges.length ? `A ${what} contract here therefore has to solve ${list(challenges.slice(0, 3).map((c) => clean(c.title).toLowerCase()))} against that backdrop, ` : `A ${what} contract here has to work against that backdrop, `}` +
      `which is why the shuttle, executive-travel and visitor-transfer split differs city to city even within one industry.`
  );

  add(
    'challenges',
    challenges.length >= 2,
    [
      `What usually goes wrong with ${what} transport, and how do you handle it?`,
      `What are the operating problems specific to ${what} transport?`,
    ],
    () =>
      `${list(challenges.slice(0, 3).map((c) => clean(c.title).toLowerCase()))}. ` +
      `${clean(challenges[0].description)} ` +
      `Those are the ones worth raising at the proposal stage, because each changes the vehicle mix rather than just the headcount.`
  );

  add(
    'pricing-model',
    pricing.length >= 2,
    [
      `Which pricing model suits a ${cityName} ${what} contract?`,
      `How would our ${what} transport be billed?`,
    ],
    () =>
      `${list(pricing.map((p) => `${clean(p.model).toLowerCase()}${p.ideal ? ` for ${clean(p.ideal).toLowerCase()}` : ''}`))}. ` +
      `${shift ? `Given ${cityName}'s pattern — ${firstSentence(shift).toLowerCase()} — ` : ''}` +
      `the model usually follows the attendance pattern rather than the headcount: variable attendance suits per-trip, a stable roster suits a monthly package.`
  );

  add(
    'fleet',
    fleet.length >= 3,
    [
      `What vehicles would you put on a ${what} contract?`,
      `Which vehicle mix suits ${what} transport?`,
    ],
    () =>
      `${list(fleet.slice(0, 4).map((f) => `${clean(f.type)} (${clean(f.capacity)})${f.useCase ? ` for ${clean(f.useCase).toLowerCase()}` : ''}`))}. ` +
      `The rates are the published per-km ones — the mix is what gets designed, not the rate.`
  );

  add(
    'start',
    true,
    [
      `How do we start ${what} transport for our ${cityName} office?`,
      `What do you need from us to quote a ${cityName} ${what} contract?`,
    ],
    () =>
      `Your roster — headcount, pickup addresses and shift timings. ` +
      `${corridors.length ? `We route it against the ${cityName} corridors above` : `We route it against the city's commute pattern`}, size the vehicles, and come back with a GST-invoiced proposal. ` +
      `${areas.length ? `Gate access at ${list(areas.slice(0, 3))} is already known to the drivers, which is usually where a new operator loses the first week.` : ''}`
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

export default corporateComboFaqs;
