import { honeymoonTripData } from '@/utilis/honeymoonTripData';
import HoneymoonTripClient from '@/components/audience/HoneymoonTripClient';
import { buildTripSchemaGraph } from '@/utilis/tripSchemaHelper';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { rupees } from '@/utilis/pricing';

// Week 61, phase 2 (10 December 2026). Same shape as the Week 50 honeymoon pages;
// the title and description read the record's computed fares instead of typed ones.
const SLUG = "honeymoon-leh-ladakh-by-car";
const data = honeymoonTripData["leh-ladakh"];
const SEDAN = rupees(data.price.sedan);
const INNOVA = rupees(data.price.suv);
const TITLE = `Leh-Ladakh Honeymoon by Car | From ${SEDAN} | 2026`;

export const metadata = {
  title: tightenTitle(TITLE),
  description: tightenDescription(`Book a Leh-Ladakh honeymoon by car from Delhi: ${data.duration.toLowerCase()}, one driver throughout. Sedan ${SEDAN}, Innova Crysta ${INNOVA} on the published per-km rates. Decorated car on request. Call 7668570551.`),
  keywords: 'leh ladakh honeymoon by car, ladakh honeymoon road trip, leh couple trip, manali leh honeymoon by road, delhi to leh honeymoon',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: `/${SLUG}` },
  openGraph: { title: TITLE, description: data.heroDescription, type: 'website', locale: 'en_IN', url: `https://www.trivenicabs.in/${SLUG}`, siteName: 'Triveni Cabs™' },
  twitter: { card: 'summary_large_image', title: TITLE, description: data.tagline },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function HoneymoonTripPage() {
  const schemaGraph = buildTripSchemaGraph({
    data,
    slug: SLUG,
    touristType: 'Honeymoon Couple',
    citySlug: "leh",
    breadcrumbTrail: [
      { name: 'Home', url: 'https://www.trivenicabs.in' },
      { name: 'Honeymoon Trips', url: 'https://www.trivenicabs.in/honeymoon-trip-by-car' },
      { name: "Leh-Ladakh Honeymoon", url: `https://www.trivenicabs.in/${SLUG}` },
    ],
    image: '/images/triveni-cabs-og.jpg',
    lowPrice: data.price.sedan,
    highPrice: data.price.suv,
    tripName: "Leh-Ladakh Honeymoon by Car from Delhi",
    howToName: "How to Plan a Leh-Ladakh Honeymoon by Car from Delhi",
    howToDesc: "Step-by-step guide to booking a Leh-Ladakh honeymoon by car from Delhi with Triveni Cabs™, with the car decorated on request.",
  });

  return (
    <>
      {schemaGraph.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <HoneymoonTripClient data={data} />
    </>
  );
}

export const revalidate = 3600;
