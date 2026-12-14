// /tempo-traveller/{city}/{N}-seater — one seater of the tempo fleet, read against
// one city (new-pages list, phase 3). Renders the national seater template with
// the city's data; see src/utilis/tempoSeaterCityData.js.
import { notFound } from 'next/navigation';
import TempoSeaterElevated from '@/components/tempo/elevated/TempoSeaterElevated';
import AEOHead from '@/components/seo/AEOHead';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import {
  getTempoSeaterCityParams,
  getTempoSeaterCityData,
  buildTempoSeaterCityMetadata,
  buildTempoSeaterCityJsonLd,
} from '@/utilis/tempoSeaterCityData';

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return getTempoSeaterCityParams();
}

export async function generateMetadata({ params }) {
  const { route, seater } = await params;
  return buildTempoSeaterCityMetadata(route, seater);
}

export default async function Page({ params }) {
  const { route, seater } = await params;
  const data = getTempoSeaterCityData(route, seater);
  if (!data) notFound();
  const { aggregateRating, review } = getRatingAndReviews(data.slug, data.vertical);
  const jsonLd = buildTempoSeaterCityJsonLd(data, { aggregateRating, review });
  return (
    <>
      <AEOHead pageType="tempo" data={{ url: `/${data.slug}`, title: data.fullName }} />
      <TempoSeaterElevated data={data} jsonLd={jsonLd} />
    </>
  );
}
