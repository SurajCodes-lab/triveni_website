// /railway-station-taxi/{station}/to-{destination} — one journey from a station's exit (new-pages list, phases 10 and 11).
import { notFound } from 'next/navigation';
import StationLegPage from '@/components/railway/StationLegPage';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getStationLegParams, getStationLegData, buildStationLegMetadata, buildStationLegJsonLd } from '@/utilis/stationLegData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getStationLegParams();
}

export async function generateMetadata({ params }) {
  const { station, leg } = await params;
  return buildStationLegMetadata(station, leg);
}

export default async function Page({ params }) {
  const { station, leg } = await params;
  const data = getStationLegData(station, leg);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.pageSlug, 'city');
  const jsonLd = buildStationLegJsonLd(data, { aggregateRating, review });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StationLegPage data={data} />
    </>
  );
}
