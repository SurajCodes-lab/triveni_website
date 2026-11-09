/**
 * RoadTripCircuitTable — the circuits with their distance, days and cost.
 *
 * Week 57, third of the thin hubs. /road-trip ran to 644 rendered words around
 * 147 links and was the thinnest page in the root family. A searcher looking for
 * "road trip from Delhi by car" wants to know how far, how many days and what it
 * costs; the hub offered a list of names.
 *
 * Figures read from the road trip records: totalDistance, totalDays and
 * totalCost.sedan / totalCost.suv as entered, plus the stop count derived from
 * the stops array. Nothing is recalculated. The same rule as the toll and round
 * trip tables — a second implementation of a pricing rule is how a table and a
 * page start disagreeing.
 *
 * Server component.
 */
export default function RoadTripCircuitTable({ trips = [] }) {
  const sedanOf = (t) => (t && t.totalCost ? t.totalCost.sedan : 0) || 0;
  const suvOf = (t) => (t && t.totalCost ? t.totalCost.suv : 0) || 0;

  const rows = trips
    .filter((t) => t && t.name && t.totalDistance)
    .sort((a, b) => (a.totalDays || 0) - (b.totalDays || 0) || (a.totalDistance || 0) - (b.totalDistance || 0));

  if (rows.length === 0) return null;

  const inr = (n) => (n ? `₹${Number(n).toLocaleString('en-IN')}` : '—');

  return (
    <section className="mx-auto max-w-5xl px-4 py-10" aria-labelledby="rt-circuits">
      <h2 id="rt-circuits" className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Road trip circuits by distance, days and cost
      </h2>
      <p className="key-info text-slate-700 mb-6 leading-relaxed" data-citation-source="true">
        {rows.length} multi-day driving circuits across North India, with the total distance
        covered, the nights needed and the vehicle cost for the whole trip rather than a
        per-kilometre rate. Fuel, the driver and GST are included; tolls, state entry tax,
        parking, accommodation and meals are separate.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full text-sm min-w-[640px]">
          <caption className="sr-only">
            North India road trip circuits with distance, duration and vehicle cost
          </caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Circuit</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Distance</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Days</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Stops</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">Sedan</th>
              <th scope="col" className="text-right px-4 py-3 font-semibold">SUV</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t, i) => (
              <tr key={t.slug} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                <th scope="row" className="text-left px-4 py-3 font-semibold text-slate-900">
                  <a href={`/road-trip/${t.slug}`} className="hover:underline">{t.name}</a>
                  {Array.isArray(t.stops) && t.stops.length > 0 && (
                    <span className="block text-xs font-normal text-slate-500">
                      {t.stops.map((s) => s.city).filter(Boolean).join(' → ')}
                    </span>
                  )}
                </th>
                <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                  {t.totalDistance} km
                </td>
                <td className="px-4 py-3 text-right text-slate-700">{t.totalDays || '—'}</td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {Array.isArray(t.stops) ? t.stops.length : '—'}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                  {inr(sedanOf(t))}
                </td>
                <td className="px-4 py-3 text-right text-slate-700 whitespace-nowrap">
                  {inr(suvOf(t))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-600">
        Costs cover the vehicle for the whole circuit — the same car and driver stay with you
        throughout, so there is no rebooking between stops and no return-empty charge on any
        leg. Accommodation, meals, monument entry, tolls and state entry taxes are not
        included and are paid at actual.
      </p>
    </section>
  );
}
