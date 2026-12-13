// /luxury-car-rental/{city} and /luxury-car-rental/{model}-on-rent (new-pages list, phase 5).
import { notFound } from 'next/navigation';
import LuxuryCarPage from '@/components/luxury/LuxuryCarPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getLuxuryParams, getLuxuryData, buildLuxuryMetadata, buildLuxuryJsonLd } from '@/utilis/luxuryCarData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getLuxuryParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildLuxuryMetadata(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = getLuxuryData(slug);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.slug, 'corporate');
  const jsonLd = buildLuxuryJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LuxuryCarPage data={data} />
    </>
  );
}
