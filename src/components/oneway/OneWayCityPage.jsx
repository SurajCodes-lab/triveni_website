// src/components/oneway/OneWayCityPage.jsx
//
// One-way cabs out of one city (new-pages list, phase 7) on the elevated
// template: every corridor the site has built out of the city as photo cards
// and a full table with the one-way fare for the three cars, how the one-way
// basis works, the routes into the city, the pickup areas and the city's pages.
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE } from '@/utilis/pricing';
import { Route as RouteIcon, IndianRupee, MapPin, ArrowRight, Milestone } from '@/components/ui/icons';

export default function OneWayCityPage({ data: d }) {
  const waText = `Hi, I want a one-way cab from ${d.name}. Please share the fare.`;
  const withPhoto = d.routes.filter((r) => r.image);
  const nav = [
    { href: '#routes', label: `Out of ${d.name}`, count: d.routes.length },
    { href: '#how', label: 'How one way works' },
    ...(d.inbound.length ? [{ href: '#into', label: `Into ${d.name}`, count: d.inbound.length }] : []),
    { href: '#pickup', label: 'Pickup' },
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const n = d.nearest;
  return (
    <Shell>
      <SetStickyCta price={n ? rupees(n.fares.sedan.amount) : `₹${PER_KM.sedan}/km`} label={`One-way cab from ${d.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/one-way-cab', label: 'One Way Cab' }, { label: d.name }]}
        kicker={`One-way cab · from ${d.name}`}
        title={`One Way Cab from ${d.name}`}
        lead={d.lead}
        price={`₹${PER_KM.sedan}`}
        priceUnit="/km, sedan, one way"
        bullets={['No return fare on a car', `${OUTSTATION_MIN_KM} km minimum applied once`, 'Fuel, driver and AC included']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${d.name}, where the one-way cab starts` : `One-way cab from ${d.name}`}
        inset={d.hasCityPhoto ? { src: d.cars[0].image, alt: 'Sedan with driver' } : null}
        badge="One way"
        badges={[`${d.routes.length} routes`]}
        specs={[{ icon: RouteIcon, label: 'Routes', value: String(d.routes.length) }, { icon: IndianRupee, label: 'Sedan', value: `₹${PER_KM.sedan}/km` }, { icon: Milestone, label: 'Minimum', value: `${OUTSTATION_MIN_KM} km` }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: String(d.routes.length), label: `one-way routes out of ${d.name}` },
        n ? { value: rupees(n.fares.sedan.amount), label: `sedan to ${n.name}, ${n.km} km` } : { value: rupees(d.sedanDay), label: `sedan, any drop up to ${OUTSTATION_MIN_KM} km` },
        { value: `₹${PER_KM.innova}`, label: 'per km, Innova Crysta, one way' },
        { value: '1×', label: 'the distance billed; the return is not yours' },
      ]} />
      <SectionNav items={nav} />

      {/* ------------------------------------------------------------ routes */}
      <Section id="routes">
        <Heading kicker={`Out of ${d.name}`} title={`${d.routes.length} one-way routes from ${d.name}`} desc={d.intro} />
        {withPhoto.length > 0 && (
          <div className="mt-10"><PhotoCards featured items={withPhoto.slice(0, 9).map((r) => ({ href: r.href, image: r.image, alt: `${d.name} to ${r.name} one-way cab`, title: `${d.name} to ${r.name}`, meta: [r.km ? `${r.km} km` : null, r.duration].filter(Boolean).join(' · ') || null, price: r.fares ? rupees(r.fares.sedan.amount) : null, priceLabel: r.fares?.sedan.localPackage ? 'sedan, half-day package' : 'sedan, one way', cta: 'The route' }))} /></div>
        )}
        <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55">
              <tr><th className="px-5 py-4 font-semibold">To</th><th className="px-5 py-4 font-semibold">Distance</th><th className="px-5 py-4 font-semibold">Basis</th><th className="px-5 py-4 text-right font-semibold">Sedan</th><th className="px-5 py-4 text-right font-semibold">Ertiga</th><th className="px-5 py-4 text-right font-semibold">Innova Crysta</th></tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {d.routes.map((r) => (
                <tr key={r.href}>
                  <td className="px-5 py-4 font-semibold text-white"><Link href={r.href} className="hover:text-amber-200">{d.name} to {r.name}</Link>{r.highway && <span className="block text-[12px] font-normal text-white/45">{r.highway}</span>}</td>
                  <td className="px-5 py-4 text-white/70">{r.km ? `${r.km} km` : '—'}{r.duration ? <span className="text-white/45"> · {r.duration}</span> : null}</td>
                  <td className="px-5 py-4 text-white/55">{r.fares ? (r.fares.sedan.localPackage ? 'half-day package' : 'one way') : 'on the quote'}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.sedan.amount) : '—'}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.ertiga.amount) : '—'}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{r.fares ? rupees(r.fares.innova.amount) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-white/50">Distances are the ones this site records for each corridor; a corridor it holds no distance for is quoted on the written fare. The fare is the one-way distance at ₹{PER_KM.sedan}, ₹{PER_KM.ertiga} and ₹{PER_KM.innova} a kilometre with the {OUTSTATION_MIN_KM} km minimum applied once; under 100 km, the 4 hour / {d.includedKm} km package with the distance beyond at the per-km rate. Tolls, parking and state taxes at actual.</p>
      </Section>

      {/* --------------------------------------------------------------- how */}
      <Section id="how" tone="muted">
        <Heading kicker="How one way works" title="One distance, billed once" desc="A round trip pays for the car to come back; a one-way drop does not. The three figures below are the whole of the arithmetic." />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The rate</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">₹{PER_KM.sedan}<span className="text-lg text-white/50">/km</span></p>
            <p className="mt-2 text-sm text-white/60">Sedan; ₹{PER_KM.ertiga} for an Ertiga, ₹{PER_KM.innova} for an Innova Crysta. On the one-way distance only.</p>
          </Tile>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The minimum</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">{OUTSTATION_MIN_KM} km</p>
            <p className="mt-2 text-sm text-white/60">Applied once: a drop of 180 km and one of {OUTSTATION_MIN_KM} km both cost {rupees(d.sedanDay)} in a sedan; beyond it, the distance times the rate.</p>
          </Tile>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Under 100 km</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">{rupees(LOCAL_PACKAGE.base.sedan)}</p>
            <p className="mt-2 text-sm text-white/60">The half-day package instead of the minimum: 4 hours and {d.includedKm} km in a sedan, the distance beyond at ₹{PER_KM.sedan}/km, never above the outstation figure.</p>
          </Tile>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In every fare', 'The car, fuel, the driver and AC'], ['At actual', 'Tolls, parking, state entry taxes'], ['Round trip', 'Two one-way fares on the same corridor'], ['Group vehicles', 'Tempo travellers and buses are billed both ways'], ['Night on the road', "Driver's allowance, on the written fare"]]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The three cars</p>
            <ul className="mt-4 divide-y divide-white/[0.07]">
              {d.cars.map((c) => <li key={c.key} className="flex items-center justify-between py-3 text-sm"><span className="font-semibold text-white">{c.name}<span className="ml-2 text-xs font-normal text-white/45">{c.seats}</span></span><span className="text-amber-300">₹{PER_KM[c.key]}/km · {rupees(LOCAL_PACKAGE.base[c.key])} half day</span></li>)}
            </ul>
            <p className="mt-4 text-[13px] text-white/50">Two or three travellers: the sedan. A family of five or six: the Ertiga. Seven, or the hills in comfort: the Innova Crysta. Eight or more: a tempo traveller, billed both ways.</p>
          </Tile>
        </div>
      </Section>

      {/* -------------------------------------------------------------- into */}
      {d.inbound.length > 0 && (
        <Section id="into">
          <Heading kicker={`Into ${d.name}`} title={`One-way cabs that end in ${d.name}`} desc="Priced the same way on the distance in, each with its own page." />
          <div className="mt-8"><Chips items={d.inbound} /></div>
        </Section>
      )}

      {/* ------------------------------------------------------------ pickup */}
      <Section id="pickup" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The pickup" title={`Anywhere in ${d.name}, at the hour you fix`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">The car reports at a home, a hotel, the railway station or the airport, and the fare is in writing before it does. For an early start the booking is confirmed the evening before; the driver&apos;s name and number reach you before the pickup. A stop for a meal on the way costs nothing; a detour adds only the kilometres it adds.</p>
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
            {d.others.length > 0 && (
              <div className={d.links.length ? 'mt-5' : ''}>
                <Tile>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">One-way cabs from other cities</p>
                  <div className="mt-4"><Chips items={d.others.map((c) => ({ href: c.href, label: c.name }))} /></div>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {d.gallery.length >= 3 && (
        <Section>
          <Heading kicker="In pictures" title={`${d.name}, where the drive starts`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`One-way cabs from ${d.name}: the questions`} /></div>
      <CtaBand title={`Book a one-way cab from ${d.name}`} lede={`Sedan ₹${PER_KM.sedan}/km on the one-way distance, no return fare; the figure in writing before the car reports.`} waText={waText} secondary={{ href: '/one-way-cab', label: 'Every one-way route' }} />
    </Shell>
  );
}
