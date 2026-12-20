import { notFound } from 'next/navigation';
import { NOINDEX_ROBOTS, isNoindexPath } from '@/lib/seo/noindex-families.mjs';
import { getVehicleHireRoute, getAllVehicleHireRoutes, getVehicleSpec } from '@/utilis/vehicleRouteHireData';
import VehicleHireClient from '@/components/vehicle-hire/VehicleHireClient';
import { getCorridorNotes } from '@/utilis/corridorNotes';
import { getCorridorLinks } from '@/utilis/corridorLinks';
import AEOHead from '@/components/seo/AEOHead';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getArticleSchema, getHowToSchema, getSpeakableSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
// New-pages list, phase 7 (20 December 2026): the same dynamic segment also
// serves the per-city pages (/innova-crysta-hire/{city}); a city slug renders the
// elevated city template, a corridor slug the route page below.
import { isVehicleCity, getVehicleCityParams, getVehicleCityData, buildVehicleCityMetadata, buildVehicleCityJsonLd } from '@/utilis/vehicleCityHireData';
import VehicleCityHirePage from '@/components/vehicle-hire/VehicleCityHirePage';
const VEHICLE_TYPE = 'innova-crysta';
const VEHICLE_SLUG = 'innova-crysta-hire';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return [...getAllVehicleHireRoutes(VEHICLE_TYPE).map((r) => ({ route: r.routeSlug })), ...getVehicleCityParams(VEHICLE_TYPE)];
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  if (isVehicleCity(VEHICLE_TYPE, slug)) return buildVehicleCityMetadata(VEHICLE_TYPE, slug);
  const routeData = getVehicleHireRoute(VEHICLE_TYPE, slug);
  const vehicleSpec = getVehicleSpec(VEHICLE_TYPE);

  if (!routeData || !vehicleSpec) {
    return { title: 'Vehicle Hire Route Not Found' };
  }

  const title = tightenTitle(`${vehicleSpec.name} Hire: ${routeData.origin} to ${routeData.destination} | Rs ${routeData.fare.toLocaleString('en-IN')}`);
  const description = `Hire ${vehicleSpec.name} (${vehicleSpec.type}) from ${routeData.origin} to ${routeData.destination} at Rs ${routeData.fare.toLocaleString('en-IN')}. ${routeData.distanceKm} km, ${routeData.duration}. ${vehicleSpec.seating} seater, AC, experienced driver. Call 7668570551.`;
  const ogTitle = `${vehicleSpec.name} on Hire: ${routeData.origin} to ${routeData.destination} — Rs ${routeData.fare.toLocaleString('en-IN')} All-Inclusive | Triveni Cabs™`;

  return {
    title,
    description: tightenDescription(description),
    keywords: [
      `${vehicleSpec.name.toLowerCase()} on rent ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()}`,
      `${vehicleSpec.name.toLowerCase()} hire ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()}`,
      `${vehicleSpec.name.toLowerCase()} ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()} fare`,
      `${vehicleSpec.name.toLowerCase()} taxi fare ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()}`,
      `${vehicleSpec.name.toLowerCase()} ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()} price`,
      `hire ${vehicleSpec.name.toLowerCase()} ${routeData.origin.toLowerCase()}`,
      `${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()} by ${vehicleSpec.name.toLowerCase()}`,
      `${vehicleSpec.name.toLowerCase()} booking ${routeData.origin.toLowerCase()}`,
      `${vehicleSpec.type.toLowerCase()} hire ${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()}`,
      `${routeData.origin.toLowerCase()} to ${routeData.destination.toLowerCase()} cab ${vehicleSpec.type.toLowerCase()}`,
      `${vehicleSpec.name.toLowerCase()} outstation ${routeData.origin.toLowerCase()}`,
      `best ${vehicleSpec.type.toLowerCase()} for ${routeData.destination.toLowerCase()} trip`,
    ],
    authors: [{ name: 'Triveni Cabs™' }],
    creator: 'Triveni Cabs™',
    publisher: 'Triveni Cabs™',
    metadataBase: new URL('https://www.trivenicabs.in'),
    alternates: { canonical: `/${VEHICLE_SLUG}/${slug}` },
    openGraph: {
      title: ogTitle,
      description,
      type: 'website',
      locale: 'en_IN',
      url: `https://www.trivenicabs.in/${VEHICLE_SLUG}/${slug}`,
      siteName: 'Triveni Cabs™',
      images: [{ url: vehicleSpec.image, width: 1200, height: 630, alt: `${vehicleSpec.name} Hire ${routeData.origin} to ${routeData.destination}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      creator: '@trivenicabs',
      site: '@trivenicabs',
      images: [vehicleSpec.image],
    },
    robots: isNoindexPath(`/${VEHICLE_SLUG}/${slug}`) ? NOINDEX_ROBOTS : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function VehicleHirePage({ params }) {
  const resolvedParams = await params;
  const { route: slug } = resolvedParams;
  if (isVehicleCity(VEHICLE_TYPE, slug)) {
    const city = getVehicleCityData(VEHICLE_TYPE, slug);
    if (!city) notFound();
    const { aggregateRating, review } = getRatingAndReviews(city.pageSlug, 'city');
    const cityJsonLd = buildVehicleCityJsonLd(city, { aggregateRating, review });
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cityJsonLd) }} />
        <VehicleCityHirePage data={city} />
      </>
    );
  }
  const routeData = getVehicleHireRoute(VEHICLE_TYPE, slug);
  const vehicleSpec = getVehicleSpec(VEHICLE_TYPE);

  if (!routeData || !vehicleSpec) {
    notFound();
  }

  const pageUrl = `https://www.trivenicabs.in/${VEHICLE_SLUG}/${slug}`;
  const ratingAndReviews = getRatingAndReviews(`${VEHICLE_TYPE}-${slug}`, 'city');
  const imageUrl = vehicleSpec.image.startsWith('http') ? vehicleSpec.image : `https://www.trivenicabs.in${vehicleSpec.image}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    "serviceType": `${vehicleSpec.name} Hire ${routeData.origin} to ${routeData.destination}`,
    "name": `${vehicleSpec.name} Hire: ${routeData.origin} to ${routeData.destination}`,
    "description": `Hire ${vehicleSpec.name} from ${routeData.origin} to ${routeData.destination}. ${routeData.distanceKm} km, ${routeData.duration}. All-inclusive fare Rs ${routeData.fare.toLocaleString('en-IN')}.`,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.trivenicabs.in/#organization",
      "name": "Triveni Cabs",
      "telephone": "+91-7668570551",
      "email": "cabstriveni@gmail.com",
      "url": "https://www.trivenicabs.in",
      "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "addressRegion": "Uttar Pradesh", "postalCode": "201007", "addressCountry": "IN" }
    },
    "areaServed": [{ "@type": "City", "name": routeData.origin }, { "@type": "City", "name": routeData.destination }],
    "offers": { "@type": "Offer", "price": routeData.fare.toString(), "priceCurrency": "INR", "availability": "https://schema.org/InStock", "url": pageUrl },
    ...ratingAndReviews
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    "name": `${vehicleSpec.name} on Rent: ${routeData.origin} to ${routeData.destination}`,
    "description": `${vehicleSpec.name} (${vehicleSpec.type}, ${vehicleSpec.seating} seater, AC) on rent from ${routeData.origin} to ${routeData.destination} — ${routeData.distanceKm} km at Rs ${vehicleSpec.perKm}/km, all-inclusive Rs ${routeData.fare.toLocaleString('en-IN')}.`,
    "image": imageUrl,
    "brand": { "@type": "Brand", "name": "Triveni Cabs" },
    "offers": {
      "@type": "Offer",
      "price": routeData.fare.toString(),
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": pageUrl,
      "seller": { "@id": "https://www.trivenicabs.in/#organization" }
    },
    ...ratingAndReviews
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": `${vehicleSpec.name} Hire`, "item": `https://www.trivenicabs.in/${VEHICLE_SLUG}` },
      { "@type": "ListItem", "position": 3, "name": `${routeData.origin} to ${routeData.destination}`, "item": pageUrl }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "speakable": getSpeakableSchema(['.speakable-faq-first']),
    "mainEntity": routeData.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  const articleSchema = getArticleSchema({
    slug: `${VEHICLE_SLUG}/${slug}`,
    headline: `${vehicleSpec.name} on Rent ${routeData.origin} to ${routeData.destination}: Fare, Specs & Booking`,
    description: tightenDescription(`Complete guide to hiring a ${vehicleSpec.name} from ${routeData.origin} to ${routeData.destination} — all-inclusive fare Rs ${routeData.fare.toLocaleString('en-IN')}, ${routeData.distanceKm} km, ${routeData.duration}.`),
    image: imageUrl,
    dateModified: (getContentUpdatedOn(`/${VEHICLE_SLUG}/${slug}`) || getTodayDate()),
    speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first']
  });

  const howToSchema = getHowToSchema({
    name: `How to Book a ${vehicleSpec.name} for ${routeData.origin} to ${routeData.destination}`,
    description: `Book a ${vehicleSpec.name} from ${routeData.origin} to ${routeData.destination} with Triveni Cabs™ in under 2 minutes.`,
    totalTime: 'PT2M',
    estimatedCost: { currency: 'INR', value: routeData.fare },
    steps: routeData.bookingSteps
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <AEOHead pageType="route" data={{ url: `/${VEHICLE_SLUG}/${slug}`, title: `${vehicleSpec.name} Hire: ${routeData.origin} to ${routeData.destination}`, origin: routeData.origin, destination: routeData.destination, city: routeData.origin }} />
      {/* The hub index for this family had ZERO inbound links from
          anywhere on the site — it was built in Week 57 to close a 404
          and never linked, so its 20 children were the only way in. */}
      <VehicleHireClient
        hubHref={`/${VEHICLE_SLUG}`}
        hubLabel={`All ${vehicleSpec.name} routes`}
        vehicleSpec={vehicleSpec}
        routeData={routeData}
        corridorNotes={getCorridorNotes(slug)}
        corridorLinks={getCorridorLinks(slug, VEHICLE_SLUG).filter((l) => l.kind !== 'city')}
      />
    </>
  );
}
