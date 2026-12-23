// src/components/railway/StationElevatedPage.jsx
//
// A railway station's taxi page on the elevated template (new-pages list,
// phase 10), used for the four NCR stations added in December 2026; the
// thirty-three earlier station pages keep their own template. The fares in
// the station record are the engine's for the recorded distances, so the page
// reads them as they are; the station facts are the public record and the
// page says what it does not know rather than inventing it.
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, LinkCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { Train, Clock, MapPin, ArrowRight, Route as RouteIcon } from '@/components/ui/icons';

export default function StationElevatedPage({ data: d }) {
  const s = d.station;
  const waText = `Hi, I want a taxi from ${s.name}. My train number is ___. Please share the fare.`;
  const minSedan = Math.min(...s.destinations.map((x) => x.sedanFare));
  const nav = [
    { href: '#fares', label: 'Fares', count: s.destinations.length },
    { href: '#exit', label: 'At the exit' },
    ...(d.corridors.length ? [{ href: '#onward', label: `Out of ${s.city}`, count: d.corridors.length }] : []),
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  return (
    <Shell>
      <SetStickyCta price={`from ${rupees(minSedan)}`} label={`${d.shortName} taxi`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/railway-station-taxi', label: 'Railway Station Taxi' }, { label: d.shortName }]}
        kicker={`${s.stationCode} · ${s.city}`}
        title={`${d.shortName} Taxi`}
        lead={d.lead}
        highlight={`from ${rupees(minSedan)}`}
        highlightNote="sedan, the shortest run on the card"
        bullets={['The driver waits for your train', 'Fuel, driver and AC included', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${s.city}, the city the station serves` : `Taxi from ${s.name}`}
        inset={d.inset}
        badge={s.stationCode}
        specs={[{ icon: Train, label: 'Station', value: s.stationCode }, { icon: RouteIcon, label: 'Runs priced', value: String(s.destinations.length) }, { icon: Clock, label: 'Dispatch', value: '24x7' }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: rupees(minSedan), label: 'sedan, the shortest run from the exit' },
        { value: String(s.destinations.length), label: 'destinations priced on the card' },
        ...(s.platforms ? [{ value: String(s.platforms), label: 'platforms' }] : [{ value: `₹${PER_KM.sedan}`, label: 'per km beyond the package, sedan' }]),
        { value: rupees(LOCAL_PACKAGE.base.sedan), label: `4 hr / ${LOCAL_PACKAGE.includedKm} km half day in ${s.city}` },
      ]} />
      <SectionNav items={nav} />

      <Section id="fares">
        <Heading kicker="From the exit" title={`Where a taxi from ${d.shortName} goes, and what it costs`} desc={d.intro} />
        <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55"><tr><th className="px-5 py-4 font-semibold">To</th><th className="px-5 py-4 font-semibold">Distance</th><th className="px-5 py-4 font-semibold">Time</th><th className="px-5 py-4 text-right font-semibold">Sedan</th><th className="px-5 py-4 text-right font-semibold">Ertiga / SUV</th></tr></thead>
            <tbody className="divide-y divide-white/[0.07]">
              {s.destinations.map((x) => (
                <tr key={x.name}><td className="px-5 py-4 font-semibold text-white">{x.name}</td><td className="px-5 py-4 text-white/70">{x.distance}</td><td className="px-5 py-4 text-white/70">{x.time}</td><td className="px-5 py-4 text-right text-amber-300">{rupees(x.sedanFare)}</td><td className="px-5 py-4 text-right text-amber-300">{rupees(x.suvFare)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-white/50">Distances are the ones this site records for {s.city}. Under 100 km a run is priced on the 4 hour / {LOCAL_PACKAGE.includedKm} km package with the distance beyond at ₹{PER_KM.sedan}/km for a sedan and ₹{PER_KM.ertiga} for an Ertiga; beyond it, the one-way distance on the {OUTSTATION_MIN_KM} km minimum. Tolls and parking at actual.</p>
      </Section>

      <Section id="exit" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="At the exit" title={`How the pickup works at ${d.shortName}`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{s.description}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">{s.cabWaitingPoint} The booking carries your train number; the driver tracks the train and waits if it runs late, and his name and number reach you before you arrive.</p>
            {Array.isArray(s.tips) && s.tips.length > 0 && <ul className="mt-6 space-y-2.5">{s.tips.map((t) => <li key={t} className="flex items-start gap-3 text-[15px] text-white/70"><Train className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{t}</li>)}</ul>}
          </div>
          <div className="lg:col-span-5">
            <KeyValue rows={[['Station', s.name], ['Code', s.stationCode], ['City', s.city], ...(s.platforms ? [['Platforms', String(s.platforms)]] : []), ['Waiting', 'Inside the booking; the train is tracked']]} />
            {Array.isArray(s.nearbyLandmarks) && s.nearbyLandmarks.length > 0 && <div className="mt-5"><Tile><p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />Around the station</p><div className="mt-4"><Chips items={s.nearbyLandmarks.map((l) => ({ label: l }))} /></div></Tile></div>}
          </div>
        </div>
      </Section>

      {d.corridors.length > 0 && (
        <Section id="onward">
          <Heading kicker={`Out of ${s.city}`} title={`Onward from ${d.shortName}, by corridor`} desc={`Every corridor the site has built out of ${s.city}, with the recorded distance and the sedan's one-way fare; the car meets the train and goes straight on.`} />
          <div className="mt-10"><LinkCards items={d.corridors.map((c) => ({ href: c.href, title: `${s.city} to ${c.name}`, meta: [c.km ? `${c.km} km` : null, c.duration].filter(Boolean).join(' · ') || null, price: c.fare ? rupees(c.fare) : null, cta: 'Fares and the drive' }))} /></div>
        </Section>
      )}

      {d.links.length > 0 && (
        <Section tone="muted">
          <Heading kicker="More" title={`${s.city} on this site, and the other stations`} />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <ul className="divide-y divide-white/[0.07] rounded-[1.5rem] bg-white/[0.03] px-5 ring-1 ring-inset ring-white/10">
              {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
            </ul>
            {d.nearby.length > 0 && <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Nearby stations</p><div className="mt-4"><Chips items={d.nearby} /></div></div>}
          </div>
        </Section>
      )}

      {d.gallery.length >= 3 && <Section><Heading kicker="In pictures" title={`${s.city}, beyond the platforms`} /><div className="mt-10"><Gallery items={d.gallery} /></div></Section>}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${d.shortName} taxi: the questions`} /></div>
      <CtaBand title={`Book a taxi from ${d.shortName}`} lede="Give the train number and the drop; the fare comes in writing and the driver waits at the exit." waText={waText} secondary={{ href: '/railway-station-taxi', label: 'Every station' }} />
    </Shell>
  );
}
