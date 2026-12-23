// src/components/hourly/HourlyCabRentalPage.jsx
//
// Hourly cab rental in one NCR city (new-pages list, phase 6) on the elevated
// template: the four vehicles on the half-day package from the engine, the
// longer packages linked and quoted in writing, where a half day goes, the
// airport legs priced on the locality's own distances, and the pickup areas.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, CheckList, Chips, PhotoCards, LinkCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { Clock, Route as RouteIcon, MapPin, Users, ArrowRight, Plane } from '@/components/ui/icons';

export default function HourlyCabRentalPage({ data: d }) {
  const waText = `Hi, I want a cab by the hour in ${d.name}. Please share the package fares.`;
  const kind = d.isLoc ? 'Local taxi' : 'Hourly cab rental';
  const nav = [
    { href: '#packages', label: 'Packages' },
    { href: '#vehicles', label: 'Vehicles', count: d.vehicles.length },
    { href: '#where', label: 'Where it goes' },
    ...(d.legs.length ? [{ href: '#legs', label: 'Airport and station' }] : []),
    ...(d.corridors.length ? [{ href: '#out', label: `Out of ${d.name}` }] : []),
    { href: '#pickup', label: 'Pickup' },
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const landmarkWithPhoto = d.landmarkPages.filter((p) => p.landmarkPhoto);

  return (
    <Shell>
      <SetStickyCta price={rupees(d.sedan.half)} label={`Hourly cab in ${d.name}`} whatsappText={waText} />
      <Hero
        crumbs={d.isLoc ? [{ href: '/local-taxi', label: 'Local Taxi' }, { href: `/local-taxi/${d.parent}`, label: d.parentName }, { label: d.name }] : [{ href: '/half-day-cab-rental', label: 'Hourly Packages' }, { label: d.name }]}
        kicker={`${kind} · ${d.name}`}
        title={d.isLoc ? `Local Taxi in ${d.name}` : `Hourly Cab Rental in ${d.name}`}
        lead={d.lead}
        highlight={rupees(d.sedan.half)}
        highlightNote={`sedan, 4 hr / ${d.includedKm} km, the driver waiting`}
        bullets={['Fuel, driver and AC included', 'No surge, no re-booking between stops', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${d.isLoc ? d.parentName : d.name}, where the hourly cab works` : `Cab on hourly hire in ${d.name}`}
        inset={d.hasCityPhoto ? { src: d.vehicles[0].image, alt: 'Sedan with driver' } : null}
        badge="By the hour"
        specs={[{ icon: Clock, label: 'Half day', value: `4 hr / ${d.includedKm} km` }, { icon: RouteIcon, label: 'Extra km', value: `₹${PER_KM.sedan} sedan` }, { icon: Users, label: 'Vehicles', value: String(d.vehicles.length) }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: rupees(d.sedan.half), label: `4 hr / ${d.includedKm} km, sedan` },
        { value: rupees(d.vehicles[2].half), label: `4 hr / ${d.includedKm} km, Innova Crysta` },
        { value: `₹${PER_KM.sedan}`, label: 'per km beyond the package, sedan' },
        { value: rupees(d.sedan.day), label: `a ${OUTSTATION_MIN_KM} km day out of ${d.name}` },
      ]} />
      <SectionNav items={nav} />

      {/* ---------------------------------------------------------- packages */}
      <Section id="packages">
        <Heading kicker="The packages" title={`By the hour in ${d.name}`} desc={d.intro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.packages.map((p) => (
            <li key={p.key} className="reveal-up">
              <Link href={p.href} className="group flex h-full flex-col rounded-[2rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{p.title}</p>
                <p className="font-display-serif mt-3 text-2xl font-bold leading-tight">{p.name}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/60">{p.text}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-white/80 group-hover:text-amber-200">{p.priced ? 'The figures' : 'The package page'}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------- vehicles */}
      <Section id="vehicles" tone="muted">
        <Heading kicker="The vehicles" title={`Four sizes on the half-day package`} desc={`The 4 hour / ${d.includedKm} km figure for each vehicle is the engine's, the same on every page of this site; the per-km rate is what a kilometre beyond the package costs.`} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.vehicles.map((v) => (
            <li key={v.key} className="reveal-up">
              <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white/[0.03] ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image src={v.image} alt={`${v.name} on hourly hire in ${d.name}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4"><p className="font-display-serif text-lg font-bold leading-tight">{v.name}</p><p className="text-xs text-white/70">{v.seats}</p></div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display-serif text-3xl font-bold text-amber-300">{rupees(v.half)}</p>
                  <p className="mt-1 text-[13px] text-white/55">4 hours / {d.includedKm} km · extra km ₹{v.perKm}</p>
                  <p className="mt-3 text-[12px] text-white/45">A {OUTSTATION_MIN_KM} km day out of town {rupees(v.day)}</p>
                  {v.href && <Link href={v.href} className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-semibold text-white/70 hover:text-amber-200">About the vehicle<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>}
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {d.packages[0].inclusions.length > 0 && (
            <Tile>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">In the package</p>
              <div className="mt-4"><CheckList items={d.packages[0].inclusions} /></div>
            </Tile>
          )}
          {d.packages[0].exclusions.length > 0 && (
            <Tile>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">At actual, on the written fare</p>
              <div className="mt-4"><CheckList items={d.packages[0].exclusions} tone="emerald" /></div>
            </Tile>
          )}
        </div>
      </Section>

      {/* ------------------------------------------------------------- where */}
      <Section id="where">
        <Heading kicker="Where a half day goes" title={`${d.name} in four hours, with the car waiting`} desc={d.tips || `The half-day package is built for a run of stops: errands, a hospital morning, a round of meetings, or the sights with the car waiting at each gate. Hours and kilometres beyond it go on the written fare at the published rate.`} />
        {landmarkWithPhoto.length > 0 && (
          <div className="mt-10"><PhotoCards items={landmarkWithPhoto.map((p) => ({ href: p.href, image: p.image, alt: p.title, title: p.title, meta: p.meta, price: p.price, priceLabel: 'sedan, half day', cta: 'The landmark taxi' }))} /></div>
        )}
        {d.landmarks.length > 0 && (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.landmarks.map((l) => (
              <li key={l.name} className="rounded-[1.5rem] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10">
                <p className="font-display-serif text-lg font-bold leading-snug">{l.name}</p>
                {l.note && <p className="mt-2 text-[13px] text-white/55">{l.note}</p>}
              </li>
            ))}
          </ul>
        )}
        {d.places.length > 0 && (
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The usual stops</p>
            <div className="mt-4"><Chips items={d.places.map((p) => ({ label: p }))} /></div>
          </div>
        )}
      </Section>

      {/* -------------------------------------------------------------- legs */}
      {d.legs.length > 0 && (
        <Section id="legs" tone="muted">
          <Heading kicker="Airport, station and expressway" title={`The legs out of ${d.name}, priced on their distance`} desc={`The distances are the ones this site records for ${d.name}; each fare is the engine's for that distance, the half-day package as the floor and the kilometres beyond ${d.includedKm} at the per-km rate. A range is shown as a range and left unpriced.`} />
          <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55">
                <tr><th className="px-5 py-4 font-semibold">Leg</th><th className="px-5 py-4 font-semibold">Distance</th><th className="px-5 py-4 font-semibold">Time</th><th className="px-5 py-4 text-right font-semibold">Sedan</th><th className="px-5 py-4 text-right font-semibold">Ertiga</th><th className="px-5 py-4 text-right font-semibold">Innova Crysta</th></tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {d.legs.map((l) => (
                  <tr key={l.label}>
                    <td className="px-5 py-4 font-semibold text-white">{l.label}</td>
                    <td className="px-5 py-4 text-white/70">{l.distance}</td>
                    <td className="px-5 py-4 text-white/70">{l.time || '—'}</td>
                    <td className="px-5 py-4 text-right text-amber-300">{l.fares ? rupees(l.fares.sedan) : <span className="text-white/45">quoted on the written fare</span>}</td>
                    <td className="px-5 py-4 text-right text-amber-300">{l.fares ? rupees(l.fares.ertiga) : <span className="text-white/45">—</span>}</td>
                    <td className="px-5 py-4 text-right text-amber-300">{l.fares ? rupees(l.fares.innova) : <span className="text-white/45">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* --------------------------------------------------------------- out */}
      {d.corridors.length > 0 && (
        <Section id="out">
          <Heading kicker={`Out of ${d.name}`} title="When the day leaves the city" desc={`Beyond 100 km a trip is an outstation day: ₹${PER_KM.sedan}/km for a sedan on the ${OUTSTATION_MIN_KM} km minimum. The nearest corridors the site has built out of ${d.name}, with the sedan's one-way figure.`} />
          <div className="mt-10"><LinkCards items={d.corridors.map((c) => ({ href: c.href, title: `${d.name} to ${c.name}`, meta: [c.km ? `${c.km} km` : null, c.duration].filter(Boolean).join(' · ') || null, price: c.fare ? rupees(c.fare) : null, cta: 'Fares and the drive' }))} /></div>
        </Section>
      )}

      {/* ------------------------------------------------------------ pickup */}
      <Section id="pickup" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The pickup" title={`Anywhere in ${d.name}, at the hour you fix`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">The car reports at a home, an office, a hotel, the metro or the station, and the hours run from the time it does. The driver&apos;s name and number are shared before the pickup, and the fare, including anything beyond the package, is in writing before the day.</p>
            {d.pickupAreas.length > 0 && <div className="mt-6"><Chips items={d.pickupAreas.map((p) => ({ label: p }))} /></div>}
          </div>
          <div className="lg:col-span-5">
            {d.links.length > 0 && (
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />More for {d.name}</p>
                <ul className="mt-4 divide-y divide-white/[0.07]">
                  {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
                </ul>
              </Tile>
            )}
            <div className={d.links.length ? 'mt-5' : ''}>
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><Plane className="h-4 w-4" aria-hidden="true" />{d.isLoc ? 'Other localities' : 'Hourly cabs across the NCR'}</p>
                <div className="mt-4"><Chips items={d.otherCities} /></div>
              </Tile>
            </div>
          </div>
        </div>
      </Section>

      {d.gallery.length >= 3 && (
        <Section>
          <Heading kicker="In pictures" title={`${d.name}, by the hour`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${kind} in ${d.name}: the questions`} /></div>
      <CtaBand title={`Book a cab by the hour in ${d.name}`} lede={`${rupees(d.sedan.half)} for a sedan on the 4 hour / ${d.includedKm} km package, the driver waiting at every stop. The fare in writing before the car reports.`} waText={waText} secondary={d.links[0] ? { href: d.links[0].href, label: d.links[0].label } : undefined} />
    </Shell>
  );
}
