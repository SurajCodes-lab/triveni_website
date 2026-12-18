// src/components/tempo/elevated/VehicleCityElevated.jsx
//
// A vehicle-type CITY page (the Maharaja Tempo Traveller in a city first) on
// the elevated template (December 2026 revamp). Replaces
// VehicleCityPictorialClient for that vehicle behind the same data contract
// from vehicleCityRoutePage.js; Force Urbania keeps the pictorial client. Same
// H1, lead, quick answer, fares, routes, fleet, FAQs and links; the city's own
// photograph and the destinations' photographs carry the page. Server-
// rendered: the enquiry form is the one island.
import Image from 'next/image';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, Chips, PhotoCards, Gallery, FaqGrid, wa } from '@/components/elevated/Elevated';
import { TrustTiles } from './TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import PublishedTerms from '@/components/seo/PublishedTerms';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import AdventureActivities from '@/components/content/AdventureActivities';
import { groupDigits } from '@/utilis/pricing';
import { placeHero, placeGallery, isPlacePhoto } from '@/utilis/placeImages';
import { resolveRouteMetrics } from '@/utilis/routeMetrics';
import { VERIFIED } from '@/lib/seo/business-rating';
import { Users, Clock, Landmark, Building2, Heart, Briefcase, Plane, GraduationCap, BadgeCheck, Shield, Headphones, Snowflake, Phone, CheckCircle2, Route as RouteIcon, IndianRupee } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const TERMS_DARK = 'bg-white/[0.025] py-12 md:py-16 text-white [&_h2]:text-white [&_h3]:text-white [&_p]:text-white/65 [&_dt]:text-white/50 [&_dd]:text-white/80 [&_li]:text-white/70 [&_.bg-canvas]:bg-white/[0.03] [&_.bg-canvas-2]:bg-white/[0.05] [&_.border-line]:border-white/10 [&_.text-ink]:text-white [&_.text-ink-secondary]:text-white/65 [&_.text-ink-muted]:text-white/50';

export default function VehicleCityElevated({ data, adventurePath }) {
  const { vehicle: v, cityData, cityLocal, vehicleProfile, routes = [], fleet = [], cityFaqs = [], topDestinations = [], allCities = [], otherVehicleTypes = [] } = data;
  const waText = `Hi, I want to book a ${v.type} in ${cityData.name}. Please share availability and fare.`;
  const heroImage = placeHero(cityData.name) || (isPlacePhoto(cityData.image) ? cityData.image : null) || cityData.image;
  const gallery = placeGallery(cityData.name, 8);
  const nav = [
    { href: '#fares', label: 'Fares', count: fleet.length },
    ...(topDestinations.length ? [{ href: '#routes', label: 'Routes', count: routes.length }] : []),
    ...(cityLocal ? [{ href: '#city', label: `In ${cityData.name}` }] : []),
    { href: '#fleet', label: 'The fleet' },
    ...(gallery.length ? [{ href: '#pictures', label: 'In pictures', count: gallery.length }] : []),
    { href: '#faq', label: 'Questions', count: cityFaqs.length },
  ];

  return (
    <Shell>
      <SetStickyCta price={`From ₹${groupDigits(v.lowPrice)}/km`} label={`${v.heroLabel} · ${cityData.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: v.hubHref, label: v.heroLabel }, { label: cityData.name }]}
        kicker={routes.length > 0 ? `${cityData.region} · ${routes.length}+ routes` : cityData.region}
        title={`${v.heroLabel} in ${cityData.name}`}
        lead={`${cityData.description} Book a ${v.capacity.toLowerCase()} air-conditioned ${v.type.toLowerCase()} with an experienced driver — fuel included, transparent per-kilometre pricing, and the same vehicle with you for the whole trip.`}
        price={`₹${groupDigits(v.lowPrice)}`}
        priceUnit="/km, fuel and driver included"
        bullets={[v.capacity, 'Fully AC fleet', 'Driver & fuel included']}
        image={heroImage}
        imageAlt={`${v.type} on rent in ${cityData.name} — ${cityData.landmark}`}
        badge={cityData.name}
        badges={routes.length ? [`${routes.length} routes`] : []}
        inset={fleet[0]?.image && fleet[0].image !== heroImage ? { src: fleet[0].image, alt: fleet[0].name } : undefined}
        specs={[{ icon: RouteIcon, label: 'Routes', value: String(routes.length || '—') }, { icon: IndianRupee, label: 'From', value: `₹${groupDigits(v.lowPrice)}/km` }, { icon: Users, label: 'Seats', value: v.capacity.split(' ').slice(0, 3).join(' ') }]}
        waText={waText}
      />

      {/* ------------------------------------------------------ quick answer */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="rounded-[2rem] bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">In short</p>
          <p className="speakable-lead mt-2 text-[15px] leading-relaxed text-white/75 sm:text-base">
            A {v.type.toLowerCase()} in {cityData.name} costs{' '}
            <strong className="text-white">₹{groupDigits(v.lowPrice)} to ₹{groupDigits(v.highPrice)} per kilometre</strong>{' '}
            depending on the seater, or <strong className="text-white">{v.localRate}</strong> for a local
            day package covering {v.localKm}. Fuel and an experienced driver are included; tolls, parking and
            state permits are billed at actuals. {routes.length > 0 ? <>We run {routes.length}+ outstation routes from {cityData.name}</> : <>We run outstation trips from {cityData.name}</>}
            {cityData.popularDestinations?.length ? `, most often to ${cityData.popularDestinations.slice(0, 3).join(', ')}` : ''}.
          </p>
        </div>
      </div>

      <StatsBand stats={[
        { value: `₹${groupDigits(v.lowPrice)}/km`, label: 'outstation, from' },
        { value: v.localRate, label: `a local day, ${v.localKm}` },
        { value: String(routes.length || fleet.length), label: routes.length ? `routes from ${cityData.name}` : 'seaters in the fleet' },
        { value: `${VERIFIED.ratingValue}★`, label: `${VERIFIED.reviewCount} reviews on ${VERIFIED.source}` },
      ]} />
      <SectionNav items={nav} />

      {/* -------------------------------------------------------- why here */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Heading kicker="Local knowledge" title={`Group travel from ${cityData.name}`} />
            <p className="mt-6 text-base leading-relaxed text-white/65">{cityData.description} For a group, the practical advantage of one {v.type.toLowerCase()} over several cars is that everybody arrives together, the luggage travels in one place, and there is a single fare rather than four to reconcile at the end.</p>
            <p className="mt-3 text-base leading-relaxed text-white/65">The same vehicle and driver stay with you for the whole itinerary, including sightseeing once you arrive. On a hill route that matters more than it sounds — arranging local transport at the destination at short notice is both dearer and less reliable.</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {[['Landmark', cityData.landmark, Landmark], ['State', cityData.state, Building2], ['Fleet range', v.capacity, Users], ['Local package', v.localKm, Clock]].map(([label, value, I]) => (
                <div key={label} className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-inset ring-white/10"><dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-white/45"><I className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{label}</dt><dd className="mt-1 text-sm font-bold">{value}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/15 shadow-2xl"><Image src={fleet[0]?.image || cityData.image} alt={`${v.type} interior`} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" /></div>
        </div>
      </Section>

      <GroupVehicleProfileSection profile={vehicleProfile} label={v.heroLabel} place={cityData.name} tone="dark" />

      {cityLocal && (
        <Section id="city">
          <Heading kicker="On the ground" title={`Hiring a group vehicle in ${cityData.name}`} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[['Where the group gets on', cityLocal.boarding], ['What the roads out allow', cityLocal.terrain], ['What groups here travel for', cityLocal.groupMix], ['Worth knowing before you book', cityLocal.localNote]].filter(([, b]) => b).map(([t, b]) => <Tile key={t}><h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-white/70">{b}</p></Tile>)}
          </div>
        </Section>
      )}

      {/* ------------------------------------------------------ fare table */}
      <Section tone="muted" id="fares">
        <Heading kicker="Transparent pricing" title={`${v.heroLabel} fares in ${cityData.name}`} desc="Published per-kilometre outstation rates and the local day package for each seater. Every fare includes fuel and a professional driver. Tolls, parking and state permits are charged at actuals and shown separately — there is no surge pricing and no hidden component." />
        <div className="mt-10 overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <caption className="sr-only">{v.type} per-kilometre and day-package fares in {cityData.name}</caption>
            <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50"><tr><th scope="col" className="px-5 py-3">Vehicle</th><th scope="col" className="px-5 py-3">Seats</th><th scope="col" className="px-5 py-3">Luggage</th><th scope="col" className="px-5 py-3">Outstation</th><th scope="col" className="px-5 py-3">Local (8hr/80km)</th></tr></thead>
            <tbody className="divide-y divide-white/[0.07]">
              {fleet.map((f) => (
                <tr key={f.id || f.name} className="hover:bg-white/[0.03]">
                  <th scope="row" className="px-5 py-3.5 font-semibold"><span className="flex items-center gap-3"><span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15"><Image src={f.image} alt={f.name} fill sizes="64px" className="object-cover" /></span><span>{f.name}{f.popular && <span className="ml-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#070B16]">Popular</span>}</span></span></th>
                  <td className="px-5 py-3.5 text-white/70">{f.capacity}</td>
                  <td className="px-5 py-3.5 text-white/70">{f.luggage || '—'}</td>
                  <td className="px-5 py-3.5 font-bold text-amber-300">{f.outstationRate}</td>
                  <td className="px-5 py-3.5 text-white/80">{f.localRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ---------------------------------------------------------- routes */}
      {topDestinations.length > 0 && (
        <Section id="routes">
          <Heading kicker="Popular trips" title={`Where groups go from ${cityData.name}`} desc={`${routes.length} routes run from ${cityData.name}. These are the ones booked most often — each has its own page with distance, drive time and a full fare breakdown.`} />
          <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={topDestinations.slice(0, 9).map((d) => { const m = resolveRouteMetrics({ slug: d.slug, origin: cityData.name, destination: d.name }); return { href: `${v.hubHref}/${d.slug}`, image: d.img, title: d.name, meta: [d.type, m.distance, m.duration].filter(Boolean).join(' · ') }; })} /></div>
          {routes.length > 9 && <p className="mt-6 text-sm text-white/55">Plus {routes.length - 9} more routes from {cityData.name} — call us for anything not listed.</p>}
        </Section>
      )}

      {/* ----------------------------------------------------------- fleet */}
      <Section tone="muted" id="fleet">
        <Heading kicker="The fleet" title={`Which ${v.heroLabel.toLowerCase()} suits your group`} desc="Seat count is rarely what decides the vehicle — luggage is. A group at the top of a seater's range on a week-long trip will fill the boot and start using the back row, so tell us passengers and large bags separately and we will size it properly." />
        <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={fleet.map((f) => ({ image: f.image, title: f.name, meta: `${f.capacity} · ${f.outstationRate}`, note: f.blurb, badge: f.popular ? 'Popular' : undefined }))} /></div>
      </Section>

      {/* --------------------------------------------------------- pictures */}
      {(gallery.length > 0 || topDestinations.length > 0) && (
        <Section id="pictures">
          <Heading kicker="In pictures" title="What you are actually booking" desc={`The vehicles we run in ${cityData.name} and the places they most often go.`} />
          <div className="mt-10"><Gallery items={[...gallery.slice(0, 5), ...topDestinations.slice(0, 3).map((d) => ({ src: d.img, caption: `${d.name} · ${d.type} · from ${cityData.name}` }))]} /></div>
        </Section>
      )}

      {/* -------------------------------------------------------- occasions */}
      <Section tone="muted">
        <Heading kicker="What groups book us for" title={`${v.heroLabel} hire in ${cityData.name}, by occasion`} desc="The same vehicle serves very different days. These are the bookings we take most often here." />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[[Heart, 'Weddings & baraat', 'Guest shuttles', 'hotel ↔ venue loops'], [Briefcase, 'Corporate & offsite', 'GST billing', 'monthly contracts'], [Plane, 'Airport transfers', 'Flight tracked', '60 min free wait'], [Users, 'Family holidays', 'One vehicle', 'everyone together'], [GraduationCap, 'School & college', 'Verified drivers', 'seat belts all rows'], [Landmark, 'Pilgrimage groups', 'Route-known drivers', 'halt points planned']].map(([I, label, value, sub]) => (
            <Tile key={label} className="text-center"><span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><I className="h-5 w-5" aria-hidden="true" /></span><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-white/45">{label}</p><p className="font-display-serif mt-1 text-lg font-bold">{value}</p><p className="text-xs text-white/50">{sub}</p></Tile>
          ))}
        </div>
      </Section>

      <Section>
        <TrustTiles items={[[BadgeCheck, 'All-inclusive fares', 'Fuel and driver in the quoted rate. Tolls and parking at actuals, itemised on the invoice.'], [Shield, 'Verified drivers', 'Commercially licensed, police-verified, and familiar with the route before they are assigned to it.'], [Headphones, '24/7 support', 'A real person on the phone during the trip, not a ticket queue — which matters at 2am on a hill road.'], [Snowflake, 'Sanitised, fully AC', 'Deep-cleaned before every trip, with fresh linens for overnight journeys on request.']]} />
      </Section>

      <PublishedTerms hire="group" className={TERMS_DARK} />
      <div id="faq"><FaqGrid kicker="Questions we get asked" title={`${v.heroLabel} in ${cityData.name} — FAQs`} faqs={cityFaqs} /></div>

      {allCities.length > 1 && (
        <Section>
          <Heading kicker="Other cities" title={`${v.heroLabel} elsewhere in North India`} />
          <div className="mt-10"><PhotoCards cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" items={allCities.filter((c) => c.slug !== cityData.slug).slice(0, 16).map((c) => ({ href: `${v.hubHref}/${c.slug}`, image: placeHero(c.name) || c.image, title: `${v.heroLabel} in ${c.name}`, meta: c.routeCount ? `${c.routeCount} routes` : c.region }))} /></div>
        </Section>
      )}

      {otherVehicleTypes.length > 0 && (
        <Section tone="muted">
          <Heading kicker="Other vehicles" title="Same journey, a different fleet" />
          <div className="mt-6"><Chips items={otherVehicleTypes.map((o) => ({ href: `${o.href}/${cityData.slug}`, label: o.heroLabel }))} /></div>
        </Section>
      )}

      {adventurePath && <AdventureActivities path={adventurePath} tone="dark" />}

      {/* ----------------------------------------------- closing + enquiry */}
      <section className="relative isolate overflow-hidden border-t border-white/[0.07]">
        <div className="absolute inset-0 -z-10 opacity-20"><Image src={heroImage} alt="" fill sizes="100vw" className="object-cover" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#070B16] via-[#070B16]/90 to-[#070B16]/70" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-24">
          <div>
            <h2 className="font-display-serif text-3xl font-bold sm:text-4xl">Book a {v.heroLabel.toLowerCase()} in {cityData.name}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">Tell us the date, the pickup point and how many are travelling. You get a written quote with the fare broken down, and a small advance confirms the vehicle — the balance is payable when the trip is done.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-6 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5"><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</a>
              <a href={wa(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp</a>
            </div>
            <ul className="mt-8 space-y-2.5">{[`Pickup anywhere in ${cityData.name}`, 'Written quote before you commit', 'Same driver for the whole trip', 'GST invoice for corporate bookings'].map((li) => <li key={li} className="flex items-start gap-2.5 text-sm text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{li}</li>)}</ul>
          </div>
          <div><QuickEnquiryForm fromCity={cityData.name} pageType="city" /></div>
        </div>
      </section>
    </Shell>
  );
}
