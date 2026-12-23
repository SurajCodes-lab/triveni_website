// Hourly cab rental by NCR city (new-pages list, phase 6, 19 December 2026):
// /hourly-cab-rental-{delhi|faridabad|ghaziabad|greater-noida|gurgaon|noida}.
// The site sold the hourly packages nationally (/4hr-40km-local-cab,
// /half-day-cab-rental, /full-day-cab-rental, /airport-city-tour-combo) and
// inside each /local-taxi/{city} page; this is the page a search for "hourly
// cab in gurgaon" wants, one city at a time. The only figures typed anywhere are
// the engine's: the 4 hr / 40 km package is LOCAL_PACKAGE from pricing.js, the
// extra kilometre is PER_KM, the airport legs are fareFor() on the distances the
// NCR locality records hold. The 8 hr / 80 km and 12 hr / 120 km packages are
// linked to their own pages and quoted in writing; pricing.js does not carry
// them, so this page does not type them.
import knownRoutes from '@/generated/known-routes.json';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { getLocalTaxiCity } from './localTaxiCityData';
import { getNcrLocality } from './ncrLocalityData';
import { rentalPackageData } from './rentalPackageData';
import { placeHero, placeGallery } from './placeImages';
import { resolveRouteMetrics } from './routeMetrics';
import { getLandmarkData, LANDMARK_SLUGS } from './landmarkTaxiData';
import { LOCALITIES } from './localityTaxiData';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const HOURLY_CITIES = [
  { slug: 'delhi', name: 'Delhi', state: 'Delhi' },
  { slug: 'faridabad', name: 'Faridabad', state: 'Haryana' },
  { slug: 'ghaziabad', name: 'Ghaziabad', state: 'Uttar Pradesh' },
  { slug: 'greater-noida', name: 'Greater Noida', state: 'Uttar Pradesh' },
  { slug: 'gurgaon', name: 'Gurgaon', state: 'Haryana' },
  { slug: 'noida', name: 'Noida', state: 'Uttar Pradesh' },
];
export const HOURLY_SLUGS = HOURLY_CITIES.map((c) => `hourly-cab-rental-${c.slug}`);

const VEHICLES = [
  { key: 'sedan', name: 'Sedan (Dzire)', seats: '4 + driver', image: '/images/car/swift_dzire.jpg', href: '/vehicles/swift-dzire' },
  { key: 'ertiga', name: 'Ertiga', seats: '6 + driver', image: '/images/car/ertiga.jpg', href: '/vehicles/ertiga' },
  { key: 'innova', name: 'Innova Crysta', seats: '7 + driver', image: '/images/car/innova_crysta.jpg', href: '/vehicles/innova-crysta' },
  { key: 'tempo', name: '12-seater Tempo Traveller', seats: '12 + driver', image: '/images/tempo/12_seater.jpg', href: '/12-seater-tempo-traveller' },
];
const titleCase = (s) => String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const intKm = (s) => { const m = String(s || '').match(/^(\d+)\s*km$/); return m ? parseInt(m[1], 10) : null; };

export function getHourlyParams() { return HOURLY_CITIES.map((c) => ({ city: c.slug })); }

// Phase 11 (23 December 2026): a locality is an hourly page for a neighbourhood,
// at /local-taxi/{locality}. Its legs and pickup areas come from its own NCR
// record where it has one, otherwise from the city it sits in (said on the page).
const localityAsCity = (slug) => { const l = LOCALITIES[slug]; return l ? { slug, name: l.name, state: l.state, kind: 'locality', about: l.about, parent: l.parent, parentName: l.parentName, ncrKey: l.ncr, borrows: l.borrows || null } : null; };

export function getHourlyData(citySlug) {
  const c = HOURLY_CITIES.find((x) => x.slug === citySlug) || localityAsCity(citySlug);
  if (!c) return null;
  const isLoc = c.kind === 'locality';
  const corridorSlug = isLoc ? c.parent : citySlug;
  const local = getLocalTaxiCity(isLoc ? c.parent : citySlug);
  const ncr = getNcrLocality(isLoc ? (c.ncrKey || c.parent) : citySlug);
  const half = rentalPackageData.find((p) => p.slug === 'half-day-cab-rental') || {};
  const full = rentalPackageData.find((p) => p.slug === 'full-day-cab-rental') || {};
  const combo = rentalPackageData.find((p) => p.slug === 'airport-city-tour-combo') || {};
  const includedKm = LOCAL_PACKAGE.includedKm;

  const vehicles = VEHICLES.map((v) => ({ ...v, half: LOCAL_PACKAGE.base[v.key], perKm: PER_KM[v.key], day: fareFor(OUTSTATION_MIN_KM, v.key).amount, href: routeExists(v.href) ? v.href : null }));
  const sedan = vehicles[0];

  // Where a half day goes: the locality's landmarks, the local-taxi record's
  // popular places and, in Delhi, the five landmark taxi pages with photographs.
  const landmarks = (ncr?.landmarks || []).slice(0, 8);
  const places = (local?.popularLocations || []).slice(0, 10);
  const landmarkPages = LANDMARK_SLUGS.filter((s) => s.startsWith(`${corridorSlug}-to-`)).map((s) => getLandmarkData(s)).filter(Boolean).map((d) => ({ href: `/${d.slug}`, title: `${d.city} to ${d.landmark}`, image: d.image, landmarkPhoto: d.landmarkPhoto, price: rupees(d.sedan.amount), meta: d.km != null ? `${d.km} km` : 'in the city' }));
  // A locality without its own NCR record shows no borrowed pickup areas.
  const pickupAreas = (isLoc && !ncr ? [] : (ncr?.pickupAreas || local?.coverageAreas || [])).slice(0, 14);
  const tips = local?.localTips && !/₹|\bRs\b/.test(local.localTips) ? local.localTips : null;

  // Airport, station and expressway legs the locality record measures, priced by the engine.
  const legs = (ncr?.connectivity || []).map((x) => { const km = intKm(x.distance); return { label: x.label, distance: x.distance, time: x.time, km, fares: km != null ? { sedan: fareFor(km, 'sedan').amount, ertiga: fareFor(km, 'ertiga').amount, innova: fareFor(km, 'innova').amount } : null }; });
  const airportLeg = legs.find((l) => /airport|igi/i.test(l.label) && l.fares);

  // Day trips out of the city: the corridors the site has built, the nearest first.
  const corridors = knownRoutes
    .filter((p) => new RegExp(`^/${corridorSlug}-to-[a-z-]+$`).test(p))
    .map((p) => { const dest = titleCase(p.slice(corridorSlug.length + 5)); const m = resolveRouteMetrics({ slug: p.slice(1), origin: isLoc ? c.parentName : c.name, destination: dest }) || {}; const km = parseInt(String(m.distance || ''), 10); return { href: p, name: dest, km: Number.isFinite(km) ? km : null, duration: m.duration || null, fare: Number.isFinite(km) ? fareFor(km, 'sedan').amount : null, image: placeHero(dest) }; })
    .sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9))
    .slice(0, 8);

  const photoName = isLoc ? c.parentName : c.name;
  const image = placeHero(photoName) || '/images/car/innova_crysta.jpg';
  const hasCityPhoto = !!placeHero(photoName);
  const gallery = hasCityPhoto ? placeGallery(photoName, 8) : [];
  const links = [
    ...(isLoc ? [{ href: `/local-taxi/${c.parent}`, label: `Local taxi in ${c.parentName}`, note: 'the city page' }, { href: `/hourly-cab-rental-${c.parent}`, label: `Hourly cab in ${c.parentName}`, note: 'by the hour' }, { href: `/${c.parent}`, label: `Cabs in ${c.parentName}`, note: 'the hub' }] : []),
    { href: `/local-taxi/${citySlug}`, label: `Local taxi in ${c.name}`, note: 'the city page' },
    { href: `/${citySlug}`, label: `Cabs in ${c.name}`, note: 'the hub' },
    { href: `/dzire-hire/${citySlug}`, label: `Dzire hire in ${c.name}`, note: 'the sedan' },
    { href: `/ertiga-hire/${citySlug}`, label: `Ertiga hire in ${c.name}`, note: 'seven seats' },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${c.name}`, note: 'groups' },
    { href: `/corporate-transportation-service/${citySlug}`, label: `Corporate cabs in ${c.name}`, note: 'monthly' },
    { href: `/monthly-car-rental-${citySlug}`, label: `Monthly car rental in ${c.name}`, note: 'by the month' },
    { href: `/airport-service/${citySlug}`, label: `Airport taxi, ${c.name}`, note: 'IGI and Jewar' },
  ].filter((l) => routeExists(l.href));
  const otherCities = isLoc ? Object.entries(LOCALITIES).filter(([s2]) => s2 !== citySlug).map(([s2, l]) => ({ href: `/local-taxi/${s2}`, label: l.name })) : HOURLY_CITIES.filter((x) => x.slug !== citySlug).map((x) => ({ href: `/hourly-cab-rental-${x.slug}`, label: x.name }));

  const packages = [
    { key: 'half', name: `4 hours / ${includedKm} km`, title: 'Half day', priced: true, href: routeExists('/4hr-40km-local-cab') ? '/4hr-40km-local-cab' : '/half-day-cab-rental', text: `One car and one driver for the morning or the afternoon, waiting at every stop. ${rupees(sedan.half)} for a sedan; the other vehicles below. Kilometres beyond ${includedKm} at the per-km rate.`, inclusions: half.inclusions || [], exclusions: half.exclusions || [] },
    { key: 'full', name: '8 hours / 80 km', title: 'Full day', priced: false, href: '/full-day-cab-rental', text: 'The whole working day with the same car: sightseeing across the city, a wedding day, a run of meetings. Quoted in writing for the vehicle you pick; the package page carries the detail.', inclusions: full.inclusions || [], exclusions: full.exclusions || [] },
    { key: 'combo', name: '12 hours / 120 km', title: 'Airport and city', priced: false, href: '/airport-city-tour-combo', text: 'The arrival-day package: a name board at IGI, then the city in the same car. Quoted in writing; the package page carries the detail.', inclusions: combo.inclusions || [], exclusions: combo.exclusions || [] },
    { key: 'day', name: `${OUTSTATION_MIN_KM} km / a day`, title: `A day out of ${c.name}`, priced: true, href: routeExists(`/outstation-cabs/${citySlug}`) ? `/outstation-cabs/${citySlug}` : '/outstation-cabs', text: `Agra, Jaipur, Haridwar or the hills: an outstation day is ₹${PER_KM.sedan}/km on a ${OUTSTATION_MIN_KM} km minimum, ${rupees(sedan.day)} for a sedan, the distance driven beyond that at the same rate.`, inclusions: [], exclusions: [] },
  ];

  const whereNote = isLoc ? `${c.about} ${c.borrows ? `The airport and station legs below are the ones the site records for ${c.borrows}, which ${c.name} is part of; ` : ncr ? 'The airport and station legs below are the ones the site records for the locality; ' : `There is no measured leg for ${c.name} on this site yet, so the airport and station runs are quoted in writing; `}the packages are the card's. ` : '';
  const intro = `${whereNote}A local taxi in ${c.name} is one car and one driver kept for you by the hour: the 4 hour / ${includedKm} km half day is ${rupees(sedan.half)} for a sedan, ${rupees(vehicles[1].half)} for an Ertiga, ${rupees(vehicles[2].half)} for an Innova Crysta and ${rupees(vehicles[3].half)} for a 12-seater tempo traveller, with distance beyond ${includedKm} km at ₹${PER_KM.sedan}, ₹${PER_KM.ertiga}, ₹${PER_KM.innova} and ₹${PER_KM.tempo} a kilometre. The 8 hour / 80 km and 12 hour / 120 km packages are quoted in writing for the vehicle you choose. Fuel, the driver and AC are in every package; tolls and parking at actual.`;
  const lead = [`${rupees(sedan.half)} for 4 hr / ${includedKm} km in a sedan`, 'the driver waits at every stop', `extra km at ₹${PER_KM.sedan}`, `pickup anywhere in ${c.name}`].join(' · ');

  const faqs = [
    { question: `What does an hourly cab cost in ${c.name}?`, answer: `The 4 hour / ${includedKm} km package is ${rupees(sedan.half)} for a sedan, ${rupees(vehicles[1].half)} for an Ertiga, ${rupees(vehicles[2].half)} for an Innova Crysta and ${rupees(vehicles[3].half)} for a 12-seater tempo traveller. Fuel, the driver and AC are included; tolls and parking are at actual. The 8 hour / 80 km and the 12 hour / 120 km packages are quoted in writing for the vehicle you pick.` },
    { question: 'What happens when I go over the hours or the kilometres?', answer: `Kilometres beyond the package are added at the per-km rate: ₹${PER_KM.sedan} for a sedan, ₹${PER_KM.ertiga} for an Ertiga, ₹${PER_KM.innova} for an Innova Crysta. Hours beyond it are quoted on the written fare before the day, so the figure is agreed before the car reports; nothing is added at the end that was not on the quote.` },
    airportLeg
      ? { question: `How much is a cab from ${c.name} to ${airportLeg.label}?`, answer: `${airportLeg.label} is ${airportLeg.distance} from ${c.name}${airportLeg.time ? `, ${airportLeg.time}` : ''}. Under the 100 km line it is priced on the half-day package: ${rupees(airportLeg.fares.sedan)} for a sedan, ${rupees(airportLeg.fares.ertiga)} for an Ertiga, ${rupees(airportLeg.fares.innova)} for an Innova Crysta, with the distance beyond ${includedKm} km at the per-km rate. A drop with no waiting is the same figure; the package is the floor.` }
      : { question: `Can the hourly cab do an airport run from ${c.name}?`, answer: `Yes. An airport drop or pickup inside the NCR is priced on the same half-day package, ${rupees(sedan.half)} for a sedan, with the distance beyond ${includedKm} km at ₹${PER_KM.sedan}/km. For an arrival followed by sightseeing, the 12 hour / 120 km airport-and-city package is the one built for it.` },
    { question: 'Does the driver wait, and do multiple stops cost extra?', answer: `The driver waits at every stop; waiting inside the package hours is part of the fare. Stops are not counted, only the hours and the kilometres, so a morning of errands with six stops costs the same as one with two.` },
    { question: `Where in ${c.name} can the car pick up?`, answer: pickupAreas.length ? `Anywhere in ${c.name}: ${pickupAreas.slice(0, 6).join(', ')} and the rest of the city. The driver's name and number are shared before the pickup, and the car reports at the time you fix.` : `Anywhere in ${c.name}, at the time you fix when you book. The driver's name and number are shared before the pickup.` },
    { question: 'Is an hourly cab cheaper than app rides for a day of errands?', answer: `For a half day with several stops it usually is: one car at ${rupees(sedan.half)} for 4 hours and ${includedKm} km, no re-booking at each stop, no surge and no waiting for a car to accept. For a single short hop an app ride is cheaper; the package earns its keep when the day has stops.` },
    { question: `Can I book the hourly cab in ${c.name} for the same day?`, answer: 'Yes, subject to a car being free; a few hours\' notice is usually enough inside the NCR. Dispatch answers around the clock on 7668570551 and on WhatsApp, and the fare is confirmed in writing before the car is assigned.' },
  ];

  const title = tightenTitle(isLoc ? `Local Taxi in ${c.name} | ${rupees(sedan.half)} for 4 Hr / ${includedKm} Km` : `Hourly Cab Rental in ${c.name} | ${rupees(sedan.half)} for 4 Hr / ${includedKm} Km`);
  const description = tightenDescription(`${isLoc ? 'Local taxi' : 'Hourly cab'} in ${c.name}: 4 hr / ${includedKm} km from ${rupees(sedan.half)} (sedan), ${rupees(vehicles[2].half)} Innova Crysta, the driver waiting at every stop. 8 hr / 80 km and 12 hr / 120 km packages quoted in writing. Call 7668570551.`);
  const pageSlug = isLoc ? `local-taxi/${citySlug}` : `hourly-cab-rental-${citySlug}`;
  return { ...c, isLoc, citySlug, pageSlug, local, ncr, vehicles, sedan, includedKm, landmarks, places, landmarkPages, pickupAreas, tips, legs, airportLeg, corridors, image, hasCityPhoto, gallery, links, otherCities, packages, intro, lead, faqs, meta: { title, description, keywords: `hourly cab rental ${c.name.toLowerCase()}, cab on hourly basis ${c.name.toLowerCase()}, 4 hour cab ${c.name.toLowerCase()}, half day cab ${c.name.toLowerCase()}, full day cab ${c.name.toLowerCase()}, car rental by the hour ${c.name.toLowerCase()}, local cab package ${c.name.toLowerCase()}` } };
}

export function buildHourlyMetadata(citySlug) {
  const d = getHourlyData(citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.isLoc ? 'Local Taxi' : 'Hourly Cab Rental'} in ${d.name} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildHourlyJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.isLoc ? 'Local Taxi' : 'Hourly Cab Rental'} in ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to book a cab by the hour in ${d.name}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say the hours', text: `Call 7668570551 or WhatsApp the pickup point in ${d.name}, the date, the start time and the hours you need.` },
      { name: 'Pick the car', text: `Sedan, Ertiga, Innova Crysta or a tempo traveller; the half day is ${rupees(d.sedan.half)} for a sedan and the fare for the car you pick is confirmed in writing.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'The car is yours', text: 'For the hours booked, waiting at every stop; kilometres beyond the package at the per-km rate.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the packages, the vehicles and where a half day goes`, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: d.isLoc ? 'Local Taxi' : 'Half Day Cab Rental', item: `${SITE_URL}/${d.isLoc ? 'local-taxi' : 'half-day-cab-rental'}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.isLoc ? d.parent : d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: d.isLoc ? 'Local taxi by the hour' : 'Hourly cab rental', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.name }, { '@type': 'State', name: d.state }],
        offers: d.vehicles.map((v) => ({ '@type': 'Offer', url, name: `${v.name}, 4 hours / ${d.includedKm} km in ${d.name}`, priceCurrency: 'INR', price: String(v.half), availability: 'https://schema.org/InStock' })),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#packages`, name: `Hourly packages in ${d.name}`, itemListElement: d.packages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.title}: ${p.name}`, url: `${SITE_URL}${p.href}` })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
