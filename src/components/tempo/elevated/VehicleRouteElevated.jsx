// src/components/tempo/elevated/VehicleRouteElevated.jsx
//
// A vehicle-type ROUTE page (the Maharaja Tempo Traveller on a corridor first)
// on the elevated template (December 2026 revamp). Replaces
// VehicleRoutePictorialClient for that vehicle behind the same data contract
// from vehicleCityRoutePage.js; Force Urbania keeps the pictorial client. Same
// H1, lead, quick answer, journey facts, trip fare table (each seater's
// published rate times the billed distance, exactly as before), stops, fares,
// sightseeing, related routes, FAQs and links; the destination's photograph
// leads. Server-rendered: the enquiry form is the one island.
import Image from 'next/image';
import { Shell, Crumbs, CtaRow, Stars, Glow, StatsBand, SectionNav, Section, Heading, Tile, Chips, PhotoCards, Gallery, FaqGrid, wa } from '@/components/elevated/Elevated';
import { TrustTiles } from './TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import CorridorNotesSection from '@/components/corridor/CorridorNotesSection';
import CorridorLinks from '@/components/seo/CorridorLinks';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import AdventureActivities from '@/components/content/AdventureActivities';
import RelatedLinks from '@/components/seo/RelatedLinks';
import { groupDigits } from '@/utilis/pricing';
import { destinationGallery, placeDisplayName } from '@/utilis/tempoPhotos';
import { VERIFIED } from '@/lib/seo/business-rating';
import { Users, Clock, MapPin, Milestone, Gauge, Sparkles, Route as RouteIcon, BadgeCheck, Shield, Headphones, Snowflake, Phone, CheckCircle2 } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

export default function VehicleRouteElevated({ data, adventurePath, moneyLinks = [], blogLinks = [] }) {
  const { vehicle: v, routeSlug, origin, destination, routeData = {}, routeDescription = null, vehicleProfile, corridorNotes, corridorLinks = [], heroImage, fleet = [], relatedRoutes = [], sightseeing = [], faqData = [], otherVehicleTypes = [] } = data;
  const waText = `Hi, I want to book a ${v.type} from ${origin} to ${destination}. Please share availability and fare.`;
  const distance = routeData.distance || routeDescription?.distance;
  const duration = routeData.duration || routeDescription?.travelTime;
  const km = (() => { const m = /(\d[\d,]*)\s*km/i.exec(String(distance || '')); return m ? Number(m[1].replace(/,/g, '')) : 0; })();
  const fareRows = fleet.filter((f) => f.perKm);
  const oneWayKm = Math.max(km, 300);
  const roundKm = Math.max(km * 2, 600);
  const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const gallery = destinationGallery(destination, 8);
  const galleryPlace = placeDisplayName(destination) || destination;
  // The factory resolves every sightseeing spot to the destination's hero when
  // the spot has no photograph of its own, so six cards showed one picture.
  // A spot whose name appears in a bank caption takes that photograph; the
  // rest cycle through the destination's folder.
  const spotPhoto = (title, i) => {
    const words = String(title || '').toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    const hit = gallery.find((g) => words.some((w) => String(g.caption || '').toLowerCase().includes(w)));
    return hit?.src || gallery[(i + 1) % gallery.length]?.src || null;
  };
  const journey = [
    distance && [Milestone, 'Distance', distance, 'one way'], duration && [Clock, 'Drive time', duration, 'normal traffic'],
    [Gauge, 'Fare from', `₹${groupDigits(v.lowPrice)}/km`, 'fuel + driver included'], [Users, 'Capacity', v.capacity, 'per vehicle'],
    routeDescription?.bestSeason && [Sparkles, 'Best season', routeDescription.bestSeason, ''], [RouteIcon, 'Trip type', 'One-way or round', 'multi-day available'],
  ].filter(Boolean);
  const nav = [
    { href: '#journey', label: 'The journey' },
    ...(km && fareRows.length ? [{ href: '#trip-fare', label: 'What this trip costs' }] : []),
    ...(routeDescription?.stops?.length ? [{ href: '#stops', label: 'Stops', count: routeDescription.stops.length }] : []),
    { href: '#fleet', label: 'The fleet', count: fleet.length },
    ...(sightseeing.length ? [{ href: '#sightseeing', label: `In ${destination}`, count: Math.min(6, sightseeing.length) }] : []),
    { href: '#faq', label: 'Questions', count: faqData.length },
  ];

  return (
    <Shell>
      <SetStickyCta price={`From ₹${groupDigits(v.lowPrice)}/km`} label={`${origin} → ${destination}`} whatsappText={waText} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(55% 50% at 12% 8%, #F59E0B33 0%, transparent 60%), radial-gradient(45% 45% at 95% 15%, #1e3a8a33 0%, transparent 55%)' }} />
        <Glow className="h-72 w-72" color="#F59E0B55" style={{ top: '8%', left: '-4%', opacity: 0.5 }} />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
          <Crumbs items={[{ href: v.hubHref, label: v.heroLabel }, { label: `${origin} to ${destination}` }]} />
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 reveal-up lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur"><Milestone className="h-3.5 w-3.5" aria-hidden="true" />{distance ? `${distance}${duration ? ` · ${duration}` : ''}` : v.heroLabel}</span>
              <h1 className="speakable-headline font-display-serif mt-6 text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]"><span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{origin} to {destination} by {v.heroLabel}</span></h1>
              <p className="mt-4 text-base font-medium text-white/80 sm:text-lg">{v.capacity} · air-conditioned · driver and fuel included</p>
              <p className="speakable-lead mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">{routeDescription?.highlights ? routeDescription.highlights : `Book a ${v.capacity.toLowerCase()} AC ${v.type.toLowerCase()} for the ${origin} to ${destination} journey${distance ? ` — about ${distance}` : ''}${duration ? ` and roughly ${duration}` : ''}. The same vehicle and driver stay with you for the whole trip, including sightseeing at the destination.`}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex items-baseline gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5"><span className="bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">From ₹{groupDigits(v.lowPrice)}</span><span className="text-sm text-white/55">/km</span></div>
                <div className="flex items-center gap-2"><Stars /><span className="text-sm text-white/65">{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</span></div>
              </div>
              <div className="mt-8"><CtaRow waText={waText} /></div>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50">{[distance, duration, 'Fully AC'].filter(Boolean).map((b) => <span key={b} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{b}</span>)}</div>
            </div>
            <div className="relative isolate order-1 reveal-up lg:order-2">
              <div className="absolute -inset-8 -z-10 rounded-full opacity-50 blur-3xl" style={{ background: 'linear-gradient(135deg, #F59E0B, transparent 70%)' }} />
              <div className="relative overflow-hidden rounded-[2rem] bg-white/[0.04] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/15 backdrop-blur">
                <div className="relative aspect-[4/3] w-full overflow-hidden"><Image src={heroImage} alt={`${v.type} from ${origin} to ${destination}`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/15 to-transparent" /></div>
                <div className="absolute left-4 top-4 flex flex-wrap gap-2"><span className="rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-3 py-1 text-xs font-bold text-[#070B16] shadow-lg">{destination}</span>{distance && <span className="rounded-full bg-[#070B16]/80 px-3 py-1 text-xs font-bold text-white shadow-lg ring-1 ring-white/15 backdrop-blur">{distance}</span>}</div>
                {fleet[0]?.image && <div className="absolute bottom-20 right-4 h-20 w-28 overflow-hidden rounded-xl shadow-2xl ring-2 ring-white/20 sm:h-24 sm:w-36"><Image src={fleet[0].image} alt={fleet[0].name} fill sizes="144px" className="object-cover" /></div>}
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-white/5">
                  {[[MapPin, 'Distance', distance || 'On request'], [Clock, 'Drive', duration || 'On request'], [Users, 'Seats', v.capacity.split(' ').slice(0, 3).join(' ')]].map(([I, label, value]) => <div key={label} className="flex flex-col items-center gap-1 px-3 py-4 text-center"><I className="h-4 w-4 text-amber-400" aria-hidden="true" /><span className="text-sm font-bold text-white">{value}</span><span className="text-[10px] uppercase tracking-wider text-white/50">{label}</span></div>)}
                </div>
              </div>
              <div className="absolute -top-4 -right-3 z-10 rounded-2xl border border-white/15 bg-[#070B16]/80 p-3 shadow-2xl backdrop-blur-xl sm:-right-5"><div className="flex items-center gap-3"><div className="font-display-serif bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl font-bold leading-none text-transparent">{VERIFIED.ratingValue}</div><div><Stars /><div className="mt-0.5 text-[11px] text-white/55">{VERIFIED.reviewCount} reviews</div></div></div></div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </section>

      {/* ------------------------------------------------------ quick answer */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="rounded-[2rem] bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">In short</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/75 sm:text-base">
            A {v.type.toLowerCase()} from {origin} to {destination} costs{' '}
            <strong className="text-white">₹{groupDigits(v.lowPrice)} to ₹{groupDigits(v.highPrice)} per kilometre</strong>{' '}
            depending on the seater{distance ? `, over roughly ${distance}` : ''}{duration ? ` and about ${duration} of driving` : ''}. Fuel and an experienced driver are included;
            tolls, parking and state permits are billed at actuals. A one-way drop is charged at the same per-km rate as a round trip, because the vehicle still returns to base empty afterwards.
          </p>
        </div>
      </div>

      <StatsBand stats={journey.slice(0, 4).map(([, label, value, sub]) => ({ value, label: sub ? `${label} · ${sub}` : label }))} />
      <SectionNav items={nav} />

      {/* --------------------------------------------------------- journey */}
      <Section id="journey">
        <Heading kicker="The journey" title={`${origin} to ${destination} at a glance`} desc="Drive times are realistic door-to-door estimates in normal traffic rather than best-case figures. Hill sections and holiday weekends change them, and we plan departures around that instead of discovering it on the day." />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {journey.map(([I, label, value, sub]) => <Tile key={label}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><I className="h-5 w-5" aria-hidden="true" /></span><p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">{label}</p><p className="font-display-serif mt-1 text-lg font-bold leading-tight">{value}</p>{sub && <p className="mt-0.5 text-xs text-white/50">{sub}</p>}</Tile>)}
        </div>
      </Section>

      {/* -------------------------------------------------------- trip fare */}
      {km > 0 && fareRows.length > 0 && (
        <Section tone="muted" id="trip-fare">
          <Heading kicker="What this trip costs" title={`${origin} to ${destination} by ${v.heroLabel}: the fare for each seater`} desc={`Worked on the ${km} km drive at each seater's outstation rate${km < 300 ? ', billed on the 300 km per day minimum' : ''}; the two-day round trip is worked on ${roundKm.toLocaleString('en-IN')} km. Fuel and the driver are included. Tolls, parking and state permits are added at actuals and itemised on the invoice.`} />
          <div className="mt-10 overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <caption className="sr-only">{origin} to {destination} by {v.heroLabel}: the fare for each seater</caption>
              <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50"><tr><th scope="col" className="px-5 py-3">Seater</th><th scope="col" className="px-5 py-3">Seats</th><th scope="col" className="px-5 py-3">Rate</th><th scope="col" className="px-5 py-3">One way · {oneWayKm.toLocaleString('en-IN')} km</th><th scope="col" className="px-5 py-3">Two-day round trip · {roundKm.toLocaleString('en-IN')} km</th></tr></thead>
              <tbody className="divide-y divide-white/[0.07]">
                {fareRows.map((f) => <tr key={f.id || f.name} className="hover:bg-white/[0.03]"><th scope="row" className="px-5 py-3.5 font-semibold">{f.name}{f.popular && <span className="ml-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#070B16]">Popular</span>}</th><td className="px-5 py-3.5 text-white/70">{f.capacity}</td><td className="px-5 py-3.5 text-white/70">₹{groupDigits(f.perKm)}/km</td><td className="font-display-serif px-5 py-3.5 text-lg font-bold tabular-nums text-amber-300">{inr(f.perKm * oneWayKm)}</td><td className="px-5 py-3.5 font-semibold tabular-nums">{inr(f.perKm * roundKm)}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/45">Each figure is the seater&apos;s published per-kilometre rate multiplied by the billed distance. The written quote confirms it for your date and pickup point.</p>
        </Section>
      )}

      {/* ----------------------------------------------------------- stops */}
      {Array.isArray(routeDescription?.stops) && routeDescription.stops.length > 0 && (
        <Section id="stops">
          <Heading kicker="On the way" title={`Where the vehicle stops between ${origin} and ${destination}`} desc="Meal and rest halts are planned into the drive rather than left to chance. Tell the driver if you would rather push on or stop longer — the itinerary is yours." />
          <ol className="relative mt-10 space-y-3">
            <span className="absolute bottom-5 left-[15px] top-5 w-0.5 border-l-2 border-dashed border-white/20" aria-hidden="true" />
            {routeDescription.stops.map((stop, i) => { const edge = i === 0 || i === routeDescription.stops.length - 1; return <li key={stop} className="relative pl-12"><span className={`absolute left-0 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${edge ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-[#070B16]' : 'bg-[#0B1224] text-white ring-1 ring-white/15'}`}>{i + 1}</span><div className="rounded-xl bg-white/[0.04] px-4 py-3 ring-1 ring-inset ring-white/10"><p className="font-semibold">{stop}</p></div></li>; })}
          </ol>
          {routeDescription.roadConditions && <div className="mt-7 rounded-2xl bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">Road conditions</p><p className="mt-2 text-[15px] leading-relaxed text-white/70">{routeDescription.roadConditions}</p></div>}
        </Section>
      )}

      <GroupVehicleProfileSection profile={vehicleProfile} label={v.heroLabel} place={`${origin} to ${destination}`} tone="dark" />
      <CorridorNotesSection notes={corridorNotes} origin={origin} destination={destination} tone="dark" />
      {corridorLinks.length > 0 && <Section><CorridorLinks links={corridorLinks} fromLabel={origin} toLabel={destination} theme="dark" /></Section>}

      {/* ----------------------------------------------------------- fleet */}
      {fleet.length > 0 && (
        <Section tone="muted" id="fleet">
          <Heading kicker="The fleet" title={`Which ${v.heroLabel.toLowerCase()} seater suits your group for ${destination}`} desc={`Every seater below is air-conditioned, with reclining seats and the luggage space listed. The same vehicle and driver stay with you from ${origin} to ${destination} and for the sightseeing there.`} />
          <div className="mt-10"><PhotoCards cols={fleet.length === 2 ? 'sm:grid-cols-2' : fleet.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'} items={fleet.map((f) => ({ image: f.image, title: f.name, meta: `${f.capacity}${f.luggage ? ` · ${f.luggage}` : ''}`, note: `${f.blurb ? `${f.blurb}. ` : ''}${f.outstationRate} outstation, fuel and driver included.`, badge: f.popular ? 'Popular' : undefined }))} /></div>
          <div className="mt-10 overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <caption className="px-5 pb-3 pt-4 text-left text-xs font-bold uppercase tracking-[0.16em] text-white/50">{origin} to {destination} — fares by seater</caption>
              <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50"><tr><th scope="col" className="px-5 py-3">Vehicle</th><th scope="col" className="px-5 py-3">Seats</th><th scope="col" className="px-5 py-3">Luggage</th><th scope="col" className="px-5 py-3">Outstation</th><th scope="col" className="px-5 py-3">Local (8hr/80km)</th></tr></thead>
              <tbody className="divide-y divide-white/[0.07]">{fleet.map((f) => <tr key={f.id || f.name} className="hover:bg-white/[0.03]"><th scope="row" className="px-5 py-3.5 font-semibold">{f.name}</th><td className="px-5 py-3.5 text-white/70">{f.capacity}</td><td className="px-5 py-3.5 text-white/70">{f.luggage || '—'}</td><td className="px-5 py-3.5 font-bold text-amber-300">{f.outstationRate}</td><td className="px-5 py-3.5 text-white/80">{f.localRate}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-white/45">Per-kilometre outstation rates apply to this route. Round trips are billed on the total distance covered; a one-way drop is the same rate because the vehicle returns empty. Tolls, parking and state permits are itemised separately on the invoice.</p>
        </Section>
      )}

      {/* ------------------------------------------------------ sightseeing */}
      {sightseeing.length > 0 && (
        <Section id="sightseeing">
          <Heading kicker={`In ${destination}`} title="What the vehicle covers once you arrive" desc={`The ${v.type.toLowerCase()} stays with you at the destination, so local sightseeing is included in the same booking rather than arranged separately on arrival.`} />
          <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={sightseeing.slice(0, 6).map((s, i) => ({ image: (gallery.length > 1 ? spotPhoto(s.title, i) : null) || s.img, title: s.title, meta: s.meta, note: s.body }))} /></div>
        </Section>
      )}

      {gallery.length > 0 && (
        <Section tone="muted">
          <Heading kicker="In pictures" title={`${galleryPlace}, where this road ends`} desc="Photographs from the site's own bank." />
          <div className="mt-10"><Gallery items={gallery} /></div>
        </Section>
      )}

      {relatedRoutes.length > 0 && (
        <Section>
          <Heading kicker="Other routes" title={`More trips from ${origin}`} />
          <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={relatedRoutes.slice(0, 6).map((r) => ({ href: `${v.hubHref}/${r.slug}`, image: r.img, title: `${origin} to ${r.name}`, meta: r.type }))} /></div>
        </Section>
      )}

      <Section tone="muted">
        <TrustTiles items={[[BadgeCheck, 'All-inclusive fares', 'Fuel and driver in the quoted rate. Tolls and parking at actuals, itemised on the invoice.'], [Shield, 'Verified drivers', 'Commercially licensed, police-verified, and familiar with the route before they are assigned to it.'], [Headphones, '24/7 support', 'A real person on the phone during the trip, not a ticket queue — which matters at 2am on a hill road.'], [Snowflake, 'Sanitised, fully AC', 'Deep-cleaned before every trip, with fresh linens for overnight journeys on request.']]} />
      </Section>

      <div id="faq"><FaqGrid kicker="Questions we get asked" title={`${origin} to ${destination} — FAQs`} faqs={faqData} /></div>

      {otherVehicleTypes.length > 0 && (
        <Section>
          <Heading kicker="Other vehicles" title="Same journey, a different fleet" />
          <div className="mt-6"><Chips items={otherVehicleTypes.map((o) => ({ href: `${o.href}/${routeSlug}`, label: o.heroLabel }))} /></div>
        </Section>
      )}

      {adventurePath && <AdventureActivities path={adventurePath} tone="dark" />}

      {/* ----------------------------------------------- closing + enquiry */}
      <section className="relative isolate overflow-hidden border-t border-white/[0.07]">
        <div className="absolute inset-0 -z-10 opacity-20"><Image src={heroImage} alt="" fill sizes="100vw" className="object-cover" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#070B16] via-[#070B16]/90 to-[#070B16]/70" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-24">
          <div>
            <h2 className="font-display-serif text-3xl font-bold sm:text-4xl">Book {origin} to {destination}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">Send us the travel date, how many are going and any stops you want on the way. You get a written quote with the fare broken down, and a small advance confirms the vehicle.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-6 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5"><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</a>
              <a href={wa(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp</a>
            </div>
            <ul className="mt-8 space-y-2.5">{[`Pickup anywhere in ${origin}`, 'Same vehicle and driver for the whole trip', 'Sightseeing at the destination included', 'Written quote before you commit'].map((li) => <li key={li} className="flex items-start gap-2.5 text-sm text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{li}</li>)}</ul>
          </div>
          <div><QuickEnquiryForm fromCity={origin} toCity={destination} pageType="route" /></div>
        </div>
      </section>

      {(moneyLinks.length > 0 || blogLinks.length > 0) && (
        <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
          {moneyLinks.length > 0 && <RelatedLinks heading={`Popular in ${origin}`} links={moneyLinks} ariaLabel={`Popular ${origin} services`} tone="dark" />}
          {blogLinks.length > 0 && <RelatedLinks heading="Trip guides & tips" links={blogLinks} ariaLabel={`${origin} to ${destination} travel guides`} tone="dark" />}
        </div>
      )}
    </Shell>
  );
}
