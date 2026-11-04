import { getComparisonBySlug } from '@/utilis/comparisonData';
import ComparisonClient from '@/components/content/ComparisonClient';
import { generateFAQSchema, generateBreadcrumbSchema, generateWebPageSchema, combineSchemas } from '@/lib/seo/schema-generators';
import SemanticComparison from '@/components/seo/SemanticComparison';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';

const SLUG = 'innova-vs-ertiga-for-outstation';
const data = getComparisonBySlug(SLUG);

const media = {
  v1: {
    src: '/images/car/innova_crysta.jpg',
    alt: 'Toyota Innova Crysta seven-seater MUV parked on a tree-lined road',
    caption: 'The default outstation choice for families of six or seven with luggage.',
  },
  v2: {
    src: '/images/car/ertiga.jpg',
    alt: 'Maruti Ertiga seven-seater MPV, the budget option in the Triveni Cabs fleet',
    caption: 'Lighter, cheaper per km, best for four to five people on shorter runs.',
  },
};

export const revalidate = 3600;

export const metadata = {
  title: tightenTitle(`${data.title}`),
  description: tightenDescription(data.metaDescription),
  keywords: 'innova vs ertiga, innova crysta vs ertiga outstation, best car for family trip, innova or ertiga for long drive, outstation cab comparison, innova ertiga price difference',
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
    title: "${data.title} | Triveni Cabs™",
    description: "",
    creator: '@trivenicabs',
    site: '@trivenicabs',
  },
};

export default function InnovaVsErtigaPage() {
  const schemas = combineSchemas(
    generateWebPageSchema({ name: data.title, slug: SLUG, description: data.metaDescription }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Vehicles', url: '/vehicles' },
      { name: 'Innova vs Ertiga', url: `/${SLUG}` },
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
