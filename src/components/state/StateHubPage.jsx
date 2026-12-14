// src/components/state/StateHubPage.jsx
//
// The state hub, in two modes (new-pages list, phase 5): "from-delhi" leads with
// the Delhi corridors into the state; "taxi-service" leads with the cities and
// the corridors between them. Every fare is fareFor() on a recorded distance.
import { Shell, Hero, StatsBand, Section, Heading, Tile, Chips, LinkCards, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { PER_KM, OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { MapPin, Route as RouteIcon, Plane, Map } from '@/components/ui/icons';

export default function StateHubPage({ data: d }) {
  const fromDelhi = d.mode === 'from-delhi';
  const title = fromDelhi ? `Cabs from Delhi to ${d.name}` : `Taxi Service in ${d.name}`;
  const waText = fromDelhi ? `Hi, I want a cab from Delhi to ${d.name}. Please share the fare.` : `Hi, I want a taxi in ${d.name}. Please share the fare.`;

  const routeTable = (rows, caption) => (
    <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
      <table className="w-full min-w-[760px] text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
          <tr><th className="px-5 py-3">Delhi to</th><th className="px-5 py-3">Distance</th><th className="px-5 py-3">Sedan</th><th className="px-5 py-3">SUV</th><th className="px-5 py-3">Innova Crysta</th><th className="px-5 py-3"><span className="sr-only">Page</span></th></tr>
        </thead>
        <tbody className="divide-y divide-white/[0.07]">
          {rows.map((r) => (
            <tr key={r.slug} className="hover:bg-white/[0.03]">
              <th scope="row" className="px-5 py-4 font-display-serif text-base font-bold">{r.name}</th>
              <td className="px-5 py-4 text-white/70">{r.km} km{r.time ? ` · ${r.time}` : ''}</td>
              <td className="px-5 py-4 font-bold text-amber-300">{rupees(r.sedan)}</td>
              <td className="px-5 py-4 text-white/85">{rupees(r.suv)}</td>
              <td className="px-5 py-4 text-white/85">{rupees(r.innova)}</td>
              <td className="px-5 py-4 text-right"><a href={r.href} className="text-sm font-semibold text-white/80 underline-offset-4 hover:text-amber-200 hover:underline">The route</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <Shell>
      <SetStickyCta price={`₹${PER_KM.sedan}/km`} label={title} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/outstation-cabs', label: 'Outstation Cabs' }, { label: title }]}
        kicker={fromDelhi ? `Delhi to ${d.name} · ${d.fromDelhi.length} routes` : `${d.name} · ${d.hubs.length} cities`}
        title={title}
        lead={d.intro}
        price={`₹${PER_KM.sedan}`}
        priceUnit="/km, sedan, 300 km minimum"
        bullets={['Fuel and driver included', 'One way billed one way', 'State tax, tolls and parking at actual']}
        image={d.image}
        imageAlt={d.imageNote ? `${d.imageNote}, ${d.name}` : `Taxi service in ${d.name}`}
        badge={d.name}
        specs={[{ icon: MapPin, label: 'Cities', value: String(d.hubs.length) }, { icon: RouteIcon, label: 'From Delhi', value: String(d.fromDelhi.length) }, { icon: Plane, label: 'Airports', value: String(d.airports.length) }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: `₹${PER_KM.sedan}`, label: 'per km, sedan, on the published card' },
        { value: `₹${PER_KM.innova}`, label: 'per km, Innova Crysta' },
        { value: `${OUTSTATION_MIN_KM} km`, label: 'minimum per day outstation' },
        d.nearest ? { value: rupees(d.nearest.sedan), label: `Delhi to ${d.nearest.name}, ${d.nearest.km} km, sedan one way` } : { value: String(d.hubs.length), label: 'cities with their own page' },
      ]} />

      {fromDelhi ? (
        <>
          {d.fromDelhi.length > 0 && (
            <Section>
              <Heading kicker="Every route" title={`From Delhi into ${d.name}`} desc={`The distance the site records for each corridor and the one-way fare the published card produces for it. A round trip is two one-way fares; a group vehicle is billed both ways.`} />
              <div className="mt-10">{routeTable(d.fromDelhi, `Cabs from Delhi to ${d.name}: distance and fare`)}</div>
            </Section>
          )}
          <Section tone="muted">
            <Heading kicker="In the state" title={`The cities in ${d.name}`} desc="Each has its own page: local hire, outstation from there, and the airport where there is one." />
            <div className="mt-10"><PhotoCards items={d.hubs.map((h) => ({ href: h.main, image: h.image || d.image, title: h.name, meta: [h.outstation ? 'outstation' : null, h.cab ? 'cab service' : null, d.airports.find((a) => a.slug === h.slug) ? 'airport' : null].filter(Boolean).join(' · ') || 'city page' }))} /></div>
            {d.airports.length > 0 && <div className="mt-8"><Chips items={d.airports.map((a) => ({ href: a.href, label: `${a.name} airport`, note: 'transfers' }))} /></div>}
          </Section>
        </>
      ) : (
        <>
          <Section>
            <Heading kicker="The cities" title={`Where Triveni Cabs runs in ${d.name}`} desc="Each city has its own page with local packages, outstation corridors and airport transfers." />
            <div className="mt-10"><PhotoCards items={d.hubs.map((h) => ({ href: h.main, image: h.image || d.image, title: h.name, meta: [h.outstation ? 'outstation' : null, h.cab ? 'cab service' : null, d.airports.find((a) => a.slug === h.slug) ? 'airport' : null].filter(Boolean).join(' · ') || 'city page' }))} /></div>
          </Section>
          {d.within.length > 0 && (
            <Section tone="muted">
              <Heading kicker="Between the cities" title={`Corridors within ${d.name}`} desc="Each corridor page carries the distance, the drive and the fare for every vehicle." />
              <div className="mt-8"><Chips items={d.within.map((w) => ({ href: w.href, label: w.title }))} /></div>
            </Section>
          )}
          {d.fromDelhi.length > 0 && (
            <Section>
              <Heading kicker="Coming from the capital" title={`Delhi to ${d.name}`} desc={`The corridors in from Delhi, the distance the site records and the one-way fare the card produces.`} />
              <div className="mt-10">{routeTable(d.fromDelhi, `Delhi to ${d.name}: distance and fare`)}</div>
            </Section>
          )}
          {d.airports.length > 0 && (
            <Section tone="muted">
              <Heading kicker="Airports" title={`Airport transfers in ${d.name}`} />
              <div className="mt-6"><Chips items={d.airports.map((a) => ({ href: a.href, label: `${a.name} airport` }))} /></div>
            </Section>
          )}
        </>
      )}

      {d.gallery.length > 0 && (
        <Section tone="muted">
          <Heading kicker="In pictures" title={`${d.name}, in pictures`} desc="Photographs from the site's own bank, one per city." />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      {d.guides.length > 0 && (
        <Section>
          <Heading kicker="Trips in the state" title={`Guides, circuits and tours in ${d.name}`} desc="The circuit guides set out the days; the tours and darshan pages carry their own fares." />
          <div className="mt-8"><Chips items={d.guides} /></div>
        </Section>
      )}

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading kicker="The other way round" title={d.twin.label} />
            <div className="mt-6"><Chips items={[d.twin]} /></div>
          </div>
          <div>
            <Heading kicker="Other states" title={fromDelhi ? 'Cabs from Delhi to other states' : 'Taxi service in other states'} />
            <div className="mt-6"><Chips items={d.others.map((o) => ({ href: o.href, label: o.name }))} /></div>
          </div>
        </div>
      </Section>

      <FaqGrid faqs={d.faqs} title={`${title}: your questions`} />
      <CtaBand title={fromDelhi ? `Book a cab from Delhi to ${d.name}` : `Book a taxi in ${d.name}`} lede="Tell us the date, the pickup and the destination. Dispatch confirms the car and the fare in writing, fuel and driver included." waText={waText} secondary={{ href: '/outstation-cabs', label: 'All outstation cabs' }} />
    </Shell>
  );
}
