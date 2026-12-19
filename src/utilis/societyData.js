// Housing society pages (new-pages list, phase 6, 19 December 2026):
// /society/{slug}, a residents' fare card for one society. Two of the five on
// the list are named (Ace City in Greater Noida West; Sharanam in Noida Sector
// 107); the other three wait for the business to name them and are not built.
// The card is the public card laid out from the society's gate: the airport,
// station and expressway legs the NCR locality record measures, priced by
// fareFor() on those distances; the corridors the site has built out of the
// parent city, priced the same way; and the group vehicles at the issued rate
// card. Nothing is typed.
import knownRoutes from '@/generated/known-routes.json';
import { getNcrLocality } from './ncrLocalityData';
import { resolveRouteMetrics } from './routeMetrics';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const SOCIETIES = [
  { slug: 'ace-city-greater-noida-west', name: 'Ace City', area: 'Greater Noida West', locality: 'greater-noida-west', parent: 'greater-noida', parentName: 'Greater Noida', state: 'Uttar Pradesh' },
  { slug: 'sharanam-noida-sector-107', name: 'Sharanam', area: 'Noida Sector 107', locality: 'noida', parent: 'noida', parentName: 'Noida', state: 'Uttar Pradesh' },
];
export const SOCIETY_SLUGS = SOCIETIES.map((s) => s.slug);
export function getSocietyParams() { return SOCIETY_SLUGS.map((slug) => ({ slug })); }

const titleCase = (s) => String(s || '').split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const intKm = (s) => { const m = String(s || '').match(/^(\d+)\s*km$/); return m ? parseInt(m[1], 10) : null; };
const CARS = ['sedan', 'ertiga', 'innova'];
const faresFor = (km) => Object.fromEntries(CARS.map((k) => [k, fareFor(km, k)]));

export function getSocietyData(slug) {
  const s = SOCIETIES.find((x) => x.slug === slug);
  if (!s) return null;
  const ncr = getNcrLocality(s.locality) || {};
  const includedKm = LOCAL_PACKAGE.includedKm;

  const legs = (ncr.connectivity || []).map((x) => { const km = intKm(x.distance); return { label: x.label, distance: x.distance, time: x.time || null, km, fares: km != null ? faresFor(km) : null }; });
  const airport = legs.find((l) => /airport|igi/i.test(l.label) && l.fares);
  const corridors = knownRoutes
    .filter((p) => new RegExp(`^/${s.parent}-to-[a-z-]+$`).test(p))
    .map((p) => { const dest = titleCase(p.slice(s.parent.length + 5)); const m = resolveRouteMetrics({ slug: p.slice(1), origin: s.parentName, destination: dest }) || {}; const km = parseInt(String(m.distance || ''), 10); return { href: p, name: dest, km: Number.isFinite(km) ? km : null, duration: m.duration || null, fares: Number.isFinite(km) ? faresFor(km) : null }; })
    .filter((c) => c.fares)
    .sort((a, b) => a.km - b.km)
    .slice(0, 10);
  const tempo = [12, 17, 26].map((seats) => ({ seats, perKm: rateFrom('deluxe', seats), href: routeExists(`/tempo-traveller/${s.locality}/${seats}-seater`) ? `/tempo-traveller/${s.locality}/${seats}-seater` : routeExists(`/tempo-traveller/${s.parent}/${seats}-seater`) ? `/tempo-traveller/${s.parent}/${seats}-seater` : `/${seats}-seater-tempo-traveller` }));

  const links = [
    { href: `/tempo-traveller/${s.locality}`, label: `Tempo traveller, ${ncr.displayName || s.area}`, note: 'society outings' },
    { href: `/local-taxi/${s.locality}`, label: `Local taxi, ${ncr.displayName || s.area}`, note: 'hourly packages' },
    { href: `/local-taxi/${s.parent}`, label: `Local taxi, ${s.parentName}`, note: 'hourly packages' },
    { href: `/hourly-cab-rental-${s.parent}`, label: `Hourly cab in ${s.parentName}`, note: 'by the hour' },
    { href: `/dzire-hire/${s.parent}`, label: `Dzire hire in ${s.parentName}`, note: 'the sedan' },
    { href: `/ertiga-hire/${s.parent}`, label: `Ertiga hire in ${s.parentName}`, note: 'seven seats' },
    { href: `/${s.parent}`, label: `Cabs in ${s.parentName}`, note: 'the hub' },
    { href: `/airport-service/${s.parent}`, label: `Airport taxi, ${s.parentName}`, note: 'IGI and Jewar' },
    { href: `/outstation-cabs/${s.parent}`, label: `Outstation from ${s.parentName}`, note: 'every corridor' },
  ].filter((l, i, arr) => routeExists(l.href) && arr.findIndex((x) => x.href === l.href) === i);
  const others = SOCIETIES.filter((x) => x.slug !== slug).map((x) => ({ href: `/society/${x.slug}`, label: `${x.name}, ${x.area}` }));

  const sedanHalf = LOCAL_PACKAGE.base.sedan;
  const nearest = corridors[0] || null;
  const intro = `A fare card for ${s.name} residents, ${s.area}: every run from the gate priced in advance on the card the whole site uses. ${airport ? `${airport.label} is ${airport.distance} away and ${rupees(airport.fares.sedan.amount)} in a sedan; ` : ''}a half day in the city is ${rupees(sedanHalf)} for 4 hours and ${includedKm} km; a day out of town is ₹${PER_KM.sedan}/km on the ${OUTSTATION_MIN_KM} km minimum${nearest ? `, so ${nearest.name} at ${nearest.km} km is ${rupees(nearest.fares.sedan.amount)} one way` : ''}. One number for dispatch, the driver's details before every pickup, and the fare in writing before the car reports.`;
  const lead = [airport ? `${airport.label.replace(/ Terminal.*$/, '')} ${rupees(airport.fares.sedan.amount)} in a sedan` : `${rupees(sedanHalf)} for a half day in a sedan`, `₹${PER_KM.sedan}/km out of town`, `tempo traveller from ₹${tempo[0].perKm}/km for the society`, `pickup at the tower`].join(' · ');

  const faqs = [
    { question: `What is the ${s.name} fare card?`, answer: `The runs ${s.name} residents make most, priced in advance from the gate: ${legs.filter((l) => l.fares).slice(0, 3).map((l) => `${l.label} ${rupees(l.fares.sedan.amount)}`).join(', ')}${corridors.length ? `; ${corridors.slice(0, 2).map((c) => `${c.name} ${rupees(c.fares.sedan.amount)} one way`).join(', ')}` : ''}, all for a sedan, with the Ertiga and the Innova Crysta beside each. The figures are the same card every customer gets; what the page adds is the layout from this society and one dispatch number that knows the gate.` },
    airport
      ? { question: `How much is a cab from ${s.name} to ${airport.label}?`, answer: `${airport.distance}${airport.time ? `, ${airport.time}` : ''}. ${rupees(airport.fares.sedan.amount)} for a sedan, ${rupees(airport.fares.ertiga.amount)} for an Ertiga, ${rupees(airport.fares.innova.amount)} for an Innova Crysta: under the 100 km line the trip is priced on the half-day package with the distance beyond ${includedKm} km at the per-km rate. A pickup at the airport is the same figure, with the car waiting at arrivals.` }
      : { question: `How much is an airport run from ${s.name}?`, answer: `Inside the NCR an airport drop is priced on the half-day package, ${rupees(sedanHalf)} for a sedan, with the distance beyond ${includedKm} km at ₹${PER_KM.sedan}/km. Dispatch confirms the figure for the terminal in writing.` },
    { question: `How does the pickup work at ${s.name}?`, answer: `Give dispatch the tower and the flat, not the street: ${s.area} is high-rise and the society gate is the address that finds you. The driver's name and number are shared before the pickup, the car reports at the gate at the time you fix, and for an early flight the booking is confirmed the evening before.` },
    nearest
      ? { question: `What does a weekend out of ${s.name} cost?`, answer: `Beyond 100 km a trip is an outstation day: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga} for an Ertiga, ₹${PER_KM.innova} for an Innova Crysta, each on a ${OUTSTATION_MIN_KM} km a day minimum. ${s.parentName} to ${nearest.name} is ${nearest.km} km: ${rupees(nearest.fares.sedan.amount)} one way in a sedan, and a two-day round trip is two one-way fares with the driver's night allowance at actual.` }
      : { question: `What does a weekend out of ${s.name} cost?`, answer: `Beyond 100 km a trip is an outstation day: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga} for an Ertiga, ₹${PER_KM.innova} for an Innova Crysta, each on a ${OUTSTATION_MIN_KM} km a day minimum; a two-day round trip is two one-way fares with the driver's night allowance at actual.` },
    { question: `Can the society book one vehicle for a group outing?`, answer: `Yes. A 12-seater tempo traveller is ₹${tempo[0].perKm}/km, a 17-seater ₹${tempo[1].perKm}/km and the 26-seater ₹${tempo[2].perKm}/km on the issued group card, billed both ways with the ${OUTSTATION_MIN_KM} km a day minimum; for a morning in the city the 12-seater is ${rupees(LOCAL_PACKAGE.base.tempo)} on the half-day package. ${ncr.whyLocal ? ncr.whyLocal.split('. ')[0] + '.' : ''}`.trim() },
    { question: 'Is there a residents\' rate?', answer: `The figures are the published card, the same for every customer, and no separate rate is printed here. What a society page gives residents is the card laid out from their own gate, priced before they ask, and a dispatch that already knows the society; a standing arrangement for a tower or an RWA is quoted in writing on request.` },
  ];

  const title = tightenTitle(`Taxi from ${s.name}, ${s.area} | Residents' Fare Card`);
  const description = tightenDescription(`Cabs for ${s.name} residents, ${s.area}: ${airport ? `${airport.label.replace(/ Terminal.*$/, '')} ${rupees(airport.fares.sedan.amount)}, ` : ''}half day ${rupees(sedanHalf)}, outstation ₹${PER_KM.sedan}/km, tempo traveller from ₹${tempo[0].perKm}/km. Pickup at the tower, fare in writing. Call 7668570551.`);
  return {
    ...s, ncr, legs, airport, corridors, tempo, links, others, includedKm, sedanHalf, intro, lead, faqs,
    pageSlug: `society/${slug}`,
    image: '/images/car/innova_crysta.jpg',
    inset: ncr.heroImage ? { src: ncr.heroImage, alt: ncr.heroAlt || 'Tempo traveller for a society outing' } : null,
    landmarks: (ncr.landmarks || []).slice(0, 6),
    pickupAreas: (ncr.pickupAreas || []).slice(0, 14),
    about: [ncr.intro, ncr.whyLocal].filter(Boolean),
    meta: { title, description, keywords: `taxi ${s.name.toLowerCase()} ${s.area.toLowerCase()}, cab from ${s.name.toLowerCase()}, ${s.area.toLowerCase()} airport taxi, ${s.name.toLowerCase()} society cab, outstation cab ${s.area.toLowerCase()}, tempo traveller ${s.name.toLowerCase()}` },
  };
}

export function buildSocietyMetadata(slug) {
  const d = getSocietyData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `Taxi for ${d.name} Residents, ${d.area} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildSocietyJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `Taxi for ${d.name} Residents, ${d.area}`;
  const howTo = getHowToSchema({
    name: `How to book a cab from ${d.name}`,
    description: 'Four steps from the gate to the car.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say the tower and the time', text: `Call 7668570551 or WhatsApp the tower, the date, the time and where the car is going.` },
      { name: 'Get the fare in writing', text: `The card figure for the run, with tolls and parking listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the driver's name and number are shared before the pickup." },
      { name: 'The car at the gate', text: `At ${d.name}, at the time you fixed.` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the fare card from the gate`, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: `Cabs in ${d.parentName}`, item: `${SITE_URL}/${d.parent}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.parent, { idSlug: d.pageSlug });
  const offers = [
    ...d.legs.filter((l) => l.fares).map((l) => ({ '@type': 'Offer', url, name: `${d.name} to ${l.label}, sedan`, priceCurrency: 'INR', price: String(l.fares.sedan.amount), availability: 'https://schema.org/InStock' })),
    ...d.corridors.slice(0, 5).map((c) => ({ '@type': 'Offer', url, name: `${d.name} to ${c.name}, sedan, one way`, priceCurrency: 'INR', price: String(c.fares.sedan.amount), availability: 'https://schema.org/InStock' })),
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Taxi service for a housing society', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: { '@type': 'Place', name: `${d.name}, ${d.area}`, containedInPlace: { '@type': 'City', name: d.parentName } },
        ...(offers.length ? { offers } : {}),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
