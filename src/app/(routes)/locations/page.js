// /locations — the offices and pickup points (new-pages list, phase 6).
import LocationsPage, { getLocationsData } from '@/components/utility/LocationsPage';

const SITE_URL = 'https://www.trivenicabs.in';
export const revalidate = 3600;
const d = getLocationsData();
const description = `Triveni Cabs offices in ${d.offices.map((o) => o.city).join(', ')}, with addresses and hours, the NCR localities served by name and the ${d.cities.length} cities with a page. One dispatch number, ${d.registered.contact.phone}, 24x7.`;
export const metadata = {
  title: 'Triveni Cabs Offices and Pickup Points | Locations',
  description,
  alternates: { canonical: '/locations' },
  metadataBase: new URL(SITE_URL),
  openGraph: { title: 'Triveni Cabs Locations | Triveni Cabs™', description, type: 'website', locale: 'en_IN', url: `${SITE_URL}/locations`, siteName: 'Triveni Cabs™' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};

export default function Page() {
  const url = `${SITE_URL}/locations`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: 'Triveni Cabs Locations', description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Locations', item: url }] },
      { '@type': 'ItemList', '@id': `${url}#offices`, name: 'Triveni Cabs offices', itemListElement: d.offices.map((o, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'LocalBusiness', name: o.name, telephone: `+91-${o.contact.phone}`, address: { '@type': 'PostalAddress', streetAddress: o.address, postalCode: o.pincode, addressCountry: 'IN' }, ...(/24/.test(o.timings) ? { openingHours: 'Mo-Su 00:00-23:59' } : {}), parentOrganization: { '@id': `${SITE_URL}/#organization` } } })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationsPage data={d} />
    </>
  );
}
