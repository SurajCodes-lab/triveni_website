// /darshan-cab/{place} — a darshan cab for one temple town (new-pages list, phase 5).
import { notFound } from 'next/navigation';
import DarshanCabPage from '@/components/darshan/DarshanCabPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getDarshanParams, getDarshanData, buildDarshanMetadata, buildDarshanJsonLd } from '@/utilis/darshanCabData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getDarshanParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildDarshanMetadata(slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = getDarshanData(slug);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'tour');
  const jsonLd = buildDarshanJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DarshanCabPage data={data} />
    </>
  );
}
