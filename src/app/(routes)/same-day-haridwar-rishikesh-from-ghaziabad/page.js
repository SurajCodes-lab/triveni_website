import { getSameDayTourBySlug, getRelatedTours } from '@/utilis/sameDayTourData';
import SameDayTourClient from '@/components/tours/SameDayTourClient';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { groupDigits } from '@/utilis/pricing';

// New pages, phase 2 (December 2026). The record and its fares come from
// sameDayToursPhase2.js; the title and description below are built from them so
// the page and the record cannot disagree.
const SLUG = 'same-day-haridwar-rishikesh-from-ghaziabad';
const tour = getSameDayTourBySlug(SLUG);
const sedan = `₹${groupDigits(tour.fares.sedan)}`;
const suv = `₹${groupDigits(tour.fares.suv)}`;
const digits = (s) => String(s).replace(/[^0-9]/g, '');

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle(`${tour.title} | ${sedan} AC Cab | 2026`),
  description: tightenDescription(`Book a ${tour.title.toLowerCase()} by car: ${tour.placesToVisit.slice(0, 3).map((p) => p.name).join(', ')} via ${tour.route}. AC sedan ${sedan}, SUV ${suv}, tolls and parking at actual. Call 7668570551.`),
  keywords: `${tour.title.toLowerCase()}, ${tour.origin.toLowerCase()} to ${tour.destination.toLowerCase()} one day trip, ${tour.origin.toLowerCase()} to ${tour.destination.toLowerCase()} cab, ${tour.destination.toLowerCase()} day trip from ${tour.origin.toLowerCase()}`,
  authors: [{ name: 'Triveni Cabs™' }],
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: `${tour.title} | ${sedan}`,
    description: `Full-day ${tour.destination} trip from ${tour.origin} by AC car. ${tour.placesToVisit.slice(0, 3).map((p) => p.name).join(', ')}. Sedan ${sedan}.`,
    type: 'website', locale: 'en_IN', url: `https://www.trivenicabs.in/${SLUG}`, siteName: 'Triveni Cabs™',
    images: [{ url: tour.heroImage, width: 1200, height: 630, alt: tour.title }],
  },
  twitter: { card: 'summary_large_image', title: `${tour.title} | ${sedan} AC Cab`, description: `${tour.origin} to ${tour.destination} and back in a day. Sedan ${sedan}.` },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": tour.title, "item": `https://www.trivenicabs.in/${SLUG}` },
    ],
  };
  const tourSchema = {
    "@context": "https://schema.org", "@type": "TouristTrip",
    "name": tour.title,
    "description": tour.description.split('\n\n')[0],
    "touristType": "Cultural Tourist",
    "itinerary": { "@type": "ItemList", "itemListElement": tour.itinerary.map((item, idx) => ({ "@type": "ListItem", "position": idx + 1, "name": `${item.time} - ${item.activity}` })) },
    "provider": {
      "@type": "LocalBusiness", "name": "Triveni Cabs", "telephone": "+91-7668570551",
      "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "postalCode": "201007", "addressCountry": "IN" },
    },
    "offers": { "@type": "AggregateOffer", "lowPrice": digits(tour.fares.sedan), "highPrice": digits(tour.fares.tempo), "priceCurrency": "INR" },
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    "mainEntity": tour.faqs.map((item) => ({ "@type": "Question", "name": item.question, "acceptedAnswer": { "@type": "Answer", "text": item.answer } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tourSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SameDayTourClient tour={tour} related={getRelatedTours(tour.slug, 6)} />
    </>
  );
}
