// /taxi-service/{state} — the state hub, "across the state" mode (new-pages list, phase 5).
import { notFound } from 'next/navigation';
import StateHubPage from '@/components/state/StateHubPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getStateParams, getStateData, buildStateMetadata, buildStateJsonLd } from '@/utilis/stateHubData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getStateParams();
}

export async function generateMetadata({ params }) {
  const { state } = await params;
  return buildStateMetadata(state, 'taxi-service');
}

export default async function Page({ params }) {
  const { state } = await params;
  const data = getStateData(state, 'taxi-service');
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'outstation');
  const jsonLd = buildStateJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StateHubPage data={data} />
    </>
  );
}
