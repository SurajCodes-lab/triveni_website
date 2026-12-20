// Dzire, Ertiga, Innova Crysta and Fortuner hire by city (new-pages list,
// phases 6 and 7, 19 and 20 December 2026): /{vehicle}-hire/{city} for
// thirty-two cities per vehicle. The national vehicle pages
// (/vehicles/swift-dzire and the rest) and the twenty corridor pages per
// vehicle already existed; what was missing was the page a search for "dzire
// hire in agra" wants: this one car, in this one city, with the corridors out
// of it and what each costs in it.
//
// Every figure is the engine's: PER_KM and LOCAL_PACKAGE from pricing.js
// through fareFor(), the distances from the corridor datasets through
// resolveRouteMetrics(). The Fortuner is the exception the rate card forces:
// no card on this site prices it (the figures typed elsewhere disagree with
// each other), so its pages carry no rate at all and say the trip is quoted in
// writing, with the Innova Crysta's card figures beside it for scale. Nothing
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
const an = (w) => (/^[aeiou]/i.test(String(w)) ? 'an' : 'a');
const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// The thirty-two cities of the list, the same set for every vehicle. Phase 6
// built the Dzire for all thirty-two and the Ertiga for the first fifteen;
// phase 7 finished the Ertiga and added the Innova Crysta and the Fortuner.
const ALL_CITIES = ['agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];

export const VEHICLE_CITY_TYPES = {
  dzire: { type: 'dzire', hireSlug: 'dzire-hire', hireKey: 'swift-dzire', priceKey: 'sedan', short: 'Dzire', nationalHref: '/vehicles/swift-dzire', cities: ALL_CITIES, compare: ['ertiga', 'innova'], crumbLabel: 'Maruti Dzire on Rent' },
  ertiga: { type: 'ertiga', hireSlug: 'ertiga-hire', hireKey: 'ertiga', priceKey: 'ertiga', short: 'Ertiga', nationalHref: '/vehicles/ertiga', cities: ALL_CITIES, compare: ['sedan', 'innova'], crumbLabel: 'Maruti Ertiga on Rent' },
  'innova-crysta': { type: 'innova-crysta', hireSlug: 'innova-crysta-hire', hireKey: 'innova-crysta', priceKey: 'innova', short: 'Innova Crysta', nationalHref: '/vehicles/innova-crysta', cities: ALL_CITIES, compare: ['ertiga', 'sedan'], crumbLabel: 'Innova Crysta on Rent' },
  fortuner: { type: 'fortuner', hireSlug: 'fortuner-hire', hireKey: 'fortuner', priceKey: null, short: 'Fortuner', nationalHref: '/vehicles/fortuner', cities: ALL_CITIES, compare: ['innova', 'ertiga'], crumbLabel: 'Toyota Fortuner on Rent' },
};
const CLASS_LABEL = { sedan: 'Sedan (Dzire)', ertiga: 'Ertiga', suv: 'SUV', innova: 'Innova Crysta' };
const CLASS_HREF = { sedan: '/vehicles/swift-dzire', ertiga: '/vehicles/ertiga', suv: '/vehicles/suv', innova: '/vehicles/innova-crysta' };
const CLASS_TYPE = { sedan: 'dzire', ertiga: 'ertiga', innova: 'innova-crysta' };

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
  const hasCard = !!T.priceKey;
  const perKm = hasCard ? PER_KM[T.priceKey] : null;
  const dayFare = hasCard ? fareFor(OUTSTATION_MIN_KM, T.priceKey).amount : null;
  const local = hasCard ? LOCAL_PACKAGE.base[T.priceKey] : null;
  const includedKm = LOCAL_PACKAGE.includedKm;
  const localTaxi = getLocalTaxiCity(citySlug);
  // The card's reference vehicle when the page's own has no card: the Innova Crysta.
  const ref = { key: 'innova', label: CLASS_LABEL.innova, perKm: PER_KM.innova, local: LOCAL_PACKAGE.base.innova, dayFare: fareFor(OUTSTATION_MIN_KM, 'innova').amount, href: CLASS_HREF.innova };

  // Corridors out of the city: every /{city}-to-{x} page the site has built,
  // with the distance the corridor datasets hold and the engine's fare for it
  // (none for a vehicle without a card).
  const corridors = knownRoutes
    .filter((p) => new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p))
    .map((p) => {
      const destSlug = p.slice(citySlug.length + 5);
      const destName = titleCase(destSlug);
      const m = resolveRouteMetrics({ slug: p.slice(1), origin: name, destination: destName }) || {};
      const km = parseInt(String(m.distance || ''), 10);
      const fare = hasCard && Number.isFinite(km) ? fareFor(km, T.priceKey) : null;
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

  // The other vehicles' pages for the same city, then the city's own pages.
  const siblings = Object.values(VEHICLE_CITY_TYPES).filter((o) => o.type !== type && o.cities.includes(citySlug)).map((o) => ({ href: `/${o.hireSlug}/${citySlug}`, label: `${o.short} hire in ${name}`, note: o.priceKey ? `₹${PER_KM[o.priceKey]}/km` : 'written quote' }));
  const links = [
    ...siblings,
    { href: `/${citySlug}`, label: `Cabs in ${name}`, note: 'the city hub' },
    { href: `/one-way-cab/${citySlug}`, label: `One-way cabs from ${name}`, note: 'drops' },
    { href: `/local-taxi/${citySlug}`, label: `Local taxi in ${name}`, note: 'hourly packages' },
    { href: `/outstation-cabs/${citySlug}`, label: `Outstation from ${name}`, note: 'every corridor' },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${name}`, note: 'for groups' },
    { href: `/luxury-car-rental/${citySlug}`, label: `Luxury cars in ${name}`, note: 'chauffeur-driven' },
    { href: `/taxi-fare/${citySlug}`, label: `${name} taxi fares`, note: 'the card' },
    { href: T.nationalHref, label: `${spec.name} on rent`, note: 'the national page' },
  ].filter((l) => routeExists(l.href));

  const otherCities = T.cities.filter((s) => s !== citySlug).map((s) => { const c = resolveTempoSeaterCity(s); return c ? { slug: s, name: c.displayName || c.name, href: `/${T.hireSlug}/${s}`, image: placeHero(c.name) || placeHero(s) } : null; }).filter(Boolean);

  const seatsText = String(spec.seating).includes('+') ? `${spec.seating.split('+')[0]} passengers and the driver` : `${spec.seating} passengers`;
  // "Premium SUV" reads as "premium SUV" in a sentence, not "premium suv".
  const typeText = String(spec.type).split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');
  const nearest = corridors.find((c) => c.km);
  const compare = T.compare.map((k) => ({ key: k, label: CLASS_LABEL[k], perKm: PER_KM[k], local: LOCAL_PACKAGE.base[k], href: routeExists(`/${VEHICLE_CITY_TYPES[CLASS_TYPE[k]]?.hireSlug}/${citySlug}`) ? `/${VEHICLE_CITY_TYPES[CLASS_TYPE[k]].hireSlug}/${citySlug}` : CLASS_HREF[k] }));

  let intro, lead, faqs, title, description;
  if (hasCard) {
    intro = `The ${spec.name} in ${name}: a ${typeText} for ${seatsText}, ${spec.luggage.toLowerCase()} in the boot, at ₹${perKm}/km on an outstation day with the ${OUTSTATION_MIN_KM} km minimum and ${rupees(local)} for a 4-hour, ${includedKm} km half day in the city. Fuel, the driver and AC are in every fare; tolls and parking are at actual.`;
    lead = [`${seatsText}`, spec.luggage.toLowerCase(), `₹${perKm}/km outstation, ${OUTSTATION_MIN_KM} km a day minimum`, `${rupees(local)} for a half day in ${name}`].join(' · ');
    const sizeNote = type === 'dzire' ? 'For a family of four with more luggage, or five passengers, the Ertiga is the next size up.' : type === 'ertiga' ? 'It is the smallest car on the fleet that seats a family of six; for seven with big bags the Innova Crysta has the room.' : 'Seven with their luggage, the captain seats in the middle row; for a party that wants an SUV\'s stance on hill roads, the Fortuner is quoted in writing.';
    const pick = type === 'dzire' ? 'The Dzire is the economical choice for two or three travellers; move up when the party or the luggage grows.' : type === 'ertiga' ? 'The Ertiga sits between the sedan and the Innova Crysta: more seats than the one, less per km than the other.' : 'The Innova Crysta is the car for seven, a long day in the hills or a party that wants the room; the Ertiga does six for less, the sedan two or three.';
    faqs = [
      { question: `What does a ${spec.name} cost in ${name}?`, answer: `₹${perKm} per km on an outstation trip, billed on a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of ${name} is ${rupees(dayFare)}. In the city the half-day package is ${rupees(local)} for 4 hours and ${includedKm} km, with distance beyond that at ₹${perKm}/km. Fuel, the driver and AC are included; tolls, parking and state taxes are at actual.` },
      { question: `How many people and bags does the ${spec.name} take?`, answer: `${seatsText.charAt(0).toUpperCase() + seatsText.slice(1)}, with ${spec.luggage.toLowerCase()}${hire.specs?.bootSpace ? ` (a ${hire.specs.bootSpace} boot)` : ''}. ${sizeNote}` },
      nearest && nearest.fare
        ? { question: `What is the ${spec.name} fare from ${name} to ${nearest.name}?`, answer: `${name} to ${nearest.name} is ${nearest.km} km${nearest.duration ? `, about ${nearest.duration}` : ''}. ${nearest.localPackage ? `Under the 100 km line it is quoted on the half-day package: ${rupees(nearest.fare)} for the ${spec.name}, with the distance beyond ${includedKm} km at ₹${perKm}/km.` : `One way in the ${spec.name} it is ${rupees(nearest.fare)}, the ${OUTSTATION_MIN_KM} km minimum applied; a same-day return is billed on the distance both ways.`} Tolls and parking are at actual.` }
        : { question: `Can I take the ${spec.name} out of ${name} for several days?`, answer: `Yes. A multi-day trip is billed at ₹${perKm}/km on the distance driven, with a ${OUTSTATION_MIN_KM} km minimum for each day the car is with you, so a day of waiting at a hill station costs ${rupees(dayFare)}. The driver's night allowance is at actual and is stated on the written fare.` },
      { question: `Is the ${spec.name} petrol, CNG or diesel?`, answer: /\//.test(spec.fuelType) ? `The fleet runs both (${spec.fuelType}). The fare is the same either way; if you need one or the other, say so when you book and dispatch assigns accordingly.` : `${spec.fuelType}. The fare is the card's regardless of fuel; it is listed here because some travellers ask for the quieter engine on a long day.` },
      { question: `Where in ${name} does the car pick up?`, answer: pickupAreas.length ? `Anywhere in ${name}: ${pickupAreas.slice(0, 6).join(', ')} and the rest of the city, as well as the railway station and the airport where there is one. The driver's name and number are shared before the pickup.` : `Anywhere in ${name}: a home, a hotel, the railway station or the airport, at the time you fix when you book. The driver's name and number are shared before the pickup.` },
      { question: 'What is included in the fare, and what is extra?', answer: `Included: the ${spec.name}, fuel, the driver and AC. Extra, at actual and listed on the written fare: tolls, parking, state entry taxes where a border is crossed, and the driver's night allowance on an overnight trip. There is no booking fee and no surge.` },
      { question: `${spec.name} or ${compare.map((c) => c.label.replace(/ \(.*\)/, '')).join(' or ')} in ${name}?`, answer: `${spec.name} at ₹${perKm}/km; ${compare.map((c) => `${c.label} at ₹${c.perKm}/km`).join('; ')}. The half-day packages are ${rupees(local)} and ${compare.map((c) => rupees(c.local)).join(' and ')} respectively. ${pick}` },
    ];
    title = tightenTitle(`${spec.name} Hire in ${name} | ₹${perKm}/km with Driver`);
    description = tightenDescription(`${spec.name} on rent in ${name}: ${seatsText}, ₹${perKm}/km outstation with the ${OUTSTATION_MIN_KM} km minimum, ${rupees(local)} for a 4 hr / ${includedKm} km half day. ${corridors.length ? `${corridors.length} corridors out of ${name} with fares. ` : ''}Call 7668570551.`);
  } else {
    intro = `The ${spec.name} in ${name}: a ${typeText} for ${seatsText}, ${spec.luggage.toLowerCase()}, the vehicle for hill roads, a delegation or a family that wants the room and the stance. No rate card on this site prices the Fortuner, so every trip is quoted in writing on the same basis as the rest of the fleet: the one-way distance with a ${OUTSTATION_MIN_KM} km a day minimum out of town, the 4 hour / ${includedKm} km package in the city. For scale, the ${ref.label} is ₹${ref.perKm}/km and ${rupees(ref.local)} for the half day on the card. Fuel, the driver and AC are in every quote; tolls and parking are at actual.`;
    lead = [`${seatsText}`, spec.luggage.toLowerCase(), 'quoted in writing for the trip', `${ref.label} ₹${ref.perKm}/km on the card beside it`].join(' · ');
    faqs = [
      { question: `What does a ${spec.name} cost in ${name}?`, answer: `It is quoted in writing for the trip: no rate card on this site prices the Fortuner, and this page does not print a figure the card does not hold. The quote follows the same basis as every car here, the one-way distance with a ${OUTSTATION_MIN_KM} km a day minimum out of town and the 4 hour / ${includedKm} km package in ${name}, and names the vehicle, fuel, the driver and AC, with tolls and parking at actual. For scale, the ${ref.label} is ₹${ref.perKm}/km and ${rupees(ref.local)} for the half day on the card.` },
      { question: `How many people and bags does the ${spec.name} take?`, answer: `${seatsText.charAt(0).toUpperCase() + seatsText.slice(1)}, with ${spec.luggage.toLowerCase()}${hire.specs?.bootSpace ? ` (a ${hire.specs.bootSpace} boot)` : ''}. It is the largest car on the fleet; the Innova Crysta seats the same seven for the card rate, and the Ertiga six.` },
      { question: `When is the ${spec.name} the right car out of ${name}?`, answer: `${(hire.bestFor || ['hill roads', 'executive travel', 'long outstation runs']).slice(0, 3).join(', ').replace(/^./, (c) => c.toUpperCase())}: the ground clearance and the diesel engine suit the hill corridors${corridors.length ? ` (${corridors.slice(0, 3).map((c) => c.name).join(', ')} and the rest out of ${name})` : ''}, and the cabin suits a delegation. For a plain outstation day the Innova Crysta does the same seats at the card rate.` },
      { question: `Where in ${name} does the car pick up?`, answer: pickupAreas.length ? `Anywhere in ${name}: ${pickupAreas.slice(0, 6).join(', ')} and the rest of the city, as well as the railway station and the airport where there is one. The driver's name and number are shared before the pickup.` : `Anywhere in ${name}: a home, a hotel, the railway station or the airport, at the time you fix when you book. The driver's name and number are shared before the pickup.` },
      { question: 'What does the written quote include?', answer: `The ${spec.name}, fuel, the driver and AC, for the distance and the days you give dispatch. Listed separately and at actual: tolls, parking, state entry taxes where a border is crossed, and the driver's night allowance on an overnight trip. There is no booking fee and no surge; what is on the quote is what is paid.` },
      { question: `${spec.name} or ${compare.map((c) => c.label.replace(/ \(.*\)/, '')).join(' or ')} in ${name}?`, answer: `The ${compare.map((c) => `${c.label} at ₹${c.perKm}/km`).join(' and the ')} are on the card, with half-day packages of ${compare.map((c) => rupees(c.local)).join(' and ')}; the Fortuner is quoted in writing. Choose the Fortuner for the roads and the occasion, the Innova Crysta for the same seven seats at the card rate, the Ertiga for six.` },
    ];
    title = tightenTitle(`${spec.name} Hire in ${name} | 7-Seat SUV with Driver, Written Quote`);
    description = tightenDescription(`${spec.name} on rent in ${name}: ${seatsText}, ${spec.luggage.toLowerCase()}, quoted in writing on the fleet's basis (${OUTSTATION_MIN_KM} km a day minimum outstation, 4 hr / ${includedKm} km in the city). ${corridors.length ? `${corridors.length} corridors out of ${name}. ` : ''}Call 7668570551.`);
  }

  const pageSlug = `${T.hireSlug}/${citySlug}`;
  return {
    type, T, citySlug, city, name, state: city.state, spec, hire, hasCard, perKm, dayFare, local, includedKm, ref, corridors, inbound, vehicleRoutes, pickupAreas, places, localTips, image, inset, gallery, links, siblings, otherCities, intro, lead, compare, faqs, pageSlug,
    hasCityPhoto: !!cityPhoto,
    meta: { title, description, keywords: `${spec.name.toLowerCase()} hire ${name.toLowerCase()}, ${T.short.toLowerCase()} on rent in ${name.toLowerCase()}, ${T.short.toLowerCase()} taxi ${name.toLowerCase()}, ${T.short.toLowerCase()} cab ${name.toLowerCase()} per km, ${typeText} on rent ${name.toLowerCase()}, ${name.toLowerCase()} to outstation ${T.short.toLowerCase()}` },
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
    name: `How to hire ${an(d.spec.name)} ${d.spec.name} in ${d.name}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say where and when', text: `Call 7668570551 or WhatsApp the pickup point in ${d.name}, the date and the destination, or "local" for a day in the city.` },
      { name: 'Get the fare in writing', text: d.hasCard ? `₹${d.perKm}/km outstation with the ${OUTSTATION_MIN_KM} km minimum, or ${rupees(d.local)} for the half-day package; tolls and parking listed as at actual.` : `The quote names the ${d.spec.name}, the distance or the hours, and everything that is at actual; the ${d.ref.label} at ₹${d.ref.perKm}/km is the card's reference beside it.` },
      { name: 'Confirm', text: "Approve the fare; the car and the driver are assigned and the driver's details shared before the day." },
      { name: 'The car reports', text: `At the agreed point in ${d.name}, at the agreed time.` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: ${d.hasCard ? 'the fare, the corridors and the car' : 'the quote, the corridors and the car'}`, description: d.meta.description, image: d.image, datePublished: d.type === 'dzire' || (d.type === 'ertiga' && d.T.cities.indexOf(d.citySlug) < 15) ? '2026-12-19' : '2026-12-20', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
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
        ...(d.hasCard ? { offers: { '@type': 'Offer', url, name: `${d.spec.name} per km`, priceCurrency: 'INR', price: String(d.perKm), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(d.perKm), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' } } } : {}),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      ...(d.hasCard ? [{ '@type': 'Product', '@id': `${url}#product`, name: `${d.spec.name} on rent in ${d.name}`, description: d.intro, image: `${SITE_URL}${d.spec.image}`, brand: { '@type': 'Brand', name: 'Triveni Cabs' }, offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: String(d.local), name: `Half day in ${d.name}, 4 hours / ${d.includedKm} km`, availability: 'https://schema.org/InStock', seller: { '@id': `${SITE_URL}/#organization` } } }] : []),
      ...(d.corridors.length ? [{ '@type': 'ItemList', '@id': `${url}#routes`, name: `${d.spec.name} routes from ${d.name}`, itemListElement: d.corridors.slice(0, 12).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} to ${c.name}`, url: `${SITE_URL}${c.href}` })) }] : []),
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
