/**
 * Questions for a bus-vs-cab comparison, computed from that route's own numbers.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Six stored FAQs per route which, with the place names neutralised, are
 * **92.9% identical across the 20 routes**. The family measures 67.6% overlap
 * between unrelated siblings.
 *
 * That 92.9% is the odd part, because the rest of this family is the most
 * distinctive content on the site. Measured the same way:
 *
 *   verdict    0.0% overlap  — written per route, shares nothing
 *   scenarios  10.0% overlap — six per route, genuinely specific
 *   faqs      92.9% overlap  — near-identical
 *
 * So the data and the hand-written judgement were already route-specific and
 * the questions simply did not read them.
 *
 * THE CONTRADICTION THIS FIXES
 * ----------------------------
 * `comparison.costFamily.winner` is computed on cost. On 19 of 20 routes it
 * says **Bus**, because a bus is priced per seat and a cab is priced per
 * vehicle, so four bus tickets beat one cab fare at these distances.
 *
 * Three routes — Delhi to Manali, Delhi to Jaipur, Lucknow to Varanasi — carry
 * a hand-written verdict opening "Cab wins for families & groups of 2+", with
 * the cost table immediately below saying Bus. A reader sees both.
 *
 * Neither is wrong: the table is about money and the verdict is about time,
 * door-to-door pickup and comfort. But a page that asserts both without saying
 * so reads as careless. The generated answer states it plainly — the bus is
 * cheaper at every group size the vehicle seats, and what the cab buys is the
 * hours and the doorstep — and computes the group size at which that stops
 * being true, which is usually beyond the vehicle's capacity.
 *
 * Nothing here invents a figure. Every number is on the record or is arithmetic
 * over it, and a question whose data is absent is not asked.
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

/** "₹1,117" -> 1117 */
const money = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const m = clean(v).replace(/,/g, '').match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const rupee = (n) => (Number.isFinite(n) ? `₹${Math.round(n).toLocaleString('en-IN')}` : null);

/** First number in "12-14 hrs" -> 12 */
const hours = (s) => {
  const m = clean(s).match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

/**
 * @param {object} r  a busVsCabRoutes record
 * @param {{ limit?: number }} [opts]
 */
export function busVsCabFaqs(r, opts = {}) {
  const limit = opts.limit ?? 7;
  const a = clean(r?.origin);
  const b = clean(r?.destination);
  if (!a || !b) return [];

  const km = Number(r?.distanceKm) || null;
  const buses = (Array.isArray(r?.busOptions) ? r.busOptions : [])
    .filter((x) => x && clean(x.type))
    .map((x) => ({ type: clean(x.type), cost: money(x.cost), duration: clean(x.duration), frequency: clean(x.frequency), hrs: hours(x.duration) }))
    .filter((x) => x.cost);
  const cabs = r?.cabOptions && typeof r.cabOptions === 'object' ? r.cabOptions : {};
  const sedan = cabs.sedan || null;
  const suv = cabs.suv || null;
  const cmp = r?.comparison || {};

  const cheapestBus = buses.length ? buses.reduce((m, x) => (x.cost < m.cost ? x : m), buses[0]) : null;
  const bestBus = buses.length ? buses.reduce((m, x) => (x.cost > m.cost ? x : m), buses[0]) : null;
  const sedanFare = money(sedan?.fareRaw ?? sedan?.fare);
  const suvFare = money(suv?.fareRaw ?? suv?.fare);
  const sedanHrs = hours(sedan?.duration);
  const busHrs = bestBus ? bestBus.hrs : null;
  const saved = cmp.timeSaved ? clean(cmp.timeSaved) : (busHrs && sedanHrs && busHrs > sedanHrs ? `${Math.round((busHrs - sedanHrs) * 10) / 10} hours` : null);

  // Bus is priced per seat, a cab per vehicle, so the crossover is arithmetic.
  const busPerSeat = money(cmp.costSolo?.bus) || (cheapestBus ? cheapestBus.cost : null);
  const crossover = busPerSeat && sedanFare ? Math.ceil(sedanFare / busPerSeat) : null;
  const sedanSeats = Number(sedan?.seats) || 4;

  const bank = [];
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts2 = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts2.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ question: opts2[hash(`${id}|${a}|${b}`) % opts2.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  add(
    'cost',
    Boolean(busPerSeat && sedanFare),
    [
      `Is a bus or a cab cheaper from ${a} to ${b}?`,
      `What is the real cost difference, bus or cab, ${a} to ${b}?`,
    ],
    () =>
      `On money alone the bus, at every group size the car actually seats. ` +
      `A bus seat is about ${rupee(busPerSeat)} and the cab is ${rupee(sedanFare)} for the whole vehicle, ` +
      `so one person pays ${rupee(busPerSeat)} against ${rupee(sedanFare)}, and four pay ` +
      `${rupee(busPerSeat * 4)} against the same ${rupee(sedanFare)}. ` +
      (crossover
        ? crossover > sedanSeats
          ? `The cab only becomes cheaper per head at about ${crossover} people, which is more than a sedan's ${sedanSeats} seats — so within one car the bus is always the cheaper ticket. ` +
            `What the cab buys is not a lower fare.`
          : `The cab becomes cheaper per head from about ${crossover} people, which fits inside one vehicle.`
        : '')
  );

  add(
    'what-cab-buys',
    Boolean(saved || sedanHrs),
    [
      `So why take a cab from ${a} to ${b} at all?`,
      `What does the cab actually give you, ${a} to ${b}?`,
    ],
    () =>
      `${saved ? `About ${saved} off the journey` : `A shorter journey`}` +
      `${busHrs && sedanHrs ? ` — ${sedanHrs} hours or so against ${busHrs}+ by the best bus` : ''}, ` +
      `and it starts at your door rather than at a bus stand. ` +
      `For ${km ? `${km} km` : 'a trip of this length'} that is the difference between arriving able to do something and arriving needing to sleep. ` +
      `It also stops where you want it to, which on this route is the part people actually miss on a bus.`
  );

  add(
    'bus-options',
    buses.length >= 2,
    [
      `What buses run from ${a} to ${b}?`,
      `What are the bus classes and fares, ${a} to ${b}?`,
    ],
    () =>
      `${list(buses.map((x) => `${x.type} at ${rupee(x.cost)}${x.duration ? `, ${x.duration}` : ''}${x.frequency ? ` (${x.frequency.toLowerCase()})` : ''}`))}. ` +
      `The gap between the cheapest and the best is ${rupee((bestBus.cost || 0) - (cheapestBus.cost || 0))} a seat, ` +
      `and on an overnight run it is usually worth paying it.`
  );

  add(
    'cab-options',
    Boolean(sedanFare && suvFare),
    [
      `What does the cab cost from ${a} to ${b} in each vehicle?`,
      `Sedan or SUV from ${a} to ${b}?`,
    ],
    () =>
      `${rupee(sedanFare)} in a sedan and ${rupee(suvFare)} in an SUV for the whole car, ` +
      `${km ? `over ${km} km` : ''}${sedan?.perKm ? ` at ${rupee(sedan.perKm)} and ${rupee(suv?.perKm)} per km` : ''}. ` +
      `The SUV is the sensible choice once you have luggage or four adults; below that the sedan does the same journey in the same time.`
  );

  add(
    'comfort',
    Boolean(cmp.comfortRating && cmp.comfortRating.bus && cmp.comfortRating.cab),
    [
      `Is the cab more comfortable than the bus on this route?`,
      `How much more comfortable is a cab, ${a} to ${b}?`,
    ],
    () =>
      `We rate it ${cmp.comfortRating.cab} against ${cmp.comfortRating.bus} out of five, and the reason is specific rather than general: ` +
      `you choose when to stop, the luggage is beside you rather than in a hold, and nobody else's schedule sets the departure. ` +
      `A Volvo seat on a good road is perfectly comfortable — the difference shows up on the stops and the timing, not the seat.`
  );

  add(
    'verdict',
    Boolean(clean(r?.verdict)),
    [
      `Which should we actually book, ${a} to ${b}?`,
      `What do you recommend for ${a} to ${b}?`,
    ],
    () =>
      `${clean(r.verdict)}${/[.!?]$/.test(clean(r.verdict)) ? '' : '.'} ` +
      `That is a judgement about the whole journey rather than the fare — the fare comparison above is separate and the bus wins it. ` +
      `If the budget is the deciding factor, take the bus and we will say so.`
  );

  add(
    'scenarios',
    Array.isArray(r?.scenarios) && r.scenarios.length >= 3,
    [
      `Who is better off on the bus from ${a} to ${b}?`,
      `When does the bus make more sense, ${a} to ${b}?`,
    ],
    () => {
      const busWins = r.scenarios.filter((s) => /bus/i.test(String(s.winner)));
      const cabWins = r.scenarios.filter((s) => /cab/i.test(String(s.winner)));
      if (!busWins.length && !cabWins.length) return '';
      return (
        `${busWins.length ? `The bus for ${list(busWins.slice(0, 3).map((s) => String(s.scenario).toLowerCase()))}. ` : ''}` +
        `${cabWins.length ? `The cab for ${list(cabWins.slice(0, 3).map((s) => String(s.scenario).toLowerCase()))}. ` : ''}` +
        `${busWins[0]?.reason ? `${clean(busWins[0].reason)}` : ''}`
      );
    }
  );

  add(
    'booking',
    true,
    `How do I book the cab from ${a} to ${b}?`,
    `Call or WhatsApp +91 7668570551. The fare is fixed before the car is booked, and tolls, parking and any state entry are charged at actual on top rather than estimated into it.`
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

export default busVsCabFaqs;
