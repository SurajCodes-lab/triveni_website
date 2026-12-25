// Server-rendered fare chart lifted out of the client RouteClientContent
// (page-speed Part B, increment 4). Static: maps route.prices directly (both
// one-way and round-trip columns), no toggle. The fare-note line is computed on
// the server and handed in as fareNoteSentence. Markup moved verbatim.
import Image from 'next/image';
import { Users } from '@/components/ui/icons';
import { vehicleCapacityMap, getFareVehicleImage } from '@/utilis/vehicleImageData';

export function CityRouteFareChart({ route, fareNoteSentence, formattedCityName, formattedDestination }) {
  return (
    <>
{/* ==================== FARE CHART — photo cards on mobile, true table on md+ ==================== */}
      {route?.prices && route.prices.length > 0 && (
        <section className="bg-white py-12 md:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl font-black tracking-tight text-slate-900 mb-2">
              {formattedCityName} to {formattedDestination} <span className="text-gradient-gold">fare chart</span>
            </h2>
            <p className="text-slate-600 mb-6">
              All-inclusive fares for every vehicle on this route. Tolls, parking and state permits are extra.
            </p>

            {/* Mobile: stacked photo cards — no sideways scrolling */}
            <div className="md:hidden space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 pb-1">
                Taxi, tempo traveller and bus fares from {formattedCityName} to {formattedDestination}, 2026
              </p>
              {route.prices.map((p, i) => {
                const info = vehicleCapacityMap[p.vehicle] || {};
                const seatMatch = String(p.vehicle).match(/(\d+)\s*seater/i);
                const seats = info.seats || (seatMatch ? seatMatch[1] : '4');
                return (
                  <div key={`fare-card-${i}`} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                    <div className="flex items-stretch gap-3 p-3">
                      {/* Vehicle photo — fixed container, no CLS */}
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                        <Image
                          src={getFareVehicleImage(p.vehicle)}
                          alt={`${p.vehicle} for ${formattedCityName} to ${formattedDestination}`}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-black text-slate-900 leading-tight">{p.vehicle}</h3>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-400/15 px-2 py-0.5 text-[0.65rem] font-bold text-amber-700">
                            <Users className="h-3 w-3" /> {seats}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div className="rounded-lg bg-slate-50 px-2.5 py-1.5">
                            <p className="text-[0.6rem] font-bold uppercase tracking-wide text-slate-400">One way</p>
                            <p className="text-sm font-black text-slate-900">{p.price || '—'}</p>
                          </div>
                          <div className="rounded-lg bg-amber-50 px-2.5 py-1.5">
                            <p className="text-[0.6rem] font-bold uppercase tracking-wide text-amber-600">Round trip</p>
                            <p className="text-sm font-black text-amber-700">{p.roundTrip || '—'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop: true table — fits without horizontal scroll */}
            <div className="hidden md:block rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                <caption className="px-4 pt-4 pb-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Taxi, tempo traveller and bus fares from {formattedCityName} to {formattedDestination}, 2026
                </caption>
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Vehicle</th>
                    <th scope="col" className="px-4 py-3 font-bold">Seats</th>
                    <th scope="col" className="px-4 py-3 font-bold">One way</th>
                    <th scope="col" className="px-4 py-3 font-bold">Round trip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {route.prices.map((p, i) => {
                    const info = vehicleCapacityMap[p.vehicle] || {};
                    const seatMatch = String(p.vehicle).match(/(\d+)\s*seater/i);
                    return (
                      <tr key={`fare-${i}`} className="hover:bg-amber-50/60 transition-colors">
                        <th scope="row" className="px-4 py-3 text-left font-semibold text-slate-900">
                          <span className="flex items-center gap-3">
                            <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                              <Image
                                src={getFareVehicleImage(p.vehicle)}
                                alt={p.vehicle}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </span>
                            {p.vehicle}
                          </span>
                        </th>
                        <td className="px-4 py-3 text-slate-700">{info.seats || (seatMatch ? seatMatch[1] : '4')}</td>
                        <td className="px-4 py-3 font-bold text-slate-900">{p.price || '—'}</td>
                        <td className="px-4 py-3 font-bold text-amber-700">{p.roundTrip || '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {fareNoteSentence}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
