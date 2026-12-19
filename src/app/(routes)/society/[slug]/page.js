// /society/{slug} — a residents' fare card for one housing society (new-pages list, phase 6).
import { notFound } from 'next/navigation';
import SocietyPage from '@/components/society/SocietyPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getSocietyParams, getSocietyData, buildSocietyMetadata, buildSocietyJsonLd } from '@/utilis/societyData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getSocietyParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildSocietyMetadata(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = getSocietyData(slug);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'city');
  const jsonLd = buildSocietyJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SocietyPage data={data} />
    </>
  );
}
