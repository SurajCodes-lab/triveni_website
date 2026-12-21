// One-way cab by city (new-pages list, phase 7, 20 December 2026):
// /one-way-cab/{city} for nineteen cities in phase 7 and thirteen more in phase 8. The site had the one-way route pages (/one-way-cab/delhi-to-agra and
// the rest) and the national hub, but no page for "one way cab from jaipur": every
// drop out of one city on one page. The set is every corridor the site has built
// out of the city, read two ways: the one-way family's own records
// (oneWayCabData.js) and the root corridor pages (/{city}-to-{x}), merged by
// destination. The distance is the record's or the corridor datasets'; the fare
// is fareFor() on that distance for the sedan, the Ertiga and the Innova
// Crysta, one way, with the engine's own rule that a run under 100 km is quoted
// on the half-day package. Nothing is typed here.
import knownRoutes from '@/generated/known-routes.json';
import { oneWayRoutes } from './oneWayCabData';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { resolveRouteMetrics } from './routeMetrics';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { placeHero, placeGallery } from './placeImages';
import { getLocalTaxiCity } from './localTaxiCityData';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const ONE_WAY_CITY_SLUGS = ['agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur',
  // phase 8 (21 December 2026)
  'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];
const titleCase = (s) => String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const CARS = [
  { key: 'sedan', name: 'Sedan (Dzire)', seats: '4 + driver', image: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'Ertiga', seats: '6 + driver', image: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'Innova Crysta', seats: '7 + driver', image: '/images/car/innova_crysta.jpg' },
];
const faresFor = (km) => Object.fromEntries(CARS.map((c) => [c.key, fareFor(km, c.key)]));

export function isOneWayCity(slug) { return ONE_WAY_CITY_SLUGS.includes(slug); }
export function getOneWayCityParams() { return ONE_WAY_CITY_SLUGS.map((route) => ({ route })); }
export function getOneWayCities() { return ONE_WAY_CITY_SLUGS.map((s) => { const c = resolveTempoSeaterCity(s); return c ? { slug: s, name: c.name || c.displayName, href: `/one-way-cab/${s}` } : null; }).filter(Boolean); }

export function getOneWayCityData(citySlug) {
  if (!isOneWayCity(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const name = city.name || city.displayName;
  const localTaxi = getLocalTaxiCity(citySlug);
  const includedKm = LOCAL_PACKAGE.includedKm;

  // The one-way family's own records out of this city.
  const byDest = new Map();
  for (const [slug, r] of Object.entries(oneWayRoutes)) {
    if (slugify(r.from) !== citySlug) continue;
    const km = Number(r.distanceNum) || parseInt(String(r.distance || ''), 10) || null;
    byDest.set(slugify(r.to), { href: `/one-way-cab/${slug}`, oneWayHref: `/one-way-cab/${slug}`, name: r.to, slug: slugify(r.to), km, duration: r.time || null, highway: r.highway || null, stops: Array.isArray(r.popularStops) ? r.popularStops.slice(0, 3) : [] });
  }
  // The root corridor pages, which carry the one-way booking for every car.
  for (const p of knownRoutes) {
    if (!new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p)) continue;
    const destSlug = p.slice(citySlug.length + 5);
    const destName = titleCase(destSlug);
    const m = resolveRouteMetrics({ slug: p.slice(1), origin: name, destination: destName }) || {};
    const km = parseInt(String(m.distance || ''), 10);
    const have = byDest.get(destSlug);
    if (have) { have.corridorHref = p; if (!have.km && Number.isFinite(km)) have.km = km; if (!have.duration && m.duration) have.duration = m.duration; continue; }
    byDest.set(destSlug, { href: p, corridorHref: p, name: destName, slug: destSlug, km: Number.isFinite(km) ? km : null, duration: m.duration || null, highway: null, stops: [] });
  }
  const routes = [...byDest.values()]
    .filter((r) => routeExists(r.href))
    .map((r) => ({ ...r, fares: r.km ? faresFor(r.km) : null, image: placeHero(r.name) || placeHero(r.slug) }))
    .sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9));
  const priced = routes.filter((r) => r.fares);
  const nearest = priced[0] || null;
  const farthest = priced[priced.length - 1] || null;
  const inbound = Object.entries(oneWayRoutes).filter(([, r]) => slugify(r.to) === citySlug).map(([slug, r]) => ({ href: `/one-way-cab/${slug}`, label: `${r.from} to ${name}`, note: r.distance || undefined })).filter((x) => routeExists(x.href));

  const pickupAreas = (city.pickupAreas && city.pickupAreas.length ? city.pickupAreas : localTaxi?.coverageAreas || []).slice(0, 14);
  const cityPhoto = placeHero(name) || placeHero(citySlug);
  const image = cityPhoto || CARS[0].image;
  const gallery = cityPhoto ? placeGallery(name, 8) : [];
  const links = [
    { href: '/one-way-cab', label: 'Every one-way route', note: 'the hub' },
    { href: `/${citySlug}`, label: `Cabs in ${name}`, note: 'the city hub' },
    { href: `/round-trip/${citySlug}`, label: `Round trips from ${name}`, note: 'out and back' },
    { href: `/outstation-cabs/${citySlug}`, label: `Outstation from ${name}`, note: 'round trips too' },
    { href: `/taxi-fare/${citySlug}`, label: `${name} taxi fares`, note: 'the card' },
    { href: `/local-taxi/${citySlug}`, label: `Local taxi in ${name}`, note: 'by the hour' },
    { href: `/dzire-hire/${citySlug}`, label: `Dzire hire in ${name}`, note: `₹${PER_KM.sedan}/km` },
    { href: `/ertiga-hire/${citySlug}`, label: `Ertiga hire in ${name}`, note: `₹${PER_KM.ertiga}/km` },
    { href: `/innova-crysta-hire/${citySlug}`, label: `Innova Crysta hire in ${name}`, note: `₹${PER_KM.innova}/km` },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${name}`, note: 'billed both ways' },
    { href: '/one-way-drop-charges-explained', label: 'How one-way drops are charged', note: 'the guide' },
    { href: '/one-way-vs-round-trip-cab', label: 'One way or round trip', note: 'the comparison' },
  ].filter((l) => routeExists(l.href));
  const others = getOneWayCities().filter((c) => c.slug !== citySlug);

  const sedanDay = fareFor(OUTSTATION_MIN_KM, 'sedan').amount;
  const intro = `A one-way cab from ${name} is billed on the one-way distance alone, with the ${OUTSTATION_MIN_KM} km a day minimum applied once: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga, ₹${PER_KM.innova}/km for an Innova Crysta, and no return fare, because the return is dispatch's problem and not yours. ${nearest ? `${name} to ${nearest.name} at ${nearest.km} km is ${rupees(nearest.fares.sedan.amount)} in a sedan${nearest.fares.sedan.localPackage ? ' on the half-day package, which the engine uses under 100 km' : ''}; ` : ''}${farthest && farthest !== nearest ? `${name} to ${farthest.name} at ${farthest.km} km is ${rupees(farthest.fares.sedan.amount)}. ` : ''}${routes.length} corridors out of ${name} are below, each with the distance the site records and the one-way fare for the three cars. Fuel, the driver and AC are in every fare; tolls, parking and state taxes are at actual.`;
  const lead = [`${routes.length} one-way routes out of ${name}`, `sedan ₹${PER_KM.sedan}/km, no return fare`, nearest ? `${nearest.name} ${rupees(nearest.fares.sedan.amount)}` : `${OUTSTATION_MIN_KM} km a day minimum`, 'fuel, driver and AC included'].join(' · ');

  const faqs = [
    { question: `How much is a one-way cab from ${name}?`, answer: `₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga and ₹${PER_KM.innova}/km for an Innova Crysta on the one-way distance, with the ${OUTSTATION_MIN_KM} km minimum applied once; so any drop up to ${OUTSTATION_MIN_KM} km is ${rupees(sedanDay)} in a sedan and a longer one is the distance times the rate. ${nearest ? `${name} to ${nearest.name} (${nearest.km} km) is ${rupees(nearest.fares.sedan.amount)}, ${rupees(nearest.fares.ertiga.amount)} and ${rupees(nearest.fares.innova.amount)}.` : ''} Tolls and parking are at actual.` },
    { question: 'Do I pay for the return journey?', answer: `No. A one-way cab in a car is billed on the one-way distance with the ${OUTSTATION_MIN_KM} km minimum applied once; the return is dispatch's to fill. A round trip on the same corridor is two one-way fares. Group vehicles are the exception: a tempo traveller or a bus is billed both ways because the vehicle comes back empty, from ₹${rateFrom('deluxe', 12)}/km for a 12-seater.` },
    { question: `What about a short drop, under 100 km from ${name}?`, answer: `Under 100 km the engine quotes the half-day package instead of the outstation minimum: ${rupees(LOCAL_PACKAGE.base.sedan)} for a sedan for 4 hours and ${includedKm} km, with the distance beyond ${includedKm} km at ₹${PER_KM.sedan}/km, and never more than the outstation figure would have been. The table marks those runs.` },
    { question: `Can the one-way cab pick up anywhere in ${name}?`, answer: pickupAreas.length ? `Yes: ${pickupAreas.slice(0, 6).join(', ')} and the rest of the city, the railway station and the airport where there is one. The driver's name and number are shared before the pickup.` : `Yes: a home, a hotel, the railway station or the airport, at the time you fix. The driver's name and number are shared before the pickup.` },
    { question: 'Can I stop on the way, or add a second drop?', answer: 'A stop for a meal or a photograph costs nothing; a detour or a second drop adds the kilometres it adds, at the per-km rate, and goes on the written fare before the day. Tell dispatch the plan when you book.' },
    { question: 'What is included in the one-way fare?', answer: 'The car, fuel, the driver and AC. At actual, and listed on the written fare: tolls, parking, state entry taxes where a border is crossed, and the driver\'s night allowance where a drop ends after a night on the road. No booking fee, no surge.' },
    ...(inbound.length ? [{ question: `Is there a one-way cab into ${name} as well?`, answer: `Yes. ${inbound.slice(0, 4).map((x) => x.label).join(', ')}${inbound.length > 4 ? ` and ${inbound.length - 4} more` : ''} have their own pages, priced the same way on the distance into ${name}.` }] : []),
  ];

  const title = tightenTitle(`One Way Cab from ${name} | ${routes.length} Routes, Sedan ₹${PER_KM.sedan}/km`);
  const description = tightenDescription(`One-way cab from ${name}: ${routes.length} routes billed on the one-way distance, no return fare. Sedan ₹${PER_KM.sedan}/km, Ertiga ₹${PER_KM.ertiga}/km, Innova Crysta ₹${PER_KM.innova}/km${nearest ? `; ${name} to ${nearest.name} ${rupees(nearest.fares.sedan.amount)}` : ''}. Call 7668570551.`);
  return { citySlug, city, name, state: city.state, routes, priced, nearest, farthest, inbound, pickupAreas, image, hasCityPhoto: !!cityPhoto, gallery, links, others, cars: CARS, includedKm, sedanDay, intro, lead, faqs, pageSlug: `one-way-cab/${citySlug}`, meta: { title, description, keywords: `one way cab ${name.toLowerCase()}, one way taxi from ${name.toLowerCase()}, ${name.toLowerCase()} one way cab fare, one side cab ${name.toLowerCase()}, drop taxi ${name.toLowerCase()}, one way cab booking ${name.toLowerCase()}` } };
}

export function buildOneWayCityMetadata(citySlug) {
  const d = getOneWayCityData(citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `One Way Cab from ${d.name} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildOneWayCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `One Way Cab from ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to book a one-way cab from ${d.name}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say where to', text: `Call 7668570551 or WhatsApp the pickup point in ${d.name}, the destination, the date and the time.` },
      { name: 'Get the fare in writing', text: `The one-way distance at ₹${PER_KM.sedan}, ₹${PER_KM.ertiga} or ₹${PER_KM.innova} per km with the ${OUTSTATION_MIN_KM} km minimum applied once; tolls and parking listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'The drop', text: 'The car reports at the agreed point, drives you to the door at the other end, and that is the whole bill.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: every route, the distance and the one-way fare`, description: d.meta.description, image: d.image, datePublished: '2026-12-20', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'One Way Cab', item: `${SITE_URL}/one-way-cab` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'One-way intercity cab', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.name }, ...(d.state ? [{ '@type': 'State', name: d.state }] : [])],
        offers: d.cars.map((c) => ({ '@type': 'Offer', url, name: `${c.name}, one way from ${d.name}`, priceCurrency: 'INR', price: String(PER_KM[c.key]), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PER_KM[c.key]), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km, one way' } })),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      ...(d.routes.length ? [{ '@type': 'ItemList', '@id': `${url}#routes`, name: `One-way routes from ${d.name}`, itemListElement: d.routes.slice(0, 20).map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} to ${r.name}`, url: `${SITE_URL}${r.href}` })) }] : []),
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
