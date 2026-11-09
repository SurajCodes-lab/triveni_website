/**
 * RoundTripFareTable — what a "round trip cab" search is actually asking.
 *
 * Week 57, following the same finding as TollComparisonTable: /round-trip ran
 * to 849 rendered words around 217 links and carried no figure anywhere. The
 * hub that should catch the head term was among the thinnest pages on the site.
 *
 * Every figure is read from the round-trip records. calcRoundTripFares already
 * computes sedanRaw / suvRaw from the published per-km rates with the 10% round
 * trip discount applied, and createRoute already doubles the distance. Nothing
 * here recalculates a fare — a second implementation of the pricing rule is how
 * a table and a page start disagreeing.
 *
 * THE 300 KM MINIMUM IS SHOWN, NOT HIDDEN. calcRoundTripFares bills
 * Math.max(distanceKm, 300) each way, so every route under 300 km one-way
 * costs the same as a 300 km one. A fare table that quietly flattened that
 * would look broken to anyone comparing two short routes, and would bury a
 * commercial term the customer is entitled to see before booking.
 *
 * Server component: the table is in the server HTML.
 */
export default function RoundTripFareTable({ routes = [] }) {
  const rows = routes
    .filter((r) => r && r.sedanRaw > 0 && r.origin && r.destination)
    .sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));

  if (rows.length === 0) return null;

  const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
  const atMinimum = rows.filter((r) => (r.distanceKm || 0) < 300).length;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="rt-fares">
      <h2 id="rt-fares" className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Round trip fares, same cab both ways
      </h2>
      <p className="key-info text-slate-700 mb-6 leading-relaxed" data-citation-source="true">
        Round trip fares for {rows.length} routes, with the 10% round trip discount already
        applied. The same cab and driver stay with you for the whole journey, so there is no
        second booking and no return-empty charge. Fuel, the driver and GST are included;
        tolls, state entry tax and parking are paid at actual, and an overnight trip adds a
        driver night allowance.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full text-sm min-w-[620px]">
          <caption className="sr-only">
            Round trip cab fares by route, sedan and SUV, with billable distance
          </caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Route</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Round trip</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Billed</th>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Trip</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Sedan</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">SUV</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const minimumApplies = (r.distanceKm || 0) < 300;
              return (
                <tr key={r.slug} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                  <th scope="row" className="text-left px-4 py-3 font-semibold text-slate-900">
                    <a href={`/round-trip/${r.slug}`} className="hover:underline">
                      {r.origin} to {r.destination}
                    </a>
                    {r.highway && (
                      <span className="block text-xs font-normal text-slate-500">
                        via {r.highway}
                      </span>
                    )}
                  </th>
                  <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                    {r.totalRoundTripKm} km
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                    {r.totalBillableKm} km
                    {minimumApplies && (
                      <span className="block text-xs text-amber-700">300 km/day min</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                    {r.nightHalt ? 'Overnight' : 'Same day'}
                    {r.duration && (
                      <span className="block text-xs text-slate-500">{r.duration} each way</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                    {inr(r.sedanRaw)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                    {inr(r.suvRaw)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {atMinimum > 0 && (
        <p className="mt-4 text-xs text-slate-600">
          <strong>About the billed distance.</strong> Round trips are billed on a minimum of
          300 km per day each way, which is why {atMinimum} of these routes are charged for
          more kilometres than they cover. A 180 km run and a 300 km run therefore cost the
          same — the driver and vehicle are committed for the day either way. Routes beyond
          300 km are billed on their actual distance.
        </p>
      )}
      <p className="mt-2 text-xs text-slate-600">
        Overnight trips add a driver night allowance of ₹300 per night. Tolls, state entry
        tax and parking are paid at actual and are not in these figures.
      </p>
    </section>
  );
}
