import { getMonthlyRentalCity, otherMonthlyRentalCities, buildMonthlyFaqs, MONTHLY_PACKAGE } from '@/utilis/monthlyRentalCityData';
import MonthlyRentalCityPage2026 from '@/components/rental/MonthlyRentalCityPage2026';
import DirectAnswer from '@/components/content/DirectAnswer';
import { deriveMonthlyRentalAnswer } from '@/utilis/directAnswers';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

// Week 61, phase 1 (9 December 2026). One of twelve monthly-rental city pages
// built from the competitor page-type list: the nine cities the corporate
// family already covered and had no monthly page for, plus Greater Noida,
// Gwalior and Meerut.
//
// Same shape as the Week 53 pages, with one difference: the title, description
// and social strings below are built from the published monthly package rather
// than carrying its figures as literals, so this page and the package record
// cannot disagree. Every rate on the page comes from MONTHLY_PACKAGE.
const SLUG = 'greater-noida';
const CITY = 'Greater Noida';
const data = getMonthlyRentalCity(SLUG);
const faqs = buildMonthlyFaqs(data);

const rate = (key) => `₹${MONTHLY_PACKAGE.vehicles.find((v) => v.key === key).monthly.toLocaleString('en-IN')}`;
const KM = MONTHLY_PACKAGE.includedKm.toLocaleString('en-IN');
const TITLE = `Monthly Car Rental ${CITY} with Driver | ${rate('sedan')}/Month`;
const SOCIAL = `A dedicated car and driver in ${CITY} for ${MONTHLY_PACKAGE.days} days, from ${rate('sedan')} a month with ${KM} km included.`;

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle(TITLE),
  description: tightenDescription(`Monthly car rental with driver in ${CITY}. Sedan ${rate('sedan')}, SUV ${rate('suv')}, Innova ${rate('innova')} per month with ${KM} km and ${MONTHLY_PACKAGE.includedHoursPerDay} hours a day included. One car, one driver, ${MONTHLY_PACKAGE.days} days. Fuel, driver and GST included. Call 7668570551.`),
  keywords: `monthly car rental ${CITY.toLowerCase()}, monthly cab ${CITY.toLowerCase()}, car on monthly rent ${CITY.toLowerCase()}, long term car rental ${CITY.toLowerCase()}, monthly driver hire ${CITY.toLowerCase()}, corporate car rental ${CITY.toLowerCase()}, monthly taxi ${CITY.toLowerCase()}`,
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: `/monthly-car-rental-${SLUG}` },
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: 'website', locale: 'en_IN',
    url: `https://www.trivenicabs.in/monthly-car-rental-${SLUG}`,
    siteName: 'Triveni Cabs',
    images: [{ url: data.heroImage, width: 1200, height: 630, alt: `Monthly car rental with driver in ${CITY}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: SOCIAL,
    images: [data.heroImage],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function MonthlyCarRentalGreaterNoidaPage() {
  const answer = deriveMonthlyRentalAnswer(data, MONTHLY_PACKAGE);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Monthly Car Rental with Driver",
    "name": `Monthly Car Rental with Driver in ${CITY}`,
    "description": `A dedicated AC vehicle and professional driver in ${CITY} for ${MONTHLY_PACKAGE.days} days, with ${KM} km and ${MONTHLY_PACKAGE.includedHoursPerDay} hours a day included.`,
    "areaServed": { "@type": "City", "name": CITY },
    "provider": {
      "@type": "LocalBusiness",
      "name": "Triveni Cabs",
      "telephone": "+91-7668570551",
      "url": "https://www.trivenicabs.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Khasra No. 2678, near Hanuman Mandir, Loni Industrial Area, Mohan Nagar, Sahibabad",
        "addressLocality": "Ghaziabad",
        "postalCode": "201007",
        "addressCountry": "IN",
      },
    },
    "offers": MONTHLY_PACKAGE.vehicles.map((v) => ({
      "@type": "Offer",
      "name": v.name,
      "price": String(v.monthly),
      "priceCurrency": "INR",
      "description": `${v.name} for ${MONTHLY_PACKAGE.days} days in ${CITY}, ${MONTHLY_PACKAGE.includedKm} km and ${MONTHLY_PACKAGE.includedHoursPerDay} hours a day included`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Monthly Car Rental", "item": "https://www.trivenicabs.in/monthly-car-rental" },
      { "@type": "ListItem", "position": 3, "name": CITY, "item": `https://www.trivenicabs.in/monthly-car-rental-${SLUG}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <MonthlyRentalCityPage2026
        data={{ ...data, faqs }}
        pkg={MONTHLY_PACKAGE}
        otherCities={otherMonthlyRentalCities(SLUG)}
        shortAnswer={answer ? (
          <DirectAnswer heading={answer.heading} lead={answer.lead} facts={answer.facts} note={answer.note} />
        ) : null}
      />
    </>
  );
}
