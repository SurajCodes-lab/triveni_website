// src/components/round-trip/RoundTripCityPage.jsx
//
// Round trips out of one city (new-pages list, phase 8) on the elevated
// template: every destination the site records a distance to, as photo cards
// and a full table with the round-trip fare for the four vehicles, how the
// two legs and the nights are billed, the pickup areas and the city's pages.
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { Route as RouteIcon, IndianRupee, MapPin, ArrowRight, Milestone } from '@/components/ui/icons';

export default function RoundTripCityPage({ data: d }) {
  const waText = `Hi, I want a round trip cab from ${d.name}. Please share the fare.`;
  const withPhoto = d.routes.filter((r) => r.image);
  const nav = [
    { href: '#routes', label: `From ${d.name}`, count: d.routes.length },
    { href: '#how', label: 'Two legs, one car' },
    { href: '#pickup', label: 'Pickup' },
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const n = d.nearest;
  return (
    <Shell>
      <SetStickyCta price={n ? rupees(n.f.sedan) : `₹${PER_KM.sedan}/km`} label={`Round trips from ${d.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/round-trip', label: 'Round Trip Cabs' }, { label: d.name }]}
        kicker={`Round trip cab · from ${d.name}`}
        title={`Round Trip Cab from ${d.name}`}
        lead={d.lead}
        price={`₹${PER_KM.sedan}`}
        priceUnit="/km, sedan, each leg"
        bullets={['Same car and driver out and back', `${OUTSTATION_MIN_KM} km minimum on each leg`, 'Fuel, driver and AC included']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${d.name}, where the round trip starts and ends` : `Round trip cab from ${d.name}`}
        inset={d.hasCityPhoto ? { src: '/images/car/innova_crysta.jpg', alt: 'Innova Crysta with driver' } : null}
        badge="Round trip"
        badges={[`${d.routes.length} destinations`]}
        specs={[{ icon: RouteIcon, label: 'Destinations', value: String(d.routes.length) }, { icon: IndianRupee, label: 'Sedan', value: `₹${PER_KM.sedan}/km` }, { icon: Milestone, label: 'Per leg', value: `${OUTSTATION_MIN_KM} km min` }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: String(d.routes.length), label: `destinations out of ${d.name}` },
        n ? { value: rupees(n.f.sedan), label: `sedan to ${n.name} and back, ${n.km} km each way` } : { value: rupees(d.sedanDay * 2), label: 'sedan, any round trip up to 300 km each way' },
        { value: `₹${PER_KM.innova}`, label: 'per km, Innova Crysta, each leg' },
        { value: `₹${rateFrom('deluxe', 12)}`, label: 'per km, 12-seater tempo traveller, both ways' },
      ]} />
      <SectionNav items={nav} />

      <Section id="routes">
        <Heading kicker={`From ${d.name}`} title={`${d.routes.length} round trips out of ${d.name}`} desc={d.intro} />
        {withPhoto.length > 0 && (
          <div className="mt-10"><PhotoCards featured items={withPhoto.slice(0, 9).map((r) => ({ href: r.href, image: r.image, alt: `${d.name} to ${r.name} round trip`, title: `${d.name} to ${r.name}`, meta: [`${r.km} km each way`, r.time].filter(Boolean).join(' · '), price: rupees(r.f.sedan), priceLabel: 'sedan, out and back', cta: r.kind === 'page' ? 'The round trip' : 'The corridor' }))} /></div>
        )}
        <div className="mt-10 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55">
              <tr><th className="px-5 py-4 font-semibold">To</th><th className="px-5 py-4 font-semibold">Each way</th><th className="px-5 py-4 text-right font-semibold">Sedan</th><th className="px-5 py-4 text-right font-semibold">Ertiga</th><th className="px-5 py-4 text-right font-semibold">Innova Crysta</th><th className="px-5 py-4 text-right font-semibold">12-seater tempo</th></tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {d.routes.map((r) => (
                <tr key={r.href}>
                  <td className="px-5 py-4 font-semibold text-white"><Link href={r.href} className="hover:text-amber-200">{d.name} to {r.name}</Link>{r.kind !== 'page' && <span className="block text-[12px] font-normal text-white/45">corridor page, round-trip column</span>}</td>
                  <td className="px-5 py-4 text-white/70">{r.km} km{r.time ? <span className="text-white/45"> · {r.time}</span> : null}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{rupees(r.f.sedan)}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{rupees(r.f.ertiga)}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{rupees(r.f.innova)}</td>
                  <td className="px-5 py-4 text-right text-amber-300">{rupees(r.f.tempo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-white/50">Distances are the ones this site records for each corridor. A car is two one-way fares at ₹{PER_KM.sedan}, ₹{PER_KM.ertiga} and ₹{PER_KM.innova} a kilometre, each leg on the {OUTSTATION_MIN_KM} km minimum (under 100 km, the half-day package); a tempo traveller is ₹{rateFrom('deluxe', 12)}/km on the distance both ways. Tolls, parking, state taxes and the driver&apos;s night allowance at actual.</p>
      </Section>

      <Section id="how" tone="muted">
        <Heading kicker="Two legs, one car" title="How a round trip is billed" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Each leg</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">₹{PER_KM.sedan}<span className="text-lg text-white/50">/km</span></p>
            <p className="mt-2 text-sm text-white/60">Sedan; ₹{PER_KM.ertiga} for an Ertiga, ₹{PER_KM.innova} for an Innova Crysta, on the one-way distance with a {OUTSTATION_MIN_KM} km minimum. Out and back are two legs.</p>
          </Tile>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">A night away</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">+ allowance</p>
            <p className="mt-2 text-sm text-white/60">The fare does not change; the driver&apos;s night allowance is added at actual and shown on the written fare before the day.</p>
          </Tile>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Each extra day</p>
            <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">{rupees(d.sedanDay)}</p>
            <p className="mt-2 text-sm text-white/60">A day on the {OUTSTATION_MIN_KM} km minimum in a sedan, plus the kilometres driven beyond it; the car waits wherever you are.</p>
          </Tile>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In every fare', 'The car, fuel, the driver and AC, both legs'], ['At actual', 'Tolls, parking, state entry taxes, the night allowance'], ['Group vehicles', 'Billed both ways whether or not you return'], ['One way instead', 'A drop is one leg; the one-way page has them'], ['Payment', 'After the trip, or as agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Round trip or one way</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">Two one-way bookings cost the same two legs; what the round trip adds is the car that waits and brings you home, with no second booking and no uncertainty about the return. If you are not coming back, the one-way page out of {d.name} prices the drop alone.</p>
            <div className="mt-5"><Chips items={d.links.filter((l) => /one-way|comparison/i.test(l.label + l.note)).map((l) => ({ href: l.href, label: l.label }))} /></div>
          </Tile>
        </div>
      </Section>

      <Section id="pickup">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The pickup" title={`Anywhere in ${d.name}, and back to the same door`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">The car reports at a home, a hotel, the railway station or the airport, and brings you back to it. The driver&apos;s name and number reach you before the pickup; the fare, with the days and anything at actual, is in writing before you leave.</p>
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
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Round trips from other cities</p>
                  <div className="mt-4"><Chips items={d.others.map((c) => ({ href: c.href, label: c.name }))} /></div>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {d.gallery.length >= 3 && (
        <Section tone="muted">
          <Heading kicker="In pictures" title={`${d.name}, where the trip starts and ends`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`Round trips from ${d.name}: the questions`} /></div>
      <CtaBand title={`Book a round trip from ${d.name}`} lede={`Two card fares, the same car and driver out and back; the figure in writing before the car reports.`} waText={waText} secondary={{ href: '/round-trip', label: 'Every round-trip route' }} />
    </Shell>
  );
}
