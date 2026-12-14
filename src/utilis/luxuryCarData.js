// Luxury car rental by city and by model (new-pages list, phase 5, 13 December 2026):
// /luxury-car-rental/{city} for twelve cities and /luxury-car-rental/{model}-on-rent
// for six models. The models and their variants are the ones the wedding-car
// pages publish (weddingCarModels.js) plus the Fortuner and the Innova Crysta
// from the fleet records. Only one of them is on the published rate card: the
// Innova Crysta, priced from pricing.js. The premium models carry no card
// figure, so these pages quote them in writing and type no rate; the figures
// typed on the older luxury page are reported to the client, not repeated.
import { weddingCarModels } from './weddingCarModels';
import { vehicles as chardhamVehicles } from './chardhamYatraData';
import { PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { placeHero, isPlacePhoto } from './placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const titleCase = (slug) => slug.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

export const LUXURY_CITY_SLUGS = ['agra', 'amritsar', 'chandigarh', 'dehradun', 'delhi', 'faridabad', 'ghaziabad', 'gurgaon', 'jaipur', 'lucknow', 'noida', 'udaipur'];

const MODEL_DEFS = [
  { slug: 'audi-on-rent', key: 'audi', name: 'Audi', wedding: 'audi-wedding-car', image: '/images/wedding/luxury_car.jpg', seats: '4 to 6', kind: 'German sedans and the Q7', lead: 'The A4 and A6 for an executive day, the A8 for the occasion, the Q7 when the party is six.' },
  { slug: 'bmw-on-rent', key: 'bmw', name: 'BMW', wedding: 'bmw-wedding-car', image: '/images/wedding/luxury_car.jpg', seats: '4 to 5', kind: 'The 3, 5 and 7 Series and the X5', lead: 'The 3 and 5 Series for business, the 7 Series for an entry, the X5 for the hills.' },
  { slug: 'mercedes-on-rent', key: 'mercedes', name: 'Mercedes-Benz', wedding: 'mercedes-wedding-car', image: '/images/wedding/luxury_car.jpg', seats: '4 to 5', kind: 'C, E and S-Class and the GLC', lead: 'The C and E-Class for an executive day, the S-Class for the occasion, the GLC for the road out of town.' },
  { slug: 'fortuner-on-rent', key: 'fortuner', name: 'Toyota Fortuner', image: '/images/car/premium_suv.jpg', seats: 7, kind: 'The 7-seat SUV', lead: 'Seven seats, a high stance and the luggage for a week; the vehicle for hill roads and long outstation runs with the family or a delegation.', variants: [{ name: 'Toyota Fortuner', type: 'SUV', capacity: '7 passengers' }], fleet: 'fortuner', pages: ['/fortuner-hire', '/fortuner-vs-innova-crysta'] },
  { slug: 'innova-crysta-on-rent', key: 'innova', name: 'Toyota Innova Crysta', image: '/images/car/innova_crysta.jpg', seats: 7, kind: 'The 7-seat MPV on the rate card', lead: 'The one premium vehicle with a published per-kilometre rate: seven seats, captain-chair comfort, and the fare known before you book.', variants: [{ name: 'Toyota Innova Crysta', type: 'MPV', capacity: '7 passengers' }], fleet: 'innova', card: 'innova', pages: ['/innova-crysta-rent-per-km', '/innova-crysta-hire', '/innova-vs-ertiga-for-outstation'] },
  { slug: 'vintage-car-on-rent', key: 'vintage', name: 'Vintage Car', wedding: 'vintage-car', image: '/images/wedding/vintage_car.jpg', seats: '2 to 4', kind: 'Classic cars for an entry', lead: 'An Ambassador, a Rolls-style classic, an open-top or a vintage jeep, decorated, for the entry and the photographs; a city booking by the event rather than by the kilometre.' },
];

function variantsOf(m) {
  if (m.variants) return m.variants;
  const w = weddingCarModels[m.wedding];
  return (w?.models || []).map((x) => ({ name: x.name, type: x.type, capacity: x.capacity }));
}

function featuresOf(m) {
  if (m.fleet && chardhamVehicles[m.fleet]) {
    const v = chardhamVehicles[m.fleet];
    return [...(v.features || []).slice(0, 5), `Luggage: ${v.luggage}`];
  }
  const w = weddingCarModels[m.wedding];
  return (w?.features || []).slice(0, 6).map((f) => (typeof f === 'string' ? f : f.title || f.name || String(f)));
}

/** The six models with their variants, features and the one card figure. */
export function luxuryModels() {
  return MODEL_DEFS.map((m) => {
    const card = m.card ? { perKm: PER_KM[m.card], dayFare: OUTSTATION_MIN_KM * PER_KM[m.card], localBase: LOCAL_PACKAGE.base[m.card] } : null;
    return {
      ...m,
      href: `/luxury-car-rental/${m.slug}`,
      variants: variantsOf(m),
      features: featuresOf(m),
      card,
      weddingHref: m.wedding && routeExists(`/wedding/cars/${m.wedding}`) ? `/wedding/cars/${m.wedding}` : null,
      pages: (m.pages || []).filter((p) => routeExists(p)),
      priceText: card ? `₹${card.perKm}/km` : 'Written quote',
    };
  });
}

export function isLuxuryCity(slug) { return LUXURY_CITY_SLUGS.includes(slug); }
export function isLuxuryModel(slug) { return MODEL_DEFS.some((m) => m.slug === slug); }
export function getLuxuryParams() {
  return [...LUXURY_CITY_SLUGS.map((slug) => ({ slug })), ...MODEL_DEFS.map((m) => ({ slug: m.slug }))];
}

const CORRIDOR_CANDIDATES = ['delhi', 'agra', 'jaipur', 'chandigarh', 'dehradun', 'haridwar', 'rishikesh', 'amritsar', 'shimla', 'manali', 'udaipur', 'jodhpur', 'lucknow', 'mathura', 'neemrana', 'mussoorie', 'nainital', 'jim-corbett', 'ayodhya', 'varanasi', 'jaisalmer', 'mount-abu'];

const innova = () => luxuryModels().find((m) => m.key === 'innova');

/** The city page: the fleet read for one city, with the city's own uses and roads. */
export function getLuxuryCityData(citySlug) {
  if (!isLuxuryCity(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const name = city.displayName;
  const models = luxuryModels();
  const inn = models.find((m) => m.key === 'innova');
  const slug = `luxury-car-rental/${citySlug}`;
  const uses = [
    { href: `/wedding/${citySlug}`, label: `Weddings in ${name}`, note: 'decorated entry car' },
    { href: `/corporate-transportation-service/${citySlug}`, label: `Corporate travel in ${name}`, note: 'executive movement' },
    { href: `/airport-service/${citySlug}`, label: `Airport transfers, ${name}`, note: 'meet and greet' },
    { href: `/outstation-cabs/${citySlug}`, label: `Outstation from ${name}`, note: 'the corridors' },
    { href: `/local-taxi/${citySlug}`, label: `A day in ${name}`, note: 'hourly packages' },
  ].filter((u) => routeExists(u.href));
  const corridors = [...new Set([...city.popular.map((p) => p.toLowerCase().replace(/\s+/g, '-')), ...CORRIDOR_CANDIDATES])].filter((d) => d && d !== citySlug).map((d) => ({ href: `/${citySlug}-to-${d}`, name: titleCase(d) })).filter((r) => routeExists(r.href)).slice(0, 8);

  const intro =
    `Luxury car rental in ${name} with a chauffeur: Audi, BMW and Mercedes-Benz sedans and SUVs, the Toyota Fortuner, the Innova Crysta and a decorated vintage car for a wedding entry. ` +
    `The Innova Crysta is on the published rate card at ₹${inn.card.perKm}/km with the ${OUTSTATION_MIN_KM} km a day minimum, so a day out of ${name} starts at ${rupees(inn.card.dayFare)} and a half-day in the city at ${rupees(inn.card.localBase)}. ` +
    `The premium models are quoted in writing for the trip, with the car named, because their rates vary by model and date and are not on the card. The chauffeur and fuel are in every quote; tolls and parking at actual.`;

  const faqs = [
    { question: `Which luxury cars can I hire in ${name}?`, answer: `Audi (A4, A6, A8, Q7), BMW (3, 5 and 7 Series, X5), Mercedes-Benz (C, E and S-Class, GLC), the Toyota Fortuner, the Innova Crysta and vintage cars for a wedding entry, each with a chauffeur. The model is named on the written quote and the car that reports is the car quoted.` },
    { question: `What does a luxury car cost in ${name}?`, answer: `The Innova Crysta is on the published card: ₹${inn.card.perKm}/km outstation with a ${OUTSTATION_MIN_KM} km a day minimum (${rupees(inn.card.dayFare)} a day), or ${rupees(inn.card.localBase)} for the 4-hour, 40 km half-day package in the city. Audi, BMW, Mercedes-Benz, the Fortuner and the vintage cars are quoted in writing for the trip, because the rate depends on the model, the date and the use; the quote names the car, the hours or kilometres, and what is at actual.` },
    { question: `Can I book a luxury car for a wedding in ${name}?`, answer: `Yes. A decorated sedan or vintage car for the entry and the vidai, booked by the event${uses.find((u) => u.href.startsWith('/wedding/')) ? `; the wedding page for ${name} and the car pages carry the decoration options` : ''}. The model, the hours and the decoration are fixed on the written quote.` },
    { question: `Is the chauffeur included, and what about fuel and tolls?`, answer: 'The chauffeur and fuel are in every luxury quote. Tolls, parking, state entry taxes and, on an overnight trip, the chauffeur\'s night allowance are at actual and itemised. GST invoice on request.' },
    { question: `Can I take a luxury car out of ${name} for a few days?`, answer: `Yes. Outstation hire is billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum, the same basis as every vehicle on this site; the Innova Crysta at its card rate and the premium models at the quoted rate.${corridors.length ? ` The corridor pages from ${name} (${corridors.slice(0, 4).map((c) => c.name).join(', ')}) give the distance and the drive.` : ''}` },
    { question: 'How far ahead should a luxury car be booked?', answer: 'Wedding dates and the S-Class, A8 and 7 Series book out first, so the earlier the written quote is confirmed the surer the car; an executive sedan or the Innova Crysta for a day in the city can usually be arranged at a day\'s notice.' },
  ];

  const title = tightenTitle(`Luxury Car Rental in ${name} with Driver | Audi, BMW, Mercedes`);
  const description = tightenDescription(`Luxury car rental in ${name} with chauffeur: Audi, BMW, Mercedes, Fortuner, Innova Crysta (₹${inn.card.perKm}/km on the card) and vintage cars for weddings. Written quote, driver and fuel included. Call 7668570551.`);
  return {
    kind: 'city', slug, citySlug, city, models, innova: inn, uses, corridors, intro, faqs,
    // A locality record's hero is a tempo photograph; a luxury page shows the luxury car instead.
    image: placeHero(name) || (isPlacePhoto(city.image) ? city.image : null) || '/images/wedding/luxury_car.jpg',
    otherCities: LUXURY_CITY_SLUGS.filter((s) => s !== citySlug).map((s) => ({ slug: s, name: resolveTempoSeaterCity(s)?.displayName || titleCase(s), href: `/luxury-car-rental/${s}` })),
    meta: { title, description, keywords: `luxury car rental ${name.toLowerCase()}, luxury car hire ${name.toLowerCase()} with driver, audi on rent ${name.toLowerCase()}, bmw on rent ${name.toLowerCase()}, mercedes on rent ${name.toLowerCase()}, fortuner on rent ${name.toLowerCase()}, wedding car rental ${name.toLowerCase()}, premium car rental ${name.toLowerCase()}` },
  };
}

/** The model page: one model across the twelve cities. */
export function getLuxuryModelData(modelSlug) {
  const m = luxuryModels().find((x) => x.slug === modelSlug);
  if (!m) return null;
  const slug = `luxury-car-rental/${m.slug}`;
  const cities = LUXURY_CITY_SLUGS.map((s) => ({ slug: s, name: resolveTempoSeaterCity(s)?.displayName || titleCase(s), href: `/luxury-car-rental/${s}` }));
  const others = luxuryModels().filter((x) => x.slug !== m.slug);
  const isVintage = m.key === 'vintage';
  const intro = m.card
    ? `${m.name} on rent with a chauffeur, in ${cities.length} cities of North India. It is on the published rate card at ₹${m.card.perKm}/km outstation with the ${OUTSTATION_MIN_KM} km a day minimum, so a day starts at ${rupees(m.card.dayFare)}, and at ${rupees(m.card.localBase)} for the 4-hour, 40 km half-day package in the city. ${m.lead} The chauffeur and fuel are in the fare; tolls and parking at actual.`
    : `${m.name} on rent with a chauffeur, in ${cities.length} cities of North India. ${m.lead} ${isVintage ? 'A vintage car is quoted by the event: the hours, the decoration and the photographs stop, in writing.' : 'The rate is quoted in writing for the trip, with the variant named, because it depends on the model, the date and the use and is not on the published per-kilometre card.'} The chauffeur and fuel are in every quote; tolls and parking at actual.`;
  const faqs = [
    { question: `Which ${m.name} variants are available?`, answer: `${m.variants.map((v) => `${v.name} (${v.type}, ${v.capacity.toLowerCase()})`).join('; ')}. The variant that reports is the one named on the written quote.` },
    { question: `What does a ${m.name} cost to hire?`, answer: m.card ? `₹${m.card.perKm}/km outstation on the published card, billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum (${rupees(m.card.dayFare)} a day); ${rupees(m.card.localBase)} for the 4-hour, 40 km half-day in the city, extra kilometres at ₹${m.card.perKm}. Fuel and the chauffeur are included; tolls and parking at actual.` : `It is quoted in writing for the trip rather than from a per-kilometre card, because the rate depends on the variant, the date and whether it is a wedding entry, an executive day or an outstation run. Tell dispatch the city, the dates and the use and the quote names the car and everything that is at actual.` },
    { question: `In which cities can I hire a ${m.name}?`, answer: `${cities.map((c) => c.name).join(', ')}. Each city page lists the uses and the roads out of that city.` },
    ...(m.weddingHref ? [{ question: `Can the ${m.name} be decorated for a wedding?`, answer: `Yes; the wedding page for the ${m.name} carries the decoration options and the entry and vidai use. The decoration is agreed on the written quote.` }] : []),
    { question: 'Is the chauffeur included?', answer: 'Yes. Every luxury booking is chauffeur-driven; the chauffeur and fuel are in the fare, and on an overnight trip the night allowance is at actual.' },
  ];
  const title = tightenTitle(`${m.name} on Rent with Driver${m.card ? ` ₹${m.card.perKm}/km` : ''} | Triveni Cabs`);
  const description = tightenDescription(`${m.name} on rent with chauffeur in ${cities.length} North India cities: ${m.variants.map((v) => v.name).join(', ')}. ${m.card ? `₹${m.card.perKm}/km on the rate card, ${OUTSTATION_MIN_KM} km a day minimum.` : 'Written quote for the trip, driver and fuel included.'} Call 7668570551.`);
  return { kind: 'model', slug, model: m, cities, others, intro, faqs, image: m.image, meta: { title, description, keywords: `${m.name.toLowerCase()} on rent, ${m.name.toLowerCase()} on rent with driver, ${m.name.toLowerCase()} hire, ${m.name.toLowerCase()} rental per km, ${m.name.toLowerCase()} for wedding, luxury car rental` } };
}

export function getLuxuryData(slug) {
  return isLuxuryCity(slug) ? getLuxuryCityData(slug) : getLuxuryModelData(slug);
}

export function buildLuxuryMetadata(slug) {
  const d = getLuxuryData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.slug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = d.kind === 'city' ? `Luxury Car Rental in ${d.city.displayName} with Chauffeur | Triveni Cabs™` : `${d.model.name} on Rent with Chauffeur | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.slug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildLuxuryJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.slug}`;
  const today = getContentUpdatedOn(`/${d.slug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const isCity = d.kind === 'city';
  const name = isCity ? `Luxury Car Rental in ${d.city.displayName}` : `${d.model.name} on Rent`;
  const howTo = getHowToSchema({
    name: `How to book ${isCity ? `a luxury car in ${d.city.displayName}` : `a ${d.model.name}`}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Share the occasion', text: 'Call 7668570551 or WhatsApp the city, the dates, the use (wedding, executive day, airport, outstation) and the model you have in mind.' },
      { name: 'Get the written quote', text: `The quote names the car${isCity ? '; the Innova Crysta at its card rate, the premium models at the quoted rate' : d.model.card ? ` at ₹${d.model.card.perKm}/km` : ' at the quoted rate'}, with the hours or the kilometres and everything that is at actual.` },
      { name: 'Confirm', text: 'Approve the quote; the car and the chauffeur are assigned and the chauffeur\'s details shared before the day.' },
      { name: 'The car reports', text: 'At the agreed point and time, decorated where the booking says so.' },
    ],
  });
  const article = getArticleSchema({ slug: d.slug, headline: `${name}: models, what it costs and how to book`, description: d.meta.description, image: d.image, datePublished: '2026-12-13', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const inn = isCity ? d.innova : d.model.card ? d.model : null;
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Luxury Car Rental', item: `${SITE_URL}/luxury-car-rental-delhi-with-driver` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = isCity ? getCityPlaceSchema(d.citySlug, { idSlug: d.slug }) : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Luxury car rental with chauffeur', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: isCity ? [{ '@type': 'City', name: d.city.displayName }, { '@type': 'State', name: d.city.state }] : d.cities.map((c) => ({ '@type': 'City', name: c.name })),
        ...(inn && inn.card ? { offers: { '@type': 'Offer', url, name: `${inn.name} per km`, priceCurrency: 'INR', price: String(inn.card.perKm), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(inn.card.perKm), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' } } } : {}),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#fleet`, name: isCity ? `Luxury cars for hire in ${d.city.displayName}` : `${d.model.name} variants`, itemListElement: (isCity ? d.models.map((m) => ({ name: m.name, href: m.href })) : d.model.variants.map((v) => ({ name: v.name }))).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, ...(x.href ? { url: `${SITE_URL}${x.href}` } : {}) })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
