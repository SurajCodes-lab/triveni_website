import { getSameDayTourBySlug, getRelatedTours } from '@/utilis/sameDayTourData';
import SameDayTourClient from '@/components/tours/SameDayTourClient';
import { tightenTitle } from '@/lib/seo/serp-ctr';

const tour = getSameDayTourBySlug('same-day-ayodhya-from-lucknow');

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle('Same Day Ayodhya Tour from Lucknow | ₹3,500 AC Cab | 2026'),
  description: 'Book same day Ayodhya tour from Lucknow. Visit Ram Mandir, Hanuman Garhi, Kanak Bhawan, Saryu River. AC sedan ₹3,500, SUV ₹5,000. Call 7668570551.',
  keywords: 'same day ayodhya tour from lucknow, lucknow to ayodhya one day trip, ram mandir day trip from lucknow, ayodhya cab from lucknow',
  authors: [{ name: 'Triveni Cabs™' }],
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/same-day-ayodhya-from-lucknow' },
  openGraph: {
    title: 'Same Day Ayodhya Ram Mandir Tour from Lucknow | ₹3,500',
    description: 'Lucknow to Ayodhya day trip. Ram Mandir, Hanuman Garhi. AC sedan ₹3,500.',
    type: 'website', locale: 'en_IN', url: 'https://www.trivenicabs.in/same-day-ayodhya-from-lucknow', siteName: 'Triveni Cabs™',
  },
  twitter: { card: 'summary_large_image', title: 'Ayodhya Ram Mandir Day Trip from Lucknow | ₹3,500', description: 'Visit Ram Mandir and Hanuman Garhi. Book now!' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function Page() {
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" }, { "@type": "ListItem", "position": 2, "name": tour.title, "item": `https://www.trivenicabs.in/${tour.slug}` }] };
  const tourSchema = { "@context": "https://schema.org", "@type": "TouristTrip", "name": tour.title, "description": tour.description.split('\n\n')[0], "touristType": "Pilgrim", "itinerary": { "@type": "ItemList", "itemListElement": tour.itinerary.map((item, idx) => ({ "@type": "ListItem", "position": idx + 1, "name": `${item.time} - ${item.activity}` })) }, "provider": { "@type": "LocalBusiness", "name": "Triveni Cabs", "telephone": "+91-7668570551", "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "postalCode": "201007", "addressCountry": "IN" } }, "offers": { "@type": "AggregateOffer", "lowPrice": "3500", "highPrice": "9000", "priceCurrency": "INR" } };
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
