// Index page for the */-hire route families.
//
// Week 57: five vehicle-hire families (dzire, ertiga, fortuner, innova,
// innova-crysta) plus traveller-12-seater each had a `[route]` dynamic segment
// and NO index page. 105 working child pages sat behind six URLs that returned
// 404 — including /innova-hire, which the Week 57 client plan explicitly told
// the client to open and check.
//
// Nothing linked to those children from a hub, so the only crawl path into them
// was whatever internal links happened to exist elsewhere. This renders the
// missing hub: the vehicle's specification, a real fare table across every
// route it serves, and the questions a hirer actually asks.
//
// Fares come from the same records the child pages render, so the hub cannot
// quote a price its own child contradicts.
import Link from '@/components/ui/CanonicalLink';
import { Phone, ArrowRight, Users, Briefcase, Snowflake, Star, Shield, Clock } from '@/components/ui/icons';
import TrackedCta from '@/components/ui/TrackedCta';

const PHONE = '+917668570551';

export default function VehicleHireHub({
  vehicle,        // { name, type, seating, luggage, perKm, image, features, idealFor }
  routes,         // [{ routeSlug, origin, destination, distanceKm, duration, fare }]
  basePath,       // 'innova-hire'
  faqs = [],
  intro,
}) {
  const sorted = [...routes].sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));
  const cheapest = sorted.reduce(
    (lo, r) => (r.fareRaw && (!lo || r.fareRaw < lo.fareRaw) ? r : lo),
    null,
  );

  return (
    <main className="bg-[#f8f7f4] min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {vehicle.image && (
          <img
            src={vehicle.image}
            alt={`${vehicle.name} on hire with driver`}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-slate-950/70" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-white/60">
            <Link href="/" className="hover:text-white/90">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/90">{vehicle.name} hire</span>
          </nav>

          <h1 className="speakable-headline font-display-serif text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
            {vehicle.name} on hire with a driver
          </h1>

          <p className="speakable-lead direct-answer mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/75" data-snippet-type="direct-answer">
            {intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {[
              [Users, vehicle.seating ? `${vehicle.seating} seater` : null],
              [Briefcase, vehicle.luggage],
              [Snowflake, vehicle.ac === false ? null : 'AC'],
            ].filter(([, v]) => v).map(([Icon, v]) => (
              <span key={v} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm">
                <Icon className="h-4 w-4 text-amber-300" /> {v}
              </span>
            ))}
            {vehicle.perKm && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-sm font-bold text-amber-200">
                ₹{vehicle.perKm}/km
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            <TrackedCta type="call" location={`${basePath}_hub_hero`} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FACF2D] px-6 py-3.5 text-sm font-bold text-slate-900 transition-all hover:bg-amber-300">
              <Phone className="h-4 w-4" /> Call 7668570551
            </TrackedCta>
            <TrackedCta type="whatsapp" location={`${basePath}_hub_hero`} message={`I want to hire a ${vehicle.name}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15">
              WhatsApp a route <ArrowRight className="h-4 w-4" />
            </TrackedCta>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 text-[#FACF2D]" /> 4.9 from 354 reviews</span>
            <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-emerald-400" /> Verified drivers</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-sky-400" /> 24/7 dispatch</span>
          </div>
        </div>
      </section>

      {/* FARE TABLE */}
      <section className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
          <h2 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
            {vehicle.name} fares on {sorted.length} routes
          </h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            One-way fares at ₹{vehicle.perKm}/km including fuel, the driver and GST. Tolls, state
            permits and parking are charged at actual. Outstation travel carries a 300 km daily
            minimum, which is why the shortest routes share a fare.
          </p>

          <div className="mt-6 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full border-collapse text-sm" style={{ minWidth: 620 }}>
              <caption className="sr-only">{vehicle.name} hire fares by route</caption>
              <thead>
                <tr className="text-left">
                  {['Route', 'Distance', 'Drive time', 'Fare'].map((h) => (
                    <th key={h} scope="col" className="border border-slate-700 bg-slate-900 px-3 py-3 font-semibold text-white align-top" style={{ minWidth: 92, wordBreak: 'normal' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((r, i) => (
                  <tr key={r.routeSlug} className={i % 2 ? 'bg-white' : 'bg-slate-50/70'}>
                    <td className="border border-slate-200 px-3 py-3 align-top" style={{ minWidth: 92 }}>
                      <Link href={`/${basePath}/${r.routeSlug}`} className="font-semibold text-slate-900 hover:text-amber-700">
                        {r.origin} → {r.destination}
                      </Link>
                    </td>
                    <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">{r.distanceKm} km</td>
                    <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">{r.duration}</td>
                    <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap font-bold text-amber-700">{r.fare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHY / IDEAL FOR */}
      {(vehicle.features?.length > 0 || vehicle.idealFor?.length > 0) && (
        <section className="border-t border-slate-200/70">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 grid md:grid-cols-2 gap-5">
            {vehicle.idealFor?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="mb-3 text-lg font-bold text-slate-900">Best suited to</h2>
                <ul className="space-y-2 text-sm text-slate-600">
                  {vehicle.idealFor.map((f) => <li key={f}>• {f}</li>)}
                </ul>
              </div>
            )}
            {vehicle.features?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="mb-3 text-lg font-bold text-slate-900">What you get</h2>
                <ul className="space-y-2 text-sm text-slate-600">
                  {vehicle.features.map((f) => <li key={f}>• {f}</li>)}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="faq-section border-t border-slate-200/70 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="mb-6 text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              Questions about hiring a {vehicle.name}
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#f8f7f4]" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-bold text-slate-900 hover:bg-slate-50">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <span className="shrink-0 text-xl leading-none text-amber-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-slate-200/70 bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-black">Tell us the route</h2>
          <p className="mt-2 text-sm text-white/70 sm:text-base">
            {cheapest ? `${vehicle.name} hire from ${cheapest.fare}. ` : ''}Fare and toll estimate before you book.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-[#FACF2D] px-7 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-amber-300">
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
