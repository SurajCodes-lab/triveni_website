// Wedding car by model and city (new-pages list, phase 9, 21 December 2026):
// /wedding/{city}/{audi|bmw|mercedes|vintage-car} for the forty-two pairs on
// the list (ten cities with all four models, Ghaziabad with the Audi and the
// BMW; the rest follow in phase 10). The site had the wedding city pages and
// the four national model pages; this is the page a search for "audi for
// wedding in agra" wants. No card on this site prices the wedding fleet, so
// the page quotes in writing, as the luxury pages of phase 5 do, and links the
// national model page, which carries the published day-rate table. Everything
// else is read from the wedding records: the model's variants, features,
// decoration options and questions, and the city's season, venues, procession
// notes and guest-arrival facts.
import { getWeddingCarModel } from './weddingCarModels';
import { getWeddingCityData } from './weddingCityData';
import { getWeddingCityLocal } from './weddingCityLocal';
import { resolveTempoSeaterCity } from './tempoSeaterCityData';
import { getNcrLocality } from './ncrLocalityData';
import { allCityRoutes } from './cityRoutesData';
import { placeHero, placeGallery } from './placeImages';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
export const WEDDING_MODELS = {
  audi: { key: 'audi', modelSlug: 'audi-wedding-car', short: 'Audi', article: 'an' },
  bmw: { key: 'bmw', modelSlug: 'bmw-wedding-car', short: 'BMW', article: 'a' },
  mercedes: { key: 'mercedes', modelSlug: 'mercedes-wedding-car', short: 'Mercedes-Benz', article: 'a' },
  'vintage-car': { key: 'vintage-car', modelSlug: 'vintage-car', short: 'Vintage', article: 'a' },
};
// Phase 9 built the first ten cities and Ghaziabad's Audi and BMW; phase 10
// (23 December 2026) the rest of the thirty-two.
const CITIES = ['agra', 'ajmer', 'amritsar', 'ayodhya', 'bikaner', 'chandigarh', 'dehradun', 'delhi', 'dharamshala', 'faridabad', 'ghaziabad', 'greater-noida', 'gurgaon', 'gwalior', 'haridwar', 'jaipur', 'jaisalmer', 'jodhpur', 'lucknow', 'manali', 'mathura', 'meerut', 'mount-abu', 'mussoorie', 'nainital', 'noida', 'pushkar', 'rishikesh', 'shimla', 'udaipur', 'varanasi'];
export const WEDDING_MODEL_CITY_PAIRS = CITIES.flatMap((c) => Object.keys(WEDDING_MODELS).map((m) => ({ city: c, model: m })));
export function isWeddingModelCity(city, model) { return WEDDING_MODEL_CITY_PAIRS.some((p) => p.city === city && p.model === model); }
export function getWeddingModelCityParams() { return WEDDING_MODEL_CITY_PAIRS.map((p) => ({ city: p.city, model: p.model })); }
export function getWeddingModelCityPaths() { return WEDDING_MODEL_CITY_PAIRS.map((p) => `/wedding/${p.city}/${p.model}`); }

const stripPrice = (s) => String(s || '').replace(/\s*\(?₹[^)]*\)?/g, '').replace(/\s{2,}/g, ' ').trim();

export function getWeddingModelCityData(citySlug, modelKey) {
  if (!isWeddingModelCity(citySlug, modelKey)) return null;
  const M = WEDDING_MODELS[modelKey];
  const model = getWeddingCarModel(M.modelSlug);
  // Greater Noida, Gwalior and Meerut have no wedding city page; their record is
  // the city's own (the NCR locality or the tempo city record), venues left empty.
  const city = resolveTempoSeaterCity(citySlug);
  const ncr = getNcrLocality(citySlug);
  const cityRec = getWeddingCityData(citySlug) || (city ? { name: city.name, slug: citySlug, description: ncr?.intro || city.tagline || `Wedding cars for ${city.name}, from the nearest hub of the fleet.`, popularVenues: (ncr?.landmarks || []).slice(0, 6).map((l) => ({ name: l.name, area: l.note })), nearbyDestinations: (allCityRoutes[city.name] || []).filter((r) => r && r.destination && r.distance).slice(0, 6).map((r) => ({ name: r.destination, distance: r.distance, time: r.time })), fallback: true } : null);
  const local = getWeddingCityLocal(citySlug) || {};
  if (!model || !cityRec) return null;
  const name = cityRec.name;
  const variants = (model.models || []).map((v) => ({ name: v.name, type: v.type, capacity: v.capacity, ideal: v.ideal }));
  const decoration = (model.decorationOptions || []).map((o) => ({ name: o.name, description: o.description }));
  const features = (model.features || []).filter((f) => !/₹|\bprice\b|discount/i.test(f));
  const venues = (cityRec.popularVenues || []).slice(0, 8);
  const destinations = (cityRec.nearbyDestinations || []).slice(0, 6);
  const cityPhoto = placeHero(name) || placeHero(citySlug);
  const image = cityPhoto || model.heroImage;
  const inset = cityPhoto ? { src: model.heroImage, alt: `${model.name} for the wedding` } : null;
  const gallery = cityPhoto ? placeGallery(name, 8) : [];

  const siblings = Object.values(WEDDING_MODELS).filter((o) => o.key !== modelKey && isWeddingModelCity(citySlug, o.key)).map((o) => ({ href: `/wedding/${citySlug}/${o.key}`, label: `${o.short} wedding car in ${name}` }));
  const otherCities = WEDDING_MODEL_CITY_PAIRS.filter((p) => p.model === modelKey && p.city !== citySlug).map((p) => { const c = getWeddingCityData(p.city); return c ? { href: `/wedding/${p.city}/${modelKey}`, label: c.name } : null; }).filter(Boolean);
  // A fallback city has no wedding city page; its crumb and link go to the hub.
  const cityHref = routeExists(`/wedding/${citySlug}`) ? `/wedding/${citySlug}` : '/wedding';
  const links = [
    { href: cityHref, label: cityHref === '/wedding' ? 'Wedding cars, every city' : `Wedding cars in ${name}`, note: 'every vehicle' },
    { href: `/wedding/cars/${M.modelSlug}`, label: `${model.name}, the national page`, note: 'the published day rates' },
    { href: '/wedding/car-decoration-packages', label: 'Decoration packages', note: 'what is on the car' },
    { href: '/wedding/baraat-tempo-traveller', label: 'Baraat tempo traveller', note: 'the guests' },
    { href: '/wedding/doli-car-rental', label: 'Doli car', note: 'the vidai' },
    { href: `/luxury-car-rental/${citySlug}`, label: `Luxury cars in ${name}`, note: 'beyond the wedding' },
    { href: `/tempo-traveller/${citySlug}`, label: `Tempo traveller in ${name}`, note: 'for the party' },
    { href: `/${citySlug}`, label: `Cabs in ${name}`, note: 'the city hub' },
  ].filter((l) => routeExists(l.href));

  const isVintage = modelKey === 'vintage-car';
  const intro = `${M.article.charAt(0).toUpperCase() + M.article.slice(1)} ${M.short} for a wedding in ${name}: ${variants.map((v) => v.name).join(', ')}, decorated for the entry, with a chauffeur in uniform, for the baraat, the bride's arrival or the vidai. No rate card on this site prices the wedding fleet, so the day is quoted in writing for the date, the variant, the hours and the decoration you choose; the national ${model.name.toLowerCase()} page carries the published day-rate ranges to read before you ask. ${local.seasonWindow ? local.seasonWindow.split('. ')[0] + '.' : ''}`;
  const lead = [variants.map((v) => v.name.replace(/^(Audi|BMW|Mercedes|Vintage|Classic|Retro)\s+/, '')).slice(0, 4).join(', '), 'decorated, with a chauffeur', 'quoted in writing for the day', `${venues.length ? `${venues.length} venues ${name} knows` : name}`].join(' · ');

  const faqs = [
    { question: `What does ${M.article} ${M.short} wedding car cost in ${name}?`, answer: `It is quoted in writing for the day: the variant (${variants.map((v) => v.name).join(', ')}), the date, the hours the car is needed and the decoration decide the figure, and no card on this site prices the wedding fleet. The national ${model.name.toLowerCase()} page lists the published day-rate ranges by variant; tell dispatch the date and the venue and the written quote follows.` },
    { question: 'Which car is right for the entry, and which for the vidai?', answer: variants.map((v) => `${v.name} (${v.type}, ${v.capacity}): ${v.ideal}`).join('. ') + '.' },
    local.venueGeography ? { question: `How do the venues in ${name} affect the car?`, answer: `${local.venueGeography}${local.vehicleFit ? ` ${local.vehicleFit}` : ''}` } : { question: `Which venues in ${name} does the car serve?`, answer: venues.length ? `${venues.map((v) => `${v.name}${v.area ? ` (${v.area})` : ''}`).join(', ')} and any other venue in ${name}; tell dispatch the gate and the time.` : `Any venue in ${name}; tell dispatch the gate and the time.` },
    local.baraatNote ? { question: `How is a baraat run in ${name}?`, answer: local.baraatNote } : { question: 'Can the car lead the baraat?', answer: `Yes. The decorated ${M.short} leads the procession at walking pace and waits at the venue; the standing hours are agreed on the quote, not discovered at the gate.` },
    local.seasonWindow ? { question: `When is the wedding season in ${name}, and how early should I book?`, answer: local.seasonWindow } : { question: 'How early should I book?', answer: 'On the busiest auspicious dates the whole fleet is committed; six to eight weeks ahead is safe, and the quote holds the car once you approve it.' },
    { question: 'What decoration is on the car?', answer: decoration.length ? `${decoration.map((o) => `${o.name}: ${o.description}`).join('; ')}. The option you choose is named on the quote.` : 'Floral decoration in the colours you choose, named on the quote.' },
    local.guestArrival ? { question: `Can the same booking cover the guests arriving in ${name}?`, answer: `${local.guestArrival} Airport and station pickups for guests go on the same booking in the fleet's ordinary cars or a tempo traveller, each at the card rate.` } : { question: 'Can the booking cover the guests as well?', answer: `Yes. Airport and station pickups for guests, and a tempo traveller or a coach for the baraat, go on the same booking at the card rates; the ${M.short} is the one vehicle quoted in writing.` },
  ];
  const title = tightenTitle(`${M.short} Wedding Car in ${name} | ${variants.slice(0, 3).map((v) => v.name.replace(/^(Audi|BMW|Mercedes|Vintage|Classic|Retro)\s+/, '')).join(', ')}`);
  const description = tightenDescription(`${M.short} wedding car in ${name}: ${variants.map((v) => v.name).join(', ')}, decorated with a chauffeur for the baraat, the entry or the vidai. Quoted in writing for the day; the national page carries the published day rates. Call 7668570551.`);
  return { citySlug, cityHref, modelKey, M, model, cityRec, local, name, state: city?.state || null, variants, decoration, features, venues, destinations, image, inset, hasCityPhoto: !!cityPhoto, gallery, siblings, otherCities, links, isVintage, intro, lead, faqs, pageSlug: `wedding/${citySlug}/${modelKey}`, meta: { title, description, keywords: `${M.short.toLowerCase()} wedding car ${name.toLowerCase()}, ${M.short.toLowerCase()} for wedding in ${name.toLowerCase()}, ${M.short.toLowerCase()} baraat car ${name.toLowerCase()}, ${M.short.toLowerCase()} bridal car ${name.toLowerCase()}, ${M.short.toLowerCase()} on rent for marriage ${name.toLowerCase()}, decorated ${M.short.toLowerCase()} ${name.toLowerCase()}` } };
}

export function buildWeddingModelCityMetadata(citySlug, modelKey) {
  const d = getWeddingModelCityData(citySlug, modelKey);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.M.short} Wedding Car in ${d.name} | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildWeddingModelCityJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const name = `${d.M.short} Wedding Car in ${d.name}`;
  const howTo = getHowToSchema({
    name: `How to book ${d.M.article} ${d.M.short} for a wedding in ${d.name}`,
    description: 'Four steps from the date to the decorated car at the gate.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Say the date and the venue', text: `Call 7668570551 or WhatsApp the wedding date, the venue in ${d.name}, the function (baraat, entry, vidai) and the variant you have in mind.` },
      { name: 'Get the written quote', text: 'The quote names the car, the hours, the decoration and everything that is at actual.' },
      { name: 'Confirm', text: "Approve the quote; the car is held for the date and the chauffeur's details are shared before the day." },
      { name: 'The car at the gate', text: 'Decorated as the quote says, at the agreed time, with the chauffeur in uniform.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${name}: the variants, the venues and how it is booked`, description: d.meta.description, image: d.image, datePublished: '2026-12-21', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: d.cityHref === '/wedding' ? 'Wedding Cars' : `Wedding Cars in ${d.name}`, item: `${SITE_URL}${d.cityHref}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ];
  const place = getCityPlaceSchema(d.citySlug, { idSlug: d.pageSlug });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Wedding car rental with chauffeur', name: `${name} — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'City', name: d.name }, ...(d.state ? [{ '@type': 'State', name: d.state }] : [])],
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#variants`, name: `${d.M.short} variants for a wedding in ${d.name}`, itemListElement: d.variants.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: v.name, description: `${v.type}, ${v.capacity}: ${v.ideal}` })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
