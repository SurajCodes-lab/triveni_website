// Per-seater tempo traveller pages by city (new-pages list, phase 3, 12 December 2026):
// /tempo-traveller/{city}/{12|16|17|20|26}-seater for thirty-two cities (eighteen in
// phase 3, fourteen more in phase 4). Each page is
// the national seater page's data (vehicleTypeData) read against one city: the
// city's own record (tempoCities, or the NCR locality dataset for Faridabad,
// Ghaziabad, Greater Noida and Gurgaon), the corridor pages the site has built
// from that city, the per-city group-hire notes where they exist, and the
// group rate card for every figure. Nothing here is typed: rates come from
// groupVehicleRates.js, the minimum from pricing.js.
import { tempoCities, tempoRoutes } from './tempoTravellerData';
import { getNcrLocality } from './ncrLocalityData';
import { vehicleTypeData, getVehicleSeaterData } from './vehicleTypeData';
import { rateFor, rateFrom, rateText } from './groupVehicleRates';
import { OUTSTATION_MIN_KM, rupees, groupDigits } from './pricing';
import { getGroupVehicleCityLocal } from './groupVehicleCityLocal';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { placeGallery } from './placeImages';

const SITE_URL = 'https://www.trivenicabs.in';
const TYPE = 'tempo-traveller';

export const TEMPO_SEATER_CITY_SLUGS = [
  'agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi',
  'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer',
  // phase 4 (13 December 2026)
  'jodhpur', 'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar',
  'rishikesh', 'shimla', 'udaipur', 'varanasi',
];
export const TEMPO_SEATER_KEYS = ['12', '16', '17', '20', '26'];

const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Destinations tried for the corridor list when the city has no tempoRoutes
// array of its own; only the ones whose /{city}-to-{dest} page is built survive.
const CORRIDOR_CANDIDATES = [
  'delhi', 'agra', 'jaipur', 'haridwar', 'rishikesh', 'chandigarh', 'dehradun', 'mathura', 'vrindavan',
  'jim-corbett', 'jodhpur', 'jaisalmer', 'udaipur', 'ajmer', 'pushkar', 'amritsar', 'manali', 'shimla',
  'lucknow', 'ayodhya', 'jhansi', 'orchha', 'khajuraho', 'shivpuri', 'mussoorie', 'nainital', 'neemrana',
  'bharatpur', 'varanasi', 'ahmedabad', 'mount-abu', 'dalhousie', 'dharamshala', 'kasauli', 'lansdowne',
];

/** The city behind a slug: a tempoCities record or an NCR locality that publishes tempo pages. */
export function resolveTempoSeaterCity(slug) {
  const entry = Object.entries(tempoCities).find(([, c]) => c.slug === slug);
  if (entry) {
    const [key, c] = entry;
    return {
      key, kind: 'city', slug, name: c.name, displayName: c.name, state: c.state, region: c.region,
      landmark: c.landmark, tagline: c.tagline, image: c.image, popular: c.popularDestinations || [], pickupAreas: [],
    };
  }
  const p = getNcrLocality(slug);
  if (p && (p.vehicles || []).includes(TYPE)) {
    return {
      key: p.name, kind: 'locality', slug, name: p.name, displayName: p.displayName || p.name, state: p.state,
      region: p.region, landmark: p.landmark, tagline: p.tagline, image: p.heroImage,
      popular: (tempoRoutes[p.name] || []).slice(0, 4).map((r) => r.name), pickupAreas: p.pickupAreas || [],
    };
  }
  return null;
}

function corridorsFrom(city) {
  const named = (tempoRoutes[city.key] || []).map((r) => slugify(r.name));
  const tried = [...new Set([...named, ...city.popular.map(slugify), ...CORRIDOR_CANDIDATES])].filter((d) => d && d !== city.slug);
  return tried.map((d) => `${city.slug}-to-${d}`).filter((s) => routeExists(`/${s}`));
}

const titleCase = (slug) => slug.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

export function getTempoSeaterCityParams() {
  const out = [];
  for (const route of TEMPO_SEATER_CITY_SLUGS) for (const k of TEMPO_SEATER_KEYS) out.push({ route, seater: `${k}-seater` });
  return out;
}

export function isTempoSeaterKey(seater) {
  const m = /^(\d+)-seater$/.exec(String(seater || ''));
  return !!m && TEMPO_SEATER_KEYS.includes(m[1]);
}

/** The data object VehicleSeaterClient renders, for one city and one seater. */
export function getTempoSeaterCityData(citySlug, seater) {
  if (!TEMPO_SEATER_CITY_SLUGS.includes(citySlug) || !isTempoSeaterKey(seater)) return null;
  const seats = seater.replace('-seater', '');
  const city = resolveTempoSeaterCity(citySlug);
  const national = getVehicleSeaterData(TYPE, seats);
  if (!city || !national) return null;

  const band = rateFor('deluxe', Number(seats));
  const from = band.range[0];
  const bandText = rateText('deluxe', Number(seats));
  const dayFare = OUTSTATION_MIN_KM * from;
  const slug = `${TYPE}/${citySlug}/${seater}`;
  const parentHref = `/${TYPE}/${citySlug}`;
  const corridors = corridorsFrom(city);
  const destNames = corridors.slice(0, 6).map((s) => titleCase(s.split('-to-')[1]));
  const local = getGroupVehicleCityLocal(citySlug);
  const name = `${seats} Seater in ${city.displayName}`;
  const fullName = `${seats} Seater Tempo Traveller in ${city.displayName}`;

  const intro =
    `A ${seats}-seater tempo traveller in ${city.displayName} seats ${national.capacity.toLowerCase()} with room for ${national.luggage.toLowerCase()}, ` +
    `and suits ${national.blurb.toLowerCase()}. Outstation hire from ${city.displayName} is ${bandText}, billed on the distance both ways ` +
    `with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of the city starts at ${rupees(dayFare)}; fuel, the driver and AC are in the fare, ` +
    `and tolls, parking, state permits and the driver's night allowance are at actual.`;

  const pickupAnswer = city.kind === 'locality' && city.pickupAreas.length
    ? `Anywhere in ${city.displayName}: ${city.pickupAreas.slice(0, 8).join(', ')} and the rest of the city, with the pickup point agreed when you book.`
    : `Anywhere in ${city.displayName}: hotels, homes, the railway station and ${city.landmark}, with the pickup point and time agreed when you book.`;

  const faqs = [
    {
      question: `How much does a ${seats} seater tempo traveller cost in ${city.displayName}?`,
      answer: `Outstation hire from ${city.displayName} is ${bandText} for the ${seats}-seater, billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of ${city.displayName} starts at ${rupees(dayFare)}. Fuel, the driver and AC are in the fare; tolls, parking, state permits and the driver's night allowance are at actual and shown before travel.`,
    },
    {
      question: `How many people does the ${seats} seater carry?`,
      answer: `${national.capacity}, with ${national.luggage.toLowerCase()} of luggage. It is the right size for ${national.blurb.toLowerCase()}; for a larger party see the other seaters listed on this page.`,
    },
    { question: `Where in ${city.displayName} do you pick up?`, answer: pickupAnswer },
    ...(destNames.length ? [{
      question: `Which outstation trips from ${city.displayName} suit a ${seats} seater?`,
      answer: `The routes groups book most from ${city.displayName} are ${destNames.join(', ')}. Each corridor page on this site gives the distance and the fare for every seater, and the ${seats}-seater is quoted at the same ${bandText} on all of them.`,
    }] : []),
    ...(local && (local.boarding || local.terrain) ? [{
      question: `Anything to plan for with a group in ${city.displayName}?`,
      answer: local.boarding || local.terrain,
    }] : []),
    {
      question: `Can I book the ${seats} seater for a local day in ${city.displayName}?`,
      answer: `Yes. A local sightseeing or event day in ${city.displayName} is quoted as an 8-hour, 80 km package on request; once a day runs beyond that, the outstation rate of ${bandText} with the ${OUTSTATION_MIN_KM} km minimum applies.`,
    },
    ...national.faqs.slice(1, 3),
  ];

  const otherSeaters = TEMPO_SEATER_KEYS.filter((k) => k !== seats).map((k) => {
    const d = getVehicleSeaterData(TYPE, k);
    return { ...d, name: `${k} Seater`, slug: `${TYPE}/${citySlug}/${k}-seater` };
  });

  const otherTypes = [
    { typeSlug: 'force-urbania', cls: 'urbania' },
    { typeSlug: 'maharaja-tempo-traveller', cls: 'maharaja' },
  ].filter(({ typeSlug }) => routeExists(`/${typeSlug}/${citySlug}`)).map(({ typeSlug, cls }) => {
    const t = vehicleTypeData[typeSlug];
    return {
      slug: `${typeSlug}/${citySlug}`, type: t.type, kicker: `${t.type} · ${city.displayName}`,
      tagline: `${t.capacity}, the same booking from ${city.displayName}`, image: t.image, accent: t.accent, perKm: rateFrom(cls, 12),
    };
  });

  const title = tightenTitle(`${seats} Seater Tempo Traveller in ${city.displayName} ₹${groupDigits(from)}/km`);
  const description = tightenDescription(
    `${seats}-seater AC tempo traveller in ${city.displayName} ${bandText}, ${OUTSTATION_MIN_KM} km a day minimum (${rupees(dayFare)} a day); fuel and driver included, tolls extra. Call 7668570551.`,
  );

  return {
    ...national,
    slug,
    citySlug,
    city,
    name,
    fullName,
    typeSlugHref: parentHref,
    typeShortName: `Tempo Traveller in ${city.displayName}`,
    kicker: `Tempo Traveller · ${city.displayName} · ${seats} seats`,
    heroTitle: fullName,
    heroSubtitle: intro,
    intro,
    whyChooseTitle: `Why book the ${seats} seater in ${city.displayName}`,
    stats: [
      { value: `${seats} seats`, label: national.capacity },
      { value: `₹${groupDigits(from)}/km`, label: 'Outstation rate' },
      { value: rupees(dayFare), label: `${OUTSTATION_MIN_KM} km day, from` },
      { value: '24/7', label: 'Booking & support' },
    ],
    specs: [
      ['Pickup city', `${city.displayName}, ${city.state}`],
      ['Seating capacity', national.capacity],
      ['Vehicle model', national.specs.find((s) => s[0] === 'Vehicle model')?.[1] || 'Force Traveller'],
      ['Outstation rate', `${bandText} (min ${OUTSTATION_MIN_KM} km/day)`],
      [`A full day out of ${city.displayName}`, `${rupees(dayFare)} before tolls, parking and permits`],
      ['Luggage capacity', national.luggage],
      ['Air conditioning', 'Fully AC, front + rear vents'],
      ['Driver', 'Experienced, verified, uniformed — included'],
    ],
    comparison: `Every seater from ${city.displayName} is quoted at the published group rate card, both ways, with the ${OUTSTATION_MIN_KM} km a day minimum stated before you book. Larger groups step up a seater; a wedding party can ask for the Maharaja seats.`,
    cities: TEMPO_SEATER_CITY_SLUGS.filter((s) => s !== citySlug).map((s) => resolveTempoSeaterCity(s)?.displayName || titleCase(s)),
    citiesTitle: `Seater pages for other cities`,
    citiesDesc: `The same ${seats}-seater, quoted the same way, from the other cities Triveni Cabs™ runs group vehicles out of.`,
    routes: corridors,
    routesTitle: `Popular routes from ${city.displayName}`,
    routesLabel: `Corridor pages from ${city.displayName}`,
    faqs,
    otherSeaters,
    otherTypes,
    meta: { title, description, keywords: `${seats} seater tempo traveller ${city.displayName.toLowerCase()}, ${seats} seater tempo traveller in ${city.displayName.toLowerCase()}, tempo traveller ${city.displayName.toLowerCase()} ${seats} seater, ${seats} seater tempo traveller on rent in ${city.displayName.toLowerCase()}, ${seats} seater tempo traveller price ${city.displayName.toLowerCase()}, ${national.meta.keywords}` },
    perKm: from,
    bandText,
    dayFare,
    // phase 5 follow-up (14 December 2026): the city's own photographs, where the bank has them
    cityGallery: placeGallery(city.displayName, 5),
    cityGalleryTitle: `${city.displayName}, where the road starts`,
  };
}

export function buildTempoSeaterCityMetadata(citySlug, seater) {
  const d = getTempoSeaterCityData(citySlug, seater);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.slug}`;
  const ogTitle = `${d.fullName} — ${d.capacity}, ${d.bandText} | Triveni Cabs™`;
  return {
    title: d.meta.title,
    description: d.meta.description,
    keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `/${d.slug}` },
    openGraph: {
      title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™',
      images: [{ url: `${SITE_URL}${d.image}`, width: 1200, height: 630, alt: `${d.fullName} — Triveni Cabs` }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [`${SITE_URL}${d.image}`] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildTempoSeaterCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.slug}`;
  const today = getContentUpdatedOn(`/${d.slug}`) || getTodayDate();
  const seats = d.seats;
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const howTo = getHowToSchema({
    name: `How to book a ${seats} seater tempo traveller in ${d.city.displayName}`,
    description: `Four steps from enquiry to pickup in ${d.city.displayName}.`,
    totalTime: 'PT5M',
    steps: [
      { name: 'Share your trip', text: `Call 7668570551 or WhatsApp the dates, the pickup point in ${d.city.displayName}, the destination and the group size.` },
      { name: 'Get the quote', text: `The ${seats}-seater is ${d.bandText} on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum; tolls, parking and permits are listed separately.` },
      { name: 'Confirm', text: `Approve the written quote; the vehicle and driver are assigned and the driver's details shared before travel.` },
      { name: 'Travel', text: `Pickup anywhere in ${d.city.displayName} at the agreed time, with one driver for the whole trip.` },
    ],
  });
  const article = getArticleSchema({
    slug: d.slug,
    headline: `${d.fullName}: capacity, fare and booking`,
    description: d.meta.description,
    image: d.image,
    datePublished: '2026-12-12',
    dateModified: today,
    authorName: 'editorial',
    speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'],
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.fullName, description: d.meta.description,
        isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable,
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Tempo Traveller', item: `${SITE_URL}/tempo-traveller` },
          { '@type': 'ListItem', position: 3, name: `Tempo Traveller in ${d.city.displayName}`, item: `${SITE_URL}${d.typeSlugHref}` },
          { '@type': 'ListItem', position: 4, name: `${seats} Seater`, item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, serviceType: 'Tempo Traveller Rental', name: `${d.fullName} — Triveni Cabs™`,
        description: d.intro, url,
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.city.displayName }, { '@type': 'State', name: d.city.state }],
        offers: {
          '@type': 'Offer', url, priceCurrency: 'INR', price: String(d.perKm), availability: 'https://schema.org/InStock',
          priceSpecification: { '@type': 'UnitPriceSpecification', price: String(d.perKm), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' },
        },
        ...(aggregateRating ? { aggregateRating } : {}),
        ...(review ? { review } : {}),
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      },
      howTo,
      article,
    ],
  };
}
