import { getCompareBySlug } from '@/utilis/destinationCompareData';
import DestinationCompareClient from '@/components/compare/DestinationCompareClient';
import { buildDestinationCompareMeta, tightenDescription } from '@/lib/seo/serp-ctr';

const data = getCompareBySlug('varanasi-vs-haridwar');
const meta = buildDestinationCompareMeta(data);

const images = {
  dest1: {
    hero: { src: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg', alt: 'Varanasi ghats stepping down to the Ganges at dawn' },
    card: { src: '/images/sightseeing/Varanasi/Dashashwamedh_Ghat_Aarti.jpg', alt: 'Evening Ganga Aarti ceremony at Dashashwamedh Ghat in Varanasi' },
  },
  dest2: {
    hero: { src: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg', alt: 'Haridwar on the Ganges where the river enters the plains' },
    card: { src: '/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg', alt: 'Har Ki Pauri ghat in Haridwar, the main bathing and aarti site' },
  },
};

export const revalidate = 3600;

export const metadata = {
  title: meta.title,
  description: tightenDescription(meta.description),
  keywords: data.keywords,
  authors: [{ name: 'Triveni Cabs™' }],
  creator: 'Triveni Cabs™',
  publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/varanasi-vs-haridwar' },
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'article',
    locale: 'en_IN',
    url: 'https://www.trivenicabs.in/varanasi-vs-haridwar',
    siteName: 'Triveni Cabs™',
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
    creator: '@trivenicabs',
    site: '@trivenicabs',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function VaranasiVsHaridwarPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Varanasi vs Haridwar", "item": "https://www.trivenicabs.in/varanasi-vs-haridwar" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": data.title,
    "description": data.metaDescription,
    "author": { "@type": "Organization", "name": "Triveni Cabs" },
    "publisher": { "@type": "Organization", "name": "Triveni Cabs", "url": "https://www.trivenicabs.in" },
    "datePublished": "2025-01-01",
    "dateModified": "2026-01-01"
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <DestinationCompareClient data={data} images={images} />
    </>
  );
}
