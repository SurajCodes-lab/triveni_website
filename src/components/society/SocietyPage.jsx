// src/components/society/SocietyPage.jsx
//
// A residents' fare card for one housing society (new-pages list, phase 6) on
// the elevated template: the legs from the gate priced on their distances, the
// corridors out of the parent city, the group vehicles for a society outing,
// and how a pickup works in a high-rise address.
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, Chips, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { FleetTiers } from '@/components/tempo/elevated/TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { Plane, Route as RouteIcon, Users, MapPin, ArrowRight, Building2 } from '@/components/ui/icons';

export default function SocietyPage({ data: d }) {
  const waText = `Hi, I live in ${d.name}, ${d.area}. Please share the fare for a cab from the society.`;
  const rows = [
    ...d.legs.map((l) => ({ key: `leg-${l.label}`, label: l.label, distance: l.distance, time: l.time, basis: l.fares ? (l.fares.sedan.localPackage ? 'half-day package' : 'one way') : 'on the quote', fares: l.fares, href: null })),
    ...d.corridors.map((c) => ({ key: c.href, label: c.name, distance: `${c.km} km`, time: c.duration, basis: c.fares.sedan.localPackage ? 'half-day package' : 'one way', fares: c.fares, href: c.href })),
  ];
  const nav = [
    { href: '#card', label: 'The card', count: rows.length },
    { href: '#gate', label: 'From the gate' },
    { href: '#groups', label: 'Groups' },
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const tempoHref = (seats) => d.tempo.find((t) => t.seats === seats)?.href || `/${seats}-seater-tempo-traveller`;

  return (
    <Shell>
      <SetStickyCta price={d.airport ? rupees(d.airport.fares.sedan.amount) : rupees(d.sedanHalf)} label={`Cabs from ${d.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: `/${d.parent}`, label: `Cabs in ${d.parentName}` }, { label: `${d.name}, ${d.area}` }]}
        kicker={`Residents' fare card · ${d.area}`}
        title={`Taxi from ${d.name}, ${d.area}`}
        lead={d.lead}
        highlight={d.airport ? rupees(d.airport.fares.sedan.amount) : rupees(d.sedanHalf)}
        highlightNote={d.airport ? `sedan to ${d.airport.label.replace(/ Terminal.*$/, '')}, ${d.airport.distance}` : `sedan, 4 hr / ${d.includedKm} km`}
        bullets={['Pickup at the tower, not the street', 'Fuel, driver and AC included', 'The fare in writing before the car reports']}
        image={d.image}
        imageAlt={`Cab for ${d.name} residents, ${d.area}`}
        inset={d.inset}
        badge="Residents"
        specs={[{ icon: Plane, label: 'Airport', value: d.airport ? d.airport.distance : 'On the card' }, { icon: RouteIcon, label: 'Out of town', value: `₹${PER_KM.sedan}/km` }, { icon: Users, label: 'Groups', value: `from ₹${d.tempo[0].perKm}/km` }]}
        waText={waText}
      />
      <StatsBand stats={[
        d.airport ? { value: rupees(d.airport.fares.sedan.amount), label: `sedan to ${d.airport.label.replace(/ Terminal.*$/, '')}` } : { value: rupees(d.sedanHalf), label: `half day in a sedan` },
        { value: `₹${PER_KM.sedan}`, label: `per km out of town, ${OUTSTATION_MIN_KM} km minimum` },
        { value: `₹${d.tempo[0].perKm}`, label: 'per km, 12-seater for the society' },
        { value: String(rows.length), label: 'runs priced on the card' },
      ]} />
      <SectionNav items={nav} />

      {/* -------------------------------------------------------------- card */}
      <Section id="card">
        <Heading kicker="The card" title={`Every run from the ${d.name} gate, priced`} desc={d.intro} />
        <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55">
              <tr><th className="px-5 py-4 font-semibold">To</th><th className="px-5 py-4 font-semibold">Distance</th><th className="px-5 py-4 font-semibold">Basis</th><th className="px-5 py-4 text-right font-semibold">Sedan</th><th className="px-5 py-4 text-right font-semibold">Ertiga</th><th className="px-5 py-4 text-right font-semibold">Innova Crysta</th></tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {rows.map((r) => (
                <tr key={r.key}>
                  <td className="px-5 py-4 font-semibold text-white">{r.href ? <Link href={r.href} className="hover:text-amber-200">{d.parentName} to {r.label}</Link> : r.label}</td>
                  <td className="px-5 py-4 text-white/70">{r.distance}{r.time ? <span className="text-white/45"> · {r.time}</span> : null}</td>
                  <td className="px-5 py-4 text-white/55">{r.basis}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.sedan.amount) : '—'}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.ertiga.amount) : '—'}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.innova.amount) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-white/50">Distances are the ones this site records for {d.area} and the corridors out of {d.parentName}; a range is shown without a figure. Under 100 km a run is priced on the 4 hour / {d.includedKm} km package with the distance beyond at the per-km rate; beyond it, ₹{PER_KM.sedan}, ₹{PER_KM.ertiga} and ₹{PER_KM.innova} a kilometre on the {OUTSTATION_MIN_KM} km minimum. Tolls and parking at actual.</p>
      </Section>

      {/* -------------------------------------------------------------- gate */}
      <Section id="gate" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="From the gate" title={`How a pickup works at ${d.name}`} />
            {d.about.map((p) => <p key={p.slice(0, 40)} className="mt-6 text-[15px] leading-relaxed text-white/75 first:mt-6 sm:text-base">{p}</p>)}
            <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base">Tell dispatch the tower and the flat; the car reports at the gate at the time you fix, the driver&apos;s name and number reach you before it does, and for an early flight the booking is confirmed the evening before.</p>
            {d.pickupAreas.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Also served around {d.area}</p>
                <div className="mt-4"><Chips items={d.pickupAreas.map((p) => ({ label: p }))} /></div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            {d.landmarks.length > 0 && (
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><Building2 className="h-4 w-4" aria-hidden="true" />Reference points</p>
                <ul className="mt-4 divide-y divide-white/[0.07]">
                  {d.landmarks.map((l) => <li key={l.name} className="py-3"><p className="text-sm font-semibold text-white">{l.name}</p>{l.note && <p className="mt-0.5 text-[13px] text-white/50">{l.note}</p>}</li>)}
                </ul>
              </Tile>
            )}
            {d.links.length > 0 && (
              <div className={d.landmarks.length ? 'mt-5' : ''}>
                <Tile>
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />More for {d.area}</p>
                  <ul className="mt-4 divide-y divide-white/[0.07]">
                    {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
                  </ul>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------------ groups */}
      <Section id="groups">
        <Heading kicker="For the society" title="One vehicle for the tower's outing" desc={`A society picnic, a wedding party, the RWA's temple run: a tempo traveller at the issued group card, billed both ways with the ${OUTSTATION_MIN_KM} km a day minimum; for a morning in the city the 12-seater is ${rupees(LOCAL_PACKAGE.base.tempo)} on the half-day package.`} />
        <div className="mt-10"><FleetTiers hrefFor={tempoHref} place={d.area} /></div>
      </Section>

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${d.name} residents ask`} /></div>
      {d.others.length > 0 && (
        <Section tone="muted">
          <Heading kicker="Other societies" title="Fare cards for other societies" />
          <div className="mt-8"><Chips items={d.others} /></div>
        </Section>
      )}
      <CtaBand title={`Book a cab from ${d.name}`} lede={`The card figure in writing before the car reports at the gate; the driver's details before the pickup. One number for the whole society.`} waText={waText} secondary={d.links[0] ? { href: d.links[0].href, label: d.links[0].label } : undefined} />
    </Shell>
  );
}
