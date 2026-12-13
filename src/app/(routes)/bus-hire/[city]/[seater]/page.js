// /bus-hire/{city}/{N}-seater — one coach size for one NCR city (new-pages list, phase 5).
import { notFound } from 'next/navigation';
import BusSeaterCityPage from '@/components/bus/BusSeaterCityPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getBusSeaterCityParams, getBusSeaterCityData, buildBusSeaterCityMetadata, buildBusSeaterCityJsonLd } from '@/utilis/busHireCityData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getBusSeaterCityParams();
}

export async function generateMetadata({ params }) {
  const { city, seater } = await params;
  return buildBusSeaterCityMetadata(city, seater);
}

export default async function Page({ params }) {
  const { city, seater } = await params;
  const data = getBusSeaterCityData(city, seater);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.slug, 'bus');
  const jsonLd = buildBusSeaterCityJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BusSeaterCityPage data={data} />
    </>
  );
}
