// Index page for the /traveller-12-seater family.
//
// Week 57: this family had a [route] dynamic segment and no index page, so
// /traveller-12-seater returned 404 while every one of its child routes worked. Nothing
// linked the children from a hub, so the only crawl path in was whatever
// internal links happened to exist elsewhere on the site.
//
// Everything here is read from vehicleRouteHireData, the same records the child
// pages render, so this hub cannot quote a fare its own child contradicts.
import VehicleHireHub from '@/components/hubs/VehicleHireHub';
import { getAllVehicleHireRoutes, getVehicleSpec } from '@/utilis/vehicleRouteHireData';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const SLUG = 'traveller-12-seater';
const VEHICLE_TYPE = 'traveller-12-seater';
const NAME = '12-seater Tempo Traveller';

const spec = () => getVehicleSpec(VEHICLE_TYPE) || {};
const routes = () => getAllVehicleHireRoutes(VEHICLE_TYPE) || [];
const cheapestOf = (rs) => rs.reduce((lo, r) => (r.fareRaw && (!lo || r.fareRaw < lo.fareRaw) ? r : lo), null);

function intro() {
  const v = spec();
  const rs = routes();
  const km = rs.map((r) => r.distanceKm).filter(Boolean);
  const c = cheapestOf(rs);
  const span = km.length ? ` from ${Math.min(...km)} to ${Math.max(...km)} km` : '';
  const from = c ? `, starting at ${c.fare} for ${c.origin} to ${c.destination}` : '';
  return `A ${NAME} with a driver is charged at \u20b9${v.perKm}/km, and that rate already covers fuel, the driver and GST — tolls, state permits and parking are extra and charged at actual. It seats ${v.seating} with room for ${v.luggage}. We run it on ${rs.length} routes${span}${from}. Outstation hire is billed on a minimum of 300 km a day, so a shorter trip is charged at 300 km.`;
}

export async function generateMetadata() {
  const v = spec();
  const rs = routes();
  const c = cheapestOf(rs);
  const title = tightenTitle(`${NAME} on Hire With Driver | \u20b9${v.perKm}/km | ${rs.length} Routes`);
  const description = `Hire a ${NAME} with a driver at \u20b9${v.perKm}/km — fuel, driver and GST included, tolls extra. ${rs.length} routes priced${c ? `, from ${c.fare}` : ''}. Call 7668570551.`;
  return {
    title,
    description: tightenDescription(description),
    alternates: { canonical: `${BASE}/${SLUG}` },
    openGraph: {
      title: `${title} | Triveni Cabs\u2122`,
      description,
      url: `${BASE}/${SLUG}`,
      type: 'website',
      images: v.image ? [v.image] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Page() {
  const v = spec();
  const rs = routes();
  const url = `${BASE}/${SLUG}`;
  const c = cheapestOf(rs);

  const faqs = [
    {
      question: `How much does it cost to hire a ${NAME}?`,
      answer: `\u20b9${v.perKm} per kilometre, including fuel, the driver and GST. Tolls, state entry permits and parking are charged at actual on top.${c ? ` The shortest route we run it on, ${c.origin} to ${c.destination}, works out at ${c.fare}.` : ''} Outstation travel is billed on a minimum of 300 km per day, so any trip shorter than that is charged at 300 km.`,
    },
    {
      question: `How many people fit in a ${NAME}?`,
      answer: `${v.seating}, with space for ${v.luggage}. On a long drive the luggage is usually the binding constraint rather than the seats — a full car with a full boot is less comfortable than the seat count suggests, so if you are close to the limit it is worth asking about the next size up.`,
    },
    {
      question: 'Is the driver included?',
      answer: 'Yes. Every hire is chauffeur-driven; we do not offer self-drive. The same driver stays with you for the whole trip, including multi-day itineraries, and manages their own rest within the day.',
    },
    {
      question: 'Are tolls included in the fare?',
      answer: 'No — they are charged at actual, because they vary by route and change without notice. You are given an estimate for your corridor before you travel and the receipts at the end. A fare quoted with tolls built in would have to be padded to cover the worst case, which costs you more on most trips.',
    },
    {
      question: 'How far ahead should I book?',
      answer: 'A few hours is usually enough on a common corridor. For hill routes, Char Dham season, school holidays or the wedding months, book two to three days ahead — the larger vehicles and the drivers cleared for hill roads are a smaller pool and go first.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable-faq-first'] },
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    serviceType: `${NAME} hire with driver`,
    name: `${NAME} on hire`,
    description: `Chauffeur-driven ${NAME} hire across North India at \u20b9${v.perKm}/km.`,
    provider: { '@id': `${BASE}/#localbusiness` },
    areaServed: [...new Set(rs.map((r) => r.destination))].slice(0, 12).map((n) => ({ '@type': 'City', name: n })),
    ...(c ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: String(c.fareRaw) } } : {}),
    ...getRatingAndReviews(SLUG, 'outstation'),
  };

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${NAME} hire routes`,
    numberOfItems: rs.length,
    itemListElement: rs.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${NAME}: ${r.origin} to ${r.destination}`,
      url: `${BASE}/${SLUG}/${r.routeSlug}`,
    })),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: `${NAME} hire`, item: url },
    ],
  };

  const article = getArticleSchema({
    headline: `${NAME} on Hire With a Driver`,
    description: `Fares, seating and routes for ${NAME} hire across North India.`,
    slug: SLUG,
    image: v.image,
    datePublished: '2025-06-01',
    dateModified: getTodayDate(),
  });

  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);

  return (
    <>
      {[breadcrumb, serviceSchema, faqSchema, itemList, article, speakable].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <VehicleHireHub vehicle={v} routes={rs} basePath={SLUG} faqs={faqs} intro={intro()} />
    </>
  );
}
