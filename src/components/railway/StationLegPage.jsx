// src/components/railway/StationLegPage.jsx
//
// One journey from a railway station's exit (new-pages list, phases 10 and
// 11) on the elevated template: the destination's photograph, the four
// vehicles priced by the engine on the recorded distance, how the pickup at
// the station works, the drive, the destination in pictures, the station's
// other journeys and the corridor's pages.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { rupees, PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { rateFrom } from '@/utilis/groupVehicleRates';
import { Train, Route as RouteIcon, Clock, ArrowRight, MapPin } from '@/components/ui/icons';

export default function StationLegPage({ data: d }) {
  const waText = `Hi, I want a taxi from ${d.station.name} to ${d.destName}. My train number is ___. Please share the fare.`;
  const vehicles = [...d.cars.map((c) => ({ ...c, amount: d.fares[c.key].amount, note: d.local ? `4 hr / ${d.includedKm} km package` : `one way, ₹${PER_KM[c.key]}/km` })), { key: 'tempo', name: '12-seater Tempo Traveller', seats: '12 + driver', image: '/images/tempo/12_seater.jpg', amount: d.tempo, note: `₹${rateFrom('deluxe', 12)}/km, both ways` }];
  const nav = [
    { href: '#fare', label: 'The fare' },
    { href: '#station', label: 'At the station' },
    { href: '#drive', label: 'The drive' },
    ...(d.gallery.length >= 3 ? [{ href: '#pictures', label: d.destName }] : []),
    { href: '#around', label: 'Around it' },
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  return (
    <Shell>
      <SetStickyCta price={rupees(d.fares.sedan.amount)} label={`${d.shortName} to ${d.destName}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/railway-station-taxi', label: 'Railway Station Taxi' }, { href: `/railway-station-taxi/${d.stationSlug}`, label: d.shortName }, { label: d.destName }]}
        kicker={`${d.station.stationCode} · station taxi`}
        title={`${d.shortName} to ${d.destName} Taxi`}
        lead={d.lead}
        highlight={rupees(d.fares.sedan.amount)}
        highlightNote={d.local ? `sedan, 4 hr / ${d.includedKm} km package` : 'sedan, one way'}
        bullets={['The driver waits for your train', 'Fuel, driver and AC included', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={d.hasDestPhoto ? `${d.destName}, where the taxi from ${d.shortName} goes` : `Taxi from ${d.station.name}`}
        inset={d.inset}
        badge={d.station.stationCode}
        specs={[{ icon: RouteIcon, label: 'Distance', value: `${d.km} km` }, { icon: Clock, label: 'Drive', value: d.time || 'On the quote' }, { icon: Train, label: 'Station', value: d.station.stationCode }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: rupees(d.fares.sedan.amount), label: 'sedan, from the station exit' },
        { value: `${d.km} km`, label: `${d.shortName} to ${d.destName}` },
        { value: rupees(d.fares.innova.amount), label: 'Innova Crysta, seven seats' },
        { value: rupees(d.tempo), label: '12-seater tempo traveller, both ways' },
      ]} />
      <SectionNav items={nav} />

      <Section id="fare">
        <Heading kicker="The fare" title={`${d.shortName} to ${d.destName}, on the card`} desc={d.intro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <li key={v.key} className="reveal-up">
              <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white/[0.03] ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image src={v.image} alt={`${v.name} from ${d.station.name}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4"><p className="font-display-serif text-lg font-bold leading-tight">{v.name}</p><p className="text-xs text-white/70">{v.seats}</p></div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display-serif text-3xl font-bold text-amber-300">{rupees(v.amount)}</p>
                  <p className="mt-1 text-[13px] text-white/55">{v.note}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In the fare', 'The car, fuel, the driver, AC, the wait for the train'], ['At actual', 'Tolls, parking, state entry taxes'], ['Basis', d.local ? `Under 100 km: the 4 hour / ${d.includedKm} km package` : `One way, ${OUTSTATION_MIN_KM} km minimum applied once`], ['Return', 'Two one-way fares, the same car waiting'], ['Payment', 'After the trip, or as agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Why the figure is what it is</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">{d.local ? `The run is under 100 km, so the engine quotes the half-day package rather than the outstation card: 4 hours and ${d.includedKm} km with the car waiting, the distance beyond forty added at ₹${PER_KM.sedan}/km for a sedan, and never more than the outstation figure.` : `A drop is billed on the one-way distance with the ${OUTSTATION_MIN_KM} km minimum applied once: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga} for an Ertiga, ₹${PER_KM.innova} for an Innova Crysta. No return fare on a car; a tempo traveller is billed both ways because it comes back empty.`}</p>
          </Tile>
        </div>
      </Section>

      <Section id="station" tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="At the station" title={`Where the car waits at ${d.shortName}`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{d.station.cabWaitingPoint} The booking carries your train number; the driver tracks the train, waits if it runs late, and his name and number reach you before you arrive. For a late-night arrival the booking is confirmed the evening before.</p>
            {Array.isArray(d.station.tips) && d.station.tips.length > 0 && (
              <ul className="mt-6 space-y-2.5">
                {d.station.tips.slice(0, 4).map((t) => <li key={t} className="flex items-start gap-3 text-[15px] text-white/70"><Train className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{t}</li>)}
              </ul>
            )}
          </div>
          <div className="lg:col-span-5">
            <KeyValue rows={[['Station', d.station.name], ['Code', d.station.stationCode], ['City', d.station.city], ...(d.station.platforms ? [['Platforms', String(d.station.platforms)]] : []), ...(Array.isArray(d.station.nearbyLandmarks) && d.station.nearbyLandmarks.length ? [['Nearby', d.station.nearbyLandmarks.slice(0, 2).join(' · ')]] : [])]} />
          </div>
        </div>
      </Section>

      <Section id="drive">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker="The drive" title={`${d.shortName} to ${d.destName} by road`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{d.c.description || `${d.km} km${d.time ? `, about ${d.time}` : ''}${d.c.highway ? ` via ${d.c.highway}` : ''}, from the station exit to the door at ${d.destName}.`}{d.c.highlights ? ` ${d.c.highlights}` : ''}</p>
            {d.c.tip && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base"><span className="font-semibold text-white/85">Worth knowing: </span>{d.c.tip}</p>}
            {d.c.stops?.length > 0 && <div className="mt-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">On the way</p><div className="mt-4"><Chips items={d.c.stops.map((s) => ({ label: s }))} /></div></div>}
          </div>
          <div className="lg:col-span-5"><KeyValue rows={[['Distance', `${d.km} km`], ['Drive time', d.time || 'On the quote'], ['Highway', d.c.highway || "As the day's traffic decides"], ['Pickup', 'The station exit, name board'], ['Drop', `Any address in ${d.destName}`]]} /></div>
        </div>
      </Section>

      {d.gallery.length >= 3 && (
        <Section id="pictures" tone="muted">
          <Heading kicker="At the other end" title={`${d.destName}, in pictures`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <Section id="around">
        <Heading kicker="Around it" title={`Other journeys from ${d.shortName}, and this corridor on the site`} />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {d.otherLegs.length > 0 && <div><p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />From the same station</p><div className="mt-4"><Chips items={d.otherLegs} /></div></div>}
          {d.links.length > 0 && (
            <ul className="divide-y divide-white/[0.07] rounded-[1.5rem] bg-white/[0.03] px-5 ring-1 ring-inset ring-white/10">
              {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
            </ul>
          )}
        </div>
      </Section>

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${d.shortName} to ${d.destName}: the questions`} /></div>
      <CtaBand title={`Book the ${d.shortName} to ${d.destName} taxi`} lede={`${rupees(d.fares.sedan.amount)} for a sedan, the driver waiting at the exit for your train; the fare in writing before you arrive.`} waText={waText} secondary={{ href: `/railway-station-taxi/${d.stationSlug}`, label: `${d.shortName} taxi` }} />
    </Shell>
  );
}
