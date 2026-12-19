// "Tour packages from a city" hubs (new-pages list, phase 5, 13 December 2026):
// /tour-packages-from-{city} for seven cities. The hub is an index of every tour,
// yatra, same-day trip and round trip the site already publishes departing that
// city, read from the families' own records and checked against the route
// manifest. Fares are shown only where the record's figure is the engine's
// (round trips and same-day trips); the packages and yatras link to their own
// pages, which carry their prices.
import { allRoutes as chardhamRoutes } from './chardhamYatraData';
import { roundTripRoutes } from './roundTripData';
import * as sameDayA from './sameDayTourData';
import * as sameDayB from './sameDayToursPhase2';
import { tourDetails } from './data';
import { religiousTours } from './religiousTourData';
import { honeymoonTripData } from './honeymoonTripData';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import knownRoutes from '@/generated/known-routes.json';
import { placeHero, placeGallery, destinationOfSlug, isPlacePhoto, SITE_HERO } from './placeImages';
import folders from '@/generated/sightseeing-images.json';
import { routeExists } from '@/lib/seo/route-exists';
import { PER_KM, OUTSTATION_MIN_KM, fareFor, rupees } from './pricing';
import { getToursByCity } from './sightseeingData';
import { resolveRouteMetrics } from './routeMetrics';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const TOUR_HUB_CITY_SLUGS = ['agra', 'amritsar', 'chandigarh', 'dehradun', 'delhi', 'ghaziabad', 'gurgaon',
  // phase 6 (19 December 2026)
  'jaipur', 'lucknow', 'noida', 'udaipur', 'varanasi'];
const titleCase = (s) => s.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

// The same-day records are an object keyed by slug in one file and may be an
// array or an object in the other; take whatever holds records with a slug.
const recordsOf = (mod) => {
  for (const v of Object.values(mod)) {
    if (!v || typeof v !== 'object') continue;
    const list = Array.isArray(v) ? v : Object.values(v);
    if (list.length && list.every((r) => r && typeof r === 'object' && r.slug)) return list;
  }
  return [];
};
const sameDayAll = () => { const seen = new Set(); return [...recordsOf(sameDayA), ...recordsOf(sameDayB)].filter((r) => (seen.has(r.slug) ? false : (seen.add(r.slug), true))); };

// The same-day family prices a day on the distance both ways with the minimum
// applied once; the older records that typed a different figure show no price here.
const sameDayPrice = (r) => {
  const km = parseInt(r.distance, 10);
  const typed = Number(String(r.fares?.sedan || '').replace(/[^\d]/g, ''));
  if (!km || !typed) return null;
  const engine = Math.max(km * 2, OUTSTATION_MIN_KM) * PER_KM.sedan;
  return typed === engine ? `₹${typed.toLocaleString('en-IN')}` : null;
};

export function getTourHubParams() { return TOUR_HUB_CITY_SLUGS.map((city) => ({ city })); }

export function getTourHubData(citySlug) {
  if (!TOUR_HUB_CITY_SLUGS.includes(citySlug)) return null;
  const city = resolveTempoSeaterCity(citySlug);
  if (!city) return null;
  const name = city.name;
  const pageSlug = `tour-packages-from-${citySlug}`;

  // A photograph for each trip: the record's own where it has one, else the
  // destination's folder in the bank, else one of the departure city's.
  const cityPhotos = placeGallery(name, 8);
  const cityFallback = (i) => (cityPhotos.length ? cityPhotos[i % cityPhotos.length].src : SITE_HERO);
  const chardhamPhoto = (slug) => {
    const g = folders.chardham ? [{ src: folders.chardham.hero, caption: 'Char Dham' }, ...folders.chardham.gallery] : [];
    const want = /kedarnath/.test(slug) ? /Kedarnath/ : /badrinath/.test(slug) ? /Badrinath/ : /gangotri/.test(slug) ? /Gangotri/ : /yamunotri/.test(slug) ? /Yamunotri/ : null;
    const hit = want && g.find((x) => want.test(x.src));
    return hit ? hit.src : g.length ? g[0].src : null;
  };
  const chardham = chardhamRoutes.filter((r) => r.origin === name).map((r) => ({ href: `/chardham-yatra/${r.slug}`, title: r.title, meta: [r.duration, r.distance].filter(Boolean).join(' · '), image: chardhamPhoto(r.slug) })).filter((x) => routeExists(x.href));
  const sameDay = sameDayAll().filter((r) => r.origin === name).map((r) => ({ href: `/${r.slug}`, title: r.title || `Same day ${r.destination} from ${name}`, meta: `${r.distance}${r.driveTime ? ` · ${r.driveTime}` : ''}`, price: sameDayPrice(r), image: placeHero(r.destination) || placeHero(destinationOfSlug(r.slug)) || (isPlacePhoto(r.heroImage) ? r.heroImage : null) })).filter((x) => routeExists(x.href));
  const roundTrips = Object.values(roundTripRoutes).filter((r) => r.origin === name).map((r) => ({ href: `/round-trip/${r.slug}`, title: `${r.origin} to ${r.destination} round trip`, meta: `${r.distanceKm} km one way${r.nightHalt ? ' · night halt' : ' · same day'}`, price: r.cabFares?.sedan || null, image: placeHero(r.destination) || placeHero(destinationOfSlug(r.slug)) })).filter((x) => routeExists(x.href));
  const packages = Object.entries(tourDetails).filter(([, v]) => v.startingPoint === name).map(([slug, v]) => ({ href: `/tour-package/${slug}`, title: v.title, meta: [v.duration, v.category].filter(Boolean).join(' · '), image: placeHero(slug.replace(/-(tour|yatra|package|packages|weekend|road-trip|expedition|spiritual).*$/, '')) || placeHero(String(v.destination || '').split(/[-\s]/)[0]) || (isPlacePhoto(v.image) ? v.image : null) })).filter((x) => routeExists(x.href));
  const yatras = name === 'Delhi' ? religiousTours.filter((t) => String(t.route || '').startsWith('Delhi')).map((t) => ({ href: `/religious-tours/${t.slug}`, title: t.title.split(' – ')[0], meta: t.duration, image: t.images?.hero || placeHero(t.slug.replace(/-(yatra|tour|darshan|pilgrimage)$/, '')) })).filter((x) => routeExists(x.href)) : [];
  const honeymoon = name === 'Delhi' ? (honeymoonTripData?.hub?.allDestinations || []).map((h) => ({ href: `/${h.slug}`, title: `${h.name} honeymoon by car`, meta: h.days ? `${h.days} days` : null, image: placeHero(h.name) || placeHero(destinationOfSlug(h.slug)) })).filter((x) => routeExists(x.href)) : [];
  const more = knownRoutes.filter((p) => new RegExp(`^/[a-z0-9-]+-from-${citySlug}$`).test(p) && !p.startsWith('/same-day-') && !p.startsWith('/tour-packages-from-')).map((p) => ({ href: p, title: titleCase(p.slice(1)), meta: null, image: placeHero(destinationOfSlug(p)) }));
  const corridors = knownRoutes.filter((p) => new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p)).length;
  // Phase 6 (19 December 2026): the city's own sightseeing tours and the
  // corridors out of it, so a hub with few packages (Udaipur, Varanasi) still
  // lists every trip the site sells from the city. The tours' typed prices are
  // not shown; the drives carry the engine's sedan fare for the recorded distance.
  const local = getToursByCity(citySlug).map((t) => ({ href: `/sightseeing/${t.slug}`, title: t.name, meta: t.duration || null, image: isPlacePhoto(t.heroImage) ? t.heroImage : placeHero(name) })).filter((x) => routeExists(x.href));
  const drives = knownRoutes.filter((p) => new RegExp(`^/${citySlug}-to-[a-z-]+$`).test(p)).map((p) => { const dest = titleCase(p.slice(citySlug.length + 5)); const m = resolveRouteMetrics({ slug: p.slice(1), origin: name, destination: dest }) || {}; const km = parseInt(String(m.distance || ''), 10); return { href: p, title: `${name} to ${dest}`, meta: [Number.isFinite(km) ? `${km} km` : null, m.duration].filter(Boolean).join(' · ') || null, price: Number.isFinite(km) ? rupees(fareFor(km, 'sedan').amount) : null, km: Number.isFinite(km) ? km : 1e9, image: placeHero(dest) }; }).sort((a, b) => a.km - b.km).slice(0, 8);
  const outstationHref = routeExists(`/outstation-cabs/${citySlug}`) ? `/outstation-cabs/${citySlug}` : null;

  const sections = [
    { key: 'packages', kicker: 'Packages', title: `Tour packages departing ${name}`, items: packages },
    { key: 'yatras', kicker: 'Pilgrimage', title: `Yatras from ${name}`, items: yatras },
    { key: 'chardham', kicker: 'Char Dham', title: `Char Dham and Kedarnath from ${name}`, items: chardham },
    { key: 'sameDay', kicker: 'One day', title: `Same-day trips from ${name}`, items: sameDay },
    { key: 'roundTrips', kicker: 'Two to five days', title: `Round trips from ${name}`, items: roundTrips },
    { key: 'honeymoon', kicker: 'For two', title: `Honeymoon trips by car from ${name}`, items: honeymoon },
    { key: 'local', kicker: 'In the city', title: `Sightseeing tours in ${name}`, items: local },
    { key: 'drives', kicker: 'By road', title: `Day trips and drops from ${name}`, items: drives },
    { key: 'more', kicker: 'More', title: `Other trips from ${name}`, items: more },
  ].filter((s) => s.items.length);
  // every card carries a photograph; where a trip has none of its own, one of the city's
  let k = 0;
  for (const sec of sections) for (const it of sec.items) if (!isPlacePhoto(it.image)) it.image = cityFallback(k++);
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  // the mosaic: the city's own photographs, or where the bank has none, the places the trips go
  const seen = new Set();
  const gallery = cityPhotos.length >= 4
    ? cityPhotos
    : sections.flatMap((s) => s.items).filter((it) => isPlacePhoto(it.image) && !/\/images\/packages\//.test(it.image) && !seen.has(it.image) && seen.add(it.image)).slice(0, 8).map((it) => ({ src: it.image, caption: it.title.replace(/ round trip$| honeymoon by car$|^Same Day | Tour from .*$| from .*$/g, '') }));
  const galleryTitle = cityPhotos.length >= 4 ? `${name}, where the road starts` : `Where the tours from ${name} go`;
  const heroImage = placeHero(name) || (isPlacePhoto(city.image) ? city.image : null) || gallery[0]?.src || SITE_HERO;

  const intro =
    `Every tour the site publishes departing ${name}, on one page: ${sections.map((s) => `${s.items.length} ${s.key === 'sameDay' ? 'same-day trips' : s.key === 'roundTrips' ? 'round trips' : s.key === 'chardham' ? 'Char Dham and Kedarnath routes' : s.key === 'packages' ? 'packages' : s.key === 'yatras' ? 'yatras' : s.key === 'honeymoon' ? 'honeymoon trips' : s.key === 'local' ? 'sightseeing tours' : s.key === 'drives' ? 'drives by road' : 'other trips'}`).join(', ')}. ` +
    `Each carries its own itinerary and fare; where a figure is shown here it is the one the engine produces for the record's distance (₹${PER_KM.sedan}/km for a sedan with the ${OUTSTATION_MIN_KM} km minimum, a same-day trip on the distance both ways). Fuel and the driver are in every fare; tolls and parking at actual.`;

  const faqs = [
    { question: `Which tour packages start from ${name}?`, answer: `${sections.map((s) => `${s.items.length} ${s.title.toLowerCase()}`).join('; ')}. Every one is a page of its own with the days, the stops and the fare.` },
    { question: `How are the fares on these tours worked out?`, answer: `From one rate card: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.suv}/km for an SUV and ₹${PER_KM.innova}/km for an Innova Crysta, with a ${OUTSTATION_MIN_KM} km minimum per day. A same-day trip is billed on the distance both ways; a round trip of several days is two one-way fares; a group vehicle is billed both ways. The packages with hotels show a starting price for the published accommodation grade.` },
    { question: `Can a tour from ${name} be customised?`, answer: 'Yes. The itineraries are a default, not a fixed product: days can be added, stops moved and the vehicle changed. Tell dispatch the dates and the group and the written quote follows the same card.' },
    { question: `Where does the tour start in ${name}?`, answer: `Anywhere in ${name}: a home, a hotel, the railway station or the airport, at the time agreed when you book. The driver's details are shared before the day.` },
    { question: 'What is included?', answer: 'The vehicle, fuel, the driver and AC on every tour; hotels where the package says so. Tolls, parking, state entry taxes, the driver\'s night allowance on an overnight trip, entry tickets and meals are at actual unless the package lists them.' },
  ];

  const title = tightenTitle(`Tour Packages from ${name} | ${total} Trips by Car`);
  const description = tightenDescription(`Tour packages from ${name}: ${sections.slice(0, 4).map((s) => `${s.items.length} ${s.key === 'sameDay' ? 'same-day trips' : s.key === 'roundTrips' ? 'round trips' : s.key === 'chardham' ? 'Char Dham routes' : s.key}`).join(', ')}, each with its own itinerary and fare from the published card. Call 7668570551.`);
  return { citySlug, city, name, pageSlug, sections, total, corridors, outstationHref, intro, faqs, image: heroImage, gallery, galleryTitle, otherCities: TOUR_HUB_CITY_SLUGS.filter((s) => s !== citySlug).map((s) => ({ href: `/tour-packages-from-${s}`, label: resolveTempoSeaterCity(s)?.displayName || titleCase(s) })), meta: { title, description, keywords: `tour packages from ${name.toLowerCase()}, ${name.toLowerCase()} tour packages by car, tours from ${name.toLowerCase()}, holiday packages from ${name.toLowerCase()}, same day trips from ${name.toLowerCase()}, round trip from ${name.toLowerCase()}` } };
}

export function buildTourHubMetadata(citySlug) {
  const d = getTourHubData(citySlug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `Tour Packages from ${d.name} — ${d.total} Trips by Car | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildTourHubJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const howTo = getHowToSchema({ name: `How to book a tour from ${d.name}`, description: 'Four steps from enquiry to departure.', totalTime: 'PT5M', steps: [
    { name: 'Pick the trip', text: `Choose from the tours on this page, or tell dispatch the days and the places and a route is built on the same card.` },
    { name: 'Get the quote', text: `The written quote names the vehicle, the days, the stops and what is at actual (tolls, parking, state tax, the driver's night allowance).` },
    { name: 'Confirm', text: 'Approve the quote; the car and driver are assigned and the details shared before the day.' },
    { name: 'Depart', text: `Pickup anywhere in ${d.name} at the agreed time, one driver for the whole tour.` },
  ] });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `Tour packages from ${d.name}: every trip by car, on one page`, description: d.meta.description, image: d.image, datePublished: '2026-12-13', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': ['WebPage', 'CollectionPage'], '@id': `${url}#webpage`, url, name: `Tour Packages from ${d.name}`, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: `${SITE_URL}/tour-package` },
        { '@type': 'ListItem', position: 3, name: `Tour Packages from ${d.name}`, item: url },
      ] },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Tour packages by car', name: `Tour Packages from ${d.name} — Triveni Cabs™`, description: d.intro, url, brand: { '@type': 'Brand', name: 'Triveni Cabs' }, provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL }, areaServed: { '@type': 'City', name: d.name }, ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#tours`, name: `Tours departing ${d.name}`, numberOfItems: d.total, itemListElement: d.sections.flatMap((s) => s.items).slice(0, 60).map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.title, url: `${SITE_URL}${it.href}` })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
