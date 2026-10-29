/**
 * What each group vehicle actually is — the per-vehicle dimension of the
 * tempo traveller, Force Urbania and Maharaja pages.
 *
 * The shape of this file is a response to a measurement, so the measurement is
 * worth recording here. The city pages for these three vehicles were measured
 * in Week 55 at 87-88% overlap between a Force Urbania page and the Maharaja
 * page for the same city. Per-city content was written and wired that week and
 * moved the figure 4.2 points, which was modest for the effort, and the reason
 * was that the two pages still said nothing different about the vehicle. They
 * carried identical copy with the name, the seat range and the per-km rate
 * substituted into it.
 *
 * The content that says what each vehicle is was already in the repository.
 * `vehicleTypeData.js` carries a distinct `intro`, `comparison`, `model`,
 * `luggage` and `idealFor` for each of the three, and the standalone seater
 * pages render them. The city, route and locality pages are built by page
 * factories that import the thinner `vehicleTypeConfig` instead — features,
 * seat counts and labels, no prose — so they reached none of it. Checked
 * against the built output before this file existed: zero of the 697 Urbania
 * and Maharaja pages carried any of that prose.
 *
 * `comparison` is the field worth having. It is the only text on the site that
 * tells a reader which of the three to pick and why, and it names the other
 * two by name, which is exactly the question somebody comparing
 * /force-urbania/jaipur against /maharaja-tempo-traveller/jaipur is trying to
 * answer.
 *
 * Only the five differentiating fields are picked. The whole record is
 * deliberately not passed through: a prop holding data the page never renders
 * is still serialised into the RSC payload, and the full record carries seater
 * tables, FAQ sets and route lists that these pages already build themselves.
 *
 * Nothing here is written content. Every string is read from
 * vehicleTypeData.js, which is where it was written and reviewed.
 */
import { getVehicleTypeData } from './vehicleTypeData';

const FIELDS = ['model', 'capacity', 'luggage', 'intro', 'comparison'];

export function getGroupVehicleProfile(vehicleSlug) {
  if (!vehicleSlug) return null;
  const record = getVehicleTypeData(vehicleSlug);
  if (!record) return null;

  const out = {};
  FIELDS.forEach((field) => {
    if (typeof record[field] === 'string' && record[field].trim()) {
      out[field] = record[field];
    }
  });
  if (Array.isArray(record.idealFor) && record.idealFor.length) {
    out.idealFor = record.idealFor.slice(0, 6);
  }

  // The section exists to say what this vehicle is and which of the three to
  // choose. With neither piece of prose there is nothing to say, so return
  // null and let the client render nothing rather than an empty heading.
  if (!out.intro && !out.comparison) return null;
  return out;
}
