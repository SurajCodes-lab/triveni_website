// src/components/darshan/DarshanCabPage.jsx
//
// A darshan cab page (new-pages list, phase 5) on the elevated template. Every
// figure is the engine's: the local package from pricing.js, the one-way fare
// from fareFor(), the same-day return on the same-day family's basis.
import { Shell, Hero, StatsBand, Section, Heading, Tile, KeyValue, CheckList, Chips, LinkCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from '@/utilis/pricing';
import { Landmark, MapPin, Clock, Sunrise, Compass } from '@/components/ui/icons';

export default function DarshanCabPage({ data: d }) {
  const waText = `Hi, I want a darshan cab for ${d.place}. Please share the fare.`;
  return (
    <Shell>
      <SetStickyCta price={`From ${rupees(d.sedanLocal)}`} label={`${d.short} darshan cab`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/religious-tours', label: 'Pilgrimage' }, { label: `${d.short} darshan cab` }]}
        kicker={`Darshan cab · ${d.state}`}
        title={`${d.name} Darshan Cab`}
        lead={d.intro}
        price={rupees(d.sedanLocal)}
        priceUnit="half-day, sedan, in the town"
        bullets={['Driver waits at every stop', 'Fuel, driver and AC included', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={`Darshan cab for ${d.place}`}
        badge={d.short}
        specs={[{ icon: Landmark, label: 'Stops', value: String(d.temples.length) }, { icon: MapPin, label: `From ${d.nearest.name}`, value: `${d.nearest.km} km` }, { icon: Clock, label: 'Drive', value: d.nearest.time.split(' ')[0] }]}
        waText={waText}
        accent="#B45309"
      />
      <StatsBand stats={[
        { value: rupees(d.sedanLocal), label: `half-day local package, sedan (4 hr / ${LOCAL_PACKAGE.includedKm} km)` },
        { value: `${d.nearest.km} km`, label: `from ${d.nearest.name}, ${d.nearest.time}` },
        d.nearest.dayTrip ? { value: rupees(d.nearest.dayTrip.sedan), label: `same-day return from ${d.nearest.name}, sedan` } : { value: rupees(d.nearest.oneWay.sedan), label: `one way from ${d.nearest.name}, sedan` },
        { value: String(d.temples.length), label: 'stops in the darshan day' },
      ]} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading kicker="The darshan day" title={`What a day at ${d.short} covers`} desc={d.day} />
            <div className="mt-8"><CheckList items={d.temples} /></div>
            {(d.bestTime || d.tip) && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {d.bestTime && <Tile><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Sunrise className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif mt-4 text-lg font-bold">When to go</h3><p className="mt-2 text-[15px] leading-relaxed text-white/65">{d.bestTime}</p></Tile>}
                {d.tip && <Tile><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Compass className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif mt-4 text-lg font-bold">Worth knowing</h3><p className="mt-2 text-[15px] leading-relaxed text-white/65">{d.tip}</p></Tile>}
              </div>
            )}
          </div>
          <div>
            <Heading kicker="In the town" title="The local darshan package" desc={`The published half-day package, 4 hours and ${LOCAL_PACKAGE.includedKm} km with the car waiting at each stop; extra kilometres at the vehicle's per-km rate, a full day quoted on the same basis.`} />
            <div className="mt-8"><KeyValue rows={d.localRows.map((v) => [v.label, `${rupees(v.base)} · extra km ₹${v.perKm}`])} /></div>
            <p className="mt-3 text-[13px] text-white/45">Fuel, driver and AC included. Tolls, parking and temple offerings at actual.</p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <Heading kicker="Getting there" title={`${d.short} from the nearest cities`} desc={`The published per-km rate on the site's recorded distance. A same-day return is the distance both ways with the ${OUTSTATION_MIN_KM} km daily minimum applied once; a longer run is booked as a round trip of two one-way fares.`} />
        <div className="mt-10 overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <caption className="sr-only">Fares to {d.short} from the nearest cities</caption>
            <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
              <tr><th className="px-5 py-3">From</th><th className="px-5 py-3">Distance</th><th className="px-5 py-3">Sedan</th><th className="px-5 py-3">SUV</th><th className="px-5 py-3">Innova Crysta</th><th className="px-5 py-3">Basis</th></tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {d.hubs.map((h) => {
                const f = h.dayTrip || h.oneWay;
                return (
                  <tr key={h.name} className="hover:bg-white/[0.03]">
                    <th scope="row" className="px-5 py-4 font-display-serif text-base font-bold">{h.hubHref ? <a href={h.hubHref} className="hover:text-amber-200">{h.name}</a> : h.name}</th>
                    <td className="px-5 py-4 text-white/70">{h.km} km · {h.time}{h.note ? <span className="block text-xs text-white/45">{h.note}</span> : null}</td>
                    <td className="px-5 py-4 font-bold text-amber-300">{rupees(f.sedan)}</td>
                    <td className="px-5 py-4 text-white/85">{rupees(f.suv)}</td>
                    <td className="px-5 py-4 text-white/85">{rupees(f.innova)}</td>
                    <td className="px-5 py-4 text-xs text-white/50">{h.dayTrip ? 'same-day return, both ways' : 'one way; round trip is two'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {d.gallery.length > 0 && (
        <Section>
          <Heading kicker="In pictures" title={d.galleryTitle} desc="Photographs from the site's own bank." />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      {d.links.length > 0 && (
        <Section tone="muted">
          <Heading kicker="On this site" title={`More on ${d.short}`} desc="The tours, round trips and city pages that cover the same ground, each with its own fares." />
          <div className="mt-8"><Chips items={d.links} /></div>
        </Section>
      )}

      <Section>
        <Heading kicker="Other darshan cabs" title="Temple towns across North India" />
        <div className="mt-6"><Chips items={d.others} /></div>
      </Section>

      <FaqGrid faqs={d.faqs} title={`${d.short} darshan cab: your questions`} />
      <CtaBand title={`Book a darshan cab for ${d.short}`} lede="Tell us the date, where you start and the darshan you are booking for. Dispatch confirms the car and the fare in writing." waText={waText} secondary={{ href: '/religious-tours', label: 'All pilgrimage tours' }} />
    </Shell>
  );
}
