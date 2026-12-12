import { getRentalBySlug } from '@/utilis/rentalPackageData';
import RentalPackagePage2026 from '@/components/rental/RentalPackagePage2026';
import DirectAnswer from '@/components/content/DirectAnswer';
import { deriveRentalPackageAnswer } from '@/utilis/week56TemplateAnswers';
import { tightenTitle } from '@/lib/seo/serp-ctr';
import { PER_KM, OUTSTATION_MIN_KM, groupDigits } from '@/utilis/pricing';

// A day of multi-day hire is the daily minimum at the published sedan rate.
const DAY_SEDAN = groupDigits(OUTSTATION_MIN_KM * PER_KM.sedan);

const rental = getRentalBySlug('multi-day-cab-hire');

const heroImage = {
  src: '/images/car/premium_suv.jpg',
  alt: 'Premium SUV from the Triveni Cabs fleet, the kind of vehicle assigned to multi-day road trips',
};

const fleetImages = [
  { src: '/images/car/swift_dzire.jpg', alt: 'Swift Dzire sedan from the Triveni Cabs fleet, the entry option for multi-day cab hire' },
  { src: '/images/car/ertiga.jpg', alt: 'Ertiga SUV from the Triveni Cabs fleet, suited to family road trips over several days' },
  { src: '/images/car/innova_crysta.jpg', alt: 'Innova Crysta from the Triveni Cabs fleet, the most comfortable choice for long multi-day tours' },
];

export const metadata = {
  title: tightenTitle(`Multi-Day Cab Hire | 2-7 Day Packages | Rs ${DAY_SEDAN}/Day`),
  description: `Book multi-day cab hire for 2-7 days. Sedan from Rs ${DAY_SEDAN}/day, ${OUTSTATION_MIN_KM} km/day included. Golden Triangle, Rajasthan, Char Dham packages. Call 7668570551.`,
  keywords: 'multi day cab hire, outstation cab for days, multi day taxi, cab for multiple days, road trip cab, golden triangle cab, rajasthan cab hire, multi day car rental',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/multi-day-cab-hire' },
  openGraph: { title: `Multi-Day Cab Hire | Rs ${DAY_SEDAN}/Day | ${OUTSTATION_MIN_KM} km/Day`, description: `Multi-day cab for road trips and tours. ${OUTSTATION_MIN_KM} km/day included. Driver stay covered.`, type: 'website', locale: 'en_IN', url: 'https://www.trivenicabs.in/multi-day-cab-hire', siteName: 'Triveni Cabs', images: [{ url: '/images/car/premium_suv.jpg', width: 1200, height: 630, alt: 'Premium SUV from the Triveni Cabs fleet used for multi-day cab hire' }] },
  twitter: { card: 'summary_large_image', title: `Multi-Day Cab Hire | Rs ${DAY_SEDAN}/Day`, description: `2-7 day cab hire. ${OUTSTATION_MIN_KM} km/day. Driver accommodation included.`, images: ['/images/car/premium_suv.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const revalidate = 3600;

export default function MultiDayCabHirePage() {
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "serviceType": "Multi-Day Cab Hire", "name": "Multi-Day Cab Hire - 2 to 7 Day Packages", "description": `Multi-day outstation cab hire for road trips and tours. ${OUTSTATION_MIN_KM} km/day included with driver accommodation.`, "provider": { "@type": "LocalBusiness", "name": "Triveni Cabs", "telephone": "+91-7668570551", "url": "https://www.trivenicabs.in", "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "postalCode": "201007", "addressCountry": "IN" } }, "areaServed": { "@type": "Country", "name": "India" }, "offers": { "@type": "AggregateOffer", "lowPrice": "2750", "highPrice": "4500", "priceCurrency": "INR" } };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" }, { "@type": "ListItem", "position": 2, "name": "Cab Rental", "item": "https://www.trivenicabs.in/outstation-cabs" }, { "@type": "ListItem", "position": 3, "name": "Multi-Day Cab Hire", "item": "https://www.trivenicabs.in/multi-day-cab-hire" }] };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": rental.faqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RentalPackagePage2026 rental={rental} heroImage={heroImage} fleetImages={fleetImages}
        shortAnswer={(() => { const a = deriveRentalPackageAnswer(rental); return a ? <DirectAnswer heading={a.heading} lead={a.lead} facts={a.facts} /> : null; })()} />
    </>
  );
}
