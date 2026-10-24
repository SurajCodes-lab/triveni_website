import io

P = 'src/utilis/toursWithGuideEnrichment.js'
s = io.open(P, encoding='utf-8').read()

start = s.find('export function getFaqs(record) {')
end = s.find('// ==================== DIRECT ANSWER')
assert start > 0 and end > start, 'getFaqs block not found'

NEW = r"""/**
 * Questions for a guided tour, selected from that tour's own record.
 *
 * WHAT THIS REPLACES (Week 54)
 * ----------------------------
 * Eighteen questions, of which fourteen were static operational prose. Measured
 * on two built pages with the city, group and vehicle words neutralised, the FAQ
 * block was 4,232 characters at 95% shared - 23.6% of the page and the single
 * largest block on it. The family sits at 65.8% overlap with 2,603 trigrams per
 * page and 3.6% unique share, the second worst on the site: a long page saying
 * almost nothing specific.
 *
 * Three factual faults in the old set, all now fixed:
 *
 *  1. Monument ticket prices were hardcoded as "Taj Mahal Rs 1,300, Agra Fort
 *     Rs 650, Mehtab Bagh Rs 50" for ANY tour whose monument list contained the
 *     word "taj", so a Delhi or Jaipur itinerary could quote Agra gate prices.
 *     The record's own `excludes` array carries the correct line per tour and is
 *     read instead of being asserted here.
 *  2. The English-guide answer claimed "most guides on the Agra-Delhi-Jaipur
 *     circuit speak conversational English" on every page, including cities
 *     nowhere near that circuit.
 *  3. "Free cancellation up to 24 hours before the tour with a full refund" was
 *     a SIXTH cancellation policy on this site, contradicting the published
 *     7-day / 3-6-day / 72-hour schedule and the separate station-transfer
 *     window. It now states the published terms and links them.
 *
 * WHAT THE RECORD HOLDS, AND NOW USES
 * -----------------------------------
 * Named monuments, a timed itinerary with a detail line per stop, the duration,
 * the local distance, the vehicle with its seat count and bag space, three
 * separate fares (vehicle, guide, bundled), and per-tour includes and excludes
 * lists. None of the specifics reached the questions.
 *
 * Nothing here invents a figure. A question whose data is missing is not asked.
 */
export function getFaqs(record) {
  const city = String(record.city || '').trim();
  const lang = record.guideLanguage || 'English';
  const monuments = (record.monuments || []).map((m) => String(m).trim()).filter(Boolean);
  const stops = (record.itinerary || []).flatMap((d) => d.stops || []).filter((s) => s && s.time);
  const excludes = (record.excludes || []).map((x) => String(x).trim()).filter(Boolean);
  const includes = (record.includes || []).map((x) => String(x).trim()).filter(Boolean);
  const rupee = (n) => (Number(n) ? '₹' + Number(n).toLocaleString('en-IN') : null);
  const andList = (arr) => {
    const a = arr.filter(Boolean);
    if (a.length <= 1) return a[0] || '';
    if (a.length === 2) return a[0] + ' and ' + a[1];
    return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  };

  const first = stops[0] || null;
  const last = stops[stops.length - 1] || null;
  // The exclusion line that names gate prices, where this tour has one.
  const ticketExclusion = excludes.find((x) => /ticket/i.test(x));

  const bank = [];
  const add = (when, q, a) => {
    if (!when) return;
    const text = typeof a === 'function' ? a() : a;
    if (!text || !String(text).trim()) return;
    bank.push({ q, a: String(text).replace(/\s+/g, ' ').trim() });
  };

  /* -- this tour, specifically ------------------------------------------ */

  add(
    monuments.length >= 2,
    `What does the ${city} tour actually cover?`,
    () =>
      `${andList(monuments)}${record.duration ? `, across ${String(record.duration).toLowerCase()}` : ''}` +
      `${record.distance ? ` and about ${record.distance}` : ''}. ` +
      (stops.length >= 3
        ? `${stops.length} stops in all, starting ${first.time} at ${String(first.stop).toLowerCase()} and finishing ${last.time}.`
        : 'The full stop list with timings is on this page.')
  );

  add(
    stops.length >= 3,
    `What time does the ${city} tour start and finish?`,
    () =>
      `${first.time} to ${last.time}. ` +
      `${andList(stops.slice(0, 4).map((s) => `${s.time} ${String(s.stop).toLowerCase()}`))}` +
      `${stops.length > 4 ? `, and ${stops.length - 4} more` : ''}. ` +
      `Those are the default timings and they are movable - an earlier start for softer light and smaller crowds is the most common change people ask for.`
  );

  add(
    Boolean(record.bundledFare && record.vehicleFare && record.guideFee),
    'What is the bundled fare, and what is in it?',
    () =>
      `${rupee(record.bundledFare)} - the ${record.vehicle} at ${rupee(record.vehicleFare)} plus the licensed guide at ${rupee(record.guideFee)}. ` +
      `Fixed at booking, with no surge after it. ` +
      (includes.length ? `It covers ${andList(includes.slice(0, 4).map((x) => x.toLowerCase()))}.` : '')
  );

  add(
    Boolean(record.vehicle && record.vehicleSeats),
    'How many people fit, and how much luggage?',
    () =>
      `The ${record.vehicle} seats ${record.vehicleSeats}` +
      `${record.vehicleBagSpace ? ` and takes ${record.vehicleBagSpace}` : ''}. ` +
      `We do not overload it - if your group is larger we move you up a size rather than squeeze, and the fare changes with the vehicle rather than being absorbed quietly.`
  );

  add(
    Boolean(ticketExclusion),
    'Are monument entry tickets included?',
    () =>
      `No. They are paid at the gate: ${ticketExclusion.replace(/^Monument entry tickets\s*/i, '').replace(/[()]/g, '').trim()}. ` +
      `Your guide can buy them for you if you hand over cash, which saves the queue at some gates.`
  );

  add(
    excludes.length >= 3,
    'What else is not in the fare?',
    () =>
      `${andList(excludes.filter((x) => !/ticket/i.test(x)).slice(0, 4).map((x) => x.toLowerCase()))}. ` +
      `Everything else for the day is inside the bundled figure.`
  );

  add(
    monuments.length >= 1,
    `What is the best time of day for ${monuments[0]}?`,
    () =>
      `Right at opening. The light is softer, the crowds are smallest, and between April and September it is the only comfortable part of the day. ` +
      `We can start before dawn for a sunrise slot - say so at booking, because it changes both the driver's start and the guide's.`
  );

  /* -- genuinely universal, and kept short ------------------------------ */

  add(
    true,
    'Is the guide licensed?',
    "Yes, an active India Tourism licence from the Ministry of Tourism. We send the guide's photo and licence proof on WhatsApp when the booking is confirmed, so you can check it before the day rather than at the gate."
  );

  add(
    true,
    `Can the guide speak ${lang}?`,
    lang === 'English'
      ? `Yes. English is the default and the guides we use in ${city} work in it daily. For another language, ask when you book - we have Ministry-licensed guides in several, and the confirmation names the one assigned to you.`
      : `Yes. We have Ministry-licensed ${lang}-speaking guides, and the confirmation includes the guide's photo and licence proof.`
  );

  add(
    true,
    'Does the car wait while we are inside?',
    'Yes, in the designated parking at each stop, and the driver is reachable by phone the moment you come out. There is no hourly waiting charge during the tour - the day is the hire, so the waiting is already paid for.'
  );

  add(
    true,
    `Is hotel pickup in ${record.pickupCity || city} included?`,
    `Yes - hotel, station, airport or home, anywhere in ${record.pickupCity || city}, and the drop at the end. The driver carries a name board.`
  );

  add(
    true,
    'Can I change the itinerary?',
    'Yes. What is on this page is the default rather than a fixed package: add a monument, skip one, move the lunch stop, extend the finish. Tell us at booking so the guide and driver are briefed, rather than renegotiating it on the day.'
  );

  add(
    true,
    'What if a monument is closed on our date?',
    'The Taj Mahal closes every Friday, and most monuments close on some national holidays. If a closure falls on your date we substitute something of comparable interest at no extra charge, and we tell you before the day rather than on it.'
  );

  add(
    true,
    'What is the cancellation policy?',
    'The published one, at /cancellation-and-refund-policy: the advance is refunded in full 7 or more days before, half at 3 to 6 days, and nothing inside 72 hours or on a no-show. Rescheduling to another date is free subject to a guide and vehicle being available, which is usually the better option if plans move.'
  );

  add(
    true,
    'How do I book, and how do I pay?',
    'Call or WhatsApp +91 7668570551. You get a written quote, a small advance confirms it, and the driver and guide details come through 12 hours before the tour. UPI, card, net banking, transfer or cash, with the balance settled at the end of the day.'
  );

  return bank;
}

"""

s = s[:start] + NEW + s[end:]
io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('getFaqs rewritten')
