import { getCompareBySlug } from '@/utilis/destinationCompareData';
import DestinationCompareClient from '@/components/compare/DestinationCompareClient';
import { buildDestinationCompareMeta, tightenDescription } from '@/lib/seo/serp-ctr';

const data = getCompareBySlug('dharamshala-vs-dalhousie');
const meta = buildDestinationCompareMeta(data);

const images = {
  dest1: {
    hero: { src: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg', alt: 'Dharamshala below the Dhauladhar range in Himachal Pradesh' },
    card: { src: '/images/sightseeing/Dharamshala/McLeod_Ganj.jpg', alt: 'McLeod Ganj above Dharamshala, home of the Tibetan community' },
  },
  dest2: {
    hero: { src: '/images/sightseeing/Dalhousie/dalhousie_hero_section.jpg', alt: 'Dalhousie hill station spread across pine-covered Himachal ridges' },
    card: { src: '/images/sightseeing/Dalhousie/Khajjiar_Meadow.jpg', alt: 'Khajjiar meadow near Dalhousie, the grassland ringed by deodar forest' },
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
  alternates: { canonical: '/dharamshala-vs-dalhousie' },
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'article',
    locale: 'en_IN',
    url: 'https://www.trivenicabs.in/dharamshala-vs-dalhousie',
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

export default function DharamshalaVsDalhousiePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Dharamshala vs Dalhousie", "item": "https://www.trivenicabs.in/dharamshala-vs-dalhousie" },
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
