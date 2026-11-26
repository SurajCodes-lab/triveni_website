import { getCompareBySlug } from '@/utilis/destinationCompareData';
import DestinationCompareClient from '@/components/compare/DestinationCompareClient';
import { buildDestinationCompareMeta, tightenDescription } from '@/lib/seo/serp-ctr';

const data = getCompareBySlug('jim-corbett-vs-ranthambore');
const meta = buildDestinationCompareMeta(data);

// Both sets verified present in public/images/sightseeing before use.
const images = {
  dest1: {
    hero: { src: '/images/sightseeing/Jim_Corbett/Jim_corbett_hero_section.jpg', alt: 'Sal forest and grassland in Jim Corbett National Park, Uttarakhand' },
    card: { src: '/images/sightseeing/Jim_Corbett/Tiger_Safari_Corbett.jpg', alt: 'Safari jeep on a forest track in Jim Corbett National Park' },
  },
  dest2: {
    hero: { src: '/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg', alt: 'Dry deciduous forest below Ranthambore Fort in eastern Rajasthan' },
    card: { src: '/images/sightseeing/Ranthambore/Ranthambore Fort.jpg', alt: 'Ranthambore Fort, the tenth-century hill fort inside the tiger reserve' },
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
  alternates: { canonical: '/jim-corbett-vs-ranthambore' },
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'article',
    locale: 'en_IN',
    url: 'https://www.trivenicabs.in/jim-corbett-vs-ranthambore',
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

export default function JimCorbettVsRanthamborePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Jim Corbett vs Ranthambore", "item": "https://www.trivenicabs.in/jim-corbett-vs-ranthambore" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": data.title,
    "description": data.metaDescription,
    "author": { "@type": "Organization", "name": "Triveni Cabs" },
    "publisher": { "@type": "Organization", "name": "Triveni Cabs", "url": "https://www.trivenicabs.in" },
    "datePublished": "2026-11-24",
    "dateModified": "2026-11-24"
  };

  // The question that brings people here is about a five-day trip, so the FAQ
  // block answers it first. Safari permits, zone fees and gate timings are
  // deliberately absent — those are the park authority's to publish and they
  // change each season.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DestinationCompareClient data={data} images={images} />
    </>
  );
}
