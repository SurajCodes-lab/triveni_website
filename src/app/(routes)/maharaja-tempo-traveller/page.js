// app/(routes)/maharaja-tempo-traveller/page.js
// Maharaja Tempo Traveller vehicle-type hub — new design system.
import VehicleTypeElevated from "@/components/tempo/elevated/VehicleTypeElevated";
import {
  vehicleTypeData,
  getOtherVehicleTypes,
} from "@/utilis/vehicleTypeData";
import { getRatingAndReviews } from "@/lib/seo/review-helpers";
import {
  buildVehicleTypeMetadata,
  buildVehicleTypeJsonLd,
} from "@/components/tempo/vehicleTypePageBuilder";

const SLUG = "maharaja-tempo-traveller";
export const revalidate = 3600;
export const metadata = buildVehicleTypeMetadata(SLUG);

export default function MaharajaTempoTravellerPage() {
  const data = vehicleTypeData[SLUG];
  const { aggregateRating, review } = getRatingAndReviews(
    `${data.slug}-hub`,
    data.vertical
  );
  const jsonLd = buildVehicleTypeJsonLd(SLUG, { aggregateRating, review });
  return (
    <VehicleTypeElevated
      data={data}
      otherTypes={getOtherVehicleTypes(data.slug)}
      jsonLd={jsonLd}
    />
  );
}