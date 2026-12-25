// Week 63 — batch 3: six more route cab-fare guides on the "clicks from day one"
// model.
//
// Delhi to Chandigarh, Delhi to Lucknow, Delhi to Udaipur, Delhi to Jodhpur,
// Jaipur to Udaipur and Lucknow to Ayodhya — high-demand corridors across the
// north and into Rajasthan and Awadh. Each was dupe-checked against every blog
// module (newBlogsWeek49.js and costBlogs.js included) and against
// src/app/(routes): no existing cab-fare blog post shares any of these intents,
// so all six are kept. (The corridors do have distance / round-trip / toll /
// travel-by-car page data and some have a <dest>-trip-cost-from-delhi route
// page — different page types the batch-1 and batch-2 fare guides already sit
// alongside — and two unrelated sightseeing "tour" posts; none is a competing
// fare guide.) ids 6313–6318.
//
// NO TYPED PRICES. Every per-km figure is read from the live rate card — PER_KM
// in pricing.js and rateFrom() in groupVehicleRates.js — never typed as a
// literal, so a rate-card change propagates here automatically. No route total
// is ever typed; the reader is sent to the booking page for the live
// all-inclusive figure. Distances and drive times are read from distanceData.js.
// The 300 km/day outstation minimum (OUTSTATION_MIN_KM) is explained per route,
// not guessed. No toll amount, plaza name, review, rating or statistic is
// invented. Image paths are verified against public/images.

import { PER_KM } from './pricing';
import { rateFrom } from './groupVehicleRates';

// Per-km rates, interpolated from the card — the single source of truth.
const SEDAN = `₹${PER_KM.sedan}/km`;
const ERTIGA = `₹${PER_KM.ertiga}/km`;
const INNOVA = `₹${PER_KM.innova}/km`;
const TEMPO = `₹${rateFrom('deluxe', 12)}/km`;

const table = (caption, headings, rows) => `<div style="overflow-x:auto;margin:24px 0"><table style="width:100%;min-width:300px;border-collapse:collapse;border:1px solid #cbd5e1"><caption style="text-align:left;font-weight:700;padding:0 0 12px;color:#0f172a">${caption}</caption><thead><tr>${headings.map(h => `<th scope="col" style="border:1px solid #cbd5e1;background:#f1f5f9;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top;color:#0f172a">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const section = (heading, body) => `<h2>${heading}</h2>${body}`;
const leadSection = (heading, body) => `<h2 class="speakable-headline">${heading}</h2>${body}`;
const list = items => `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
const faqSection = faqs => section('Questions people ask', faqs.map(({ question, answer }) => `<h3>${question}</h3><p>${answer}</p>`).join(''));

// The published per-km rate card. Rates come from the card consts — never a
// typed literal, and never a route total.
const rateCardTable = () => table('Per-km rate card by vehicle', ['Vehicle', 'Rate per km', 'Seats', 'Suits'], [
  ['Sedan (Swift Dzire, Etios)', SEDAN, '4 passengers', 'Couples, solo travellers, small families'],
  ['Ertiga (6+1 SUV)', ERTIGA, '6 passengers', 'A family with luggage'],
  ['Innova / Innova Crysta', INNOVA, '6–7 passengers', 'Comfort on long drives'],
  ['Tempo Traveller (12-seater deluxe)', `from ${TEMPO}`, '12 passengers', 'Large groups and extended families'],
]);

// All-inclusive policy — the same genuine policy applies to every route.
const includedList = () => list([
  '<strong>Fuel</strong> — no separate running charge',
  '<strong>Driver</strong> and the driver\'s allowance',
  '<strong>All tolls</strong> on the route — payable, and already inside the all-inclusive fare, so nothing is collected from you at a toll booth',
  '<strong>State and entry taxes</strong> and <strong>GST</strong>',
]);

// Per-route explanation of the 300 km/day outstation minimum. The engine bills
// the greater of the actual distance or 300 km per day. `routeLabel` is e.g.
// "Delhi–Lucknow" or "Jaipur–Udaipur".
const outstationMinNote = (routeLabel, distanceKm) => {
  if (distanceKm > 300) {
    return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The ${routeLabel} one-way run is <strong>${distanceKm} km</strong>, comfortably above that floor, so the per-km rate applies to the full ${distanceKm} km rather than to a padded minimum — the minimum simply does not bite on a route this length.</p>`;
  }
  if (distanceKm === 300) {
    return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The ${routeLabel} one-way run is <strong>${distanceKm} km</strong>, which sits exactly on the floor, so the per-km rate applies to 300 km either way.</p>`;
  }
  return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The ${routeLabel} one-way run is <strong>${distanceKm} km</strong>, below that floor, so a single-day one-way fare is calculated on 300 km rather than on the shorter actual distance. This is a long-standing outstation policy, not a surcharge, and it is why a short hop and a longer run can quote closer together than their distances suggest. A same-day return, which covers far more than 300 km, is billed on the real distance and is usually the better value on a route this short.</p>`;
};

// One-way vs round-trip note, linking the route's real booking page.
const oneWayNote = (destination, bookingUrl) => `<p>For a <strong>sedan, Ertiga or Innova</strong>, a genuine one-way drop to ${destination} is available on this corridor — you pay for the journey out, not for the car's return. For a <strong>tempo traveller or a bus</strong>, a one-way booking is billed for the return leg as well, because the vehicle has to be brought back; on those larger vehicles a round trip is the sensible booking. Whichever you choose, the live figure on the <a href="${bookingUrl}">booking page</a> is the all-inclusive total.</p>`;

const posts = [
  {
    id: 6313,
    slug: 'delhi-to-chandigarh-cab-fare-guide',
    title: 'Delhi to Chandigarh Cab Fare: What a Taxi Costs',
    metaTitle: 'Delhi to Chandigarh Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Chandigarh cab costs on Triveni\'s published per-km rate card, the 250 km NH-44 drive, how the 300 km minimum works on a short run, and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Chandigarh', 'Cab Fare', 'Chandigarh', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Chandigarh', slug: 'chandigarh', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Chandigarh fare',
      url: '/one-way-cab/delhi-to-chandigarh',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Chandigarh?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 250 km run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Delhi to Chandigarh booking page.` },
      { question: 'How long does the Delhi to Chandigarh drive take?', answer: 'About 4–5 hours for the 250 km, almost all of it on the four-lane NH-44 through Panipat, Karnal and Ambala, so it is one of the easiest highway runs out of Delhi.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night, AC or state-tax charge.' },
      { question: 'Why is a 250 km trip not cheaper?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 250 km is calculated on 300 km rather than the actual distance. A same-day return, which covers 500 km of real running, is billed on the true distance.' },
      { question: 'Can the cab continue to Shimla, Manali or Kasauli?', answer: 'Yes — Chandigarh is the usual launchpad for the Himachal hills, and many travellers carry on from here. Tell us the onward plan when you book so the full itinerary is in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Chandigarh cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>250 km</strong> run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-chandigarh">Delhi to Chandigarh booking page</a>. The drive takes about <strong>4–5 hours</strong>, almost entirely on fast four-lane highway.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate, read with the outstation minimum below; the all-inclusive amount is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Chandigarh', 250)}${oneWayNote('Chandigarh', '/one-way-cab/delhi-to-chandigarh')}`)}
${section('The route and the drive time', `<p>The 250 km runs north on NH-44 — the old GT Road alignment — through Sonipat, Panipat, Karnal, Kurukshetra and Ambala to Chandigarh. It is four-lane the whole way and genuinely one of the quickest runs out of Delhi, which is why the 250 km takes only 4–5 hours. Murthal, just outside Delhi, is the classic breakfast halt, and Karnal is a convenient midway pause.</p><p>Chandigarh is the launchpad for the Himachal hills — Shimla, Kasauli, Manali and Kasol all start from here — so a large share of travellers on this corridor are really at the start of a longer trip.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-44 are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for two or three on this smooth highway. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family, especially if you are carrying on to the hills. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p>Chandigarh is a <strong>year-round</strong> destination, and the drive is easy in any season. <strong>October to March</strong> is the most pleasant window for the Rock Garden, Sukhna Lake and the Rose Garden. <strong>Summer</strong> is hot on the plains but the air-conditioned run is unaffected, and <strong>winter mornings</strong> can bring fog to NH-44, so an early start may be slower then.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the 250 km on the <a href="/one-way-cab/delhi-to-chandigarh">Delhi to Chandigarh booking page</a>. The <a href="/chandigarh">Chandigarh taxi and tours page</a> covers the city and the onward hill routes once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Chandigarh?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 250 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 4–5 hours for the 250 km, almost all on the four-lane NH-44 via Panipat, Karnal and Ambala.' },
  { question: 'Can I carry on to the hills?', answer: 'Yes — Chandigarh is the launchpad for Shimla, Manali, Kasauli and Kasol; mention the onward leg when booking so it is in the quote.' },
])}`,
  },
  {
    id: 6314,
    slug: 'delhi-to-lucknow-cab-fare-guide',
    title: 'Delhi to Lucknow Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Lucknow Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Lucknow cab costs on Triveni\'s published per-km rate card, the 550 km expressway drive, what the all-inclusive fare covers and when to travel.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Lucknow', 'Cab Fare', 'Lucknow', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Lucknow/Lucknow_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Lucknow', slug: 'lucknow', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Lucknow fare',
      url: '/one-way-cab/delhi-to-lucknow',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Lucknow?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 550 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Lucknow booking page.` },
      { question: 'How long does the Delhi to Lucknow drive take?', answer: 'About 8–9 hours for the 550 km, nearly all of it on two expressways — the Yamuna Expressway to Agra and then the Agra–Lucknow Expressway — so the running is fast despite the distance.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum affect the Lucknow fare?', answer: 'No. At 550 km the Delhi–Lucknow run is well above the 300 km outstation minimum, so the per-km rate applies to the full 550 km and the minimum does not bite.' },
      { question: 'Is the car the best way to Lucknow?', answer: 'For a group, for door-to-door convenience, or as part of an Awadh and Ayodhya trip the car is ideal. For a solo traveller in a hurry, the drive is long at 8–9 hours — the car comes into its own when you want to stop and travel on your own schedule.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Lucknow cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>550 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-lucknow">Delhi to Lucknow booking page</a>. The drive takes about <strong>8–9 hours</strong> on two expressways, so most travellers start early or run it overnight.</p>
${leadSection('The fare, explained', `<p>There is no fixed typed total for this trip, and quoting one would only go stale against the live engine. The honest figure is the per-km rate; the all-inclusive amount is computed on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Lucknow', 550)}${oneWayNote('Lucknow', '/one-way-cab/delhi-to-lucknow')}`)}
${section('The route and the drive time', `<p>The 550 km is almost all expressway: out of Delhi on the Yamuna Expressway to the Agra ring road, then onto the Agra–Lucknow Expressway, which runs fast and straight across central Uttar Pradesh to Lucknow. Because both legs are access-controlled expressway, the 550 km comes in around 8–9 hours despite the distance. Service plazas along the Agra–Lucknow Expressway are the natural meal and fuel halts.</p><p>Lucknow, the city of the Nawabs, is also the gateway to Ayodhya a short drive further on, so this corridor often forms the first leg of an Awadh and pilgrimage trip.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on both expressways are included in the fare — nothing is collected from you at a booth. Triveni does not itemise a toll amount in advance because those change; it is simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is comfortable for two or three on the expressway. For a long day an <strong>Innova</strong> is the most restful choice, with an <strong>Ertiga</strong> a middle option for a family with luggage. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window, with mild weather for the Bara Imambara, Rumi Darwaza and the Chowk food trail. <strong>Summer</strong> on the plains is hot, best handled with an early start, and the <strong>monsoon</strong> is humid but does not trouble the expressway drive. <strong>Winter mornings</strong> can bring dense fog across UP, so allow extra time on an early departure.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 550 km on the <a href="/one-way-cab/delhi-to-lucknow">Delhi to Lucknow booking page</a>. The <a href="/lucknow">Lucknow taxi and tours page</a> covers the Imambaras, Hazratganj and the Ayodhya add-on once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Lucknow?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 550 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 8–9 hours for the 550 km, nearly all on the Yamuna and Agra–Lucknow expressways.' },
  { question: 'Does the 300 km minimum apply?', answer: 'No — at 550 km the route is well above the 300 km outstation minimum, so the full distance is billed.' },
])}`,
  },
  {
    id: 6315,
    slug: 'delhi-to-udaipur-cab-fare-guide',
    title: 'Delhi to Udaipur Cab Fare: What a Taxi Really Costs',
    metaTitle: 'Delhi to Udaipur Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Udaipur cab costs on Triveni\'s published per-km rate card, the 660 km drive through Rajasthan, what the fare covers and how to plan the long haul.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Udaipur', 'Cab Fare', 'Udaipur', 'Rajasthan', 'Per-km Rates'],
    image: '/images/sightseeing/Udaipur/Udaipur_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Udaipur', slug: 'udaipur', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Udaipur fare',
      url: '/one-way-cab/delhi-to-udaipur',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Udaipur?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 660 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Udaipur booking page.` },
      { question: 'How long does the Delhi to Udaipur drive take?', answer: 'About 10–11 hours for the 660 km down NH-48 through Jaipur, Ajmer and Chittorgarh. It is a genuine long haul, so it is usually driven overnight or broken with a night at Jaipur.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night-driving charge for the overnight run.' },
      { question: 'Does the 300 km minimum affect the Udaipur fare?', answer: 'No. At 660 km the Delhi–Udaipur run is far above the 300 km outstation minimum, so the per-km rate applies to the full 660 km and the minimum does not bite.' },
      { question: 'Is a cab sensible for such a long route?', answer: 'The car is at its best when Udaipur is part of a Rajasthan road trip — Jaipur, Ajmer, Chittorgarh and Udaipur in one loop — or when you want door-to-door travel with stops. For a single quick visit the distance is long, so many travellers break the journey at Jaipur.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Udaipur cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>660 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-udaipur">Delhi to Udaipur booking page</a>. The drive takes about <strong>10–11 hours</strong>, a genuine long haul best driven overnight or split with a night at Jaipur.</p>
${leadSection('The fare, explained', `<p>There is no single typed price for this trip, and there should not be — the honest number is the per-km rate, and the all-inclusive total is computed live on the booking page from the distance and the vehicle you pick. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Udaipur', 660)}${oneWayNote('Udaipur', '/one-way-cab/delhi-to-udaipur')}`)}
${section('The route and the drive time', `<p>The 660 km runs south-west on NH-48 — the Delhi–Jaipur highway — then on through Ajmer, Bhilwara and Chittorgarh to Udaipur, deep in the Mewar hills. The Delhi–Jaipur leg is fast dual carriageway; the stretch beyond Ajmer is good highway through steadily hillier Aravalli country. At 660 km and 10–11 hours this is one of the longest single corridors Triveni runs, so it is planned as an overnight drive or broken with a night at Jaipur.</p><p>Because the road passes Jaipur, Ajmer and Chittorgarh, Udaipur is most often the finishing point of a Rajasthan circuit rather than a there-and-back day trip.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls along NH-48 are already inside the fare — nothing is collected from you at a booth. Parking at the City Palace and the lakes, and any monument entry, are paid at actuals, and Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>On a haul this long the <strong>Innova</strong> is the most comfortable car and the one most families choose; a <strong>sedan</strong> is the economical option and an <strong>Ertiga</strong> the middle ground for luggage. Larger parties of up to twelve take a <strong>tempo traveller</strong> — billed both ways on a one-way, so a round trip is the better booking there, which also suits a Rajasthan loop. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>September to March</strong> is the season for Udaipur, with comfortable days for Lake Pichola, the City Palace and the ghats, and the best light on the lakes. <strong>October and November</strong> around the festival season are especially pretty. <strong>Summer</strong>, April to June, is very hot across this part of Rajasthan and the long drive is best avoided then or run overnight.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the full 660 km on the <a href="/one-way-cab/delhi-to-udaipur">Delhi to Udaipur booking page</a>. The <a href="/udaipur">Udaipur taxi and tours page</a> covers Lake Pichola, the City Palace and the surrounding Mewar sights once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Udaipur?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 660 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 10–11 hours for the 660 km via Jaipur, Ajmer and Chittorgarh — a long haul, usually overnight or split at Jaipur.' },
  { question: 'Is a cab worth it over the distance?', answer: 'It is ideal as part of a Rajasthan road trip or for door-to-door travel with stops; for a single quick visit many travellers break the drive at Jaipur.' },
])}`,
  },
  {
    id: 6316,
    slug: 'delhi-to-jodhpur-cab-fare-guide',
    title: 'Delhi to Jodhpur Cab Fare: The Real Taxi Cost',
    metaTitle: 'Delhi to Jodhpur Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Jodhpur cab costs on Triveni\'s published per-km rate card, the 590 km drive to the Blue City, what the fare covers and how to plan the long haul.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Jodhpur', 'Cab Fare', 'Jodhpur', 'Rajasthan', 'Per-km Rates'],
    image: '/images/sightseeing/Jodhpur/Jodhpur_Hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Jodhpur', slug: 'jodhpur', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Jodhpur fare',
      url: '/one-way-cab/delhi-to-jodhpur',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Jodhpur?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 590 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Jodhpur booking page.` },
      { question: 'How long does the Delhi to Jodhpur drive take?', answer: 'About 9–10 hours for the 590 km down NH-48 through Jaipur and Ajmer, then on via Beawar and Pali to Jodhpur. It is a long haul, usually driven overnight or broken at Jaipur.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night-driving charge for the overnight run.' },
      { question: 'Does the 300 km minimum affect the Jodhpur fare?', answer: 'No. At 590 km the Delhi–Jodhpur run is far above the 300 km outstation minimum, so the per-km rate applies to the full 590 km and the minimum does not bite.' },
      { question: 'Can Jodhpur be combined with Jaipur or Udaipur?', answer: 'Yes — Jodhpur sits naturally on a Rajasthan circuit with Jaipur, Udaipur and Jaisalmer. Tell us the full loop when you book so the itinerary and the right vehicle are in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Jodhpur cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>590 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-jodhpur">Delhi to Jodhpur booking page</a>. The drive takes about <strong>9–10 hours</strong>, a long haul best driven overnight or split with a night at Jaipur.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Jodhpur', 590)}${oneWayNote('Jodhpur', '/one-way-cab/delhi-to-jodhpur')}`)}
${section('The route and the drive time', `<p>The 590 km runs south-west on NH-48 through Jaipur to Ajmer, then branches west via Beawar and Pali to Jodhpur at the edge of the Thar. The Delhi–Jaipur leg is fast dual carriageway; the stretch beyond Ajmer is good single and dual highway through drier, flatter country. At 590 km and 9–10 hours it is a long haul, planned as an overnight run or broken with a night at Jaipur.</p><p>Jodhpur, the Blue City under the Mehrangarh Fort, sits naturally on a Rajasthan circuit, so the drive is often one leg of a larger Jaipur–Jodhpur–Udaipur or Jaisalmer loop.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls along NH-48 and the Jodhpur road are already inside the fare — nothing is collected from you at a booth. Fort parking and any monument entry are paid at actuals, and Triveni does not itemise a toll amount in advance because those change.</p>`)}
${section('Vehicle options', `<p>On a haul this long the <strong>Innova</strong> is the most comfortable car; a <strong>sedan</strong> is the economical choice and an <strong>Ertiga</strong> the middle ground for luggage. Larger parties of up to twelve take a <strong>tempo traveller</strong> — billed both ways on a one-way, so a round trip is the better booking, which also suits a Rajasthan loop. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the season for Jodhpur, with clear, cool days for Mehrangarh Fort, the old Blue City lanes and the Sardar Market clock tower. <strong>Summer</strong>, April to June, is extremely hot on the desert edge and the long drive is best avoided or run overnight. The brief <strong>monsoon</strong> is humid but softens the landscape and is a quiet time to visit.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the full 590 km on the <a href="/one-way-cab/delhi-to-jodhpur">Delhi to Jodhpur booking page</a>. The <a href="/jodhpur">Jodhpur taxi and tours page</a> covers Mehrangarh Fort, the Blue City and the onward Rajasthan circuit once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Jodhpur?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 590 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 9–10 hours for the 590 km via Jaipur, Ajmer, Beawar and Pali — a long haul, usually overnight or split at Jaipur.' },
  { question: 'Can I make it a Rajasthan circuit?', answer: 'Yes — Jodhpur pairs naturally with Jaipur, Udaipur and Jaisalmer; give us the full loop when booking so the right vehicle and itinerary are quoted.' },
])}`,
  },
  {
    id: 6317,
    slug: 'jaipur-to-udaipur-cab-fare-guide',
    title: 'Jaipur to Udaipur Cab Fare: What a Taxi Costs',
    metaTitle: 'Jaipur to Udaipur Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Jaipur to Udaipur cab costs on Triveni\'s published per-km rate card, the 395 km Aravalli drive via Chittorgarh, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'jaipur',
    tags: ['Jaipur to Udaipur', 'Cab Fare', 'Udaipur', 'Rajasthan', 'Per-km Rates'],
    image: '/images/sightseeing/Udaipur/Lake_Pichola.jpg',
    relatedDestinations: [
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
      { name: 'Udaipur', slug: 'udaipur', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Jaipur to Udaipur fare',
      url: '/one-way-cab/jaipur-to-udaipur',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Jaipur to Udaipur?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 395 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Jaipur to Udaipur booking page.` },
      { question: 'How long does the Jaipur to Udaipur drive take?', answer: 'About 6–7 hours for the 395 km down NH-48 through Ajmer, Bhilwara and Chittorgarh, a scenic Aravalli run with the Chittorgarh Fort an easy stop on the way.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate AC or state-tax charge.' },
      { question: 'Does the 300 km minimum affect the Jaipur to Udaipur fare?', answer: 'No. At 395 km the Jaipur–Udaipur run is above the 300 km outstation minimum, so the per-km rate applies to the full 395 km and the minimum does not bite.' },
      { question: 'Can I stop at Chittorgarh on the way?', answer: 'Yes — Chittorgarh Fort sits directly on the route and is the classic halt between Jaipur and Udaipur. Mention it when you book so the stop and any waiting time are in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Jaipur to Udaipur cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>395 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/jaipur-to-udaipur">Jaipur to Udaipur booking page</a>. The drive takes about <strong>6–7 hours</strong> down NH-48, a scenic Aravalli run with Chittorgarh an easy stop.</p>
${leadSection('The fare, explained', `<p>The honest number for this trip is the per-km rate; the all-inclusive total is computed live on the booking page from the distance and the vehicle you pick. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Jaipur–Udaipur', 395)}${oneWayNote('Udaipur', '/one-way-cab/jaipur-to-udaipur')}`)}
${section('The route and the drive time', `<p>The 395 km runs south on NH-48 from Jaipur through Ajmer, Bhilwara and Chittorgarh to Udaipur, dropping steadily into the Aravalli hills. It is good dual-carriageway highway for most of the way, which keeps the 395 km to 6–7 hours. The great set-piece on the route is Chittorgarh Fort, the largest fort in India by area, which makes a natural mid-journey break.</p><p>This is the classic middle leg of the Golden-Triangle-into-Mewar road trip, linking the Pink City to the City of Lakes, and many travellers run it with a Chittorgarh stop built in.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls along NH-48 are already inside the fare — nothing is collected from you at a booth. Fort and monument entry, and any parking, are paid at actuals, and Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is comfortable for a couple on this highway. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family doing the Rajasthan circuit with luggage, and the Innova is the easier car if you are adding Chittorgarh and other stops. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the season for this drive and for Udaipur itself, with cool, clear days ideal for Chittorgarh Fort and the Udaipur lakes. <strong>Summer</strong>, April to June, is very hot across Rajasthan and the drive is best started early. The <strong>monsoon</strong> greens the Aravallis and fills the lakes, a quietly beautiful time to travel.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the 395 km on the <a href="/one-way-cab/jaipur-to-udaipur">Jaipur to Udaipur booking page</a>. The <a href="/udaipur">Udaipur taxi and tours page</a> covers Lake Pichola and the City Palace, and the <a href="/jaipur">Jaipur taxi page</a> covers the Pink City at the start.</p>`)}
${faqSection([
  { question: 'How much is a cab from Jaipur to Udaipur?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 395 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 6–7 hours for the 395 km down NH-48 via Ajmer, Bhilwara and Chittorgarh.' },
  { question: 'Can I stop at Chittorgarh?', answer: 'Yes — Chittorgarh Fort is directly on the route and the classic mid-journey halt; mention it when booking so the stop is in the quote.' },
])}`,
  },
  {
    id: 6318,
    slug: 'lucknow-to-ayodhya-cab-fare-guide',
    title: 'Lucknow to Ayodhya Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Lucknow to Ayodhya Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Lucknow to Ayodhya cab costs on Triveni\'s published per-km rate card, the 135 km drive to the Ram Mandir, how the 300 km minimum works and when to go.',
    category: 'Cab Fares',
    city: 'lucknow',
    tags: ['Lucknow to Ayodhya', 'Cab Fare', 'Ayodhya', 'Pilgrimage', 'Per-km Rates'],
    image: '/images/sightseeing/Ayodhya/Ayodhya_Hero_section.jpg',
    relatedDestinations: [
      { name: 'Lucknow', slug: 'lucknow', type: 'city' },
      { name: 'Ayodhya', slug: 'ayodhya', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Lucknow to Ayodhya fare',
      url: '/one-way-cab/lucknow-to-ayodhya',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Lucknow to Ayodhya?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 135 km run is well under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Lucknow to Ayodhya booking page.` },
      { question: 'How long does the Lucknow to Ayodhya drive take?', answer: 'About 2.5–3 hours for the 135 km on NH-27 through Barabanki, an easy half-day run that makes Ayodhya a comfortable day trip from Lucknow.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. Parking near the temple complex and any local charge are paid at actuals.' },
      { question: 'Why is a short 135 km trip not very cheap?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 135 km is calculated on 300 km rather than the actual distance. A same-day return from Lucknow, which many pilgrims prefer, covers 270 km of real running and is usually the better value.' },
      { question: 'Can the driver wait while I visit the Ram Mandir?', answer: 'Yes — a day trip with the car waiting for darshan and the nearby temples is the usual arrangement. Tell us your plan when you book so the waiting time is accounted for in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Lucknow to Ayodhya cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>135 km</strong> run is well under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/lucknow-to-ayodhya">Lucknow to Ayodhya booking page</a>. The drive takes about <strong>2.5–3 hours</strong>, an easy half-day run.</p>
${leadSection('The fare, explained', `<p>On a short pilgrimage hop the honest figure is still the per-km rate, read together with the outstation minimum below; the all-inclusive amount is computed on the booking page. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Lucknow–Ayodhya', 135)}${oneWayNote('Ayodhya', '/one-way-cab/lucknow-to-ayodhya')}`)}
${section('The route and the drive time', `<p>The 135 km runs east out of Lucknow on NH-27 through Barabanki to Ayodhya on the Saryu river. It is good four-lane highway for most of the way, so the 135 km takes only 2.5–3 hours, which is what makes Ayodhya a comfortable day trip or an easy overnight from Lucknow. Barabanki is the natural midway pause.</p><p>Lucknow is the nearest major airport and railhead to Ayodhya, so this is the leg most pilgrims and visitors travel to reach the Ram Mandir and the Saryu ghats.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-27 are included in the fare — nothing is collected from you at a booth. Parking near the temple complex, which is managed and often some distance out during busy periods, and any local charge are paid at actuals; Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple or a small family on this short run. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a larger family, and pilgrimage groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip — which most day-trippers want anyway — is the better booking. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window, with mild weather for darshan and the Saryu aarti. The city is busiest around <strong>Ram Navami</strong> in spring and the <strong>Deepotsav</strong> around Diwali, when crowds and traffic peak and an early start matters. <strong>Summer</strong> is hot, and the short drive is best done in the morning; the <strong>monsoon</strong> is humid but does not trouble the highway.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the 135 km on the <a href="/one-way-cab/lucknow-to-ayodhya">Lucknow to Ayodhya booking page</a>. The <a href="/ayodhya">Ayodhya taxi and tours page</a> covers the Ram Mandir, Hanuman Garhi and the Saryu ghats, and the <a href="/lucknow">Lucknow taxi page</a> covers the city at the start.</p>`)}
${faqSection([
  { question: 'How much is a cab from Lucknow to Ayodhya?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 135 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 2.5–3 hours for the 135 km on NH-27 through Barabanki — an easy half-day run.' },
  { question: 'Is a round trip better value?', answer: 'For a day trip, yes — a same-day return covers far more than a one-way and most pilgrims want the car to wait for darshan anyway.' },
])}`,
  },
];

const newBlogsWeek63c = posts.map((post) => ({
  ...post,
  date: '2026-12-24',
  dateModified: '2026-12-24',
  category: post.category || 'Cab Fares',
  attractionType: 'guide',
  author: 'Triveni Cabs',
  metaDescription: post.excerpt,
  keywords: post.tags,
  readTime: `${Math.max(6, Math.round(post.content.split(/\s+/).length / 200))} min read`,
}));

export default newBlogsWeek63c;
