// /bus-hire/{city} — bus and coach hire for one city (new-pages list, phase 4).
// Data and schema in src/utilis/busHireCityData.js; template BusHireCityPage.
import { notFound } from 'next/navigation';
import BusHireCityPage from '@/components/bus/BusHireCityPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getBusHireCityParams, getBusHireCityData, buildBusHireCityMetadata, buildBusHireCityJsonLd } from '@/utilis/busHireCityData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getBusHireCityParams();
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  return buildBusHireCityMetadata(city);
}

export default async function Page({ params }) {
  const { city } = await params;
  const data = getBusHireCityData(city);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.slug, 'bus');
  const jsonLd = buildBusHireCityJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BusHireCityPage data={data} />
    </>
  );
}
