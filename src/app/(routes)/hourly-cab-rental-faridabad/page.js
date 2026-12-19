// /hourly-cab-rental-faridabad — cab by the hour in Faridabad (new-pages list, phase 6).
import HourlyCabRentalPage from '@/components/hourly/HourlyCabRentalPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getHourlyData, buildHourlyMetadata, buildHourlyJsonLd } from '@/utilis/hourlyCabRentalData';

const CITY = 'faridabad';
export const revalidate = 3600;
export const metadata = buildHourlyMetadata(CITY);

export default function Page() {
  const data = getHourlyData(CITY);
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'city');
  const jsonLd = buildHourlyJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HourlyCabRentalPage data={data} />
    </>
  );
}
