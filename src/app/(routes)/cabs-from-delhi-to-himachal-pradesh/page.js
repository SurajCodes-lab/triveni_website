// /cabs-from-delhi-to-himachal-pradesh — the state hub, "from Delhi" mode (new-pages list, phase 5).
import StateHubPage from '@/components/state/StateHubPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getStateData, buildStateMetadata, buildStateJsonLd } from '@/utilis/stateHubData';

const STATE = 'himachal-pradesh';
export const revalidate = 3600;
export const metadata = buildStateMetadata(STATE, 'from-delhi');

export default function Page() {
  const data = getStateData(STATE, 'from-delhi');
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'outstation');
  const jsonLd = buildStateJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StateHubPage data={data} />
    </>
  );
}
