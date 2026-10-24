import { placesToVisitPages } from '@/utilis/placesToVisitData';
import PlacesToVisitClient from '@/components/places/PlacesToVisitClient';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

// Week 53, wave 3. One of seven near-city destination lists for cities that had
// a local-taxi page but neither a day-trip list nor a weekend list.
//
// This is the day-trip page: everything on it is back the same evening. The
// weekend page for Ranthambore covers the places where a night buys a morning you
// could not otherwise have, and the two lists are deliberately disjoint except
// where a destination is genuinely both — in which case its entry says which
// of the two is better.
//
// Every fare is computed from the rate card in pricing.js rather than written,
// and the count, the kilometre figures and the "from" fare in the metadata
// below are read from that same data by
// scripts/week53-gen-nearcity-wave3.mjs — so none of them can drift from the
// table on the page.
const data = placesToVisitPages.ranthambore;
const allCities = Object.values(placesToVisitPages).map(c => ({ city: c.city, slug: c.slug }));

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle('7 Places to Visit Near Ranthambore by Car | Triveni Cabs'),
  description: tightenDescription(`Best places to visit near Ranthambore by car. Ranthambore Fort (13 km), Surwal Lake (25 km), Chauth Ka Barwara (35 km) and more. Sedan from Rs 2,200. Distances, drive times and cab fares for each. Call 7668570551.`),
  keywords: 'places to visit near ranthambore, places near ranthambore, day trips from ranthambore, tourist places near ranthambore, ranthambore nearby places, places to visit near ranthambore by car',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/places-to-visit-near-ranthambore' },
  openGraph: {
    title: '7 Places to Visit Near Ranthambore by Car | Book Cab',
    description: 'Ranthambore Fort, Surwal Lake, Chauth Ka Barwara and the rest within reach of Ranthambore, each with the cab fare.',
    type: 'website', locale: 'en_IN',
    url: 'https://www.trivenicabs.in/places-to-visit-near-ranthambore',
    siteName: 'Triveni Cabs',
    images: [{ url: '/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg', width: 1200, height: 630, alt: '7 Places to Visit Near Ranthambore by Car' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '7 Places to Visit Near Ranthambore by Car | Triveni Cabs™',
    description: 'Ranthambore Fort, Surwal Lake, Chauth Ka Barwara and the rest within reach of Ranthambore, each with the cab fare.',
    images: ['/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function PlacesToVisitNearRanthamborePage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Places to Visit Near Ranthambore",
    "description": "Top destinations near Ranthambore with distance, drive time and cab fares",
    "numberOfItems": data.destinations.length,
    // listUrl rather than bookingSlug: the slug is resolved against the build
    // manifest and is null where no corridor page exists, so the markup can
    // never publish an address that does not resolve.
    "itemListElement": data.destinations.map((x, i) => ({
      "@type": "ListItem", "position": i + 1, "name": x.name,
      "url": `https://www.trivenicabs.in${x.listUrl}`,
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(f => ({
      "@type": "Question", "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Places to Visit Near Ranthambore", "item": "https://www.trivenicabs.in/places-to-visit-near-ranthambore" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PlacesToVisitClient data={data} allCities={allCities} />
    </>
  );
}
