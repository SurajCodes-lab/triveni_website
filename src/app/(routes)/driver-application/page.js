// /driver-application (new-pages list, phase 6).
import PartnerPage from '@/components/partner/PartnerPage';
import { getPartnerData, buildPartnerMetadata, buildPartnerJsonLd } from '@/utilis/partnerPagesData';

const SLUG = 'driver-application';
export const revalidate = 3600;
export const metadata = buildPartnerMetadata(SLUG);

export default function Page() {
  const data = getPartnerData(SLUG);
  const jsonLd = buildPartnerJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PartnerPage data={data} />
    </>
  );
}
