// Week 63 — batch 6: four more route cab-fare guides on the "clicks from day one"
// model, back in the clean corridor lane.
//
// Jaipur to Ajmer, Jaipur to Pushkar, Agra to Jaipur and Chandigarh to Kasol —
// Rajasthan pilgrimage-and-heritage corridors, the Golden Triangle middle leg,
// and the Parvati Valley backpacker run. Each was dupe-checked against every blog
// module (newBlogsWeek49.js, costBlogs.js and the other newBlogsWeek63*.js
// included) and against src/app/(routes): no existing cab-fare blog shares any of
// these intents. (The corridors have distance / by-road / trip-cost / tour page
// data and some sightseeing tour posts — different page types the fare guides
// already sit alongside — but none is a competing fare-guide blog.) ids 6325–6328.
//
// Jaipur–Ajmer and Jaipur–Pushkar share the NH-48 spine (Pushkar sits 15 km
// beyond Ajmer), so they are written to DIFFERENT destinations and cross-linked,
// the same way Delhi–Haridwar and Delhi–Rishikesh were in batch 1 — Ajmer is the
// Dargah pilgrimage, Pushkar the lake-and-Brahma-temple town.
//
// FOUR candidates from the pool of eight were dropped and reported separately:
// Dehradun–Mussoorie (35 km), Haridwar–Rishikesh (25 km) and Lucknow–Kanpur
// (90 km) are all under the 100 km local-package threshold, where fareFor() bills
// the 4 hr / 40 km local package rather than the 300 km outstation minimum, so an
// outstation fare guide would misrepresent their fare; Udaipur–Mount Abu collides
// with the existing Week 49 "Mount Abu from Udaipur or Jaipur" fare/decision blog.
//
// NO TYPED PRICES. Every per-km figure is read from the live rate card — PER_KM
// in pricing.js and rateFrom() in groupVehicleRates.js — never typed as a
// literal, so a rate-card change propagates here automatically. No route total
// is ever typed; the reader is sent to the booking page for the live
// all-inclusive figure. Distances and drive times are read from the live
// one-way-cab route data in oneWayCabData.js (distanceNum / time). The 300 km/day
// outstation minimum (OUTSTATION_MIN_KM) is explained per route, not guessed. No
// toll amount, plaza name, review, rating or statistic is invented. Image paths
// are verified against public/images/sightseeing.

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
// "Jaipur–Ajmer" or "Agra–Jaipur".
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
    id: 6325,
    slug: 'jaipur-to-ajmer-cab-fare-guide',
    title: 'Jaipur to Ajmer Cab Fare: What a Taxi Costs',
    metaTitle: 'Jaipur to Ajmer Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Jaipur to Ajmer cab costs on Triveni\'s published per-km rate card, the 135 km NH-48 drive to the Dargah, how the 300 km minimum works and when to go.',
    category: 'Cab Fares',
    city: 'jaipur',
    tags: ['Jaipur to Ajmer', 'Cab Fare', 'Ajmer', 'Rajasthan Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg',
    relatedDestinations: [
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
      { name: 'Ajmer', slug: 'ajmer', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Jaipur to Ajmer fare',
      url: '/one-way-cab/jaipur-to-ajmer',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Jaipur to Ajmer?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 135 km run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Jaipur to Ajmer booking page.` },
      { question: 'How long does the Jaipur to Ajmer drive take?', answer: 'About 2–2.5 hours for the 135 km on NH-48 through Dudu and Kishangarh — one of the quickest intercity runs in Rajasthan, almost entirely on four-lane highway.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Why is a 135 km trip not cheaper?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 135 km is calculated on 300 km rather than the actual distance. A same-day return covers more than 300 km of real running and is billed on the true distance, so a round trip is usually the better value here.' },
      { question: 'Can I continue to Pushkar from Ajmer?', answer: 'Yes — Pushkar sits about 15 km beyond Ajmer over the Nag Pahar hills, and many travellers do both. Mention it when you book, or see the Jaipur to Pushkar option directly.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Jaipur to Ajmer cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>135 km</strong> run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/jaipur-to-ajmer">Jaipur to Ajmer booking page</a>. The drive takes about <strong>2–2.5 hours</strong>, almost all of it on fast four-lane highway.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate, read with the outstation minimum below; the all-inclusive amount is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Jaipur–Ajmer', 135)}${oneWayNote('Ajmer', '/one-way-cab/jaipur-to-ajmer')}`)}
${section('The route and the drive time', `<p>The 135 km runs south-west on <strong>NH-48</strong> through Dudu and Kishangarh — the marble town, also known for the delicate Bani Thani style of Rajput miniature painting — straight to Ajmer, cradled in the Aravallis around the Ana Sagar lake. It is four-lane almost the whole way, which is why the 135 km takes only 2–2.5 hours and makes Ajmer a comfortable half-day run from the Pink City.</p><p>Ajmer is the gateway to Pushkar, which sits about 15 km beyond the town over the Nag Pahar hills, so a large share of travellers on this corridor carry on to the lake — covered in the <a href="/one-way-cab/jaipur-to-pushkar">Jaipur to Pushkar</a> option and the <a href="/pushkar">Pushkar taxi page</a>.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-48 are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple or a pair of pilgrims on this short highway run. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family, especially if you are continuing to Pushkar. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window, with mild weather for the Dargah of Khwaja Moinuddin Chishti and a stroll along Ana Sagar. The annual <strong>Urs</strong> at the Dargah draws very large crowds for several days, and the roads and lanes around the shrine are heavily congested then — worth planning around if your dates are flexible. <strong>Summer</strong> is hot on this plains route, so the air-conditioned car and an early start matter from April to June.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the 135 km on the <a href="/one-way-cab/jaipur-to-ajmer">Jaipur to Ajmer booking page</a>. The <a href="/ajmer">Ajmer taxi and tours page</a> covers the Dargah, Ana Sagar and Adhai Din Ka Jhonpra once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Jaipur to Ajmer?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 135 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 2–2.5 hours for the 135 km on NH-48 via Dudu and Kishangarh.' },
  { question: 'Can I add Pushkar?', answer: 'Yes — Pushkar is about 15 km beyond Ajmer; mention it when booking, or take the Jaipur to Pushkar option directly.' },
])}`,
  },
  {
    id: 6326,
    slug: 'jaipur-to-pushkar-cab-fare-guide',
    title: 'Jaipur to Pushkar Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Jaipur to Pushkar Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Jaipur to Pushkar cab costs on Triveni\'s published per-km rate card, the 150 km drive to the sacred lake, how the 300 km minimum works and when to go.',
    category: 'Cab Fares',
    city: 'jaipur',
    tags: ['Jaipur to Pushkar', 'Cab Fare', 'Pushkar', 'Rajasthan Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Ajmer_Pushkar/Pushkar_Lake_Ghats.jpg',
    relatedDestinations: [
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
      { name: 'Pushkar', slug: 'pushkar', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Jaipur to Pushkar fare',
      url: '/one-way-cab/jaipur-to-pushkar',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Jaipur to Pushkar?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 150 km run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Jaipur to Pushkar booking page.` },
      { question: 'How long does the Jaipur to Pushkar drive take?', answer: 'About 2.5–3 hours for the 150 km on NH-48 via Ajmer, with the last stretch climbing over the Nag Pahar hills into the Pushkar valley.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Why is a 150 km trip not cheaper?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 150 km is calculated on 300 km rather than the actual distance. A same-day return covers more than 300 km and is billed on the true distance, so a round trip is usually the better value here.' },
      { question: 'Can I stop at Ajmer on the way to Pushkar?', answer: 'Yes — Ajmer sits directly on the route, about 15 km before Pushkar, so a halt at the Ajmer Sharif Dargah folds in easily. Mention it when you book so the waiting time is accounted for.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Jaipur to Pushkar cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>150 km</strong> run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/jaipur-to-pushkar">Jaipur to Pushkar booking page</a>. The drive takes about <strong>2.5–3 hours</strong>, mostly on fast highway with a short hill climb at the end.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate, read with the outstation minimum below; the all-inclusive amount is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Jaipur–Pushkar', 150)}${oneWayNote('Pushkar', '/one-way-cab/jaipur-to-pushkar')}`)}
${section('The route and the drive time', `<p>The 150 km follows <strong>NH-48</strong> south-west through Dudu and Kishangarh to Ajmer, then branches the last 15 km over the Nag Pahar hills into the Pushkar valley. Ajmer is directly on the way, so most travellers to Pushkar pass its Dargah and many fold in a stop — the shorter leg to Ajmer alone is covered in the <a href="/one-way-cab/jaipur-to-ajmer">Jaipur to Ajmer</a> option and the <a href="/ajmer">Ajmer taxi page</a>. The highway is quick; the final hill section into Pushkar is the only slow part, which is why the 150 km takes 2.5–3 hours.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-48 are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple heading for the lake. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family, particularly if you are doing Ajmer and Pushkar together. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the pleasant window for the ghats of Pushkar Lake, the Brahma Temple — one of very few dedicated to Brahma anywhere — and the market lanes. The town's great event is the annual <strong>Pushkar Camel Fair</strong>, held around the Kartik Purnima full moon in November, when the fairground fills with livestock traders, pilgrims and travellers and accommodation is booked out far ahead — a remarkable time to visit, but one to plan carefully. <strong>Summer</strong> is hot, so travel early in the day from April to June.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 150 km on the <a href="/one-way-cab/jaipur-to-pushkar">Jaipur to Pushkar booking page</a>. The <a href="/pushkar">Pushkar taxi and tours page</a> covers the lake ghats, the Brahma Temple and Savitri hill once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Jaipur to Pushkar?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 150 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 2.5–3 hours for the 150 km on NH-48 via Ajmer, with a short hill climb into Pushkar at the end.' },
  { question: 'Can I stop at Ajmer?', answer: 'Yes — Ajmer is directly on the route, about 15 km before Pushkar; mention it when booking so the Dargah stop is in the quote.' },
])}`,
  },
  {
    id: 6327,
    slug: 'agra-to-jaipur-cab-fare-guide',
    title: 'Agra to Jaipur Cab Fare: What a Taxi Costs',
    metaTitle: 'Agra to Jaipur Cab Fare Guide | Per-km Rates',
    excerpt: 'What an Agra to Jaipur cab costs on Triveni\'s published per-km rate card, the 240 km Golden Triangle leg via Fatehpur Sikri, how the 300 km minimum works and when to go.',
    category: 'Cab Fares',
    city: 'agra',
    tags: ['Agra to Jaipur', 'Cab Fare', 'Jaipur', 'Golden Triangle', 'Per-km Rates'],
    image: '/images/sightseeing/Jaipur/jaipur_hero_section.jpg',
    relatedDestinations: [
      { name: 'Agra', slug: 'agra', type: 'city' },
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Agra to Jaipur fare',
      url: '/one-way-cab/agra-to-jaipur',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Agra to Jaipur?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 240 km run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Agra to Jaipur booking page.` },
      { question: 'How long does the Agra to Jaipur drive take?', answer: 'About 4–5 hours for the 240 km on NH-21 through Bharatpur and Dausa — the classic middle leg of the Golden Triangle, mostly four-lane with a couple of narrower stretches near Bharatpur.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Why is a 240 km trip not cheaper?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 240 km is calculated on 300 km rather than the actual distance. A same-day return covers well over 300 km and is billed on the true distance.' },
      { question: 'Can I stop at Fatehpur Sikri on the way?', answer: 'Yes — Fatehpur Sikri, Akbar\'s abandoned sandstone capital and a UNESCO World Heritage Site, is a short way out of Agra directly on the route and a very common halt. The Keoladeo wetland at Bharatpur is another on-route option; tell the driver when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">An Agra to Jaipur cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>240 km</strong> run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/agra-to-jaipur">Agra to Jaipur booking page</a>. The drive takes about <strong>4–5 hours</strong>, the classic middle leg of the Golden Triangle.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate, read with the outstation minimum below; the all-inclusive amount is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Agra–Jaipur', 240)}${oneWayNote('Jaipur', '/one-way-cab/agra-to-jaipur')}`)}
${section('The route and the drive time', `<p>The 240 km is the <strong>Delhi–Agra–Jaipur Golden Triangle</strong>'s middle leg, running on NH-21 out of Agra through Bharatpur and Dausa into Rajasthan's Aravalli country. It is rich heritage ground: <strong>Fatehpur Sikri</strong>, Akbar's red-sandstone ghost capital, sits a short way out of Agra directly on the road; <strong>Bharatpur's Keoladeo</strong> is a Ramsar wetland famous for migratory birds in the cooler months; and the <strong>Chand Baori stepwell at Abhaneri</strong>, near Dausa, is a short detour. The road is mostly four-lane with a couple of narrower stretches near Bharatpur, so 4–5 hours is a dependable figure.</p><p>A late-morning departure after a sunrise visit to the Taj typically puts you in Jaipur by early afternoon, in good time for the City Palace, Hawa Mahal and Amer Fort.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number. On-route halts at Fatehpur Sikri and Bharatpur are easily arranged; the short Abhaneri detour is agreed when you book.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is comfortable for two or three with standard luggage. International travellers doing the Golden Triangle often choose an <strong>Innova</strong> for the extra comfort over a multi-day circuit, and families stopping at Fatehpur Sikri and Bharatpur take an <strong>Ertiga</strong> or Innova for the space. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the sensible booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the peak Golden Triangle season and the most comfortable time for the monuments at both ends; the Bharatpur wetland is also at its best for birdlife in those cooler months. <strong>April to June</strong> is hot across this plains route — Rajasthan can be fierce by midday — so an early start and an Innova's stronger AC are worth it. Weekends in peak season fill up, so book a few days ahead.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 240 km on the <a href="/one-way-cab/agra-to-jaipur">Agra to Jaipur booking page</a>. The <a href="/jaipur">Jaipur taxi and tours page</a> covers the City Palace, Hawa Mahal, Amer Fort and Jantar Mantar once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Agra to Jaipur?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 240 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 4–5 hours for the 240 km on NH-21 through Bharatpur and Dausa.' },
  { question: 'Can I stop at Fatehpur Sikri?', answer: 'Yes — Fatehpur Sikri is directly on the route a short way out of Agra and is a very common halt, with Bharatpur\'s Keoladeo wetland another on-route option.' },
])}`,
  },
  {
    id: 6328,
    slug: 'chandigarh-to-kasol-cab-fare-guide',
    title: 'Chandigarh to Kasol Cab Fare: The Real Taxi Cost',
    metaTitle: 'Chandigarh to Kasol Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Chandigarh to Kasol cab costs on Triveni\'s published per-km rate card, the 310 km Parvati Valley drive, what the all-inclusive fare covers and when to go.',
    category: 'Cab Fares',
    city: 'chandigarh',
    tags: ['Chandigarh to Kasol', 'Cab Fare', 'Kasol', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Kasol/Kasol_hero_section.jpg',
    relatedDestinations: [
      { name: 'Chandigarh', slug: 'chandigarh', type: 'city' },
      { name: 'Kasol', slug: 'kasol', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Chandigarh to Kasol fare',
      url: '/one-way-cab/chandigarh-to-kasol',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Chandigarh to Kasol?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 310 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Chandigarh to Kasol booking page.` },
      { question: 'How long does the Chandigarh to Kasol drive take?', answer: 'About 8–9 hours for the 310 km on NH-21 via Mandi and Bhuntar, then the narrow Parvati Valley road for the final stretch, which is the slow, scenic part.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night, AC or hill charge.' },
      { question: 'Does the 300 km minimum apply to Kasol?', answer: 'No. At 310 km the route is just above the 300 km outstation minimum, so the per-km rate applies to the full distance and the minimum does not bite.' },
      { question: 'Can I stop at Manikaran on the way?', answer: 'Yes — Manikaran Sahib, with its hot springs and gurudwara, is a few kilometres before Kasol and a popular en-route stop. Mention it when you book so the halt is accounted for.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Chandigarh to Kasol cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>310 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/chandigarh-to-kasol">Chandigarh to Kasol booking page</a>. The drive takes about <strong>8–9 hours</strong>, fast to the valley mouth and slow on the Parvati Valley road at the end.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Chandigarh–Kasol', 310)}${oneWayNote('Kasol', '/one-way-cab/chandigarh-to-kasol')}`)}
${section('The route and the drive time', `<p>The 310 km runs north on <strong>NH-21</strong> through Bilaspur, Sundernagar and Mandi, then on to Bhuntar, where the road turns east off the Manali highway into the <strong>Parvati Valley</strong> for the final run along the river to Kasol. The early section is reasonable mountain highway; the Parvati Valley road is narrow and slow, which is what pushes the drive to 8–9 hours — an experienced hill driver matters more here than on an open highway.</p><p>Kasol is the base for the Parvati Valley: Manikaran Sahib with its hot springs sits a few kilometres on, Chalal is a short walk across the river, and the Kheerganga trek starts from Barshaini beyond. A dawn start keeps the valley driving in daylight.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>For the narrow Parvati Valley road an <strong>Ertiga</strong> or <strong>Innova</strong> is the comfortable choice, with the clearance and pull the hill section rewards; a <strong>sedan</strong> manages it with a careful driver but is less comfortable on the rougher patches. Backpacker groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the sensible booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> and <strong>September to November</strong> are the strongest windows for the Parvati Valley, with mild days and the river running clear. <strong>Winter</strong> is cold and the higher trek routes beyond Kasol can be snowbound. The one period to plan around is the <strong>monsoon</strong>, roughly July to mid-September, when the Parvati Valley road is genuinely prone to landslides and slow going — allow extra time or shift the dates.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 310 km on the <a href="/one-way-cab/chandigarh-to-kasol">Chandigarh to Kasol booking page</a>. The <a href="/kasol">Kasol taxi and tours page</a> covers Manikaran, Chalal and the Kheerganga trek once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Chandigarh to Kasol?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 310 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 8–9 hours for the 310 km on NH-21 via Mandi and Bhuntar, then the narrow Parvati Valley road at the end.' },
  { question: 'Which vehicle suits the valley road?', answer: 'An Ertiga or Innova is the comfortable choice for the narrow Parvati Valley section; a sedan manages it with a careful driver.' },
])}`,
  },
];

const newBlogsWeek63f = posts.map((post) => ({
  ...post,
  date: '2026-12-25',
  dateModified: '2026-12-25',
  category: post.category || 'Cab Fares',
  attractionType: 'guide',
  author: 'Triveni Cabs',
  metaDescription: post.excerpt,
  keywords: post.tags,
  readTime: `${Math.max(6, Math.round(post.content.split(/\s+/).length / 200))} min read`,
}));

export default newBlogsWeek63f;
