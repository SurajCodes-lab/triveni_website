/**
 * TravelModeTable — cab against train, bus and flight, route by route.
 *
 * Week 57, the last of the four thin hubs. /travel-options was 659 words around
 * 154 links, and measurement showed why that mattered: with sitewide furniture
 * stripped, it shared 44-48% of its trigrams with /toll-cost and /round-trip,
 * while those two — each carrying its own data table — shared only 12.7% with
 * each other. The duplication was the shared CategoryHubClient wrapper showing
 * through on a page that had nothing of its own. Distinct data is the fix.
 *
 * Figures are read from the travel option records as entered. The one derived
 * value is "no direct service", taken from a mode whose cost is recorded as
 * N/A — which is a genuinely useful fact for a comparison page and is the kind
 * of thing a list of links cannot tell anyone.
 *
 * Server component.
 */
export default function TravelModeTable({ routes = [] }) {
  const modeOf = (r, name) =>
    (Array.isArray(r.modes) ? r.modes.find((m) => m && m.mode === name) : null) || null;

  const cell = (m) => {
    if (!m || !m.cost || m.cost === 'N/A') return null;
    return { cost: m.cost, duration: m.duration };
  };

  const rows = routes.filter((r) => r && r.origin && r.destination && Array.isArray(r.modes));
  if (rows.length === 0) return null;

  // Routes where a whole mode simply does not run are worth calling out: it is
  // the question a comparison page is most often asked and least often answers.
  const noFlight = rows.filter((r) => !cell(modeOf(r, 'Flight'))).length;
  const noTrain = rows.filter((r) => !cell(modeOf(r, 'Train'))).length;

  const Mode = ({ m }) => {
    const c = cell(m);
    if (!c) return <span className="text-slate-400">no direct service</span>;
    return (
      <>
        <span className="font-semibold text-slate-900">{c.cost}</span>
        {c.duration && <span className="block text-xs text-slate-500">{c.duration}</span>}
      </>
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10" aria-labelledby="mode-compare">
      <h2 id="mode-compare" className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Cab, train, bus or flight — route by route
      </h2>
      <p className="key-info text-slate-700 mb-6 leading-relaxed" data-citation-source="true">
        {rows.length} routes with the cost and journey time for each way of travelling them.
        Cab fares are for the whole vehicle, so for two or more people the per-person figure
        falls below the train and close to the bus; train, bus and flight prices are per
        person and move with class and booking date. Fuel, the driver and GST are in the cab
        fare, with tolls and parking paid at actual.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full text-sm min-w-[720px]">
          <caption className="sr-only">
            Cost and duration by travel mode for North India routes
          </caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Route</th>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Cab</th>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Train</th>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Bus</th>
              <th scope="col" className="text-left px-4 py-3 font-semibold">Flight</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.slug} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                <th scope="row" className="text-left px-4 py-3 font-semibold text-slate-900">
                  <a href={`/travel-options/${r.slug}`} className="hover:underline">
                    {r.origin} to {r.destination}
                  </a>
                </th>
                <td className="px-4 py-3 align-top"><Mode m={modeOf(r, 'Car')} /></td>
                <td className="px-4 py-3 align-top"><Mode m={modeOf(r, 'Train')} /></td>
                <td className="px-4 py-3 align-top"><Mode m={modeOf(r, 'Bus')} /></td>
                <td className="px-4 py-3 align-top"><Mode m={modeOf(r, 'Flight')} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-600">
        <strong>Where a mode does not run.</strong> {noFlight} of these {rows.length} routes
        have no direct flight and {noTrain} have no direct train — including some short,
        heavily travelled ones where travellers assume otherwise and discover it late.
        A journey shown as a connection, such as a train to the nearest railhead followed by
        a cab, is listed with both legs because the second leg is the part that gets
        forgotten when the trip is budgeted.
      </p>
    </section>
  );
}
