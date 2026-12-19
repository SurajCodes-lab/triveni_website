// /hi/{slug} — the Hindi pages (new-pages list, phase 6), each paired by
// hreflang with the English page that answers the same intent.
import { notFound } from 'next/navigation';
import HindiPage from '@/components/hi/HindiPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getHindiParams, getHindiData, buildHindiMetadata, buildHindiJsonLd } from '@/utilis/hindiPagesData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getHindiParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildHindiMetadata(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = getHindiData(slug);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'city');
  const jsonLd = buildHindiJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HindiPage data={data} />
    </>
  );
}
