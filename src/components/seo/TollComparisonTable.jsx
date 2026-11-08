/**
 * TollComparisonTable — the figures a "toll cost" search is actually asking for.
 *
 * Week 57. The /toll-cost hub ran to 773 rendered words around a list of 191
 * links. A searcher typing "delhi to agra toll" wants a number; the hub offered
 * them a directory and made them click again to get one. The family's detail
 * pages rank well, and the hub that should be catching the head term was the
 * thinnest page in the family.
 *
 * Every figure here is read from the toll records that already exist in
 * tollCostData.js — plaza-level car and SUV charges entered from measurement,
 * summed by createTollRoute into totalTollCar / totalTollSuv. Nothing is
 * generated. That matters more on this family than anywhere else on the site:
 * plaza names and tariffs are not ours to invent, and a corridor with no record
 * is simply absent from this table rather than estimated into it.
 *
 * Server component. The table is in the server HTML, so it is readable without
 * JavaScript and quotable by anything reading the page.
 */
export default function TollComparisonTable({ routes = [] }) {
  const carOf = (r) => (r && r.totalTollCost ? r.totalTollCost.car : 0) || 0;
  const suvOf = (r) => (r && r.totalTollCost ? r.totalTollCost.suv : 0) || 0;

  const rows = routes
    .filter((r) => r && carOf(r) > 0 && r.origin && r.destination)
    .sort((a, b) => carOf(b) - carOf(a));

  // Some corridors are planning estimates rather than notified tariffs - either
  // the vehicle's toll class was questioned, or the plaza list was derived by
  // mirroring the opposite direction. The record already carries that
  // distinction; a summary table that flattened it would be asserting a
  // precision the data does not have.
  const anyEstimate = rows.some((r) => r.planningEstimateOnly);

  if (rows.length === 0) return null;

  const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="toll-compare">
      <h2 id="toll-compare" className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Toll cost by route, one way
      </h2>
      <p className="key-info text-slate-700 mb-6 leading-relaxed" data-citation-source="true">
        Total one-way toll for {rows.length} North India corridors, added up plaza by plaza
        from the barriers actually on each route. Car and SUV are charged at different rates
        at the same plaza, so both are shown. Return journeys cross the same barriers at the
        same rates, so a round trip is double these figures.
      </p>

      {/* Wide table: scrolls inside its own box rather than making the page
          scroll sideways on a phone. */}
      <div className="overflow-x-auto rounded-2xl border border-amber-200 shadow-sm">
        <table className="w-full text-sm min-w-[600px]">
          <caption className="sr-only">
            One-way toll cost for North India road corridors, car and SUV
          </caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Route</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Distance</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Plazas</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Car toll</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">SUV toll</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.slug} className={i % 2 ? 'bg-amber-50/50' : 'bg-white'}>
                <th scope="row" className="text-left px-4 py-3 font-semibold text-slate-900">
                  <a href={`/toll-cost/${r.slug}`} className="hover:underline">
                    {r.origin} to {r.destination}
                  </a>
                  {r.corridorRoad && (
                    <span className="block text-xs font-normal text-slate-500">
                      via {r.corridorRoad}
                    </span>
                  )}
                  {r.planningEstimateOnly && (
                    <span className="block text-xs font-normal text-amber-700">
                      planning estimate
                    </span>
                  )}
                </th>
                <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                  {r.totalDistance} km
                </td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {Array.isArray(r.tollPlazas) ? r.tollPlazas.length : '—'}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                  {inr(carOf(r))}
                </td>
                <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                  {inr(suvOf(r))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-600">
        Tolls are set by the road authority and are payable by the customer on every
        Triveni Cabs booking; the cab fare covers fuel, the driver and GST. Rates change
        when the authority revises them — each route page lists the individual plazas, so
        a changed barrier is visible rather than buried in a total.
      </p>
      {anyEstimate && (
        <p className="mt-2 text-xs text-slate-600">
          Rows marked <strong>planning estimate</strong> are totalled from a plaza list
          recorded on one run, or mirrored from the opposite direction, rather than from a
          notified tariff. They are good enough to budget a trip and should not be quoted
          as an official charge.
        </p>
      )}
    </section>
  );
}
