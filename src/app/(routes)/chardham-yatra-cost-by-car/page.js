import { getTripCostBySlug } from '@/utilis/tripCostData';
import TripCostClient from '@/components/tripcost/TripCostClient';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

const data = getTripCostBySlug('chardham-yatra-cost-by-car');

const media = {
  hero: {
    src: '/images/sightseeing/Char_Dham/Chardham_hero_section.jpg',
    alt: 'The Char Dham circuit through the Garhwal Himalayas of Uttarakhand',
  },
  gallery: [
    { src: '/images/sightseeing/Char_Dham/Yamunotri_Temple.jpg', alt: 'Yamunotri Temple, the first stop on the Char Dham circuit', caption: 'Yamunotri' },
    { src: '/images/sightseeing/Char_Dham/Gangotri_Temple.jpg', alt: 'Gangotri Temple at the source of the Ganges', caption: 'Gangotri' },
    { src: '/images/sightseeing/Char_Dham/Kedarnath_Temple.jpg', alt: 'Kedarnath Temple below the snow-covered Kedarnath peak', caption: 'Kedarnath' },
    { src: '/images/sightseeing/Char_Dham/Badrinath_Temple.jpg', alt: 'The painted facade of Badrinath Temple in the Alaknanda valley', caption: 'Badrinath' },
  ],
};

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle(data.title),
  description: tightenDescription(data.metaDescription),
  keywords: data.keywords,
  authors: [{ name: 'Triveni Cabs™' }],
  creator: 'Triveni Cabs™',
  publisher: 'Triveni Cabs™',
  metadataBase: new URL('https://www.trivenicabs.in'),
  alternates: { canonical: '/chardham-yatra-cost-by-car' },
  openGraph: {
    title: data.title,
    description: data.metaDescription,
    type: 'article',
    locale: 'en_IN',
    url: 'https://www.trivenicabs.in/chardham-yatra-cost-by-car',
    siteName: 'Triveni Cabs™',
  },
  twitter: {
    card: 'summary_large_image',
    title: data.title,
    description: data.metaDescription,
    creator: '@trivenicabs',
    site: '@trivenicabs',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function ChardhamYatraCostPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivenicabs.in" },
      { "@type": "ListItem", "position": 2, "name": "Chardham Yatra Cost by Car", "item": "https://www.trivenicabs.in/chardham-yatra-cost-by-car" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a }
    }))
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <TripCostClient data={data} media={media} />
    </>
  );
}
