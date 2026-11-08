import { getSameDayTourBySlug, getRelatedTours } from '@/utilis/sameDayTourData';
import SameDayTourClient from '@/components/tours/SameDayTourClient';
import { tightenTitle } from '@/lib/seo/serp-ctr';

const tour = getSameDayTourBySlug('same-day-agra-tour-from-lucknow');

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle('Same Day Agra Tour from Lucknow | ₹7,500 AC Cab | 2026'),
  description: 'Book same day Agra tour from Lucknow by car. Visit Taj Mahal, Agra Fort via Agra-Lucknow Expressway. AC sedan ₹7,500, SUV ₹9,500. Call 7668570551.',
  keywords: 'same day agra tour from lucknow, lucknow to agra one day trip, lucknow to agra cab, taj mahal day trip from lucknow',
  authors: [{ name: 'Triveni Cabs™' }],
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/same-day-agra-tour-from-lucknow' },
  openGraph: {
    title: 'Same Day Agra Tour from Lucknow | Taj Mahal Day Trip ₹7,500',
    description: 'Full day Agra tour from Lucknow via Agra-Lucknow Expressway. Taj Mahal, Agra Fort, Baby Taj. AC sedan ₹7,500.',
    type: 'website', locale: 'en_IN',
    url: 'https://www.trivenicabs.in/same-day-agra-tour-from-lucknow',
    siteName: 'Triveni Cabs™',
  },
  twitter: { card: 'summary_large_image', title: 'Same Day Agra Tour from Lucknow | ₹7,500', description: 'Lucknow to Agra same day tour via expressway. Book now!' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": tour.title, "item": `https://www.trivenicabs.in/${tour.slug}` },
    ],
  };
  const tourSchema = {
    "@context": "https://schema.org", "@type": "TouristTrip",
    "name": tour.title, "description": tour.description.split('\n\n')[0], "touristType": "Cultural Tourist",
    "itinerary": { "@type": "ItemList", "itemListElement": tour.itinerary.map((item, idx) => ({ "@type": "ListItem", "position": idx + 1, "name": `${item.time} - ${item.activity}` })) },
    "provider": { "@type": "LocalBusiness", "name": "Triveni Cabs", "telephone": "+91-7668570551", "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "postalCode": "201007", "addressCountry": "IN" } },
    "offers": { "@type": "AggregateOffer", "lowPrice": "7500", "highPrice": "18000", "priceCurrency": "INR" },
  };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": tour.faqs.map(item => ({ "@type": "Question", "name": item.question, "acceptedAnswer": { "@type": "Answer", "text": item.answer } })) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tourSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SameDayTourClient tour={tour} related={getRelatedTours(tour.slug, 6)} />
    </>
  );
}
