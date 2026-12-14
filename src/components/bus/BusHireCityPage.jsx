// src/components/bus/BusHireCityPage.jsx
//
// The bus-and-coach hire CITY page (new-pages list, phase 4; moved onto the
// elevated template on 14 December 2026 when the client asked for the group
// pages to be less plain). Every figure is the bus card's (busFleet.js) or the
// daily minimum times the card's lower bound. The city's own notes come from the
// Week 55 per-city record where one exists; the routes are the bus pages built
// from the city, or the corridor pages where the bus family has none yet; the
// photographs are the coaches and the city's own from the bank.
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, Chips, LinkCards, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import PublishedTerms from '@/components/seo/PublishedTerms';
import { OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { Users, IndianRupee, Clock, MapPin, Route as RouteIcon, Compass, Bus } from '@/components/ui/icons';

export default function BusHireCityPage({ data }) {
  const { city, fleet, smallest, largest, busFrom, corridors, stands, local, seaterLinks, tempoHref, intro, faqs, otherCities, seaterPages = [], gallery = [], galleryTitle, image } = data;
  const name = city.displayName;
  const routes = busFrom.length ? busFrom : corridors;
  const waText = `Hi, I want to hire a bus in ${name}. Please share the coach sizes and the fare.`;
  const nav = [
    { href: '#coaches', label: 'The coaches', count: fleet.length },
    ...(routes.length ? [{ href: '#routes', label: busFrom.length ? 'Bus routes' : 'Journeys', count: routes.length }] : []),
    ...(local ? [{ href: '#city', label: `In ${name}` }] : []),
    ...(seaterPages.length ? [{ href: '#sizes', label: 'By size', count: seaterPages.length }] : []),
    { href: '#questions', label: 'Questions', count: faqs.length },
  ];

  return (
    <Shell>
      <SetStickyCta price={`From ₹${smallest.from}/km`} label={`Bus hire in ${name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/bus-routes', label: 'Bus Hire' }, { label: name }]}
        kicker={`Bus and coach hire · ${name}`}
        title={`Bus Hire in ${name}`}
        lead={intro}
        price={`₹${smallest.from}`}
        priceUnit={`/km, ${smallest.seats}-seater, both ways`}
        bullets={['Licensed heavy-vehicle drivers', 'Fuel and AC in the rate', 'Tolls and permits at actual']}
        image={image || smallest.image}
        imageAlt={`Bus hire in ${name}`}
        badge={`${smallest.seats} to ${largest.seats} seats`}
        specs={[{ icon: Bus, label: 'Coaches', value: String(fleet.length) }, { icon: IndianRupee, label: 'Driver / day from', value: smallest.driverAllowance.replace('/day', '') }, { icon: Clock, label: 'Local 8 hr from', value: smallest.localMinimum.replace(' (8 hrs / 100 km)', '') }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: `₹${smallest.from}/km`, label: `${smallest.seats}-seater, the card's lower bound` },
        { value: rupees(smallest.dayFare), label: `a ${OUTSTATION_MIN_KM} km day starts at` },
        { value: `${smallest.seats} to ${largest.seats}`, label: 'seats across eight coaches' },
        { value: smallest.driverAllowance.replace('/day', ''), label: "driver's allowance a day, from" },
      ]} />
      <SectionNav items={nav} />

      {/* ------------------------------------------------- the coaches, as the card has them */}
      <Section id="coaches">
        <Heading kicker="Pick the coach" title={`Which bus for your ${name} group`} desc={`The published bus card, read for ${name}: the rate band per kilometre, what a ${OUTSTATION_MIN_KM} km day starts at, the driver's daily allowance and the local 8-hour package. Outstation bills the distance both ways because the coach returns empty.`} />
        <div className="mt-10 overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[800px] text-left text-[15px]">
            <caption className="sr-only">Coach sizes, rates and minimums for bus hire in {name}</caption>
            <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
              <tr>
                <th scope="col" className="px-5 py-3">Coach</th>
                <th scope="col" className="px-5 py-3">Rate per km</th>
                <th scope="col" className="px-5 py-3">A {OUTSTATION_MIN_KM} km day from</th>
                <th scope="col" className="px-5 py-3">Driver allowance</th>
                <th scope="col" className="px-5 py-3">Local day, 8 hrs / 100 km</th>
                <th scope="col" className="px-5 py-3"><span className="sr-only">Enquire</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {fleet.map((b) => (
                <tr key={b.seats} className="hover:bg-white/[0.03]">
                  <th scope="row" className="px-5 py-4 font-display-serif text-base font-bold">{b.name}<span className="block font-sans text-xs font-medium text-white/45">{b.idealFor}</span></th>
                  <td className="px-5 py-4 text-white/85">{b.band}</td>
                  <td className="px-5 py-4 font-bold text-amber-300">{rupees(b.dayFare)}</td>
                  <td className="px-5 py-4 text-white/70">{b.driverAllowance}</td>
                  <td className="px-5 py-4 text-white/70">{b.localMinimum.replace(' (8 hrs / 100 km)', '')}</td>
                  <td className="px-5 py-4 text-right"><a href={`https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want a ${b.name} in ${name}. Please share the fare.`)}`} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-sm font-semibold text-white/80 underline-offset-4 hover:text-amber-200 hover:underline">Get a quote</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13px] text-white/45">Fuel and AC are in the rate. Tolls, parking, state permits and entry taxes are billed at actual and itemised. GST invoice on request.</p>
        <div className="mt-10"><PhotoCards items={fleet.map((b) => ({ href: seaterPages.find((p) => p.seats === b.seats)?.href || null, image: b.image, title: b.name, meta: `${b.capacity} · ${b.idealFor}`, price: `₹${b.from}/km`, priceLabel: 'from' }))} /></div>
      </Section>

      {/* -------------------------------------------------------- routes */}
      {routes.length > 0 && (
        <Section tone="muted" id="routes">
          <Heading kicker="Where groups go from here" title={busFrom.length ? `Bus routes from ${name}` : `Journeys from ${name}`} desc={busFrom.length ? 'Each route has its own bus page with the distance, the drive and the fare for every coach.' : 'Each corridor page carries the distance, the drive and the fare for every vehicle, the coaches included.'} />
          <div className="mt-10"><LinkCards items={routes.slice(0, 12).map((r) => ({ href: r.href, kicker: r.type || 'Corridor', title: `${name} to ${r.name}`, meta: r.distance ? `${r.distance}${r.duration ? ` · ${r.duration}` : ''}` : null, cta: 'Fares and the drive' }))} /></div>
        </Section>
      )}

      {/* -------------------------------------------------- this city, in its own words */}
      {local && (
        <Section id="city">
          <Heading kicker={`Hiring a coach in ${name}`} title="What the road out of here is like" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[['Who books here', local.groupMix, Users], ['Where the group gets on', local.boarding, MapPin], ['What the roads allow', local.terrain, RouteIcon], ['Worth knowing', local.localNote, Compass]].filter(([, body]) => body).map(([t, body, Icon]) => (
              <Tile key={t} as="article">
                <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif text-xl font-bold">{t}</h3></div>
                <p className="mt-4 text-[15px] leading-relaxed text-white/65">{body}</p>
              </Tile>
            ))}
          </div>
        </Section>
      )}

      {gallery.length > 0 && (
        <Section tone="muted">
          <Heading kicker="In pictures" title={galleryTitle} desc="Photographs from the site's own bank." />
          <div className="mt-10"><Gallery items={gallery} /></div>
        </Section>
      )}

      {/* ------------------------------------------- sizes, stands, smaller vehicles */}
      <Section id="sizes">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading kicker="By size" title={seaterPages.length ? `One page per coach size in ${name}` : `Fewer than ${smallest.seats} people?`} desc={seaterPages.length ? 'Each size with its own band, day figure and allowance, read for this city.' : `A tempo traveller seats 12 to 26 and is the smaller group vehicle in ${name}.`} />
            <div className="mt-6"><Chips items={[...seaterPages.map((p) => ({ href: p.href, label: `${p.seats} seater bus` })), ...(tempoHref ? [{ href: tempoHref, label: `Tempo traveller in ${name}`, note: '12 to 26 seats' }] : []), ...seaterLinks.map((l) => ({ href: l.href, label: `Tempo ${l.label}` }))]} /></div>
          </div>
          <div>
            <Heading kicker={stands.length ? 'Arriving by road' : 'Elsewhere'} title={stands.length ? `Bus stands in ${name}` : 'Bus hire in other cities'} desc={stands.length ? 'A coach can meet a party at the terminal; the stand pages give the pickup point and the local cab fares from it.' : 'The same card and the same dispatch desk, with each city\'s own routes and boarding notes.'} />
            <div className="mt-6"><Chips items={stands.length ? stands.map((s) => ({ href: s.href, label: s.name, note: s.area })) : otherCities.map((c) => ({ href: `/bus-hire/${c.slug}`, label: c.name }))} /></div>
          </div>
        </div>
        {stands.length > 0 && (
          <div className="mt-10">
            <Heading kicker="Elsewhere" title="Bus hire in other cities" />
            <div className="mt-6"><Chips items={otherCities.map((c) => ({ href: `/bus-hire/${c.slug}`, label: c.name }))} /></div>
          </div>
        )}
      </Section>

      <PublishedTerms hire="group" className="bg-white/[0.025] py-12 md:py-16 text-white [&_h2]:text-white [&_p]:text-white/65 [&_dt]:text-white/50 [&_dd]:text-white/80 [&_.bg-canvas]:bg-white/[0.03] [&_.border-line]:border-white/10" />
      <div id="questions"><FaqGrid faqs={faqs} title={`Bus hire in ${name}: your questions`} /></div>
      <CtaBand title={`Hire a bus in ${name}`} lede={`Tell us the date, the group size and where you are going. Dispatch confirms the coach and the fare in writing, from ₹${smallest.from} to ₹${largest.from} per kilometre by size.`} waText={waText} secondary={{ href: '/bus-routes', label: 'All bus routes' }} />
    </Shell>
  );
}
