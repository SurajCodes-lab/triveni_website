/**
 * Long-tail FAQ generator.
 *
 * WHY THIS WAS REWRITTEN (Week 54)
 * --------------------------------
 * The previous version emitted fifteen questions that were identical on every
 * page but for the two place names, plus two chosen by mode. Measured on the
 * built site, the block it feeds carried 71.2% of its text in common with the
 * same block on an unrelated route — the second-largest source of duplication
 * on the driving guides, and untouched by last quarter's work on the main FAQ
 * because nobody had looked at the second FAQ block on the same page.
 *
 * Three further things turned up while measuring it, all of which mattered more
 * than the duplication:
 *
 * 1. THE ANSWERS WERE NOT BEING SERVED. LongTailFAQ rendered the body of the
 *    one open row, so 7,860 of the 8,384 microdata Question nodes in the build
 *    declared a question and no answer. Fixed in that component; this file is
 *    the other half, because the answers are about to become visible and
 *    several of them should not be.
 *
 * 2. FOUR CLAIMS CONTRADICTED THE SITE'S OWN POLICY PAGES, all in the
 *    customer's favour:
 *      - "Free cancellation up to 6 hours before pickup", against a published
 *        policy of 100% refund 7+ days out, 50% at 3-6 days, nothing inside 72
 *        hours.
 *      - "Refund processed within 3 working days", against a published 5-7.
 *      - "Waiting charge of ₹150/hour", against a published article whose whole
 *        argument is that this site charges no hourly waiting on an outstation
 *        hire because the 300 km/day minimum already pays for the day.
 *      - "First 60 minutes free after the official arrival time", against a
 *        published airport rule that the clock starts at ACTUAL landing.
 *    A page promising terms the policy does not offer is a commercial exposure
 *    before it is an SEO one. Every one of these now states the published
 *    position and links the page that owns it.
 *
 * 3. SEVERAL ANSWERS ASSERTED THINGS NOBODY HAS MEASURED — "mid-monsoon sees
 *    ~30% lower demand", "minimum 5 years of commercial experience", a child
 *    seat inventory down to booster seats for 4-8 year olds, fluency in five
 *    named languages. Those are gone. Claims the site does publish elsewhere
 *    (verified drivers, GPS tracking, AC fleet) are kept.
 *
 * HOW DUPLICATION IS AVOIDED NOW
 * ------------------------------
 * Questions are SELECTED, not emitted wholesale. Each candidate carries a
 * predicate, and the predicates read the route's own facts: how far it is,
 * whether it climbs, whether its own record warns about snow or landslides, how
 * many fuel stations it has, which stops are named on it, how many stages it
 * breaks into. Two unrelated corridors therefore get different questions, not
 * the same question with different nouns — and the answers quote that route's
 * figures rather than a placeholder.
 *
 * Nothing in this file invents a number. Fares arrive from the caller (computed
 * from pricing.js) and are omitted if absent; distances, durations, stop names
 * and warnings come from the route record; the policy figures are the published
 * ones. Where a figure is unavailable the question is dropped rather than
 * answered with a default.
 */

import { OUTSTATION_MIN_KM } from './pricing';
import { isHillRoute } from './routeTerrain';
import { cancellationAnswer } from '@/lib/seo/cancellation-policy';

/* ─── published policy, stated in one place ──────────────────────────────── */

// The policy lives in one place now — four other files were each answering
// this question with a different set of numbers. See cancellation-policy.js.

/** /cab-waiting-charges-explained */
const WAITING_HREF = '/cab-waiting-charges-explained';

/** The driver's night allowance, as published across the site. */
const NIGHT_ALLOWANCE = '₹300 per night';

/** What sits on top of a quoted fare, everywhere on this site. */
const EXTRAS = 'tolls, parking, any state permit and the driver night allowance';

const PHONE = '+91 7668570551';

/* ─── helpers ────────────────────────────────────────────────────────────── */

const clean = (s) => String(s ?? '').trim();

/** A caller that has no real destination passes a placeholder. Treat it as none. */
const PLACEHOLDER_DEST = /^(any destination|destination|various|multiple)$/i;

// Terrain comes from isHillRoute, which reads the road map only. Inferring it
// from the seasonal warnings as well classified Delhi to Meerut — flat
// expressway for all 70 km — as a hill route, because its monsoon note reads
// "no landslide exposure" and the test matched the word in the sentence that
// denies it. See routeTerrain.js.

/** Strip a trailing "(40 km)" from a stop name so it reads in prose. */
const stopName = (s) => clean(s).replace(/\s*\(\s*\d[^)]*\)\s*$/, '');

/** "Murthal Dhabas (40 km)" -> 40 */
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

/* ─── the generator ──────────────────────────────────────────────────────── */

export function generateLongTailFaqs({
  mode = 'one-way', // 'one-way' | 'round-trip' | 'tempo' | 'bus' | 'sightseeing' | 'travel-by-car'
  origin = '',
  destination = '',
  distanceKm = null,
  durationText = '',
  sedanFare = '',
  suvFare = '',
  tempoFare = '',
  highway = '',
  savingsPct = '',
  // Week 54 — optional route facts. Supplying these is what makes one page's
  // questions differ from another's; without them the generator falls back to
  // the small universal set rather than padding with invented specifics.
  roadMap = [],
  foodStops = [],
  petrolStops = null,
  seasonalWarnings = null,
  bestCarType = '',
  vehicleNoun = '',
  // Week 54 — facts the callers without a stage table do have. The tempo and
  // bus families carry a written road-conditions line, a best-season line, a
  // list of named stops and a highlights paragraph per route (272 routes in
  // routeDescriptions), and none of it was reaching this generator. Passing
  // them without adding topics that read them achieved nothing: the first
  // attempt at this wired the data in, changed no questions, and pushed the
  // measured overlap UP from 81-87% to 88.2% because the selection still had
  // only the universal set to draw on.
  roadCondition = '',
  bestTime = '',
  localTip = '',
  namedStops = [],
  routeNotes = [],
  limit = 11,
} = {}) {
  const a = clean(origin);
  const rawB = clean(destination);
  const hasDest = Boolean(rawB) && !PLACEHOLDER_DEST.test(rawB);
  const b = hasDest ? rawB : '';
  if (!a) return [];

  const km = Number.isFinite(Number(distanceKm)) && Number(distanceKm) > 0 ? Number(distanceKm) : null;
  const duration = clean(durationText);
  const hwy = clean(highway);
  const stages = Array.isArray(roadMap) ? roadMap.filter(Boolean) : [];
  const stops = Array.isArray(foodStops) ? foodStops.filter(Boolean) : [];
  const pumps = Number.isFinite(Number(petrolStops)) ? Number(petrolStops) : null;
  const warn = seasonalWarnings || {};
  const hilly = isHillRoute(stages);
  const vehicle = clean(vehicleNoun) || (mode === 'bus' ? 'coach' : mode === 'tempo' ? 'tempo traveller' : 'cab');
  const surface = clean(roadCondition);
  const season = clean(bestTime);
  const tip = clean(localTip);
  const stopNames = (Array.isArray(namedStops) ? namedStops : []).map(clean).filter(Boolean);
  const notes = (Array.isArray(routeNotes) ? routeNotes : []).map(clean).filter(Boolean);

  const journey = b ? `${a} to ${b}` : `a ${a} hire`;
  const Journey = b ? `${a} to ${b}` : `${a}`;
  const theDrive = b ? `the ${a} to ${b} drive` : `a drive out of ${a}`;
  const belowMinimum = km !== null && km < OUTSTATION_MIN_KM;

  // Seeded from the route names, so a given corridor always gets the same
  // wording across builds but two corridors get different wording. The point is
  // that the QUESTION text varies as well as the answer — a bank of one
  // phrasing per topic leaves every sibling page opening with the same sentence.
  const hash = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h;
  };
  const seed = hash(`${a}|${b}|${mode}`);

  // The phrasing index is hashed from the topic id TOGETHER with the route, not
  // from a running counter. A counter makes every topic on a page share one
  // offset, so two routes whose seeds happen to be congruent modulo a list
  // length pick the same phrasing for every topic and the variation disappears
  // — which is what the first attempt at this did, visibly.
  /**
   * Each entry: { id, when, question, answer }. `when` false -> not asked.
   * `question` may be a string or a list of phrasings; a list is resolved by
   * hashing the topic id with the route, so the choice is stable per corridor
   * and independent between topics.
   */
  const bank = [];
  /**
   * `answer` may be a string or a function returning one.
   *
   * Lazy is necessary, not stylistic: JavaScript evaluates arguments before the
   * call, so a topic guarded by `Boolean(surface)` still builds its answer
   * first. Passing a thunk without this change threw `q.answer.replace is not a
   * function` at the selection step — the same class of bug the driving-guide
   * generator hit with `hardest.segment`.
   */
  const add = (id, when, question, answer) => {
    if (!when || !answer) return;
    const opts = (Array.isArray(question) ? question : [question]).filter(Boolean);
    if (!opts.length) return;
    const text = typeof answer === 'function' ? answer() : answer;
    if (!clean(text)) return;
    bank.push({ id, question: opts[hash(`${id}|${a}|${b}`) % opts.length], answer: text });
  };

  /* ── fares and what sits on top of them ───────────────────────────────── */

  add(
    'fare-basis',
    Boolean(sedanFare && km),
    [
      `What does a ${vehicle} from ${journey} actually cost?`,
      `How much is a ${vehicle} ${journey}?`,
      `What is the fare for ${Journey}, and what is on top of it?`,
      `${Journey} by ${vehicle} — what am I paying?`,
    ],
    `${sedanFare} in a sedan for the ${km} km one way${suvFare ? `, ${suvFare} in an SUV` : ''}${tempoFare ? `, ${tempoFare} in a tempo traveller` : ''}. ` +
      (belowMinimum
        ? `Under ${OUTSTATION_MIN_KM} km this is quoted from the published 4 hr / 40 km local package with the extra distance added at the per-km rate, because billing a ${km} km hop on an outstation minimum produces a figure nobody would believe. `
        : `Outstation hires bill on a ${OUTSTATION_MIN_KM} km per day minimum, so at ${km} km the distance itself sets the fare. `) +
      `The rate covers the vehicle, the driver, fuel and AC. ${EXTRAS.charAt(0).toUpperCase()}${EXTRAS.slice(1)} are charged at actual on top and are not inside that figure.`
  );

  add(
    'whats-extra',
    true,
    [
      `What is not included in the ${Journey} fare?`,
      `What gets added to the ${Journey} quote?`,
      `Are there extras on top of the ${Journey} fare?`,
      `Which charges are billed separately on ${Journey}?`,
    ],
    `Four things, all billed at actual rather than estimated: tolls, parking, any state permit the route needs, and the driver night allowance at ${NIGHT_ALLOWANCE} if the trip keeps the driver away overnight. ` +
      `Monument and park entry fees are separate too where a trip includes them. Everything else — fuel, the driver, AC, and the vehicle — is inside the quoted rate, and the quote is confirmed before the booking rather than at the end of the journey.`
  );

  add(
    'waiting',
    !belowMinimum,
    [
      `Is there a waiting charge on a ${Journey} hire?`,
      `Do you charge by the hour if the car waits on ${Journey}?`,
      `What if we keep the car waiting on the ${Journey} trip?`,
    ],
    `No hourly waiting charge. On an outstation hire the ${OUTSTATION_MIN_KM} km per day minimum already pays for the day, and charging an hourly wait on top of it would be billing twice for the same thing — the reasoning is set out at ${WAITING_HREF}. ` +
      `A point-to-point drop is different: it is priced as a journey rather than a period, so if you want the car to wait somewhere for an hour or two, say so when you book and it is quoted in.`
  );

  add(
    'cancellation',
    true,
    [
      `What happens if I cancel the ${Journey} booking?`,
      `What is the cancellation policy on ${Journey}?`,
      `Can I get a refund if I cancel ${Journey}?`,
      `How late can I cancel ${Journey}?`,
    ],
    `The published policy, which is the one that applies. ${cancellationAnswer(`your ${Journey} booking`)}`
  );

  /* ── the road itself: these are the questions that differ per route ───── */

  add(
    'how-long',
    Boolean(km && duration),
    [
      `How long does ${theDrive} take?`,
      `What is the drive time ${journey}?`,
      `How many hours is ${Journey} by road?`,
      `Is ${Journey} a long drive?`,
    ],
    `${duration} for ${km} km${hwy ? ` on ${hwy}` : ''}${stages.length ? `, which breaks into ${stages.length} distinct stages` : ''}. ` +
      (hilly
        ? `That is a drive time rather than a distance divided by a speed: the hill section does not average what the highway section averages, and the figure already accounts for it.`
        : `Add half an hour for one proper stop. A 6 AM start out of ${a} is worth more than any shortcut, because the hour you save is at the congested end.`)
  );

  add(
    'stages',
    stages.length >= 3,
    [
      `What are the stages of ${theDrive}?`,
      `What is the route ${journey}, stage by stage?`,
      `How does ${theDrive} break down?`,
      `Which roads does ${theDrive} actually use?`,
    ],
    `${stages.length} of them. ${stages
      .slice(0, 4)
      .map((s) => `${clean(s.segment)}${s.distance ? ` (${s.distance} km${s.time ? `, ${clean(s.time)}` : ''})` : ''}`)
      .join('; ')}${stages.length > 4 ? `; and ${stages.length - 4} more` : ''}. ` +
      `The road quality is not uniform across them, which is the practical reason the stages are worth knowing: ` +
      `${list([...new Set(stages.map((s) => clean(s.roadQuality)).filter(Boolean))].slice(0, 4)).toLowerCase()} all appear on this route.`
  );

  add(
    'named-stops',
    stops.length >= 2,
    [
      `Where should I stop on ${theDrive}?`,
      `Where are the food stops ${journey}?`,
      `Where do people break ${theDrive}?`,
      `Is there anywhere decent to eat on ${theDrive}?`,
    ],
    `${list(stops.slice(0, 4).map((s) => {
      const k = stopKm(s);
      return k !== null ? `${stopName(s)} at ${k} km` : stopName(s);
    }))}. ` +
      `Those distances are measured from ${a}, which matters more than it sounds — the same stops listed for the return journey sit at different numbers, and a list copied from the other direction puts every one of them in the wrong place. ` +
      `Two to three hours between breaks is the right spacing on a drive of this length.`
  );

  add(
    'fuel',
    pumps !== null && pumps > 0,
    [
      `How many fuel stations are there on ${theDrive}?`,
      `Where do I refuel ${journey}?`,
      `Are there enough petrol pumps on ${theDrive}?`,
    ],
    `${pumps} on the route. ` +
      (pumps <= 4
        ? `That is thin for ${km ? `${km} km` : 'a drive of this length'}, so the tank gets filled before the sparse stretch rather than during it — the gap is not somewhere to discover you are low.`
        : `Well enough spaced that one mid-route fill is a comfortable buffer rather than a necessity.`) +
      (hilly ? ` On the hill section they thin out further and a pump marked on a map is not always open, so the margin is kept deliberately wide.` : '')
  );

  add(
    'winter',
    Boolean(clean(warn.winter)),
    [
      `Can you drive ${journey} in winter?`,
      `Is ${Journey} open in winter?`,
      `What is ${theDrive} like in December and January?`,
      // Only offered where the route's own winter warning actually mentions
      // snow. Asking whether snow closes the Agra to Jaipur road invents a
      // hazard the record does not describe — that warning is about fog.
      /snow|chains|black ice|BRO/i.test(clean(warn.winter)) ? `Does snow close the ${Journey} road?` : null,
      /fog/i.test(clean(warn.winter)) ? `Is ${Journey} affected by winter fog?` : null,
    ],
    `${clean(warn.winter)} ` +
      `We will say so if the road is shut rather than start the journey and turn round halfway: if the route cannot be driven on your dates, the booking is cancelled with a full refund or moved, your choice.`
  );

  add(
    'monsoon',
    Boolean(clean(warn.monsoon)),
    [
      `Is ${theDrive} safe in the monsoon?`,
      `What is ${theDrive} like in the rains?`,
      `Should we avoid ${Journey} in July and August?`,
    ],
    `${clean(warn.monsoon)} ` +
      `In practice that means a monsoon departure leaves earlier and allows more time, and a driver who knows the route decides on the day whether a stretch is passable. It is not a reason to avoid the journey; it is a reason not to run it to a tight schedule.`
  );

  add(
    'best-car',
    Boolean(clean(bestCarType)),
    [
      `Which vehicle suits ${theDrive}?`,
      `What car should we take ${journey}?`,
      `Sedan or SUV for ${Journey}?`,
      `Which is the best car for ${theDrive}?`,
    ],
    `${clean(bestCarType)} for this route${km ? ` over ${km} km` : ''}. ` +
      (hilly
        ? `On a climb the question is engine and ground clearance rather than seat count — an underpowered car with five people in it is slow and unpleasant on a long ascent, and that is where the time goes.`
        : `On a highway route the choice is mostly about luggage and legroom; the drive itself does not punish a smaller car.`) +
      ` A sedan takes two or three comfortably, an SUV four with bags, and a tempo traveller is the step up beyond that.`
  );

  add(
    'early-start',
    Boolean(km && km >= 250),
    [
      `What time should we leave ${a}?`,
      `When is the best time to start ${journey}?`,
      `How early should we set off from ${a}?`,
    ],
    (hilly
      ? `Between 5 and 6 AM. The hill work wants daylight, and light goes earlier in the mountains than the clock suggests — arriving in the dark on an unfamiliar climb is the one avoidable risk on this route.`
      : `Between 5 and 6 AM, which clears ${a} before the build-up.`) +
      ` On ${km} km${duration ? ` and ${duration}` : ''} the hour gained at the start is the hour you are not driving tired at the far end. Our drivers would rather start early than make it up later.`
  );

  add(
    'one-way-vs-return',
    mode === 'one-way' || mode === 'travel-by-car',
    [
      `Is a one-way drop cheaper than a round trip for ${Journey}?`,
      `Should I book ${Journey} one-way or return?`,
      `Why is a one-way ${Journey} cab cheaper?`,
    ],
    `Yes, when you are not coming back — you pay the forward distance rather than the forward distance plus a return leg you are not in. ` +
      (savingsPct ? `On this route the difference is about ${savingsPct}. ` : '') +
      `It is worth asking on a route we run regularly, because a one-way that pairs with a car already returning is the cheapest a one-way gets. Call ${PHONE} and ask what is going your way.`
  );

  add(
    'overnight',
    Boolean(km && km >= 400),
    [
      `Is ${journey} a one-day drive or should we break it?`,
      `Can ${Journey} be done in a single day?`,
      `Do we need an overnight stop ${journey}?`,
    ],
    `${km} km${duration ? ` and ${duration}` : ''} is a long single day but a normal one with a chauffeur, because the driving fatigue is not yours. ` +
      (hilly
        ? `If the hill section lands in the dark, break it instead — stopping short and finishing the climb in the morning is the safer shape of the same journey.`
        : `Where it becomes two days is if you want to see anything on the way; at this distance a sightseeing stop and a same-day arrival do not both fit.`) +
      ` A driver kept overnight carries the ${NIGHT_ALLOWANCE} allowance.`
  );

  add(
    'tolls-on-route',
    Boolean(km && km >= 150 && !hilly),
    [
      `How much is the toll ${journey}?`,
      `What do the tolls come to on ${Journey}?`,
      `Is the toll included in the ${Journey} fare?`,
    ],
    `Charged at actual, with the receipts available, so you pay what the road charged rather than a number we estimated. ` +
      `That is deliberate: toll rates change, expressway stretches are priced by distance rather than per barrier, and a quoted toll is out of date before it is useful. Where we have researched a corridor's plazas in detail, the toll-cost page for that route lists them with car and SUV figures.`
  );

  /* ── route facts, for the families with no stage table ────────────────── */

  add(
    'surface',
    Boolean(surface),
    [
      `What is the road like ${journey}?`,
      `Is the ${Journey} road in good condition?`,
      `What are the road conditions ${journey}?`,
    ],
    () => `${surface}${/[.!?]$/.test(surface) ? '' : '.'} ` +
      (km && duration ? `${km} km and ${duration} on that. ` : '') +
      `Surfaces change between visits and a page cannot know what happened last month, so the driver tells you on the day if something has — we would rather do that than print a confident sentence that has gone stale.`
  );

  add(
    'named-stops',
    stopNames.length >= 2,
    [
      `Where do you stop ${journey}?`,
      `What towns do you pass ${journey}?`,
      `Where can we break the ${Journey} journey?`,
    ],
    () => `${list(stopNames.slice(0, 5))}${stopNames.length > 5 ? `, among others` : ''}. ` +
      (km ? `The useful halfway mark is around ${Math.round(km / 2)} km. ` : '') +
      `Tell the driver which of those you actually want to stop at and the day gets planned around it rather than around the clock.`
  );

  add(
    'season',
    Boolean(season),
    [
      `When is the best time to travel ${journey}?`,
      `What season suits ${Journey}?`,
      `Is there a time of year to avoid for ${Journey}?`,
    ],
    () => `${season}${/[.!?]$/.test(season) ? '' : '.'} ` +
      `That is about the destination rather than the road being shut — where a route genuinely closes we say so. For the journey itself an early start is worth more than any choice of month.`
  );

  add(
    'route-character',
    notes.length > 0 && clean(notes[0]).length > 80,
    [
      `What is the ${Journey} journey actually like?`,
      `Is ${Journey} worth doing by road?`,
    ],
    () => `${clean(notes[0]).slice(0, 420)}${clean(notes[0]).length > 420 ? '…' : ''} ` +
      (km && duration ? `${km} km, ${duration}, door to door at both ends.` : '')
  );

  add(
    'arrival-tip',
    Boolean(tip) && tip !== clean(notes[0]) && tip.length > 60,
    [
      `Anything worth knowing when we arrive${b ? ` in ${b}` : ''}?`,
      `What should we know about${b ? ` ${b}` : ' the destination'} before we go?`,
    ],
    () => `${tip.slice(0, 380)}${tip.length > 380 ? '…' : ''}`
  );

  /* ── booking, drivers, vehicles: kept short, and only what is published ── */

  add(
    'booking-how',
    true,
    [
      `How do I book ${journey}?`,
      `How far ahead should I book ${Journey}?`,
      `Can I book ${Journey} for tomorrow morning?`,
    ],
    `Call or WhatsApp ${PHONE}, or use the form on this page. You get the fare, the vehicle and the driver's details confirmed before the journey rather than on the day. ` +
      `Same-day bookings are taken subject to a car being free; for an early-morning pickup the night before is safer, because that is when the available cars get allocated.`
  );

  add(
    'drivers',
    true,
    [
      `Who drives, and is the vehicle insured?`,
      `Who will be driving us ${journey}?`,
      `Are your drivers and vehicles checked?`,
    ],
    `A verified commercial driver who knows this route, in an insured, GPS-tracked vehicle from our own fleet. ` +
      (hilly
        ? `On hill routes we send drivers with mountain experience specifically — a competent plains driver is not automatically the right person for a long descent, and we do not treat the two as interchangeable.`
        : `Long-distance trips are monitored by the operations desk while they run.`) +
      ` If something goes wrong mid-journey there is a person to call, not a form to fill in.`
  );

  add(
    'gst',
    true,
    [
      `Can I get a GST invoice for ${journey}?`,
      `Do you issue a tax invoice for ${Journey}?`,
      `Is a receipt given for the ${Journey} trip?`,
    ],
    `Yes. Mention it when you book and give us the GSTIN, and a tax invoice is issued against the booking. Account customers can have invoices consolidated monthly rather than one per trip. A printed receipt is given at the end of the journey in every case, GST or not.`
  );

  /* ── mode-specific additions ──────────────────────────────────────────── */

  if (mode === 'bus' || mode === 'tempo') {
    add(
      'group-size',
      true,
      `What size ${vehicle} do we need${b ? ` for ${b}` : ''}?`,
      `Count the luggage, not just the people. A group that fits a vehicle's seat count exactly does not fit it once everyone has a bag — which is why the published capacities give a range rather than a single number, and why the next size up is usually the right call for a long journey. ` +
        `The fare chart on this page lists every size we run with its per-km rate, and the rate is what the chart says rather than a figure quoted separately.`
    );
    add(
      'one-way-charter',
      true,
      `Is a one-way charter cheaper${b ? ` to ${b}` : ''}?`,
      `No, and this is the one place the usual logic reverses. A chartered ${vehicle} returns to base whether or not you are in it, so a one-way charter is billed as a return journey. There is no one-way discount to offer on it. ` +
        `For a genuine one-way where the group is small enough, a cab or an SUV is the cheaper product and we will say so.`
    );
  }

  if (mode === 'sightseeing') {
    add(
      'included',
      true,
      `What is included in${b ? ` the ${b}` : ' a'} sightseeing day?`,
      `The vehicle, the driver, fuel, AC, and the parking and tolls incurred during the day. ` +
        `Monument entry and a licensed guide are not included — both are paid where they are charged, and a guide is arranged separately if you want one. The driver knows the route and the opening times; a guide is a different job and we do not pretend the two are the same.`
    );
  }

  if (mode === 'round-trip') {
    add(
      'same-driver',
      true,
      `Does the same driver stay for the whole ${Journey} round trip?`,
      `Yes — the same driver and the same vehicle for the whole hire, which is most of the point of booking it as one. The driver arranges their own overnight stay, covered by the ${NIGHT_ALLOWANCE} allowance. ` +
        `Billing is the greater of actual distance or ${OUTSTATION_MIN_KM} km a day, so a day the car barely moves still bills the minimum, and a long transfer day bills what it covers.`
    );
  }

  /* ── selection ────────────────────────────────────────────────────────── */

  // Deterministic ordering, varied by route, so two sibling pages do not open
  // with the same question even where their question sets overlap.
  const ROUTE_FIRST = new Set([
    'how-long', 'stages', 'named-stops', 'fuel', 'winter', 'monsoon',
    'best-car', 'early-start', 'overnight', 'fare-basis',
    // Week 54 additions — these are the only route-specific topics available to
    // a family with no stage table, so they must lead rather than be padding.
    'surface', 'season', 'route-character', 'arrival-tip',
  ]);
  const routeSpecific = bank.filter((q) => ROUTE_FIRST.has(q.id));
  const universal = bank.filter((q) => !ROUTE_FIRST.has(q.id));

  // Rotate the universal block by the seed. The route-specific questions keep
  // their declared order, which is the order somebody actually plans a drive in.
  const rotate = (arr) => (arr.length ? arr.slice(seed % arr.length).concat(arr.slice(0, seed % arr.length)) : arr);

  const out = [];
  const seen = new Set();
  for (const q of [...routeSpecific, ...rotate(universal)]) {
    const key = q.question.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ question: q.question, answer: q.answer.replace(/\s+/g, ' ').trim() });
    if (out.length >= limit) break;
  }
  return out;
}

export default generateLongTailFaqs;
