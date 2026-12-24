// src/components/round-trip/RoundTripRouteElevated.jsx
//
// A round trip on one corridor (new-pages list, phases 8 and 9) on the
// elevated template: the destination's photograph, the four vehicles priced by
// the family's own arithmetic (two engine one-way fares), how the two legs and
// the nights are billed, the drive as the corridor records describe it, the
// destination in pictures, and the pages around the corridor. The round-trip
// family's older pages keep their own template; this one is for the routes
// added in December 2026.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { CARS } from '@/utilis/roundTripNewRoutes';
import { Route as RouteIcon, Clock, Milestone, ArrowRight, MapPin } from '@/components/ui/icons';

const VEHICLES = [...CARS, { key: 'tempo', name: '12-seater Tempo Traveller', seats: '12 + driver', image: '/images/tempo/12_seater.jpg' }];

export default function RoundTripRouteElevated({ data: d }) {
  const { origin, destination, c, f } = d;
  const waText = `Hi, I want a round trip cab from ${origin} to ${destination} and back. Please share the fare.`;
  const nav = [
    { href: '#fare', label: 'The fare' },
    { href: '#how', label: 'Two legs, one car' },
    { href: '#drive', label: 'The drive' },
    ...(d.gallery.length >= 3 ? [{ href: '#pictures', label: destination }] : []),
    ...(d.links.length || d.others.length ? [{ href: '#around', label: 'Around it' }] : []),
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const perKm = { sedan: PER_KM.sedan, ertiga: PER_KM.ertiga, innova: PER_KM.innova, tempo: rateFrom('deluxe', 12) };
  return (
    <Shell>
      <SetStickyCta price={rupees(f.sedan)} label={`${origin} to ${destination} round trip`} whatsappText={waText} />
      <Hero
        crumbs={d.cityHref === '/round-trip' ? [{ href: '/round-trip', label: 'Round Trip Cabs' }, { label: `${origin} to ${destination}` }] : [{ href: '/round-trip', label: 'Round Trip Cabs' }, { href: d.cityHref, label: `From ${origin}` }, { label: destination }]}
        kicker={`${origin} → ${destination} → ${origin}`}
        title={`${origin} to ${destination} Round Trip Cab`}
        lead={d.lead}
        highlight={rupees(f.sedan)}
        highlightNote={`sedan, both legs, ${c.km} km each way`}
        bullets={['Same car and driver throughout', 'Two card fares, no surge', 'Tolls, parking and night allowance at actual']}
        image={d.image}
        imageAlt={d.hasDestPhoto ? `${destination}, the other end of the round trip from ${origin}` : `Round trip cab from ${origin} to ${destination}`}
        inset={d.inset}
        badge="Round trip"
        badges={[`${c.km} km each way`, ...(d.sameDayOk ? ['Same day possible'] : [])]}
        specs={[{ icon: RouteIcon, label: 'Each way', value: `${c.km} km` }, { icon: Clock, label: 'Drive', value: c.time || 'On the quote' }, { icon: Milestone, label: 'Billed', value: `${f.totalKm} km` }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: rupees(f.sedan), label: 'sedan, out and back' },
        { value: rupees(f.innova), label: 'Innova Crysta, out and back' },
        { value: `${c.km * 2} km`, label: `${origin} to ${destination} and home` },
        { value: c.time || `${OUTSTATION_MIN_KM} km`, label: c.time ? 'on the road each way' : 'a leg minimum' },
      ]} />
      <SectionNav items={nav} />

      {/* -------------------------------------------------------------- fare */}
      <Section id="fare">
        <Heading kicker="The fare" title={`${origin} to ${destination} and back, on the card`} desc={d.intro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VEHICLES.map((v) => (
            <li key={v.key} className="reveal-up">
              <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white/[0.03] ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image src={v.image} alt={`${v.name} for the ${origin} to ${destination} round trip`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4"><p className="font-display-serif text-lg font-bold leading-tight">{v.name}</p><p className="text-xs text-white/70">{v.seats}</p></div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display-serif text-3xl font-bold text-amber-300">{rupees(f[v.key])}</p>
                  <p className="mt-1 text-[13px] text-white/55">{v.key === 'tempo' ? `₹${perKm.tempo}/km on ${c.km * 2} km, both ways` : `two legs at ₹${perKm[v.key]}/km, each on the ${OUTSTATION_MIN_KM} km minimum`}</p>
                  {v.key !== 'tempo' && <p className="mt-auto pt-4 text-[12px] text-white/45">Each extra day {rupees(f.extraDay[v.key])}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In the fare', 'The car, fuel, the driver and AC, both legs'], ['At actual', 'Tolls, parking, state entry taxes'], ['A night away', "Driver's allowance, on the written fare"], ['Each extra day', `A day on the ${OUTSTATION_MIN_KM} km minimum`], ['Payment', 'After the trip, or as agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Why two one-way fares</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">The card prices a car by the kilometre with a {OUTSTATION_MIN_KM} km minimum for each day it is out. A round trip is two of those legs, {c.km} km each: {rupees(f.legSedan)} out and {rupees(f.legSedan)} back for a sedan{f.localPackage ? ', each leg quoted on the half-day package because the corridor is under the 100 km line' : ''}. Nothing is discounted and nothing is added; the same figure appears on the corridor page's round-trip column.</p>
            <div className="mt-5"><Chips items={[{ href: `/${d.a}-to-${d.b}`, label: 'The corridor page' }, { href: '/one-way-vs-round-trip-cab', label: 'One way or round trip' }, { href: '/round-trip', label: 'Every round trip' }].filter((x) => d.links.some((l) => l.href === x.href) || x.href === '/one-way-vs-round-trip-cab' || x.href === '/round-trip')} /></div>
          </Tile>
        </div>
      </Section>

      {/* --------------------------------------------------------------- how */}
      <Section id="how" tone="muted">
        <Heading kicker="Two legs, one car" title="How the days are counted" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Day out', text: `${origin} to ${destination}, ${c.km} km${c.time ? ` in about ${c.time}` : ''}: one leg on the ${OUTSTATION_MIN_KM} km minimum, ${rupees(f.legSedan)} in a sedan.` },
            { title: 'At the destination', text: `The car and the driver wait${d.sameDayOk ? '; the corridor record marks a same-day return as possible' : ''}. A night away adds the driver's allowance, at actual; the fare itself does not change.` },
            { title: 'Extra days', text: `Each further day the car is with you is a day on the minimum: ${rupees(f.extraDay.sedan)} sedan, ${rupees(f.extraDay.ertiga)} Ertiga, ${rupees(f.extraDay.innova)} Innova Crysta, plus the kilometres driven beyond it.` },
            { title: 'Day back', text: `${destination} to ${origin}, the second leg, the same figure as the first; the whole is on the written fare before you leave.` },
          ].map((s, i) => (
            <li key={s.title} className="reveal-up rounded-[1.75rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10">
              <span className="font-display-serif text-3xl font-bold text-amber-300">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-3 font-bold text-white">{s.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/60">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ------------------------------------------------------------- drive */}
      <Section id="drive">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The drive" title={`${origin} to ${destination} by road`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{c.description || `${c.km} km each way${c.time ? `, about ${c.time}` : ''}${c.highway ? ` via ${c.highway}` : ''}, with the same driver out and back.`}{c.highlights ? ` ${c.highlights}` : ''}</p>
            {c.bestTime && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base"><span className="font-semibold text-white/85">When to go: </span>{c.bestTime}</p>}
            {c.tip && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base"><span className="font-semibold text-white/85">Worth knowing: </span>{c.tip}</p>}
            {c.stops.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">On the way</p>
                <div className="mt-4"><Chips items={c.stops.map((s) => ({ label: s }))} /></div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            <KeyValue rows={[['Each way', `${c.km} km`], ['Drive time', c.time || 'On the quote'], ['Highway', c.highway || 'As the day\'s traffic decides'], ['Round trip', `${c.km * 2} km`], ['Same-day return', d.sameDayOk ? 'Possible, per the corridor record' : 'Your call; the fare is the same']]} />
          </div>
        </div>
      </Section>

      {d.gallery.length >= 3 && (
        <Section id="pictures" tone="muted">
          <Heading kicker="At the other end" title={`${destination}, in pictures`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      {(d.links.length > 0 || d.others.length > 0) && (
        <Section id="around">
          <Heading kicker="Around it" title={`This corridor on the site, and more from ${origin}`} />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {d.links.length > 0 && (
              <ul className="divide-y divide-white/[0.07] rounded-[1.5rem] bg-white/[0.03] px-5 ring-1 ring-inset ring-white/10">
                {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
              </ul>
            )}
            {d.others.length > 0 && (
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />Other round trips from {origin}</p>
                <div className="mt-4"><Chips items={d.others} /></div>
              </div>
            )}
          </div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${origin} to ${destination} round trip: the questions`} /></div>
      <CtaBand title={`Book the ${origin} to ${destination} round trip`} lede={`${rupees(f.sedan)} for a sedan out and back, the same car and driver throughout; the fare in writing before the day.`} waText={waText} secondary={{ href: d.cityHref, label: `Round trips from ${origin}` }} />
    </Shell>
  );
}
