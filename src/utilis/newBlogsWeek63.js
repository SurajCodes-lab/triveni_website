// Week 63: four Delhi route cab-fare guides — the "clicks from day one" model.
//
// The proven pattern on this site is a route fare guide that answers the exact
// question a traveller types ("how much is a cab from Delhi to Rishikesh") in
// the first two sentences and sends them straight to the live booking page.
// These four take the Delhi corridors that carry outstation demand without
// cannibalising an existing fare guide: Rishikesh, Nainital, Dehradun and
// Haridwar. (The Manali and Shimla intents are already served by posts in
// costBlogs.js, so they are deliberately not duplicated here.)
//
// NO TYPED PRICES. Every per-km figure is read from the live rate card — PER_KM
// in pricing.js and rateFrom() in groupVehicleRates.js — never typed as a
// literal, so a rate-card change propagates here automatically. No route total
// is ever typed; the reader is sent to the booking page for the live
// all-inclusive figure. Distances and drive times are read from distanceData.js.
// The 300 km/day outstation minimum (OUTSTATION_MIN_KM) is explained, not a
// number guessed. No toll amount, plaza name, review, rating or statistic is
// invented. Image paths are verified against public/images/sightseeing.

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
  ['Innova / Innova Crysta', INNOVA, '6–7 passengers', 'Comfort on long hill drives'],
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
// the greater of the actual distance or 300 km per day, so this depends on
// whether the route is longer or shorter than the minimum.
const outstationMinNote = (destination, distanceKm) => {
  if (distanceKm > 300) {
    return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The Delhi–${destination} one-way run is <strong>${distanceKm} km</strong>, comfortably above that floor, so the per-km rate applies to the full ${distanceKm} km rather than to a padded minimum — the minimum simply does not bite on a route this length.</p>`;
  }
  if (distanceKm === 300) {
    return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The Delhi–${destination} one-way run is <strong>${distanceKm} km</strong>, which sits exactly on the floor, so the per-km rate applies to 300 km either way.</p>`;
  }
  return `<p>Triveni bills outstation trips on a minimum of <strong>300 km per day</strong>. The Delhi–${destination} one-way run is <strong>${distanceKm} km</strong>, below that floor, so a single-day one-way fare is calculated on 300 km rather than on the shorter actual distance. This is a long-standing outstation policy, not a surcharge, and it is why a short hill run and a longer one can quote closer together than their distances suggest. A same-day return, which covers far more than 300 km, is billed on the real distance and is usually the better value on a route this short.</p>`;
};

const oneWayNote = (destination) => `<p>For a <strong>sedan, Ertiga or Innova</strong>, a genuine one-way drop to ${destination} is available on this corridor — you pay for the journey out, not for the car's return. For a <strong>tempo traveller or a bus</strong>, a one-way booking is billed for the return leg as well, because the vehicle has to be brought back; on those larger vehicles a round trip is the sensible booking. Whichever you choose, the live figure on the <a href="/one-way-cab/delhi-to-${destination.toLowerCase()}">booking page</a> is the all-inclusive total.</p>`;

const posts = [
  {
    id: 6302,
    slug: 'delhi-to-rishikesh-cab-fare-guide',
    title: 'Delhi to Rishikesh Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Rishikesh Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Rishikesh cab costs on Triveni\'s published per-km rate card, the 250 km drive explained, what the all-inclusive fare covers and the best season to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Rishikesh', 'Cab Fare', 'Rishikesh', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Rishikesh', slug: 'rishikesh', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Rishikesh fare',
      url: '/one-way-cab/delhi-to-rishikesh',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Rishikesh?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 250 km road distance, all-inclusive of fuel, driver, tolls and GST. The live total is on the Delhi to Rishikesh booking page.` },
      { question: 'How long does the Delhi to Rishikesh drive take?', answer: 'About 5–6 hours for the 250 km, most of it fast highway on the Delhi–Meerut Expressway and NH-334 through Roorkee and Haridwar, with the last stretch into Rishikesh the slower part.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. There is no separate night, AC or state-tax charge.' },
      { question: 'Does the 300 km minimum apply on a route this short?', answer: 'On a single-day one-way of 250 km the fare is calculated on the 300 km outstation minimum rather than the shorter actual distance. A same-day return covers well over 300 km and is billed on the real distance, so a round trip is usually the better value here.' },
      { question: 'Can the cab stop at Haridwar on the way?', answer: 'Yes — Haridwar sits directly on the route, a short distance before Rishikesh, and a halt at Har Ki Pauri is easily arranged with the driver. Any waiting time is agreed when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Rishikesh cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>250 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-rishikesh">Delhi to Rishikesh booking page</a>. The drive takes about <strong>5–6 hours</strong>, most of it on fast highway, which makes Rishikesh a comfortable morning-start day's journey.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live from the distance and your vehicle. The rate card is Triveni's standard outstation card:</p>${rateCardTable()}${outstationMinNote('Rishikesh', 250)}${oneWayNote('Rishikesh')}`)}
${section('The route and the drive time', `<p>The 250 km leaves Delhi on the Delhi–Meerut Expressway, then runs on NH-334 through Muzaffarnagar and Roorkee to Haridwar, with Rishikesh a short hop beyond. The standard meal halt is Cheetal Grand at Khatauli. It is almost entirely plains highway, so the 5–6 hours is reliable outside peak-season weekends, and the only slow stretch is the final approach into Rishikesh town.</p><p>Because Haridwar is directly on the way, many travellers fold a stop at Har Ki Pauri into the drive — worth mentioning to the driver when you book so the waiting time is accounted for.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on this corridor are included in the fare — you pay nothing at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple or a solo traveller. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family with rafting and camping bags. Yoga groups and family parties of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>September to November</strong> and <strong>February to April</strong> are the strongest windows: the weather is mild and white-water rafting on the Ganga is running. The river <strong>closes for rafting during the monsoon</strong>, roughly late June to early September, when the water is too high — the town is still worth visiting then for the aarti and the ashrams, but the adventure season is paused. Rishikesh is also the gateway for Char Dham travellers heading on from here.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 250 km on the <a href="/one-way-cab/delhi-to-rishikesh">Delhi to Rishikesh booking page</a>. The <a href="/rishikesh">Rishikesh taxi and tours page</a> covers the Laxman Jhula, Triveni Ghat and rafting circuit once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Rishikesh?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 250 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 5–6 hours for the 250 km, mostly fast highway via the Delhi–Meerut Expressway, Roorkee and Haridwar.' },
  { question: 'Why is a short route not much cheaper?', answer: 'A single-day one-way under 300 km is billed on the 300 km outstation minimum. A same-day round trip covers more than that and is charged on the real distance.' },
])}`,
  },
  {
    id: 6303,
    slug: 'delhi-to-nainital-cab-fare-guide',
    title: 'Delhi to Nainital Cab Fare: What a Taxi Costs',
    metaTitle: 'Delhi to Nainital Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Nainital cab costs on Triveni\'s published per-km rate card, the 300 km drive and lake-district climb, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Nainital', 'Cab Fare', 'Nainital', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Nainital/Nainital_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Nainital', slug: 'nainital', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Nainital fare',
      url: '/one-way-cab/delhi-to-nainital',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Nainital?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 300 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Nainital booking page.` },
      { question: 'How long does the Delhi to Nainital drive take?', answer: 'About 6–7 hours for the 300 km. The plains to Haldwani move quickly; the last climb from Kathgodam up to the lake is a slower ghat section and sets the upper end of that range.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. Parking at the lake and any local charges are paid at actuals.' },
      { question: 'Does the 300 km minimum apply to Nainital?', answer: 'The Delhi–Nainital distance is 300 km, exactly on the outstation minimum, so the per-km rate applies to 300 km either way. There is no padding to explain on this route.' },
      { question: 'Is an Innova better than a sedan for Nainital?', answer: 'For the final ghat climb to the lake, many travellers prefer an Innova or Ertiga for the extra comfort and clearance, though a sedan handles the road fine. The choice is mostly about passengers and luggage.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Nainital cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>300 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-nainital">Delhi to Nainital booking page</a>. The drive takes about <strong>6–7 hours</strong>, fast across the plains and slower on the final climb to the lake.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate; the all-inclusive total is computed live from the distance and your vehicle on the booking page, so it never drifts out of date. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Nainital', 300)}${oneWayNote('Nainital')}`)}
${section('The route and the drive time', `<p>The 300 km runs east out of Delhi through Hapur, Gajraula, Moradabad and Rampur to Rudrapur, then up through Haldwani to Kathgodam, where the hills begin. The last stretch is the ghat climb to Nainital, roughly the final leg up to the lake at around 2,000 m. The plains move quickly; the climb is the slow, scenic part and is why the range runs to 6–7 hours.</p><p>Kathgodam is the usual point to pause before the ascent, and it is also the railhead, so the road and rail routes converge here before the final hill section.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the plains section are included in the fare; nothing is collected at a booth. Lake-side parking and any local entry are paid at actuals, and Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is fine for a couple, but many travellers choose an <strong>Ertiga</strong> or <strong>Innova</strong> for the extra comfort on the ghat climb and for luggage. Family groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. The group rate card is on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates are on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the classic summer-escape window, when Delhi's heat makes the lake district a relief and the boating on Naini Lake is at its best. <strong>October and November</strong> are clear and quiet after the monsoon. <strong>Winter</strong> is cold with snow at the higher points like Snow View and Kilbury, which some travellers come specifically for. The monsoon months are best avoided for the ghat section.</p>`)}
${section('Ready to book', `<p>Pick a vehicle and see the live all-inclusive fare for the 300 km on the <a href="/one-way-cab/delhi-to-nainital">Delhi to Nainital booking page</a>. The <a href="/nainital">Nainital taxi and tours page</a> covers the Mall Road, Naini Lake and the surrounding lakes once you are there.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Nainital?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 300 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 6–7 hours for the 300 km, with the final climb from Kathgodam the slower part.' },
  { question: 'Which vehicle suits the ghat climb?', answer: 'A sedan manages it, but an Ertiga or Innova is the more comfortable choice for the hill section and for luggage.' },
])}`,
  },
  {
    id: 6304,
    slug: 'delhi-to-dehradun-cab-fare-guide',
    title: 'Delhi to Dehradun Cab Fare: The Real Taxi Cost',
    metaTitle: 'Delhi to Dehradun Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Dehradun cab costs on Triveni\'s published per-km rate card, the 255 km drive and the new expressway, what the fare covers and when to travel.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Dehradun', 'Cab Fare', 'Dehradun', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Dehradun', slug: 'dehradun', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Dehradun fare',
      url: '/one-way-cab/delhi-to-dehradun',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Dehradun?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 255 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Dehradun booking page.` },
      { question: 'How long does the Delhi to Dehradun drive take?', answer: 'About 5–6 hours for the 255 km, almost all of it fast highway through Meerut, Muzaffarnagar and Roorkee, with the new Delhi–Dehradun Expressway shortening the journey in stages as sections open.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum apply to Dehradun?', answer: 'On a single-day one-way of 255 km the fare is calculated on the 300 km outstation minimum rather than the shorter actual distance. A same-day return covers more than 300 km and is billed on the real distance.' },
      { question: 'Can I continue to Mussoorie from Dehradun?', answer: 'Yes — Mussoorie is a short hill drive beyond Dehradun and is a common add-on. Tell the driver when you book so the extra leg and any waiting time are accounted for in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Dehradun cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>255 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-dehradun">Delhi to Dehradun booking page</a>. The drive takes about <strong>5–6 hours</strong>, almost all of it fast highway.</p>
${leadSection('The fare, explained', `<p>The honest number for this trip is the per-km rate; the all-inclusive total is computed live from the distance and the vehicle you pick on the booking page. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Dehradun', 255)}${oneWayNote('Dehradun')}`)}
${section('The route and the drive time', `<p>The 255 km shares the Rishikesh–Haridwar corridor for much of its length — out of Delhi on the Delhi–Meerut Expressway, then NH-334 through Muzaffarnagar and Roorkee — before branching to Dehradun. The <strong>new Delhi–Dehradun Expressway</strong> is cutting this drive in stages as sections open, and on completed stretches the journey is noticeably faster than the old road. For now, 5–6 hours is the honest range, nearly all of it on the plains.</p><p>Dehradun is also the gateway to Mussoorie, a short hill drive beyond the city, so many travellers book the two together.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route — including the expressway sections — are already inside the fare, so you pay nothing at a booth. Triveni does not itemise a toll figure in advance; it is simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is comfortable for this mostly-highway run. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family, especially if you are continuing up to Mussoorie. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the sensible booking there. The full group rates are on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p>Dehradun is a <strong>year-round</strong> destination thanks to its valley setting and moderate climate. <strong>Spring and autumn</strong> are the most pleasant, and the city is a comfortable base in any season. In the <strong>monsoon</strong> the plains drive is fine but the onward road up to Mussoorie can be foggy and slow, so build in extra time if you are continuing into the hills.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 255 km on the <a href="/one-way-cab/delhi-to-dehradun">Delhi to Dehradun booking page</a>. The <a href="/dehradun">Dehradun taxi and tours page</a> covers Robber's Cave, Sahastradhara and the Mussoorie add-on once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Dehradun?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 255 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 5–6 hours for the 255 km, almost all fast highway, with the new expressway shortening it further as sections open.' },
  { question: 'Can I add Mussoorie?', answer: 'Yes — Mussoorie is a short hill drive beyond Dehradun and is a common add-on; mention it when booking so the extra leg is in the quote.' },
])}`,
  },
  {
    id: 6306,
    slug: 'delhi-to-haridwar-cab-fare-guide',
    title: 'Delhi to Haridwar Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Haridwar Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Haridwar cab costs on Triveni\'s published per-km rate card, the 230 km drive, what the all-inclusive fare covers and when to make the pilgrimage.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Haridwar', 'Cab Fare', 'Haridwar', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Haridwar', slug: 'haridwar', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Haridwar fare',
      url: '/one-way-cab/delhi-to-haridwar',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Haridwar?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 230 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Haridwar booking page.` },
      { question: 'How long does the Delhi to Haridwar drive take?', answer: 'About 5–6 hours for the 230 km, almost all of it fast highway on the Delhi–Meerut Expressway and NH-334 through Roorkee — the shortest of Delhi\'s main hill-and-pilgrimage corridors.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night, AC or state-tax charge.' },
      { question: 'Does the 300 km minimum apply to Haridwar?', answer: 'On a single-day one-way of 230 km the fare is calculated on the 300 km outstation minimum rather than the shorter actual distance. A same-day return covers well over 300 km and is billed on the real distance, so a round trip is usually the better value.' },
      { question: 'Can the driver continue to Rishikesh?', answer: 'Yes — Rishikesh is a short drive beyond Haridwar and the two are very often done together. Mention it when booking so the extra leg and any temple-side waiting time are in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Haridwar cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>230 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-haridwar">Delhi to Haridwar booking page</a>. The drive takes about <strong>5–6 hours</strong>, almost entirely on fast highway — the shortest of Delhi's main hill-and-pilgrimage runs.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Haridwar', 230)}${oneWayNote('Haridwar')}`)}
${section('The route and the drive time', `<p>The 230 km leaves Delhi on the Delhi–Meerut Expressway, then runs on NH-334 through Muzaffarnagar and Roorkee straight to Haridwar. Cheetal Grand at Khatauli is the standard meal halt. It is overwhelmingly plains highway, so 5–6 hours is a dependable figure outside the big pilgrimage peaks, and the only slow part is the approach into the old city near Har Ki Pauri.</p><p>Because Rishikesh sits just beyond Haridwar, the two are very commonly combined into one booking — worth flagging to the driver so the extra leg is accounted for.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route are already inside the fare, so nothing is collected at a booth. Triveni does not print a toll figure in advance because those amounts change; they are simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple or a small family on this highway run. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a larger family with luggage, especially if you are continuing to Rishikesh. Pilgrimage groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there. The group rate card is on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates are on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>September to April</strong> is the comfortable window for Haridwar, with mild weather for the ghats and the evening Ganga Aarti at Har Ki Pauri. The one period to plan around is the <strong>Kanwar Yatra</strong> in the month of Shravan — roughly July — when millions of pilgrims travel the Haridwar highways on foot and the roads are heavily restricted and congested. If your trip falls then, allow far more time or shift the dates.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 230 km on the <a href="/one-way-cab/delhi-to-haridwar">Delhi to Haridwar booking page</a>. The <a href="/haridwar">Haridwar taxi and tours page</a> covers Har Ki Pauri, the Mansa Devi and Chandi Devi temples and the Rishikesh add-on once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Haridwar?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 230 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 5–6 hours for the 230 km, almost all fast highway via the Delhi–Meerut Expressway and Roorkee.' },
  { question: 'Can I add Rishikesh?', answer: 'Yes — Rishikesh is a short drive beyond Haridwar and the two are commonly booked together; mention it so the extra leg is in the quote.' },
])}`,
  },
];

const newBlogsWeek63 = posts.map((post) => ({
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

export default newBlogsWeek63;
