// /hourly-cab-rental-greater-noida — cab by the hour in Greater Noida (new-pages list, phase 6).
import HourlyCabRentalPage from '@/components/hourly/HourlyCabRentalPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getHourlyData, buildHourlyMetadata, buildHourlyJsonLd } from '@/utilis/hourlyCabRentalData';

const CITY = 'greater-noida';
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
