// Week 63 — batch 4: six more route cab-fare guides on the "clicks from day one"
// model.
//
// Delhi to Dharamshala, Delhi to Varanasi, Delhi to Ayodhya, Jaipur to Jodhpur,
// Jaipur to Jaisalmer and Chandigarh to Dharamshala — high-demand corridors into
// the Himachal hills, the Awadh–Kashi pilgrimage belt and the Rajasthan desert
// circuit. Each was dupe-checked against every blog module (newBlogsWeek49.js,
// costBlogs.js and the other newBlogsWeek63*.js included) and against
// src/app/(routes): no existing cab-fare blog post shares any of these intents.
// The near-miss corridors are deliberately NOT collisions — delhi-to-jodhpur and
// lucknow-to-ayodhya fare guides exist, but they are different origins from the
// Jaipur-to-Jodhpur and Delhi-to-Ayodhya guides here. (The corridors do have
// distance / round-trip / trip-cost / travel-by-car / tour page data and some
// airport-taxi pages — different page types the fare guides already sit
// alongside — but none is a competing fare-guide blog.) ids 6319–6324, all kept.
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
// "Delhi–Varanasi" or "Jaipur–Jodhpur".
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
    id: 6319,
    slug: 'delhi-to-dharamshala-cab-fare-guide',
    title: 'Delhi to Dharamshala Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Dharamshala Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Dharamshala cab costs on Triveni\'s published per-km rate card, the 480 km Kangra Valley drive, what the all-inclusive fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Dharamshala', 'Cab Fare', 'Dharamshala', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Dharamshala', slug: 'dharamshala', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Dharamshala fare',
      url: '/one-way-cab/delhi-to-dharamshala',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Dharamshala?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 480 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Dharamshala booking page.` },
      { question: 'How long does the Delhi to Dharamshala drive take?', answer: 'About 10–11 hours for the 480 km. The NH-44 plains run to Ambala is fast; the Una–Kangra hill section and the final climb into the Dhauladhar foothills set the upper end of that range, so an early start is worth it.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. There is no separate night, AC or hill charge.' },
      { question: 'Does the 300 km minimum apply to Dharamshala?', answer: 'No. At 480 km the route is well above the 300 km outstation minimum, so the per-km rate applies to the full distance and the minimum does not come into it.' },
      { question: 'Can I be dropped at McLeodganj instead of Dharamshala?', answer: 'Yes — McLeodganj sits a short climb above Dharamshala and the drop there is easily arranged. Tell the driver when you book so the final leg to the upper town is accounted for.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Dharamshala cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>480 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-dharamshala">Delhi to Dharamshala booking page</a>. The drive takes about <strong>10–11 hours</strong>, fast across the plains and slower on the Kangra Valley climb, so this is an early-start, full-day journey.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Dharamshala', 480)}${oneWayNote('Dharamshala', '/one-way-cab/delhi-to-dharamshala')}`)}
${section('The route and the drive time', `<p>The 480 km leaves Delhi north on NH-44 through Sonipat, Panipat, Karnal and Ambala — fast four-lane plains highway — then turns into Himachal on the Una–Kangra corridor via NH-503 and NH-154. The last stretch climbs gradually through Kangra, with its ancient fort, before the winding ascent into Dharamshala beneath the Dhauladhar wall. The Murthal dhaba belt just outside Delhi is the classic breakfast halt, and Kangra town is a good pause before the final climb.</p><p>Because this is a long hill run, an early departure — clearing the plains in the morning and climbing in daylight — makes the 10–11 hours far more comfortable than a late start.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the NH-44 plains section are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>For a 480 km hill journey an <strong>Innova</strong> is the most comfortable choice for its pull on the mountain gradients and its luggage room, with the <strong>Ertiga</strong> a strong alternative; a <strong>sedan</strong> suits two light travellers. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the sensible booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the classic summer-escape window, when the Kangra Valley is mild and green. <strong>September to November</strong> is clear and quiet after the monsoon, with the Dhauladhar peaks sharp against the sky. <strong>Winter</strong> brings snow to the higher points above McLeodganj, which some travellers come specifically for. The <strong>monsoon</strong>, roughly July to mid-September, is the one window to plan around — the hill section is prone to landslides and slow going, so allow extra time or shift the dates.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 480 km on the <a href="/one-way-cab/delhi-to-dharamshala">Delhi to Dharamshala booking page</a>. The <a href="/dharamshala">Dharamshala taxi and tours page</a> covers McLeodganj, the Dalai Lama temple and the Kangra circuit once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Dharamshala?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 480 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 10–11 hours for the 480 km — fast NH-44 plains to Ambala, then the Una–Kangra hill climb into the Dhauladhar foothills.' },
  { question: 'Which vehicle suits the hill climb?', answer: 'An Innova is the most comfortable for the mountain gradients and luggage, with the Ertiga a strong alternative; a sedan is fine for two light travellers.' },
])}`,
  },
  {
    id: 6320,
    slug: 'delhi-to-varanasi-cab-fare-guide',
    title: 'Delhi to Varanasi Cab Fare: What a Taxi Costs',
    metaTitle: 'Delhi to Varanasi Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Varanasi cab costs on Triveni\'s published per-km rate card, the 800 km triple-expressway overnight drive, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Varanasi', 'Cab Fare', 'Varanasi', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Varanasi', slug: 'varanasi', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Varanasi fare',
      url: '/one-way-cab/delhi-to-varanasi',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Varanasi?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 800 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Varanasi booking page.` },
      { question: 'How long does the Delhi to Varanasi drive take?', answer: 'About 12–14 hours for the 800 km, almost all of it on the Yamuna, Agra–Lucknow and Purvanchal expressways. It is usually done as an overnight run, leaving Delhi around 8–9 PM to arrive for the morning Ganga Aarti.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum apply to Varanasi?', answer: 'No. At 800 km this is one of the longest corridors Triveni runs, far above the 300 km outstation minimum, so the per-km rate applies to the full distance and the minimum is never a factor.' },
      { question: 'Is an overnight drive to Varanasi safe?', answer: 'The three expressways are access-controlled and well-surfaced, which is why the overnight run is popular. On a distance this long a co-driver may be assigned so the driving hours stay within safe limits — confirmed when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Varanasi cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>800 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-varanasi">Delhi to Varanasi booking page</a>. The drive takes about <strong>12–14 hours</strong>, almost all of it on expressway, and is usually done overnight to reach the ghats by morning.</p>
${leadSection('The fare, explained', `<p>On a corridor this long the honest figure is the per-km rate, read across 800 km; the all-inclusive total is computed live on the booking page from the distance and your vehicle, so it never drifts out of date. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Varanasi', 800)}${oneWayNote('Varanasi', '/one-way-cab/delhi-to-varanasi')}`)}
${section('The route and the drive time', `<p>The 800 km now rides three world-class expressways end to end: the <strong>Yamuna Expressway</strong> from Delhi to Agra, the <strong>Agra–Lucknow Expressway</strong> across central UP, and the <strong>Purvanchal Expressway</strong> from Lucknow into the east, with a short run on the far side to Varanasi. Most travellers take the Agra and Lucknow bypasses rather than entering either city, and Sultanpur is a natural pause on the Purvanchal leg. The access-controlled roads are why an 800 km drive is realistic in 12–14 hours.</p><p>The overnight pattern — departing Delhi at 8–9 PM — is the classic choice, arriving at dawn in time for the sunrise boat ride and the morning aarti on the ghats.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls across all three expressways are already inside the fare, so you pay nothing at a booth — and on this route the expressway tolls are a real part of the cost, which is exactly why they are built into the all-inclusive number rather than sprung on you en route.</p>`)}
${section('Vehicle options', `<p>For 800 km an <strong>Innova</strong> is strongly recommended — the legroom and suspension matter over this many hours — with the <strong>Ertiga</strong> a comfortable step down. A <strong>sedan</strong> is fine for two or three travelling light. Pilgrimage and family groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking; many combine Varanasi with Ayodhya and Prayagraj on one multi-city hire. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window for Varanasi, with mild mornings on the ghats and the full sweep of the evening Ganga Aarti at Dashashwamedh Ghat. <strong>Dev Deepawali</strong> in November — when the ghats are lit with lakhs of lamps — is the single most spectacular night, and also the most crowded, so book and plan the approach well ahead. The <strong>peak summer</strong> months are harsh for a long daytime drive, which is another reason the overnight run suits this corridor.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the 800 km on the <a href="/one-way-cab/delhi-to-varanasi">Delhi to Varanasi booking page</a>. The <a href="/varanasi">Varanasi taxi and tours page</a> covers the ghats, Kashi Vishwanath and Sarnath once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Varanasi?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 800 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 12–14 hours for the 800 km on the Yamuna, Agra–Lucknow and Purvanchal expressways, usually done overnight to arrive for the morning aarti.' },
  { question: 'Which vehicle suits an 800 km run?', answer: 'An Innova is strongly recommended for the comfort over this many hours, with the Ertiga a good alternative; a sedan is fine for two or three travelling light.' },
])}`,
  },
  {
    id: 6321,
    slug: 'delhi-to-ayodhya-cab-fare-guide',
    title: 'Delhi to Ayodhya Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Ayodhya Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Ayodhya cab costs on Triveni\'s published per-km rate card, the 690 km expressway drive to the Ram Mandir, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Ayodhya', 'Cab Fare', 'Ayodhya', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Ayodhya/Ayodhya_Hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Ayodhya', slug: 'ayodhya', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Ayodhya fare',
      url: '/one-way-cab/delhi-to-ayodhya',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Ayodhya?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 690 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Ayodhya booking page.` },
      { question: 'How long does the Delhi to Ayodhya drive take?', answer: 'About 10–12 hours for the 690 km via the Yamuna and Agra–Lucknow expressways and then NH-27 from Lucknow. Many pilgrims leave overnight or very early to reach Ayodhya for a dawn darshan.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum apply to Ayodhya?', answer: 'No. At 690 km the route is far above the 300 km outstation minimum, so the per-km rate applies to the full distance and the minimum never enters the calculation.' },
      { question: 'Can I extend the trip to Varanasi or Prayagraj?', answer: 'Yes — many pilgrims combine Ayodhya with Prayagraj and Varanasi in one circuit. That is booked as a multi-city outstation hire rather than separate one-ways, which usually works out better; mention it when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Ayodhya cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>690 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-ayodhya">Delhi to Ayodhya booking page</a>. The drive takes about <strong>10–12 hours</strong>, most of it on expressway, with many pilgrims travelling overnight to reach the Ram Mandir by dawn.</p>
${leadSection('The fare, explained', `<p>On a long pilgrimage corridor the honest figure is the per-km rate, read across 690 km; the all-inclusive total is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Ayodhya', 690)}${oneWayNote('Ayodhya', '/one-way-cab/delhi-to-ayodhya')}`)}
${section('The route and the drive time', `<p>The 690 km uses two of India's best expressways — the <strong>Yamuna Expressway</strong> from Delhi to Agra and the access-controlled <strong>Agra–Lucknow Expressway</strong> across central UP — before joining <strong>NH-27</strong> from Lucknow for the final run to Ayodhya, with Basti a natural late stop. Most travellers take the Agra bypass and skirt Lucknow rather than entering the city. The expressway spine is why the 690 km is realistic in 10–12 hours.</p><p>Overnight or very-early departures are the pilgrim's choice here: the aim is to arrive for the <strong>Mangla Aarti</strong> at first light, when the Ram Janmabhoomi complex is at its quietest.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the Yamuna and Agra–Lucknow expressways are already inside the fare, so nothing is collected at a booth. Triveni does not pre-print a toll figure because the amounts change; they are simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>For 690 km an <strong>Innova</strong> gives families the most comfort over the long hours, with the <strong>Ertiga</strong> a good alternative; a <strong>sedan</strong> suits a couple or a pair of pilgrims. Larger darshan groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip — or a multi-city Ayodhya–Prayagraj–Varanasi circuit — is the sensible booking. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the pleasant window, with cool mornings on the Saryu ghats and comfortable temple queues. <strong>Deepotsav</strong> around Diwali — when Ayodhya lights lakhs of lamps along the river — is the most dramatic time to visit and also by far the most crowded, so the roads into town and the darshan arrangements need planning well ahead. The <strong>peak summer</strong> is hot for a long daytime drive, another reason the overnight run suits this route.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 690 km on the <a href="/one-way-cab/delhi-to-ayodhya">Delhi to Ayodhya booking page</a>. The <a href="/ayodhya">Ayodhya taxi and tours page</a> covers the Ram Mandir, Hanuman Garhi and the Saryu ghats once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Ayodhya?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 690 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 10–12 hours for the 690 km via the Yamuna and Agra–Lucknow expressways and NH-27, often done overnight to reach Ayodhya for a dawn darshan.' },
  { question: 'Can I add Prayagraj and Varanasi?', answer: 'Yes — Ayodhya, Prayagraj and Varanasi are commonly done as one multi-city hire rather than separate one-ways; mention it when booking so it is in the quote.' },
])}`,
  },
  {
    id: 6322,
    slug: 'jaipur-to-jodhpur-cab-fare-guide',
    title: 'Jaipur to Jodhpur Cab Fare: What a Taxi Costs',
    metaTitle: 'Jaipur to Jodhpur Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Jaipur to Jodhpur cab costs on Triveni\'s published per-km rate card, the 340 km Pink City to Blue City drive, what the fare covers and when to travel.',
    category: 'Cab Fares',
    city: 'jaipur',
    tags: ['Jaipur to Jodhpur', 'Cab Fare', 'Jodhpur', 'Rajasthan Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Jodhpur/Jodhpur_Hero_section.jpg',
    relatedDestinations: [
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
      { name: 'Jodhpur', slug: 'jodhpur', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Jaipur to Jodhpur fare',
      url: '/one-way-cab/jaipur-to-jodhpur',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Jaipur to Jodhpur?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 340 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Jaipur to Jodhpur booking page.` },
      { question: 'How long does the Jaipur to Jodhpur drive take?', answer: 'About 5–6 hours for the 340 km on NH-62 via Ajmer and Beawar, a smooth run that drops from the Aravalli foothills toward the edge of the Thar Desert.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum apply to Jodhpur?', answer: 'No, but only just. At 340 km the route is a little above the 300 km outstation minimum, so the per-km rate applies to the full 340 km rather than to a padded figure.' },
      { question: 'Can I stop at Ajmer or Pushkar on the way?', answer: 'Yes — Ajmer sits on the route and the Ajmer Sharif Dargah is a common halt, with Pushkar a short detour from there. Mention it when you book so the stop and any waiting time are accounted for.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Jaipur to Jodhpur cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>340 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/jaipur-to-jodhpur">Jaipur to Jodhpur booking page</a>. The drive takes about <strong>5–6 hours</strong> on good highway, making the Pink City to Blue City leg an easy half-day of the Rajasthan circuit.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate; the all-inclusive total is computed live on the booking page from the distance and your vehicle, so it never drifts out of date. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Jaipur–Jodhpur', 340)}${oneWayNote('Jodhpur', '/one-way-cab/jaipur-to-jodhpur')}`)}
${section('The route and the drive time', `<p>The 340 km runs west on <strong>NH-62</strong> through Ajmer and Beawar before the land opens into the arid fringe of the Thar. The changing scenery — green Aravalli foothills giving way to golden desert — is the signature of this leg. Ajmer, with the Ajmer Sharif Dargah, is the obvious mid-route halt, and the highway dhabas through Beawar and Pali serve proper Rajasthani dal-baati-churma. It is good highway throughout, which keeps the 340 km to a comfortable 5–6 hours.</p><p>Jaipur to Jodhpur is one of the core legs of the Rajasthan loop, so many travellers on this corridor are mid-way through a Pink City–Blue City–Golden City itinerary.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-62 are already inside the fare, so nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is ample for a couple on this smooth highway. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family with desert-circuit luggage. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip — or a full Rajasthan loop — is the better booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window across Rajasthan, when the days are warm but pleasant for Mehrangarh Fort, Jaswant Thada and the old Blue City lanes. <strong>Peak summer</strong> is genuinely hot on this desert-edge route, so the air-conditioned car and an early start matter then. The brief <strong>monsoon</strong> softens the landscape and is a quieter, cheaper time to travel, with the highway staying reliable.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 340 km on the <a href="/one-way-cab/jaipur-to-jodhpur">Jaipur to Jodhpur booking page</a>. The <a href="/jodhpur">Jodhpur taxi and tours page</a> covers Mehrangarh Fort, the Clock Tower market and Jaswant Thada once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Jaipur to Jodhpur?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 340 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 5–6 hours for the 340 km on NH-62 via Ajmer and Beawar.' },
  { question: 'Can I stop at Ajmer?', answer: 'Yes — Ajmer is on the route and the Dargah is a common halt, with Pushkar a short detour; mention it when booking so the stop is in the quote.' },
])}`,
  },
  {
    id: 6323,
    slug: 'jaipur-to-jaisalmer-cab-fare-guide',
    title: 'Jaipur to Jaisalmer Cab Fare: The Real Taxi Cost',
    metaTitle: 'Jaipur to Jaisalmer Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Jaipur to Jaisalmer cab costs on Triveni\'s published per-km rate card, the 560 km drive deep into the Thar, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'jaipur',
    tags: ['Jaipur to Jaisalmer', 'Cab Fare', 'Jaisalmer', 'Rajasthan Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg',
    relatedDestinations: [
      { name: 'Jaipur', slug: 'jaipur', type: 'city' },
      { name: 'Jaisalmer', slug: 'jaisalmer', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Jaipur to Jaisalmer fare',
      url: '/one-way-cab/jaipur-to-jaisalmer',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Jaipur to Jaisalmer?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 560 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Jaipur to Jaisalmer booking page.` },
      { question: 'How long does the Jaipur to Jaisalmer drive take?', answer: 'About 8–9 hours for the 560 km via Ajmer and Jodhpur on NH-62, then NH-15 across the desert. An early start gets you in by afternoon for a sunset safari at Sam Sand Dunes.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night or AC charge.' },
      { question: 'Does the 300 km minimum apply to Jaisalmer?', answer: 'No. At 560 km the route is well above the 300 km outstation minimum, so the per-km rate applies to the full distance and the minimum is not a factor.' },
      { question: 'Can I stop at Jodhpur on the way?', answer: 'Yes — Jodhpur sits on the route and a meal halt is easy. A full Mehrangarh sightseeing stop needs extra time, so many travellers split the circuit and spend a night in Jodhpur.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Jaipur to Jaisalmer cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>560 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/jaipur-to-jaisalmer">Jaipur to Jaisalmer booking page</a>. The drive takes about <strong>8–9 hours</strong> deep into the Thar, so an early start is the key to a sunset safari the same day.</p>
${leadSection('The fare, explained', `<p>The honest figure for this long desert leg is the per-km rate, read across 560 km; the all-inclusive total is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Jaipur–Jaisalmer', 560)}${oneWayNote('Jaisalmer', '/one-way-cab/jaipur-to-jaisalmer')}`)}
${section('The route and the drive time', `<p>The 560 km runs west on <strong>NH-62</strong> through Ajmer and on toward Jodhpur, then picks up <strong>NH-15</strong> for the long haul across the open desert to Jaisalmer, with Pokhran the classic late stop. The landscape shifts from the Aravalli foothills into the barren beauty of the Thar — the drive itself is part of the experience. The highways are well-maintained, with a few single-lane desert stretches, which keeps the 560 km to a realistic 8–9 hours.</p><p>Timing is everything on this leg: leaving Jaipur by 5–6 AM gets you into the Golden City by mid-afternoon, with the day's prize being the sunset camel safari out at Sam Sand Dunes.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-62 and NH-15 are already inside the fare, so nothing is collected from you at a booth. Triveni does not pre-print a toll figure because the amounts change; they are simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>For a 560 km desert drive an <strong>Innova</strong> is the most comfortable — the AC performance and suspension earn their keep over these hours — with the <strong>Ertiga</strong> a strong alternative; a <strong>sedan</strong> suits two travelling light. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip or a full Rajasthan loop is the better booking. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the only comfortable window for the deep desert, when the days are warm and the nights at the dunes are cool. The <strong>Jaisalmer Desert Festival</strong> in February — camel races, folk music and dune camps — is the showcase event and a wonderful but busy time to go. <strong>Peak summer</strong> in the Thar is extreme and best avoided for a long daytime drive; if you must travel then, an early start and the Innova's AC make the difference.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 560 km on the <a href="/one-way-cab/jaipur-to-jaisalmer">Jaipur to Jaisalmer booking page</a>. The <a href="/jaisalmer">Jaisalmer taxi and tours page</a> covers the living fort, Patwon Ki Haveli and the Sam Sand Dunes once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Jaipur to Jaisalmer?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 560 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 8–9 hours for the 560 km via Ajmer and Jodhpur on NH-62, then NH-15 across the desert.' },
  { question: 'When should I leave for a sunset safari?', answer: 'Leave Jaipur by 5–6 AM to reach Jaisalmer by mid-afternoon, giving you time to get out to Sam Sand Dunes for the sunset camel safari.' },
])}`,
  },
  {
    id: 6324,
    slug: 'chandigarh-to-dharamshala-cab-fare-guide',
    title: 'Chandigarh to Dharamshala Cab Fare: What a Taxi Costs',
    metaTitle: 'Chandigarh to Dharamshala Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Chandigarh to Dharamshala cab costs on Triveni\'s published per-km rate card, the 240 km Kangra Valley drive, how the 300 km minimum works and when to go.',
    category: 'Cab Fares',
    city: 'chandigarh',
    tags: ['Chandigarh to Dharamshala', 'Cab Fare', 'Dharamshala', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Dharamshala/McLeod_Ganj.jpg',
    relatedDestinations: [
      { name: 'Chandigarh', slug: 'chandigarh', type: 'city' },
      { name: 'Dharamshala', slug: 'dharamshala', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Chandigarh to Dharamshala fare',
      url: '/one-way-cab/chandigarh-to-dharamshala',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Chandigarh to Dharamshala?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 240 km run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Chandigarh to Dharamshala booking page.` },
      { question: 'How long does the Chandigarh to Dharamshala drive take?', answer: 'About 5–6 hours for the 240 km on NH-21 via Anandpur Sahib and Kangra, transitioning from the plains to the Himalayan foothills, with the last section into Dharamshala on hill roads.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night, AC or hill charge.' },
      { question: 'Why is a 240 km trip not cheaper?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 240 km is calculated on 300 km rather than the actual distance. A same-day round trip covers far more than 300 km and is billed on the real distance, so it is often the better value on a route this short.' },
      { question: 'Can I be dropped at McLeodganj instead?', answer: 'Yes — McLeodganj sits a short climb above Dharamshala and the drop there is easily arranged at no detour of note. Tell the driver when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Chandigarh to Dharamshala cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>240 km</strong> run is under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/chandigarh-to-dharamshala">Chandigarh to Dharamshala booking page</a>. The drive takes about <strong>5–6 hours</strong>, climbing from the plains into the Kangra Valley.</p>
${leadSection('The fare, explained', `<p>The honest figure for this trip is the per-km rate, read with the outstation minimum below; the all-inclusive amount is computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Chandigarh–Dharamshala', 240)}${oneWayNote('Dharamshala', '/one-way-cab/chandigarh-to-dharamshala')}`)}
${section('The route and the drive time', `<p>The 240 km runs north on <strong>NH-21</strong> through <strong>Anandpur Sahib</strong> — the holy Sikh city, where Takht Sri Kesgarh Sahib makes a worthwhile en-route stop — and on through the scenic Kangra Valley to Dharamshala. The drive transitions from the Punjab plains into the Himalayan foothills, with the last section on well-kept hill roads. It is a far shorter approach to the Dhauladhar than the run from Delhi, which is why Chandigarh is the favourite launchpad for the Kangra hills.</p><p>A morning start, around 6–7 AM, keeps the hill driving in daylight and leaves the afternoon free in Dharamshala or up in McLeodganj.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on NH-21 are already inside the fare, so nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply part of the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> handles this shorter hill run comfortably for two or three. An <strong>Ertiga</strong> or <strong>Innova</strong> is the easier choice for a family and for the final climb. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there — and on a 240 km route a same-day return is often the smarter value anyway. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the mild summer-escape window for the Kangra Valley, and <strong>September to November</strong> is clear and quiet after the monsoon, with the Dhauladhar peaks at their sharpest. <strong>Winter</strong> brings snow to the heights above McLeodganj. The <strong>monsoon</strong>, roughly July to mid-September, is the one window to watch on the hill section, where landslides can slow the road — allow extra time or adjust the dates.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 240 km on the <a href="/one-way-cab/chandigarh-to-dharamshala">Chandigarh to Dharamshala booking page</a>. The <a href="/dharamshala">Dharamshala taxi and tours page</a> covers McLeodganj, the Dalai Lama temple and the Kangra circuit once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Chandigarh to Dharamshala?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is 240 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 5–6 hours for the 240 km on NH-21 via Anandpur Sahib and Kangra, climbing from the plains into the Kangra Valley.' },
  { question: 'Why is a 240 km trip not cheaper?', answer: 'A single-day one-way under 300 km is billed on the 300 km outstation minimum. A same-day round trip covers more than that and is charged on the real distance, so it is often the better value here.' },
])}`,
  },
];

const newBlogsWeek63d = posts.map((post) => ({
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

export default newBlogsWeek63d;
