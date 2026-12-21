// /wedding/{city}/{model} — one wedding-car model in one city (new-pages list, phase 9).
import { notFound } from 'next/navigation';
import WeddingModelCityPage from '@/components/wedding/WeddingModelCityPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getWeddingModelCityParams, getWeddingModelCityData, buildWeddingModelCityMetadata, buildWeddingModelCityJsonLd } from '@/utilis/weddingModelCityData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getWeddingModelCityParams();
}

export async function generateMetadata({ params }) {
  const { city, model } = await params;
  return buildWeddingModelCityMetadata(city, model);
}

export default async function Page({ params }) {
  const { city, model } = await params;
  const data = getWeddingModelCityData(city, model);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'event');
  const jsonLd = buildWeddingModelCityJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WeddingModelCityPage data={data} />
    </>
  );
}
