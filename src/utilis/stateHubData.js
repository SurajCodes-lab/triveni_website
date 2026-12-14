// State hub pages (new-pages list, phase 5, 13 December 2026): /cabs-from-delhi-to-{state}
// and /taxi-service/{state} for eight states. Each page is an index of what the
// site already holds for the state: the cities with a hub page, the corridors
// from Delhi with the distance the distance family records and the fare the
// engine produces for it, the corridors between the state's own cities, the
// airports with a transfer page, and the guides and tours set in the state.
// Every link is checked against the route manifest; every fare is fareFor().
import { distanceRoutes } from './distanceData';
import { PER_KM, OUTSTATION_MIN_KM, fareFor, rupees } from './pricing';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { placeHero, SITE_HERO } from './placeImages';

const SITE_URL = 'https://www.trivenicabs.in';
const titleCase = (slug) => slug.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const nameOf = (slug) => resolveTempoSeaterCity(slug)?.displayName || titleCase(slug);

const STATES = {
  'haryana': {
    name: 'Haryana', image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg', imageNote: 'Chandigarh, the capital Haryana shares with Punjab',
    blurb: 'The state around Delhi: Gurgaon and Faridabad on the NCR side, the Grand Trunk Road towns of Sonipat, Panipat and Karnal, Kurukshetra, and Chandigarh at the far end.',
    cities: ['gurgaon', 'faridabad', 'chandigarh', 'kurukshetra', 'karnal', 'panipat', 'rohtak', 'sonipat', 'ambala'],
    delhi: ['gurgaon', 'faridabad', 'sonipat', 'rohtak', 'panipat', 'karnal', 'chandigarh'],
    extra: [{ name: 'Kurukshetra', slug: 'kurukshetra', km: 170, time: '3-3.5 hours', href: '/same-day-kurukshetra-from-delhi' }],
    guides: ['/same-day-kurukshetra-from-delhi', '/darshan-cab/kurukshetra', '/same-day-pinjore-morni-from-chandigarh', '/same-day-neemrana-from-gurgaon', '/bus-hire/gurgaon', '/tempo-traveller/gurgaon'],
    airports: ['gurgaon', 'faridabad', 'chandigarh'],
  },
  'himachal-pradesh': {
    name: 'Himachal Pradesh', image: '/images/sightseeing/Shimla/shimla_hero_section.jpg', imageNote: 'Shimla',
    blurb: 'Shimla, Manali and Dharamshala with their own city pages; Kasol, Dalhousie, Kasauli and McLeodganj as destinations; Spiti for the long expedition; and the Devi temples of Kangra and Una.',
    cities: ['shimla', 'manali', 'dharamshala', 'mcleodganj', 'kasol', 'dalhousie', 'kasauli', 'chail', 'kufri', 'bir-billing', 'spiti-valley', 'kaza'],
    delhi: ['shimla', 'manali', 'dharamshala', 'mcleodganj', 'kasol', 'dalhousie', 'kasauli', 'spiti-valley'],
    extra: [],
    guides: ['/himachal-grand-circuit-by-car', '/religious-tours/nau-devi-tour', '/tour-package/himachal-adventure-tour', '/tour-package/spiti-valley-expedition', '/tour-package/amritsar-dharamshala-dalhousie', '/darshan-cab/chintpurni', '/darshan-cab/naina-devi', '/bus-hire/shimla', '/bus-hire/manali', '/bus-hire/dharamshala'],
    airports: ['dharamshala', 'shimla', 'manali'],
  },
  'jammu-kashmir': {
    name: 'Jammu & Kashmir', image: '/images/sightseeing/Kashmir_Valley/Kashmir_Valley_hero_section.jpg', imageNote: 'The Kashmir valley',
    blurb: 'Katra for Vaishno Devi, Srinagar and the valley for the long road trip, with Jammu as the gateway; the drives are long and booked over days, not hours.',
    cities: ['srinagar', 'katra', 'jammu'],
    delhi: ['srinagar'],
    extra: [{ name: 'Katra (Vaishno Devi)', slug: 'katra', km: 630, time: '10-11 hours', href: '/round-trip/delhi-to-katra' }],
    guides: ['/kashmir-travel-guide', '/kashmir-road-trip-from-delhi', '/kashmir-trip-cost-from-delhi', '/family-trip-kashmir-from-delhi', '/honeymoon-kashmir-by-car', '/kashmir-in-september', '/kashmir-vs-ladakh', '/religious-tours/vaishno-devi-yatra', '/religious-tours/amarnath-yatra', '/tour-package/kashmir-tour', '/darshan-cab/katra', '/round-trip/chandigarh-to-katra', '/round-trip/jaipur-to-katra', '/round-trip/lucknow-to-katra'],
    airports: ['srinagar'],
  },
  'madhya-pradesh': {
    name: 'Madhya Pradesh', image: '/images/tempo/17_seater.jpg', imageNote: null,
    blurb: 'Gwalior is the gateway the site serves, with its own corridors on to Orchha, Khajuraho, Jhansi and Shivpuri; the fort city sits a long morning from Delhi and an hour and a half from Agra.',
    cities: ['gwalior', 'khajuraho', 'orchha', 'shivpuri'],
    delhi: [],
    extra: [{ name: 'Gwalior', slug: 'gwalior', km: 320, time: '5-6 hours', href: '/round-trip/delhi-to-gwalior' }],
    guides: ['/same-day-gwalior-from-agra', '/gwalior-to-khajuraho', '/gwalior-to-orchha', '/gwalior-to-jhansi', '/gwalior-to-shivpuri', '/gwalior-to-agra', '/bus-hire/gwalior', '/tempo-traveller/gwalior', '/force-urbania/gwalior'],
    airports: ['gwalior'],
  },
  'punjab': {
    name: 'Punjab', image: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg', imageNote: 'Amritsar',
    blurb: 'Amritsar and the Golden Temple, Wagah at the border, Chandigarh as the shared capital, and the road on through Jalandhar and Pathankot to the hills and to Katra.',
    cities: ['amritsar', 'chandigarh', 'ludhiana', 'jalandhar', 'pathankot'],
    delhi: ['amritsar', 'chandigarh', 'wagah-border'],
    extra: [],
    guides: ['/religious-tours/golden-temple-pilgrimage', '/tour-package/punjab-tour', '/same-day-wagah-border-from-amritsar', '/same-day-amritsar-from-chandigarh', '/darshan-cab/amritsar', '/chandigarh-airport-to-jalandhar-taxi', '/amritsar-airport-to-pathankot-taxi', '/amritsar-airport-to-jalandhar-taxi', '/bus-hire/amritsar', '/bus-hire/chandigarh'],
    airports: ['amritsar', 'chandigarh'],
  },
  'rajasthan': {
    name: 'Rajasthan', image: '/images/sightseeing/Jaipur/jaipur_hero_section.jpg', imageNote: 'Jaipur',
    blurb: 'Jaipur, Udaipur, Jodhpur, Jaisalmer, Bikaner, Ajmer-Pushkar and Mount Abu with their own pages, Ranthambore and Bharatpur for the parks, Neemrana and Alwar for the short runs, and Khatu Shyam and Salasar for the darshan days.',
    cities: ['jaipur', 'udaipur', 'jodhpur', 'jaisalmer', 'ajmer', 'pushkar', 'bikaner', 'mount-abu', 'ranthambore', 'bharatpur', 'alwar', 'neemrana'],
    delhi: ['jaipur', 'ajmer', 'pushkar', 'jodhpur', 'udaipur', 'jaisalmer'],
    extra: [{ name: 'Neemrana', slug: 'neemrana', km: 120, time: '2.5-3 hours', href: '/round-trip/delhi-to-neemrana' }, { name: 'Alwar', slug: 'alwar', km: 160, time: '3-4 hours', href: '/round-trip/delhi-to-alwar' }, { name: 'Bharatpur', slug: 'bharatpur', km: 220, time: '4-5 hours', href: '/round-trip/delhi-to-bharatpur' }, { name: 'Ranthambore', slug: 'ranthambore', km: 370, time: '7-9 hours', href: '/round-trip/delhi-to-ranthambore' }, { name: 'Bikaner', slug: 'bikaner', km: 445, time: '8-9 hours', href: '/round-trip/delhi-to-bikaner' }],
    guides: ['/rajasthan-grand-circuit-by-car', '/rajasthan-desert-circuit-tour', '/best-time-for-rajasthan-by-road', '/monsoon-in-rajasthan-by-car', '/rajasthan-trip-cost-budget', '/honeymoon-rajasthan-by-car', '/tour-package/rajasthan-tour-from-delhi', '/tour-package/golden-triangle-tour', '/darshan-cab/ajmer-pushkar', '/darshan-cab/khatu-shyam', '/darshan-cab/salasar', '/darshan-cab/nathdwara', '/bus-hire/jaipur', '/bus-hire/udaipur'],
    airports: ['jaipur', 'udaipur', 'jodhpur', 'jaisalmer', 'bikaner'],
  },
  'uttar-pradesh': {
    name: 'Uttar Pradesh', image: '/images/sightseeing/Agra/Agra_Hero_section.jpg', imageNote: 'Agra',
    blurb: 'Agra and Mathura-Vrindavan within a morning of Delhi, Lucknow, Ayodhya, Prayagraj and Varanasi down the Ganga, and the NCR towns of Noida, Ghaziabad, Greater Noida and Meerut that start inside the capital\'s traffic.',
    cities: ['agra', 'mathura', 'vrindavan', 'lucknow', 'ayodhya', 'varanasi', 'prayagraj', 'noida', 'ghaziabad', 'greater-noida', 'meerut', 'aligarh', 'bareilly', 'moradabad', 'kanpur'],
    delhi: ['agra', 'mathura', 'vrindavan', 'lucknow', 'ayodhya', 'varanasi', 'noida', 'ghaziabad', 'meerut', 'aligarh', 'bareilly', 'moradabad'],
    extra: [{ name: 'Kanpur', slug: 'kanpur', km: 480, time: '7-8 hours', href: '/round-trip/delhi-to-kanpur' }],
    guides: ['/uttar-pradesh-heritage-circuit-by-car', '/religious-tours/ayodhya-ram-mandir-yatra', '/religious-tours/kashi-vishwanath-darshan', '/religious-tours/mathura-vrindavan-barsana-tour', '/religious-tours/braj-84-kos-yatra', '/tour-package/varanasi-ayodhya-spiritual', '/tour-package/golden-triangle-tour', '/darshan-cab/ayodhya', '/darshan-cab/varanasi', '/darshan-cab/mathura-vrindavan', '/bus-hire/agra', '/bus-hire/lucknow', '/bus-hire/varanasi'],
    airports: ['agra', 'lucknow', 'varanasi', 'ayodhya', 'prayagraj', 'noida', 'ghaziabad', 'greater-noida', 'meerut', 'hindon', 'jewar'],
  },
  'uttarakhand': {
    name: 'Uttarakhand', image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg', imageNote: 'Rishikesh',
    blurb: 'Haridwar and Rishikesh on the Ganga, Dehradun and Mussoorie, Nainital and the lakes, Jim Corbett and Lansdowne, and the Char Dham yatra from the gateways; a hill-trained driver is the point of the booking.',
    cities: ['haridwar', 'rishikesh', 'dehradun', 'mussoorie', 'nainital', 'jim-corbett', 'lansdowne', 'kainchi-dham', 'auli', 'chopta'],
    delhi: ['haridwar', 'rishikesh', 'dehradun', 'mussoorie', 'nainital', 'jim-corbett', 'lansdowne'],
    extra: [],
    guides: ['/uttarakhand-hills-circuit-by-car', '/uttarakhand-spiritual-circuit-tour', '/uttarakhand-yatra-registration', '/chardham-yatra', '/religious-tours/char-dham-yatra', '/religious-tours/haridwar-rishikesh-ganga-darshan', '/religious-tours/hemkund-sahib-yatra', '/religious-tours/panchprayag-tour', '/tour-package/uttarakhand-spiritual-tour', '/darshan-cab/haridwar', '/darshan-cab/rishikesh', '/darshan-cab/kainchi-dham', '/bus-hire/haridwar', '/bus-hire/dehradun'],
    airports: ['dehradun', 'haridwar', 'rishikesh'],
  },
};

export const STATE_SLUGS = Object.keys(STATES);
export const STATE_NAMES = Object.fromEntries(STATE_SLUGS.map((k) => [k, STATES[k].name]));
export function getStateParams() { return STATE_SLUGS.map((state) => ({ state })); }

const labelOf = (href) => href.replace(/^\//, '').split('/').pop().split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const corridorHref = (slug) => ['/delhi-to-' + slug, '/distance/delhi-to-' + slug, '/round-trip/delhi-to-' + slug].find((h) => routeExists(h)) || null;

export function getStateData(stateSlug, mode = 'taxi-service') {
  const s = STATES[stateSlug];
  if (!s) return null;
  const pageSlug = mode === 'from-delhi' ? `cabs-from-delhi-to-${stateSlug}` : `taxi-service/${stateSlug}`;

  // Delhi corridors: the distance family's own record where it has one, else the extra list.
  const fromDelhi = [
    ...s.delhi.map((slug) => { const r = distanceRoutes[`delhi-to-${slug}`]; if (!r) return null; const km = r.distance?.km; if (!km) return null; return { name: r.destination || nameOf(slug), slug, km, time: r.duration, href: corridorHref(slug) }; }).filter(Boolean),
    ...s.extra.map((e) => ({ ...e, href: routeExists(e.href) ? e.href : corridorHref(e.slug) })),
  ].filter((d) => d.href).map((d) => ({ ...d, image: placeHero(d.slug), sedan: fareFor(d.km, 'sedan').amount, suv: fareFor(d.km, 'suv').amount, innova: fareFor(d.km, 'innova').amount })).sort((a, b) => a.km - b.km);

  const hubs = s.cities.map((slug) => ({ slug, name: nameOf(slug), href: routeExists(`/${slug}`) ? `/${slug}` : null, outstation: routeExists(`/outstation-cabs/${slug}`) ? `/outstation-cabs/${slug}` : null, cab: routeExists(`/cab-service/${slug}`) ? `/cab-service/${slug}` : null, image: placeHero(slug) })).filter((h) => h.href || h.outstation || h.cab).map((h) => ({ ...h, main: h.href || h.outstation || h.cab }));
  const gallery = [...hubs.filter((h) => h.image), ...s.cities.filter((c) => !hubs.find((h) => h.slug === c)).map((c) => ({ slug: c, name: nameOf(c), image: placeHero(c) })).filter((x) => x.image)].slice(0, 8).map((h) => ({ src: h.image, caption: h.name }));
  const within = [];
  for (const a of s.cities) for (const b of s.cities) { if (a !== b && routeExists(`/${a}-to-${b}`)) within.push({ href: `/${a}-to-${b}`, title: `${nameOf(a)} to ${nameOf(b)}` }); }
  const airports = s.airports.map((slug) => ({ slug, name: nameOf(slug), href: `/airport-service/${slug}` })).filter((a) => routeExists(a.href));
  const guides = s.guides.filter((g) => routeExists(g)).map((g) => ({ href: g, label: labelOf(g) }));
  const nearest = fromDelhi[0];
  const farthest = fromDelhi[fromDelhi.length - 1];
  const others = STATE_SLUGS.filter((x) => x !== stateSlug).map((x) => ({ slug: x, name: STATES[x].name, href: mode === 'from-delhi' ? `/cabs-from-delhi-to-${x}` : `/taxi-service/${x}` }));
  const twin = mode === 'from-delhi' ? { href: `/taxi-service/${stateSlug}`, label: `Taxi service across ${s.name}` } : { href: `/cabs-from-delhi-to-${stateSlug}`, label: `Cabs from Delhi to ${s.name}` };

  const intro = mode === 'from-delhi'
    ? `Cabs from Delhi to ${s.name}: ${fromDelhi.length} destinations with a corridor page, from ${nearest ? `${nearest.name} at ${nearest.km} km` : 'the nearest'} to ${farthest ? `${farthest.name} at ${farthest.km} km` : 'the farthest'}, every one priced from the published card: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.suv}/km for an SUV and ₹${PER_KM.innova}/km for an Innova Crysta on a ${OUTSTATION_MIN_KM} km minimum, so the shortest run${nearest ? ` (${nearest.name}) is ${rupees(nearest.sedan)} in a sedan one way` : ''}. A car is billed one way for a one-way drop; a round trip is two one-way fares; a group vehicle is billed both ways. State entry tax, tolls and parking are at actual. ${s.blurb}`
    : `Taxi service across ${s.name}: ${hubs.length} cities with their own pages, ${within.length} corridors between them, ${airports.length} airport transfer pages, and ${fromDelhi.length} routes in from Delhi, all on one rate card: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.suv}/km for an SUV, ₹${PER_KM.innova}/km for an Innova Crysta, ${OUTSTATION_MIN_KM} km a day minimum outstation, and the published local package inside a city. ${s.blurb}`;

  const faqs = [
    ...(mode === 'from-delhi' ? [
      { question: `How much is a cab from Delhi to ${s.name}?`, answer: `It depends on the destination's distance: ${fromDelhi.slice(0, 5).map((d) => `${d.name} ${d.km} km, ${rupees(d.sedan)} in a sedan one way`).join('; ')}${fromDelhi.length > 5 ? '; and so on down the table' : ''}. The rate is ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.suv}/km for an SUV and ₹${PER_KM.innova}/km for an Innova Crysta, with a ${OUTSTATION_MIN_KM} km minimum per day; a round trip is two one-way fares. Fuel and the driver are included; state tax, tolls and parking at actual.` },
      { question: `Is a one-way cab from Delhi to ${s.name} available?`, answer: `Yes, for a sedan, an SUV or an Innova: you pay the one-way fare for the distance driven, with the ${OUTSTATION_MIN_KM} km minimum. A tempo traveller or a bus is billed both ways on a one-way booking because the vehicle returns empty.` },
    ] : [
      { question: `Which cities in ${s.name} does Triveni Cabs serve?`, answer: `${hubs.map((h) => h.name).join(', ')}, each with its own page for local hire, outstation and airport transfers${airports.length ? ` (${airports.map((a) => a.name).join(', ')} have airport pages)` : ''}, and the corridors between them with the distance and the fare for every vehicle.` },
      { question: `What is the taxi fare per km in ${s.name}?`, answer: `The same card as everywhere on this site: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga, ₹${PER_KM.suv}/km for an SUV and ₹${PER_KM.innova}/km for an Innova Crysta, with a ${OUTSTATION_MIN_KM} km a day minimum outstation; inside a city the published local package applies. Tempo travellers and coaches are on the group card by seat count.` },
    ]),
    { question: `Is state entry tax charged for ${s.name}?`, answer: 'Interstate taxi permits and entry taxes, tolls and parking are at actual and itemised on the quote; nothing is marked up. Fuel, the driver and AC are in the per-km rate.' },
    { question: `Can I hire a group vehicle for ${s.name}?`, answer: `Yes. Tempo travellers (12 to 26 seats) and coaches (22 to 56 seats) are priced from the group card by seat count and billed both ways on every booking; the city pages${guides.find((g) => g.href.startsWith('/bus-hire/')) ? ' and the bus-hire pages' : ''} carry the bands.` },
    { question: `How is a multi-day trip in ${s.name} billed?`, answer: `By the day: the distance driven at the per-km rate with the ${OUTSTATION_MIN_KM} km minimum applied to each day, the driver's night allowance at actual, and the same car and driver throughout. The circuit guides${guides.length ? ` (${guides.slice(0, 3).map((g) => g.label).join(', ')})` : ''} set out the days.` },
  ];

  const title = mode === 'from-delhi'
    ? tightenTitle(`Cabs from Delhi to ${s.name} ₹${PER_KM.sedan}/km | ${fromDelhi.length} Routes`)
    : tightenTitle(`Taxi Service in ${s.name} ₹${PER_KM.sedan}/km | ${hubs.length} Cities`);
  const description = mode === 'from-delhi'
    ? tightenDescription(`Cabs from Delhi to ${s.name}: ${fromDelhi.slice(0, 4).map((d) => `${d.name} ${d.km} km`).join(', ')} and more, sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.suv}/km, ${OUTSTATION_MIN_KM} km minimum; fuel and driver included, state tax at actual. Call 7668570551.`)
    : tightenDescription(`Taxi service across ${s.name}: ${hubs.slice(0, 5).map((h) => h.name).join(', ')}; sedan ₹${PER_KM.sedan}/km, SUV ₹${PER_KM.suv}/km, ${OUTSTATION_MIN_KM} km a day minimum outstation, local packages in every city. Call 7668570551.`);

  const image = s.image && !/\/images\/tempo\//.test(s.image) ? s.image : (gallery[0]?.src || SITE_HERO);
  return { ...s, image, gallery, stateSlug, mode, pageSlug, fromDelhi, hubs, within, airports, guides, nearest, farthest, others, twin, intro, faqs, meta: { title, description, keywords: mode === 'from-delhi' ? `delhi to ${s.name.toLowerCase()} cab, delhi to ${s.name.toLowerCase()} taxi, cab from delhi to ${s.name.toLowerCase()}, one way cab delhi to ${s.name.toLowerCase()}, delhi to ${s.name.toLowerCase()} taxi fare` : `taxi service ${s.name.toLowerCase()}, taxi in ${s.name.toLowerCase()}, cab service ${s.name.toLowerCase()}, ${s.name.toLowerCase()} taxi fare per km, outstation cab ${s.name.toLowerCase()}` } };
}

export function buildStateMetadata(stateSlug, mode) {
  const d = getStateData(stateSlug, mode);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = d.mode === 'from-delhi' ? `Cabs from Delhi to ${d.name} — Fare per km, Every Route | Triveni Cabs™` : `Taxi Service in ${d.name} — Every City, One Rate Card | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildStateJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = d.mode === 'from-delhi' ? `Cabs from Delhi to ${d.name}` : `Taxi Service in ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to book ${d.mode === 'from-delhi' ? `a cab from Delhi to ${d.name}` : `a taxi in ${d.name}`}`,
    description: 'Four steps from enquiry to pickup.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Share the trip', text: 'Call 7668570551 or WhatsApp the date, the pickup, the destination and the number of passengers.' },
      { name: 'Get the quote', text: `The fare is the published per-km rate on the distance (₹${PER_KM.sedan}/km sedan, ₹${PER_KM.suv}/km SUV, ₹${PER_KM.innova}/km Innova) with the ${OUTSTATION_MIN_KM} km minimum; state tax, tolls and parking are listed separately.` },
      { name: 'Confirm', text: 'Approve the written quote; the car and driver are assigned and the driver\'s details shared before travel.' },
      { name: 'Travel', text: 'Pickup at the agreed point and time, one driver for the whole trip.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the routes, the cities and the fare per km`, description: d.meta.description, image: d.image, datePublished: '2026-12-13', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Outstation Cabs', item: `${SITE_URL}/outstation-cabs` },
        { '@type': 'ListItem', position: 3, name, item: url },
      ] },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Outstation taxi service', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: { '@type': 'State', name: d.name },
        offers: { '@type': 'AggregateOffer', url, priceCurrency: 'INR', lowPrice: String(PER_KM.sedan), highPrice: String(PER_KM.innova), offerCount: 3,
          offers: [['Sedan', PER_KM.sedan], ['SUV', PER_KM.suv], ['Innova Crysta', PER_KM.innova]].map(([n, p]) => ({ '@type': 'Offer', name: `${n} per km`, priceCurrency: 'INR', price: String(p), priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' } })) },
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#routes`, name: d.mode === 'from-delhi' ? `Routes from Delhi into ${d.name}` : `Cities served in ${d.name}`, itemListElement: (d.mode === 'from-delhi' ? d.fromDelhi.map((r) => ({ name: `Delhi to ${r.name}`, href: r.href })) : d.hubs.map((h) => ({ name: h.name, href: h.main }))).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: `${SITE_URL}${x.href}` })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article,
    ],
  };
}
