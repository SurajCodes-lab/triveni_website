// src/components/bus/BusSeaterCityPage.jsx
//
// One coach size, one city (new-pages list, phase 5): the elevated template
// (src/components/elevated) over getBusSeaterCityData(). Every figure is the bus
// card's or the daily minimum times the card's lower bound.
import { Shell, Hero, StatsBand, Section, Heading, Tile, KeyValue, CheckList, Chips, LinkCards, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import PublishedTerms from '@/components/seo/PublishedTerms';
import { OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { Users, IndianRupee, Clock, MapPin, Route as RouteIcon, Compass } from '@/components/ui/icons';

export default function BusSeaterCityPage({ data: d }) {
  const name = d.city.displayName;
  const routes = d.busFrom.length ? d.busFrom : d.corridors;
  const waText = `Hi, I want a ${d.coach.name} in ${name}. Please share the fare.`;

  return (
    <Shell>
      <SetStickyCta price={`From ₹${d.coach.from}/km`} label={`${d.seats} seater in ${name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/bus-routes', label: 'Bus Hire' }, { href: `/bus-hire/${d.citySlug}`, label: `Bus hire in ${name}` }, { label: `${d.seats} Seater` }]}
        kicker={`Bus hire · ${name} · ${d.seats} seats`}
        title={`${d.seats} Seater Bus on Rent in ${name}`}
        lead={d.intro}
        price={`₹${d.coach.from}`}
        bullets={['Driver, fuel and AC included', 'Billed both ways, 300 km a day minimum', 'Tolls and permits at actual']}
        image={d.coach.image}
        imageAlt={`${d.coach.name} on rent in ${name}`}
        badge={d.coach.name}
        specs={[{ icon: Users, label: 'Seats', value: String(d.seats) }, { icon: IndianRupee, label: 'Driver / day', value: d.coach.driverAllowance.replace('/day', '') }, { icon: Clock, label: 'Local 8 hr', value: d.localMin }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: `${d.seats}`, label: `seats, ${d.coach.capacity.toLowerCase()}` },
        { value: `₹${d.coach.from}`, label: 'per km outstation, the card\'s lower bound' },
        { value: rupees(d.coach.dayFare), label: `a ${OUTSTATION_MIN_KM} km day starts at` },
        { value: d.coach.driverAllowance.replace('/day', ''), label: "driver's allowance a day" },
      ]} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading kicker="The card, for this coach" title={`What the ${d.seats} seater costs from ${name}`} desc={`The published bus card read for one size. Outstation bills the distance both ways because the coach returns empty; the ${OUTSTATION_MIN_KM} km a day minimum applies once per day.`} />
            <div className="mt-8">
              <KeyValue rows={[
                ['Coach', d.coach.name],
                ['Capacity', d.coach.capacity],
                ['Rate per km, outstation', d.coach.band],
                [`A ${OUTSTATION_MIN_KM} km day from`, rupees(d.coach.dayFare)],
                ["Driver's allowance", d.coach.driverAllowance],
                ['Local day, 8 hrs / 100 km', d.localMin],
                ['Best for', d.coach.idealFor],
              ]} />
            </div>
          </div>
          <div>
            <Heading kicker="On board" title="What the coach carries" desc="The fit-out the card lists for this size, and what the fare covers." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Tile><p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">In the rate</p><div className="mt-3"><CheckList tone="emerald" items={[...d.coach.features, 'Fuel for the whole trip', 'Licensed heavy-vehicle driver']} /></div></Tile>
              <Tile><p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">At actual</p><div className="mt-3"><CheckList items={['Tolls and state entry taxes', 'Parking and permits', "Driver's allowance per day, as on the card", 'GST invoice on request']} /></div></Tile>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <Heading kicker="Other sizes" title={`The rest of the fleet in ${name}`} desc="Each size has its own page for this city where one is published; the 25-seater is on the city page." />
        <div className="mt-10">
          <PhotoCards items={d.otherSizes.map((b) => ({ href: b.href || `/bus-hire/${d.citySlug}`, image: b.image, title: b.name, meta: `${b.capacity} · ${b.idealFor}`, price: `₹${b.from}/km`, note: b.href ? null : 'On the city page' }))} />
        </div>
      </Section>

      {routes.length > 0 && (
        <Section>
          <Heading kicker="Where groups go from here" title={d.busFrom.length ? `Bus routes from ${name}` : `Journeys from ${name}`} desc={d.busFrom.length ? 'Each route has its own bus page with the distance, the drive and the fare for every coach.' : 'Each corridor page carries the distance, the drive and the fare for every vehicle, the coaches included.'} />
          <div className="mt-10">
            <LinkCards items={routes.slice(0, 8).map((r) => ({ href: r.href, kicker: r.type || 'Corridor', title: `${name} to ${r.name}`, meta: r.distance ? `${r.distance}${r.duration ? ` · ${r.duration}` : ''}` : null, cta: 'Fares and the drive' }))} />
          </div>
        </Section>
      )}

      {d.local && (
        <Section tone="muted">
          <Heading kicker={`Hiring a coach in ${name}`} title="What the road out of here is like" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[['Who books here', d.local.groupMix, Users], ['Where the group gets on', d.local.boarding, MapPin], ['What the roads allow', d.local.terrain, RouteIcon], ['Worth knowing', d.local.localNote, Compass]].filter(([, body]) => body).map(([t, body, Icon]) => (
              <Tile key={t} as="article">
                <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif text-xl font-bold">{t}</h3></div>
                <p className="mt-4 text-[15px] leading-relaxed text-white/65">{body}</p>
              </Tile>
            ))}
          </div>
        </Section>
      )}

      {(d.gallery || []).length > 0 && (
        <Section>
          <Heading kicker="In pictures" title={d.galleryTitle} desc="Photographs from the site's own bank." />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading kicker="Also in this city" title={`Bus hire in ${name}, and the smaller vehicles`} />
            <div className="mt-6"><Chips items={[{ href: `/bus-hire/${d.citySlug}`, label: `All coaches in ${name}`, note: '22 to 56 seats' }, ...d.stands.map((s) => ({ href: s.href, label: s.name, note: 'bus stand' })), ...(d.tempoHref ? [{ href: d.tempoHref, label: `Tempo traveller in ${name}`, note: '12 to 26 seats' }] : []), ...d.seaterLinks.map((l) => ({ href: l.href, label: `Tempo ${l.label}` }))]} /></div>
          </div>
          <div>
            <Heading kicker="Elsewhere in the NCR" title={`${d.seats} seater buses in other cities`} />
            <div className="mt-6"><Chips items={d.otherCities.map((c) => ({ href: c.href, label: c.name }))} /></div>
          </div>
        </div>
      </Section>

      <PublishedTerms hire="group" className="bg-white/[0.025] py-12 md:py-16 text-white [&_h2]:text-white [&_p]:text-white/65 [&_dt]:text-white/50 [&_dd]:text-white/80 [&_.bg-canvas]:bg-white/[0.03] [&_.border-line]:border-white/10" />
      <FaqGrid faqs={d.faqs} title={`${d.seats} seater bus in ${name}: your questions`} />
      <CtaBand title={`Book the ${d.seats} seater in ${name}`} lede={`Tell us the date, the headcount and where you are going. Dispatch confirms the coach and the fare in writing, ${d.coach.band} on the distance both ways.`} waText={waText} secondary={{ href: `/bus-hire/${d.citySlug}`, label: `All coaches in ${name}` }} />
    </Shell>
  );
}
