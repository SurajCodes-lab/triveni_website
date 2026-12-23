// The data for the four NCR station pages on the elevated template (new-pages
// list, phase 10): the station record (its fares already the engine's), the
// corridors out of the station's city with the sedan's one-way fare, the
// nearby stations and the city's pages.
import knownRoutes from '@/generated/known-routes.json';
import { railwayStations, getNearbyStations } from './railwayStationData';
import { resolveCorridor, titleCase } from './roundTripNewRoutes';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { placeHero, placeGallery } from './placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const CITY_SLUG = { faridabad: 'faridabad', 'ghaziabad-junction': 'ghaziabad', gurgaon: 'gurgaon', 'meerut-city': 'meerut' };

export function getStationElevatedData(slug) {
  const station = railwayStations[slug];
  if (!station) return null;
  const citySlug = CITY_SLUG[slug] || slug;
  const shortName = station.name.replace(/ Railway Station| Junction Railway Station/, '');
  const corridors = knownRoutes
    .filter((p) => new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p))
    .map((p) => { const destSlug = p.slice(citySlug.length + 5); const c = resolveCorridor(citySlug, destSlug); return { href: p, name: titleCase(destSlug), km: c.km, duration: c.time, fare: c.km ? fareFor(c.km, 'sedan').amount : null }; })
    .sort((a, b) => (a.km ?? 1e9) - (b.km ?? 1e9)).slice(0, 8);
  const cityPhoto = placeHero(station.city) || placeHero(citySlug);
  const image = cityPhoto || '/images/car/swift_dzire.jpg';
  const inset = cityPhoto ? { src: '/images/car/swift_dzire.jpg', alt: 'Sedan with driver' } : null;
  const gallery = cityPhoto ? placeGallery(station.city, 8) : [];
  const nearby = getNearbyStations(slug).map((n) => ({ href: `/railway-station-taxi/${n.slug}`, label: n.name.replace(/ Railway Station| Junction Railway Station/, ''), note: n.stationCode }));
  const links = [
    { href: `/${citySlug}`, label: `Cabs in ${station.city}`, note: 'the city hub' },
    { href: `/local-taxi/${citySlug}`, label: `Local taxi in ${station.city}`, note: 'by the hour' },
    { href: `/hourly-cab-rental-${citySlug}`, label: `Hourly cab in ${station.city}`, note: 'the packages' },
    { href: `/one-way-cab/${citySlug}`, label: `One-way cabs from ${station.city}`, note: 'drops' },
    { href: `/airport-service/${citySlug}`, label: `Airport taxi, ${station.city}`, note: 'IGI and the rest' },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${station.city}`, note: 'for a group' },
    { href: '/railway-station-taxi', label: 'Every station', note: 'the hub' },
  ].filter((l) => routeExists(l.href));
  const minSedan = Math.min(...station.destinations.map((d) => d.sedanFare));
  const nearest = station.destinations.slice().sort((a, b) => parseInt(a.distance, 10) - parseInt(b.distance, 10))[0];
  const intro = `A taxi from ${station.name} (${station.stationCode}) meets your train at the exit and goes anywhere in ${station.city}, across the NCR or out on the corridors: ${station.destinations.length} runs are priced below from the distances the site records, the nearest ${nearest ? `(${nearest.name}, ${nearest.distance}) at ${rupees(nearest.sedanFare)} in a sedan` : ''}. Under 100 km a run is on the 4 hour / ${LOCAL_PACKAGE.includedKm} km package with the kilometres beyond at ₹${PER_KM.sedan}/km; beyond it, the one-way distance on the ${OUTSTATION_MIN_KM} km minimum. The booking carries the train number, the driver tracks it and waits, and the fare is in writing before you arrive.`;
  const lead = [`${station.destinations.length} runs priced from the exit`, `sedan from ${rupees(minSedan)}`, station.platforms ? `${station.platforms} platforms` : station.stationCode, 'driver waits for the train'].join(' · ');
  const faqs = [
    ...(station.faqs || []),
    { question: `What does a taxi from ${shortName} cost?`, answer: `From ${rupees(minSedan)} for a sedan on the shortest run on this page; each destination above carries its own figure for the sedan and the Ertiga, the engine's for the distance the site records. Tolls and parking are at actual, and the figure is in writing before the pickup.` },
    { question: 'What happens if my train is late?', answer: 'The booking carries the train number and the driver tracks it; waiting for a late train is part of the booking, not an extra. For a night arrival the booking is confirmed the evening before.' },
  ];
  const title = tightenTitle(`${shortName} Taxi | From ${rupees(minSedan)}, Driver Waits for the Train`);
  const description = tightenDescription(`Taxi from ${station.name} (${station.stationCode}): ${station.destinations.length} runs priced from the exit, sedan from ${rupees(minSedan)}, the driver tracking your train. ${station.city}, the NCR and the corridors out. Call 7668570551.`);
  return { slug, station, shortName, citySlug, corridors, image, inset, hasCityPhoto: !!cityPhoto, gallery, nearby, links, minSedan, intro, lead, faqs, pageSlug: `railway-station-taxi/${slug}`, meta: { title, description, keywords: `${shortName.toLowerCase()} taxi, taxi from ${shortName.toLowerCase()} railway station, ${station.stationCode.toLowerCase()} station cab, cab at ${shortName.toLowerCase()} station, ${station.city.toLowerCase()} railway station taxi` } };
}

export function buildStationElevatedMetadata(slug) {
  const d = getStationElevatedData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.shortName} Taxi | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildStationElevatedJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.shortName} Taxi`;
  const howTo = getHowToSchema({
    name: `How to book a taxi from ${d.shortName}`,
    description: 'Four steps from the train to the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Give the train', text: 'Call 7668570551 or WhatsApp the train number, the date and the drop.' },
      { name: 'Get the fare in writing', text: 'The destination\'s figure from this page; tolls and parking listed as at actual.' },
      { name: 'Confirm', text: "Approve the fare; the driver's name and number are shared before the train arrives." },
      { name: 'At the exit', text: d.station.cabWaitingPoint },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: where the car waits and what each run costs`, description: d.meta.description, image: d.image, datePublished: '2026-12-23', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Railway Station Taxi', item: `${SITE_URL}/railway-station-taxi` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'TrainStation', '@id': `${url}#station`, name: d.station.name, identifier: d.station.stationCode, address: { '@type': 'PostalAddress', addressLocality: d.station.city, addressCountry: 'IN' } },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Railway station taxi', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: { '@type': 'City', name: d.station.city },
        offers: d.station.destinations.map((x) => ({ '@type': 'Offer', url, name: `Sedan, ${d.shortName} to ${x.name}`, priceCurrency: 'INR', price: String(x.sedanFare), availability: 'https://schema.org/InStock' })),
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
