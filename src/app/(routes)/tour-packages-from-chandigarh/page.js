// /tour-packages-from-chandigarh — every tour departing the city (new-pages list, phase 5).
import TourPackagesFromCityPage from '@/components/tours/TourPackagesFromCityPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getTourHubData, buildTourHubMetadata, buildTourHubJsonLd } from '@/utilis/tourPackagesFromCityData';

const CITY = 'chandigarh';
export const revalidate = 3600;
export const metadata = buildTourHubMetadata(CITY);

export default function Page() {
  const data = getTourHubData(CITY);
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'tour');
  const jsonLd = buildTourHubJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TourPackagesFromCityPage data={data} />
    </>
  );
}
