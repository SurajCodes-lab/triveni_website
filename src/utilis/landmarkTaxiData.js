// Landmark taxi pages (new-pages list, phase 6, 19 December 2026): twenty-one
// root pages of the shape /{city}-to-{landmark}-taxi, one for each landmark a
// visitor asks a taxi for by name: the Wagah ceremony, the Delhi monuments, the
// Jaipur forts, the Manali passes, Govardhan, Kufri, Sarnath, Kartarpur.
//
// A landmark run is a local trip, so the fare is the local package from
// pricing.js: fareFor() with the road distance where the site records one
// (the distance dataset, or the local-taxi records cited below), and the bare
// 4 hr / 40 km package where it records none. No distance is typed here that
// the site does not already hold; where it holds none, the page carries none.
import folders from '@/generated/sightseeing-images.json';
import knownRoutes from '@/generated/known-routes.json';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { resolveRouteMetrics } from './routeMetrics';
import { placeHero, placeGallery } from './placeImages';
import { getLocalTaxiCity } from './localTaxiCityData';
import { MONUMENT_GUIDES } from './tourGuide/monuments';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const VEHICLES = [
  { key: 'sedan', name: 'Sedan (Dzire)', seats: '4 + driver', image: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'Ertiga', seats: '6 + driver', image: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'Innova Crysta', seats: '7 + driver', image: '/images/car/innova_crysta.jpg' },
  { key: 'tempo', name: '12-seater Tempo Traveller', seats: '12 + driver', image: '/images/tempo/12_seater.jpg' },
];

// km: a road distance the site already records, with where it records it.
// corridor: a slug the distance dataset holds, read through resolveRouteMetrics
// and preferred over the km field when it resolves.
const RECORDS = [
  { slug: 'amritsar-to-attari-taxi', city: 'Amritsar', citySlug: 'amritsar', landmark: 'Attari', kind: 'border village', folder: 'amritsar', photo: /wagah/i, corridor: 'amritsar-to-wagah-border', match: /attari|wagah/,
    about: 'Attari is the last village on the Indian side of the Grand Trunk Road, and the border post beside it is where the evening flag-lowering ceremony is held with Wagah across the line. The road from Amritsar runs straight west past the Khalsa College grounds and the fields.',
    tipFromCity: true },
  { slug: 'amritsar-to-wagah-border-taxi', city: 'Amritsar', citySlug: 'amritsar', landmark: 'Wagah Border', kind: 'border ceremony', folder: 'amritsar', photo: /wagah/i, corridor: 'amritsar-to-wagah-border', match: /wagah/,
    about: 'The Attari–Wagah border is the only road crossing between India and Pakistan, and the Beating Retreat ceremony held at it every evening is the reason most visitors to Amritsar hire a car for an afternoon: the drill, the flags lowered together, and the crowd in the stands on both sides.',
    tipFromCity: true },
  { slug: 'amritsar-to-kartarpur-corridor-taxi', city: 'Amritsar', citySlug: 'amritsar', landmark: 'Kartarpur Corridor', kind: 'pilgrim corridor', folder: 'amritsar', photo: null, match: /kartarpur/,
    about: 'The Kartarpur Corridor runs from Dera Baba Nanak in Gurdaspur district to Gurdwara Darbar Sahib at Kartarpur, where Guru Nanak spent his last years. Pilgrims register for the corridor in advance and cross from the Indian terminal at Dera Baba Nanak; the taxi takes you to the terminal and waits for the return.',
    note: 'The corridor has its own registration and documents, set by the governments on both sides; check the current requirements before the day. The car waits at the Dera Baba Nanak terminal.' },
  { slug: 'delhi-to-akshardham-taxi', city: 'Delhi', citySlug: 'delhi', landmark: 'Akshardham', kind: 'temple complex', folder: 'delhi', photo: /akshardham/i, guide: 'akshardham', match: /akshardham/,
    about: 'Swaminarayan Akshardham on the east bank of the Yamuna is a modern temple complex of carved sandstone and marble, with the exhibitions, the boat ride and the evening water show around the main mandir. Cameras and phones are deposited at the gate, so the visit takes a settled half day rather than a quick stop.' },
  { slug: 'delhi-to-humayun-tomb-taxi', city: 'Delhi', citySlug: 'delhi', landmark: "Humayun's Tomb", kind: 'Mughal garden tomb', folder: 'delhi', photo: /humayun/i, guide: 'humayuns-tomb', match: /humayun/,
    about: "Humayun's Tomb in Nizamuddin is the first of the great Mughal garden tombs, the model the Taj Mahal followed a century later, set in a walled charbagh with the Isa Khan enclosure and the Sunder Nursery beside it. It sits in the same part of the city as the Nizamuddin dargah and the Lodi Garden, which a half day can take in together." },
  { slug: 'delhi-to-lotus-temple-taxi', city: 'Delhi', citySlug: 'delhi', landmark: 'Lotus Temple', kind: "Bahá'í house of worship", folder: 'delhi', photo: /lotus/i, guide: 'lotus-temple', match: /lotus/,
    about: "The Bahá'í House of Worship at Kalkaji is the lotus of white marble petals that every Delhi skyline photograph includes, open to people of every faith for silent prayer. It stands in South Delhi near the ISKCON temple and the Kalkaji Mandir, and a car makes the three an easy afternoon." },
  { slug: 'delhi-to-qutub-minar-taxi', city: 'Delhi', citySlug: 'delhi', landmark: 'Qutub Minar', kind: 'minaret and complex', folder: 'delhi', photo: /outub|qutub/i, guide: 'qutub-minar', match: /qutub/,
    about: 'The Qutub Minar in Mehrauli is the tallest brick minaret in the world and the centre of a complex that holds the earliest mosque built in Delhi, the iron pillar that has not rusted in sixteen centuries, and the unfinished Alai Minar. The Mehrauli Archaeological Park next door is the quiet half of the same visit.' },
  { slug: 'delhi-to-red-fort-taxi', city: 'Delhi', citySlug: 'delhi', landmark: 'Red Fort', kind: 'Mughal fort', folder: 'delhi', photo: /red fort/i, guide: 'red-fort', match: /red-fort/,
    about: "Shah Jahan's fort on the Yamuna is where the Prime Minister speaks on Independence Day, and inside the Lahori Gate the Chatta Chowk bazaar leads to the Diwan-i-Aam, the Diwan-i-Khas and the river-facing palaces. Chandni Chowk, the Jama Masjid and Raj Ghat are all within a short drive, which is why a car for the morning works better than a cab per stop." },
  { slug: 'jaipur-to-amer-fort-taxi', city: 'Jaipur', citySlug: 'jaipur', landmark: 'Amer Fort', kind: 'hill fort', folder: 'jaipur', photo: /amber fort/i, guide: 'amber-fort', match: /amer-fort|amber-fort/,
    about: 'Amer Fort sits above Maota Lake on the road north out of Jaipur, the Kachwaha capital before the city was built: the Sheesh Mahal, the Diwan-i-Khas and the ramps the elephants still climb. Jaigarh is on the ridge above it and Nahargarh along the same hills, so the three forts are one day with a car and a driver who knows the order.' },
  { slug: 'jaipur-to-chokhi-dhani-taxi', city: 'Jaipur', citySlug: 'jaipur', landmark: 'Chokhi Dhani', kind: 'village resort', folder: 'jaipur', photo: null, match: /chokhi/,
    about: 'Chokhi Dhani on the Tonk Road is the evening most Jaipur visitors keep for their last night: a Rajasthani village built as a resort, with folk performances, camel and bullock-cart rides, puppet shows and the traditional thali served on the floor. It runs into the night, so the useful thing is a car that waits and brings you back.' },
  { slug: 'jaipur-to-galtaji-taxi', city: 'Jaipur', citySlug: 'jaipur', landmark: 'Galtaji', kind: 'temple and kunds', folder: 'jaipur', photo: null, match: /galta/,
    about: 'Galtaji, the Monkey Temple, is a group of temples and spring-fed kunds in a cleft of the Aravalli hills east of the walled city, with the Surya Mandir on the ridge above. The approach road is narrow and the climb is on foot, so a car that drops you at the gate and waits is the sensible way to do it.' },
  { slug: 'jaipur-to-jaigarh-fort-taxi', city: 'Jaipur', citySlug: 'jaipur', landmark: 'Jaigarh Fort', kind: 'hill fort', folder: 'jaipur', photo: null, match: /jaigarh/,
    about: 'Jaigarh Fort stands on the Cheel ka Teela ridge above Amer, built to defend it, and holds the Jaivana cannon, the water reservoirs and the long walls that look down on Amer and the lake. It is reached by the hill road behind Amer, and a car can take Amer and Jaigarh in one visit.' },
  { slug: 'jaipur-to-nahargarh-fort-taxi', city: 'Jaipur', citySlug: 'jaipur', landmark: 'Nahargarh Fort', kind: 'hill fort', folder: 'jaipur', photo: /nahargarh/i, match: /nahargarh/,
    about: 'Nahargarh Fort sits on the edge of the Aravallis above the Pink City, the fort Jaipur drives up to for the view at sunset: the Madhavendra Bhawan with its identical suites for the queens, the step well, and the walls over the city lights. The road up is a climb of hairpins from the Amer side.' },
  { slug: 'manali-to-atal-tunnel-taxi', city: 'Manali', citySlug: 'manali', landmark: 'Atal Tunnel', kind: 'highway tunnel', folder: 'manali', photo: /atal tunnel/i, match: /atal-tunnel/,
    about: 'The Atal Tunnel under the Rohtang range takes the Manali–Leh highway from the Solang side to Sissu in Lahaul in minutes, and has made the Lahaul valley a day trip from Manali: Sissu, the Chandra river and the villages beyond the north portal. The approach is the Solang road past Palchan.',
    note: 'Traffic through the tunnel and beyond is regulated by the district administration in the season; the driver checks the day\'s position before setting out.' },
  { slug: 'manali-to-rohtang-pass-taxi', city: 'Manali', citySlug: 'manali', landmark: 'Rohtang Pass', kind: 'mountain pass', folder: 'manali', photo: /rohtang pass/i, km: 51, kmSource: 'localTaxiCityData manali', corridor: 'manali-to-rohtang-pass', match: /rohtang/,
    about: 'Rohtang Pass is the high pass between the Kullu and Lahaul valleys, open from late spring to autumn, the day trip from Manali for snow, the views back down the Beas valley and the Gulaba and Marhi stops on the way up. Vehicles need a permit for the pass and the number issued each day is limited.',
    note: 'A Rohtang permit is required and the daily quota is limited; the permit guide on this site covers how it is issued. The pass closes in winter and the road opens on the administration\'s date each year.' },
  { slug: 'manali-to-solang-valley-taxi', city: 'Manali', citySlug: 'manali', landmark: 'Solang Valley', kind: 'valley', folder: 'manali', photo: /^solang valley$/i, km: 14, kmSource: 'localTaxiCityData manali', match: /solang/,
    about: 'Solang Valley is the adventure ground of Manali, up the Beas from the town: paragliding, the ropeway, zorbing on the slopes in summer and skiing when the snow is down. It is the first stop on the road towards the Atal Tunnel and Rohtang, and a morning there pairs with Vashisht or Old Manali in the afternoon.' },
  { slug: 'mathura-to-govardhan-taxi', city: 'Mathura', citySlug: 'mathura', landmark: 'Govardhan', kind: 'sacred hill', folder: 'mathuravrindavan', photo: /govardhan/i, km: 23, kmSource: 'localTaxiCityData mathura', match: /govardhan/,
    about: 'Govardhan is the low hill of the Krishna story west of Mathura, and the parikrama around it is the walk pilgrims come for, with Radha Kund, Kusum Sarovar and the Danghati temple on the circuit. A car drops you at the start, follows the outer road where it runs, and waits where you finish.' },
  { slug: 'shimla-to-jakhu-temple-taxi', city: 'Shimla', citySlug: 'shimla', landmark: 'Jakhu Temple', kind: 'hilltop temple', folder: 'shimla', photo: /jakhoo/i, match: /jakhu|jakhoo/,
    about: 'Jakhu Temple stands on the highest point of Shimla, the Hanuman temple with the giant statue visible from the Ridge, reached by a steep road through the deodars or by the ropeway from the Ridge. The road is narrow and the monkeys are bold; a car to the top and back saves the climb.' },
  { slug: 'shimla-to-kufri-taxi', city: 'Shimla', citySlug: 'shimla', landmark: 'Kufri', kind: 'hill resort', folder: 'kufri', photo: null, km: 16, kmSource: 'localTaxiCityData shimla', match: /kufri/,
    about: 'Kufri is the hill resort east of Shimla on the Narkanda road: the Himalayan Nature Park, Mahasu Peak by pony or on foot, the Green Valley viewpoint and, in winter, the snow that Shimla itself often misses. It is the half day out of Shimla that families take most.' },
  { slug: 'shimla-to-mashobra-taxi', city: 'Shimla', citySlug: 'shimla', landmark: 'Mashobra', kind: 'hill village', folder: 'shimla', photo: /mashobra/i, match: /mashobra/,
    about: 'Mashobra is the quiet village in the deodar and apple country north-east of Shimla, with the Presidential Retreat, the Craignano park, the walk to the Sipi fair ground and the orchards along the road to Naldehra. It is the drive for a slow afternoon out of the town.' },
  { slug: 'varanasi-to-sarnath-taxi', city: 'Varanasi', citySlug: 'varanasi', landmark: 'Sarnath', kind: 'Buddhist site', folder: 'varanasi', photo: /sarnath/i, km: 10, kmSource: 'localTaxiCityData varanasi', match: /sarnath/,
    about: 'Sarnath is where the Buddha preached his first sermon after enlightenment: the Dhamek Stupa, the ruins of the monasteries, the Ashoka pillar whose lion capital is the national emblem, and the museum that holds it. It lies north of the city past the cantonment, a half day from the ghats.' },
];

export const LANDMARK_SLUGS = RECORDS.map((r) => r.slug);
export function getLandmarkParams() { return LANDMARK_SLUGS.map((slug) => ({ slug })); }

const photoFrom = (folderKey, re) => {
  const f = folders[folderKey];
  if (!f) return null;
  if (!re) return null;
  const hit = (f.gallery || []).find((g) => re.test(g.caption || '') || re.test(g.src || ''));
  return hit ? hit.src : null;
};
const kindOf = (p) => /^\/sightseeing\//.test(p) ? 'Tour' : /^\/distance\//.test(p) ? 'Distance' : /^\/how-to-reach\//.test(p) ? 'How to reach' : /^\/travel-by-car\//.test(p) ? 'By car' : /-guide$/.test(p) ? 'Guide' : /^\/same-day-/.test(p) ? 'Same day' : /permit/.test(p) ? 'Permit' : /^\/(tempo-traveller|force-urbania|maharaja-tempo-traveller)\//.test(p) ? 'Group' : /^\/bus-routes\//.test(p) ? 'Bus' : 'Page';
const titleFromPath = (p) => p.split('/').filter(Boolean).pop().split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export function getLandmarkData(slug) {
  const r = RECORDS.find((x) => x.slug === slug);
  if (!r) return null;
  const localTaxi = getLocalTaxiCity(r.citySlug);
  const guide = r.guide ? MONUMENT_GUIDES[r.guide] : null;
  const facts = guide?.monumentFacts || null;

  // The distance: the corridor dataset first, then the figure a local-taxi
  // record of this site already carries; otherwise none.
  let km = null;
  let kmNote = null;
  if (r.corridor) {
    const m = resolveRouteMetrics({ slug: r.corridor, origin: r.city, destination: r.landmark }) || {};
    const parsed = parseInt(String(m.distance || ''), 10);
    if (Number.isFinite(parsed)) { km = parsed; kmNote = m.duration || null; }
  }
  if (km == null && Number.isFinite(r.km)) km = r.km;

  const fares = VEHICLES.map((v) => {
    const f = km != null ? fareFor(km, v.key) : { amount: LOCAL_PACKAGE.base[v.key], localPackage: true };
    return { ...v, amount: f.amount, perKm: PER_KM[v.key], localPackage: f.localPackage, dayFare: fareFor(OUTSTATION_MIN_KM, v.key).amount };
  });
  const sedan = fares[0];
  const extraKm = km != null && km > LOCAL_PACKAGE.includedKm ? km - LOCAL_PACKAGE.includedKm : 0;

  const image = photoFrom(r.folder, r.photo) || (r.folder === 'kufri' ? folders.kufri?.hero : null) || placeHero(r.city);
  const landmarkPhoto = !!(photoFrom(r.folder, r.photo) || (r.folder === 'kufri' && folders.kufri?.hero));
  const gallery = placeGallery(r.city, 8);

  const related = knownRoutes
    .filter((p) => r.match.test(p) && !p.startsWith('/blog') && !p.startsWith('/images') && p !== `/${r.slug}`)
    .map((p) => ({ href: p, label: titleFromPath(p), kind: kindOf(p) }))
    .sort((a, b) => a.kind.localeCompare(b.kind))
    .slice(0, 12);
  const cityLinks = [
    { href: `/local-taxi/${r.citySlug}`, label: `Local taxi in ${r.city}`, note: 'the hourly packages' },
    { href: `/${r.citySlug}`, label: `Cabs in ${r.city}`, note: 'the city hub' },
    { href: `/darshan-cab/${r.citySlug}`, label: `Darshan cab in ${r.city}`, note: 'temple days' },
    { href: `/tempo-traveller/${r.citySlug}`, label: `Tempo traveller in ${r.city}`, note: 'for a group' },
    { href: `/dzire-hire/${r.citySlug}`, label: `Dzire hire in ${r.city}`, note: 'the sedan' },
    { href: `/outstation-cabs/${r.citySlug}`, label: `Outstation from ${r.city}`, note: 'beyond the city' },
  ].filter((l) => routeExists(l.href));
  const siblings = RECORDS.filter((x) => x.citySlug === r.citySlug && x.slug !== r.slug).map((x) => ({ href: `/${x.slug}`, label: `${r.city} to ${x.landmark}` }));

  const tip = r.tipFromCity && localTaxi?.localTips && !/₹|\bRs\b/.test(localTaxi.localTips) ? localTaxi.localTips : null;
  const places = (localTaxi?.popularLocations || []).filter((p) => !new RegExp(r.landmark.split(' ')[0], 'i').test(p)).slice(0, 8);

  const distanceText = km != null ? `${km} km from ${r.city}${kmNote ? `, about ${kmNote}` : ''}` : `in ${r.city}`;
  const fareLine = km != null
    ? (sedan.localPackage ? `${rupees(sedan.amount)} in a sedan on the half-day package${extraKm ? `, the ${extraKm} km beyond the included ${LOCAL_PACKAGE.includedKm} added at ₹${PER_KM.sedan}/km` : ''}` : `${rupees(sedan.amount)} in a sedan, billed as a day on the ${OUTSTATION_MIN_KM} km minimum`)
    : `${rupees(sedan.amount)} in a sedan for the 4 hour / ${LOCAL_PACKAGE.includedKm} km package`;
  const lead = [km != null ? `${km} km from ${r.city}` : `a half day in ${r.city}`, fareLine.replace(/^(₹[\d,]+) in a sedan.*$/, '$1 in a sedan'), 'the car waits while you visit', `pickup anywhere in ${r.city}`].join(' · ');
  const intro = `A taxi from ${r.city} to ${r.landmark} is a local run, ${distanceText}, and it is priced on the local package rather than the outstation card: ${fareLine}. The driver waits at the ${r.kind.includes('border') ? 'parking' : 'gate'} and brings you back, with the stops you add on the way billed on the same package. Fuel, the driver and AC are in the fare; parking and entry tickets are at actual.`;

  const faqs = [
    { question: `How much is a taxi from ${r.city} to ${r.landmark}?`, answer: `${fareLine.charAt(0).toUpperCase() + fareLine.slice(1)}. ${fares.slice(1).map((v) => `${v.name} ${rupees(v.amount)}`).join(', ')}. The package covers 4 hours and ${LOCAL_PACKAGE.includedKm} km with the car waiting; hours or kilometres beyond it are added at the published rate and written on the fare before the day.` },
    facts
      ? { question: `When is ${r.landmark} open?`, answer: `${facts.open && facts.close ? `${facts.open} to ${facts.close}` : 'Through the day'}${facts.closedOn ? `, closed on ${facts.closedOn}` : ', every day'}.${facts.entry?.indian ? ` Entry ${facts.entry.indian} for Indian visitors${facts.entry.foreign ? `, ${facts.entry.foreign} for foreign visitors` : ''}${facts.entry.children ? `; ${facts.entry.children.toLowerCase()}` : ''}.` : ''}${facts.timeNeeded ? ` Allow ${facts.timeNeeded}.` : ''}${facts.note ? ` ${facts.note}` : ''}` }
      : tip
        ? { question: `When should the car leave ${r.city} for ${r.landmark}?`, answer: tip }
        : { question: `How long does the visit to ${r.landmark} take?`, answer: `Most visitors give it two to three hours with the drive; the half-day package is 4 hours and ${LOCAL_PACKAGE.includedKm} km, which covers the visit and the return${places.length ? `, and usually one more stop such as ${places[0]}` : ''}. If you want the whole day in and around ${r.city}, the 8 hour / 80 km package on its own page is the one to book.` },
    { question: 'Does the driver wait, and is waiting charged?', answer: `The driver waits for the whole visit; waiting inside the package hours is part of the fare, not an extra. The car is yours for the ${LOCAL_PACKAGE.includedKm} km and 4 hours, so a second stop on the way back costs nothing more unless the time or the distance runs over.` },
    { question: `Can I add other places in ${r.city} to the same trip?`, answer: places.length ? `Yes. ${places.slice(0, 5).join(', ')} are the usual additions, and the half-day package absorbs one or two of them; for the full set the 8 hour / 80 km package is the better fit. Tell dispatch the list when you book and the driver plans the order.` : `Yes. The half-day package absorbs a stop or two on the way; for a full day of sightseeing the 8 hour / 80 km package is the better fit. Tell dispatch the list when you book and the driver plans the order.` },
    r.note
      ? { question: `Is there anything to arrange before going to ${r.landmark}?`, answer: r.note }
      : { question: `Where in ${r.city} can the car pick up?`, answer: `Anywhere: a hotel, a home, ${r.city} railway station or the airport where there is one. The driver's name and number are shared before the pickup, and the time is the one you fix when you book.` },
    { question: `Is a group going to ${r.landmark} better off in a tempo traveller?`, answer: `For eight or more, yes: the 12-seater is ${rupees(fares[3].amount)} on the same half-day basis, one vehicle instead of two cars, and the same driver-waits arrangement. ${routeExists(`/tempo-traveller/${r.citySlug}`) ? `The tempo traveller page for ${r.city} carries the sizes.` : ''}`.trim() },
  ];

  const title = tightenTitle(`${r.city} to ${r.landmark} Taxi | ${rupees(sedan.amount)} with Waiting`);
  const description = tightenDescription(`Taxi from ${r.city} to ${r.landmark}${km != null ? `, ${km} km` : ''}: ${rupees(sedan.amount)} sedan on the 4 hr / ${LOCAL_PACKAGE.includedKm} km package, the car waits and brings you back. Ertiga, Innova Crysta and tempo traveller fares. Call 7668570551.`);
  return {
    ...r, km, kmNote, facts, fares, sedan, extraKm, image, landmarkPhoto, gallery, related, cityLinks, siblings, tip, places, lead, intro, faqs, distanceText, fareLine,
    pageSlug: r.slug,
    includedKm: LOCAL_PACKAGE.includedKm,
    meta: { title, description, keywords: `${r.city.toLowerCase()} to ${r.landmark.toLowerCase()} taxi, ${r.landmark.toLowerCase()} taxi from ${r.city.toLowerCase()}, ${r.city.toLowerCase()} to ${r.landmark.toLowerCase()} cab fare, cab to ${r.landmark.toLowerCase()}, ${r.landmark.toLowerCase()} by car from ${r.city.toLowerCase()}` },
  };
}

export function buildLandmarkMetadata(slug) {
  const d = getLandmarkData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.city} to ${d.landmark} Taxi with Waiting | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildLandmarkJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.city} to ${d.landmark} Taxi`;
  const howTo = getHowToSchema({
    name: `How to book a taxi from ${d.city} to ${d.landmark}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say when', text: `Call 7668570551 or WhatsApp the pickup point in ${d.city}, the date and the time you want to be at ${d.landmark}.` },
      { name: 'Get the fare in writing', text: `${rupees(d.sedan.amount)} for a sedan on the half-day package; the other vehicles as listed; parking and entry at actual.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'The car waits', text: `The driver waits at ${d.landmark} for the whole visit and brings you back, with any stop you add on the way.` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the fare, the visit and the drive`, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: `Cabs in ${d.city}`, item: `${SITE_URL}/${d.citySlug}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'TouristAttraction', '@id': `${url}#attraction`, name: d.landmark, description: d.about, containedInPlace: { '@type': 'City', name: d.city }, ...(d.landmarkPhoto ? { image: `${SITE_URL}${d.image}` } : {}) },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Local taxi with waiting', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: { '@type': 'City', name: d.city },
        offers: d.fares.map((v) => ({ '@type': 'Offer', url, name: `${v.name}, ${d.city} to ${d.landmark}`, priceCurrency: 'INR', price: String(v.amount), availability: 'https://schema.org/InStock' })),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
