// Station-to-destination pages (new-pages list, phases 10 and 11, 23 December
// 2026): /railway-station-taxi/{station}/to-{destination} for thirty-seven
// journeys that begin at a station's exit. The station page already listed
// destinations in a table; this is the page for one journey. The distance is
// the station record's own where its table holds the destination, else the
// corridor the site records from the station's city (resolveCorridor); the
// fare is the engine's on that distance for the sedan, the Ertiga and the
// Innova Crysta, and the 12-seater tempo traveller on the group card both ways.
// Nothing is typed here.
import { railwayStations } from './railwayStationData';
import { resolveCorridor, titleCase, slugify } from './roundTripNewRoutes';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { placeHero, placeGallery } from './placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const STATION_LEGS = [
  // phase 10
  ['agra-cantt', 'fatehpur-sikri'], ['agra-cantt', 'mathura'],
  ['anand-vihar', 'agra'], ['anand-vihar', 'dehradun'], ['anand-vihar', 'haridwar'], ['anand-vihar', 'mathura'], ['anand-vihar', 'meerut'], ['anand-vihar', 'rishikesh'],
  ['chandigarh', 'kasauli'], ['chandigarh', 'manali'], ['chandigarh', 'shimla'],
  ['dehradun', 'mussoorie'], ['dehradun', 'rishikesh'],
  ['haridwar', 'dehradun'],
  // phase 11
  ['haridwar', 'mussoorie'], ['haridwar', 'rishikesh'],
  ['jaipur', 'ajmer'], ['jaipur', 'pushkar'],
  ['kalka', 'kasauli'], ['kalka', 'shimla'],
  ['kathgodam', 'almora'], ['kathgodam', 'bhimtal'],
  ['new-delhi', 'agra'], ['new-delhi', 'dehradun'], ['new-delhi', 'haridwar'], ['new-delhi', 'jaipur'], ['new-delhi', 'mathura'], ['new-delhi', 'rishikesh'],
  ['nizamuddin', 'agra'], ['nizamuddin', 'jaipur'], ['nizamuddin', 'mathura'], ['nizamuddin', 'vrindavan'],
  ['old-delhi', 'agra'], ['old-delhi', 'haridwar'],
  ['pathankot', 'dalhousie'], ['pathankot', 'dharamshala'], ['pathankot', 'mcleodganj'],
];
const CITY_OF = { 'agra-cantt': 'agra', 'anand-vihar': 'delhi', 'new-delhi': 'delhi', nizamuddin: 'delhi', 'old-delhi': 'delhi', chandigarh: 'chandigarh', dehradun: 'dehradun', haridwar: 'haridwar', jaipur: 'jaipur', kalka: 'kalka', kathgodam: 'kathgodam', pathankot: 'pathankot' };
const DEST_NAME = { mcleodganj: 'McLeodganj', 'fatehpur-sikri': 'Fatehpur Sikri' };
const CARS = [
  { key: 'sedan', name: 'Sedan (Dzire)', seats: '4 + driver', image: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'Ertiga', seats: '6 + driver', image: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'Innova Crysta', seats: '7 + driver', image: '/images/car/innova_crysta.jpg' },
];

export function getStationLegParams() { return STATION_LEGS.map(([station, dest]) => ({ station, leg: `to-${dest}` })); }
export function isStationLeg(station, leg) { return /^to-/.test(leg || '') && STATION_LEGS.some(([s, d]) => s === station && `to-${d}` === leg); }
export function getStationLegPaths() { return STATION_LEGS.map(([s, d]) => `/railway-station-taxi/${s}/to-${d}`); }
export function legsOf(station) { return STATION_LEGS.filter(([s]) => s === station).map(([, d]) => d); }

export function getStationLegData(stationSlug, leg) {
  if (!isStationLeg(stationSlug, leg)) return null;
  const destSlug = leg.replace(/^to-/, '');
  const station = railwayStations[stationSlug];
  if (!station) return null;
  const destName = DEST_NAME[destSlug] || resolveTempoSeaterCity(destSlug)?.name || titleCase(destSlug);
  const citySlug = CITY_OF[stationSlug] || slugify(station.city);
  // the station's own table first, then the city's corridor
  const fromTable = (station.destinations || []).find((d) => slugify(d.name) === destSlug || slugify(d.name).startsWith(destSlug));
  const c = resolveCorridor(citySlug, destSlug);
  const km = fromTable ? parseInt(fromTable.distance, 10) : c.km;
  if (!km) return null;
  const time = (fromTable && fromTable.time) || c.time || null;
  const fares = Object.fromEntries(CARS.map((v) => [v.key, fareFor(km, v.key)]));
  const tempo = Math.max(km * 2, OUTSTATION_MIN_KM) * rateFrom('deluxe', 12);
  const local = fares.sedan.localPackage;
  const includedKm = LOCAL_PACKAGE.includedKm;

  const destHero = placeHero(destName) || placeHero(destSlug);
  const cityHero = placeHero(station.city) || placeHero(citySlug);
  const image = destHero || cityHero || CARS[0].image;
  const inset = destHero ? { src: CARS[0].image, alt: 'Sedan with driver' } : { src: CARS[0].image, alt: 'Sedan with driver' };
  const gallery = destHero ? placeGallery(destName, 8).length ? placeGallery(destName, 8) : placeGallery(destSlug, 8) : [];
  const otherLegs = legsOf(stationSlug).filter((d) => d !== destSlug).map((d) => ({ href: `/railway-station-taxi/${stationSlug}/to-${d}`, label: `${station.name.replace(/ Railway Station| Junction Railway Station| Terminal/,'')} to ${DEST_NAME[d] || resolveTempoSeaterCity(d)?.name || titleCase(d)}` }));
  const links = [
    { href: `/railway-station-taxi/${stationSlug}`, label: `${station.name} taxi`, note: 'every destination' },
    { href: `/${citySlug}-to-${destSlug}`, label: `${titleCase(citySlug)} to ${destName} cab`, note: 'the corridor page' },
    { href: `/one-way-cab/${citySlug}-to-${destSlug}`, label: `${titleCase(citySlug)} to ${destName} one way`, note: 'a drop only' },
    { href: `/round-trip/${citySlug}-to-${destSlug}`, label: `${titleCase(citySlug)} to ${destName} round trip`, note: 'out and back' },
    { href: `/${destSlug}`, label: `Cabs in ${destName}`, note: 'at the other end' },
    { href: `/local-taxi/${destSlug}`, label: `Local taxi in ${destName}`, note: 'once you are there' },
    { href: '/railway-station-taxi', label: 'Every station', note: 'the hub' },
  ].filter((l) => routeExists(l.href));

  const shortName = station.name.replace(/ Railway Station| Junction Railway Station/, '');
  const intro = `A taxi from ${station.name} (${station.stationCode}) to ${destName} is ${km} km${time ? `, about ${time}` : ''}, with the driver waiting at the exit for your train and the fare fixed before you arrive: ${rupees(fares.sedan.amount)} for a sedan, ${rupees(fares.ertiga.amount)} for an Ertiga, ${rupees(fares.innova.amount)} for an Innova Crysta${local ? `, on the 4 hour / ${includedKm} km package because the run is under 100 km` : `, on the one-way distance with the ${OUTSTATION_MIN_KM} km minimum`}; a 12-seater tempo traveller for a group is ${rupees(tempo)} on the group card both ways. Fuel, the driver and AC are in every fare; tolls and parking are at actual.`;
  const lead = [`${km} km from the station`, time ? time : `${station.stationCode}`, `sedan ${rupees(fares.sedan.amount)}`, 'driver waits for the train'].join(' · ');
  const faqs = [
    { question: `How much is a taxi from ${shortName} to ${destName}?`, answer: `${rupees(fares.sedan.amount)} for a sedan, ${rupees(fares.ertiga.amount)} for an Ertiga, ${rupees(fares.innova.amount)} for an Innova Crysta on ${km} km${local ? `: under 100 km the engine quotes the half-day package (4 hours / ${includedKm} km) with the distance beyond at the per-km rate` : `: the one-way distance at ₹${PER_KM.sedan}, ₹${PER_KM.ertiga} and ₹${PER_KM.innova} per km with the ${OUTSTATION_MIN_KM} km minimum`}. A 12-seater tempo traveller is ${rupees(tempo)}. Tolls and parking are at actual.` },
    { question: `Where does the driver wait at ${shortName}?`, answer: `${station.cabWaitingPoint} The booking carries your train number, so the driver tracks it and waits if it runs late; the name board and the driver's number reach you before you arrive.` },
    { question: `How long is the drive from ${shortName} to ${destName}?`, answer: `${km} km${time ? `, about ${time}` : ''}${c.highway ? ` via ${c.highway}` : ''}; the time depends on the hour you arrive${c.stops?.length ? `, and ${c.stops.slice(0, 3).join(', ')} are on the way` : ''}.` },
    { question: 'Can the same car bring me back to the station?', answer: `Yes. A round trip is two one-way fares with the same car and driver waiting at ${destName}; say the return train and the day and the written fare covers both legs.` },
    { question: 'What is included, and what is extra?', answer: 'The car, fuel, the driver and AC, and the waiting at the station for your train. At actual and listed on the written fare: tolls, parking, state entry taxes where a border is crossed. No booking fee, no surge.' },
  ];
  const title = tightenTitle(`${shortName} to ${destName} Taxi | ${rupees(fares.sedan.amount)}, ${km} km`);
  const description = tightenDescription(`Taxi from ${station.name} (${station.stationCode}) to ${destName}: ${km} km${time ? `, ${time}` : ''}; sedan ${rupees(fares.sedan.amount)}, Ertiga ${rupees(fares.ertiga.amount)}, Innova Crysta ${rupees(fares.innova.amount)}, the driver waiting for your train. Call 7668570551.`);
  const pageSlug = `railway-station-taxi/${stationSlug}/to-${destSlug}`;
  return { stationSlug, destSlug, station, shortName, destName, citySlug, km, time, c, fares, tempo, local, includedKm, cars: CARS, image, inset, hasDestPhoto: !!destHero, gallery, otherLegs, links, intro, lead, faqs, pageSlug, meta: { title, description, keywords: `${shortName.toLowerCase()} to ${destName.toLowerCase()} taxi, ${shortName.toLowerCase()} station to ${destName.toLowerCase()} cab, taxi from ${shortName.toLowerCase()} railway station to ${destName.toLowerCase()}, ${station.stationCode.toLowerCase()} to ${destName.toLowerCase()} cab fare` } };
}

export function buildStationLegMetadata(stationSlug, leg) {
  const d = getStationLegData(stationSlug, leg);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.shortName} to ${d.destName} Taxi | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildStationLegJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.shortName} to ${d.destName} Taxi`;
  const howTo = getHowToSchema({
    name: `How to book a taxi from ${d.shortName} to ${d.destName}`,
    description: 'Four steps from the train to the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Give the train', text: `Call 7668570551 or WhatsApp the train number, the date and ${d.destName} as the drop.` },
      { name: 'Get the fare in writing', text: `${rupees(d.fares.sedan.amount)} for a sedan on ${d.km} km; tolls and parking listed as at actual.` },
      { name: 'Confirm', text: "Approve the fare; the driver's name and number are shared before the train arrives." },
      { name: 'At the exit', text: `${d.station.cabWaitingPoint}` },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the fare, the drive and where the car waits`, description: d.meta.description, image: d.image, datePublished: '2026-12-23', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Railway Station Taxi', item: `${SITE_URL}/railway-station-taxi` },
    { '@type': 'ListItem', position: 3, name: d.station.name, item: `${SITE_URL}/railway-station-taxi/${d.stationSlug}` },
    { '@type': 'ListItem', position: 4, name, item: url },
  ];
  const place = getCityPlaceSchema(d.destSlug, { idSlug: `${d.pageSlug}#destination` });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'TrainStation', '@id': `${url}#station`, name: d.station.name, identifier: d.station.stationCode, address: { '@type': 'PostalAddress', addressLocality: d.station.city, addressCountry: 'IN' } },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Railway station taxi', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.station.city }, { '@type': 'City', name: d.destName }],
        offers: [...d.cars.map((c) => ({ '@type': 'Offer', url, name: `${c.name}, ${d.shortName} to ${d.destName}`, priceCurrency: 'INR', price: String(d.fares[c.key].amount), availability: 'https://schema.org/InStock' })), { '@type': 'Offer', url, name: `12-seater tempo traveller, ${d.shortName} to ${d.destName}`, priceCurrency: 'INR', price: String(d.tempo), availability: 'https://schema.org/InStock' }],
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
