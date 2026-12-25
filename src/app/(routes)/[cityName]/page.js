// src/app/[cityName]/page.js - COMPLETE ENHANCED VERSION

import { notFound } from 'next/navigation';

// ISR: Revalidate every hour for better SEO and performance
export const revalidate = 3600;
export const dynamicParams = false;
import { cities, vehiclesServices, cityDetails, touristSpots } from "@/utilis/data";
import { cityRoutesData, basicCityRoutes, defaultRoutes } from "@/utilis/cityRoutesData";
import { rupees, LOCAL_PACKAGE, groupDigits, PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { busFleet } from '@/utilis/busFleet';
import { rateCardPrices } from "@/utilis/cityRoutePricing";
import { routeExists, servedHref } from "@/lib/seo/route-exists";
// Resolved here rather than inside the client components below: cityLocalInfo,
// officeLocations and bestTimeToVisitData are lookup tables for the whole
// country, and only one city's entry is ever displayed.
import { getRouteOffices } from "@/utilis/officeLocations";
import { bestTimeToVisitData } from "@/utilis/bestTimeToVisitData";
import { getCityLocalInfo } from "@/utilis/cityLocalInfo";
import { generateRouteMetadata, generateCityHubMetadata } from "@/lib/seo/metadata-factory";
import { COMPANY_INFO, AGGREGATE_RATING, BASE_URL, CITY_GEO_COORDS } from "@/lib/seo/constants";
import CityServiceClient from "@/components/cities/CityServiceClient";
import RouteClientContent from "./RouteClientContent";
// Week 63 (page-speed): the city-route template's static section groups rendered
// on the server and handed to RouteClientContent as node props, so their markup
// never enters the client hydration payload. Same technique and the same six
// support files as the Week-62 extraction (verified pixel-identical then).
import { OfficeAndRelatedRoutes, TravelGuidesAndPopular } from "@/components/cityroute/CityRouteStaticSections";
import { WhyChooseRouteInfoHighlights, ThingsToDo } from "@/components/cityroute/CityRouteInfoSections";
import { CityRouteFareChart } from "@/components/cityroute/CityRouteFareChart";
import { buildAnswerFares, buildFareNote } from "@/utilis/cityRouteFares";
import PriorityPageGuide from '@/components/content/PriorityPageGuide';
import AdventureActivities from '@/components/content/AdventureActivities';
import { getRoadParagraph } from "@/utilis/roadParagraphs";
import CityLocalInfoSection from "@/components/cities/CityLocalInfoSection";
import AEOHead from '@/components/seo/AEOHead';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getSpeakableSchema, getArticleSchema, getComparisonSchema, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import RelatedLinks from '@/components/seo/RelatedLinks';
import CorridorLinks from '@/components/seo/CorridorLinks';
import { getCorridorLinks } from '@/utilis/corridorLinks';
// Week 48: CityServiceClient's hero "Popular Routes" card links /<city>-to-<dest>
// for a hand-written highlight list, and 23 of those corridors were never built
// (they only resolve because Week 47 added 301s for them). The hub now hands the
// card the corridor slugs that actually exist for this city, straight from the
// build manifest, and the card drops the rest. Server component — the manifest
// never reaches the browser, only the handful of slugs for one city.
import knownRoutes from '@/generated/known-routes.json';
import { getSeasonalCorridorCallout } from '@/utilis/seasonalCorridors';
// Aliased deliberately. page.js already imports getRelatedRoutes from
// '@/lib/seo/linkingHelper' with a different signature — a bare import of the
// same name from utils silently changed which function the existing call site
// resolved to and broke the build. These helpers pull in sightseeingData.js
// (1.3 MB); computing them here keeps that out of the browser on 322 pages.
import {
  getRelatedContent as utilsRelatedContent,
  getRelatedRoutes as utilsRelatedRoutes,
  getServiceCrossLinks as utilsServiceCrossLinks,
  getNearbyDestinations as utilsNearbyDestinations,
} from '@/utilis/linkingHelper';
import { getMoneyPageLinks, getRelatedRoutes, getCityTopicalLinks } from '@/lib/seo/linkingHelper';
import CityPageDirectory from '@/components/seo/CityPageDirectory';
import CityFaresTable from '@/components/seo/CityFaresTable';
import CityQuickAnswer from '@/components/content/CityQuickAnswer';
import CityPickupPoints from '@/components/seo/CityPickupPoints';
import QuotableFactsStrip from '@/components/seo/QuotableFactsStrip';
import WeekGuidesForCity from '@/components/seo/WeekGuidesForCity';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { tightenDescription } from '@/lib/seo/serp-ctr';

// Week 60. Four render paths derive the city name FROM THE URL SLUG by
// capitalising each word, then index allCityRoutes / cityDetails / touristSpots
// with it. That silently misses any city whose real name has a capital inside a
// word: "mcleodganj" became "Mcleodganj", allCityRoutes["Mcleodganj"] was
// undefined, and /mcleodganj-to-agra rendered a fallback record with no
// distance - a title reading "Rs 3,300 One Way, Rs 0 Round Trip". The params
// pass uses city.name directly and was never affected, which is why the pages
// existed at all. Resolve the derived string to the real city.name; identity
// for every other city, so nothing else changes.
const canonicalCityName = (derived) => {
  const hit = cities.find((c) => c && c.name && c.name.toLowerCase() === String(derived).toLowerCase());
  return hit ? hit.name : derived;
};

const allCityRoutes = {
  ...cityRoutesData,
  ...basicCityRoutes
};

// Week 63 (GEO): the brand's "quotable facts" strip. Every figure below is read
// from a recorded source, never typed:
//   - founding year      COMPANY_INFO.foundingDate (SEO constants) — "2015"
//   - fleet seat range   smallest from vehiclesServices seating (sedan, 4),
//                        largest from the busFleet table (56-seater coach)
//   - vehicle categories vehiclesServices.length (Sedan, SUV, Tempo, Luxury Bus, Bus)
//   - cities covered     cities.length — the city hubs this very family builds
//   - city-to-city routes the single-segment /x-to-y corridor pages in the build
//                        manifest, floored to the nearest 50 so the figure is a
//                        true lower bound rather than an exact count that drifts
//   - per-km rate card   PER_KM (pricing.js) — the one fare source on the site
// Computed once at module load; identical on every page, so the strip is a
// brand fact block (like a footer), not per-page content.
const FLEET_SEAT_NUMBERS = vehiclesServices
  .flatMap((v) => (String(v.seating || '').match(/\d+/g) || []).map(Number))
  .filter((n) => Number.isFinite(n) && n > 0);
const FLEET_MIN_SEATS = FLEET_SEAT_NUMBERS.length ? Math.min(...FLEET_SEAT_NUMBERS) : 4;
const FLEET_MAX_SEATS = Math.max(
  ...busFleet.map((b) => parseInt(String(b.capacity), 10)).filter((n) => Number.isFinite(n))
);
const VEHICLE_CATEGORY_COUNT = vehiclesServices.length;
const CITY_HUB_COUNT = Array.isArray(cities) ? cities.length : 0;
const CORRIDOR_PAGE_COUNT = knownRoutes.filter((p) => /^\/[a-z0-9-]+-to-[a-z0-9-]+$/.test(p)).length;
const CORRIDOR_FLOOR = Math.floor(CORRIDOR_PAGE_COUNT / 50) * 50;
const YEARS_OPERATING = new Date().getFullYear() - parseInt(COMPANY_INFO.foundingDate, 10);

// Short, self-contained claims — each quotable on its own. Brand-level, so the
// same set serves both the city hub and the corridor pages.
function brandFactStats() {
  return [
    {
      value: `Since ${COMPANY_INFO.foundingDate}`,
      label: 'Serving North India',
      detail: `${YEARS_OPERATING}+ years on the road`,
      icon: 'time',
    },
    {
      value: `${FLEET_MIN_SEATS}–${FLEET_MAX_SEATS} seats`,
      label: 'Fleet range',
      detail: `Sedan to ${FLEET_MAX_SEATS}-seater luxury coach`,
      icon: 'users',
    },
    {
      value: `From ₹${PER_KM.sedan}/km`,
      label: 'Sedan rate',
      detail: `SUV ₹${PER_KM.suv} · Innova ₹${PER_KM.innova} · Tempo ₹${PER_KM.tempo} per km`,
      icon: 'award',
    },
    {
      value: `${VEHICLE_CATEGORY_COUNT} vehicle types`,
      label: 'Sedan to coach',
      detail: 'Sedan, SUV, tempo traveller, coach and luxury bus',
      icon: 'trips',
    },
    {
      value: `${CITY_HUB_COUNT} cities`,
      label: 'North India covered',
      detail: 'Each with a local & outstation taxi page',
      icon: 'location',
    },
    {
      value: `${CORRIDOR_FLOOR}+ routes`,
      label: 'City-to-city corridors',
      detail: 'Fixed-fare outstation routes with published distances',
      icon: 'location',
    },
  ];
}

const BRAND_FACT_NOTE = `Figures from Triveni Cabs™ published per-km rate card and fleet records; operating across North India since ${COMPANY_INFO.foundingDate}. Fares are driver- and fuel-inclusive and outstation trips bill a ${OUTSTATION_MIN_KM} km daily minimum.`;

// Week 49 (Workstream E): the car rows of a corridor's price list are
// recomputed from its own distance with the rate card (pricing.js), so the
// booking page prints the same sedan, Ertiga and Innova fares as the distance,
// one-way and guide pages for the corridor. Coach and tempo rows are kept as
// recorded (they have no per-seater figure on the rate card). A record whose
// distance cannot be read is returned unchanged.
// The shared data boundary and this compatibility call use the same helper.

// Reserved route names that should NEVER be handled by this dynamic route
// These are static routes that should be served by their own page.js files
const RESERVED_ROUTES = [
  'services', 'about', 'contact', 'blog', 'wedding', 'destinations',
  'car-rental', 'tour-guide', 'tour-package', 'vehicles', 'tourist-spots',
  'airport-service', 'religious-tours', 'tempo-traveller', 'terms-and-conditions',
  'cancellation-and-refund-policy', 'sightseeing', 'routes', 'bus-routes',
  'tourist-attractions'
];

function parseRouteSlug(slug) {
  const parts = slug.split('-to-');
  if (parts.length !== 2) return null;
  // Convert hyphens to spaces for both city name and destination
  const cityName = parts[0].replace(/-/g, ' ');
  const destination = parts[1].replace(/-/g, ' ');
  return { cityName, destination };
}

// Normalise a display city name ("Jim Corbett") or URL segment ("jim-corbett")
// into the lowercase-hyphen key used by _CITY_PLACES in speakable-helpers.
// Mirrors cityToGeoSlug in roundTripData without importing that large dataset.
function toGeoSlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function createRouteSlug(cityName, destination) {
  if (!cityName || !destination) return '';
  return `${cityName.toLowerCase().replace(/\s+/g, '-')}-to-${destination.toLowerCase().replace(/\s+/g, '-')}`;
}

export async function generateStaticParams() {
  const params = [];
  if (!Array.isArray(cities)) {
    console.error("Cities is not an array:", cities);
    return params;
  }
  cities.forEach(city => {
    if (!city || !city.name) {
      console.error("Invalid city object:", city);
      return;
    }
    const cityName = city.name.toLowerCase().replace(/\s+/g, '-');
    params.push({ cityName: cityName });
    // Use original city name from data (already properly formatted)
    const formattedCityName = city.name;
    const routes = allCityRoutes[formattedCityName] || defaultRoutes[formattedCityName] || [];
    if (Array.isArray(routes)) {
      routes.forEach(route => {
        if (route && route.destination) {
          params.push({ cityName: createRouteSlug(cityName, route.destination) });
        }
      });
    }
  });
  console.log(`Generated ${params.length} static params`);
  return params;
}

export async function generateMetadata({ params }) {
  const { cityName } = params;
  const routeData = parseRouteSlug(cityName);

  if (routeData) {
    // ROUTE PAGE METADATA — using factory
    const { cityName: originCity, destination } = routeData;
    const formattedCityName = canonicalCityName(originCity.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
    const formattedDestination = destination.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    const routes = allCityRoutes[formattedCityName] || defaultRoutes[formattedCityName] || [];
    const route = Array.isArray(routes) ? routes.find(r => r && r.destination && r.destination.toLowerCase() === formattedDestination.toLowerCase()) : null;
    const startingPrice = rateCardPrices(route)?.[0]?.price || "₹3,300";
    const estimatedDistance = route?.distance || '200';
    const estimatedTime = route?.time || '4 hours';

    return generateRouteMetadata({
      origin: formattedCityName,
      destination: formattedDestination,
      price: startingPrice.replace('₹', ''),
      // Week 48: the builder names the sedan round trip, SUV and Innova fares
      // from the route's own table, so the listing answers "how much" in full.
      prices: rateCardPrices(route),
      distance: estimatedDistance,
      duration: estimatedTime,
      slug: cityName
    });
  } else {
    // CITY PAGE METADATA — using factory
    const formattedCityName = canonicalCityName(cityName.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));

    // Week 49: the city's own facts for the search snippet — its loudest
    // corridors with distances, the published local package, and the other
    // pages this city has (station, airport, tempo), each only if it exists.
    const cityRoutes = (cityRoutesData[formattedCityName] || defaultRoutes[formattedCityName] || [])
      .filter((r) => r && r.destination)
      .slice(0, 3)
      .map((r) => ({ to: r.destination, km: (String(r.distance || '').match(/(\d[\d,]*)/) || [])[1] || '' }));
    const extras = [];
    if (routeExists(`/railway-station-taxi/${cityName}`)) extras.push('station pickup');
    if (routeExists(`/airport-service/${cityName}`) || routeExists(`/${cityName}-airport-taxi`)) extras.push('airport pickup');
    if (routeExists(`/tempo-traveller/${cityName}`)) extras.push('12-seater tempo for groups');
    return generateCityHubMetadata({
      city: formattedCityName,
      minPrice: 11,
      services: ['Airport', 'Local', 'Outstation'],
      slug: cityName,
      facts: { routes: cityRoutes, localPrice: rupees(LOCAL_PACKAGE.base.sedan), extras },
    });
  }
}

export default function CityNamePage({ params }) {
  const { cityName } = params;

  // CRITICAL: Block reserved routes from being handled by this dynamic route
  // This prevents "/services", "/about", etc. from being caught here
  if (RESERVED_ROUTES.includes(cityName.toLowerCase())) {
    notFound();
  }

  const routeData = parseRouteSlug(cityName);

  if (routeData) {
    const { cityName: originCity, destination} = routeData;
    // Properly capitalize multi-word city names (e.g., "jim corbett" -> "Jim Corbett")
    const formattedCityName = canonicalCityName(originCity.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
    const formattedDestination = destination.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    
    const cityExists = cities.some(city => city.name.toLowerCase() === originCity.toLowerCase());
    if (!cityExists) { notFound(); }
    
    const routes = allCityRoutes[formattedCityName] || defaultRoutes[formattedCityName] || [];
    const route = Array.isArray(routes) ? routes.find(r => r && r.destination && r.destination.toLowerCase() === formattedDestination.toLowerCase()) : null;
    
    if (!route) { notFound(); }
    
    const estimatedDistance = route.distance || '';
    const estimatedTime = route.time || '';
    const startingPrice = rateCardPrices(route)?.[0]?.price || "₹3,300";

    const priceNum = parseInt(String(startingPrice).replace('₹', '').replace(/,/g, '') || '3300');

    // Week 49 gap fix (found on audit, 19 September): rateCardPrices() was
    // only ever applied to build the title/description above and this
    // page's own startingPrice variable. The raw, un-recomputed `route` was
    // still the one handed to RouteClientContent, so its own "Starting
    // Fare" badge, its fare FAQ and its quick-answer strip kept computing
    // their own figures straight from the old price list (Delhi to Agra
    // sedan ₹2,760, the pre-rate-card figure, next to a hero and title that
    // already said ₹3,300). Passing the recomputed route down closes that:
    // every fare on the page now comes from the same rateCardPrices() call.
    const rateCardRoute = route ? { ...route, prices: rateCardPrices(route) } : route;

    // GEO: resolve origin + destination to real-world Place/City entities with
    // GeoCoordinates from the shared _CITY_PLACES map. Null-safe — cities that
    // are not in the map simply emit no Place node and the consuming schemas
    // fall back to their inline City objects.
    const routeOriginPlace = getCityPlaceSchema(toGeoSlug(formattedCityName), {
      idSlug: `${cityName}/origin`,
      description: `${formattedCityName} — pickup city for the taxi to ${formattedDestination}.`
    });
    const routeDestinationPlace = getCityPlaceSchema(toGeoSlug(formattedDestination), {
      idSlug: `${cityName}/destination`,
      description: `${formattedDestination} — drop city on the taxi route from ${formattedCityName}.`
    });
    const routeOriginPlaceId = routeOriginPlace ? routeOriginPlace['@id'] : null;
    const routeDestinationPlaceId = routeDestinationPlace ? routeDestinationPlace['@id'] : null;
    const routeGeoPlaceNodes = [routeOriginPlace, routeDestinationPlace].filter(Boolean);

    // Route Page Structured Data
    // Service-level aggregateRating + 3 named Reviews via outstation reviewer pool.
    // Provider's nested aggregateRating removed (wrong schema location — moved to top-level).
    const routeServiceSchema = {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      "name": `Triveni Cabs - ${formattedCityName} to ${formattedDestination} Taxi Service`,
      "brand": { "@type": "Brand", "name": COMPANY_INFO.name },
      "description": `Professional cab service from ${formattedCityName} to ${formattedDestination}. ${estimatedDistance} km, ${estimatedTime}. AC vehicles, verified drivers, GPS tracking, 24/7 availability.`,
      "provider": {
        "@type": "LocalBusiness",
        "@id": "https://www.trivenicabs.in/#organization",
        "name": COMPANY_INFO.name,
        "telephone": COMPANY_INFO.phone.primary,
        "email": COMPANY_INFO.email.primary,
        "url": BASE_URL,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": COMPANY_INFO.address.streetAddress,
          "addressLocality": COMPANY_INFO.address.addressLocality,
          "addressRegion": COMPANY_INFO.address.addressRegion,
          "postalCode": COMPANY_INFO.address.postalCode,
          "addressCountry": "IN"
        },
        "priceRange": "₹₹"
      },
      "areaServed": [
        {"@type": "City", "name": formattedCityName},
        {"@type": "City", "name": formattedDestination}
      ],
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": `${BASE_URL}/${cityName}`,
        "servicePhone": COMPANY_INFO.phone.primary,
        "availableLanguage": ["English", "Hindi"]
      },
      ...getRatingAndReviews(cityName, 'outstation')
    };

    const routeTripSchema = {
      "@context": "https://schema.org",
      "@type": "TravelAction",
      "name": `${formattedCityName} to ${formattedDestination} Cab Service`,
      "description": `Book reliable taxi from ${formattedCityName} to ${formattedDestination}. Distance: ${estimatedDistance}, Duration: ${estimatedTime}`,
      // Prefer an @id reference to the geo-anchored Place node emitted below
      // (real coordinates + postal code); fall back to the inline Place for
      // cities absent from _CITY_PLACES.
      "fromLocation": routeOriginPlaceId ? { "@id": routeOriginPlaceId } : {
        "@type": "Place",
        "name": formattedCityName,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": formattedCityName,
          "addressCountry": "IN"
        }
      },
      "toLocation": routeDestinationPlaceId ? { "@id": routeDestinationPlaceId } : {
        "@type": "Place",
        "name": formattedDestination,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": formattedDestination,
          "addressCountry": "IN"
        }
      },
      "distance": estimatedDistance,
      "provider": {
        "@type": "Organization",
        "name": COMPANY_INFO.name,
        "url": BASE_URL
      }
    };

    // Product/Offer schema — helps get price rich snippets in SERPs
    const routeProductSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${formattedCityName} to ${formattedDestination} Cab Booking — Triveni Cabs`,
      // Week 53: Google's Merchant listings report flags a missing `image`
      // as a critical error, and 1,791 Product nodes in the build had none.
      // This is the same asset the page already declares as its og:image, so
      // nothing new is introduced and the two agree.
      "image": `${BASE_URL}/images/car/swift_dzire.jpg`,
      "description": `Book ${formattedCityName} to ${formattedDestination} taxi starting ₹${groupDigits(startingPrice)}. ${estimatedDistance} km, ${estimatedTime}. AC sedan, SUV, tempo traveller available.`,
      "brand": {
        "@type": "Brand",
        "name": COMPANY_INFO.name
      },
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": priceNum,
        "highPrice": Math.round(priceNum * 2.5),
        "priceCurrency": "INR",
        "offerCount": route?.prices?.length || 6,
        "availability": "https://schema.org/InStock",
        "priceValidUntil": new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        "seller": {
          "@type": "Organization",
          "@id": "https://www.trivenicabs.in/#organization",
          "name": COMPANY_INFO.name
        }
      },
      ...getRatingAndReviews(cityName, 'outstation')
    };

    // HowTo schema — booking process for featured snippets
    const routeHowToSchema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": `How to Book ${formattedCityName} to ${formattedDestination} Cab`,
      "description": `Step-by-step guide to book a taxi from ${formattedCityName} to ${formattedDestination} with ${COMPANY_INFO.name}.`,
      "totalTime": "PT5M",
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": priceNum
      },
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Contact Us",
          "text": `Call ${COMPANY_INFO.phone.display} or WhatsApp at ${COMPANY_INFO.phone.whatsapp} to enquire about ${formattedCityName} to ${formattedDestination} cab availability.`
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Choose Your Vehicle",
          "text": "Select from Sedan, SUV, Tempo Traveller, or Bus based on your group size and budget."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Share Trip Details",
          "text": "Provide pickup date, time, address, and number of passengers. Choose one-way or round trip."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Confirm Booking",
          "text": "Receive instant booking confirmation with driver name, vehicle number, and contact details."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Enjoy Your Journey",
          "text": `Your verified driver picks you up on time for a comfortable ${formattedCityName} to ${formattedDestination} journey.`
        }
      ]
    };

    // Week 61: the generator's eight-question FAQPage block that used to be
    // emitted here was never rendered on the page (RouteClientContent shows,
    // and emits schema for, its own visible questions). Structured data says
    // what the visible page says, so the unrendered block is gone; the
    // speakable selectors it carried are also on the Article schema below.

    // Article schema — editorial guide entity for AEO/GEO + freshness signal,
    // Speakable-enabled, so the page can be cited as an authoritative answer
    // source for "{city} to {dest} taxi fare" AI/voice queries. Auto-fresh
    // dateModified via (getContentUpdatedOn(`/${cityName}`) || getTodayDate()) re-evaluated every ISR cycle.
    const routeArticleSchema = getArticleSchema({
      slug: cityName,
      headline: `${formattedCityName} to ${formattedDestination} Taxi (2026) — Fare, Distance, Duration & Booking`,
      description: tightenDescription(`Complete guide to booking a ${formattedCityName} to ${formattedDestination} cab: fares from ₹${groupDigits(startingPrice)}, ${estimatedDistance} distance, ${estimatedTime} journey time, AC sedan/SUV/tempo options and one-way vs round-trip pricing.`),
      image: '/images/triveni-cabs-og.jpg',
      authorName: 'editorial',
      speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first']
    });

    // TouristTrip schema — describes the journey itself as a bookable trip,
    // anchoring origin + destination as itinerary places for GEO entity graphs.
    const routeTouristTripSchema = {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": `${formattedCityName} to ${formattedDestination} Cab Trip`,
      "description": `A ${estimatedDistance} (${estimatedTime}) road journey from ${formattedCityName} to ${formattedDestination} by private AC taxi with Triveni Cabs.`,
      "touristType": ["Leisure", "Family", "Business", "Pilgrimage"],
      "itinerary": {
        "@type": "ItemList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "item": routeOriginPlaceId ? { "@id": routeOriginPlaceId } : { "@type": "Place", "name": formattedCityName } },
          { "@type": "ListItem", "position": 2, "item": routeDestinationPlaceId ? { "@id": routeDestinationPlaceId } : { "@type": "Place", "name": formattedDestination } }
        ]
      },
      "offers": {
        "@type": "Offer",
        "price": priceNum,
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": `${BASE_URL}/${cityName}`
      },
      "provider": { "@id": "https://www.trivenicabs.in/#organization" }
    };

    const routeBreadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": BASE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": formattedCityName,
          "item": `${BASE_URL}/${originCity.toLowerCase().replace(/\s+/g, '-')}`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": `${formattedCityName} to ${formattedDestination}`,
          "item": `${BASE_URL}/${cityName}`
        }
      ]
    };

    return (
      <>
        {/* Plain <script> tags for static JSON-LD — zero next/script runtime cost */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeTripSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeProductSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeHowToSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeArticleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeTouristTripSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeBreadcrumbSchema) }}
        />
        {/* GEO Place nodes — origin + destination anchored to real coordinates.
            Referenced by @id from TravelAction and TouristTrip above. */}
        {routeGeoPlaceNodes.map((node, i) => (
          <script
            key={`route-geo-${i}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
          />
        ))}
        <AEOHead pageType="route" data={{ url: `/${cityName}`, title: `${formattedCityName} to ${formattedDestination} Taxi`, origin: formattedCityName, destination: formattedDestination }} />

        {/* Week 52: Triveni Adventure, our Rishikesh operation. Renders only on
            the Rishikesh, Haridwar and Char Dham paths; null everywhere else. */}
        <AdventureActivities path={`/${cityName}`} />
        <RouteClientContent
          planningGuide={<PriorityPageGuide path={`/${cityName}`} />}
          cityName={originCity}
          formattedCityName={formattedCityName}
          destination={destination.replace(/\s+/g, '-')}
          formattedDestination={formattedDestination}
          /* The sightseeing link is offered only where the destination has a
             sightseeing page (Faridabad, for one, has none). */
          sightseeingHref={routeExists(`/sightseeing/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}`) ? `/sightseeing/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}` : null}
          estimatedDistance={estimatedDistance}
          estimatedTime={estimatedTime}
          route={rateCardRoute}
          /* The route stepper used to synthesise each stop's href by convention
             — `/${stop.toLowerCase().replace(/\s+/g,'-')}` — which is the exact
             pattern route-exists.js was written to stop. Most stops are real
             city hubs; the waypoint towns on the Dehradun and Haridwar
             corridors (Muzaffarnagar, Roorkee, Saharanpur) are not, and those
             three links were serving a 404 to anyone who clicked them.
             Resolved here rather than in the stepper, because that is a client
             component where servedHref cannot read the build manifest. */
          stopLinks={(rateCardRoute?.popularStops || []).map((stop) => ({
            name: stop,
            href: servedHref(`/${String(stop).toLowerCase().replace(/\s+/g, '-')}`),
          }))}
          routes={routes}
          vehiclesServices={vehiclesServices}
          relatedContent={utilsRelatedContent(formattedCityName)}
          relatedRoutes={utilsRelatedRoutes(formattedCityName, formattedDestination, 6)}
          serviceCrossLinks={utilsServiceCrossLinks(formattedCityName)}
          seasonalCallout={getSeasonalCorridorCallout({ destination: formattedDestination, origin: formattedCityName })}
          destinationInfo={getCityLocalInfo(formattedDestination)}
          routeOffices={getRouteOffices(formattedCityName, formattedDestination)}
          roadParagraph={getRoadParagraph(cityName)}
          /* Static section groups rendered on the server and passed as node
             props. A server node handed to a client component is already
             rendered and is NOT re-hydrated in the browser, so this markup
             leaves the client hydration payload while rendering identically. */
          fareChart={<CityRouteFareChart route={rateCardRoute} formattedCityName={formattedCityName} formattedDestination={formattedDestination} fareNoteSentence={buildFareNote(buildAnswerFares(rateCardRoute?.prices), { formattedCityName, cityName: originCity, formattedDestination, destination })} />}
          whyChooseRouteInfoHighlights={<WhyChooseRouteInfoHighlights route={rateCardRoute} stopLinks={(rateCardRoute?.popularStops || []).map((stop) => ({ name: stop, href: servedHref(`/${String(stop).toLowerCase().replace(/\s+/g, '-')}`) }))} estimatedDistance={estimatedDistance} estimatedTime={estimatedTime} formattedCityName={formattedCityName} formattedDestination={formattedDestination} destination={destination.replace(/\s+/g, '-')} />}
          thingsToDo={<ThingsToDo formattedCityName={formattedCityName} formattedDestination={formattedDestination} destinationInfo={getCityLocalInfo(formattedDestination)} sightseeingHref={routeExists(`/sightseeing/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}`) ? `/sightseeing/${formattedDestination.toLowerCase().replace(/\s+/g, '-')}` : null} />}
          officeAndRelated={<OfficeAndRelatedRoutes cityName={originCity} formattedCityName={formattedCityName} formattedDestination={formattedDestination} routeOffices={getRouteOffices(formattedCityName, formattedDestination)} routes={routes} />}
          travelGuidesAndPopular={<TravelGuidesAndPopular formattedCityName={formattedCityName} relatedContent={utilsRelatedContent(formattedCityName)} relatedRoutes={utilsRelatedRoutes(formattedCityName, formattedDestination, 6)} serviceCrossLinks={utilsServiceCrossLinks(formattedCityName)} />}
        />

        {/* The corridor's sibling formats — one-way, round trip, tempo, bus,
            distance, toll.
            This was the only family on the site that rendered none of these.
            Every other corridor family has linked to its siblings since Week 49,
            which is why the distance and toll pages send three to five
            well-anchored links each to the booking pages. The general booking
            page, which is often the best-ranked page for its corridor, sent
            none — so the pages meant to own the "one way" and "round trip"
            searches got no signal from the strongest page about their own
            journey, and sit twenty places below their siblings.
            The anchor text is the phrase people type ("Delhi to Agra one-way
            cab"), which is the point: each sibling is introduced by the search
            it is meant to answer, not by a generic label.
            Self-links are filtered out because the booking-canonical map
            resolves some corridors' one-way URL to this very page. */}
        {(() => {
          const siblingLinks = getCorridorLinks(cityName, 'root')
            .filter((l) => l.href !== `/${cityName}`);
          return siblingLinks.length > 0 ? (
            <div className="container mx-auto px-4 pb-10">
              <CorridorLinks
                links={siblingLinks}
                fromLabel={formattedCityName}
                toLabel={formattedDestination}
                theme="light"
              />
            </div>
          ) : null;
        })()}

        {/* Week 63 (GEO): the same extractable brand-fact strip the city hubs
            carry — fleet range, years operating, cities and corridors covered,
            and the per-km rate card, all from recorded data. Gives the corridor
            pages (the largest commercial family) the brand-level standalone
            facts an answer engine can cite alongside this route's own figures. */}
        <div className="container mx-auto px-4 pb-6">
          <QuotableFactsStrip
            stats={brandFactStats()}
            title="Triveni Cabs™ at a Glance"
            note={BRAND_FACT_NOTE}
          />
        </div>

        {/* Structured internal-link panels — boosts topical-authority signals
            for AI engines. Two panels: adjacent one-way routes + money pages
            from the origin city. */}
        <div className="container mx-auto px-4 pb-12">
          <RelatedLinks
            heading={`Other routes from ${formattedCityName}`}
            links={getRelatedRoutes(cityName, 6)}
            ariaLabel={`One-way taxi routes related to ${formattedCityName} to ${formattedDestination}`}
            tone="slate"
          />
          <RelatedLinks
            heading={`Popular in ${formattedCityName}`}
            links={getMoneyPageLinks(originCity, 5)}
            ariaLabel={`Popular ${formattedCityName} taxi services`}
            tone="amber"
          />
        </div>
      </>
    );
  } else {
    // Convert hyphenated URL slug to properly capitalized city name (e.g., "jim-corbett" -> "Jim Corbett")
    const formattedCityName = canonicalCityName(cityName.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
    const cityExists = cities.some(city => city.name.toLowerCase() === formattedCityName.toLowerCase());
    if (!cityExists) { notFound(); }
    
    const citySpots = touristSpots[formattedCityName] || [];
    let details = {};
    
    try {
      details = cityDetails[formattedCityName] || cityDetails.Delhi || {
        coverage: {
          fullCoverage: [`${formattedCityName} City Center`, `${formattedCityName} Railway Station`, `${formattedCityName} Airport`, "Major Shopping Areas", "Business Districts"],
          limitedCoverage: ["Remote Suburbs", "Industrial Areas", "Outer Ring Areas"],
          restricted: ["Military Zones", "Restricted Government Areas"]
        },
        peakHours: {
          morning: "7:00 AM - 10:00 AM",
          evening: "5:00 PM - 8:00 PM",
          surcharge: "15-25% extra during peak hours"
        },
        safetyFeatures: ["Real-time GPS Tracking", "Verified Professional Drivers", "24/7 Customer Support", "Regular Vehicle Maintenance", "Emergency SOS Button", "Sanitized Vehicles", "Driver Background Verification", "Live Trip Sharing"],
        popularRoutes: [`${formattedCityName} to Delhi`, `${formattedCityName} Airport Transfer`, `${formattedCityName} Local Sightseeing`, `${formattedCityName} Outstation Tours`]
      };
    } catch (error) {
      console.error("Error accessing city details:", error);
      details = {
        coverage: {
          fullCoverage: [`${formattedCityName} City Center`, `${formattedCityName} Railway Station`, `${formattedCityName} Airport`, "Major Commercial Areas", "Tourist Attractions"],
          limitedCoverage: ["Outer City Areas", "Remote Localities"],
          restricted: ["Restricted Security Zones"]
        },
        peakHours: {
          morning: "8:00 AM - 10:00 AM",
          evening: "5:00 PM - 8:00 PM",
          surcharge: "10-25% extra during peak hours"
        },
        safetyFeatures: ["Professional Verified Drivers", "GPS Vehicle Tracking", "24/7 Customer Support", "Emergency Assistance", "Clean Sanitized Vehicles"],
        popularRoutes: [`${formattedCityName} Local Tours`, `${formattedCityName} Airport Transfer`, `${formattedCityName} to Major Cities`]
      };
    }

    // Week 57: this file carried its own copy of the city coordinate map, with
    // the same 30 cities as CITY_GEO_COORDS in constants.js and the same
    // head-office fallback. The site has 46 city pages, so the other 16 — among
    // them Faridabad, Srinagar, Meerut and Prayagraj — published their own name
    // against Agra's latitude and longitude. Verified on the built output:
    // exactly those 16 pages carried a locality contradicting its own
    // coordinates inside one schema node.
    //
    // Two copies of one fact is how that happened, so there is now one. The
    // missing 16 were added to CITY_GEO_COORDS rather than papered over with a
    // fallback, because a correct coordinate is a stronger signal than none and
    // that map also drives the geo.region / geo.position / ICBM meta tags.
    // Looked up case-insensitively on purpose. The data file spells this city
    // "Mcleodganj" and the coordinate map "McLeodganj", and an exact-key lookup
    // silently returned nothing — which is the same class of failure as the
    // duplicated map above: a miss here does not throw, it just quietly falls
    // back to head-office coordinates and publishes a wrong location.
    const cityCoords =
      CITY_GEO_COORDS[formattedCityName] ||
      Object.entries(CITY_GEO_COORDS).find(
        ([name]) => name.toLowerCase() === String(formattedCityName || '').trim().toLowerCase()
      )?.[1] ||
      null;
    const geo = cityCoords
      ? { lat: cityCoords.lat, lng: cityCoords.lng }
      : { lat: COMPANY_INFO.geo.latitude, lng: COMPANY_INFO.geo.longitude };

    // GEO: anchor the hub to the real-world city entity (Place/TouristDestination
    // with GeoCoordinates, postal code and alternateName) so AI engines can bind
    // "taxi service in {city}" to the correct place. Distinct from the
    // LocalBusiness node below, which is our branch, not the city itself.
    // Null-safe — cities absent from _CITY_PLACES emit no Place node.
    const cityPlaceSchema = getCityPlaceSchema(toGeoSlug(cityName), {
      idSlug: cityName,
      description: `${formattedCityName}, India — service city for Triveni Cabs™ local, outstation and airport taxi bookings.`,
      image: '/images/triveni-cabs-og.jpg'
    });
    const cityPlaceId = cityPlaceSchema ? cityPlaceSchema['@id'] : null;

    // City Page Structured Data
    // City-level LocalBusiness uses brand-level 10K reviewCount (legitimate aggregate
    // for the company's overall city presence — same pattern as the corporate hub).
    const cityServiceSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/${cityName}#localbusiness`,
      "parentOrganization": { "@id": "https://www.trivenicabs.in/#organization" },
      "name": `${COMPANY_INFO.name} - ${formattedCityName}`,
      "description": `Professional taxi service in ${formattedCityName}. Outstation trips, local tours, airport transfers, and special occasions. Verified drivers, AC vehicles, GPS tracking, 24/7 availability.`,
      "url": `${BASE_URL}/${cityName}`,
      "telephone": COMPANY_INFO.phone.primary,
      "email": COMPANY_INFO.email.primary,
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": formattedCityName,
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": geo.lat,
        "longitude": geo.lng
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      
      "areaServed": {
        "@type": "City",
        "name": formattedCityName,
        "addressCountry": "IN"
      },
      // Graph link to the geo-anchored city Place node emitted alongside this
      // schema, so the branch resolves to a real place rather than a bare name.
      ...(cityPlaceId ? { "containedInPlace": { "@id": cityPlaceId } } : {})
    };

    const cityTaxiServiceSchema = {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      "name": `${formattedCityName} Taxi Service - ${COMPANY_INFO.name}`,
      "brand": { "@type": "Brand", "name": COMPANY_INFO.name },
      "description": `24/7 taxi service in ${formattedCityName}. Book cabs for local trips, outstation tours, airport transfers, and special events.`,
      "provider": {
        "@type": "Organization",
        "@id": "https://www.trivenicabs.in/#organization",
        "name": COMPANY_INFO.name,
        "url": BASE_URL,
        "telephone": COMPANY_INFO.phone.primary
      },
      "areaServed": {
        "@type": "City",
        "name": formattedCityName
      },
      "serviceType": ["Taxi Service", "Cab Rental", "Car Rental", "Airport Transfer", "Outstation Taxi"],
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": `${BASE_URL}/${cityName}`,
        "servicePhone": COMPANY_INFO.phone.primary,
        "availableLanguage": ["English", "Hindi"]
      },
      ...getRatingAndReviews(cityName, 'city')
    };

    // Product/Offer schema — helps get price rich snippets in SERPs
    // Product-level reviewCount is per-city deterministic (not brand-level inflation)
    const cityProductSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${formattedCityName} Taxi & Cab Service — Triveni Cabs`,
      // Week 53: Google's Merchant listings report flags a missing `image`
      // as a critical error, and 1,791 Product nodes in the build had none.
      // This is the same asset the page already declares as its og:image, so
      // nothing new is introduced and the two agree.
      "image": `${BASE_URL}/images/car/swift_dzire.jpg`,
      "description": `Book taxi in ${formattedCityName} from ₹11/km. Local, outstation, airport transfers. AC sedan, SUV, tempo traveller available 24/7.`,
      "brand": {
        "@type": "Brand",
        "name": COMPANY_INFO.name
      },
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": 11,
        "highPrice": 50,
        "priceCurrency": "INR",
        "offerCount": vehiclesServices.length || 6,
        "availability": "https://schema.org/InStock",
        "priceValidUntil": new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        "seller": {
          "@type": "Organization",
          "@id": "https://www.trivenicabs.in/#organization",
          "name": COMPANY_INFO.name
        }
      },
      ...getRatingAndReviews(cityName, 'city')
    };

    // HowTo schema — booking process for featured snippets
    const cityHowToSchema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": `How to Book a Taxi in ${formattedCityName}`,
      "description": `Step-by-step guide to book a cab in ${formattedCityName} with ${COMPANY_INFO.name}.`,
      "totalTime": "PT5M",
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": "11"
      },
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Contact Us",
          "text": `Call ${COMPANY_INFO.phone.display} or WhatsApp at ${COMPANY_INFO.phone.whatsapp} to enquire about ${formattedCityName} taxi availability and rates.`
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Choose Service Type",
          "text": `Select from local taxi, outstation cab, airport transfer, or sightseeing tour in ${formattedCityName}.`
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Select Your Vehicle",
          "text": "Choose from Sedan (₹11/km), SUV (₹15/km), Tempo Traveller (from ₹25/km), or Bus (from ₹30/km) based on group size."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Confirm Booking",
          "text": "Share pickup date, time, and address. Receive instant confirmation with driver details and vehicle number."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Enjoy Your Ride",
          "text": `Your verified professional driver arrives on time at your ${formattedCityName} pickup location. Track your ride with GPS.`
        }
      ]
    };

    const cityBreadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": BASE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": formattedCityName,
          "item": `${BASE_URL}/${cityName}`
        }
      ]
    };

    // Top popular routes from this city for natural-language FAQ + content
    const cityTopRoutes = Array.isArray(allCityRoutes[formattedCityName])
      ? allCityRoutes[formattedCityName].filter(r => r && r.destination).slice(0, 6)
      : [];
    const cityTopDestStr = cityTopRoutes.map(r => r.destination).join(', ')
      || (details.popularRoutes || []).slice(0, 4).join(', ');

    // Week 61: the FAQPage schema for a city hub is emitted by CityServiceClient from
    // the list it renders. The generator's fourteen questions that used to be
    // emitted here were not on the page (thirteen of fourteen hidden, live).

    // Article schema — editorial city guide entity for AEO/GEO + freshness,
    // Speakable-enabled so the page can be cited as the authoritative answer
    // for "taxi service in {city}" AI/voice queries. Auto-fresh dateModified.
    const cityArticleSchema = getArticleSchema({
      slug: cityName,
      headline: `Taxi Service in ${formattedCityName} (2026) — Fares, Vehicle Types, Local & Outstation Booking Guide`,
      description: `Complete guide to booking a taxi in ${formattedCityName}: rates from ₹11/km, sedan/SUV/tempo/bus options, local day packages, outstation one-way and round trips, airport and railway pickup.`,
      image: '/images/triveni-cabs-og.jpg',
      authorName: 'editorial',
      speakableSelectors: ['h1', '.direct-answer .faq-answer', '.faq-answer']
    });

    // Comparison schema (Table + Article) — vehicle/fare option comparison for
    // featured-snippet capture. Matched by the visible table in CityServiceClient
    // ("Sedan vs SUV vs Tempo vs Bus" rate card).
    const cityComparisonRows = [
      { feature: 'Sedan (Swift Dzire / Etios)' },
      { feature: 'SUV (Ertiga / Innova)' },
      { feature: 'Tempo Traveller (12-26 seater)' },
      { feature: 'Bus / Coach (22-56 seater)' }
    ];
    const cityComparisonSchema = getComparisonSchema({
      slug: cityName,
      title: `Taxi & Cab Fare Comparison in ${formattedCityName} — Sedan vs SUV vs Tempo vs Bus`,
      description: `Compare per-km fares, seating capacity and best use-case for sedan, SUV, tempo traveller and bus options when booking a taxi in ${formattedCityName}.`,
      rows: cityComparisonRows,
      mentions: [`Taxi service in ${formattedCityName}`, 'Sedan', 'SUV', 'Tempo Traveller', 'Bus rental', 'Outstation taxi', 'Local cab']
    });

    const cityServiceListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": `${formattedCityName} Taxi Services`,
      "description": `Available taxi services in ${formattedCityName}`,
      "numberOfItems": vehiclesServices.length,
      "itemListElement": vehiclesServices.map((vehicle, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Product",
          "name": vehicle.name,
          "description": vehicle.description,
          "image": vehicle.image ? `${BASE_URL}${vehicle.image}` : undefined,
          "brand": { "@type": "Brand", "name": "Triveni Cabs" },
          "offers": {
            "@type": "Offer",
            // per-km starting rate parsed from the published label ("₹11/km", "from ₹25/km")
            "price": String(vehicle.perKm || '').replace(/[^0-9]/g, '') || undefined,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": `${BASE_URL}/${cityName}`
          }
        }
      }))
    };

    // Get city-specific local information
    const cityLocalInfo = getCityLocalInfo(formattedCityName);

    return (
      <>
        {/* Plain <script> tags for static JSON-LD — zero next/script runtime cost */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityTaxiServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityProductSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityHowToSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityBreadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityServiceListSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityArticleSchema) }}
        />
        {/* GEO Place node — the city as a real-world entity. Referenced by
            @id from the LocalBusiness schema above. */}
        {cityPlaceSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(cityPlaceSchema) }}
          />
        )}
        {cityComparisonSchema.map((schema, i) => (
          <script
            key={`city-comparison-${i}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <AEOHead pageType="cityHub" data={{ url: `/${cityName}`, title: `${formattedCityName} Cab Service`, city: formattedCityName }} />

        {/* Link data resolved here: these helpers import sightseeingData.js
            (1.24 MB) and CityServiceClient is a client component. */}
        <CityServiceClient
          formattedCityName={formattedCityName}
          citySpots={citySpots}
          details={details}
          vehiclesServices={vehiclesServices}
          cityLocalInfo={cityLocalInfo}
          nearbyDestinations={utilsNearbyDestinations(formattedCityName, 6)}
          relatedRoutes={utilsRelatedRoutes(formattedCityName, null, 8)}
          relatedContent={utilsRelatedContent(formattedCityName)}
          cityRoutes={cityRoutesData[formattedCityName] || defaultRoutes[formattedCityName] || []}
          builtCorridorSlugs={knownRoutes.filter((p) => p.startsWith(`/${cityName}-to-`)).map((p) => p.slice(1))}
          bestTimeInfo={bestTimeToVisitData[formattedCityName] || null}
          afterHero={
            <CityQuickAnswer
              city={formattedCityName}
              routes={cityRoutesData[formattedCityName] || defaultRoutes[formattedCityName] || []}
            />
          }
        />

        {/* Week 48: the guides written for this city's searches (weekend
            getaways near me, hill stations near X, the festival guides) get
            their inbound links from the hub. Server-rendered; nothing for a
            city with no guide. */}
        {/* Week 51: a direct answer at the top of the city hub, built from this
            city's own route records — the answer shape the corridor and distance
            families already had. Week 54: it now renders through the
            `afterHero` slot above, because here it sat behind the whole hero
            and services block — 64.8% of the visible text on /bikaner. */}
        <AdventureActivities path={`/${cityName}`} />
        {/* Week 63 (GEO): extractable brand-fact strip — fleet range, years
            operating, cities and corridors covered, and the per-km rate card,
            every figure read from recorded data. Standalone claims an answer
            engine can lift and cite. Server-rendered, so the text is in the
            static HTML. */}
        <div className="container mx-auto px-4 pt-6">
          <QuotableFactsStrip
            stats={brandFactStats()}
            title={`Triveni Cabs™ in ${formattedCityName} — At a Glance`}
            note={BRAND_FACT_NOTE}
          />
        </div>
        {/* Week 49: the fact table the city pages lacked, from the city's own route records and the rate card. */}
        <CityFaresTable city={formattedCityName} citySlug={cityName} routes={cityRoutesData[formattedCityName] || defaultRoutes[formattedCityName] || []} />
        <CityPickupPoints city={formattedCityName} citySlug={cityName} />
        <WeekGuidesForCity city={formattedCityName} citySlug={cityName} />
        <CityPageDirectory city={formattedCityName} />
        {/* Structured internal-link panels — two siloed grids. Money pages
            anchor commercial intent; topical links anchor research intent. */}
        <div className="container mx-auto px-4 pb-12">
          <RelatedLinks
            heading={`Popular in ${formattedCityName}`}
            links={getMoneyPageLinks(formattedCityName, 6)}
            ariaLabel={`Popular ${formattedCityName} services`}
            tone="amber"
          />
          <RelatedLinks
            heading={`Plan your ${formattedCityName} trip`}
            links={getCityTopicalLinks(formattedCityName)}
            ariaLabel={`${formattedCityName} travel planning guides`}
            tone="slate"
          />
        </div>
      </>
    );
  }
}
