// src/utilis/tollCostData.js - Complete data for 25 toll cost guide pages
// Realistic toll plaza data for major North India routes (2026 rates)
// Pricing: Sedan ₹11/km, SUV ₹15/km (min 300km billing)

// Week 49 (Workstream G): the toll guide's cab fare comes from the rate card
// itself (pricing.js), which applies the local package to short runs; the
// old copy here billed 300 km × ₹11 on every route, so Delhi–Meerut (70 km)
// and Delhi–Noida (25 km) printed ₹3,300 where every other page prints the
// local-package fare. The two figures now agree.
import { fareFor } from './pricing';
import { groupDigits } from '@/utilis/pricing';
import { tollReverseRoutes } from './tollReverseRoutes';
function calcCabFare(distanceKm) {
  return fareFor(distanceKm, 'sedan').amount;
}

function generateTollFaqs(origin, dest, totalTollCar, totalTollSuv, totalDistance, plazaCount, fastagInfo) {
  const sedanFare = calcCabFare(totalDistance);
  const roundTripToll = totalTollCar * 2;
  return [
    { question: `What is the total toll cost from ${origin} to ${dest} by car?`, answer: `The total toll cost from ${origin} to ${dest} is approximately ₹${groupDigits(totalTollCar)} for a car/sedan and ₹${groupDigits(totalTollSuv)} for an SUV (one-way). There are ${plazaCount} toll plaza(s) on this ${totalDistance} km route. FASTag users get a small discount at all plazas.` },
    { question: `How many toll plazas are there on the ${origin} to ${dest} route?`, answer: `There are ${plazaCount} toll plaza(s) on the ${origin} to ${dest} route covering ${totalDistance} km. All toll plazas accept FASTag for contactless payment, reducing wait time significantly.` },
    { question: `Does FASTag work on the ${origin} to ${dest} route?`, answer: `Yes, all ${plazaCount} toll plazas on the ${origin} to ${dest} route accept FASTag. ${fastagInfo} FASTag lanes are faster and avoid cash queues.` },
    { question: `How much is the toll for a sedan from ${origin} to ${dest}?`, answer: `A sedan (Swift Dzire, Etios, or similar private car) pays approximately ₹${groupDigits(totalTollCar)} in total toll across ${plazaCount} plaza(s) on the ${origin} to ${dest} route. This is the single-journey car rate; the return leg costs the same.` },
    { question: `How much is the toll for an SUV from ${origin} to ${dest}?`, answer: `An SUV/MUV (Innova, Ertiga, Fortuner, or similar) pays approximately ₹${groupDigits(totalTollSuv)} in total toll on the ${origin} to ${dest} route. SUV rates are typically 60-65% higher than car rates because of the heavier vehicle category.` },
    { question: `Are toll charges included in Triveni Cabs™ fare from ${origin} to ${dest}?`, answer: `Toll charges are extra and paid at actual during the journey. The cab fare from ${origin} to ${dest} starts at ₹${sedanFare.toLocaleString('en-IN')} (sedan). Toll of approximately ₹${groupDigits(totalTollCar)} is paid separately. Our driver handles all toll payments at the plazas.` },
    { question: `How do I pay tolls on the ${origin} to ${dest} highway?`, answer: `The easiest way is FASTag — a prepaid RFID sticker on your windshield that is auto-debited at every plaza without stopping. Cash lanes also exist at most plazas but have longer queues. When you book a Triveni Cab, the driver's vehicle is FASTag-equipped and handles all payments for you.` },
    { question: `What is the toll for a return trip from ${origin} to ${dest}?`, answer: `A round-trip ${origin}–${dest}–${origin} journey costs approximately ₹${groupDigits(roundTripToll)} in car toll (₹${groupDigits(totalTollCar)} each way) because the same plazas are crossed in both directions. Budget the same SUV doubling for ₹${groupDigits(totalTollSuv * 2)} round-trip.` },
    { question: `Is there a night-time discount on tolls between ${origin} and ${dest}?`, answer: `National highway toll rates are the same 24 hours a day — there is no separate night discount on the ${origin} to ${dest} route. However, monthly-pass and local-vehicle concessions exist at some plazas for nearby residents, which do not apply to outstation cabs.` },
    { question: `What is the total trip cost from ${origin} to ${dest} including toll?`, answer: `The total trip cost from ${origin} to ${dest} includes cab fare (from ₹${sedanFare.toLocaleString('en-IN')} for sedan) + toll charges (₹${groupDigits(totalTollCar)} approx.) + fuel if self-driving. When booking with Triveni Cabs™, you only pay cab fare + actual toll. No hidden charges.` },
    { question: `Is there a cheaper toll-free route from ${origin} to ${dest}?`, answer: `Alternate state-road routes may bypass some tolls, but they usually add 30-60+ minutes to travel time and pass through congested towns with poorer road quality. The main highway toll route is recommended for comfort, safety, and faster travel. Our drivers always take the best route.` },
    { question: `Can I avoid toll plazas on the ${origin} to ${dest} route?`, answer: `While alternate routes may bypass some tolls, they usually add 30-60+ minutes to travel time and pass through congested areas. The toll route via the main highway is recommended for comfort, safety, and faster travel. Our drivers always take the best route.` },
  ];
}

// `leadFaqs` are placed BEFORE the generated set: faqs[0] is what the client
// renders as the speakable quick-answer card, so a route whose search demand is
// phrased differently from the generic template can front-load that phrasing.
// `corridorRoad` (Week 48 C3): the named expressway the corridor runs on, when
// the whole journey is that road. The metadata leads with it, because the two
// toll pages that lag the family are expressway corridors whose titles never
// said so. Left null where the plazas are on ordinary national highway.
function createTollRoute({ slug, origin, destination, totalDistance, tollPlazas, fastagInfo, tips, estimatedFuel, relatedRoutes, leadFaqs, corridorRoad, reverseOf, expresswayReport }) {
  const totalTollCar = tollPlazas.reduce((sum, t) => sum + t.carCost, 0);
  const totalTollSuv = tollPlazas.reduce((sum, t) => sum + t.suvCost, 0);
  const cabFare = calcCabFare(totalDistance);
  // A hand-reviewed corridor, OR a record derived by mirroring another
  // corridor's plazas — see tollReverseRoutes.js. Both are planning estimates
  // rather than notified tariffs: the first because the vehicle's toll class
  // was questioned, the second because a researched plaza list records what was
  // found on one run and a plaza can be directional.
  const reviewedPlanningRoute =
    ['delhi-to-dehradun', 'delhi-to-haridwar'].includes(slug) || Boolean(reverseOf);
  const generatedFaqs = generateTollFaqs(origin, destination, totalTollCar, totalTollSuv, totalDistance, tollPlazas.length, fastagInfo);
  // Keep every FAQ, but distinguish an estimate from a notified vehicle tariff.
  // A cab marketed as an SUV is not automatically an NHAI LCV toll category.
  if (reviewedPlanningRoute) {
    generatedFaqs[0].answer = `The listed plazas total approximately ₹${groupDigits(totalTollCar)} in the car planning estimate for ${origin} to ${destination}. This is not a live tariff: check the actual road, current plaza rates and the vehicle's notified toll class before travel.`;
    generatedFaqs[3].answer = `The car/sedan planning estimate for the listed ${origin} to ${destination} route is approximately ₹${groupDigits(totalTollCar)} one way. Verify the actual route and current plaza schedule. Return-journey conditions must be checked separately.`;
    generatedFaqs[4].answer = `Check the toll class in each plaza's official schedule for the actual vehicle. An SUV or MUV cab label does not automatically mean a higher toll class. The SUV column here is a planning estimate, not confirmation of a separate official SUV tariff.`;
    generatedFaqs[7].answer = `Allowing twice the car planning estimate gives ₹${groupDigits(totalTollCar * 2)} for budgeting both directions, but this is not a confirmed return tariff. Check the actual route, the plaza's return-journey conditions and travel timing before relying on a concession.`;
  }

  return {
    slug,
    origin,
    destination,
    totalDistance,
    corridorRoad: corridorRoad || null,
    // Surfaced so the short-answer block can carry the same distinction the
    // FAQs already make for these two corridors: a planning estimate built
    // from the listed plazas, not a notified tariff.
    planningEstimateOnly: reviewedPlanningRoute,
    reverseOf: reverseOf || null,
    // Week 61: a new road on the corridor whose toll the site has not researched
    // plaza by plaza, carried as the figures independent reports agree on and
    // labelled as reported. Null on every other corridor.
    expresswayReport: expresswayReport || null,
    tollPlazas,
    totalTollCost: { car: totalTollCar, suv: totalTollSuv },
    fastagInfo,
    tips,
    estimatedFuel,
    cabFare,
    faqs: [
      ...(leadFaqs || []),
      ...generatedFaqs,
    ],
    relatedRoutes: relatedRoutes || [],
  };
}

const tollCostRoutesBase = {

  // ═══════════════════════════════════════════
  // 1. DELHI TO AGRA
  // ═══════════════════════════════════════════
  "delhi-to-agra": createTollRoute({
    slug: "delhi-to-agra", origin: "Delhi", destination: "Agra", totalDistance: 230, corridorRoad: "Yamuna Expressway",
    tollPlazas: [
      { name: "Jewar Toll Plaza", location: 60, carCost: 155, suvCost: 250, commercialCost: 535, acceptsFASTag: true },
      { name: "Mathura Toll Plaza", location: 160, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
    ],
    fastagInfo: "Yamuna Expressway is 100% FASTag-enabled. Both Jewar and Mathura toll plazas have dedicated FASTag lanes for quick passage.",
    tips: [
      "Carry FASTag for seamless toll payment on Yamuna Expressway — cash lanes have longer queues.",
      "Start early (5 AM) to avoid toll plaza rush and reach Agra by sunrise for Taj Mahal visit.",
      "Return toll is the same amount — budget ₹570 total for round-trip car toll charges.",
    ],
    estimatedFuel: { petrol: 1380, diesel: 1035 },
    relatedRoutes: ["agra-to-delhi", "delhi-to-mathura", "delhi-to-jaipur", "agra-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 2. DELHI TO JAIPUR
  // ═══════════════════════════════════════════
  "delhi-to-jaipur": createTollRoute({
    slug: "delhi-to-jaipur", origin: "Delhi", destination: "Jaipur", totalDistance: 280,
    tollPlazas: [
      { name: "Kherki Daula Toll Plaza", location: 30, carCost: 130, suvCost: 210, commercialCost: 445, acceptsFASTag: true },
      { name: "Manesar Toll Plaza", location: 55, carCost: 85, suvCost: 140, commercialCost: 295, acceptsFASTag: true },
      { name: "Shahjahanpur Toll Plaza", location: 160, carCost: 185, suvCost: 295, commercialCost: 630, acceptsFASTag: true },
    ],
    fastagInfo: "NH-48 Delhi-Jaipur Expressway is fully FASTag-compliant. All three toll plazas have multiple FASTag lanes for smooth transit.",
    tips: [
      "Kherki Daula toll can be congested during morning rush — FASTag saves 15-20 minutes here.",
      "Shahjahanpur is the costliest toll on this route at ₹185 for cars — keep FASTag balance topped up.",
      "Stop at Neemrana Fort (120 km) for a heritage break between the first two tolls and Shahjahanpur.",
    ],
    estimatedFuel: { petrol: 1680, diesel: 1260 },
    relatedRoutes: ["delhi-to-agra", "jaipur-to-udaipur", "jaipur-to-jodhpur", "agra-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 3. DELHI TO CHANDIGARH
  // ═══════════════════════════════════════════
  "delhi-to-chandigarh": createTollRoute({
    slug: "delhi-to-chandigarh", origin: "Delhi", destination: "Chandigarh", totalDistance: 250,
    tollPlazas: [
      { name: "Panipat Toll Plaza", location: 90, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
      { name: "Karnal Toll Plaza", location: 130, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Ambala Toll Plaza", location: 200, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
    ],
    fastagInfo: "NH-44 (GT Road) from Delhi to Chandigarh is fully FASTag-enabled. All three plazas have dedicated electronic toll collection lanes.",
    tips: [
      "Panipat toll area has food stalls — good for a quick breakfast stop if you started early from Delhi.",
      "Avoid Friday evening travel as weekend tourist traffic to Chandigarh/Shimla creates toll plaza congestion.",
      "Chandigarh is a Union Territory — no state entry tax. Only highway toll applies.",
    ],
    estimatedFuel: { petrol: 1500, diesel: 1125 },
    relatedRoutes: ["delhi-to-shimla", "delhi-to-manali", "chandigarh-to-manali", "chandigarh-to-shimla"],
  }),

  // ═══════════════════════════════════════════
  // 4. DELHI TO HARIDWAR
  // ═══════════════════════════════════════════
  "delhi-to-haridwar": createTollRoute({
    slug: "delhi-to-haridwar", origin: "Delhi", destination: "Haridwar", totalDistance: 230,
    tollPlazas: [
      { name: "Delhi-Meerut Expressway Toll", location: 35, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
      { name: "Muzaffarnagar Toll Plaza", location: 130, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Roorkee Toll Plaza", location: 180, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
    ],
    fastagInfo: "Delhi-Meerut Expressway and NH-334 are FASTag-enabled. The Roorkee toll is a smaller plaza with quick processing times.",
    tips: [
      "Leave Delhi by 2 PM to reach Haridwar in time for the famous Ganga Aarti at Har Ki Pauri (6-7 PM).",
      "The Delhi-Meerut Expressway toll is automated — FASTag is mandatory; no cash lanes available.",
      "₹560 is twice this guide's car estimate for budgeting a return. Confirm current tolls, return concessions and any applicable permit or entry charges for the actual vehicle.",
    ],
    estimatedFuel: { petrol: 1380, diesel: 1035 },
    relatedRoutes: ["delhi-to-rishikesh", "delhi-to-dehradun", "delhi-to-mussoorie"],
  }),

  // ═══════════════════════════════════════════
  // 5. DELHI TO MANALI
  // ═══════════════════════════════════════════
  "delhi-to-manali": createTollRoute({
    slug: "delhi-to-manali", origin: "Delhi", destination: "Manali", totalDistance: 530,
    tollPlazas: [
      { name: "Panipat Toll Plaza", location: 90, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
      { name: "Karnal Toll Plaza", location: 130, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Ambala Toll Plaza", location: 200, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Bilaspur Toll Plaza", location: 340, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
    ],
    fastagInfo: "All toll plazas on NH-44 and NH-21 accept FASTag. After Bilaspur, the route enters mountain roads with no further tolls.",
    tips: [
      "Total toll is ₹455 for car one-way. No tolls after Bilaspur — the mountain stretch is toll-free.",
      "Stop at Murthal (40 km from Delhi) for famous paranthas before hitting the first toll at Panipat.",
      "Carry warm clothes even in summer. Manali evenings are cool, and Rohtang can be freezing.",
    ],
    estimatedFuel: { petrol: 3180, diesel: 2385 },
    relatedRoutes: ["delhi-to-shimla", "delhi-to-chandigarh", "chandigarh-to-manali"],
  }),

  // ═══════════════════════════════════════════
  // 6. DELHI TO SHIMLA
  // ═══════════════════════════════════════════
  "delhi-to-shimla": createTollRoute({
    slug: "delhi-to-shimla", origin: "Delhi", destination: "Shimla", totalDistance: 350,
    tollPlazas: [
      { name: "Panipat Toll Plaza", location: 90, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
      { name: "Karnal Toll Plaza", location: 130, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Ambala Toll Plaza", location: 200, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
    ],
    fastagInfo: "NH-44 tolls are fully FASTag-enabled. After Pinjore/Kalka, mountain roads to Shimla have no toll plazas.",
    tips: [
      "Toll ends at Ambala — the Kalka-Shimla mountain stretch (90 km) is toll-free but winding.",
      "Friday evening traffic from Delhi means longer toll waits. Leave Saturday early morning instead.",
      "Himachal Pradesh charges a Green Tax (₹50-100) at the state border for vehicles entering the state.",
    ],
    estimatedFuel: { petrol: 2100, diesel: 1575 },
    relatedRoutes: ["delhi-to-chandigarh", "delhi-to-manali", "chandigarh-to-shimla"],
  }),

  // ═══════════════════════════════════════════
  // 7. DELHI TO LUCKNOW
  // ═══════════════════════════════════════════
  "delhi-to-lucknow": createTollRoute({
    slug: "delhi-to-lucknow", origin: "Delhi", destination: "Lucknow", totalDistance: 550, corridorRoad: "Agra–Lucknow Expressway",
    tollPlazas: [
      { name: "Jewar Toll Plaza (Yamuna Exp)", location: 60, carCost: 155, suvCost: 250, commercialCost: 535, acceptsFASTag: true },
      { name: "Mathura Toll Plaza (Yamuna Exp)", location: 160, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Agra-Lucknow Exp Toll (Firozabad)", location: 280, carCost: 195, suvCost: 315, commercialCost: 670, acceptsFASTag: true },
      { name: "Agra-Lucknow Exp Toll (Kannauj)", location: 420, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
    ],
    fastagInfo: "Both Yamuna Expressway and Agra-Lucknow Expressway are 100% FASTag-enabled. Carry sufficient FASTag balance for 4 toll plazas.",
    tips: [
      "This route uses two expressways — Yamuna Expressway + Agra-Lucknow Expressway. Both are toll roads.",
      "Total toll of ₹645 for car one-way. Budget ₹1,290 for round trip toll charges.",
      "The Agra-Lucknow Expressway has rest stops every 50 km with food courts and clean washrooms.",
    ],
    estimatedFuel: { petrol: 3300, diesel: 2475 },
    relatedRoutes: ["delhi-to-varanasi", "delhi-to-agra", "lucknow-to-varanasi", "lucknow-to-ayodhya"],
  }),

  // ═══════════════════════════════════════════
  // 8. DELHI TO AMRITSAR
  // ═══════════════════════════════════════════
  "delhi-to-amritsar": createTollRoute({
    slug: "delhi-to-amritsar", origin: "Delhi", destination: "Amritsar", totalDistance: 450,
    tollPlazas: [
      { name: "Panipat Toll Plaza", location: 90, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
      { name: "Karnal Toll Plaza", location: 130, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Ambala Toll Plaza", location: 200, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Ludhiana Toll Plaza", location: 310, carCost: 110, suvCost: 175, commercialCost: 375, acceptsFASTag: true },
      { name: "Jalandhar Toll Plaza", location: 370, carCost: 85, suvCost: 140, commercialCost: 295, acceptsFASTag: true },
    ],
    fastagInfo: "NH-44 (GT Road) is fully FASTag-enabled all the way to Amritsar. Five toll plazas require adequate FASTag balance.",
    tips: [
      "Five toll plazas totaling ₹585 for car. Ensure FASTag has at least ₹700 balance before starting.",
      "Ludhiana and Jalandhar toll areas can be congested — plan for 10-15 minute delays at peak hours.",
      "Visit Golden Temple early morning for the most peaceful experience. Don't miss langar (free community meal).",
    ],
    estimatedFuel: { petrol: 2700, diesel: 2025 },
    relatedRoutes: ["delhi-to-chandigarh", "delhi-to-manali"],
  }),

  // ═══════════════════════════════════════════
  // 9. DELHI TO DEHRADUN
  // ═══════════════════════════════════════════
  "delhi-to-dehradun": createTollRoute({
    slug: "delhi-to-dehradun", origin: "Delhi", destination: "Dehradun", totalDistance: 255, corridorRoad: "Delhi–Meerut Expressway",
    tollPlazas: [
      { name: "Delhi-Meerut Expressway Toll", location: 35, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
      { name: "Muzaffarnagar Toll Plaza", location: 130, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
    ],
    // Week 61 (client's go, 9 Dec 2026): the Delhi–Dehradun Expressway opened in
    // April 2026 as its own road. Four independent reports (Wikipedia; Travellers
    // of India, 16 Apr 2026; Oneindia, 15 Apr 2026; a Uttarakhand cab operator's
    // toll calculator; a DNP India plaza-revision report, 3 Dec 2026) agree on the
    // figures below and disagree on per-plaza amounts, which are therefore not
    // listed. The plaza table on this record stays the older NH itinerary.
    expresswayReport: {
      road: "Delhi–Dehradun Expressway",
      lengthKm: 210,
      from: "Akshardham, Delhi",
      to: "Dehradun",
      plazaCount: 5,
      carOneWay: "₹670–675",
      carReturn24h: "about ₹1,010",
      payment: "FASTag only",
      tollFreeStretch: "the first 18 km from Akshardham to the Loni border",
      openedOn: "14 April 2026",
      reportedOn: "April and December 2026 coverage, checked 9 December 2026",
      status: "Reported figures, not a plaza schedule this site has verified; individual plaza tariffs are revised during the year, so the total moves.",
    },
    fastagInfo: "The two plazas listed here are on the older road, the Delhi-Meerut Expressway stretch (FASTag-only, no cash lanes) and the Muzaffarnagar plaza (FASTag and cash). The Delhi–Dehradun Expressway itself is FASTag-only throughout.",
    tips: [
      "The two plazas listed in this guide are the older road via Meerut and Muzaffarnagar and total ₹215 in the car estimate. The Delhi–Dehradun Expressway is a different road with its own, higher toll, stated above from independent reports.",
      "Delhi-Meerut Expressway toll is FASTag-mandatory. Ensure your tag is active before entering.",
      "If you continue from Dehradun to Mussoorie, include that onward journey in the booking and confirm any additional road, parking or entry charges.",
    ],
    estimatedFuel: { petrol: 1530, diesel: 1148 },
    relatedRoutes: ["delhi-to-mussoorie", "delhi-to-haridwar", "delhi-to-rishikesh"],
    leadFaqs: [
      {
        question: "What is the toll on the Delhi–Dehradun Expressway?",
        answer: "Independent reports put the car toll on the Delhi–Dehradun Expressway at about ₹670–675 one way for the full 210 km from Akshardham, across five FASTag-only plazas, with the first 18 km to the Loni border toll-free and a return within 24 hours at about ₹1,010. These are reported figures, not a plaza schedule this site has verified, and plaza tariffs are revised during the year. The two plazas listed on this page are the older road via Meerut and Muzaffarnagar, which totals ₹215 in the car estimate. Tell us which road you want and the toll is billed at actual.",
      },
    ],
  }),

  // ═══════════════════════════════════════════
  // 10. DELHI TO VARANASI
  // ═══════════════════════════════════════════
  "delhi-to-varanasi": createTollRoute({
    slug: "delhi-to-varanasi", origin: "Delhi", destination: "Varanasi", totalDistance: 820,
    tollPlazas: [
      { name: "Jewar Toll Plaza (Yamuna Exp)", location: 60, carCost: 155, suvCost: 250, commercialCost: 535, acceptsFASTag: true },
      { name: "Mathura Toll Plaza (Yamuna Exp)", location: 160, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Agra-Lucknow Exp Toll (Firozabad)", location: 280, carCost: 195, suvCost: 315, commercialCost: 670, acceptsFASTag: true },
      { name: "Agra-Lucknow Exp Toll (Kannauj)", location: 420, carCost: 165, suvCost: 265, commercialCost: 565, acceptsFASTag: true },
      { name: "Lucknow-Sultanpur Toll", location: 580, carCost: 110, suvCost: 175, commercialCost: 375, acceptsFASTag: true },
      { name: "Jaunpur Toll Plaza", location: 720, carCost: 75, suvCost: 120, commercialCost: 255, acceptsFASTag: true },
    ],
    fastagInfo: "Multiple expressways and NH sections — all 6 toll plazas are FASTag-enabled. Load at least ₹1,000 on FASTag before starting.",
    tips: [
      "Six toll plazas totaling ₹830 for car. This is a long route — consider an overnight halt in Lucknow.",
      "Yamuna + Agra-Lucknow Expressway covers the first 550 km smoothly. After Lucknow, it's national highway.",
      "Book a cab with Triveni — driver handles all tolls. You just pay the actual toll amount at the end.",
    ],
    estimatedFuel: { petrol: 4920, diesel: 3690 },
    relatedRoutes: ["delhi-to-lucknow", "lucknow-to-varanasi", "delhi-to-agra"],
  }),

  // ═══════════════════════════════════════════
  // 11. DELHI TO MEERUT
  // ═══════════════════════════════════════════
  "delhi-to-meerut": createTollRoute({
    slug: "delhi-to-meerut", origin: "Delhi", destination: "Meerut", totalDistance: 70, corridorRoad: "Delhi–Meerut Expressway",
    tollPlazas: [
      { name: "Delhi-Meerut Expressway Toll", location: 35, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
    ],
    fastagInfo: "The Delhi–Meerut Expressway has a single FASTag-only toll plaza. No cash lanes — FASTag is mandatory.",
    tips: [
      "Delhi–Meerut Expressway toll is ₹120 for a car at the route's only plaza. The 14-lane expressway makes this a quick 45-minute drive.",
      "FASTag is mandatory — there are no cash lanes on this expressway. Get a FASTag beforehand.",
      "Meerut is also the starting point for trips to Haridwar, Rishikesh, and Dehradun.",
    ],
    estimatedFuel: { petrol: 420, diesel: 315 },
    relatedRoutes: ["delhi-to-haridwar", "delhi-to-dehradun", "delhi-to-rishikesh"],
    leadFaqs: [
      {
        question: "What is the toll on the Delhi–Meerut Expressway?",
        answer: "The Delhi–Meerut Expressway toll is approximately ₹120 for a car or sedan and ₹195 for an SUV one-way. There is a single toll plaza on the 70 km route, roughly 35 km from Delhi, and it is FASTag-only — there are no cash lanes, so your tag must be active and funded before you enter the expressway.",
      },
    ],
  }),

  // ═══════════════════════════════════════════
  // 12. JAIPUR TO UDAIPUR
  // ═══════════════════════════════════════════
  "jaipur-to-udaipur": createTollRoute({
    slug: "jaipur-to-udaipur", origin: "Jaipur", destination: "Udaipur", totalDistance: 395,
    tollPlazas: [
      { name: "Ajmer Toll Plaza", location: 135, carCost: 145, suvCost: 235, commercialCost: 500, acceptsFASTag: true },
      { name: "Beawar Toll Plaza", location: 190, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Rajsamand Toll Plaza", location: 310, carCost: 110, suvCost: 175, commercialCost: 375, acceptsFASTag: true },
    ],
    fastagInfo: "NH-48 from Jaipur to Udaipur has three toll plazas, all FASTag-enabled. The Rajsamand stretch offers beautiful Aravalli views.",
    tips: [
      "Three tolls totaling ₹350 for car. The Aravalli mountain stretch after Beawar is scenic but winding.",
      "Stop at Ajmer (135 km) for Ajmer Sharif Dargah visit and Pushkar (149 km) for Brahma Temple.",
      "Udaipur's City Palace and Lake Pichola are best visited at sunset. Plan to arrive by 4 PM.",
    ],
    estimatedFuel: { petrol: 2370, diesel: 1778 },
    relatedRoutes: ["jaipur-to-jodhpur", "jaipur-to-ajmer", "delhi-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 13. JAIPUR TO JODHPUR
  // ═══════════════════════════════════════════
  "jaipur-to-jodhpur": createTollRoute({
    slug: "jaipur-to-jodhpur", origin: "Jaipur", destination: "Jodhpur", totalDistance: 335,
    tollPlazas: [
      { name: "Ajmer Toll Plaza", location: 135, carCost: 145, suvCost: 235, commercialCost: 500, acceptsFASTag: true },
      { name: "Beawar Toll Plaza", location: 190, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Pali Toll Plaza", location: 270, carCost: 85, suvCost: 140, commercialCost: 295, acceptsFASTag: true },
    ],
    fastagInfo: "All three toll plazas on NH-62 accept FASTag. The route passes through the heart of Rajasthan's Aravalli region.",
    tips: [
      "Three tolls totaling ₹325 for car. The Beawar-Pali stretch has good dhabas for authentic Rajasthani food.",
      "Jodhpur's Mehrangarh Fort is best visited early morning for the 'Blue City' sunrise view.",
      "This route can also be combined with Jaisalmer (285 km further) for a complete Rajasthan trip.",
    ],
    estimatedFuel: { petrol: 2010, diesel: 1508 },
    relatedRoutes: ["jaipur-to-udaipur", "jaipur-to-ajmer", "delhi-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 14. JAIPUR TO AJMER
  // ═══════════════════════════════════════════
  "jaipur-to-ajmer": createTollRoute({
    slug: "jaipur-to-ajmer", origin: "Jaipur", destination: "Ajmer", totalDistance: 135,
    tollPlazas: [
      { name: "Dudu Toll Plaza", location: 55, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Kishangarh Toll Plaza", location: 105, carCost: 75, suvCost: 120, commercialCost: 255, acceptsFASTag: true },
    ],
    fastagInfo: "NH-48 Jaipur-Ajmer section has two FASTag-enabled toll plazas. Quick processing at both locations.",
    tips: [
      "Just ₹170 toll for car one-way. Short 2.5-hour drive on excellent highway.",
      "Visit Pushkar (14 km from Ajmer) — world's only Brahma Temple. Combined Ajmer-Pushkar trip is popular.",
      "Ajmer Sharif Dargah attracts pilgrims year-round. Urs Festival (annual) is the biggest gathering.",
    ],
    estimatedFuel: { petrol: 810, diesel: 608 },
    relatedRoutes: ["jaipur-to-udaipur", "jaipur-to-jodhpur", "delhi-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 15. AGRA TO JAIPUR
  // ═══════════════════════════════════════════
  "agra-to-jaipur": createTollRoute({
    slug: "agra-to-jaipur", origin: "Agra", destination: "Jaipur", totalDistance: 240,
    tollPlazas: [
      { name: "Bharatpur Toll Plaza", location: 55, carCost: 105, suvCost: 170, commercialCost: 360, acceptsFASTag: true },
      { name: "Dausa Toll Plaza", location: 150, carCost: 125, suvCost: 200, commercialCost: 430, acceptsFASTag: true },
    ],
    fastagInfo: "NH-21 Agra-Jaipur route has two toll plazas, both FASTag-enabled. The route passes through Bharatpur bird sanctuary area.",
    tips: [
      "Two tolls totaling ₹230 for car. This is the famous Golden Triangle route (Delhi-Agra-Jaipur).",
      "Stop at Fatehpur Sikri (40 km from Agra) — UNESCO World Heritage Site — before the first toll.",
      "Bharatpur's Keoladeo Bird Sanctuary (near the first toll) is worth a 2-hour detour for nature lovers.",
    ],
    estimatedFuel: { petrol: 1440, diesel: 1080 },
    relatedRoutes: ["agra-to-delhi", "delhi-to-jaipur", "delhi-to-agra"],
  }),

  // ═══════════════════════════════════════════
  // 16. AGRA TO DELHI
  // ═══════════════════════════════════════════
  "agra-to-delhi": createTollRoute({
    slug: "agra-to-delhi", origin: "Agra", destination: "Delhi", totalDistance: 230, corridorRoad: "Yamuna Expressway",
    tollPlazas: [
      { name: "Mathura Toll Plaza", location: 70, carCost: 130, suvCost: 210, commercialCost: 450, acceptsFASTag: true },
      { name: "Jewar Toll Plaza", location: 170, carCost: 155, suvCost: 250, commercialCost: 535, acceptsFASTag: true },
    ],
    fastagInfo: "Yamuna Expressway return journey has the same two toll plazas. FASTag is essential for the expressway.",
    tips: [
      "Same ₹285 toll as Delhi-to-Agra direction. Total round-trip toll budget: ₹570 for car.",
      "Leave Agra by 2 PM to reach Delhi before evening rush hour and avoid Noida Expressway traffic.",
      "The Yamuna Expressway has speed cameras — maintain 100 km/h speed limit to avoid fines.",
    ],
    estimatedFuel: { petrol: 1380, diesel: 1035 },
    relatedRoutes: ["delhi-to-agra", "agra-to-jaipur", "delhi-to-mathura"],
  }),

  // ═══════════════════════════════════════════
  // 17. CHANDIGARH TO MANALI
  // ═══════════════════════════════════════════
  "chandigarh-to-manali": createTollRoute({
    slug: "chandigarh-to-manali", origin: "Chandigarh", destination: "Manali", totalDistance: 310,
    tollPlazas: [
      { name: "Bilaspur Toll Plaza", location: 120, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
      { name: "Sundernagar Toll Plaza", location: 190, carCost: 55, suvCost: 90, commercialCost: 190, acceptsFASTag: true },
    ],
    fastagInfo: "NH-21 has two small toll plazas. After Sundernagar, mountain roads are toll-free. Both plazas accept FASTag.",
    tips: [
      "Only ₹120 toll for car — mountain routes have fewer toll plazas compared to plains highways.",
      "The Chandigarh-Manali route via Mandi is extremely scenic. Stop at Pandoh Dam for photos.",
      "Start early from Chandigarh (5-6 AM) to cross the mountain passes in daylight.",
    ],
    estimatedFuel: { petrol: 1860, diesel: 1395 },
    relatedRoutes: ["delhi-to-manali", "chandigarh-to-shimla", "delhi-to-chandigarh"],
  }),

  // ═══════════════════════════════════════════
  // 18. CHANDIGARH TO SHIMLA
  // ═══════════════════════════════════════════
  "chandigarh-to-shimla": createTollRoute({
    slug: "chandigarh-to-shimla", origin: "Chandigarh", destination: "Shimla", totalDistance: 115,
    tollPlazas: [
      { name: "Parwanoo Toll Plaza", location: 35, carCost: 75, suvCost: 120, commercialCost: 255, acceptsFASTag: true },
    ],
    fastagInfo: "Only one toll plaza at Parwanoo (Himachal Pradesh border). FASTag accepted. After Parwanoo, mountain roads are toll-free.",
    tips: [
      "Just ₹75 toll for car — one of the cheapest toll routes. The mountain drive is the real highlight.",
      "Himachal Pradesh may charge a separate Green Tax (₹50-100) at the state border checkpoint.",
      "The 80 km Kalka-Shimla mountain stretch has 100+ curves — enjoy the scenic drive through pine forests.",
    ],
    estimatedFuel: { petrol: 690, diesel: 518 },
    relatedRoutes: ["delhi-to-shimla", "chandigarh-to-manali", "delhi-to-chandigarh"],
  }),

  // ═══════════════════════════════════════════
  // 19. LUCKNOW TO VARANASI
  // ═══════════════════════════════════════════
  "lucknow-to-varanasi": createTollRoute({
    slug: "lucknow-to-varanasi", origin: "Lucknow", destination: "Varanasi", totalDistance: 300,
    tollPlazas: [
      { name: "Sultanpur Toll Plaza", location: 140, carCost: 110, suvCost: 175, commercialCost: 375, acceptsFASTag: true },
      { name: "Jaunpur Toll Plaza", location: 230, carCost: 75, suvCost: 120, commercialCost: 255, acceptsFASTag: true },
    ],
    fastagInfo: "NH-56 Lucknow-Varanasi route has two FASTag-enabled toll plazas. Road quality has improved significantly after 4-laning.",
    tips: [
      "Two tolls totaling ₹185 for car. Purvanchal Expressway is an alternative with different toll charges.",
      "Start early from Lucknow. The Jaunpur stretch can have heavy truck traffic in the afternoon.",
      "Varanasi's Ganga Aarti at Dashashwamedh Ghat starts at 6:45 PM — plan arrival accordingly.",
    ],
    estimatedFuel: { petrol: 1800, diesel: 1350 },
    relatedRoutes: ["delhi-to-varanasi", "delhi-to-lucknow", "lucknow-to-ayodhya"],
  }),

  // ═══════════════════════════════════════════
  // 20. LUCKNOW TO AYODHYA
  // ═══════════════════════════════════════════
  "lucknow-to-ayodhya": createTollRoute({
    slug: "lucknow-to-ayodhya", origin: "Lucknow", destination: "Ayodhya", totalDistance: 135,
    tollPlazas: [
      { name: "Barabanki Toll Plaza", location: 30, carCost: 85, suvCost: 140, commercialCost: 295, acceptsFASTag: true },
      { name: "Faizabad Toll Plaza", location: 115, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
    ],
    fastagInfo: "NH-330 has two toll plazas with FASTag facility. The route has been upgraded for increased pilgrim traffic to Ayodhya.",
    tips: [
      "Just ₹150 toll for car one-way. The road has been significantly upgraded since the Ram Temple inauguration.",
      "Ayodhya is experiencing massive infrastructure development — expect some diversions near the city.",
      "Visit Ram Janmabhoomi Temple, Hanuman Garhi, and Saryu River Ghat for evening aarti.",
    ],
    estimatedFuel: { petrol: 810, diesel: 608 },
    relatedRoutes: ["lucknow-to-varanasi", "delhi-to-lucknow", "delhi-to-varanasi"],
  }),

  // ═══════════════════════════════════════════
  // 21. DELHI TO MATHURA
  // ═══════════════════════════════════════════
  "delhi-to-mathura": createTollRoute({
    slug: "delhi-to-mathura", origin: "Delhi", destination: "Mathura", totalDistance: 180, corridorRoad: "Yamuna Expressway",
    tollPlazas: [
      { name: "Jewar Toll Plaza", location: 60, carCost: 155, suvCost: 250, commercialCost: 535, acceptsFASTag: true },
    ],
    fastagInfo: "Yamuna Expressway has one toll plaza at Jewar for the Delhi-Mathura stretch. 100% FASTag-enabled.",
    tips: [
      "Only one toll of ₹155 for car — Mathura exit is before the second toll plaza at km 160.",
      "Mathura is the birthplace of Lord Krishna. Visit Dwarkadhish Temple and Krishna Janmabhoomi.",
      "Combine Mathura with Vrindavan (12 km) and Agra (60 km) for a complete day trip from Delhi.",
    ],
    estimatedFuel: { petrol: 1080, diesel: 810 },
    relatedRoutes: ["delhi-to-agra", "agra-to-delhi", "delhi-to-jaipur"],
  }),

  // ═══════════════════════════════════════════
  // 22. DELHI TO NAINITAL
  // ═══════════════════════════════════════════
  "delhi-to-nainital": createTollRoute({
    slug: "delhi-to-nainital", origin: "Delhi", destination: "Nainital", totalDistance: 300,
    tollPlazas: [
      { name: "Ghaziabad Toll Plaza", location: 30, carCost: 85, suvCost: 140, commercialCost: 295, acceptsFASTag: true },
      { name: "Moradabad Toll Plaza", location: 170, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
      { name: "Rampur Toll Plaza", location: 220, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
    ],
    fastagInfo: "NH-9 has three toll plazas before Haldwani. After Haldwani, the 30 km mountain road to Nainital is toll-free.",
    tips: [
      "Three tolls totaling ₹270 for car. After Haldwani, the scenic mountain drive has no more tolls.",
      "The last 30 km Haldwani-Nainital stretch has hairpin bends — this is where the hill station magic begins.",
      "Nainital Lake boating is a must-do. Book a cab one-way and enjoy the return mountain views.",
    ],
    estimatedFuel: { petrol: 1800, diesel: 1350 },
    relatedRoutes: ["delhi-to-mussoorie", "delhi-to-dehradun", "delhi-to-rishikesh"],
  }),

  // ═══════════════════════════════════════════
  // 23. DELHI TO RISHIKESH
  // ═══════════════════════════════════════════
  "delhi-to-rishikesh": createTollRoute({
    slug: "delhi-to-rishikesh", origin: "Delhi", destination: "Rishikesh", totalDistance: 250,
    tollPlazas: [
      { name: "Delhi-Meerut Expressway Toll", location: 35, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
      { name: "Muzaffarnagar Toll Plaza", location: 130, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
      { name: "Roorkee Toll Plaza", location: 180, carCost: 65, suvCost: 105, commercialCost: 225, acceptsFASTag: true },
    ],
    fastagInfo: "Same toll route as Delhi-Haridwar with one extra stretch. All three plazas accept FASTag. Rishikesh is 25 km beyond Haridwar.",
    tips: [
      "Three tolls totaling ₹280 for car — same tolls as Delhi-Haridwar route since Rishikesh is 25 km further.",
      "Rishikesh is the 'Yoga Capital of the World'. Visit Laxman Jhula, Ram Jhula, and attend Triveni Ghat aarti.",
      "For river rafting, book in advance. The best rapids are between Shivpuri and Rishikesh (16 km stretch).",
    ],
    estimatedFuel: { petrol: 1500, diesel: 1125 },
    relatedRoutes: ["delhi-to-haridwar", "delhi-to-dehradun", "delhi-to-mussoorie"],
  }),

  // ═══════════════════════════════════════════
  // 24. DELHI TO MUSSOORIE
  // ═══════════════════════════════════════════
  "delhi-to-mussoorie": createTollRoute({
    slug: "delhi-to-mussoorie", origin: "Delhi", destination: "Mussoorie", totalDistance: 290,
    tollPlazas: [
      { name: "Delhi-Meerut Expressway Toll", location: 35, carCost: 120, suvCost: 195, commercialCost: 415, acceptsFASTag: true },
      { name: "Muzaffarnagar Toll Plaza", location: 130, carCost: 95, suvCost: 155, commercialCost: 325, acceptsFASTag: true },
    ],
    fastagInfo: "Two toll plazas on the plains section. The Dehradun-Mussoorie mountain stretch (35 km) is toll-free but may have a small green tax.",
    tips: [
      "Only ₹215 toll for car. The tolls are on the plains section — the scenic mountain drive is toll-free.",
      "Mussoorie is called 'Queen of Hills'. Mall Road, Kempty Falls, and Gun Hill are must-visit spots.",
      "The Dehradun to Mussoorie road (35 km) has stunning valley views — stop at the viewpoints for photos.",
    ],
    estimatedFuel: { petrol: 1740, diesel: 1305 },
    relatedRoutes: ["delhi-to-dehradun", "delhi-to-rishikesh", "delhi-to-haridwar"],
  }),

  // ═══════════════════════════════════════════
  // 25. DELHI TO NOIDA
  // ═══════════════════════════════════════════
  "delhi-to-noida": createTollRoute({
    slug: "delhi-to-noida", origin: "Delhi", destination: "Noida", totalDistance: 25,
    tollPlazas: [
      { name: "DND Flyway Toll", location: 8, carCost: 30, suvCost: 45, commercialCost: 90, acceptsFASTag: true },
    ],
    fastagInfo: "DND Flyway has a single FASTag-enabled toll plaza. Alternatively, the Kalindi Kunj route is toll-free but slower.",
    tips: [
      "Only ₹30 toll for car via DND Flyway. Kalindi Kunj bridge is a toll-free alternative but adds 15-20 minutes.",
      "Noida Expressway connects to Yamuna Expressway for Agra. Budget additional toll if continuing to Agra.",
      "Peak hours (8-10 AM, 5-8 PM) see heavy traffic. Off-peak travel takes just 20-25 minutes via DND.",
    ],
    estimatedFuel: { petrol: 150, diesel: 113 },
    relatedRoutes: ["delhi-to-agra", "delhi-to-mathura", "delhi-to-meerut"],
  }),
};

// Week 53. Twenty reverse-direction corridors, generated by
// scripts/week53-gen-toll-reverse.mjs from the hand-researched records above.
// Same plazas, same published tariffs, same FASTag status; only the kilometre
// position is recomputed from the other end. Each is flagged as a planning
// estimate rather than a notified tariff.
//
// The data already treated the two directions as separate pages — both
// delhi-to-agra and agra-to-delhi are hand-researched — so this does for twenty
// more corridors what was already done by hand for that one.
export const tollCostRoutes = {
  ...tollCostRoutesBase,
  ...tollReverseRoutes(createTollRoute),
};

// A reverse corridor (autogenerated, never hand-edited) inherits its parent's
// reported expressway figures: the road and its toll are the same in both
// directions, and the parent is the record that states them.
for (const r of Object.values(tollCostRoutes)) {
  if (r.reverseOf && !r.expresswayReport && tollCostRoutes[r.reverseOf]?.expresswayReport) {
    r.expresswayReport = tollCostRoutes[r.reverseOf].expresswayReport;
  }
}

// ═══════════════════════════════════════════
// EXPORT FUNCTIONS
// ═══════════════════════════════════════════

// Normalise a city display name (e.g. "Srinagar (Kashmir)") into a lowercase
// slug ("srinagar") that matches the _CITY_PLACES geo map in speakable-helpers.
export function cityNameToGeoSlug(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\(.*?\)/g, '')      // drop "(Kashmir)" etc.
    .replace(/national park/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function getTollCostRoute(slug) {
  return tollCostRoutes[slug] || null;
}

export function getAllTollCostSlugs() {
  return Object.keys(tollCostRoutes);
}

export function getRelatedTollCostRoutes(slug) {
  const route = tollCostRoutes[slug];
  if (!route) return [];
  return route.relatedRoutes
    .filter(rs => tollCostRoutes[rs])
    .map(rs => ({
      slug: rs,
      origin: tollCostRoutes[rs].origin,
      destination: tollCostRoutes[rs].destination,
      totalTollCar: tollCostRoutes[rs].totalTollCost.car,
      totalDistance: tollCostRoutes[rs].totalDistance,
    }));
}
