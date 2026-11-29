import { notFound } from 'next/navigation';
import { NOINDEX_ROBOTS } from '@/lib/seo/noindex-families.mjs';
import { getOutstationCity, getAllOutstationCitySlugs, getRelatedOutstationCities } from '@/utilis/outstationCityData';
import OutstationCityClient from '@/components/outstation/OutstationCityClient';
import { getAllOneWayRouteSlugs } from '@/utilis/oneWayCabData';
import AEOHead from '@/components/seo/AEOHead';
import { getOgImageForSlug } from '@/lib/seo/ogImageMap';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getSpeakableSchema, getArticleSchema, getHowToSchema, getCityPlaceSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { groupDigits, fareFor } from '@/utilis/pricing';

/**
 * The cheapest of a city's listed routes, priced by the fare engine.
 *
 * Week 60. This was Math.min over the recorded `fare` field, and 33 of those
 * records apply the 300 km outstation minimum to a local hop — Manali to Solang
 * Valley, 14 km, recorded at Rs 3,300, an implied Rs 236/km. pricing.js names
 * that exact case as the thing the 4 hr / 40 km local package was introduced to
 * fix, and fareFor() has priced it from the package ever since; the recorded
 * figures never followed.
 *
 * Because this is a minimum, one wrongly-high short route raises it. 13 of the
 * 29 city titles read "Routes from Rs 3,300" when the cheapest route on the
 * page prices at Rs 2,200 to Rs 2,695 — an entry price overstated by up to 50%
 * on a price-sensitive search, and the same figure fed the Offer schema's
 * lowPrice and the OG title.
 *
 * Computed rather than corrected in the data, matching normalizeCityRoutePrices()
 * in the corridor family, so the page and the engine cannot drift apart again.
 * A route with no usable distance keeps whatever fare was recorded for it.
 */
function lowestRouteFare(cityData) {
  const routes = cityData.popularRoutes || [];
  const fares = routes
    .map((r) => {
      const km = parseInt(String(r.distance ?? ''), 10);
      return Number.isFinite(km) && km > 0 ? fareFor(km, 'sedan').amount : r.fare;
    })
    .filter((n) => Number.isFinite(n));
  return fares.length ? Math.min(...fares) : Math.min(...routes.map((r) => r.fare));
}

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllOutstationCitySlugs().map((slug) => ({ city: slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { city: slug } = resolvedParams;
  const cityData = getOutstationCity(slug);

  if (!cityData) {
    return { title: 'Outstation Cabs - City Not Found' };
  }

  const lowestFare = lowestRouteFare(cityData);
  const routeCount = cityData.popularRoutes.length;

  const title = tightenTitle(`Outstation Cabs from ${cityData.city} | ${routeCount}0+ Routes from \u20B9${lowestFare.toLocaleString('en-IN')} \u2014 4.9\u2605`);
  const description = tightenDescription(`Book outstation cabs from ${cityData.city} starting \u20B9${groupDigits(cityData.vehicleOptions[0].perKm)}/km. ${routeCount}0+ routes with one-way & round trip options. Sedan, SUV, Tempo Traveller. Verified drivers, AC vehicles. Call 7668570551 for instant booking.`);
  return {
    title,
    description: tightenDescription(description),
    keywords: [
      `outstation cab from ${cityData.city.toLowerCase()}`,
      `${cityData.city.toLowerCase()} outstation taxi`,
      `${cityData.city.toLowerCase()} outstation cab booking`,
      `one way cab from ${cityData.city.toLowerCase()}`,
      `${cityData.city.toLowerCase()} to delhi cab`,
      `${cityData.city.toLowerCase()} outstation cab service`,
      `outstation taxi ${cityData.city.toLowerCase()}`,
      `${cityData.city.toLowerCase()} intercity cab`,
      `${cityData.city.toLowerCase()} long distance taxi`,
      `cheap outstation cab ${cityData.city.toLowerCase()}`,
      `${cityData.city.toLowerCase()} cab booking outstation`,
      `best outstation cab ${cityData.city.toLowerCase()}`,
      `${cityData.city.toLowerCase()} outstation car rental`,
      `${cityData.city.toLowerCase()} round trip cab`,
      `${cityData.city.toLowerCase()} outstation cab fare`,
    ],
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL('https://www.trivenicabs.in'),
    alternates: { canonical: `/outstation-cabs/${slug}` },
    openGraph: {
      title: `Outstation Cabs from ${cityData.city} | Book ${routeCount}0+ Routes from \u20B9${lowestFare.toLocaleString('en-IN')} | Triveni Cabs™`,
      description,
      type: 'website',
      locale: 'en_IN',
      url: `https://www.trivenicabs.in/outstation-cabs/${slug}`,
      siteName: 'Triveni Cabs™',
      images: [{ url: getOgImageForSlug(slug), width: 1200, height: 630, alt: `Outstation Cabs from ${cityData.city}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Outstation Cabs from ${cityData.city} | ${routeCount}0+ Routes | 4.9\u2605 Rated`,
      description,
      creator: '@trivenicabs',
      site: '@trivenicabs',
      images: [getOgImageForSlug(slug)],
    },
    robots: NOINDEX_ROBOTS,
  };
}

export default async function OutstationCityCabPage({ params }) {
  const resolvedParams = await params;
  const { city: slug } = resolvedParams;
  const cityData = getOutstationCity(slug);

  if (!cityData) {
    notFound();
  }

  const relatedCities = getRelatedOutstationCities(slug);
  const lowestFare = lowestRouteFare(cityData);
  const ratingAndReviews = getRatingAndReviews(slug, 'outstation');
  const ogImage = getOgImageForSlug(slug);
  const topRoutes = cityData.popularRoutes.slice(0, 3).map((r) => `${cityData.city} to ${r.destination}`).join(', ');

  // JSON-LD: Service Schema (deterministic per-slug reviews \u2014 NOT 10000)
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://www.trivenicabs.in/outstation-cabs/${slug}/#service`,
    "serviceType": `Outstation Cab Service from ${cityData.city}`,
    "name": `Outstation Cabs from ${cityData.city} - One Way & Round Trip`,
    "description": `Book outstation cabs from ${cityData.city}. Sedan \u20B9${groupDigits(cityData.vehicleOptions[0].perKm)}/km, SUV \u20B9${groupDigits(cityData.vehicleOptions[1].perKm)}/km, Tempo \u20B9${groupDigits(cityData.vehicleOptions[2].perKm)}/km. ${cityData.popularRoutes.length}0+ routes available.`,
    "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" },
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "areaServed": {
      "@type": "City",
      "name": cityData.city
    },
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": lowestFare.toString(),
      "highPrice": (lowestFare * 3).toString(),
      "priceCurrency": "INR",
      "offerCount": `${cityData.popularRoutes.length}0`
    },
    ...ratingAndReviews
  };

  // JSON-LD: HowTo (book an outstation cab from this city)
  const howToSchema = getHowToSchema({
    name: `How to Book an Outstation Cab from ${cityData.city}`,
    description: `Book an outstation cab from ${cityData.city} in 3 simple steps with transparent per-km pricing.`,
    totalTime: "PT3M",
    estimatedCost: { currency: "INR", value: lowestFare.toString() },
    steps: [
      { name: "Share Trip Details", text: `Tell us your pickup point in ${cityData.city}, destination, travel date, and number of passengers via call or WhatsApp at 7668570551.` },
      { name: "Get an Instant Quote", text: `Receive a transparent all-inclusive fare for Sedan (\u20B9${groupDigits(cityData.vehicleOptions[0].perKm)}/km), SUV (\u20B9${groupDigits(cityData.vehicleOptions[1].perKm)}/km) or Tempo Traveller (\u20B9${groupDigits(cityData.vehicleOptions[2].perKm)}/km). No hidden charges.` },
      { name: "Confirm & Travel", text: `Confirm your booking and your verified driver arrives 15 minutes early in a clean, FASTag-equipped AC vehicle from ${cityData.city}.` }
    ]
  });

  // JSON-LD: Article (freshness + Speakable for voice search)
  const articleSchema = getArticleSchema({
    slug: `outstation-cabs/${slug}`,
    headline: `Outstation Cabs from ${cityData.city} \u2014 Routes, Fares & Booking 2026`,
    description: tightenDescription(`Outstation cab booking guide for ${cityData.city}: fares from \u20B9${lowestFare.toLocaleString('en-IN')}, ${cityData.popularRoutes.length}0+ one-way and round-trip routes, vehicle options, and inclusions.`),
    image: ogImage,
    datePublished: '2026-01-01',
    dateModified: (getContentUpdatedOn(`/outstation-cabs/${slug}`) || getTodayDate()),
    speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first']
  });

  // JSON-LD: Place / City geo schema (null-safe \u2014 covers all 15 cities)
  const placeSchema = getCityPlaceSchema(slug, {
    idSlug: `outstation-cabs/${slug}`,
    description: `${cityData.city} \u2014 outstation cab pickup hub serving ${topRoutes} and ${cityData.popularRoutes.length}0+ destinations.`,
    image: ogImage
  });

  // JSON-LD: Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Outstation Cabs", "item": "https://www.trivenicabs.in/outstation-cabs" },
      { "@type": "ListItem", "position": 3, "name": `Outstation Cabs from ${cityData.city}`, "item": `https://www.trivenicabs.in/outstation-cabs/${slug}` }
    ]
  };

  // JSON-LD: FAQ (with Speakable for voice search)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": cityData.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    })),
    "speakable": getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first'])
  };

  // JSON-LD: AggregateOffer / Product (for rich fare snippets — deterministic reviews)
  const aggregateOfferSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `https://www.trivenicabs.in/outstation-cabs/${slug}/#product`,
    "name": `Outstation Cab from ${cityData.city}`,
    "description": `Outstation cab service from ${cityData.city} to ${cityData.popularRoutes.length}0+ destinations. Sedan, SUV, and Tempo Traveller options.`,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "image": ogImage.startsWith('http') ? ogImage : `https://www.trivenicabs.in${ogImage}`,
    "offers": cityData.vehicleOptions.map((v) => ({
      "@type": "Offer",
      "name": `${v.type} (${v.model})`,
      "price": (v.perKm * v.minKm).toString(),
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": `https://www.trivenicabs.in/outstation-cabs/${slug}`,
      "seller": { "@id": "https://www.trivenicabs.in/#localbusiness" }
    })),
    ...ratingAndReviews
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateOfferSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {placeSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />
      )}
      <AEOHead pageType="route" data={{ url: `/outstation-cabs/${slug}`, title: `Outstation Cabs from ${cityData.city}`, city: cityData.city }} />
      {/* Slugs resolved here so oneWayCabData.js (560 KB) stays server-side. */}
      <OutstationCityClient cityData={cityData} relatedCities={relatedCities} oneWaySlugs={getAllOneWayRouteSlugs()} />
    </>
  );
}
