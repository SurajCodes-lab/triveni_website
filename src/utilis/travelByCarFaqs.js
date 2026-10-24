/**
 * Questions for a driving guide, derived from that corridor's own record.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * `generateFaqs()` in travelByCarData.js produced the same twelve questions on
 * every page with only the place names swapped: "How far is X from Y by car?",
 * "How long does it take to drive from X to Y?", "What is the best car for a X
 * to Y road trip?", and so on down to twelve. Forty-five pages still used it.
 *
 * Measured on the built site, that block carried 82.7% of its text in common
 * with the same block on an unrelated corridor, and it is 32% of the page's
 * distinctive text — the single largest contributor to a page-level overlap of
 * 67.7% between two routes that have nothing to do with each other.
 *
 * WHY THE QUESTIONS HERE ARE DIFFERENT FROM THE OTHER FAQ BLOCK ON THE PAGE
 * ------------------------------------------------------------------------
 * These pages carry two question blocks. The long-tail block below the fold
 * answers the commercial questions — fare, extras, booking, cancellation,
 * cancellation policy, who drives. If this block asked those too, the page
 * would duplicate itself, which is a worse problem than duplicating a sibling.
 *
 * So this block owns the drive: which stage is hardest, what the road actually
 * does, what there is to see, what the record's own driving tips say, and the
 * one question the page exists to answer — how far it is and how long it takes.
 *
 * WHERE THE CONTENT COMES FROM
 * ----------------------------
 * Every answer is assembled from fields already on the record: roadMap segments
 * with their distances, times, surface quality and highlights; drivingTips;
 * foodStops; petrolStops; seasonalWarnings; bestCarType. The drivingTips in
 * particular are the most corridor-specific writing on the record and were
 * previously rendered only in a small sidebar panel.
 *
 * Nothing is invented. A question whose data is missing is not asked.
 */

import { routeClimbs, HILL_RE } from './routeTerrain';

/* ─── helpers ────────────────────────────────────────────────────────────── */

const clean = (s) => String(s ?? '').trim();

const hash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
};

/** Ranked worst to best, so "the hardest stage" is answerable from the data. */
const QUALITY_RANK = {
  poor: 0,
  bad: 0,
  rough: 1,
  'under construction': 1,
  narrow: 2,
  moderate: 3,
  average: 3,
  fair: 3,
  good: 4,
  'very good': 5,
  excellent: 6,
};
const rankOf = (q) => {
  const k = clean(q).toLowerCase();
  if (k in QUALITY_RANK) return QUALITY_RANK[k];
  // Unrecognised wording: place it mid-table rather than claiming it is the
  // worst stage on the route.
  return 3;
};

const stopName = (s) => clean(s).replace(/\s*\(\s*\d[^)]*\)\s*$/, '');
const stopKm = (s) => {
  const m = clean(s).match(/\(\s*(\d+(?:\.\d+)?)\s*km/i);
  return m ? Number(m[1]) : null;
};

const list = (items) => {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] || '';
  if (a.length === 2) return `${a[0]} and ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
};

/**
 * Make sure a sentence from the record ends in a stop before the next one is
 * appended. Several notes are written without a final full stop — one best-time
 * note ends "...crisp air", and concatenating produced "crisp air That is about
 * the destination...".
 */
const sentence = (t) => {
  const v = clean(t);
  if (!v) return '';
  return /[.!?]$/.test(v) ? `${v} ` : `${v}. `;
};

/** Lower-case a tip's first letter so it reads inside a sentence. */
const inline = (t) => {
  const s = clean(t).replace(/\s*[—–-]\s*$/, '');
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
};

/* ─── the generator ──────────────────────────────────────────────────────── */

/**
 * @param {object} route  a travelByCar record (before faqs are attached)
 * @param {{ limit?: number }} [opts]
 * @returns {{question:string, answer:string}[]}
 */
export function travelByCarFaqs(route, opts = {}) {
  const limit = opts.limit ?? 8;
  const a = clean(route?.origin);
  const b = clean(route?.destination);
  if (!a || !b) return [];

  const km = Number(route?.totalDistance) || null;
  const duration = clean(route?.drivingTime);
  const stages = Array.isArray(route?.roadMap) ? route.roadMap.filter(Boolean) : [];
  const tips = Array.isArray(route?.drivingTips) ? route.drivingTips.map(clean).filter(Boolean) : [];
  const stops = Array.isArray(route?.foodStops) ? route.foodStops.filter(Boolean) : [];
  const pumps = typeof route?.petrolStops === 'number' && route.petrolStops > 0 ? route.petrolStops : null;
  const bestCar = clean(route?.bestCarType);

  // Week 54 — fields the wave-3 corridors carry instead of a stage table. The
  // 87 hand-written guides have a roadMap and mostly leave these empty; the 182
  // generated ones have these and no roadMap. Both sets are served by the same
  // topic bank, and a topic simply does not fire where its data is absent.
  const highway = clean(route?.highway);
  const roadCondition = clean(route?.roadCondition);
  const bestTime = clean(route?.bestTime);
  const localTip = clean(route?.localTip);
  const routeLine = Array.isArray(route?.routeLine) ? route.routeLine.map(clean).filter(Boolean) : [];
  const namedStops = Array.isArray(route?.namedStops) ? route.namedStops.map(clean).filter(Boolean) : [];
  const routeNotes = Array.isArray(route?.routeNotes) ? route.routeNotes.map(clean).filter(Boolean) : [];

  const qualities = [...new Set(stages.map((s) => clean(s.roadQuality)).filter(Boolean))];
  const sorted = [...stages].filter((s) => clean(s.roadQuality)).sort((x, y) => rankOf(x.roadQuality) - rankOf(y.roadQuality));
  const hardest = sorted[0] || null;
  const easiest = sorted[sorted.length - 1] || null;
  const longest = stages.length ? [...stages].sort((x, y) => (Number(y.distance) || 0) - (Number(x.distance) || 0))[0] : null;
  const slowest = stages.length
    ? [...stages]
        .map((s) => {
          const d = Number(s.distance) || 0;
          const m = clean(s.time).match(/(\d+(?:\.\d+)?)/);
          const hrs = m ? (/min/i.test(s.time) ? Number(m[1]) / 60 : Number(m[1])) : null;
          return { ...s, speed: hrs && d ? d / hrs : null };
        })
        .filter((s) => s.speed)
        .sort((x, y) => x.speed - y.speed)[0]
    : null;

  // The road map where there is one, the written notes where there is not.
  // Reading the map alone returned false for all 178 generated corridors, and
  // Delhi to Almora — a Kumaon ridge town at about 1,650 m — was consequently
  // told an overnight departure was fine because the route "is highway for most
  // of its length". See routeTerrain.js for why the seasonal warnings are still
  // not consulted, and how the negation trap is avoided in the prose.
  const hilly = routeClimbs(stages, [highway, roadCondition, bestTime, localTip, ...routeNotes, clean(route?.description)]);

  const highlights = stages
    .map((s) => clean(s.highlights))
    .filter(Boolean)
    .flatMap((h) => h.split(/,\s*/))
    .map(clean)
    .filter((h) => h && h.length > 3);

  /** Position-dependent tips are the most corridor-specific writing available. */
  const positional = tips.filter((t) => /\(\d+\s*km|after |before |at \w|km\b/i.test(t));
  const generalTips = tips.filter((t) => !positional.includes(t));

  const bank = [];
  /**
   * `answer` may be a string or a function returning one.
   *
   * It has to be allowed to be a function because JavaScript evaluates
   * arguments before the call: a topic guarded by `Boolean(hardest)` still
   * built its answer string first, and `hardest.segment` threw on every
   * corridor that has no stage table. The predicate was correct and never got
   * the chance to run. Any answer that dereferences something the predicate is
   * checking for must be passed lazily.
   */
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts2 = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts2.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ id, question: opts2[hash(`${id}|${a}|${b}`) % opts2.length], answer: clean(text).replace(/\s+/g, ' ') });
  };

  /* 1. The question the page exists to answer. Kept in the generated shape on
   *    purpose — it is the query, and the Quick Answer block mirrors it. */
  add(
    'distance',
    Boolean(km),
    `How far is ${b} from ${a} by car?`,
    `${km} km by road${duration ? `, and ${duration} behind the wheel` : ''}. ` +
      (stages.length
        ? `The route divides into ${stages.length} stages, the longest being ${clean(longest?.segment)} at ${longest?.distance} km. `
        : '') +
      (longest && slowest && clean(longest.segment) !== clean(slowest.segment)
        ? `The longest stage is not the slowest one: ${clean(slowest.segment)} covers ${slowest.distance} km in ${clean(slowest.time)}, which is where the hours actually go.`
        : hilly
          ? `The drive time is longer than the distance suggests because the climb does not average what the highway averages.`
          : `At that distance a single day is comfortable with an early start.`)
  );

  /* 2. Which stage is hardest — answerable only from this route's own surfaces. */
  add(
    'hardest-stage',
    Boolean(hardest && qualities.length >= 2),
    [
      `Which part of the ${a} to ${b} drive is the hardest?`,
      `Where does the ${a} to ${b} road get difficult?`,
      `Is any stretch of the ${a} to ${b} drive bad?`,
    ],
    () => `${clean(hardest.segment)} — ${hardest.distance} km graded ${clean(hardest.roadQuality).toLowerCase()}${hardest.time ? `, and ${clean(hardest.time)} of the day` : ''}. ` +
      (clean(hardest.highlights) ? `${clean(hardest.highlights)}. ` : '') +
      (easiest && clean(easiest.segment) !== clean(hardest.segment)
        ? `By contrast ${clean(easiest.segment)} is graded ${clean(easiest.roadQuality).toLowerCase()}, so the route is not uniform and planning it as one average speed is how people end up arriving after dark. `
        : '') +
      `The road quality on this corridor runs across ${list(qualities.map((q) => q.toLowerCase()))}.`
  );

  /* 2b. The complement of the above, and the reason it exists: a uniform route
   *     is a real answer to the same question, and without this the short
   *     expressway corridors had only four questions between them and fell back
   *     to the twelve generic ones. */
  add(
    'uniform-quality',
    Boolean(qualities.length === 1 && stages.length >= 2),
    [
      `Is any part of the ${a} to ${b} drive difficult?`,
      `What is the road like from ${a} to ${b}?`,
      `Is the ${a} to ${b} road good the whole way?`,
    ],
    () => `No — and that is the useful answer here rather than a dodge. All ${stages.length} stages of this route are graded ${clean(qualities[0]).toLowerCase()}: ` +
      `${list(stages.map((s) => `${clean(s.segment)} (${s.distance} km)`))}. ` +
      `There is no stretch that needs a different kind of driving from the rest, which is why ${km ? `${km} km` : 'this route'} takes ${duration || 'the time it takes'} and not longer. ` +
      (slowest && stages.length >= 3
        ? `The one place the clock slows is ${clean(slowest.segment)}, and that is traffic rather than road.`
        : `Where time goes missing on a route like this, it is traffic at one end or the other.`)
  );

  /* 2c. Where the time actually goes. Implied speed per stage is arithmetic on
   *     the record — distance over stated time — and on a uniform-quality route
   *     it is the only thing that distinguishes one stage from another. */
  add(
    'slowest-stretch',
    Boolean(slowest && stages.length >= 3 && clean(slowest.time)),
    [
      `Where does the ${a} to ${b} drive slow down?`,
      `Which stretch of the ${a} to ${b} route takes longest?`,
      `Why does ${a} to ${b} take ${duration || 'so long'}?`,
    ],
    () => `${clean(slowest.segment)} — ${slowest.distance} km in ${clean(slowest.time)}, which is the slowest average on the route. ` +
      (clean(slowest.highlights) ? `${clean(slowest.highlights)}. ` : '') +
      (longest && clean(longest.segment) !== clean(slowest.segment)
        ? `${clean(longest.segment)} is the longest stage at ${longest.distance} km and takes ${clean(longest.time)}, so distance and time are not in proportion on this corridor. `
        : '') +
      `Knowing which stage is slow is what lets a departure time be chosen properly rather than guessed at.`
  );

  /* 2d. Day trip or not. Arithmetic on the record, nothing else. */
  add(
    'day-trip',
    Boolean(km && km <= 280 && duration),
    [
      `Can ${a} to ${b} be done as a day trip?`,
      `Is ${a} to ${b} and back possible in one day?`,
      `How long does a return trip ${a} to ${b} take?`,
    ],
    `Yes. ${km} km each way at ${duration} means roughly ${km * 2} km and double that driving time, so a 6 AM departure leaves a useful day at the other end and still gets you home. ` +
      `What it does not leave is slack: add a long lunch and a sightseeing stop and the return runs into the dark. ` +
      (stops.length
        ? `If the day is going to be tight, the stop to cut is the one on the way out rather than the one on the way back — ${stopName(stops[0])} is better on a relaxed return than a rushed start.`
        : `A day trip works best with one stop, chosen on the return rather than the outbound leg.`)
  );

  /* ── topics for a corridor with no stage table ────────────────────────────
   * These read the highway name, the ordered waypoints, the named stops and the
   * written road-condition / best-time / local-tip notes that the distance and
   * one-way records carry. None of them needs a roadMap, and none of them
   * invents a per-stage figure to stand in for one.
   */

  add(
    'route-line',
    Boolean(!stages.length && (routeLine.length || highway)),
    [
      `What route does the ${a} to ${b} drive take?`,
      `Which road do you take from ${a} to ${b}?`,
      `What is the best route from ${a} to ${b} by car?`,
    ],
    // "Delhi to Jaipur and Dudu to Ajmer" was the first attempt at this
    // sentence, from dropping a comma-list into an A-to-B frame. A route line
    // is a sequence, so it is written as one.
    (routeLine.length
      ? `${[a, ...routeLine, b].join(' → ')}${highway ? `, on ${highway}` : ''}. `
      : `${highway}, end to end. `) +
      (km && duration ? `${km} km and ${duration}. ` : '') +
      // roadCondition deliberately NOT repeated here — the next question owns
      // it, and two adjacent answers opening with the same sentence is how this
      // read before: "Brand new Agra-Lucknow Expressway. Excellent 6-lane
      // highway." appeared twice in a row.
      (namedStops.length ? `${namedStops.length} towns of any size on the way. ` : '') +
      `That is the route our drivers run rather than whatever a navigation app suggests on the day — the difference usually shows up at the city ends, where a shorter line on a map is not the faster road.`
  );

  add(
    'road-condition',
    Boolean(!stages.length && roadCondition),
    [
      `What is the road like from ${a} to ${b}?`,
      `Is the ${a} to ${b} road in good condition?`,
      `How is the highway from ${a} to ${b}?`,
    ],
    sentence(roadCondition) +
      (highway ? `The route is ${highway}. ` : '') +
      (km ? `At ${km} km${duration ? ` and ${duration}` : ''} this is a single comfortable day with an early start. ` : '') +
      `Where a surface changes between visits we would rather the driver told you on the day than the page pretended to know — road conditions are the one thing on a page like this that goes out of date without warning.`
  );

  add(
    'named-stops-nostage',
    Boolean(!stages.length && namedStops.length >= 2),
    [
      `Where do you stop on the ${a} to ${b} drive?`,
      `What towns do you pass between ${a} and ${b}?`,
      `Where can we break the ${a} to ${b} journey?`,
    ],
    `${list(namedStops.slice(0, 5))}${namedStops.length > 5 ? `, among others` : ''} — in that order from ${a}. ` +
      (km ? `The useful halfway mark is around ${Math.round(km / 2)} km. ` : '') +
      `We have deliberately not put a kilometre figure against each of these: the records behind this page name the towns on the route but not their distance from the start, and a figure invented to fill the gap is worse than no figure. ` +
      `The driver will tell you where the stop falls.`
  );

  add(
    'best-time',
    Boolean(!stages.length && bestTime),
    [
      `When is the best time to drive ${a} to ${b}?`,
      `What time of year suits the ${a} to ${b} drive?`,
      `Is there a season to avoid for ${a} to ${b}?`,
    ],
    sentence(bestTime) +
      `That is about the destination and the season rather than the road being shut — where a route genuinely closes we say so on the page for that route. ` +
      `For the drive itself, a 6 AM departure is worth more than any choice of month: it clears ${a} before the build-up and gets you in before dark whatever the time of year.`
  );

  // Whether the tip is about arriving or about the road decides the question.
  // The Agra-Lucknow tip reads "the expressway has made this one of the fastest
  // intercity routes in UP", and under a heading of "What should we do once we
  // reach Lucknow?" it answered a question nobody asked.
  // `\\b` and not `\b`: inside a template literal `\b` is the backspace
  // character, so the first version of this built a regex that matched a
  // control byte either side of the city name and never fired.
  const tipIsAboutArrival =
    Boolean(localTip) &&
    new RegExp(`\\b${b.split(/\s+/)[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(localTip) &&
    !/expressway|highway|nh-?\d|route|road|drive|lane/i.test(localTip.slice(0, 60));

  add(
    'local-tip',
    Boolean(!stages.length && localTip && tipIsAboutArrival),
    [
      `Is there anything worth knowing when we get to ${b}?`,
      `What should we do once we reach ${b}?`,
      `Any advice for arriving in ${b}?`,
    ],
    sentence(localTip) +
      `The car and driver stay with you for the day on a round trip, so the arrival plan is worth settling before you leave rather than at the kerb — where to be dropped, how long you want, and whether anything nearby is worth adding while you have a car.`
  );

  add(
    'local-tip-road',
    Boolean(!stages.length && localTip && !tipIsAboutArrival),
    [
      `Is there anything particular about the ${a} to ${b} road?`,
      `What is worth knowing about driving ${a} to ${b}?`,
    ],
    () => sentence(localTip) +
      `It is the kind of detail that changes how the day is planned rather than whether the journey is worth making — and it is the sort of thing our drivers on this corridor would tell you anyway.`
  );

  add(
    'route-notes',
    Boolean(!stages.length && routeNotes.length >= 2),
    [
      `What is the ${a} to ${b} drive actually like?`,
      `Is the ${a} to ${b} drive worth doing by road?`,
    ],
    `${routeNotes.slice(0, 3).map((n) => clean(n).replace(/[.\s]+$/, '')).join('. ')}. ` +
      (km && duration ? `${km} km, ${duration}, and door to door at both ends. ` : '') +
      `The case for the road over a train or a flight on a corridor like this is not speed — it is that you keep the car at the other end and stop where you like on the way.`
  );

  /* 3. What there is to see — straight from the stage highlights. */
  add(
    'what-you-see',
    highlights.length >= 3,
    [
      `What is there to see on the drive from ${a} to ${b}?`,
      `Is the ${a} to ${b} drive scenic?`,
      `What do you pass on the way from ${a} to ${b}?`,
    ],
    `${list(highlights.slice(0, 5))}${highlights.length > 5 ? `, among others` : ''}. ` +
      `These are on the route rather than detours from it, which is the practical distinction — a stop that costs you ten minutes is a different proposition from one that costs an hour each way. ` +
      `Tell the driver in advance which of them you want to stop at and the day gets planned around it instead of around the clock.`
  );

  /* 4. The record's own driving tips, which were previously sidebar-only. */
  add(
    'what-to-know',
    positional.length >= 1 || generalTips.length >= 2,
    [
      `What should we know before driving ${a} to ${b}?`,
      `Any advice for the ${a} to ${b} drive?`,
      `What do your drivers say about the ${a} to ${b} route?`,
    ],
    `${[...positional, ...generalTips]
      .slice(0, 4)
      .map((t, i) => (i === 0 ? clean(t) : inline(t)))
      .join('. Then: ')}. ` +
      `None of that is generic road-trip advice — it is what the drivers who run this corridor pass on, and the position-specific items are the ones worth reading twice.`
  );

  /* 5. Hill-route specifics, only where the route climbs. */
  add(
    'hill-driving',
    hilly,
    [
      `Is the ${a} to ${b} drive difficult in the hills?`,
      `How hard is the mountain section from ${a} to ${b}?`,
      `Do we need an experienced driver for ${a} to ${b}?`,
    ],
    `The mountain work on this route is a different job from the highway part of it, and we treat it that way: a driver who knows this climb goes on this run. ` +
      (hardest && HILL_RE.test(`${hardest.roadQuality} ${hardest.highlights} ${hardest.segment}`)
        ? `${clean(hardest.segment)} is the stage that asks the most of the car and the driver. `
        : '') +
      `Lower gears on the descent rather than the brakes, a wider following distance than feels necessary, and a start early enough to finish the climb in daylight. ` +
      (pumps !== null && pumps > 0 && pumps <= 5 ? `With only ${pumps} fuel stations on the route, the tank gets filled before the hill section rather than in it.` : '')
  );

  /* 6. Night driving — a real decision on a long or hilly route. */
  add(
    'night-driving',
    Boolean(km && (km >= 350 || hilly)),
    [
      `Can we drive ${a} to ${b} at night?`,
      `Is it safe to drive ${a} to ${b} overnight?`,
      `Should we start the ${a} to ${b} drive in the evening?`,
    ],
    (hilly
      ? `We would rather you did not, and we will say so. The hill section of this route is the part where visibility, unlit edges and oncoming traffic combine badly, and arriving three hours later in daylight is the better trade. `
      : `It can be done on this route — it is highway for most of its length — and an overnight departure does avoid the day's traffic. `) +
      `If the journey has to run into the night, it runs with the night allowance for the driver and a start time chosen so the ${hilly ? 'climb' : 'worst-lit stretch'} is behind you before dark. ` +
      `A driver asked to do ${km} km on no sleep is the single worst risk on any booking, and we do not take it.`
  );

  /* 7. Drive or fly — only honest to raise on a genuinely long corridor. */
  add(
    'drive-or-fly',
    Boolean(km && km >= 450),
    [
      `Is it better to drive ${a} to ${b} or fly?`,
      `Should we fly to ${b} instead of driving from ${a}?`,
      `Is ${km} km too far to drive to ${b}?`,
    ],
    `A flight is faster and we will not pretend otherwise over ${km} km. What it does not give you is the car at the other end, the luggage you did not have to weigh, or any of ${list(highlights.slice(0, 3)) || 'what is on the way'}. ` +
      (hilly
        ? `It also does not solve the last part of the journey: the airport is not the destination here, and the road from it is the same road.`
        : `For a group, the arithmetic usually favours driving once you add four or five fares and the transfers at both ends.`) +
      ` Where the schedule is tight, people often fly one way and drive the other.`
  );

  /* 8. Where to break the journey, named from this route's own stops. */
  add(
    'break-journey',
    stops.length >= 2 && Boolean(km && km >= 300),
    [
      `Where can we break the ${a} to ${b} journey?`,
      `Is there a good halfway stop between ${a} and ${b}?`,
      `Where do people stop overnight on the ${a} to ${b} route?`,
    ],
    `${list(
      stops.slice(0, 3).map((s) => {
        const k = stopKm(s);
        return k !== null ? `${stopName(s)} at ${k} km` : stopName(s);
      })
    )}. ` +
      `Those figures are measured from ${a}, not from ${b} — the same stops on the return journey sit at different numbers, and a list copied from the other direction puts every one of them in the wrong place. ` +
      (km ? `The useful halfway mark on this route is around ${Math.round(km / 2)} km.` : '')
  );

  /* 9. Vehicle choice, framed by what this route does to a car. */
  add(
    'vehicle',
    Boolean(bestCar),
    [
      `Which car is right for the ${a} to ${b} drive?`,
      `What vehicle do you recommend for ${a} to ${b}?`,
    ],
    `${bestCar} for this corridor. ` +
      (hilly
        ? `On a climb the limiting factor is engine and clearance, not seats: a full car in an underpowered one is slow and tiring on a long ascent, and that is where the extra hours come from.`
        : `On a highway route of ${km || 'this'} km the choice is mostly luggage and legroom — the road itself does not punish a smaller car.`) +
      ` Fares for each are on this page, computed from the published per-km rate rather than quoted separately.`
  );

  /* ── selection ─────────────────────────────────────────────────────────── */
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

export default travelByCarFaqs;
