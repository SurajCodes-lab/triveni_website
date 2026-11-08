import { getSpecialTransportBySlug } from '@/utilis/specialTransportData';
import SpecialTransportClient from '@/components/special/SpecialTransportClient';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { tightenTitle } from '@/lib/seo/serp-ctr';

const service = getSpecialTransportBySlug('school-trip-bus-rental');

const heroImage = {
  src: '/images/bus/hero_section_image.webp',
  alt: 'Triveni Cabs charter bus of the type provided for school excursions and field trips',
};

const fleetImages = [
  { src: '/images/bus/22_SEATER_BUS.jpg', alt: 'Mini bus from the Triveni Cabs fleet, used for smaller school groups with accompanying teachers' },
  { src: '/images/bus/35_SEATER_BUS.jpg', alt: '35-seater bus from the Triveni Cabs fleet, used for full-class school excursions' },
  { src: '/images/bus/45_SEATER_BUS.jpg', alt: '45-seater Volvo coach from the Triveni Cabs fleet, used for large school trips and long-distance excursions' },
];

export const metadata = {
  title: tightenTitle('School Trip Bus Rental Service | Safe Student Transport'),
  description: 'Book school trip bus rental with GPS tracking and verified drivers. 20-seater from Rs 30/km, 35-seater Rs 40/km. First-aid, speed governor, CCTV.',
  keywords: 'school trip bus rental, school bus hire, school excursion bus, student transport service, school picnic bus, school field trip bus, safe school transport',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/school-trip-bus-rental' },
  openGraph: { title: 'School Trip Bus Rental | Safe Student Transport', description: 'GPS tracked school buses with verified drivers. 20 to 45 seater options.', type: 'website', locale: 'en_IN', url: 'https://www.trivenicabs.in/school-trip-bus-rental', siteName: 'Triveni Cabs', images: [{ url: '/images/bus/hero_section_image.webp', width: 1200, height: 630, alt: 'Triveni Cabs charter bus used for school trip rentals' }] },
  twitter: { card: 'summary_large_image', title: 'School Trip Bus Rental | Triveni Cabs™', description: 'Safe school bus rental. GPS tracking, verified drivers. From Rs 30/km.', images: ['/images/bus/hero_section_image.webp'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const revalidate = 3600;

export default function SchoolTripBusPage() {
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", "serviceType": "School Trip Bus Rental", "name": "School Trip Bus Rental — Triveni Cabs", "brand": { "@type": "Brand", "name": "Triveni Cabs" }, "description": "Safe and reliable bus rental for school trips with GPS tracking, verified drivers, and safety equipment.", "provider": { "@type": "LocalBusiness", "@id": "https://www.trivenicabs.in/#organization", "name": "Triveni Cabs", "telephone": "+91-7668570551", "url": "https://www.trivenicabs.in", "address": { "@type": "PostalAddress", "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad", "addressLocality": "Ghaziabad", "postalCode": "201007", "addressCountry": "IN" } }, "areaServed": { "@type": "Country", "name": "India" }, ...getRatingAndReviews('school-trip-bus-rental', 'bus') };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" }, { "@type": "ListItem", "position": 2, "name": "Special Services", "item": "https://www.trivenicabs.in" }, { "@type": "ListItem", "position": 3, "name": "School Trip Bus Rental", "item": "https://www.trivenicabs.in/school-trip-bus-rental" }] };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": service.faqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SpecialTransportClient service={service} heroImage={heroImage} fleetImages={fleetImages} />
    </>
  );
}
