// src/components/vehicle-hire/VehicleCityHirePage.jsx
//
// One car in one city (new-pages list, phases 6 and 7): /dzire-hire/{city},
// /ertiga-hire/{city}, /innova-crysta-hire/{city} and /fortuner-hire/{city} on
// the elevated template. The hero is the city's own photograph with the car
// inset; the fares are the engine's; the corridors are the pages the site has
// built out of the city, each with the distance the corridor datasets hold and
// the fare that distance produces for this car. A vehicle no card prices (the
// Fortuner) shows no rate anywhere: the page says the trip is quoted in writing
// and puts the Innova Crysta's card figures beside it for scale.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, CheckList, Chips, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { Users, Briefcase, Fuel, Route as RouteIcon, MapPin, ArrowRight } from '@/components/ui/icons';

export default function VehicleCityHirePage({ data: d }) {
  const { spec, name, hire, hasCard } = d;
  const an = /^[aeiou]/i.test(spec.name) ? 'an' : 'a';
  const waText = hasCard ? `Hi, I want to hire ${an} ${spec.name} in ${name}. Please share the fare.` : `Hi, I want to hire ${an} ${spec.name} in ${name}. Please share a written quote.`;
  const withPhoto = d.corridors.filter((c) => c.image);
  const noPhoto = d.corridors.filter((c) => !c.image);
  const otherWithPhoto = d.otherCities.filter((c) => c.image).slice(0, 8);
  const otherRest = d.otherCities.filter((c) => !otherWithPhoto.includes(c));
  const nav = [
    { href: '#fares', label: hasCard ? 'Fares' : 'The quote' },
    ...(d.corridors.length ? [{ href: '#routes', label: `Out of ${name}`, count: d.corridors.length }] : []),
    { href: '#city', label: `In ${name}` },
    { href: '#car', label: 'The car' },
    ...(d.gallery.length >= 3 ? [{ href: '#pictures', label: 'In pictures' }] : []),
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const luggageShort = spec.luggage.replace(/ bags?$/, '');
  const stats = hasCard ? [
    { value: `₹${d.perKm}`, label: 'per km, outstation' },
    { value: rupees(d.dayFare), label: `a ${OUTSTATION_MIN_KM} km day out of ${name}` },
    { value: rupees(d.local), label: `4 hr / ${d.includedKm} km half day in ${name}` },
    d.corridors.length ? { value: String(d.corridors.length), label: `corridors out of ${name}` } : { value: spec.seating, label: 'seats, plus the driver' },
  ] : [
    { value: spec.seating, label: 'seats, plus the driver' },
    { value: luggageShort, label: 'bags in the boot' },
    { value: `₹${d.ref.perKm}`, label: `per km, ${d.ref.label} on the card, for scale` },
    d.corridors.length ? { value: String(d.corridors.length), label: `corridors out of ${name}` } : { value: `${OUTSTATION_MIN_KM} km`, label: 'a day minimum, the fleet\'s basis' },
  ];
  const specRows = [
    ['Seats', spec.seating],
    ['Luggage', spec.luggage],
    ['Fuel', spec.fuelType],
    ['Transmission', hire.transmission],
    ['Engine', hire.specs?.engine],
    ['Mileage', hire.specs?.mileage],
    ['Boot', hire.specs?.bootSpace],
  ].filter(([, v]) => v);
  const features = [...new Set([...(spec.features || []), ...(hire.features || [])])];
  const compareNote = d.type === 'dzire'
    ? 'Two or three travellers with ordinary luggage: the Dzire. A family of five or six: the Ertiga. Seven, or the road to the hills in comfort: the Innova Crysta.'
    : d.type === 'ertiga'
      ? 'A sedan for two or three; the Ertiga for a family of five or six; the Innova Crysta for seven, or the hills in comfort.'
      : d.type === 'innova-crysta'
        ? 'The Innova Crysta for seven with their luggage or a long day in the hills; the Ertiga does six for less; the sedan is the economical car for two or three.'
        : 'The Fortuner for the roads and the occasion; the Innova Crysta for the same seven seats at the card rate; the Ertiga for six.';

  return (
    <Shell>
      <SetStickyCta price={hasCard ? `₹${d.perKm}/km` : 'Written quote'} label={`${spec.name} in ${name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: d.T.nationalHref, label: d.T.crumbLabel }, { label: name }]}
        kicker={`${d.T.short} hire · ${name}`}
        title={`${spec.name} Hire in ${name}`}
        lead={d.lead}
        price={hasCard ? `₹${d.perKm}` : null}
        highlight={hasCard ? null : 'Quoted in writing for the trip'}
        highlightNote={hasCard ? null : `${d.ref.label} ₹${d.ref.perKm}/km on the card beside it`}
        bullets={['Fuel, driver and AC included', `${OUTSTATION_MIN_KM} km a day minimum outstation`, 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${name}, where the ${spec.name} picks up` : `${spec.name} on rent in ${name}`}
        inset={d.inset}
        badge={spec.type}
        badges={d.corridors.length ? [`${d.corridors.length} corridors`] : []}
        specs={[{ icon: Users, label: 'Seats', value: spec.seating }, { icon: Briefcase, label: 'Luggage', value: luggageShort }, { icon: Fuel, label: 'Fuel', value: spec.fuelType }]}
        waText={waText}
      />
      <StatsBand stats={stats} />
      <SectionNav items={nav} />

      {/* ------------------------------------------------------------- fares */}
      <Section id="fares">
        <Heading kicker={hasCard ? 'What it costs' : 'How it is quoted'} title={hasCard ? `The ${spec.name} in ${name}, on the card` : `The ${spec.name} in ${name}, quoted in writing`} desc={d.intro} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {hasCard ? (
            <>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Half day in {name}</p>
                <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">{rupees(d.local)}</p>
                <p className="mt-2 text-sm text-white/60">4 hours and {d.includedKm} km, the car waiting at every stop. Distance beyond {d.includedKm} km at ₹{d.perKm}/km.</p>
              </Tile>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">A day out of {name}</p>
                <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">{rupees(d.dayFare)}</p>
                <p className="mt-2 text-sm text-white/60">₹{d.perKm}/km on a {OUTSTATION_MIN_KM} km a day minimum; beyond that, the distance driven at the same rate. Night allowance at actual.</p>
              </Tile>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">One-way drop</p>
                <p className="font-display-serif mt-3 text-4xl font-bold text-amber-300">₹{d.perKm}<span className="text-lg text-white/50">/km</span></p>
                <p className="mt-2 text-sm text-white/60">On the one-way distance with the minimum applied once; under 100 km a trip is quoted on the half-day package instead. The corridors below carry the figure.</p>
              </Tile>
            </>
          ) : (
            <>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Half day in {name}</p>
                <p className="font-display-serif mt-3 text-3xl font-bold text-amber-300">Written quote</p>
                <p className="mt-2 text-sm text-white/60">4 hours and {d.includedKm} km with the car waiting, the figure on the quote before the day. On the card the {d.ref.label} is {rupees(d.ref.local)} for the same package.</p>
              </Tile>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">A day out of {name}</p>
                <p className="font-display-serif mt-3 text-3xl font-bold text-amber-300">Written quote</p>
                <p className="mt-2 text-sm text-white/60">Billed like the rest of the fleet: the distance driven with a {OUTSTATION_MIN_KM} km a day minimum, night allowance at actual. On the card the {d.ref.label} is {rupees(d.ref.dayFare)} for the day.</p>
              </Tile>
              <Tile>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">What the quote names</p>
                <p className="font-display-serif mt-3 text-3xl font-bold text-amber-300">The car, the days, the km</p>
                <p className="mt-2 text-sm text-white/60">The {spec.name}, fuel, the driver and AC in the figure; tolls, parking and state taxes listed at actual; nothing added at the end that was not on the quote.</p>
              </Tile>
            </>
          )}
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In every fare', 'Fuel, the driver and AC'], ['At actual', 'Tolls, parking, state taxes'], ['Overnight', "Driver's night allowance, stated in writing"], ['Booking fee', 'None; no surge pricing'], ['Payment', 'After the trip, or as agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{spec.name} beside the rest of the fleet</p>
            <ul className="mt-4 divide-y divide-white/[0.07]">
              <li className="flex items-center justify-between py-3 text-sm"><span className="font-semibold text-white">{spec.name}</span><span className="text-amber-300">{hasCard ? `₹${d.perKm}/km · ${rupees(d.local)} half day` : 'written quote'}</span></li>
              {d.compare.map((c) => (
                <li key={c.key} className="flex items-center justify-between py-3 text-sm">
                  <Link href={c.href} className="text-white/80 hover:text-amber-200">{c.label}</Link>
                  <span className="text-white/60">₹{c.perKm}/km · {rupees(c.local)} half day</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-white/50">{compareNote}</p>
          </Tile>
        </div>
      </Section>

      {/* ------------------------------------------------------------ routes */}
      {d.corridors.length > 0 && (
        <Section id="routes" tone="muted">
          <Heading kicker={`Out of ${name}`} title={`Where the ${spec.name} goes from ${name}`} desc={hasCard ? `Every corridor the site has built out of ${name}, with the road distance it records and the one-way fare for the ${spec.name} at ₹${d.perKm}/km with the ${OUTSTATION_MIN_KM} km minimum; a trip under 100 km is quoted on the half-day package.` : `Every corridor the site has built out of ${name}, with the road distance it records and the drive; the ${spec.name} is quoted in writing for each, and the corridor page carries the card fares of the rest of the fleet.`} />
          {withPhoto.length > 0 && (
            <div className="mt-10">
              <PhotoCards featured items={withPhoto.slice(0, 9).map((c) => ({ href: c.href, image: c.image, alt: `${name} to ${c.name} by ${spec.name}`, title: `${name} to ${c.name}`, meta: [c.km ? `${c.km} km` : null, c.duration].filter(Boolean).join(' · ') || null, price: c.fare ? rupees(c.fare) : null, priceLabel: c.localPackage ? 'half-day package' : 'one way', cta: hasCard ? 'Fares and the drive' : 'Distance and the drive' }))} />
            </div>
          )}
          {(noPhoto.length > 0 || withPhoto.length > 9) && (
            <div className="mt-6"><Chips items={[...withPhoto.slice(9), ...noPhoto].map((c) => ({ href: c.href, label: `${name} to ${c.name}`, note: [c.km ? `${c.km} km` : null, c.fare ? rupees(c.fare) : null].filter(Boolean).join(' · ') || undefined }))} /></div>
          )}
          {d.vehicleRoutes.length > 0 && (
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{spec.name} route pages from {name}</p>
              <div className="mt-4"><Chips items={d.vehicleRoutes.map((r) => ({ href: r.href, label: `${name} to ${r.name}`, note: r.meta || undefined }))} /></div>
            </div>
          )}
          {d.inbound.length > 0 && (
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Reaching {name}</p>
              <div className="mt-4"><Chips items={d.inbound.map((r) => ({ href: r.href, label: `${r.name} to ${name}` }))} /></div>
            </div>
          )}
        </Section>
      )}

      {/* ------------------------------------------------------------- city */}
      <Section id="city">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker={`In ${name}`} title={`A half day in ${name} in the ${spec.name}`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">
              {hasCard
                ? <>The half-day package is {rupees(d.local)} for 4 hours and {d.includedKm} km: one car and one driver for the morning or the afternoon, waiting at every stop, with no re-booking between them. Hours or kilometres beyond the package are added at the published rate and written on the fare before the day. A full day in the city, or a day out of it, is billed on the {OUTSTATION_MIN_KM} km minimum at ₹{d.perKm}/km.</>
                : <>The half day is 4 hours and {d.includedKm} km: one car and one driver for the morning or the afternoon, waiting at every stop, with no re-booking between them. The {spec.name} is quoted in writing for it, and for a full day in the city or a day out of it, on the same {OUTSTATION_MIN_KM} km a day basis as the rest of the fleet; the figure is on the quote before the day.</>}
            </p>
            {d.localTips && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base">{d.localTips}</p>}
            {d.places.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Where a half day goes</p>
                <div className="mt-4"><Chips items={d.places.map((p) => ({ label: p }))} /></div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            {d.pickupAreas.length > 0 && (
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />Pickup across {name}</p>
                <div className="mt-4"><Chips items={d.pickupAreas.map((p) => ({ label: p }))} /></div>
                <p className="mt-4 text-[13px] text-white/50">And anywhere else in the city, the railway station and the airport where there is one; the driver&apos;s name and number are shared before the pickup.</p>
              </Tile>
            )}
            {d.links.length > 0 && (
              <div className={d.pickupAreas.length ? 'mt-5' : ''}>
                <Tile>
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><RouteIcon className="h-4 w-4" aria-hidden="true" />More for {name}</p>
                  <ul className="mt-4 divide-y divide-white/[0.07]">
                    {d.links.map((l) => (
                      <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>
                    ))}
                  </ul>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------------- car */}
      <Section id="car" tone="muted">
        <Heading kicker="The car" title={hire.tagline ? `${spec.name}: ${hire.tagline}` : spec.name} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/10">
              <Image src={spec.image} alt={`${spec.name} on rent in ${name}`} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="font-display-serif text-2xl font-bold">{spec.name}</p>
                <p className="mt-1 text-sm text-white/70">{spec.type} · {spec.seating} seats · {spec.luggage}</p>
              </div>
            </div>
            {features.length > 0 && <div className="mt-6"><Chips items={features.map((f) => ({ label: f }))} /></div>}
          </div>
          <div className="lg:col-span-5">
            <KeyValue rows={specRows} />
            {Array.isArray(hire.bestFor) && hire.bestFor.length > 0 && (
              <div className="mt-5">
                <Tile>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Best for</p>
                  <div className="mt-4"><CheckList items={hire.bestFor} /></div>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- pictures */}
      {d.gallery.length >= 3 && (
        <Section id="pictures">
          <Heading kicker="In pictures" title={`${name}, where the car waits`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      {/* ------------------------------------------------------ other cities */}
      {d.otherCities.length > 0 && (
        <Section tone="muted">
          <Heading kicker="Other cities" title={`${spec.name} hire elsewhere in the north`} />
          {otherWithPhoto.length > 0 && <div className="mt-10"><PhotoCards items={otherWithPhoto.map((c) => ({ href: c.href, image: c.image, alt: `${spec.name} hire in ${c.name}`, title: c.name, meta: hasCard ? `${spec.name} · ₹${d.perKm}/km` : `${spec.name} · written quote` }))} /></div>}
          {otherRest.length > 0 && <div className="mt-6"><Chips items={otherRest.map((c) => ({ href: c.href, label: c.name }))} /></div>}
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${spec.name} in ${name}: the questions`} /></div>
      <CtaBand title={`Book ${an} ${spec.name} in ${name}`} lede={hasCard ? `₹${d.perKm}/km outstation, ${rupees(d.local)} for a half day in the city. Fuel, the driver and AC included; the fare in writing before the day.` : `Quoted in writing for the trip, the vehicle named; fuel, the driver and AC included. Say the dates and the destination.`} waText={waText} secondary={d.links[0] ? { href: d.links[0].href, label: d.links[0].label } : undefined} />
    </Shell>
  );
}
