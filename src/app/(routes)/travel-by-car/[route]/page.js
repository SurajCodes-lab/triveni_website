import { notFound } from 'next/navigation';
import { getTravelByCarRoute, getAllTravelByCarSlugs, getRelatedTravelByCarRoutes, cityNameToGeoSlug, canonicalTravelByCarSlug } from '@/utilis/travelByCarData';
import TravelByCarClient from '@/components/travel-by-car/TravelByCarClient';
import { servedHref } from '@/lib/seo/route-exists';
import { getCorridorCityLinks, getCorridorLinks } from '@/utilis/corridorLinks';
import AEOHead from '@/components/seo/AEOHead';
import { getOgImageForSlug } from '@/lib/seo/ogImageMap';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import {
  getSpeakableSchema, getArticleSchema, getHowToSchema,
  getComparisonSchema, getCityPlaceSchema,
} from '@/lib/seo/speakable-helpers';
import { buildTravelByCarMeta, tightenDescription } from '@/lib/seo/serp-ctr';
import AdventureActivities from '@/components/content/AdventureActivities';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllTravelByCarSlugs().map((slug) => ({ route: slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  const route = getTravelByCarRoute(slug);

  if (!route) {
    return { title: 'Travel Guide Not Found' };
  }

  const originLower = route.origin.toLowerCase();
  const destLower = route.destination.toLowerCase();
  // Week 48 (C3) — the listing answers the question and names the price: the
  // page's own sedan fare leads, road condition and stops follow, and the km
  // and hours the Maps panel already prints are demoted to the end of the
  // description. Formula lives in src/lib/seo/serp-ctr.js so all 40 routes move
  // together.
  const { title, description } = buildTravelByCarMeta(route);
  const ogTitle = `${route.origin} to ${route.destination} Road Trip Guide: ${route.totalDistance} km Drive | Cab from ${route.cabFares.sedan} | Triveni Cabs™`;

  return {
    // Title carries no brand suffix of its own: the root layout appends
    // '%s | Triveni Cabs'. buildTravelByCarMeta picks the longest variant that
    // fits DISPLAY_BUDGET (58 chars of content), so the fare is always inside
    // Google's ~60-char cut and only "& Stops" or the brand can be trimmed.
    title: title,
    description: tightenDescription(description),
    keywords: [
      `${originLower} to ${destLower} by car`,
      `${originLower} to ${destLower} road trip`,
      `${originLower} to ${destLower} driving guide`,
      `${originLower} to ${destLower} route`,
      `${originLower} to ${destLower} road conditions`,
      `${originLower} to ${destLower} driving time`,
      `${originLower} to ${destLower} distance`,
      `${originLower} to ${destLower} cab`,
      `${originLower} to ${destLower} travel guide`,
      `${originLower} to ${destLower} best route`,
      `driving from ${originLower} to ${destLower}`,
      `road trip ${originLower} ${destLower}`,
      `${originLower} to ${destLower} car rental`,
      `${originLower} to ${destLower} taxi fare`,
      `how to drive ${originLower} to ${destLower}`,
    ],
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL('https://www.trivenicabs.in'),
    // canonicalTravelByCarSlug, not slug. Two Jim Corbett guides exist under
    // two slugs for one corridor — see travelByCarData.js — and the newer one
    // points here at the established page rather than competing with it.
    alternates: { canonical: `/travel-by-car/${canonicalTravelByCarSlug(slug)}` },
    openGraph: {
      title: ogTitle,
      description,
      type: 'website',
      locale: 'en_IN',
      url: `https://www.trivenicabs.in/travel-by-car/${slug}`,
      siteName: 'Triveni Cabs™',
      images: [{ url: getOgImageForSlug(slug), width: 1200, height: 630, alt: `${route.origin} to ${route.destination} Road Trip Guide` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      creator: '@trivenicabs',
      site: '@trivenicabs',
      images: [getOgImageForSlug(slug)],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function TravelByCarPage({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  // The four duplicate slugs — delhi-to-jim-corbett, jim-corbett-to-delhi,
  // delhi-to-kaza and delhi-to-srinagar — are NOT redirected here, and that is
  // a correction rather than an omission.
  //
  // This used to call permanentRedirect() when the slug was not its own
  // canonical. On a statically generated page that does not produce an HTTP
  // 308: Next bakes the redirect into the flight payload instead, so the route
  // answered 200 with a complete <head> — title, description, canonical — and
  // a main element containing no text whatsoever. A crawler that does not run
  // the payload sees a titled page with nothing on it, which is a soft 404,
  // and all four were live in that state.
  //
  // The note in travelByCarData.js that introduced these aliases describes the
  // intended fix exactly: "the fix for a published duplicate is a canonical
  // rather than a deletion ... a page that renders and declines to claim it is
  // the canonical answer". Rendering is the part that was missing.
  //
  // generateMetadata already points alternates.canonical at the canonical slug
  // independently of this, so removing the redirect consolidates the duplicate
  // exactly as intended while giving the reader a page instead of a blank.

  const route = getTravelByCarRoute(slug);

  if (!route) {
    notFound();
  }

  // Only the five fields the related-guide cards actually render.
  //
  // getRelatedTravelByCarRoutes returns whole records, and this is a prop to a
  // client component, so each one was serialised into the page in full — its
  // stage table, its eight to ten questions and answers, its fare set. Measured
  // on a built page: 46 escaped question blocks and 15 roadQuality entries
  // belonging to four OTHER corridors, none of it rendered. The cards show an
  // origin, a destination, a distance, a drive time and a link.
  const relatedRoutes = getRelatedTravelByCarRoutes(slug).map((r) => ({
    slug: r.slug,
    origin: r.origin,
    destination: r.destination,
    totalDistance: r.totalDistance,
    drivingTime: r.drivingTime,
  }));

  const pageUrl = `https://www.trivenicabs.in/travel-by-car/${slug}`;
  const ogImage = getOgImageForSlug(slug);
  const ratingAndReviews = getRatingAndReviews(slug, 'city');

  // JSON-LD: TravelAction Schema
  const travelActionSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAction",
    "fromLocation": {
      "@type": "City",
      "name": route.origin
    },
    "toLocation": {
      "@type": "City",
      "name": route.destination
    },
    "distance": {
      "@type": "Distance",
      "name": `${route.totalDistance} km`
    },
    "description": `Drive from ${route.origin} to ${route.destination} covering ${route.totalDistance} km. Estimated driving time: ${route.drivingTime}. Complete road trip guide with segment-by-segment road map, driving tips, fuel stops, and seasonal warnings.`
  };

  // JSON-LD: Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": `Cab Service ${route.origin} to ${route.destination}`,
    "name": `${route.origin} to ${route.destination} Cab — ${route.totalDistance} km Road Trip`,
    "description": `Book AC cab from ${route.origin} to ${route.destination}. ${route.totalDistance} km, ${route.drivingTime} drive. Sedan from ${route.cabFares.sedan}. Experienced drivers, GPS tracking, 24/7 support.`,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.trivenicabs.in/#localbusiness",
      "name": "Triveni Cabs",
      "telephone": "+91-7668570551",
      "email": "cabstriveni@gmail.com",
      "url": "https://www.trivenicabs.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad",
        "addressLocality": "Ghaziabad",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201007",
        "addressCountry": "IN"
      }
    },
    "areaServed": [
      { "@type": "City", "name": route.origin },
      { "@type": "City", "name": route.destination }
    ],
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": route.sedanRaw.toString(),
      "highPrice": route.tempoRaw.toString(),
      "priceCurrency": "INR",
      "offerCount": "3"
    },
    ...ratingAndReviews,
  };

  // JSON-LD: Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Travel by Car", "item": "https://www.trivenicabs.in/travel-by-car" },
      { "@type": "ListItem", "position": 3, "name": `${route.origin} to ${route.destination}`, "item": pageUrl }
    ]
  };

  // JSON-LD: FAQ (+ Speakable for voice answers)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "speakable": getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']),
    "mainEntity": route.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  // JSON-LD: Article (freshness + voice search)
  const articleSchema = getArticleSchema({
    slug: `travel-by-car/${slug}`,
    headline: `${route.origin} to ${route.destination} by Car — ${route.totalDistance} km Road Trip Guide`,
    description: tightenDescription(`Complete ${route.origin} to ${route.destination} driving guide: ${route.totalDistance} km, ${route.drivingTime}, segment-by-segment road map, fuel and food stops, seasonal road conditions, and cab fares from ${route.cabFares.sedan}.`),
    image: ogImage,
    speakableSelectors: ['.speakable-headline', '.speakable-lead'],
  });

  // JSON-LD: HowTo — drive this route
  const howToSchema = getHowToSchema({
    name: `How to Drive from ${route.origin} to ${route.destination}`,
    description: `Step-by-step guide to driving the ${route.totalDistance} km ${route.origin}–${route.destination} route in ${route.drivingTime}.`,
    totalTime: 'PT10M',
    estimatedCost: { currency: 'INR', value: route.sedanRaw },
    steps: [
      { name: 'Start early', text: `Leave ${route.origin} by 5-6 AM to beat city traffic and, on hill routes, cover the mountain stretches in daylight. Total drive: about ${route.drivingTime}.` },
      { name: 'Follow the highway route', text: `Take the main highway through ${route.roadMap.slice(0, 3).map(s => s.segment.split(' to ')[1] || s.segment).join(', ')} toward ${route.destination}.` },
      { name: 'Fuel up and rest', text: `Plan fuel stops (about ${route.petrolStops} stations en route) and food breaks every 2-3 hours at ${route.foodStops.slice(0, 2).join(' and ')}.` },
      { name: 'Drive for the season', text: 'Check seasonal road conditions before you go — hill sections can have snow in winter and landslide risk in monsoon.' },
      { name: 'Or book a chauffeur cab', text: `Book a Triveni cab from ${route.cabFares.sedan} (sedan) and skip the driving fatigue — the driver handles navigation, tolls and parking.` },
    ],
  });

  // JSON-LD: Comparison — car vs train/bus/flight
  const comparisonSchema = getComparisonSchema({
    slug: `travel-by-car/${slug}`,
    title: `Car vs Train, Bus or Flight from ${route.origin} to ${route.destination}`,
    description: `Compare travelling by car, train, bus and flight from ${route.origin} to ${route.destination} (${route.totalDistance} km) — door-to-door convenience, luggage freedom, cost and flexibility.`,
    rows: [
      { feature: 'Door-to-door convenience' },
      { feature: 'Luggage freedom' },
      { feature: 'Stops & sightseeing en route' },
      { feature: 'Total travel time' },
      { feature: 'Cost for a group' },
    ],
    mentions: ['Car / cab', 'Train', 'Bus', 'Flight', route.origin, route.destination],
  });

  // JSON-LD: GEO Place entities for origin + destination
  const originPlace = getCityPlaceSchema(cityNameToGeoSlug(route.origin), { idSlug: `travel-by-car/${slug}` });
  const destPlace = getCityPlaceSchema(cityNameToGeoSlug(route.destination), { idSlug: `travel-by-car/${slug}` });
  const placeSchemas = [originPlace, destPlace].filter(Boolean);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(travelActionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      {comparisonSchema.map((s, i) => (
        <script key={`cmp-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      {placeSchemas.map((s, i) => (
        <script key={`place-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <AEOHead pageType="route" data={{ url: `/travel-by-car/${slug}`, title: `${route.origin} to ${route.destination} by Car`, origin: route.origin, destination: route.destination, city: route.origin }} />
      {/* Sibling chips resolved here rather than synthesised in the client:
          42 reverse corridors have no /toll-cost/ page, and a guessed href
          would have 404-ed on every one of them. */}
      {/* Renders only on the Rishikesh and Haridwar corridors; returns null everywhere else. */}
      <AdventureActivities path={`/travel-by-car/${slug}`} />
      <TravelByCarClient
        route={route}
        relatedRoutes={relatedRoutes}
        distanceHref={servedHref(`/distance/${route.slug}`)}
        oneWayHref={servedHref(`/one-way-cab/${route.slug}`)}
        tollHref={servedHref(`/toll-cost/${route.slug}`)}
        cityLinks={getCorridorCityLinks(route.slug)}
        corridorLinks={getCorridorLinks(route.slug, 'travel-by-car').filter((l) => l.kind !== 'city')}
      />
    </>
  );
}
