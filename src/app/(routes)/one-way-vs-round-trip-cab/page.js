import { getComparisonBySlug } from '@/utilis/comparisonData';
import ComparisonClient from '@/components/content/ComparisonClient';
import { generateFAQSchema, generateBreadcrumbSchema, generateWebPageSchema, combineSchemas } from '@/lib/seo/schema-generators';
import SemanticComparison from '@/components/seo/SemanticComparison';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

const SLUG = 'one-way-vs-round-trip-cab';
const data = getComparisonBySlug(SLUG);

const media = {
  v1: {
    src: '/images/car/swift_dzire.jpg',
    alt: 'Maruti Swift compact cab of the kind used for one-way city drops',
    caption: 'Pay for the distance you actually travel — ideal for a single-direction drop.',
  },
  v2: {
    src: '/images/car/innova_crysta.jpg',
    alt: 'Toyota Innova Crysta kept for the full trip on a round-trip booking',
    caption: 'The same car and driver stay with you for the whole itinerary.',
  },
};

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle(`${data.title}`),
  description: tightenDescription(data.metaDescription),
  keywords: 'one way vs round trip cab, one way cab cheaper, round trip taxi cost, when to book one way, one way cab india, outstation one way vs round trip',
  alternates: { canonical: `https://www.trivenicabs.in/${SLUG}` },
  openGraph: {
    title: data.title,
    description: data.metaDescription,
    type: 'article',
    locale: 'en_IN',
    url: `https://www.trivenicabs.in/${SLUG}`,
    siteName: 'Triveni Cabs™',
  },

  twitter: {
    card: 'summary_large_image',
    title: `${data.title} | Triveni Cabs™`,
    description: data.metaDescription,
    creator: '@trivenicabs',
    site: '@trivenicabs',
  },
};

export default function OneWayVsRoundTripPage() {
  const schemas = combineSchemas(
    generateWebPageSchema({ name: data.title, slug: SLUG, description: data.metaDescription }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'One Way vs Round Trip', url: `/${SLUG}` },
    ]),
    generateFAQSchema(data.faqs),
  );

  return (
    <>
      {schemas && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      )}
      <SemanticComparison data={data} />
      <ComparisonClient data={data} media={media} />
    </>
  );
}
