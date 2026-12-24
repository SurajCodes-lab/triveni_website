// src/utilis/directAnswers.js
//
// Derivers that turn a page's OWN data into the short-answer block.
//
// One file, one function per family. Every function takes the record the page
// already has and returns `{ heading, lead, facts, note }` for
// <DirectAnswer />, or null when the record cannot support a true and specific
// answer.
//
// THE RULE, AND WHY IT IS WORTH ENFORCING IN CODE
// -----------------------------------------------
// No sentence produced here may be reusable for another page with a name
// swapped. That is the constraint CityQuickAnswer documents, and the Week 53
// family audit is the reason it matters: the families whose pages differ only by
// a name measured 4.0-10.9% unique share, while the families whose pages
// assemble genuinely different sets of facts measured 40.6%. Distinctiveness is
// a property of what the page is built from, not of how it is worded.
//
// So each deriver works from counts, extremes, spreads and real figures that
// exist only for that page. If a record is too thin to produce those, the
// function returns null and the page gets no block rather than a generic one.
//
// Where a figure is a planning estimate rather than a published tariff, the
// wording says so — see deriveTollAnswer, which carries forward the distinction
// tollCostData already makes for its two reviewed corridors.

import { articleFor } from './indefiniteArticle';

/** Parse "60 km" or 60 into 60. Returns null when there is no usable number. */
function km(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const m = String(value ?? '').match(/-?\d[\d,]*/);
  if (!m) return null;
  const n = Number(m[0].replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

/** Indian digit grouping, and never touch a string that is already grouped. */
function money(value) {
  if (value === null || value === undefined || value === '') return null;
  const s = String(value).trim();
  if (/[,₹]/.test(s)) return s.startsWith('₹') ? s : `₹${s}`;
  const n = km(s);
  return n === null ? null : `₹${n.toLocaleString('en-IN')}`;
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// A day trip is defined once, here, so the copy can state the rule it used and
// a reader can check it: up to 150 km one way is roughly three hours of driving
// each way, which leaves a usable day at the far end.
const DAY_TRIP_KM = 150;

// ---------------------------------------------------------------------------
// Near-city destination lists  —  /places-to-visit-near-{city}
//
// The best-converting shape on the site (3.42% on the Noida page against a
// 0.60% site average) and, until now, the only major family with no answer
// block at all. It is also the family where the derivation is most obviously
// true to the page: the set of destinations IS the page, so its count, its
// extremes and its spread cannot describe anywhere else.
// ---------------------------------------------------------------------------
export function deriveNearCityAnswer({ city, destinations }) {
  const list = (Array.isArray(destinations) ? destinations : [])
    .map((d) => ({ ...d, _km: km(d?.distance) }))
    .filter((d) => d.name && d._km !== null);

  if (!city || list.length < 3) return null;

  const sorted = [...list].sort((a, b) => a._km - b._km);
  const nearest = sorted[0];
  const furthest = sorted[sorted.length - 1];
  const avg = Math.round(sorted.reduce((s, d) => s + d._km, 0) / sorted.length);
  const dayTrips = sorted.filter((d) => d._km <= DAY_TRIP_KM).length;
  const nearestFare = money(nearest.sedanFare);

  // Two genuinely different cases. A city whose destinations are all close by
  // reads as a cluster; one with a wide spread reads as a range. Saying "15 to
  // 132 km" about a set that runs 15 to 22 km would be technically true and
  // useless, so the sentence changes shape with the data.
  const spread = furthest._km - nearest._km;
  const range =
    spread >= 40
      ? `${nearest._km} to ${furthest._km} km by road`
      : `all within ${furthest._km} km by road`;

  // Week 61: the list leads, by distance ring, each place with its distance, so
  // the first screen answers "what is near X within N km" as well as "what is
  // near X". The rings are the ones the searches use (50, 100, 200, 300 km).
  const RINGS = [50, 100, 200, 300];
  const ringText = [];
  let lo = 0;
  for (const hi of RINGS) {
    const inRing = sorted.filter((d) => d._km > lo && d._km <= hi);
    if (inRing.length) ringText.push(`${lo === 0 ? `Within ${hi} km` : `${lo} to ${hi} km`}: ${inRing.map((d) => `${d.name} (${d._km} km)`).join(', ')}.`);
    lo = hi;
  }
  const beyond = sorted.filter((d) => d._km > RINGS[RINGS.length - 1]);
  if (beyond.length) ringText.push(`Beyond ${RINGS[RINGS.length - 1]} km: ${beyond.map((d) => `${d.name} (${d._km} km)`).join(', ')}.`);

  const lead =
    `${city} has ${plural(sorted.length, 'destination', 'destinations')} worth a trip, ` +
    `${range}, averaging ${avg} km. ${ringText.join(' ')} The closest is ${nearest.name}` +
    (nearest.time ? `, about ${nearest.time} by car` : '') +
    (nearestFare ? `, with a sedan from ${nearestFare}` : '') +
    `. ` +
    (dayTrips === sorted.length
      ? `Every one of them is inside ${DAY_TRIP_KM} km, so any of them works as a single day's return trip with a chauffeur.`
      : `${dayTrips} of the ${sorted.length} are inside ${DAY_TRIP_KM} km and work as a day's return trip; the rest are better with a night at the far end.`);

  const facts = [
    { label: 'Destinations covered', value: String(sorted.length) },
    { label: 'Nearest', value: `${nearest.name} — ${nearest._km} km` },
    { label: 'Furthest', value: `${furthest.name} — ${furthest._km} km` },
    { label: 'Average distance', value: `${avg} km` },
    nearestFare ? { label: `Sedan to ${nearest.name} from`, value: nearestFare } : null,
    { label: `Day trips (under ${DAY_TRIP_KM} km)`, value: `${dayTrips} of ${sorted.length}` },
  ].filter(Boolean);

  return {
    heading: `Where can you go on a day trip from ${city}?`,
    lead,
    facts,
    note:
      'Fares are for a chauffeur-driven cab and include fuel, the driver and GST. ' +
      'Tolls, parking and any state permit are charged at actuals.',
  };
}

// ---------------------------------------------------------------------------
// Toll corridors  —  /toll-cost/{origin}-to-{destination}
//
// This family already carried an answer, but the measurement found it sitting
// 43% of the way down the rendered text on average — the deepest of any family.
// A retrieval engine working on passages will reach the plaza table before it
// reaches the summary. The block below is the same facts placed at the top.
//
// It also keeps the distinction tollCostData draws for its two reviewed
// corridors, where the figure is explicitly a planning estimate rather than a
// notified tariff.
// ---------------------------------------------------------------------------
export function deriveTollAnswer(route) {
  if (!route) return null;
  const { origin, destination, totalDistance, tollPlazas, corridorRoad, totalTollCost, cabFare } =
    route;
  const plazas = Array.isArray(tollPlazas) ? tollPlazas.filter((p) => p && p.name) : [];
  const car = km(totalTollCost?.car);
  const suv = km(totalTollCost?.suv);
  const dist = km(totalDistance);

  if (!origin || !destination || plazas.length === 0 || car === null) return null;

  const estimate = route.planningEstimateOnly === true;
  const biggest = [...plazas].sort((a, b) => (km(b.carCost) ?? 0) - (km(a.carCost) ?? 0))[0];
  const fastagAll = plazas.every((p) => p.acceptsFASTag === true);

  const verb = estimate
    ? `works out to approximately ${money(car)} for a car as a planning estimate`
    : `totals about ${money(car)} for a car`;

  // Week 61: a reported expressway toll leads the answer where the record carries one.
  const er = route.expresswayReport;
  const reportLead = er
    ? `On the ${er.road}, reports put the car toll at about ${er.carOneWay} one way across ${er.plazaCount} ${er.payment} plazas over ${er.lengthKm} km. On the older road, `
    : '';

  const lead =
    reportLead +
    `${origin} to ${destination}${corridorRoad ? ` on the ${corridorRoad}` : ''} crosses ` +
    `${plural(plazas.length, 'toll plaza', 'toll plazas')}${dist ? ` over ${dist} km` : ''}, and the toll ` +
    `${verb}${suv !== null ? ` and ${money(suv)} for an SUV` : ''}, one way. ` +
    (biggest && km(biggest.carCost) !== null
      ? `The largest single charge is ${money(biggest.carCost)} at ${biggest.name}` +
        (km(biggest.location) !== null ? `, ${km(biggest.location)} km in` : '') +
        '. '
      : '') +
    (fastagAll ? 'All of them take FASTag.' : 'Not every plaza on this route takes FASTag.') +
    (estimate
      ? ' Check the current plaza schedule and the vehicle\'s notified toll class before travel.'
      : '');

  const facts = [
    { label: estimate ? 'Car toll (estimate, one way)' : 'Car toll (one way)', value: money(car) },
    suv !== null
      ? { label: estimate ? 'SUV toll (estimate, one way)' : 'SUV toll (one way)', value: money(suv) }
      : null,
    { label: 'Toll plazas', value: String(plazas.length) },
    dist ? { label: 'Road distance', value: `${dist} km` } : null,
    biggest && km(biggest.carCost) !== null
      ? { label: 'Largest plaza', value: `${biggest.name} — ${money(biggest.carCost)}` }
      : null,
    km(cabFare) !== null ? { label: 'Cab fare from', value: money(cabFare) } : null,
  ].filter(Boolean);

  return {
    heading: `How much is the toll from ${origin} to ${destination}?`,
    lead,
    facts,
    note: estimate
      ? 'These are planning estimates built from the listed plazas, not a confirmed tariff. Toll is paid at actuals during the journey; the driver handles payment at every plaza.'
      : 'Toll is charged extra and paid at actuals during the journey. The driver handles payment at every plaza.',
  };
}

// ---------------------------------------------------------------------------
// Airport hubs  —  /airport-service/{city}
//
// 32 of the 124 pages in the airport family, and the family had no answer block
// anywhere. These pages answer a narrow, high-intent question — how far the
// airport is, which terminal, what a transfer costs — and the facts to answer
// it are already in the record. Only the fare has to be derived, and it comes
// from the same rate card the corridor and distance pages quote, so it cannot
// drift from the published price.
// ---------------------------------------------------------------------------
export function deriveAirportCityAnswer(city, fareFor) {
  if (!city || !city.name || !city.airport) return null;

  const dests = (Array.isArray(city.popularDestinations) ? city.popularDestinations : [])
    .map((d) => ({ ...d, _km: km(d?.distance) }))
    .filter((d) => d.name && d._km !== null)
    .sort((a, b) => a._km - b._km);

  const centreKm = km(city.distance);
  // "3 Terminals (T1, T2, T3)" -> 3. Absent on single-terminal airports.
  const terminalCount = km(city.terminals);

  if (dests.length < 2 && centreKm === null) return null;

  const nearest = dests[0] || null;
  const furthest = dests.length > 1 ? dests[dests.length - 1] : null;

  // Priced from the rate card rather than written down, for the reason record K
  // sets out: a hand-written fare drifts away from the table beneath it.
  let nearestFare = null;
  if (nearest && typeof fareFor === 'function') {
    try {
      nearestFare = money(Math.round(fareFor(nearest._km, 'sedan').amount));
    } catch {
      nearestFare = null;
    }
  }

  // Several of these names already carry their own abbreviation in brackets
  // ("Indira Gandhi International Airport (IGI)"), so appending the IATA code
  // would print two parentheticals in a row.
  const nameHasBracket = /\([^)]*\)/.test(city.airport);
  const plainName = city.airport.replace(/\s*\([^)]*\)\s*$/, '').trim();

  const lead =
    `${city.airport}${city.airportCode && !nameHasBracket ? ` (${city.airportCode})` : ''} is ` +
    (centreKm !== null ? `${centreKm} km from the centre of ${city.name}` : `served by Triveni Cabs around the clock`) +
    (terminalCount ? ` and has ${plural(terminalCount, 'terminal', 'terminals')}` : '') +
    '. ' +
    (nearest
      ? `A chauffeur-driven transfer to ${nearest.name} covers ${nearest._km} km` +
        (nearest.time ? ` in about ${nearest.time}` : '') +
        (nearestFare ? ` and starts from ${nearestFare} in a sedan` : '') +
        '. '
      : '') +
    (furthest
      ? `The longest run published here is ${furthest.name} at ${furthest._km} km` +
        (furthest.time ? `, about ${furthest.time}` : '') +
        `, and ${plural(dests.length, 'destination is', 'destinations are')} priced in full below.`
      : 'Pickups are met inside the terminal and the fare is fixed before the journey.');

  const facts = [
    city.airportCode ? { label: 'Airport', value: city.airportCode } : null,
    centreKm !== null ? { label: 'From city centre', value: `${centreKm} km` } : null,
    terminalCount ? { label: 'Terminals', value: String(terminalCount) } : null,
    nearest ? { label: 'Nearest drop', value: `${nearest.name} — ${nearest._km} km` } : null,
    furthest ? { label: 'Longest published run', value: `${furthest.name} — ${furthest._km} km` } : null,
    nearestFare ? { label: `Sedan to ${nearest.name} from`, value: nearestFare } : null,
  ].filter(Boolean);

  return {
    heading: `How far is ${plainName} from ${city.name}, and what does a taxi cost?`,
    lead,
    facts,
    note:
      'Fares include fuel, the driver and GST. Airport parking and entry charges, tolls and any ' +
      'state permit are charged at actuals. Flight arrival times are tracked, so a delayed flight does not lose the car.',
  };
}

/** The opening sentence or two of a written paragraph, for use inside a lead.
 *  Takes a second sentence only when the first is too short to stand alone, and
 *  gives up rather than truncating mid-thought. */
function openingSentences(text, { min = 45, max = 230 } = {}) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (!s) return null;
  const parts = s.match(/[^.!?]+[.!?]+/g);
  if (!parts) return null;
  let out = parts[0].trim();
  if (out.length < min && parts[1]) out = `${out} ${parts[1].trim()}`;
  return out.length <= max ? out : null;
}

// ---------------------------------------------------------------------------
// Wedding cities  —  /wedding/{city}
//
// 19 of the 26 pages in this family are city pages, and none of them carried an
// answer block. This is the family the Week 53 audit measured at 10.9% unique
// share before record H's enrichment, which is exactly why the block here is
// built from counts and the city's own season and venue notes rather than from
// a sentence about weddings in general.
//
// A wedding enquiry asks two things first — what it costs per day, and how far
// ahead to book — so those are what the block answers.
// ---------------------------------------------------------------------------
export function deriveWeddingCityAnswer(city, local) {
  if (!city || !city.name) return null;

  const cars = (Array.isArray(city.popularCars) ? city.popularCars : []).filter(Boolean);
  const venues = (Array.isArray(city.popularVenues) ? city.popularVenues : []).filter(Boolean);
  const nearby = (Array.isArray(city.nearbyDestinations) ? city.nearbyDestinations : []).filter(Boolean);
  const range = String(city.priceRange || '').trim();

  // Without a day rate and a fleet there is nothing specific to say.
  if (!range || cars.length < 2) return null;

  const season = openingSentences(local?.seasonWindow);
  const topCar = cars[0];
  const biggest = cars.find((c) => /\d{2}\s*-?\s*seater|tempo|bus|coach/i.test(c)) || null;

  const lead =
    `A wedding car in ${city.name} runs ${range}, depending on the vehicle and how long it is held. ` +
    `${plural(cars.length, 'vehicle is', 'vehicles are')} in regular wedding use here` +
    (topCar && biggest && biggest !== topCar
      ? `, from a ${topCar} for the couple through to a ${biggest} for guest transfers`
      : topCar
        ? `, led by the ${topCar}`
        : '') +
    (venues.length ? `, and ${plural(venues.length, 'named venue is', 'named venues are')} covered` : '') +
    '. ' +
    (season || 'Cars are held for the full day with a chauffeur, and decoration is arranged separately.');

  const facts = [
    { label: 'Day rate', value: range },
    { label: 'Vehicles in wedding use', value: String(cars.length) },
    venues.length ? { label: 'Venues covered', value: String(venues.length) } : null,
    topCar ? { label: 'Most asked for', value: topCar } : null,
    biggest && biggest !== topCar ? { label: 'Largest guest vehicle', value: biggest } : null,
    nearby.length ? { label: 'Destination weddings served', value: String(nearby.length) } : null,
  ].filter(Boolean);

  return {
    heading: `What does a wedding car cost in ${city.name}?`,
    lead,
    facts,
    note:
      'The day rate covers the vehicle, the chauffeur and fuel. Flower and decoration work is ' +
      'quoted separately because it is priced by the florist, and parking and any venue entry ' +
      'charge is at actuals.',
  };
}

// ---------------------------------------------------------------------------
// Corporate city transport  -  /corporate-transportation-service/{city}
//
// The one canonical, indexed corporate family that carried no extractable
// answer (Week 63). Built from the city's OWN operational facts in
// corporateCityLocal - the commute corridors it runs, its shift pattern, the
// airport it serves - which differ genuinely by city, so no sentence is
// reusable with a name swapped. Corporate work is contract-priced, so the
// answer states the basis (per-km or monthly) and never types a figure.
// ---------------------------------------------------------------------------
export function deriveCorporateCityAnswer(cityData, local) {
  const city = cityData && cityData.name;
  if (!city || !local) return null;

  const corridors = (Array.isArray(local.commuteCorridors) ? local.commuteCorridors : []).filter(Boolean);
  if (corridors.length < 2) return null;

  const firstCorridor = String(corridors[0] || '').split(',')[0].trim();
  const airport = local.airportAccess && local.airportAccess.airport ? String(local.airportAccess.airport).trim() : null;

  const sp = String(local.shiftPattern || '').trim();
  // The shift pattern is nuanced prose - label it ONLY when the LEADING claim is
  // unambiguous (the page leads 'Three shifts, genuinely' or 'Largely a single
  // general shift'); the mixed cities get no shift claim rather than a wrong one.
  const roundClock = /^(round[-\s]the[-\s]clock|three[-\s]shifts?)/i.test(sp);
  const singleShift = /^(largely a single|mostly a general|predominantly general|single general|single shift)/i.test(sp);
  const shiftLabel = roundClock ? 'Round-the-clock, with night rosters' : singleShift ? 'Single general shift' : null;
  const shiftClause = roundClock
    ? ' Cover runs round the clock, including genuine night rosters.'
    : singleShift ? ' Cover is largely a single general shift.' : '';

  const lead =
    `Triveni Cabs runs corporate transport in ${city} across ${corridors.length} named commute corridors, ` +
    `including ${firstCorridor}.` + shiftClause +
    ` Employee pick-up and drop, executive travel, airport transfers and monthly dedicated-car hire are billed ` +
    `per kilometre or on a fixed monthly contract and GST-invoiced.`;

  const facts = [
    { label: 'Commute corridors covered', value: String(corridors.length) },
    shiftLabel ? { label: 'Shift cover', value: shiftLabel } : null,
    airport ? { label: 'Airport served', value: airport } : null,
    { label: 'Contract basis', value: 'Per-km or fixed monthly' },
  ].filter(Boolean);

  return {
    heading: `How does corporate transport in ${city} work?`,
    lead,
    facts,
    note:
      'Corporate fares are billed per kilometre or as a fixed monthly contract and are GST-invoiced; ' +
      'tolls, parking and any inter-state permits are charged at actuals.',
  };
}

// ---------------------------------------------------------------------------
// Weekend getaway lists  —  /weekend-getaways-from-{city}-by-car
//
// Deliberately NOT the same answer as the day-trip page for the same city. The
// day-trip block answers "where can I go and be back tonight"; this one answers
// "where is worth a night", and the figures it uses — how many need two nights
// rather than one, the return fare, the billed kilometres — only exist on this
// page. That separation is what stops the two pages being one page twice.
// ---------------------------------------------------------------------------
export function deriveWeekendAnswer({ city, destinations }) {
  const list = (Array.isArray(destinations) ? destinations : []).filter(
    (d) => d && d.name && km(d.km) !== null,
  );
  if (!city || list.length < 3) return null;

  const sorted = [...list].sort((a, b) => km(a.km) - km(b.km));
  const nearest = sorted[0];
  const furthest = sorted[sorted.length - 1];
  const twoDay = sorted.filter((d) => Number(d.nights) === 1).length;
  const threeDay = sorted.length - twoDay;

  const lead =
    `${sorted.length} destinations from ${city} are worth a night, ` +
    `${km(nearest.km)} to ${km(furthest.km)} km away by road. ` +
    `The closest is ${nearest.name} at ${km(nearest.km)} km` +
    (nearest.driveTime ? `, about ${nearest.driveTime} of driving` : '') +
    (nearest.sedanFare ? `, with the return journey from ${money(nearest.sedanFare)} in a sedan` : '') +
    `. ` +
    (threeDay === 0
      ? `All of them work as a two-day weekend with one night away.`
      : `${twoDay} work as a two-day weekend; ` +
        `${threeDay === 1 ? 'one needs' : `${threeDay} need`} a third day because the drive is too ` +
        `long to justify a single night — the longest being ${furthest.name} at ${km(furthest.km)} km.`);

  const facts = [
    { label: 'Destinations', value: String(sorted.length) },
    { label: 'Two-day weekends', value: `${twoDay} of ${sorted.length}` },
    { label: 'Nearest', value: `${nearest.name} — ${km(nearest.km)} km` },
    { label: 'Furthest', value: `${furthest.name} — ${km(furthest.km)} km` },
    nearest.sedanFare ? { label: 'Return fare from', value: money(nearest.sedanFare) } : null,
    threeDay > 0 ? { label: 'Need three days', value: `${threeDay} of ${sorted.length}` } : null,
  ].filter(Boolean);

  return {
    heading: `Where can you go for a weekend from ${city}?`,
    lead,
    facts,
    note:
      'Fares are the full return journey with a chauffeur, from the published round-trip rate card. ' +
      'Fuel, the driver and GST are included; tolls, parking, state permits and the driver\'s night ' +
      'allowance are charged at actuals.',
  };
}

// ---------------------------------------------------------------------------
// Monthly rental city pages  —  /monthly-car-rental-{city}
//
// The highest-converting unbuilt shape measured on this site: the monthly and
// corporate rental cluster runs at 6.57% against a 0.60% average. The enquiry
// is narrow and commercial — what does a month cost, and do the included
// kilometres cover what I do — so the block answers exactly those two.
//
// The rate is the same in every city, which is a problem for distinctiveness
// and is handled honestly: the block states the rate (because that is the
// question) and then the city's own usage arithmetic, which is the part that
// differs. The daily kilometre allowance is computed, not written.
// ---------------------------------------------------------------------------
export function deriveMonthlyRentalAnswer(city, pkg) {
  if (!city || !city.city || !pkg || !Array.isArray(pkg.vehicles) || pkg.vehicles.length === 0) {
    return null;
  }

  const cheapest = pkg.vehicles.reduce((a, b) => (a.monthly <= b.monthly ? a : b));
  const dearest = pkg.vehicles.reduce((a, b) => (a.monthly >= b.monthly ? a : b));
  const perDayKm = Math.round(pkg.includedKm / pkg.days);
  // What the month costs per included kilometre, which is the figure an
  // enquiry is really trying to work out and which no page on the site states.
  const perKm = (cheapest.monthly / pkg.includedKm).toFixed(1);

  const lead =
    `A car with a driver for a month in ${city.city} starts at ${money(cheapest.monthly)} for a ` +
    `sedan and runs to ${money(dearest.monthly)} for an Innova Crysta. Every rate covers ` +
    `${pkg.days} days with one dedicated vehicle and the same driver throughout, ` +
    `${pkg.includedKm.toLocaleString('en-IN')} km and ${pkg.includedHoursPerDay} hours a day ` +
    `included — about ${perDayKm} km a day, or roughly ₹${perKm} per included kilometre on the ` +
    `sedan. Fuel, the driver and GST are in the rate.`;

  const facts = [
    { label: 'Sedan, per month', value: money(cheapest.monthly) },
    ...pkg.vehicles
      .filter((v) => v.key !== cheapest.key && v.key !== dearest.key)
      .map((v) => ({ label: `${v.name.split(' (')[0]}, per month`, value: money(v.monthly) })),
    { label: 'Innova Crysta, per month', value: money(dearest.monthly) },
    { label: 'Kilometres included', value: `${pkg.includedKm.toLocaleString('en-IN')} km` },
    { label: 'Works out at', value: `${perDayKm} km a day` },
    { label: 'Hours included', value: `${pkg.includedHoursPerDay} a day` },
  ];

  return {
    heading: `What does a monthly car rental with driver cost in ${city.city}?`,
    lead,
    facts,
    note:
      'Kilometres beyond the included allowance and hours beyond eight a day are charged at the ' +
      'published extra rate. Tolls, parking, state permits and the driver night allowance are at ' +
      'actuals. One vehicle and one driver for the full month, not a rotating fleet.',
  };
}

// ---------------------------------------------------------------------------
// End-to-end trip cost  —  /trip-cost/{origin}-to-{destination}
//
// The block states the two exact components and their sum, then says plainly
// which three charges are NOT in that sum. A headline that silently excluded
// them would be the more flattering number and the less useful one.
// ---------------------------------------------------------------------------
export function deriveTripCostAnswer(t) {
  if (!t || !t.origin || !t.destination || !Array.isArray(t.vehicles) || t.vehicles.length === 0) {
    return null;
  }
  const sedan = t.vehicles[0];
  const tollCar = km(t.toll?.car);
  if (!sedan || tollCar === null) return null;

  const total = sedan.amount + tollCar;
  const est = t.toll.estimate === true;

  const lead =
    `The sedan fare plus listed toll for ${t.origin} to ${t.destination} is ${money(total)}: ` +
    `${money(sedan.amount)} cab fare for the ${t.km} km plus ${money(tollCar)} in toll across ` +
    `${plural(t.toll.plazas.length, 'plaza', 'plazas')}` +
    (est ? ' as a planning estimate' : '') +
    `. The fare covers the vehicle, fuel, the driver and GST. Three charges sit on top and are ` +
    `billed at actual: parking, the state entry levy` +
    (t.crossing && !t.crossing.crosses ? ' (none on this route — both ends are in the same state)' : '') +
    `, and the driver night allowance if the trip stays overnight.`;

  const facts = [
    { label: 'Cab fare, sedan', value: money(sedan.amount) },
    { label: est ? 'Toll (estimate)' : 'Toll', value: money(tollCar) },
    { label: 'Fare + toll', value: money(total) },
    { label: 'Distance', value: `${t.km} km` },
    { label: 'Toll plazas', value: String(t.toll.plazas.length) },
    t.fuel && t.fuel.petrol
      ? { label: 'Fuel if self-driving', value: money(t.fuel.petrol) }
      : null,
  ].filter(Boolean);

  return {
    heading: `What is the cab fare plus toll from ${t.origin} to ${t.destination}?`,
    lead,
    facts,
    note:
      'Parking, state entry and the driver night allowance are charged at actual and are not in ' +
      'the figure above — we would rather give you a smaller number you can check than a rounder ' +
      'one you cannot. Ask and we will estimate all three for your dates.',
  };
}


// ---------------------------------------------------------------------------
// Shared parsing for the records that describe a journey as a chain of places
// and a season as a sentence. Used by the pilgrimage deriver below.
// ---------------------------------------------------------------------------

/** "Delhi -> Haridwar -> Yamunotri -> Delhi" into { start, end, waypoints, loops }.
 *  Duplicates are collapsed, because a loop route names its origin twice and a
 *  few of these chains repeat a halt on the way back. */
function parseChain(route) {
  const points = String(route || '')
    .split(/\s*(?:→|->)\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (points.length < 2) return null;
  const start = points[0];
  const end = points[points.length - 1];
  const loops = end.toLowerCase() === start.toLowerCase();
  const waypoints = [...new Set(points.slice(1, loops ? -1 : undefined))];
  return { start, end, waypoints, loops };
}

/** A list of names as English prose, capped so a sentence stays readable:
 *  "Haridwar, Yamunotri and Gangotri", or "A, B, C, D, E and seven more".
 *
 *  When an item contains its own "and" the final conjunction is preceded by a
 *  comma, because "toll and parking and food and beverages" is unreadable and
 *  "toll and parking, and food and beverages" is not. */
function prose(list, cap = 5) {
  const items = (Array.isArray(list) ? list : []).filter(Boolean);
  if (!items.length) return null;
  if (items.length === 1) return items[0];
  const joint = items.some((i) => /\band\b/i.test(String(i))) ? ', and ' : ' and ';
  if (items.length <= cap) return `${items.slice(0, -1).join(', ')}${joint}${items[items.length - 1]}`;
  return `${items.slice(0, cap).join(', ')}${joint}${items.length - cap} more`;
}

/** Small counts spelled out, for the places a sentence would otherwise open
 *  with a bare digit. Above six the digit reads better than the word. */
const COUNT_WORD = ['no', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const countWord = (n) => COUNT_WORD[n] || String(n);

/** The season window and its caveat, as separate halves.
 *
 *  These fields come in three shapes, and the first version of this split only
 *  handled one of them. "October to March (Pleasant weather), Janmashtami
 *  (August/September) for special celebrations" was returned whole as the
 *  window, which then printed an entire sentence inside a one-line fact cell.
 *
 *    "May to October"                              window only
 *    "June to September (Hemkund Sahib open)"      window + trailing caveat
 *    "October to March (Pleasant), Holi for ..."   window + mid-string caveat
 *
 *  So the window is everything before the first bracket or comma, and the
 *  caveat is whatever follows, brackets stripped but capitalisation left alone.
 *  Lowercasing its first letter turned "Hemkund Sahib open season" into
 *  "hemkund Sahib open season". */
function splitSeason(bestTime) {
  const s = String(bestTime || '').replace(/\s+/g, ' ').trim();
  if (!s) return null;
  const cut = s.search(/[(,]/);
  if (cut < 0) return { window: s, caveat: null, yearRound: /year.?round/i.test(s) };
  const window = s.slice(0, cut).trim().replace(/[,;]$/, '');
  // Both brackets go, not just the closing one. Stripping ")" alone left
  // "Janmashtami (August/September for special celebrations" - an unclosed
  // bracket published mid-sentence on two of the thirteen pages.
  const caveat = s
    .slice(cut)
    .replace(/[()]/g, '')
    .replace(/^[,;\s]+/, '')
    .replace(/\s+/g, ' ')
    .replace(/[,;.]$/, '')
    .trim();
  return {
    window: window || s,
    caveat: caveat || null,
    yearRound: /year.?round/i.test(window),
  };
}

/**
 * A pilgrimage tour's name and its strapline, split correctly.
 *
 * These records put the strapline after a SPACED en dash - "Char Dham Yatra –
 * The Ultimate Himalayan Pilgrimage" - but one title uses the same character
 * UNSPACED inside the name itself:
 *
 *   "Mathura–Vrindavan–Barsana Tour – The Divine Land of Lord Krishna"
 *
 * Splitting on the bare character leaves "Mathura", and the first draft of
 * deriveReligiousTourAnswer duly produced "Can the Mathura be done in 1 day
 * from Delhi?". Splitting on the SPACED dash keeps the real name intact.
 *
 * EXPORTED, AND WHY (Week 54)
 * ---------------------------
 * `tour.title.split('–')[0]` was the site's own idiom in twelve places across
 * this family - generateMetadata, the itinerary table, the index card, the
 * breadcrumb, the sticky CTA, the enquiry form, the FAQ generator and heading,
 * the closing CTA, and both halves of the <h1> - so every one of them mangled
 * the same record. The page served `<title>Mathura Package | ₹4,500` and an
 * <h1> reading "Mathura / Vrindavan" with "Barsana Tour" dropped entirely,
 * while the JSON-LD used `tour.title` whole and stated the name correctly. The
 * structured data and the visible page disagreed about what the page was
 * called.
 *
 * Both halves are exported because fixing only the name is worse than fixing
 * neither: the <h1> would then render the full name over "Vrindavan", which
 * repeats a word it has already shown.
 *
 * This module imports nothing but `indefiniteArticle`, so it is safe to import
 * into the client component as well as the server page.
 */
const SPACED_DASH = /\s+[–—-]\s+/;

export function tourShortName(title) {
  const s = String(title || '').trim();
  return (s.split(SPACED_DASH)[0] || s).trim();
}

/** The strapline after the name, or null when the title carries none. */
export function tourStrapline(title) {
  const s = String(title || '').trim();
  const at = s.search(SPACED_DASH);
  if (at < 0) return null;
  return s.slice(at).replace(SPACED_DASH, '').trim() || null;
}

// ---------------------------------------------------------------------------
// Pilgrimage tour packages  -  /religious-tours/{slug}
//
// Thirteen pages, and when the answer gap was measured all thirteen were in it.
// The reason is visible in the component: ReligiousTourClient opens with a hero
// (badge, h1, tagline, a three-cell stats strip, two CTAs, a trust row and an
// enquiry form) and the first prose on the page is the "About This Sacred
// Journey" description - written to move somebody who has already decided,
// not to answer the question that brought them.
//
// What a pilgrim asks first is settled by the data these records already hold:
// how many days, what it costs, which towns the road goes through, and whether
// the season is open. The last of those decides whether the trip is possible at
// all - Hemkund Sahib, Kedarnath and the Amarnath cave are each shut for most
// of the year.
//
// WHERE THE FIGURES COME FROM
//   duration, pricing.starting, bestTime   the tour's own record, verbatim
//   the towns, and how many                parsed from the record's `route`
//   itinerary days                         itinerary.length
//
// WHAT IS DELIBERATELY NOT HERE
//   * No kilometre figure. These records carry a chain of place names and no
//     distance. Inventing one for a Himalayan circuit would mislead twice over:
//     the roads, not the distance, are why the trip takes the days it does.
//   * No highlights.length. The first draft published it as "Sacred sites", and
//     it is 4 on all thirteen records - a fact identical on every page in the
//     family, which is the kind of filler this block exists to replace. Every
//     fact below varies across the thirteen.
// ---------------------------------------------------------------------------
export function deriveReligiousTourAnswer(tour) {
  if (!tour || !tour.title) return null;

  const name = tourShortName(tour.title);
  const chain = parseChain(tour.route);
  const season = splitSeason(tour.bestTime);
  const price = money(tour.pricing?.starting);
  const days = (Array.isArray(tour.itinerary) ? tour.itinerary : []).filter((d) => d && d.title);
  const duration = String(tour.duration || '').trim();

  // Without a duration, a published starting fare and a route there is nothing
  // specific to put at the top of the page.
  if (!duration || !price || !chain || !chain.waypoints.length) return null;

  // Is the duration a single figure ("2 Days") or a range ("2 - 3 Days")? Only
  // a single figure can honestly be asked as a yes/no question; asking "can it
  // be done in 2 days" and answering "2 - 3 days" argues with itself.
  const fixed = /^\s*\d+\s*(day|night)/i.test(duration) && !/[–—-]|to\s*\d/.test(duration);
  const nights = Number((duration.match(/\d+/) || [])[0]) || null;

  const heading = fixed
    ? `Can the ${name} be done in ${duration.toLowerCase()} from ${chain.start}?`
    : nights && nights >= 10
      ? `How many days does the ${name} take by road, and what does it cost?`
      : `How long is the ${name} from ${chain.start}, and when should you go?`;

  // The towns are the most page-specific thing in the record: Yamunotri,
  // Gangotri, Kedarnath and Badrinath cannot describe the Golden Temple run,
  // and the count alone separates a two-stop darshan from a twelve-stop
  // Jyotirlinga circuit.
  const townClause = prose(chain.waypoints);

  // The caveat is appended after a full stop and kept verbatim. An earlier
  // version lowercased its first letter to run it on after a semicolon, which
  // turned "Hemkund Sahib open season" into "hemkund Sahib open season" - these
  // notes begin with a proper noun as often as with a verb, so the sentence is
  // shaped around the data rather than the data edited to fit the sentence.
  const seasonSentence = !season
    ? ''
    : season.yearRound
      ? `It runs year-round.${season.caveat ? ` ${season.caveat}.` : ''}`
      : season.caveat
        ? `Go ${season.window}. ${season.caveat}.`
        : `The season is ${season.window}.`;

  // "The 12 Jyotirlinga Tour by Car runs ... by road" says it twice. Two of
  // these thirteen titles already carry the mode.
  const byRoad = /\bby (car|cab|road)\b/i.test(name) ? '' : ' by road';

  const lead =
    `The ${name} runs ${duration.toLowerCase()}${byRoad} from ${chain.start}` +
    (chain.loops ? ' and back' : ` through to ${chain.end}`) +
    `, from ${price} per vehicle. ` +
    `The road goes through ${townClause}` +
    (days.length ? `, and the published itinerary sets out ${plural(days.length, 'day', 'days')}` : '') +
    '. ' +
    seasonSentence;

  const facts = [
    { label: 'Duration', value: duration },
    { label: 'From, per vehicle', value: price },
    days.length ? { label: 'Itinerary days', value: String(days.length) } : null,
    { label: chain.loops ? 'Starts and ends' : 'Starts at', value: chain.start },
    { label: 'Halts on the route', value: String(chain.waypoints.length) },
    season ? { label: 'Best time', value: season.window } : null,
  ].filter(Boolean);

  return {
    heading,
    lead,
    facts,
    note:
      'The fare is per vehicle rather than per head, and covers the car, the driver and fuel. ' +
      'Stays, meals, temple registration where it applies, and pony, palki or helicopter hire are ' +
      'separate; tolls, parking and state permits are charged at actual.',
  };
}

// ---------------------------------------------------------------------------
// Rupee ranges, for the records that price a row as "X - Y" rather than as a
// single figure. Returns the ends as numbers so the extremes of a table can be
// found; `open` marks "₹10,000+", where the top end is not stated.
// ---------------------------------------------------------------------------
function rupeeRange(value) {
  const s = String(value ?? '');
  const nums = (s.match(/\d[\d,]*/g) || []).map((n) => Number(n.replace(/,/g, ''))).filter(Number.isFinite);
  if (!nums.length) return null;
  return { low: Math.min(...nums), high: Math.max(...nums), open: /\+/.test(s) };
}

/** The leading number of a seater label: "17 Seater AC Tempo with DJ" -> 17. */
function seats(label) {
  const m = String(label || '').match(/(\d+)\s*[- ]?\s*seater/i);
  return m ? Number(m[1]) : null;
}

// ---------------------------------------------------------------------------
// Wedding car models  -  /wedding/cars/{slug}
//
// Four pages: Audi, BMW, Mercedes and the vintage collection. Every one of the
// queries that reaches them carries the word "price" - the Week 52 record lists
// "audi booking for marriage price", "bmw on rent for marriage price",
// "mercedes booking for marriage price" - and the page answered it in a table
// several screens below a dark hero.
//
// The block answers the priced question outright, and it is built from the
// page's own models table so it cannot drift away from the rows beneath it.
// That drift has already happened once on these pages: the BMW and Audi meta
// descriptions read "Starting Rs 15,000" while both tables began at ₹12,000.
//
// What separates the four is the table itself - the cheapest car, the flagship,
// the spread between them, how many bodies are offered and which one the record
// marks for the bride's entry. Those are five different sets of figures, not one
// sentence with a badge swapped.
// ---------------------------------------------------------------------------
export function deriveWeddingCarAnswer(carModel) {
  if (!carModel || !carModel.name) return null;

  const models = (Array.isArray(carModel.models) ? carModel.models : [])
    .map((m) => ({ ...m, _r: rupeeRange(m?.pricePerDay) }))
    .filter((m) => m.name && m._r);
  if (models.length < 2) return null;

  const byLow = [...models].sort((a, b) => a._r.low - b._r.low);
  const cheapest = byLow[0];
  const flagship = [...models].sort((a, b) => b._r.high - a._r.high)[0];

  // The record says what each body is for. The one marked for the bride is the
  // car the question is usually actually about.
  const brideCar = models.find((m) => /bride/i.test(m.ideal || '')) || null;
  const biggest = [...models].sort(
    (a, b) => (km(b.capacity) || 0) - (km(a.capacity) || 0),
  )[0];

  const decor = (Array.isArray(carModel.decorationOptions) ? carModel.decorationOptions : [])
    .map((d) => ({ ...d, _r: rupeeRange(d?.price) }))
    .filter((d) => d.name && d._r)
    .sort((a, b) => a._r.low - b._r.low);

  const brand = carModel.brand || carModel.name;
  const sameCar = flagship.name === cheapest.name;
  // "A Audi wedding car" on the dry run. articleFor already knows that an
  // initialism follows the letter's sound, so BMW keeps "a" while Audi takes
  // "an" - which is why this is the shared helper rather than a vowel test.
  const art = articleFor(brand);

  const lead =
    `${art === 'an' ? 'An' : 'A'} ${brand} wedding car is ${money(cheapest._r.low)} a day at the entry point - that is the ` +
    `${cheapest.name}, ${String(cheapest.type || '').toLowerCase()}, ${cheapest.capacity} - rising to ` +
    `${money(flagship._r.high)} for the ${flagship.name}. ` +
    `${plural(models.length, 'body is', 'bodies are')} offered` +
    (sameCar ? '' : `, and the spread between the two ends is ${money(flagship._r.high - cheapest._r.low)}`) +
    '. ' +
    (brideCar
      ? `The record marks the ${brideCar.name} for the bride's entry at ${brideCar.pricePerDay}. `
      : '') +
    (decor.length
      ? `Decoration is quoted separately, from ${money(decor[0]._r.low)} for ${decor[0].name.toLowerCase()}.`
      : 'Decoration is quoted separately by the florist.');

  // `models.length` is deliberately not a fact row: it is 4 on all four of
  // these records, so publishing it would put an identical cell on every page
  // in the family. It stays in the lead, where it reads as context rather than
  // as one of the page's distinguishing figures. The day-rate range replaces
  // it, and that differs on all four.
  const facts = [
    { label: 'Entry car, per day', value: `${cheapest.name} - ${cheapest.pricePerDay}` },
    { label: 'Flagship, per day', value: `${flagship.name} - ${flagship.pricePerDay}` },
    { label: 'Day-rate range', value: `${money(cheapest._r.low)} - ${money(flagship._r.high)}` },
    brideCar ? { label: "For the bride's entry", value: brideCar.name } : null,
    // Only when it is a third car. On the vintage record the largest cabin IS
    // the entry car, and a row repeating a row above it is noise.
    biggest && km(biggest.capacity) && biggest.name !== cheapest.name && biggest.name !== flagship.name
      ? { label: 'Largest cabin', value: `${biggest.name} - ${biggest.capacity}` }
      : null,
    decor.length ? { label: 'Decoration from', value: money(decor[0]._r.low) } : null,
  ].filter(Boolean);

  return {
    heading: `What does ${art} ${brand} wedding car cost per day?`,
    lead,
    facts,
    note:
      'The day rate covers the car, a uniformed chauffeur and fuel. Flower work is priced by the ' +
      'florist and quoted on its own, and parking or venue entry is charged at actual. Rates vary ' +
      'with the date: a peak-season wedding weekend sits at the top of each range.',
  };
}

// ---------------------------------------------------------------------------
// Baraat tempo traveller  -  /wedding/baraat-tempo-traveller
//
// A different question from the car pages. Nobody asks what a baraat tempo
// costs per seat; they ask which size fits the procession and whether the DJ
// comes with it. The record answers both - four seater sizes, each with its own
// price band and its own equipment list - and the smallest one is the only
// option WITHOUT a DJ, which is the single most useful thing on the page and
// was buried in a table.
// ---------------------------------------------------------------------------
export function deriveBaraatTempoAnswer(service) {
  if (!service) return null;

  const options = (Array.isArray(service.options) ? service.options : [])
    .map((o) => ({ ...o, _r: rupeeRange(o?.price), _seats: seats(o?.name) }))
    .filter((o) => o.name && o._r);
  if (options.length < 2) return null;

  const sorted = [...options].sort((a, b) => a._r.low - b._r.low);
  const smallest = sorted[0];
  const largest = sorted[sorted.length - 1];
  const withDj = options.filter((o) =>
    /dj/i.test(o.name) || (o.features || []).some((f) => /dj/i.test(f)),
  );
  const seatCounts = options.map((o) => o._seats).filter((n) => n !== null);

  const lead =
    `A baraat tempo traveller is ${money(smallest._r.low)} to ${money(largest._r.high)} for the ` +
    `procession, depending on size: ${plural(options.length, 'configuration', 'configurations')} ` +
    (seatCounts.length >= 2
      ? `from ${Math.min(...seatCounts)} seats up to ${Math.max(...seatCounts)}`
      : 'are offered') +
    `, all air-conditioned and decorated. ` +
    (withDj.length && withDj.length < options.length
      ? `${plural(withDj.length, 'of them carries', 'of them carry')} a DJ system - the ${smallest.name} ` +
        `has a basic music system instead, so if the baraat is dancing behind the vehicle the ` +
        `${withDj[0].name} at ${withDj[0].price} is the smallest that will do it. `
      : '') +
    `The driver works to the pace of the procession and stops with it.`;

  const facts = [
    { label: 'Smallest option', value: `${smallest.name} - ${smallest.price}` },
    { label: 'Largest option', value: `${largest.name} - ${largest.price}` },
    seatCounts.length >= 2 ? { label: 'Seats available', value: `${Math.min(...seatCounts)}-${Math.max(...seatCounts)}` } : null,
    { label: 'Configurations', value: String(options.length) },
    withDj.length ? { label: 'With a DJ system', value: `${withDj.length} of ${options.length}` } : null,
  ].filter(Boolean);

  return {
    heading: 'What does a baraat tempo traveller with a DJ cost, and what size do you need?',
    lead,
    facts,
    note:
      'The price is for the procession, with the decoration listed against each option and fuel ' +
      'and the driver included. A custom decoration theme, a live DJ operator and a fog machine ' +
      'are arranged on request and priced separately.',
  };
}

// ---------------------------------------------------------------------------
// Wedding car decoration  -  /wedding/car-decoration-packages
//
// This page prices a service rather than a vehicle, so its answer is shaped by
// what is in each tier rather than by a seat count or a badge: four packages,
// each with its own flower list, and only the top two touching the interior.
// The figure people want is the entry price and what it does and does not buy.
// ---------------------------------------------------------------------------
export function deriveCarDecorationAnswer(service) {
  if (!service) return null;

  const packages = (Array.isArray(service.packages) ? service.packages : [])
    .map((p) => ({ ...p, _r: rupeeRange(p?.price) }))
    .filter((p) => p.name && p._r)
    .sort((a, b) => a._r.low - b._r.low);
  if (packages.length < 2) return null;

  const entry = packages[0];
  const top = packages[packages.length - 1];
  const custom = packages.find((p) => p._r.open) || null;
  const itemCounts = packages.map((p) => (Array.isArray(p.includes) ? p.includes.length : 0));

  const lead =
    `Wedding car decoration starts at ${money(entry._r.low)} and runs to ${money(top._r.low)}` +
    (top._r.open ? ' and up' : ` - ${money(top._r.high)}`) +
    `, across ${plural(packages.length, 'package', 'packages')}. ` +
    `${entry.name} at ${entry.price} is ${String(entry.description || '').replace(/\.$/, '').toLowerCase()}, ` +
    `covering ${plural(itemCounts[0], 'item', 'items')}. ` +
    `${top.name} at ${top.price} covers ${plural(itemCounts[itemCounts.length - 1], 'item', 'items')}` +
    (custom && custom !== top ? ` and a fully custom theme is quoted from ${money(custom._r.low)}` : '') +
    `. Fresh flowers are used on every tier.`;

  const facts = [
    { label: 'Entry package', value: `${entry.name} - ${entry.price}` },
    { label: 'Top package', value: `${top.name} - ${top.price}` },
    { label: 'Packages', value: String(packages.length) },
    { label: 'In the entry package', value: `${itemCounts[0]} items` },
    { label: 'In the top package', value: `${itemCounts[itemCounts.length - 1]} items` },
  ].filter(Boolean);

  return {
    heading: 'What does wedding car decoration cost, and what is in each package?',
    lead,
    facts,
    note:
      'Decoration is priced on its own because the flowers are bought for the day, and the figure ' +
      'moves with the vehicle: a tempo traveller or a bus takes more work than a sedan. Flowers ' +
      'are sourced on the morning of the event.',
  };
}

// ---------------------------------------------------------------------------
// Doli / vidai car  -  /wedding/doli-car-rental
//
// The one page in this family where the question is not really about price at
// all - "what is a doli car" is the query - but the record answers both, and it
// is the only page here whose options are organised by the CAR rather than by a
// size or a tier. So the block names the actual cars against each band, which
// is what somebody choosing between a Dzire and an S-Class for the vidai needs
// in front of them.
// ---------------------------------------------------------------------------
export function deriveDoliCarAnswer(service) {
  if (!service) return null;

  const options = (Array.isArray(service.options) ? service.options : [])
    .map((o) => ({ ...o, _r: rupeeRange(o?.price) }))
    .filter((o) => o.name && o._r)
    .sort((a, b) => a._r.low - b._r.low);
  if (options.length < 2) return null;

  const entry = options[0];
  const top = options[options.length - 1];
  const vintage = options.find((o) => /vintage|classic/i.test(`${o.name} ${o.car || ''}`)) || null;
  const named = options.filter((o) => o.car).length;

  const lead =
    `The doli car is the decorated vehicle the bride leaves in after the vidai, and it is ` +
    `${money(entry._r.low)} to ${money(top._r.high)} for the day. ` +
    `${plural(options.length, 'tier is', 'tiers are')} published: ${entry.name} at ${entry.price} ` +
    (entry.car ? `(${entry.car}) ` : '') +
    `through to ${top.name} at ${top.price}` +
    (top.car ? ` (${top.car})` : '') +
    '. ' +
    (vintage && vintage !== entry && vintage !== top
      ? `A ${vintage.car || vintage.name} is also offered at ${vintage.price}. `
      : '') +
    `Every tier includes the floral work, the red carpet and a chauffeur, and the car reaches the ` +
    `venue before the ceremony rather than at it.`;

  const facts = [
    { label: 'Entry tier', value: `${entry.name} - ${entry.price}` },
    { label: 'Top tier', value: `${top.name} - ${top.price}` },
    { label: 'Tiers published', value: String(options.length) },
    named ? { label: 'Named cars', value: String(named) } : null,
    vintage ? { label: 'Vintage option', value: vintage.price } : null,
  ].filter(Boolean);

  return {
    heading: 'What is a doli car, and what does one cost for the vidai?',
    lead,
    facts,
    note:
      'The rate covers the car, the chauffeur, fuel and the decoration listed against the tier. ' +
      'Many families book a separate car for the baraat and the doli; booked together they are ' +
      'quoted as one job.',
  };
}

// ---------------------------------------------------------------------------
// The airport hub  -  /airport-service
//
// A hub page cannot answer a corridor's question, and it should not try: the
// 32 city and terminal pages beneath it already carry distance, drive time and
// fares for their own airport. What the hub can answer, and nothing else on the
// site does, is "where do you actually operate, and on what basis is an airport
// transfer billed".
//
// THE FIELD THAT CANNOT BE AGGREGATED
// -----------------------------------
// `city.distance` reads "25 km from city center" on 17 of the 23 records and
// something else entirely on the rest: "50 km from Kullu Airport", "140 km from
// Lucknow Airport", "72 km from Delhi, 130 km from Agra". A naive min/max over
// the field reports "Jodhpur 5 km, Ayodhya 140 km" - and Ayodhya's 140 km is
// the drive to somebody else's airport, not its own airport's distance from
// town. So the extremes are taken ONLY over the records that state the figure
// as "from city center", and the sentence says that is what they are.
//
// The three cities served from a neighbouring airport are named rather than
// averaged away, because a traveller planning Ayodhya needs to know there is no
// Ayodhya airport before anything else on the page is useful.
// ---------------------------------------------------------------------------
export function deriveAirportHubAnswer(cityRecords, rates) {
  const cities = (Array.isArray(cityRecords) ? cityRecords : []).filter((c) => c && c.name && c.airport);
  if (cities.length < 5) return null;

  const codes = new Set(cities.map((c) => c.airportCode).filter(Boolean));
  // "Via Dehradun Airport" in the terminals field is the record's own way of
  // saying this city has no airport of its own.
  const via = cities.filter((c) => /^via\b/i.test(String(c.terminals || '')));
  const multi = cities.filter((c) => (km(c.terminals) || 0) > 1);
  const mostTerminals = [...multi].sort((a, b) => (km(b.terminals) || 0) - (km(a.terminals) || 0))[0] || null;
  const destinations = cities.reduce((n, c) => n + (Array.isArray(c.popularDestinations) ? c.popularDestinations.length : 0), 0);

  // Extremes over the comparable subset only - see the note above.
  const ownCity = cities
    .filter((c) => /from city cent/i.test(String(c.distance || '')) && km(c.distance) !== null)
    .map((c) => ({ ...c, _km: km(c.distance) }))
    .sort((a, b) => a._km - b._km);
  const nearest = ownCity[0] || null;
  const furthest = ownCity.length > 1 ? ownCity[ownCity.length - 1] : null;

  const perKm = rates?.perKm?.sedan;
  const localBase = rates?.localBase?.sedan;
  const localKm = rates?.localIncludedKm;
  const localHours = rates?.localHours;

  if (!destinations) return null;

  const lead =
    `Triveni Cabs runs airport transfers in ${plural(cities.length, 'city', 'cities')} across ` +
    `${plural(codes.size, 'airport', 'airports')}, with ${plural(destinations, 'destination', 'destinations')} ` +
    `priced across the set. ` +
    (via.length
      ? (via.length === 1
          ? `One of those cities has no airport of its own and is served from a neighbouring one - `
          : `${countWord(via.length)} of those cities have no airport of their own and are served from a neighbouring one - `) +
        `${prose(via.map((c) => c.name))}. `
      : '') +
    (mostTerminals
      ? `${countWord(multi.length)} ${multi.length === 1 ? 'airport has' : 'airports have'} more than one terminal, ` +
        `${mostTerminals.airport.replace(/\s*\([^)]*\)\s*$/, '')} with ${km(mostTerminals.terminals)}. `
      : '') +
    (nearest && furthest
      ? `Of the ${ownCity.length} whose airport sits in their own city, ${nearest.name} is the ` +
        `shortest run at ${nearest._km} km from the centre and ${furthest.name} the longest at ` +
        `${furthest._km} km. `
      : '') +
    (perKm
      ? `A sedan transfer is billed at ${money(perKm)} a km` +
        (localBase && localKm && localHours
          ? `, or on the ${localHours}-hour / ${localKm} km local package from ${money(localBase)} for a run inside the city`
          : '') +
        `, fixed before the journey.`
      : `Every fare is fixed before the journey.`);

  const facts = [
    { label: 'Cities covered', value: String(cities.length) },
    { label: 'Airports', value: String(codes.size) },
    { label: 'Destinations priced', value: String(destinations) },
    multi.length ? { label: 'Multi-terminal airports', value: String(multi.length) } : null,
    nearest ? { label: 'Shortest run to a city centre', value: `${nearest.name} - ${nearest._km} km` } : null,
    perKm ? { label: 'Sedan, per km', value: money(perKm) } : null,
  ].filter(Boolean);

  return {
    heading: 'Which airports does Triveni Cabs cover, and how is an airport taxi priced?',
    lead,
    facts,
    note:
      'Fares include fuel, the driver and GST. Airport parking and entry, tolls and any state ' +
      'permit are charged at actual. Arrivals are tracked against the flight, so a delayed flight ' +
      'does not lose the car, and each city has its own page with that airport’s exact pickup ' +
      'points and fare table.',
  };
}

// ---------------------------------------------------------------------------
// The railway station hub  -  /railway-station-taxi
//
// Same reasoning as the airport hub, and one data trap of its own. Taken
// straight, the cheapest priced drop in the set is "Red Fort from Old Delhi
// Railway Station, Rs 150 over 0 km" - the distance field on that row is zero,
// which is not a 0 km drive but a missing figure. A hub sentence built on it
// would have published "from Rs 150 for a 0 km run". Rows without a positive
// distance are excluded from the extremes, which moves the cheapest honestly to
// the 1 km run from Katra station to the Vaishno Devi base camp.
//
// The page's own metadata says "27 Stations" and `getAllStationSlugs()` returns
// 33, so the count here is taken from the data rather than from the copy.
// ---------------------------------------------------------------------------
export function deriveStationHubAnswer(stationRecords) {
  const stations = (Array.isArray(stationRecords) ? stationRecords : []).filter((s) => s && s.name);
  if (stations.length < 5) return null;

  const cities = new Set(stations.map((s) => s.city).filter(Boolean));
  const drops = [];
  for (const s of stations) {
    for (const d of Array.isArray(s.destinations) ? s.destinations : []) {
      const fare = km(d?.sedanFare);
      const dist = km(d?.distance);
      if (d?.name && fare !== null && dist !== null && dist > 0) {
        drops.push({ station: s.name, name: d.name, fare, dist });
      }
    }
  }
  if (drops.length < 10) return null;

  const byFare = [...drops].sort((a, b) => a.fare - b.fare);
  const cheapest = byFare[0];
  const byDist = [...drops].sort((a, b) => a.dist - b.dist);
  const longest = byDist[byDist.length - 1];
  const shortHops = drops.filter((d) => d.dist < 10).length;
  const perStation = stations.map((s) => (Array.isArray(s.destinations) ? s.destinations.length : 0));
  const lo = Math.min(...perStation);
  const hi = Math.max(...perStation);

  const lead =
    `Triveni Cabs meets trains at ${plural(stations.length, 'railway station', 'railway stations')} ` +
    `in ${plural(cities.size, 'city', 'cities')}, with ${plural(drops.length, 'station-to-destination fare', 'station-to-destination fares')} ` +
    `published across them. They run from ${money(cheapest.fare)} for the ${cheapest.dist} km run from ` +
    `${cheapest.station} to ${cheapest.name}, up to the ${longest.dist} km drive from ${longest.station} ` +
    `to ${longest.name}. ${shortHops} of the fares are for drops under 10 km, which is the ` +
    `station-to-hotel case most arrivals actually need. ` +
    (lo === hi
      ? `Each station page lists ${plural(lo, 'priced destination', 'priced destinations')}, where the driver waits, and the trains the station is on.`
      : `Each station page lists ${lo} to ${hi} priced destinations, where the driver waits, and the trains the station is on.`);

  const facts = [
    { label: 'Stations covered', value: String(stations.length) },
    { label: 'Cities', value: String(cities.size) },
    { label: 'Fares published', value: String(drops.length) },
    { label: 'Cheapest published drop', value: `${money(cheapest.fare)} - ${cheapest.name}, ${cheapest.dist} km` },
    { label: 'Longest published run', value: `${longest.dist} km - ${longest.station} to ${longest.name}` },
    { label: 'Drops under 10 km', value: String(shortHops) },
  ].filter(Boolean);

  return {
    heading: 'Which railway stations does Triveni Cabs serve, and what does a station taxi cost?',
    lead,
    facts,
    note:
      'Fares are for a sedan and include fuel, the driver and GST; an SUV is priced separately on ' +
      'each station page. Tolls and parking are at actual. Train running status is tracked, so a ' +
      'late train moves the dispatch rather than the booking.',
  };
}

// ---------------------------------------------------------------------------
// Airport pickup plus city tour  -  /airport-city-tour-combo
//
// The question here is specifically whether one booking covers both legs, and
// what the package stops covering. The record holds the whole answer - hours,
// included kilometres, three fares and the overage rates - and the page put it
// below a full-height hero.
// ---------------------------------------------------------------------------
export function deriveAirportComboAnswer(rental) {
  if (!rental || !rental.duration || !rental.km) return null;

  const fares = rental.fares || {};
  const priced = Object.entries(fares).filter(([, v]) => money(v));
  if (priced.length < 2) return null;

  // SUV, not "Suv", and "an" before both of the vehicle names that need it.
  const VEHICLE = { sedan: 'Sedan', suv: 'SUV', ertiga: 'Ertiga', innova: 'Innova', tempo: 'Tempo Traveller' };
  const vehicleName = (k) => VEHICLE[k] || `${k.charAt(0).toUpperCase()}${k.slice(1)}`;
  // "₹3,500 in a Sedan" on the dry run, then "in an innova" when everything was
  // lowercased. Only the generic body types are common nouns; Innova, Ertiga
  // and Tempo Traveller are model names and keep their capitals, and SUV is an
  // initialism that keeps its capitals and takes "an".
  const GENERIC = new Set(['sedan', 'suv']);
  const inProse = (k) =>
    VEHICLE[k] === 'SUV' ? 'SUV' : GENERIC.has(k) ? vehicleName(k).toLowerCase() : vehicleName(k);
  const fareList = priced.map(([k, v]) => `${money(v)} in ${articleFor(inProse(k))} ${inProse(k)}`);
  // These fields already carry their unit - "₹12/km", "₹200/hr" - so they are
  // printed as they stand. Appending "a km" produced "₹12/km a km".
  const extraKm = rental.extraKm?.sedan ? String(rental.extraKm.sedan) : null;
  const extraHour = rental.extraHour?.sedan ? String(rental.extraHour.sedan) : null;
  const exclusions = (Array.isArray(rental.exclusions) ? rental.exclusions : []).filter(Boolean);
  // `km` reads "120 km included", so the word is dropped before the sentence
  // adds its own - "for 12 hours and 120 km included" read as an afterthought.
  const includedKm = String(rental.km).replace(/\s*included\s*$/i, '').trim();

  const lead =
    `One car and one driver for ${rental.duration} and ${includedKm}: ${prose(fareList)}. ` +
    `The driver meets the flight with a name board and the same vehicle then does the sightseeing, ` +
    `so there is no second booking and no second fare. ` +
    (extraKm || extraHour
      ? `Past the package a sedan is ${[extraKm, extraHour].filter(Boolean).join(' and ')}. `
      : '') +
    (exclusions.length
      ? // Lowercased so the list reads as prose rather than as table headings,
        // and joined by `prose` so there is one "and" rather than two.
        `${prose(exclusions.slice(0, 3).map((e) => String(e).toLowerCase())).replace(/^./, (c) => c.toUpperCase())} are not included.`
      : '');

  const facts = [
    { label: 'Duration', value: rental.duration },
    { label: 'Kilometres included', value: includedKm },
    ...priced.map(([k, v]) => ({ label: vehicleName(k), value: money(v) })),
    extraKm ? { label: 'Extra km, sedan', value: extraKm } : null,
    extraHour ? { label: 'Extra hour, sedan', value: extraHour } : null,
  ].filter(Boolean);

  return {
    heading: 'What does the airport pickup and city tour combo include, and what does it cost?',
    lead,
    facts,
    note:
      'The fare covers the vehicle, the driver and fuel for the hours and kilometres stated. ' +
      'Monument entry, tolls, parking and food are separate, and overage is charged per extra ' +
      'kilometre and per extra hour at the rates on this page.',
  };
}

// ---------------------------------------------------------------------------
// Delhi NCR airports compared  -  /delhi-ncr-airports-guide
//
// The page's own title asks "which one should you fly into?" and its own matrix
// answers it - but the answer was only legible by reading eight rows of a table
// and comparing three columns in your head. Counting the rows each airport wins
// turns that into a sentence, and the sentence is not the one a reader expects:
// IGI, the default answer for everybody, is the shortest drive for only three
// of the eight destinations the page compares.
//
// Both arguments come from the page's own constants, so the block cannot drift
// from the table it summarises. The matrix is labelled in the source as
// approximate road distances, and the wording keeps that qualification.
// ---------------------------------------------------------------------------
export function deriveNcrAirportsAnswer(airports, matrix) {
  const list = (Array.isArray(airports) ? airports : []).filter((a) => a && a.code && a.short);
  const rows = (Array.isArray(matrix) ? matrix : []).filter((r) => r && r.place);
  if (list.length < 2 || rows.length < 3) return null;

  const keyFor = (code) => String(code || '').toLowerCase();
  const wins = new Map(list.map((a) => [a.code, 0]));
  for (const r of rows) {
    const vals = list
      .map((a) => ({ code: a.code, v: km(r[keyFor(a.code)]) }))
      .filter((x) => x.v !== null);
    if (!vals.length) continue;
    const best = Math.min(...vals.map((x) => x.v));
    for (const x of vals) if (x.v === best) wins.set(x.code, wins.get(x.code) + 1);
  }

  const byWins = [...wins.entries()]
    .map(([code, n]) => ({ code, n, a: list.find((x) => x.code === code) }))
    .sort((x, y) => y.n - x.n);
  if (!byWins[0] || byWins[0].n === 0) return null;

  // The two rows where the margin against the biggest airport is largest are
  // the ones worth naming, because they are where the default answer is wrong.
  const biggest = list.find((a) => (km(a.terminals) || 0) > 1) || list[0];
  const gaps = rows
    .map((r) => {
      const base = km(r[keyFor(biggest.code)]);
      const other = list
        .filter((a) => a.code !== biggest.code)
        .map((a) => ({ a, v: km(r[keyFor(a.code)]) }))
        .filter((x) => x.v !== null)
        .sort((x, y) => x.v - y.v)[0];
      if (base === null || !other) return null;
      return { place: r.place, base, winner: other.a, v: other.v, gap: base - other.v };
    })
    .filter(Boolean)
    .sort((x, y) => y.gap - x.gap);

  // A sentence should not open with a bare digit, and the winner list read
  // "A is the shortest drive for 3, B is the shortest drive for 3 and C is the
  // shortest drive for 2" - the phrase three times for one idea.
  const counted = byWins.filter((w) => w.n > 0);

  const lead =
    `${countWord(list.length)} commercial ${list.length === 1 ? 'airport serves' : 'airports serve'} Delhi NCR: ` +
    `${prose(list.map((a) => `${a.short} (${a.code})`))}. ` +
    `Across the ${rows.length} destinations compared on this page, ${counted[0].a.short} is the ` +
    `shortest drive for ${counted[0].n} of them` +
    (counted.length > 1
      ? `, ${prose(counted.slice(1).map((w) => `${w.a.short} for ${w.n}`))}`
      : '') +
    '. ' +
    (gaps.length > 1
      ? `The two that catch people out: ${gaps[0].place} is ${gaps[0].v} km from ${gaps[0].winner.short} ` +
        `against ${gaps[0].base} km from ${biggest.short}, and ${gaps[1].place} is ${gaps[1].v} km ` +
        `from ${gaps[1].winner.short} against ${gaps[1].base} km from ${biggest.short}. `
      : '') +
    `${biggest.short} still has far more flights than the ${list.length === 3 ? 'other two together' : 'others'}, ` +
    `so check the flight first and the drive second. Distances are approximate by road.`;

  const facts = [
    { label: 'Airports', value: String(list.length) },
    { label: 'Destinations compared', value: String(rows.length) },
    ...byWins
      .filter((w) => w.n > 0)
      .map((w) => ({ label: `${w.a.short} is nearest for`, value: `${w.n} of ${rows.length}` })),
    gaps.length ? { label: `Biggest saving over ${biggest.short}`, value: `${gaps[0].place} - ${gaps[0].gap} km` } : null,
  ].filter(Boolean);

  return {
    heading: 'How many airports does Delhi NCR have, and which one is nearest to you?',
    lead,
    facts,
    note:
      'Road distances are approximate and vary with the exact address and the time of day. ' +
      `Triveni Cabs runs flight-tracked pickups with nameboard meet and greet at all ${countWord(list.length).toLowerCase()}, ` +
      `including every ${biggest.short.replace(/^Delhi\s+/, '')} terminal, at a fare fixed before you fly.`,
  };
}
