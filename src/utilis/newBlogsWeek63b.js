// Week 63 — batch 2: five more route cab-fare guides on the "clicks from day one"
// model.
//
// Delhi to Amritsar, Delhi to Mussoorie, Chandigarh to Manali, Chandigarh to
// Shimla and Delhi to Kasol. The sixth requested route — Delhi to Jim Corbett —
// is deliberately NOT here: newBlogsWeek49.js already carries a live post for
// that exact intent ("Delhi to Jim Corbett by Cab: Distance, Route, Safari
// Zones and What It Costs", slug delhi-to-jim-corbett-by-cab-distance-route-
// safari-cost), and we do not run two posts for one search intent. Its id, 6309,
// is left unused so it can be assigned if that intent is ever rebuilt. The five
// posts here use ids 6307, 6308, 6310, 6311, 6312.
//
// NO TYPED PRICES. Every per-km figure is read from the live rate card — PER_KM
// in pricing.js and rateFrom() in groupVehicleRates.js — never typed as a
// literal, so a rate-card change propagates here automatically. The reader is
// sent to the booking page for the live all-inclusive total; no route total is
// ever typed. Distances and drive times are read from distanceData.js. The
// 300 km/day outstation minimum (OUTSTATION_MIN_KM) is explained per route, not
// guessed. No toll amount, plaza name, review, rating or statistic is invented.
// Image paths are verified against public/images.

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
// the greater of the actual distance or 300 km per day. `routeLabel` is e.g.
// "Delhi–Amritsar" or "Chandigarh–Manali".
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
    id: 6307,
    slug: 'delhi-to-amritsar-cab-fare-guide',
    title: 'Delhi to Amritsar Cab Fare: What a Taxi Really Costs',
    metaTitle: 'Delhi to Amritsar Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Amritsar cab costs on Triveni\'s published per-km rate card, the 450 km GT Road drive, what the all-inclusive fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Amritsar', 'Cab Fare', 'Amritsar', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Amritsar', slug: 'amritsar', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Amritsar fare',
      url: '/one-way-cab/delhi-to-amritsar',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Amritsar?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 450 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Amritsar booking page.` },
      { question: 'How long does the Delhi to Amritsar drive take?', answer: 'About 7–8 hours for the 450 km, almost all of it on the four-lane GT Road (NH-44) through Karnal, Ambala, Ludhiana and Jalandhar, so it is a long but easy highway day rather than a hill drive.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night, AC or state-tax charge.' },
      { question: 'Does the 300 km minimum affect the Amritsar fare?', answer: 'No. At 450 km the Delhi–Amritsar run is well above the 300 km outstation minimum, so the per-km rate applies to the full 450 km and the minimum does not bite.' },
      { question: 'Can the cab cover the Wagah border and Golden Temple?', answer: 'Yes — most travellers use the car locally in Amritsar for the Golden Temple, Jallianwala Bagh and the evening Wagah border ceremony. Local running within the city is arranged with the driver; tell us the plan when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Amritsar cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>450 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-amritsar">Delhi to Amritsar booking page</a>. The drive takes about <strong>7–8 hours</strong> on the fast GT Road, so it is a long but straightforward highway day.</p>
${leadSection('The fare, explained', `<p>There is no fixed typed total for this trip, and quoting one would only go stale against the live engine. The honest figure is the per-km rate; the all-inclusive amount is computed on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Amritsar', 450)}${oneWayNote('Amritsar', '/one-way-cab/delhi-to-amritsar')}`)}
${section('The route and the drive time', `<p>The 450 km follows the Grand Trunk Road — NH-44 — almost the whole way: out of Delhi through Panipat and Karnal to Ambala, then across Punjab through Ludhiana and Jalandhar to Amritsar. It is four-lane national highway for nearly the entire run, which is why 450 km still comes in around 7–8 hours. The classic first halt is the dhaba belt at Murthal, and Ludhiana is the usual midway pause.</p><p>This is a plains drive, not a hill one, so the timing is dependable in any season outside heavy fog in deep winter mornings. Many travellers leave Delhi early to reach Amritsar in time for the evening Wagah border ceremony.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the GT Road are included in the fare — nothing is collected from you at a booth. Triveni does not print a toll figure in advance because the amounts change; they are simply inside the all-inclusive number.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is comfortable for two or three on this smooth highway. An <strong>Ertiga</strong> or <strong>Innova</strong> suits a family doing the Golden Temple and Wagah over a weekend. Groups of up to twelve — common for a Darbar Sahib or a Punjab pilgrimage party — take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better booking there. See the group rates on the <a href="/tempo-traveller">tempo traveller page</a> and every per-km rate on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>October to March</strong> is the comfortable window, with cool, clear days ideal for the Golden Temple and the Wagah ceremony. <strong>April</strong> brings Baisakhi, and <strong>November</strong> the Guru Nanak Gurpurab — both lift the city and fill it, so plan accommodation ahead. The <strong>summer months</strong> are very hot on the plains and best started early; the drive itself is unaffected, but midday sightseeing is not.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the full 450 km on the <a href="/one-way-cab/delhi-to-amritsar">Delhi to Amritsar booking page</a>. The <a href="/amritsar">Amritsar taxi and tours page</a> covers the Golden Temple, Jallianwala Bagh and the Wagah border run once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Amritsar?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 450 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 7–8 hours for the 450 km, almost all on the four-lane GT Road via Ambala, Ludhiana and Jalandhar.' },
  { question: 'Does the 300 km minimum apply?', answer: 'No — at 450 km the route is well above the 300 km outstation minimum, so the full distance is billed.' },
])}`,
  },
  {
    id: 6308,
    slug: 'delhi-to-mussoorie-cab-fare-guide',
    title: 'Delhi to Mussoorie Cab Fare: The Real Cost of a Taxi',
    metaTitle: 'Delhi to Mussoorie Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Mussoorie cab costs on Triveni\'s published per-km rate card, the 290 km drive and the Dehradun hill climb, what the fare covers and when to visit.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Mussoorie', 'Cab Fare', 'Mussoorie', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Mussoorie', slug: 'mussoorie', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Mussoorie fare',
      url: '/one-way-cab/delhi-to-mussoorie',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Mussoorie?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 290 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Mussoorie booking page.` },
      { question: 'How long does the Delhi to Mussoorie drive take?', answer: 'About 6–7 hours for the 290 km. The plains run to Dehradun is fast; the final 35 km hill climb from Dehradun up to Mussoorie is the slow, winding part that sets the upper end of the range.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. Parking in Mussoorie, which is limited, and any local charge are paid at actuals.' },
      { question: 'Does the 300 km minimum apply to Mussoorie?', answer: 'On a single-day one-way of 290 km the fare is calculated on the 300 km outstation minimum rather than the shorter actual distance. A same-day return covers well over 300 km and is billed on the real distance, so a round trip is usually the better value.' },
      { question: 'Can the cab go on to Dhanaulti or Kempty Falls?', answer: 'Yes — Kempty Falls is on the way into Mussoorie and Dhanaulti is a short drive beyond; both are easily added. Mention them when you book so the extra running and any waiting time are accounted for.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Mussoorie cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>290 km</strong> road distance, with fuel, driver, tolls and GST already included; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-mussoorie">Delhi to Mussoorie booking page</a>. The drive takes about <strong>6–7 hours</strong>, fast across the plains and slower on the final climb above Dehradun.</p>
${leadSection('The fare, explained', `<p>Rather than a typed total that drifts out of date, the honest figure for this trip is the per-km rate, with the all-inclusive amount computed live on the booking page from the distance and your vehicle. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Mussoorie', 290)}${oneWayNote('Mussoorie', '/one-way-cab/delhi-to-mussoorie')}`)}
${section('The route and the drive time', `<p>The 290 km shares the Dehradun corridor almost to the end — out of Delhi on the Delhi–Meerut Expressway, then NH-334 through Muzaffarnagar and Roorkee to Dehradun — before the road turns uphill for the last stretch to Mussoorie. That final hill section, roughly 35 km of climbing above Dehradun, is the slow part and is what makes the total 6–7 hours. Cheetal Grand at Khatauli is the standard meal halt on the plains.</p><p>Mussoorie, the Queen of the Hills, sits above Dehradun on a ridge, and the approach passes Kempty Falls — a common first stop before the town itself.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the plains stretch are included in the fare; nothing is collected at a booth. Parking in Mussoorie, which is tight on the Mall, and any local charge are at actuals, and Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> handles the climb fine for a couple, but many families prefer an <strong>Ertiga</strong> or <strong>Innova</strong> for the extra comfort on the ghat and for luggage. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. The group rate card is on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates are on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the main season, when Mussoorie is the cool escape from the plains and the Mall, Gun Hill and Camel's Back Road are at their liveliest. <strong>September to November</strong> is clearer and quieter after the monsoon. <strong>Winter</strong> is cold with occasional snow, which some come specifically for. The <strong>monsoon</strong> brings fog and slow, slippery conditions on the hill climb, so allow extra time then.</p>`)}
${section('Ready to book', `<p>Choose your vehicle and see the live all-inclusive fare for the 290 km on the <a href="/one-way-cab/delhi-to-mussoorie">Delhi to Mussoorie booking page</a>. The <a href="/mussoorie">Mussoorie taxi and tours page</a> covers Kempty Falls, Gun Hill, Lal Tibba and the Dhanaulti add-on once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Mussoorie?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 290 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 6–7 hours for the 290 km, with the final hill climb from Dehradun the slower part.' },
  { question: 'Why is a short route not much cheaper?', answer: 'A single-day one-way under 300 km is billed on the 300 km outstation minimum. A same-day round trip covers more than that and is charged on the real distance.' },
])}`,
  },
  {
    id: 6310,
    slug: 'chandigarh-to-manali-cab-fare-guide',
    title: 'Chandigarh to Manali Cab Fare: What a Taxi Costs',
    metaTitle: 'Chandigarh to Manali Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Chandigarh to Manali cab costs on Triveni\'s published per-km rate card, the 310 km drive up the Beas valley, what the fare covers and the best time to travel.',
    category: 'Cab Fares',
    city: 'chandigarh',
    tags: ['Chandigarh to Manali', 'Cab Fare', 'Manali', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Manali/Manali_hero_section.jpg',
    relatedDestinations: [
      { name: 'Chandigarh', slug: 'chandigarh', type: 'city' },
      { name: 'Manali', slug: 'manali', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Chandigarh to Manali fare',
      url: '/one-way-cab/chandigarh-to-manali',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Chandigarh to Manali?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 310 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Chandigarh to Manali booking page.` },
      { question: 'How long does the Chandigarh to Manali drive take?', answer: 'About 7–8 hours for the 310 km. The lower stretch via Bilaspur is fast where the new four-lane is open; the Mandi-to-Kullu section up the Beas valley is the slow, winding part.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. Parking in Manali and any local permit are paid at actuals.' },
      { question: 'Does the 300 km minimum affect the Chandigarh to Manali fare?', answer: 'No. At 310 km the run is just above the 300 km outstation minimum, so the per-km rate applies to the full 310 km and the minimum does not bite.' },
      { question: 'Is this a good option after flying into Chandigarh?', answer: 'Yes — many Manali travellers fly to Chandigarh and drive up from there, which is why this is a popular corridor. A pickup direct from Chandigarh airport can be arranged when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Chandigarh to Manali cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>310 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/chandigarh-to-manali">Chandigarh to Manali booking page</a>. The drive takes about <strong>7–8 hours</strong>, faster on the lower four-lane and slower up the Beas valley.</p>
${leadSection('The fare, explained', `<p>The honest number for this trip is the per-km rate; the all-inclusive total is computed live on the booking page from the distance and the vehicle you pick. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Chandigarh–Manali', 310)}${oneWayNote('Manali', '/one-way-cab/chandigarh-to-manali')}`)}
${section('The route and the drive time', `<p>The 310 km leaves Chandigarh towards Kiratpur, then runs through Bilaspur, Sundar Nagar and Mandi before following the Beas river up the Kullu valley to Manali. The lower section towards Bilaspur is fast where the new four-lane is open; the Mandi-to-Kullu stretch is the slow, winding mountain part and sets the 7–8 hour figure. Sundar Nagar and Mandi are the usual pauses.</p><p>This corridor is popular with travellers who fly into Chandigarh and drive up from there rather than taking the much longer run from Delhi, so a Chandigarh airport pickup is a common way to start it.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route are already inside the fare, so nothing is collected at a booth. Parking in Manali and any local permit, for example for the Atal Tunnel or Rohtang side, are paid at actuals; Triveni does not itemise a toll amount in advance because those change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is the economical choice for two or three, but the <strong>Innova</strong> is the steadier car on the Mandi–Kullu bends and the one many families pick for this climb. An <strong>Ertiga</strong> sits in between for space and cost. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the pleasant-weather window, when Solang Valley and the drive to the Atal Tunnel are at their best. <strong>December to February</strong> is the snow season — the Atal Tunnel opens the Lahaul side at Sissu when the road is clear, and Manali itself sees snow. Avoid the <strong>peak monsoon of July to September</strong>, when the Mandi–Kullu stretch is the one most prone to landslides and delays.</p>`)}
${section('Ready to book', `<p>Pick a vehicle and see the live all-inclusive fare for the full 310 km on the <a href="/one-way-cab/chandigarh-to-manali">Chandigarh to Manali booking page</a>. The <a href="/manali">Manali taxi and tours page</a> covers the Solang, Atal Tunnel and Old Manali circuit once you arrive, and the <a href="/chandigarh">Chandigarh taxi page</a> covers pickups at the start.</p>`)}
${faqSection([
  { question: 'How much is a cab from Chandigarh to Manali?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 310 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 7–8 hours for the 310 km, faster on the lower four-lane and slower up the Beas valley from Mandi to Kullu.' },
  { question: 'Does the 300 km minimum apply?', answer: 'No — at 310 km the route is just above the 300 km outstation minimum, so the full distance is billed.' },
])}`,
  },
  {
    id: 6311,
    slug: 'chandigarh-to-shimla-cab-fare-guide',
    title: 'Chandigarh to Shimla Cab Fare: The Real Taxi Cost',
    metaTitle: 'Chandigarh to Shimla Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Chandigarh to Shimla cab costs on Triveni\'s published per-km rate card, the 115 km Kalka climb, how the 300 km minimum works on a short hop, and when to go.',
    category: 'Cab Fares',
    city: 'chandigarh',
    tags: ['Chandigarh to Shimla', 'Cab Fare', 'Shimla', 'Outstation Cab', 'Per-km Rates'],
    image: '/images/sightseeing/Shimla/shimla_hero_section.jpg',
    relatedDestinations: [
      { name: 'Chandigarh', slug: 'chandigarh', type: 'city' },
      { name: 'Shimla', slug: 'shimla', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Chandigarh to Shimla fare',
      url: '/one-way-cab/chandigarh-to-shimla',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Chandigarh to Shimla?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}. Because the 115 km run is well under the 300 km outstation minimum, a single-day one-way is calculated on 300 km. See the live total on the Chandigarh to Shimla booking page.` },
      { question: 'How long does the Chandigarh to Shimla drive take?', answer: 'About 3–4 hours for the 115 km. The run to Kalka is quick; the Kalka-to-Shimla ghat is a continuous climb of bends that takes up most of the time.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive. Parking in Shimla, which is tightly managed, and any local charge are paid at actuals.' },
      { question: 'Why is a short 115 km trip not very cheap?', answer: 'Outstation trips bill on a 300 km-per-day minimum, so a single-day one-way of 115 km is calculated on 300 km rather than the actual distance. A same-day return, which covers 230 km of real running and still touches the minimum, is the better value on this hop.' },
      { question: 'Is this popular after flying into Chandigarh?', answer: 'Very — Shimla has no airport of its own, so most air travellers fly to Chandigarh and drive up. A direct pickup from Chandigarh airport can be arranged when you book.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Chandigarh to Shimla cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO}; because the <strong>115 km</strong> run is well under the 300 km outstation minimum, a single-day one-way is calculated on 300 km, so see the live all-inclusive total on the <a href="/one-way-cab/chandigarh-to-shimla">Chandigarh to Shimla booking page</a>. The drive takes about <strong>3–4 hours</strong>, quick to Kalka and then a steady climb up the ghat.</p>
${leadSection('The fare, explained', `<p>On a short hill hop the honest figure is still the per-km rate, read together with the outstation minimum below; the all-inclusive amount is computed on the booking page. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Chandigarh–Shimla', 115)}${oneWayNote('Shimla', '/one-way-cab/chandigarh-to-shimla')}`)}
${section('The route and the drive time', `<p>The 115 km runs from Chandigarh to Kalka on the plains, then takes the Kalka–Shimla highway (NH-5) up through Parwanoo, Solan and Barog to Shimla. Only the first short stretch to Kalka is flat; the rest is a continuous ghat climb of bends, and that is where the 3–4 hours goes. The famous Kalka–Shimla toy train parallels the road for much of the ascent, and Barog is a pleasant pause on the way up.</p><p>Because Shimla has no airport of its own, this is the standard approach for air travellers — fly to Chandigarh, then drive up — which makes it one of the busiest short hill corridors in the region.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on the route are included in the fare — you pay nothing at a booth. Parking in Shimla, which is tightly controlled around the Mall, and any local charge are at actuals, and Triveni does not pre-print a toll amount because those figures move.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is fine for two or three on this climb. An <strong>Ertiga</strong> or <strong>Innova</strong> is the more comfortable choice for a family on the ghat, and the Innova is the steadier car on the bends. Groups of up to twelve take a <strong>tempo traveller</strong>, billed both ways on a one-way, so a round trip is the better value there. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> is the main season, when Shimla is the cool escape from the plains and the Mall and Ridge are at their liveliest. <strong>December and January</strong> draw travellers hoping for snow, which the town and nearby Kufri often get. The <strong>monsoon</strong> brings fog and an occasional landslide to the Kalka ghat, so allow extra time and a cautious driver if you travel then.</p>`)}
${section('Ready to book', `<p>Pick a vehicle and see the live all-inclusive fare for the 115 km on the <a href="/one-way-cab/chandigarh-to-shimla">Chandigarh to Shimla booking page</a>. The <a href="/shimla">Shimla taxi and tours page</a> covers the Mall Road, Jakhu Temple, Kufri and Mashobra once you arrive, and the <a href="/chandigarh">Chandigarh taxi page</a> covers airport pickups at the start.</p>`)}
${faqSection([
  { question: 'How much is a cab from Chandigarh to Shimla?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — with a single-day one-way calculated on the 300 km outstation minimum because the route is only 115 km. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 3–4 hours for the 115 km, quick to Kalka and then a steady ghat climb to Shimla.' },
  { question: 'Why does a short trip still cost a fair amount?', answer: 'Outstation trips bill on a 300 km daily minimum, so a 115 km one-way is calculated on 300 km. A same-day return is usually the better value on this hop.' },
])}`,
  },
  {
    id: 6312,
    slug: 'delhi-to-kasol-cab-fare-guide',
    title: 'Delhi to Kasol Cab Fare: What a Taxi Really Costs',
    metaTitle: 'Delhi to Kasol Cab Fare Guide | Per-km Rates',
    excerpt: 'What a Delhi to Kasol cab costs on Triveni\'s published per-km rate card, the 520 km overnight drive up the Parvati valley, what the fare covers and when to go.',
    category: 'Cab Fares',
    city: 'delhi',
    tags: ['Delhi to Kasol', 'Cab Fare', 'Kasol', 'Parvati Valley', 'Per-km Rates'],
    image: '/images/sightseeing/Kasol/Kasol_hero_section.jpg',
    relatedDestinations: [
      { name: 'Delhi', slug: 'delhi', type: 'city' },
      { name: 'Kasol', slug: 'kasol', type: 'city' },
    ],
    primaryCTA: {
      text: 'See the live Delhi to Kasol fare',
      url: '/one-way-cab/delhi-to-kasol',
      description: 'All-inclusive fare on the booking page',
    },
    faqs: [
      { question: 'How much is a cab from Delhi to Kasol?', answer: `It is billed on Triveni Cabs' published per-km rate card — a sedan from ${SEDAN}, an Ertiga at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — over the 520 km road distance, all-inclusive of fuel, driver, tolls and GST. See the live total on the Delhi to Kasol booking page.` },
      { question: 'How long does the Delhi to Kasol drive take?', answer: 'About 11–12 hours for the 520 km, which is why it is usually driven overnight. The plains and the Chandigarh–Mandi stretch move steadily; the turn at Bhuntar and the road up the Parvati valley to Kasol are the slow final part.' },
      { question: 'What is included in the fare?', answer: 'Fuel, the driver and allowance, all tolls, state and entry taxes, and GST — the booking-page quote is all-inclusive, with no separate night-driving charge for the overnight run.' },
      { question: 'Does the 300 km minimum affect the Kasol fare?', answer: 'No. At 520 km the Delhi–Kasol run is far above the 300 km outstation minimum, so the per-km rate applies to the full 520 km and the minimum does not bite.' },
      { question: 'Can the cab continue to Manikaran or Tosh?', answer: 'Yes — Manikaran is a short drive beyond Kasol and Tosh is at the head of the valley; both are common add-ons. Tell the driver when you book so the extra legs and any waiting time are in the quote.' },
    ],
    content: `<p class="speakable-lead blog-lead direct-answer" data-snippet-type="direct-answer">A Delhi to Kasol cab is billed on Triveni Cabs' published per-kilometre rate card — a sedan from ${SEDAN}, an Ertiga SUV at ${ERTIGA}, an Innova at ${INNOVA} and a 12-seater tempo traveller from ${TEMPO} — applied across the <strong>520 km</strong> road distance, with fuel, driver, tolls and GST already inside the figure; see the live all-inclusive total on the <a href="/one-way-cab/delhi-to-kasol">Delhi to Kasol booking page</a>. The drive takes about <strong>11–12 hours</strong>, so most travellers run it overnight and reach the Parvati valley by morning.</p>
${leadSection('The fare, explained', `<p>There is no single typed price for this trip, and there should not be — the honest number is the per-km rate, and the all-inclusive total is computed live on the booking page from the distance and the vehicle you pick. Triveni's standard outstation rate card:</p>${rateCardTable()}${outstationMinNote('Delhi–Kasol', 520)}${oneWayNote('Kasol', '/one-way-cab/delhi-to-kasol')}`)}
${section('The route and the drive time', `<p>The 520 km runs north through Chandigarh and Bilaspur to Mandi, then on towards Bhuntar, where the Parvati valley road turns off the main Kullu–Manali highway and climbs along the Parvati river through Jari to Kasol. The plains and the Chandigarh–Mandi stretch move steadily; the Parvati valley road beyond Bhuntar is the slow, narrow final part, and it is what makes the total 11–12 hours.</p><p>Because it is a genuine overnight-length drive, the usual plan is to leave Delhi late evening and arrive in the morning. Kasol is the base for Manikaran, Chalal and the walk up to Tosh, so many travellers book the car to stay and run the valley.</p>`)}
${section('What the fare includes', `<p>The booking-page quote is all-inclusive. It covers:</p>${includedList()}<p>Tolls on this long corridor are already inside the fare — nothing is collected from you at a booth. Parking in the valley and any local charge are paid at actuals, and Triveni does not pre-print a toll amount because those figures change.</p>`)}
${section('Vehicle options', `<p>A <strong>sedan</strong> is the economical choice for two or three travelling light, but the narrow Parvati valley road makes an <strong>Innova</strong> or <strong>Ertiga</strong> the more comfortable pick for a group with backpacks. Larger parties of up to twelve take a <strong>tempo traveller</strong> — billed both ways on a one-way, so a round trip is the better booking there. See the group rate card on the <a href="/tempo-traveller">tempo traveller page</a> and all per-km rates on the <a href="/pricing">pricing page</a>.</p>`)}
${section('Best time to travel', `<p><strong>March to June</strong> and <strong>September to November</strong> are the best windows, with the valley green and the walks to Chalal and Tosh open. <strong>Winter</strong> is cold and the upper valley towards Tosh can see snow, which some travellers come for. The <strong>monsoon of July to September</strong> is the one to plan around — the Parvati valley road is prone to landslides and should be driven with care and extra time.</p>`)}
${section('Ready to book', `<p>Pick your vehicle and see the live all-inclusive fare for the full 520 km on the <a href="/one-way-cab/delhi-to-kasol">Delhi to Kasol booking page</a>. The <a href="/kasol">Kasol taxi and tours page</a> covers Manikaran, Chalal and the Tosh add-on once you arrive.</p>`)}
${faqSection([
  { question: 'How much is a cab from Delhi to Kasol?', answer: `Billed on the per-km rate card — sedan from ${SEDAN}, Ertiga ${ERTIGA}, Innova ${INNOVA}, tempo from ${TEMPO} — over 520 km, all-inclusive of fuel, driver, tolls and GST. The live total is on the booking page.` },
  { question: 'How long is the drive?', answer: 'About 11–12 hours for the 520 km, usually driven overnight, with the Parvati valley road beyond Bhuntar the slow final part.' },
  { question: 'Can I add Manikaran or Tosh?', answer: 'Yes — Manikaran is a short drive beyond Kasol and Tosh is at the head of the valley; both are common add-ons when the car stays.' },
])}`,
  },
];

const newBlogsWeek63b = posts.map((post) => ({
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

export default newBlogsWeek63b;
