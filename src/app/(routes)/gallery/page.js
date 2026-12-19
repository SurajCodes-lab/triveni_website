// /gallery — the places and the fleet in pictures (new-pages list, phase 6).
import GalleryPage, { getGalleryData } from '@/components/utility/GalleryPage';

const SITE_URL = 'https://www.trivenicabs.in';
export const revalidate = 3600;
const d = getGalleryData();
const description = `${d.total} photographs the site holds: ${d.places.length} places from Agra to Varanasi, the tempo travellers from 12 to 26 seats, the cars and the coaches as they are, and the landmarks the cars drive to.`;
export const metadata = {
  title: 'Gallery | The Places and the Fleet in Pictures',
  description,
  alternates: { canonical: '/gallery' },
  metadataBase: new URL(SITE_URL),
  openGraph: { title: 'Gallery | Triveni Cabs™', description, type: 'website', locale: 'en_IN', url: `${SITE_URL}/gallery`, siteName: 'Triveni Cabs™' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};

export default function Page() {
  const url = `${SITE_URL}/gallery`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ImageGallery', '@id': `${url}#gallery`, url, name: 'Triveni Cabs gallery', description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN',
        associatedMedia: [...d.tempos, ...d.cars, ...d.buses, ...d.landmarks].map((g) => ({ '@type': 'ImageObject', contentUrl: `${SITE_URL}${g.src}`, caption: g.caption })) },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Gallery', item: url }] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GalleryPage data={d} />
    </>
  );
}
