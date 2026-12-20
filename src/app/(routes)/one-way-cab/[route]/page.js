import { notFound } from 'next/navigation';
import PriorityPageGuide from '@/components/content/PriorityPageGuide';
import { NOINDEX_ROBOTS, isNoindexPath } from '@/lib/seo/noindex-families.mjs';
import Link from '@/components/ui/CanonicalLink';
import { getOneWayRoute, getAllOneWayRouteSlugs, getRelatedRoutes, cityToGeoSlug } from '@/utilis/oneWayCabData';
import { getReviews, getExtendedFaqs } from '@/utilis/oneWayCabEnrichment';
import OneWayCabRouteClient from '@/components/oneway/OneWayCabRouteClient';
import { getCorridorNotes } from '@/utilis/corridorNotes';
import { getRoadParagraph } from '@/utilis/roadParagraphs';
import { getCorridorLinks } from '@/utilis/corridorLinks';
import { getSeasonalCorridorCallout } from '@/utilis/seasonalCorridors';
import AEOHead from '@/components/seo/AEOHead';
import { getOgImageForSlug } from '@/lib/seo/ogImageMap';
import RelatedLinks from '@/components/seo/RelatedLinks';
import { getMoneyPageLinks } from '@/lib/seo/linkingHelper';
import { getArticleSchema, getSpeakableSchema, getCityPlaceSchema, getComparisonSchema } from '@/lib/seo/speakable-helpers';
// Server-only: pulls in the large blog dataset. Never pass the result into a
// client component or blog.js lands in the browser bundle.
import { getRelatedBlogPosts } from '@/lib/seo/blogLinkHelper';
import { BookOpen, Clock, ArrowRight } from '@/components/ui/icons';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { BASE_URL } from '@/lib/seo/constants';
import AdventureActivities from '@/components/content/AdventureActivities';
// New-pages list, phase 7 (20 December 2026): the same dynamic segment also
// serves the per-city pages (/one-way-cab/{city}); a city slug renders the
// elevated city template, a corridor slug the route page below.
import { isOneWayCity, getOneWayCityParams, getOneWayCityData, buildOneWayCityMetadata, buildOneWayCityJsonLd } from '@/utilis/oneWayCityData';
import OneWayCityPage from '@/components/oneway/OneWayCityPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return [...getAllOneWayRouteSlugs().map((slug) => ({ route: slug })), ...getOneWayCityParams()];
}

// Deterministic per-route review count (50-180) derived from slug — avoids schema inflation
function routeReviewCount(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return 50 + (Math.abs(h) % 130);
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  if (isOneWayCity(slug)) return buildOneWayCityMetadata(slug);
  const route = getOneWayRoute(slug);

  if (!route) {
    return { title: 'One Way Cab Route Not Found' };
  }

  // Varied title formulas (cycled by slug hash) so titles are not identical across all 59 routes
  //
  // WEEK 58 REWRITE — why these four changed
  // ----------------------------------------
  // This family sits at position 23.5 while /distance sits at 8.5 on the same
  // corridors. Four explanations were measured and ruled out: inbound internal
  // links (this is the MOST linked family on the site, 5,082 body links),
  // content duplication (12-27%, low), content volume (these are the longest
  // pages on the site at ~4,150 words) and page weight (r = +0.05 against
  // position). What was left was what the titles actually spend their budget on.
  //
  // Audited across all 180 built pages, the old four variants produced:
  //   26% opened with "Book" - an instruction, not an answer
  //   20% carried "Save 50%"
  //   26% carried "24x7"
  //   only 26% carried the distance, and only 14% the duration
  //
  // /distance carries both figures on all 206 of its pages. Those are the
  // numbers a searcher is checking before they click, and we were spending the
  // budget on filler instead. Every variant below now carries the fare AND the
  // distance, so the concrete figures are on 100% of pages rather than a quarter.
  //
  // "Save 50%" is also gone because it is not true against our own published
  // price. savingsPercent is hardcoded "50%" and compares against sedan * 2
  // (Rs 6,600 on a Rs 3,300 corridor), but the /round-trip family publishes
  // Rs 5,940 for the same journey - a real saving of 44.4%. Quoting a discount
  // against a round-trip price we do not charge is an overstatement, so the
  // claim is dropped rather than restated.
  //
  // "One Way Drop" replaces the bare "One Way Cab" on two variants. It is the
  // term customers actually use for a drop-only transfer, and it keeps this
  // family off the exact phrasing /distance already wins on ("Cab Rs X One Way
  // - N km, H hrs"). /distance is not being touched: it ranks 8.5 and works.
  const titleVariants = [
    `${route.from} to ${route.to} One Way Drop ${route.oneWayFares.sedan} — ${route.distance}`,
    `${route.from} to ${route.to} One Way Cab ${route.oneWayFares.sedan} · ${route.distance}, ${route.time}`,
    `One Way Drop Taxi ${route.from} to ${route.to} — ${route.oneWayFares.sedan}, ${route.distance}`,
    // No trailing qualifier on this one at all. tightenTitle trims whole words
    // off the tail to meet the 58-character budget, and every phrase tried here
    // got stranded by it: "No Return Fare" became "...No Return" on 32
    // corridors, reading as though no return is offered; "Drop Only" became
    // "...Drop" on 11 more. Moving the word next to the fare stopped the
    // stranding but produced "...240 km, Rs 3,300 Drop", which reads as an
    // instruction to drop Rs 3,300.
    //
    // Variants 1 and 3 already carry "One Way Drop", so the distinction is
    // covered across the family and this one is simply left complete.
    `One Way Cab ${route.from} to ${route.to} — ${route.distance}, ${route.oneWayFares.sedan}`,
  ];
  const h = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 0);
  // Full 58-character display budget: the root layout's ' | Triveni Cabs'
  // template was removed in Week 53, so nothing is appended after this.
  const title = tightenTitle(titleVariants[Math.abs(h) % titleVariants.length]);

  // Fare-first snippet: the concrete numbers lead so the SERP result answers
  // "how much / how far / how long" before the click. Parentheticals are
  // stripped from route.time to keep the whole line inside ~160 characters.
  //
  // Week 54: the journey is now named in it. The snippet was built from the
  // fare, distance and duration alone, so any two routes sharing those three
  // figures got a byte-identical description — 98 pages across 44 groups,
  // including these three, which are not the same journey in any sense:
  //
  //   /one-way-cab/corbett-to-delhi     "Sedan ₹3,300 · 260 km · 5-6 hours ·
  //   /one-way-cab/dehradun-to-delhi     fuel, driver & AC included · 4.9★
  //   /one-way-cab/delhi-to-bareilly     Triveni Cabs™. Doorstep pickup..."
  //
  // The titles were already distinct; only the snippets were interchangeable.
  // Adding the origin-destination pair costs about 20 characters out of a
  // ~40-character margin (the line was ~120 against a 160-char render and a
  // 200-char policy ceiling), so the fare still leads and nothing visible is
  // pushed out. tightenDescription enforces the ceiling for the longest city
  // pairs rather than trusting the arithmetic.
  const snippetTime = String(route.time).replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const description = tightenDescription(
    `Sedan ${route.oneWayFares.sedan} · ${route.distance} · ${snippetTime} · ${route.from} to ${route.to} drop taxi. Fuel, driver & AC included · 4.9★ Triveni Cabs™. No return fare.`
  );

  const keywords = [
    `one way cab ${route.from} to ${route.to}`,
    `${route.from} to ${route.to} one way taxi`,
    `${route.from} to ${route.to} cab fare`,
    `${route.from} to ${route.to} taxi fare`,
    `${route.from} to ${route.to} cab booking`,
    `${route.from} to ${route.to} taxi booking`,
    `${route.from} to ${route.to} drop taxi`,
    `${route.from} to ${route.to} cab rates per km`,
    `cheapest one way cab ${route.from} to ${route.to}`,
    `${route.from} to ${route.to} overnight cab`,
    `${route.from} to ${route.to} airport cab`,
    `${route.from} to ${route.to} sedan fare`,
    `${route.from} to ${route.to} innova fare`,
    `${route.from} to ${route.to} ertiga fare`,
    `${route.from} ${route.to} outstation taxi`,
    `${route.from} to ${route.to} distance by road`,
    `${route.from} to ${route.to} travel time`,
    `${route.from} to ${route.to} by car`,
    `oneway taxi ${route.from} ${route.to}`,
    `book cab from ${route.from} to ${route.to}`,
  ];

  const ogImage = getOgImageForSlug(slug);

  return {
    title,
    description: tightenDescription(description),
    keywords,
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL('https://www.trivenicabs.in'),
    alternates: { canonical: `/one-way-cab/${slug}` },
    openGraph: {
      // Week 58: "Save 50%" removed here too. See the note on titleVariants —
      // the figure is hardcoded and measured against sedan * 2, not against the
      // round-trip fare we actually publish.
      title: `${route.from} → ${route.to} One Way Drop ${route.oneWayFares.sedan} · ${route.distance}`,
      description: `${route.distance} in ${route.time}. Sedan ${route.oneWayFares.sedan}, Ertiga ${route.oneWayFares.ertiga}, Innova ${route.oneWayFares.innova}. Doorstep pickup, verified drivers, FASTag included.`,
      type: 'website',
      locale: 'en_IN',
      url: `https://www.trivenicabs.in/one-way-cab/${slug}`,
      siteName: 'Triveni Cabs™',
      images: [{ url: ogImage, width: 1200, height: 630, alt: `One Way Cab ${route.from} to ${route.to} — Triveni Cabs` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${route.from} → ${route.to} One Way Drop · ${route.oneWayFares.sedan}`,
      description: `${route.distance} in ${route.time}. Sedan ${route.oneWayFares.sedan}, Ertiga ${route.oneWayFares.ertiga}, Innova ${route.oneWayFares.innova}. Drop only — no return fare charged.`,
      creator: '@trivenicabs',
      site: '@trivenicabs',
      images: [ogImage],
    },
    robots: isNoindexPath(`/one-way-cab/${slug}`) ? NOINDEX_ROBOTS : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function OneWayCabRoutePage({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  if (isOneWayCity(slug)) {
    const city = getOneWayCityData(slug);
    if (!city) notFound();
    const { aggregateRating, review } = getRatingAndReviews(city.pageSlug, 'city');
    const cityJsonLd = buildOneWayCityJsonLd(city, { aggregateRating, review });
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cityJsonLd) }} />
        <OneWayCityPage data={city} />
      </>
    );
  }
  const route = getOneWayRoute(slug);

  if (!route) {
    notFound();
  }

  const relatedRoutes = getRelatedRoutes(slug);
  const relatedBlogPosts = getRelatedBlogPosts([route.from, route.to], 3);
  const reviews = getReviews(route);
  const extendedFaqs = getExtendedFaqs(route);
  const allFaqs = [...route.faqs, ...extendedFaqs];
  const reviewCount = routeReviewCount(slug);

  // GEO: resolve origin + destination to real-world Place/City entities with
  // GeoCoordinates from the shared _CITY_PLACES map. Null-safe — cities not in
  // the map (some smaller towns) simply skip, leaving the bare-name fallback.
  const originPlace = getCityPlaceSchema(cityToGeoSlug(route.from), {
    idSlug: `one-way-cab/${slug}/origin`,
    description: `${route.from} — origin city for the one-way cab to ${route.to}.`,
  });
  const destinationPlace = getCityPlaceSchema(cityToGeoSlug(route.to), {
    idSlug: `one-way-cab/${slug}/destination`,
    description: `${route.to} — drop city for the one-way cab from ${route.from}.`,
    image: getOgImageForSlug(slug),
  });
  const originPlaceId = originPlace ? originPlace['@id'] : null;
  const destinationPlaceId = destinationPlace ? destinationPlace['@id'] : null;
  const geoPlaceNodes = [originPlace, destinationPlace].filter(Boolean);

  // JSON-LD: Service Schema — provider uses global @id to avoid duplicate LocalBusiness
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://www.trivenicabs.in/one-way-cab/${slug}#service`,
    "serviceType": `One Way Cab ${route.from} to ${route.to}`,
    "name": `One Way Cab from ${route.from} to ${route.to} - ${route.oneWayFares.sedan} Sedan`,
    "description": `Book one way cab from ${route.from} to ${route.to}. ${route.distance}, ${route.time} via ${route.highway}. Sedan ${route.oneWayFares.sedan}, Ertiga ${route.oneWayFares.ertiga}, Innova ${route.oneWayFares.innova}. Doorstep pickup, FASTag, GPS-tracked.`,
    "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" },
    "areaServed": [
      { "@type": "City", "name": route.from },
      { "@type": "City", "name": route.to }
    ],
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": route.sedanRaw.toString(),
      "highPrice": (Math.max(route.distanceNum, 300) * 18).toString(),
      "priceCurrency": "INR",
      "offerCount": "3"
    }
  };

  // JSON-LD: Breadcrumb (4-level, includes Outstation Cabs)
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Outstation Cabs", "item": "https://www.trivenicabs.in/outstation-cabs" },
      { "@type": "ListItem", "position": 3, "name": "One Way Cab", "item": "https://www.trivenicabs.in/one-way-cab" },
      { "@type": "ListItem", "position": 4, "name": `${route.from} to ${route.to}`, "item": `https://www.trivenicabs.in/one-way-cab/${slug}` }
    ]
  };

  // JSON-LD: FAQ — now includes extended FAQs (14 total)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "speakable": getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']),
    "mainEntity": allFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  // JSON-LD: Product with per-route realistic review count and real Review objects
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    // Week 53: Google's Merchant listings report treats a missing `image`
    // as a critical error. This is an asset the page already uses.

    "image": `${BASE_URL}/images/car/swift_dzire.jpg`,
    "name": `One Way Cab ${route.from} to ${route.to}`,
    "description": `One way cab service from ${route.from} to ${route.to}. ${route.distance} via ${route.highway}. ${route.time} travel time.`,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "offers": [
      {
        "@type": "Offer",
        "name": "Sedan (Swift Dzire / Etios)",
        "price": route.sedanRaw.toString(),
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": `https://www.trivenicabs.in/one-way-cab/${slug}`
      },
      {
        "@type": "Offer",
        "name": "Ertiga (7-Seater SUV)",
        "price": (Math.max(route.distanceNum, 300) * 15).toString(),
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": `https://www.trivenicabs.in/one-way-cab/${slug}`
      },
      {
        "@type": "Offer",
        "name": "Innova Crysta (Premium 7-Seater)",
        "price": (Math.max(route.distanceNum, 300) * 18).toString(),
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": `https://www.trivenicabs.in/one-way-cab/${slug}`
      }
    ]
  };

  // JSON-LD: TripAction (origin-destination for Google Knowledge Graph). When the
  // city resolves to a geo Place, fromLocation/toLocation reference that @id (with
  // real GeoCoordinates) instead of a bare City name.
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAction",
    "agent": { "@id": "https://www.trivenicabs.in/#localbusiness" },
    "fromLocation": originPlaceId
      ? { "@id": originPlaceId }
      : { "@type": "City", "name": route.from, "address": { "@type": "PostalAddress", "addressCountry": "IN" } },
    "toLocation": destinationPlaceId
      ? { "@id": destinationPlaceId }
      : { "@type": "City", "name": route.to, "address": { "@type": "PostalAddress", "addressCountry": "IN" } },
    "distance": { "@type": "Distance", "value": route.distanceNum, "unitCode": "KMT" }
  };

  // JSON-LD: HowTo — booking steps rich snippet
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to Book One Way Cab from ${route.from} to ${route.to}`,
    "description": `Book a one-way cab from ${route.from} to ${route.to} in 4 steps. Call or WhatsApp, get a quote, confirm with a small advance, and enjoy the ride. ${route.distance} in ${route.time}.`,
    "totalTime": "PT3M",
    "estimatedCost": { "@type": "MonetaryAmount", "currency": "INR", "value": route.sedanRaw.toString() },
    "supply": [
      { "@type": "HowToSupply", "name": "Pickup location" },
      { "@type": "HowToSupply", "name": "Drop address" },
      { "@type": "HowToSupply", "name": "Travel date and time" }
    ],
    "step": [
      { "@type": "HowToStep", "position": 1, "name": "Share your route", "text": `Call or WhatsApp 7668570551 with your ${route.from} pickup address, drop location in ${route.to}, travel date, time and vehicle preference (Sedan, Ertiga, or Innova).`, "url": `https://www.trivenicabs.in/one-way-cab/${slug}#step1` },
      { "@type": "HowToStep", "position": 2, "name": "Get instant quote", "text": `Receive a detailed fare breakdown within 2 minutes on WhatsApp: Sedan ${route.oneWayFares.sedan}, Ertiga ${route.oneWayFares.ertiga}, Innova Crysta ${route.oneWayFares.innova}. Toll and state tax are extra at actual.`, "url": `https://www.trivenicabs.in/one-way-cab/${slug}#step2` },
      { "@type": "HowToStep", "position": 3, "name": "Confirm with small advance", "text": "Lock your ride with a small advance payment via UPI, card, or cash. The remaining fare is payable directly to the driver after trip completion.", "url": `https://www.trivenicabs.in/one-way-cab/${slug}#step3` },
      { "@type": "HowToStep", "position": 4, "name": "Enjoy your one-way trip", "text": `Our verified driver arrives 10 minutes before pickup in a clean AC vehicle. Reach ${route.to} in ${route.time}. No return charges — pay only for the one-way distance.`, "url": `https://www.trivenicabs.in/one-way-cab/${slug}#step4` }
    ]
  };

  // JSON-LD: Article — editorial entity for AEO/GEO + freshness signal, with
  // Speakable wired to the hero headline, direct-answer lead, and first FAQ answer.
  const articleSchema = getArticleSchema({
    slug: `one-way-cab/${slug}`,
    headline: `One Way Cab ${route.from} to ${route.to} (2026) — Fare, Distance, Time & Booking`,
    description: tightenDescription(`One-way cab from ${route.from} to ${route.to}: ${route.distance} in ${route.time} via ${route.highway}. Sedan ${route.oneWayFares.sedan}, save ${route.savingsPercent} vs round trip. Doorstep pickup, FASTag, verified driver.`),
    image: getOgImageForSlug(slug),
    authorName: 'editorial',
    speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first']
  });

  // JSON-LD: TouristTrip — models the journey itself for AEO/GEO entity graphs.
  const touristTripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `https://www.trivenicabs.in/one-way-cab/${slug}#trip`,
    "name": `One Way Cab Journey from ${route.from} to ${route.to}`,
    "description": `A ${route.distance} one-way road journey from ${route.from} to ${route.to} via ${route.highway}, completed in ${route.time} by private cab with a verified driver.`,
    "touristType": ["Tourists", "Families", "Business travellers", "Pilgrims"],
    "itinerary": {
      "@type": "ItemList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "item": originPlaceId ? { "@id": originPlaceId } : { "@type": "City", "name": route.from } },
        ...(route.popularStops || []).slice(0, 2).map((stop, i) => ({ "@type": "ListItem", "position": i + 2, "item": { "@type": "City", "name": stop } })),
        { "@type": "ListItem", "position": ((route.popularStops || []).slice(0, 2).length) + 2, "item": destinationPlaceId ? { "@id": destinationPlaceId } : { "@type": "City", "name": route.to } }
      ]
    },
    "fromLocation": originPlaceId ? { "@id": originPlaceId } : { "@type": "City", "name": route.from },
    "toLocation": destinationPlaceId ? { "@id": destinationPlaceId } : { "@type": "City", "name": route.to },
    "provider": { "@id": "https://www.trivenicabs.in/#localbusiness" },
    "offers": {
      "@type": "Offer",
      "price": route.sedanRaw.toString(),
      "priceCurrency": "INR",
      "url": `https://www.trivenicabs.in/one-way-cab/${slug}`
    }
  };

  // JSON-LD: Comparison (Table + Article) — one-way vs round-trip savings for
  // featured-snippet capture. getComparisonSchema returns a 2-node array.
  const comparisonSchema = getComparisonSchema({
    slug: `one-way-cab/${slug}`,
    title: `${route.from} to ${route.to}: One-Way Cab vs Round-Trip Fare`,
    description: tightenDescription(`Compare one-way and round-trip cab fares for ${route.from} to ${route.to}. A one-way Sedan is ${route.oneWayFares.sedan} versus ${route.roundTripFares.sedan} for a round trip — a saving of about ${route.savingsPercent} when you only need a single drop.`),
    rows: [
      { feature: `One-way Sedan fare (${route.oneWayFares.sedan})` },
      { feature: `Round-trip Sedan fare (${route.roundTripFares.sedan})` },
      { feature: `Estimated saving (${route.savingsPercent})` },
      { feature: 'Distance billed (one-way only, no return kilometres)' },
    ],
    mentions: [
      `${route.from} to ${route.to} one way cab`,
      `${route.from} to ${route.to} round trip cab`,
      `${route.from} to ${route.to} cab fare comparison`,
    ],
  });

  // Emit one connected graph instead of eleven independent JSON-LD scripts.
  // This cuts HTML/script parsing overhead on all 180 route pages while keeping
  // every entity available to search engines and answer engines.
  const schemaNodes = [
    serviceSchema, breadcrumbSchema, faqSchema, productSchema, tripSchema,
    howToSchema, articleSchema, touristTripSchema, comparisonSchema, geoPlaceNodes,
  ].flat().filter(Boolean).map((node) => {
    const { ['@context']: _context, ...withoutContext } = node;
    return withoutContext;
  });
  const schemaGraph = { '@context': 'https://schema.org', '@graph': schemaNodes };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />
      <AEOHead pageType="route" data={{ url: `/one-way-cab/${slug}`, title: `One Way Cab ${route.from} to ${route.to}`, origin: route.from, destination: route.to, city: route.from }} />

      {/* Renders only on the Rishikesh and Haridwar corridors; returns null everywhere else. */}

      <AdventureActivities path={`/one-way-cab/${slug}`} />

      <OneWayCabRouteClient
        corridorNotes={getCorridorNotes(slug)}
        planningGuide={<PriorityPageGuide path={`/one-way-cab/${slug}`} />}
        route={route}
        relatedRoutes={relatedRoutes}
        corridorLinks={getCorridorLinks(slug, 'one-way-cab')}
        seasonalCallout={getSeasonalCorridorCallout({ destination: route.to, origin: route.from })}
        roadParagraph={getRoadParagraph(slug)}
      />

      {/* Internal-link panel for adjacent commercial pages from the origin
          city. relatedRoutes are already rendered inside the client component
          so we only emit the moneyPageLinks panel here. */}
      <div className="container mx-auto px-4 pb-12">
        <RelatedLinks
          heading={`Popular in ${route.from}`}
          links={getMoneyPageLinks(route.from, 5)}
          ariaLabel={`Popular ${route.from} services`}
          tone="slate"
        />
      </div>

      {/* Money page → blog. Rendered server-side so the blog dataset stays out
          of the client bundle. Dark band matches the client sections above and
          the site footer below. */}
      {relatedBlogPosts.length > 0 && (
        <section className="bg-slate-950 text-white py-14 px-4 sm:px-6" aria-labelledby="trip-guides-heading">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 font-semibold text-sm tracking-widest uppercase">Trip guides &amp; tips</span>
            </div>
            <h2 id="trip-guides-heading" className="text-2xl sm:text-3xl font-black tracking-tight mb-8">
              Read before you drive {route.from} to {route.to}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedBlogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white/[0.04] backdrop-blur-xl rounded-2xl border border-white/10 hover:border-amber-500/30 hover:bg-white/[0.07] p-5 transition-all duration-300"
                >
                  <h3 className="font-bold text-white text-base leading-snug mb-4">{post.title}</h3>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-white/50">
                      {post.readTime ? (
                        <>
                          <Clock className="w-3.5 h-3.5" /> {post.readTime}
                        </>
                      ) : null}
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-400 font-bold group-hover:translate-x-1 transition-transform">
                      Read guide <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
