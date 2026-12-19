// Dzire and Ertiga hire by city (new-pages list, phase 6, 19 December 2026):
// /dzire-hire/{city} for thirty-two cities and /ertiga-hire/{city} for fifteen.
// The national vehicle page (/vehicles/swift-dzire, /vehicles/ertiga) and the
// twenty corridor pages per vehicle already existed; what was missing was the
// page a search for "dzire hire in agra" wants: this one car, in this one city,
// with the corridors out of it and what each costs in it. Every figure is the
// engine's: PER_KM and LOCAL_PACKAGE from pricing.js through fareFor(), the
// distances from the corridor datasets through resolveRouteMetrics(). Nothing
// is typed here.
import { getVehicleSpec, getAllVehicleHireRoutes } from './vehicleRouteHireData';
import { getVehicleHireData } from './vehicleHireData';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { resolveRouteMetrics } from './routeMetrics';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { placeHero, placeGallery } from './placeImages';
import { getLocalTaxiCity } from './localTaxiCityData';
import { routeExists } from '@/lib/seo/route-exists';
import knownRoutes from '@/generated/known-routes.json';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const titleCase = (s) => String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const DZIRE_CITIES = ['agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];
const ERTIGA_CITIES = ['agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior'];

export const VEHICLE_CITY_TYPES = {
  dzire: { type: 'dzire', hireSlug: 'dzire-hire', hireKey: 'swift-dzire', priceKey: 'sedan', short: 'Dzire', nationalHref: '/vehicles/swift-dzire', cities: DZIRE_CITIES, sibling: 'ertiga', compare: ['ertiga', 'innova'] },
  ertiga: { type: 'ertiga', hireSlug: 'ertiga-hire', hireKey: 'ertiga', priceKey: 'ertiga', short: 'Ertiga', nationalHref: '/vehicles/ertiga', cities: ERTIGA_CITIES, sibling: 'dzire', compare: ['sedan', 'innova'] },
};
const CLASS_LABEL = { sedan: 'Sedan (Dzire)', ertiga: 'Ertiga', suv: 'SUV', innova: 'Innova Crysta' };
const CLASS_HREF = { sedan: '/vehicles/swift-dzire', ertiga: '/vehicles/ertiga', suv: '/vehicles/suv', innova: '/vehicles/innova-crysta' };

export function isVehicleCity(type, slug) { return !!VEHICLE_CITY_TYPES[type]?.cities.includes(slug); }
export function getVehicleCityParams(type) { return (VEHICLE_CITY_TYPES[type]?.cities || []).map((route) => ({ route })); }
export function getAllVehicleCityPaths() {
  return Object.values(VEHICLE_CITY_TYPES).flatMap((T) => T.cities.map((c) => `/${T.hireSlug}/${c}`));
}

export function getVehicleCityData(type, citySlug) {
  const T = VEHICLE_CITY_TYPES[type];
  if (!T || !T.cities.includes(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const spec = getVehicleSpec(type);
  const hire = getVehicleHireData(T.hireKey) || {};
  const name = city.displayName || city.name;
  const perKm = PER_KM[T.priceKey];
  const dayFare = fareFor(OUTSTATION_MIN_KM, T.priceKey).amount;
  const local = LOCAL_PACKAGE.base[T.priceKey];
  const includedKm = LOCAL_PACKAGE.includedKm;
  const localTaxi = getLocalTaxiCity(citySlug);

  // Corridors out of the city: every /{city}-to-{x} page the site has built,
  // with the distance the corridor datasets hold and the engine's fare for it.
  const corridors = knownRoutes
    .filter((p) => new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p))
    .map((p) => {
      const destSlug = p.slice(citySlug.length + 5);
      const destName = titleCase(destSlug);
      const m = resolveRouteMetrics({ slug: p.slice(1), origin: name, destination: destName }) || {};
      const km = parseInt(String(m.distance || ''), 10);
      const fare = Number.isFinite(km) ? fareFor(km, T.priceKey) : null;
      return { href: p, name: destName, slug: destSlug, km: Number.isFinite(km) ? km : null, duration: m.duration || null, fare: fare ? fare.amount : null, localPackage: fare ? fare.localPackage : false, image: placeHero(destName) || placeHero(destSlug) };
    })
    .sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9));
  const inbound = knownRoutes
    .filter((p) => new RegExp(`^/[a-z-]+-to-${citySlug}$`).test(p))
    .map((p) => ({ href: p, name: titleCase(p.slice(1, p.length - citySlug.length - 4)) }))
    .slice(0, 10);
  const vehicleRoutes = getAllVehicleHireRoutes(type)
    .filter((r) => slugify(r.origin) === citySlug)
    .map((r) => ({ href: `/${T.hireSlug}/${r.routeSlug}`, name: r.destination, meta: r.distanceKm ? `${r.distanceKm} km · ${r.duration}` : r.duration }))
    .filter((r) => routeExists(r.href));

  const pickupAreas = (city.pickupAreas && city.pickupAreas.length ? city.pickupAreas : localTaxi?.coverageAreas || []).slice(0, 12);
  const places = (localTaxi?.popularLocations || []).slice(0, 10);
  const localTips = localTaxi?.localTips && !/₹|\bRs\b/.test(localTaxi.localTips) ? localTaxi.localTips : null;

  const cityPhoto = placeHero(name) || placeHero(citySlug);
  const image = cityPhoto || spec.image;
  const inset = cityPhoto ? { src: spec.image, alt: `${spec.name} with driver` } : null;
  const gallery = placeGallery(name, 8).length ? placeGallery(name, 8) : placeGallery(citySlug, 8);

  const links = [
    { href: `/${citySlug}`, label: `Cabs in ${name}`, note: 'the city hub' },
    { href: `/local-taxi/${citySlug}`, label: `Local taxi in ${name}`, note: 'hourly packages' },
    { href: `/outstation-cabs/${citySlug}`, label: `Outstation from ${name}`, note: 'every corridor' },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${name}`, note: 'for groups' },
    { href: `/luxury-car-rental/${citySlug}`, label: `Luxury cars in ${name}`, note: 'chauffeur-driven' },
    { href: `/taxi-fare/${citySlug}`, label: `${name} taxi fares`, note: 'the card' },
    { href: `/${VEHICLE_CITY_TYPES[T.sibling].hireSlug}/${citySlug}`, label: `${VEHICLE_CITY_TYPES[T.sibling].short} hire in ${name}`, note: T.sibling === 'ertiga' ? 'seven seats' : 'the sedan' },
    { href: T.nationalHref, label: `${spec.name} on rent`, note: 'the national page' },
  ].filter((l) => routeExists(l.href));

  const otherCities = T.cities.filter((s) => s !== citySlug).map((s) => { const c = resolveTempoSeaterCity(s); return c ? { slug: s, name: c.displayName || c.name, href: `/${T.hireSlug}/${s}`, image: placeHero(c.name) || placeHero(s) } : null; }).filter(Boolean);

  const seatsText = String(spec.seating).includes('+') ? `${spec.seating.split('+')[0]} passengers and the driver` : `${spec.seating} passengers`;
  const nearest = corridors.find((c) => c.km && c.fare);
  const intro = `The ${spec.name} in ${name}: a ${spec.type.toLowerCase()} for ${seatsText}, ${spec.luggage.toLowerCase()} in the boot, at ₹${perKm}/km on an outstation day with the ${OUTSTATION_MIN_KM} km minimum and ${rupees(local)} for a 4-hour, ${includedKm} km half day in the city. Fuel, the driver and AC are in every fare; tolls and parking are at actual.`;
  const lead = [`${seatsText}`, spec.luggage.toLowerCase(), `₹${perKm}/km outstation, ${OUTSTATION_MIN_KM} km a day minimum`, `${rupees(local)} for a half day in ${name}`].join(' · ');

  const compare = T.compare.map((k) => ({ key: k, label: CLASS_LABEL[k], perKm: PER_KM[k], local: LOCAL_PACKAGE.base[k], href: CLASS_HREF[k] }));

  const faqs = [
    { question: `What does a ${spec.name} cost in ${name}?`, answer: `₹${perKm} per km on an outstation trip, billed on a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of ${name} is ${rupees(dayFare)}. In the city the half-day package is ${rupees(local)} for 4 hours and ${includedKm} km, with distance beyond that at ₹${perKm}/km. Fuel, the driver and AC are included; tolls, parking and state taxes are at actual.` },
    { question: `How many people and bags does the ${spec.name} take?`, answer: `${seatsText.charAt(0).toUpperCase() + seatsText.slice(1)}, with ${spec.luggage.toLowerCase()}${hire.specs?.bootSpace ? ` (a ${hire.specs.bootSpace} boot)` : ''}. ${type === 'dzire' ? 'For a family of four with more luggage, or five passengers, the Ertiga is the next size up.' : 'It is the smallest car on the fleet that seats a family of six; for seven with big bags the Innova Crysta has the room.'}` },
    nearest
      ? { question: `What is the ${spec.name} fare from ${name} to ${nearest.name}?`, answer: `${name} to ${nearest.name} is ${nearest.km} km${nearest.duration ? `, about ${nearest.duration}` : ''}. ${nearest.localPackage ? `Under the 100 km line it is quoted on the half-day package: ${rupees(nearest.fare)} for the ${spec.name}, with the distance beyond ${includedKm} km at ₹${perKm}/km.` : `One way in the ${spec.name} it is ${rupees(nearest.fare)}, the ${OUTSTATION_MIN_KM} km minimum applied; a same-day return is billed on the distance both ways.`} Tolls and parking are at actual.` }
      : { question: `Can I take the ${spec.name} out of ${name} for several days?`, answer: `Yes. A multi-day trip is billed at ₹${perKm}/km on the distance driven, with a ${OUTSTATION_MIN_KM} km minimum for each day the car is with you, so a day of waiting at a hill station costs ${rupees(dayFare)}. The driver's night allowance is at actual and is stated on the written fare.` },
    { question: `Is the ${spec.name} petrol or CNG?`, answer: `The fleet runs both (${spec.fuelType}). The fare is the same either way; if you need one or the other, say so when you book and dispatch assigns accordingly.` },
    { question: `Where in ${name} does the car pick up?`, answer: pickupAreas.length ? `Anywhere in ${name}: ${pickupAreas.slice(0, 6).join(', ')} and the rest of the city, as well as the railway station and the airport where there is one. The driver's name and number are shared before the pickup.` : `Anywhere in ${name}: a home, a hotel, the railway station or the airport, at the time you fix when you book. The driver's name and number are shared before the pickup.` },
    { question: 'What is included in the fare, and what is extra?', answer: `Included: the ${spec.name}, fuel, the driver and AC. Extra, at actual and listed on the written fare: tolls, parking, state entry taxes where a border is crossed, and the driver's night allowance on an overnight trip. There is no booking fee and no surge.` },
    { question: `${spec.name} or ${compare.map((c) => c.label.replace(/ \(.*\)/, '')).join(' or ')} in ${name}?`, answer: `${spec.name} at ₹${perKm}/km; ${compare.map((c) => `${c.label} at ₹${c.perKm}/km`).join('; ')}. The half-day packages are ${rupees(local)} and ${compare.map((c) => rupees(c.local)).join(' and ')} respectively. ${type === 'dzire' ? 'The Dzire is the economical choice for two or three travellers; move up when the party or the luggage grows.' : 'The Ertiga sits between the sedan and the Innova Crysta: more seats than the one, less per km than the other.'}` },
  ];

  const title = tightenTitle(`${spec.name} Hire in ${name} | ₹${perKm}/km with Driver`);
  const description = tightenDescription(`${spec.name} on rent in ${name}: ${seatsText}, ₹${perKm}/km outstation with the ${OUTSTATION_MIN_KM} km minimum, ${rupees(local)} for a 4 hr / ${includedKm} km half day. ${corridors.length ? `${corridors.length} corridors out of ${name} with fares. ` : ''}Call 7668570551.`);
  const pageSlug = `${T.hireSlug}/${citySlug}`;
  return {
    type, T, citySlug, city, name, state: city.state, spec, hire, perKm, dayFare, local, includedKm, corridors, inbound, vehicleRoutes, pickupAreas, places, localTips, image, inset, gallery, links, otherCities, intro, lead, compare, faqs, pageSlug,
    hasCityPhoto: !!cityPhoto,
    meta: { title, description, keywords: `${spec.name.toLowerCase()} hire ${name.toLowerCase()}, ${T.short.toLowerCase()} on rent in ${name.toLowerCase()}, ${T.short.toLowerCase()} taxi ${name.toLowerCase()}, ${T.short.toLowerCase()} cab ${name.toLowerCase()} per km, ${spec.type.toLowerCase()} on rent ${name.toLowerCase()}, ${name.toLowerCase()} to outstation ${T.short.toLowerCase()}` },
  };
}

export function buildVehicleCityMetadata(type, citySlug) {
  const d = getVehicleCityData(type, citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.spec.name} Hire in ${d.name} with Driver | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildVehicleCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.spec.name} Hire in ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to hire a ${d.spec.name} in ${d.name}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say where and when', text: `Call 7668570551 or WhatsApp the pickup point in ${d.name}, the date and the destination, or "local" for a day in the city.` },
      { name: 'Get the fare in writing', text: `₹${d.perKm}/km outstation with the ${OUTSTATION_MIN_KM} km minimum, or ${rupees(d.local)} for the half-day package; tolls and parking listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'The car reports', text: `At the agreed point in ${d.name}, at the agreed time.` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the fare, the corridors and the car`, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: `${d.spec.name} on Rent`, item: `${SITE_URL}${d.T.nationalHref}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: `${d.spec.name} hire with driver`, name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.name }, ...(d.state ? [{ '@type': 'State', name: d.state }] : [])],
        offers: { '@type': 'Offer', url, name: `${d.spec.name} per km`, priceCurrency: 'INR', price: String(d.perKm), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(d.perKm), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' } },
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'Product', '@id': `${url}#product`, name: `${d.spec.name} on rent in ${d.name}`, description: d.intro, image: `${SITE_URL}${d.spec.image}`, brand: { '@type': 'Brand', name: 'Triveni Cabs' }, offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: String(d.local), name: `Half day in ${d.name}, 4 hours / ${d.includedKm} km`, availability: 'https://schema.org/InStock', seller: { '@id': `${SITE_URL}/#organization` } } },
      ...(d.corridors.length ? [{ '@type': 'ItemList', '@id': `${url}#routes`, name: `${d.spec.name} routes from ${d.name}`, itemListElement: d.corridors.slice(0, 12).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} to ${c.name}`, url: `${SITE_URL}${c.href}` })) }] : []),
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
