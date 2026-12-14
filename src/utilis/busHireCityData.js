// Bus and coach hire by city (new-pages list, phase 4, 13 December 2026):
// /bus-hire/{city} for thirty cities. The page is the published bus card read
// against one city: the eight coaches with their rate bands, driver allowance
// and local minimum exactly as busFleet.js publishes them; a day's outstation
// hire as the published daily minimum at the lower bound of each band; the bus
// routes the site has built from the city where it has them, otherwise the
// corridor pages; the bus stands the site has a page for; the per-city group-hire
// notes where they exist. Nothing here is typed: every figure is the card's or
// is computed from the card and the engine's minimum.
import { busFleet } from './busFleet';
import { busRateFor, BUS_RATE_FLOOR, BUS_RATE_CEILING } from './busFleetRates';
import { busRoutes } from './busRoutesData';
import { busStands } from './busStandData';
import { OUTSTATION_MIN_KM, rupees } from './pricing';
import { getGroupVehicleCityLocal } from './groupVehicleCityLocal';
import { resolveTempoSeaterCity, TEMPO_SEATER_CITY_SLUGS, TEMPO_SEATER_KEYS } from './tempoSeaterCityData';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { placeGallery, placeHero, isPlacePhoto } from './placeImages';

const SITE_URL = 'https://www.trivenicabs.in';

export const BUS_HIRE_CITY_SLUGS = [
  'agra', 'ahmedabad', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala',
  'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow',
  'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla',
  // phase 5
  'udaipur', 'varanasi',
];

const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const titleCase = (slug) => slug.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
const seatsOf = (b) => parseInt(b.seaterType, 10);
const highOf = (rate) => { const m = String(rate || '').match(/(\d+)\s*-\s*₹?\s*(\d+)/); return m ? Number(m[2]) : null; };
const allowanceOf = (b) => { const m = String(b.driverAllowance || '').match(/(\d[\d,]*)/); return m ? Number(m[1].replace(/,/g, '')) : null; };

const CORRIDOR_CANDIDATES = [
  'delhi', 'agra', 'jaipur', 'haridwar', 'rishikesh', 'chandigarh', 'dehradun', 'mathura', 'vrindavan', 'jim-corbett',
  'jodhpur', 'jaisalmer', 'udaipur', 'ajmer', 'pushkar', 'amritsar', 'manali', 'shimla', 'lucknow', 'ayodhya', 'jhansi',
  'orchha', 'khajuraho', 'shivpuri', 'mussoorie', 'nainital', 'neemrana', 'bharatpur', 'varanasi', 'ahmedabad', 'mount-abu',
  'dalhousie', 'dharamshala', 'kasauli', 'lansdowne', 'bikaner', 'gwalior', 'kedarnath', 'badrinath', 'katra',
];

/** The eight coaches as the card publishes them, with the figures a page computes from the card. */
export function busHireFleet() {
  return busFleet.map((b) => {
    const seats = seatsOf(b);
    const from = busRateFor(seats);
    return {
      seats, name: b.name, capacity: b.capacity, band: b.ratePerKm, from, high: highOf(b.ratePerKm),
      driverAllowance: b.driverAllowance, driverAllowanceNum: allowanceOf(b), localMinimum: b.minimumCharge,
      idealFor: b.idealFor, features: b.features || [], image: b.image,
      dayFare: from ? OUTSTATION_MIN_KM * from : null,
    };
  }).filter((b) => b.seats && b.from);
}

export function getBusHireCityParams() {
  return BUS_HIRE_CITY_SLUGS.map((city) => ({ city }));
}

/** Everything the bus-hire city page renders, or null for a slug the list does not carry. */
export function getBusHireCityData(citySlug) {
  if (!BUS_HIRE_CITY_SLUGS.includes(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const fleet = busHireFleet();
  const smallest = fleet[0];
  const largest = fleet[fleet.length - 1];
  const slug = `bus-hire/${citySlug}`;

  // Bus routes the site has built from this city, with the record's own distance and time.
  const busFrom = (busRoutes[city.name] || [])
    .map((r) => ({ name: r.name, type: r.type, distance: r.distance, duration: r.duration, href: `/bus-routes/${citySlug}-to-${slugify(r.name)}` }))
    .filter((r) => routeExists(r.href));
  // Otherwise the corridor pages, which carry the distance and every vehicle's fare.
  const corridors = busFrom.length ? [] : [...new Set([...city.popular.map(slugify), ...CORRIDOR_CANDIDATES])]
    .filter((d) => d && d !== citySlug)
    .map((d) => ({ name: titleCase(d), href: `/${citySlug}-to-${d}` }))
    .filter((r) => routeExists(r.href));
  const destNames = (busFrom.length ? busFrom : corridors).slice(0, 6).map((r) => r.name);

  const stands = Object.entries(busStands)
    .filter(([, s]) => s.city === city.name)
    .map(([standSlug, s]) => ({ name: s.name, area: s.area, href: `/bus-stand-taxi/${standSlug}` }))
    .filter((s) => routeExists(s.href));

  const local = getGroupVehicleCityLocal(citySlug);
  const seaterLinks = TEMPO_SEATER_CITY_SLUGS.includes(citySlug)
    ? TEMPO_SEATER_KEYS.map((k) => ({ label: `${k} seater`, href: `/tempo-traveller/${citySlug}/${k}-seater` })).filter((l) => routeExists(l.href))
    : [];
  const tempoHref = routeExists(`/tempo-traveller/${citySlug}`) ? `/tempo-traveller/${citySlug}` : null;
  const pickupLine = city.kind === 'locality' && city.pickupAreas.length
    ? `${city.pickupAreas.slice(0, 6).join(', ')} and the rest of ${city.displayName}`
    : `hotels, schools, offices, the railway station and ${city.landmark} in ${city.displayName}`;

  const intro =
    `Bus and coach hire in ${city.displayName}: ${smallest.seats} to ${largest.seats} seater AC coaches with a driver, ` +
    `from ₹${smallest.from}/km for the ${smallest.seats}-seater to ₹${largest.from}/km for the ${largest.seats}-seater, billed on the distance both ways ` +
    `with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of ${city.displayName} starts at ${rupees(smallest.dayFare)} for the smallest coach. ` +
    `The driver's allowance is ${smallest.driverAllowance.replace('/day', ' a day')} for the ${smallest.seats}-seater and rises with the coach; a local day in the city is ` +
    `${smallest.localMinimum.replace(' (8 hrs / 100 km)', ' for 8 hours or 100 km')} upwards. Fuel and AC are in the rate; tolls, parking and state permits are at actual.`;

  const faqs = [
    {
      question: `How much does it cost to hire a bus in ${city.displayName}?`,
      answer: `Outstation coach hire from ${city.displayName} runs from ₹${smallest.from}/km for a ${smallest.seats}-seater to ₹${largest.from}/km for a ${largest.seats}-seater, billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day starts at ${rupees(smallest.dayFare)} for the ${smallest.seats}-seater and ${rupees(largest.dayFare)} for the ${largest.seats}-seater before the driver's allowance (${smallest.driverAllowance} to ${largest.driverAllowance}). Fuel and AC are in the rate; tolls, parking and state permits are at actual and listed before travel.`,
    },
    {
      question: `What is the minimum for a bus booked within ${city.displayName} for a day?`,
      answer: `A local day runs on the card's 8-hour, 100 km package: ${smallest.localMinimum.replace(' (8 hrs / 100 km)', '')} for the ${smallest.seats}-seater rising to ${largest.localMinimum.replace(' (8 hrs / 100 km)', '')} for the ${largest.seats}-seater, with extra hours and kilometres at the coach's published rate. Once a day leaves the city, the outstation rate and the ${OUTSTATION_MIN_KM} km minimum apply.`,
    },
    {
      question: `Which coach size suits my group in ${city.displayName}?`,
      answer: fleet.map((b) => `${b.seats} seats for ${b.idealFor.toLowerCase()}`).join('; ') + `. For groups under ${smallest.seats}, a tempo traveller is the smaller vehicle${tempoHref ? ` and has its own page for ${city.displayName}` : ''}.`,
    },
    {
      question: `Is a one-way bus from ${city.displayName} cheaper than a round trip?`,
      answer: `No. A coach is billed for the distance both ways whether or not the group returns in it, because the vehicle comes back empty; the ${OUTSTATION_MIN_KM} km a day minimum applies either way. A round trip over several days is the same rate on the same basis, with the driver's allowance for each night away.`,
    },
    {
      question: `Where in ${city.displayName} does the bus pick up?`,
      answer: `Anywhere a coach can stand: ${pickupLine}${stands.length ? `, and the ${stands.map((s) => s.name).join(' and ')} for groups arriving by road` : ''}. The pickup point and time are agreed in writing when you book, and the driver's details are shared before travel.`,
    },
    ...(local && (local.boarding || local.terrain) ? [{
      question: `Anything to plan for with a coach in ${city.displayName}?`,
      answer: [local.boarding, local.terrain].filter(Boolean).join(' '),
    }] : []),
    ...(destNames.length ? [{
      question: `Which trips do groups book a bus for from ${city.displayName}?`,
      answer: `The journeys booked most are ${destNames.join(', ')}. ${busFrom.length ? 'Each has its own bus page with the distance, the drive and the fare for every coach.' : 'Each corridor page on this site gives the distance and the fare for every vehicle, and the coaches are quoted at the card rates on all of them.'}`,
    }] : []),
    {
      question: 'What is included in the per-kilometre rate?',
      answer: `Fuel, AC and the coach itself. The driver's daily allowance is published per coach on the card (${smallest.driverAllowance} for the ${smallest.seats}-seater, ${largest.driverAllowance} for the ${largest.seats}-seater) and is added per day; tolls, parking, state permits and entry taxes are at actual, itemised on the quote. GST invoice on request.`,
    },
  ];

  const title = tightenTitle(`Bus Hire in ${city.displayName} ₹${smallest.from}/km, ${smallest.seats}-${largest.seats} Seater`);
  const description = tightenDescription(
    `Bus and coach hire in ${city.displayName}: ${smallest.seats} to ${largest.seats} seater AC coaches from ₹${smallest.from}/km, ${OUTSTATION_MIN_KM} km a day minimum (${rupees(smallest.dayFare)} a day); fuel and AC included, tolls extra. Call 7668570551.`,
  );

  // the city's own photographs where the bank has them; the hero is the city's, never a tempo photograph
  const gallery = placeGallery(city.displayName, 8);
  const galleryTitle = `${city.displayName}, where the coaches leave from`;
  const image = placeHero(city.displayName) || (isPlacePhoto(city.image) ? city.image : null) || smallest.image;
  // phase 5: the coach-size pages under this city, where the city has them
  const seaterPages = BUS_SEATER_CITY_SLUGS.includes(citySlug) ? BUS_SEATER_KEYS.map((k) => ({ seats: Number(k), href: `/bus-hire/${citySlug}/${k}-seater` })) : [];
  return {
    slug, citySlug, city, fleet, smallest, largest, floor: BUS_RATE_FLOOR, ceiling: BUS_RATE_CEILING,
    busFrom, corridors, stands, local, seaterLinks, tempoHref, intro, faqs, pickupLine, seaterPages, gallery, galleryTitle, image,
    otherCities: BUS_HIRE_CITY_SLUGS.filter((s) => s !== citySlug).map((s) => ({ slug: s, name: resolveTempoSeaterCity(s)?.displayName || titleCase(s) })),
    meta: { title, description, keywords: `bus hire ${city.displayName.toLowerCase()}, bus on rent in ${city.displayName.toLowerCase()}, coach hire ${city.displayName.toLowerCase()}, bus rental ${city.displayName.toLowerCase()}, luxury bus hire ${city.displayName.toLowerCase()}, volvo bus on rent ${city.displayName.toLowerCase()}, mini bus hire ${city.displayName.toLowerCase()}, bus for wedding ${city.displayName.toLowerCase()}, bus for school trip ${city.displayName.toLowerCase()}` },
  };
}

export function buildBusHireCityMetadata(citySlug) {
  const d = getBusHireCityData(citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.slug}`;
  const image = `${SITE_URL}${d.city.image || '/images/bus/hero_section_image.webp'}`;
  const ogTitle = `Bus Hire in ${d.city.displayName} — ${d.smallest.seats} to ${d.largest.seats} Seater AC Coaches from ₹${d.smallest.from}/km | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `/${d.slug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: `Bus hire in ${d.city.displayName} — Triveni Cabs` }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildBusHireCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.slug}`;
  const today = getContentUpdatedOn(`/${d.slug}`) || getTodayDate();
  const c = d.city;
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const howTo = getHowToSchema({
    name: `How to hire a bus in ${c.displayName}`,
    description: `Four steps from enquiry to boarding in ${c.displayName}.`,
    totalTime: 'PT5M',
    steps: [
      { name: 'Share the trip', text: `Call 7668570551 or WhatsApp the dates, the pickup point in ${c.displayName}, the destination and the number of passengers.` },
      { name: 'Choose the coach', text: `${d.smallest.seats} to ${d.largest.seats} seats; the quote names the coach, its rate per kilometre on the distance both ways, the ${OUTSTATION_MIN_KM} km a day minimum and the driver's allowance.` },
      { name: 'Confirm in writing', text: 'Approve the written quote; the coach and driver are assigned and the details shared before travel.' },
      { name: 'Board', text: `The coach reports at the agreed point in ${c.displayName} at the agreed time, with one driver for the whole trip.` },
    ],
  });
  const article = getArticleSchema({
    slug: d.slug,
    headline: `Bus hire in ${c.displayName}: coach sizes, fares and where groups go`,
    description: d.meta.description,
    image: c.image || '/images/bus/hero_section_image.webp',
    datePublished: '2026-12-13',
    dateModified: today,
    authorName: 'editorial',
    speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'],
  });
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.slug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: `Bus Hire in ${c.displayName}`, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Bus Hire', item: `${SITE_URL}/bus-routes` },
          { '@type': 'ListItem', position: 3, name: `Bus Hire in ${c.displayName}`, item: url },
        ],
      },
      {
        '@type': 'Service', '@id': `${url}#service`, serviceType: 'Bus and coach rental', name: `Bus Hire in ${c.displayName} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: c.displayName }, { '@type': 'State', name: c.state }],
        offers: {
          '@type': 'AggregateOffer', url, priceCurrency: 'INR', lowPrice: String(d.floor), highPrice: String(d.ceiling), offerCount: d.fleet.length,
          offers: d.fleet.map((b) => ({ '@type': 'Offer', name: `${b.name} in ${c.displayName}`, priceCurrency: 'INR', price: String(b.from), priceSpecification: { '@type': 'UnitPriceSpecification', price: String(b.from), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' }, availability: 'https://schema.org/InStock' })),
        },
        ...(aggregateRating ? { aggregateRating } : {}),
        ...(review ? { review } : {}),
      },
      { '@type': 'ItemList', '@id': `${url}#fleet`, name: `Coaches for hire in ${c.displayName}`, numberOfItems: d.fleet.length, itemListElement: d.fleet.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: { '@type': 'BusOrCoach', name: b.name, seatingCapacity: b.seats, image: `${SITE_URL}${b.image}` } })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo,
      article,
      ...(place ? [place] : []),
    ],
  };
}

// ---------------------------------------------------------------------------
// Phase 5 (13 December 2026): one page per coach size for the six NCR cities,
// /bus-hire/{city}/{22|27|35|41|45|49|56}-seater. The page is the city page's
// data read for one coach: the card's band, driver allowance and local minimum
// for that size, the day figure on the published minimum, the other sizes in
// the city, and the city's routes, stands and notes.
export const BUS_SEATER_CITY_SLUGS = ['delhi', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'noida'];
export const BUS_SEATER_KEYS = ['22', '27', '35', '41', '45', '49', '56'];

export function getBusSeaterCityParams() {
  const out = [];
  for (const city of BUS_SEATER_CITY_SLUGS) for (const k of BUS_SEATER_KEYS) out.push({ city, seater: `${k}-seater` });
  return out;
}

export function isBusSeaterKey(seater) {
  const m = /^(\d+)-seater$/.exec(String(seater || ''));
  return !!m && BUS_SEATER_KEYS.includes(m[1]);
}

const kindOf = (name) => String(name).replace(/^\d+\s*Seater\s*/i, '');

export function getBusSeaterCityData(citySlug, seater) {
  if (!BUS_SEATER_CITY_SLUGS.includes(citySlug) || !isBusSeaterKey(seater)) return null;
  const base = getBusHireCityData(citySlug);
  if (!base) return null;
  const seats = Number(seater.replace('-seater', ''));
  const coach = base.fleet.find((b) => b.seats === seats);
  if (!coach) return null;
  const c = base.city;
  const name = c.displayName;
  const kind = kindOf(coach.name);
  const slug = `bus-hire/${citySlug}/${seater}`;
  const localMin = coach.localMinimum.replace(' (8 hrs / 100 km)', '');
  const routes = base.busFrom.length ? base.busFrom : base.corridors;
  const destNames = routes.slice(0, 6).map((r) => r.name);
  const otherSizes = base.fleet.filter((b) => b.seats !== seats).map((b) => ({ ...b, href: BUS_SEATER_KEYS.includes(String(b.seats)) ? `/bus-hire/${citySlug}/${b.seats}-seater` : null }));
  const idx = base.fleet.findIndex((b) => b.seats === seats);
  const smaller = idx > 0 ? base.fleet[idx - 1] : null;
  const larger = idx < base.fleet.length - 1 ? base.fleet[idx + 1] : null;
  const otherCities = BUS_SEATER_CITY_SLUGS.filter((s) => s !== citySlug).map((s) => ({ slug: s, name: resolveTempoSeaterCity(s)?.displayName || titleCase(s), href: `/bus-hire/${s}/${seater}` }));

  const intro =
    `A ${seats}-seater ${kind.toLowerCase()} in ${name} carries ${coach.capacity.toLowerCase()} and is the card's size for ${coach.idealFor.toLowerCase()}. ` +
    `Outstation hire from ${name} is ${coach.band}, billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day out of ${name} starts at ${rupees(coach.dayFare)}; ` +
    `the driver's allowance is ${coach.driverAllowance}, and a local day inside the city on the 8-hour, 100 km package is ${localMin}. Fuel and AC are in the rate; tolls, parking and state permits are at actual.`;

  const faqs = [
    {
      question: `How much does a ${seats} seater bus cost in ${name}?`,
      answer: `Outstation hire from ${name} is ${coach.band} for the ${seats}-seater, billed on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum, so a full day starts at ${rupees(coach.dayFare)} before the driver's allowance of ${coach.driverAllowance}. Fuel and AC are in the rate; tolls, parking and state permits are at actual and listed before travel.`,
    },
    {
      question: `What does a ${seats} seater cost for a day inside ${name}?`,
      answer: `${localMin} on the card's 8-hour, 100 km local package, with extra hours and kilometres at the coach's published rate. Once the day leaves the city, the outstation rate and the ${OUTSTATION_MIN_KM} km minimum apply instead.`,
    },
    {
      question: `Is the ${seats} seater the right size, or should I go up or down?`,
      answer: `${coach.capacity} is the ${seats}-seater's capacity; it is the card's pick for ${coach.idealFor.toLowerCase()}.${smaller ? ` The ${smaller.seats}-seater below it is ${smaller.band} for ${smaller.idealFor.toLowerCase()}.` : ''}${larger ? ` The ${larger.seats}-seater above it is ${larger.band} for ${larger.idealFor.toLowerCase()}.` : ''} Every size is quoted on the same basis, so the choice is the headcount and the luggage.`,
    },
    { question: `Where in ${name} does the ${seats} seater pick up?`, answer: `Anywhere a coach can stand: ${base.pickupLine}${base.stands.length ? `, and the ${base.stands.map((s) => s.name).join(' and ')} for groups arriving by road` : ''}. The pickup point and time are agreed in writing when you book.` },
    { question: `Is a one-way ${seats} seater from ${name} cheaper than a round trip?`, answer: `No. A coach is billed for the distance both ways whether or not the group returns in it, because it comes back empty; the ${OUTSTATION_MIN_KM} km a day minimum applies either way, and a multi-day trip adds the driver's allowance for each night away.` },
    ...(base.local && (base.local.boarding || base.local.terrain) ? [{ question: `Anything to plan for with a coach in ${name}?`, answer: [base.local.boarding, base.local.terrain].filter(Boolean).join(' ') }] : []),
    ...(destNames.length ? [{ question: `Where do groups take a ${seats} seater from ${name}?`, answer: `The journeys booked most are ${destNames.join(', ')}. ${base.busFrom.length ? 'Each has its own bus page with the distance, the drive and the fare for every coach.' : 'Each corridor page on this site gives the distance and the fare for every vehicle, the coaches included.'}` }] : []),
    { question: 'What is included in the per-kilometre rate?', answer: `Fuel, AC and the coach. The driver's allowance of ${coach.driverAllowance} is added per day; tolls, parking, state permits and entry taxes are at actual, itemised on the quote. GST invoice on request.` },
  ];

  const title = tightenTitle(`${seats} Seater Bus on Rent in ${name} ₹${coach.from}/km`);
  const description = tightenDescription(`${seats} seater ${kind.toLowerCase()} on rent in ${name}: ${coach.band}, ${OUTSTATION_MIN_KM} km a day minimum (${rupees(coach.dayFare)} a day), driver allowance ${coach.driverAllowance}; fuel and AC included, tolls extra. Call 7668570551.`);

  return { ...base, slug, seats, seater, coach, kind, localMin, otherSizes, smaller, larger, otherCities, intro, faqs, meta: { title, description, keywords: `${seats} seater bus on rent ${name.toLowerCase()}, ${seats} seater bus hire ${name.toLowerCase()}, ${seats} seater ${kind.toLowerCase()} ${name.toLowerCase()}, ${seats} seater bus rental ${name.toLowerCase()} per km, bus hire ${name.toLowerCase()}` } };
}

export function buildBusSeaterCityMetadata(citySlug, seater) {
  const d = getBusSeaterCityData(citySlug, seater);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.slug}`;
  const image = `${SITE_URL}${d.coach.image}`;
  const ogTitle = `${d.seats} Seater Bus on Rent in ${d.city.displayName} — ${d.coach.band} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `/${d.slug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: `${d.coach.name} on rent in ${d.city.displayName}` }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildBusSeaterCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.slug}`;
  const today = getContentUpdatedOn(`/${d.slug}`) || getTodayDate();
  const c = d.city;
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const howTo = getHowToSchema({
    name: `How to book a ${d.seats} seater bus in ${c.displayName}`,
    description: `Four steps from enquiry to boarding in ${c.displayName}.`,
    totalTime: 'PT5M',
    steps: [
      { name: 'Share the trip', text: `Call 7668570551 or WhatsApp the dates, the pickup point in ${c.displayName}, the destination and the headcount.` },
      { name: 'Get the quote', text: `The ${d.seats}-seater is ${d.coach.band} on the distance both ways with a ${OUTSTATION_MIN_KM} km a day minimum; the driver's allowance of ${d.coach.driverAllowance} and the tolls are listed separately.` },
      { name: 'Confirm in writing', text: 'Approve the written quote; the coach and driver are assigned and the details shared before travel.' },
      { name: 'Board', text: `The coach reports at the agreed point in ${c.displayName} at the agreed time.` },
    ],
  });
  const article = getArticleSchema({ slug: d.slug, headline: `${d.seats} seater bus on rent in ${c.displayName}: fare, capacity and where it goes`, description: d.meta.description, image: d.coach.image, datePublished: '2026-12-13', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.slug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: `${d.seats} Seater Bus on Rent in ${c.displayName}`, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Bus Hire', item: `${SITE_URL}/bus-routes` },
        { '@type': 'ListItem', position: 3, name: `Bus Hire in ${c.displayName}`, item: `${SITE_URL}/bus-hire/${d.citySlug}` },
        { '@type': 'ListItem', position: 4, name: `${d.seats} Seater`, item: url },
      ] },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Bus and coach rental', name: `${d.coach.name} on rent in ${c.displayName} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: c.displayName }, { '@type': 'State', name: c.state }],
        offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: String(d.coach.from), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(d.coach.from), priceCurrency: 'INR', unitCode: 'KMT', unitText: 'per km' } },
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'BusOrCoach', '@id': `${url}#coach`, name: d.coach.name, seatingCapacity: d.seats, image: `${SITE_URL}${d.coach.image}` },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
