// /varanasi-to-sarnath-taxi — a taxi from Varanasi to Sarnath (new-pages list, phase 6).
import LandmarkTaxiPage from '@/components/landmark/LandmarkTaxiPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getLandmarkData, buildLandmarkMetadata, buildLandmarkJsonLd } from '@/utilis/landmarkTaxiData';

const SLUG = 'varanasi-to-sarnath-taxi';
export const revalidate = 3600;
export const metadata = buildLandmarkMetadata(SLUG);

export default function Page() {
  const data = getLandmarkData(SLUG);
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'city');
  const jsonLd = buildLandmarkJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandmarkTaxiPage data={data} />
    </>
  );
}
