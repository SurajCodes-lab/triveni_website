// src/components/landmark/LandmarkTaxiPage.jsx
//
// A taxi from a city to one landmark (new-pages list, phase 6), on the elevated
// template: the landmark's own photograph where the bank has one, the four
// vehicles priced on the local package by the engine, the facts the site holds
// about the place, and the pages around it.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM } from '@/utilis/pricing';
import { MapPin, Clock, Route as RouteIcon, ArrowRight, Users } from '@/components/ui/icons';

const STEPS = (d) => [
  { title: 'Say when', text: `The pickup point in ${d.city}, the date and the time you want to be at ${d.landmark}.` },
  { title: 'The fare in writing', text: `${rupees(d.sedan.amount)} for a sedan on the half-day package, the other vehicles as listed; parking and entry at actual.` },
  { title: 'The drive out', text: d.km != null ? `${d.km} km${d.kmNote ? `, about ${d.kmNote}` : ''}; the driver knows the parking and the gate.` : `Across ${d.city} by the quickest road at that hour; the driver knows the parking and the gate.` },
  { title: 'The car waits', text: 'For the whole visit, with any stop you add on the way back inside the same package.' },
];

export default function LandmarkTaxiPage({ data: d }) {
  const waText = `Hi, I want a taxi from ${d.city} to ${d.landmark}. Please share the fare.`;
  const nav = [
    { href: '#fare', label: 'The fare' },
    { href: '#about', label: d.landmark },
    { href: '#how', label: 'How it runs' },
    ...(d.related.length || d.cityLinks.length ? [{ href: '#around', label: 'Around it' }] : []),
    ...(d.gallery.length >= 3 ? [{ href: '#pictures', label: 'In pictures' }] : []),
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const factRows = d.facts ? [
    ['Open', d.facts.open && d.facts.close ? `${d.facts.open} – ${d.facts.close}` : null],
    ['Closed on', d.facts.closedOn],
    ['Entry', d.facts.entry?.indian ? `${d.facts.entry.indian} Indian${d.facts.entry.foreign ? ` · ${d.facts.entry.foreign} foreign` : ''}` : null],
    ['Children', d.facts.entry?.children],
    ['Time needed', d.facts.timeNeeded],
    ['UNESCO', d.facts.unesco ? 'World Heritage Site' : null],
  ].filter(([, v]) => v) : [];
  const distanceStat = d.km != null ? { value: `${d.km} km`, label: `from ${d.city}${d.kmNote ? `, ${d.kmNote}` : ''}` } : { value: '4 hr', label: `half day in ${d.city}, ${d.includedKm} km included` };

  return (
    <Shell>
      <SetStickyCta price={rupees(d.sedan.amount)} label={`${d.city} to ${d.landmark}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: `/${d.citySlug}`, label: `Cabs in ${d.city}` }, { label: d.landmark }]}
        kicker={`${d.city} · landmark taxi`}
        title={`${d.city} to ${d.landmark} Taxi`}
        lead={d.lead}
        highlight={rupees(d.sedan.amount)}
        highlightNote={d.sedan.localPackage ? `sedan, 4 hr / ${d.includedKm} km package` : `sedan, a day on the minimum`}
        bullets={['The car waits for the whole visit', 'Fuel, driver and AC included', 'Parking and entry at actual']}
        image={d.image}
        imageAlt={d.landmarkPhoto ? `${d.landmark}, ${d.city}` : `${d.city}, where the taxi to ${d.landmark} starts`}
        inset={{ src: d.fares[0].image, alt: 'Sedan with driver' }}
        badge={d.kind}
        specs={[{ icon: RouteIcon, label: 'Distance', value: d.km != null ? `${d.km} km` : `In ${d.city}` }, { icon: Clock, label: 'Package', value: `4 hr / ${d.includedKm} km` }, { icon: Users, label: 'Vehicles', value: String(d.fares.length) }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: rupees(d.sedan.amount), label: 'sedan, the car waiting' },
        distanceStat,
        { value: `₹${PER_KM.sedan}`, label: `per km beyond the ${d.includedKm} km, sedan` },
        { value: rupees(d.fares[3].amount), label: '12-seater tempo traveller for a group' },
      ]} />
      <SectionNav items={nav} />

      {/* -------------------------------------------------------------- fare */}
      <Section id="fare">
        <Heading kicker="The fare" title={`What the ${d.landmark} run costs`} desc={d.intro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.fares.map((v) => (
            <li key={v.key} className="reveal-up">
              <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white/[0.03] ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image src={v.image} alt={`${v.name} for ${d.city} to ${d.landmark}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4"><p className="font-display-serif text-lg font-bold leading-tight">{v.name}</p><p className="text-xs text-white/70">{v.seats}</p></div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display-serif text-3xl font-bold text-amber-300">{rupees(v.amount)}</p>
                  <p className="mt-1 text-[13px] text-white/55">{v.localPackage ? `4 hr / ${d.includedKm} km package${d.extraKm ? `, ${d.extraKm} km beyond at ₹${v.perKm}/km` : ''}` : `a day on the minimum at ₹${v.perKm}/km`}</p>
                  <p className="mt-auto pt-4 text-[12px] text-white/45">Extra km ₹{v.perKm} · a day out of {d.city} {rupees(v.dayFare)}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In the fare', 'The car, fuel, the driver, AC, waiting inside the package'], ['At actual', 'Parking, entry tickets, tolls where a road has one'], ['Beyond the package', `Kilometres at the per-km rate; hours on the written fare`], ['Full day', 'The 8 hr / 80 km package, on its own page'], ['Payment', 'After the trip, or as agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Why the local package, not the outstation card</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">An outstation day is billed on a 300 km minimum, which makes no sense for a run across or just outside the city. Below 100 km a trip is priced on the 4 hour / {d.includedKm} km package instead, with distance beyond the forty added at the per-km rate, and the result can never come out above the outstation figure. {d.km != null ? `At ${d.km} km, ${d.landmark} is a local trip.` : `${d.landmark} is a local trip.`}</p>
            <div className="mt-5"><Chips items={[{ href: '/4hr-40km-local-cab', label: 'The 4 hr / 40 km package' }, { href: '/full-day-cab-rental', label: 'The 8 hr / 80 km package' }, { href: `/local-taxi/${d.citySlug}`, label: `Local taxi in ${d.city}` }]} /></div>
          </Tile>
        </div>
      </Section>

      {/* ------------------------------------------------------------- about */}
      <Section id="about" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The place" title={d.landmark} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{d.about}</p>
            {d.tip && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base">{d.tip}</p>}
            {d.note && <p className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4 text-[14px] leading-relaxed text-amber-100/85">{d.note}</p>}
            {d.places.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Often added to the same trip</p>
                <div className="mt-4"><Chips items={d.places.map((p) => ({ label: p }))} /></div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            {factRows.length > 0 ? (
              <>
                <KeyValue rows={factRows} />
                {d.facts?.note && <p className="mt-3 text-[13px] text-white/50">{d.facts.note}</p>}
              </>
            ) : (
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />The run</p>
                <dl className="mt-4 divide-y divide-white/[0.07] text-sm">
                  <div className="flex justify-between gap-4 py-3"><dt className="text-white/55">From</dt><dd className="font-semibold text-white">Anywhere in {d.city}</dd></div>
                  <div className="flex justify-between gap-4 py-3"><dt className="text-white/55">Distance</dt><dd className="font-semibold text-white">{d.km != null ? `${d.km} km` : 'A local run'}</dd></div>
                  {d.kmNote && <div className="flex justify-between gap-4 py-3"><dt className="text-white/55">Drive</dt><dd className="font-semibold text-white">{d.kmNote}</dd></div>}
                  <div className="flex justify-between gap-4 py-3"><dt className="text-white/55">Waiting</dt><dd className="font-semibold text-white">Inside the package</dd></div>
                  <div className="flex justify-between gap-4 py-3"><dt className="text-white/55">Sedan</dt><dd className="font-semibold text-amber-300">{rupees(d.sedan.amount)}</dd></div>
                </dl>
              </Tile>
            )}
          </div>
        </div>
      </Section>

      {/* --------------------------------------------------------------- how */}
      <Section id="how">
        <Heading kicker="How it runs" title={`From the pickup in ${d.city} to ${d.landmark} and back`} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS(d).map((s, i) => (
            <li key={s.title} className="reveal-up rounded-[1.75rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10">
              <span className="font-display-serif text-3xl font-bold text-amber-300">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-3 font-bold text-white">{s.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/60">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ------------------------------------------------------------ around */}
      {(d.related.length > 0 || d.cityLinks.length > 0 || d.siblings.length > 0) && (
        <Section id="around" tone="muted">
          <Heading kicker="Around it" title={`${d.landmark} on this site, and ${d.city} beyond it`} />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {d.related.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Pages about {d.landmark}</p>
                <ul className="mt-4 divide-y divide-white/[0.07] rounded-[1.5rem] bg-white/[0.03] px-5 ring-1 ring-inset ring-white/10">
                  {d.related.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.kind}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
                </ul>
              </div>
            )}
            <div>
              {d.siblings.length > 0 && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Other landmark taxis from {d.city}</p>
                  <div className="mt-4"><Chips items={d.siblings} /></div>
                </>
              )}
              {d.cityLinks.length > 0 && (
                <div className={d.siblings.length ? 'mt-8' : ''}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">More for {d.city}</p>
                  <div className="mt-4"><Chips items={d.cityLinks} /></div>
                </div>
              )}
            </div>
          </div>
        </Section>
      )}

      {d.gallery.length >= 3 && (
        <Section id="pictures">
          <Heading kicker="In pictures" title={`${d.city}, where the day starts`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${d.city} to ${d.landmark}: the questions`} /></div>
      <CtaBand title={`Book the ${d.landmark} taxi`} lede={`${rupees(d.sedan.amount)} for a sedan with the car waiting; Ertiga, Innova Crysta and tempo traveller priced the same way. The fare in writing before the day.`} waText={waText} secondary={{ href: `/local-taxi/${d.citySlug}`, label: `Local taxi in ${d.city}` }} />
    </Shell>
  );
}
