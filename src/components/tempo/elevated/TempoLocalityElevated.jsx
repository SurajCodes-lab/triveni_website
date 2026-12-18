// src/components/tempo/elevated/TempoLocalityElevated.jsx
//
// The NCR locality and airport page for the tempo traveller (Noida, Gurgaon,
// Indirapuram, Delhi Airport and the other 24) on the elevated template
// (December 2026 revamp). Replaces VehicleLocalityClient for the tempo family
// behind the same data object; the Urbania and Maharaja localities keep the
// old client. Same H1, same intro and quick answer, same fare table, pickup
// areas, connectivity, use cases, getaways, gallery, hub-and-spoke and origin
// route links, FAQs and nearby cards; the "4.9★ rated" pill reads the verified
// figure. Server-rendered: the enquiry form is the one island.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Crumbs, CtaRow, Stars, Glow, StatsBand, SectionNav, Section, Heading, Tile, Chips, PhotoCards, LinkCards, FaqGrid, wa } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import { groupDigits } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import {
  MapPin, Users, Clock, Star, Shield, Phone, Car, CheckCircle2, ArrowRight, Navigation, Plane, Building2, Heart, Briefcase, GraduationCap, Landmark,
  Camera, TrainFront, Bus, Milestone, Hotel, Snowflake, Luggage, IndianRupee, BadgeCheck, Headphones, Route as RouteIcon, Sparkles,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const ICONS = { MapPin, Users, Clock, Star, Shield, Car, Navigation, Plane, Building2, Heart, Briefcase, GraduationCap, Landmark, Camera, TrainFront, Bus, Milestone, Hotel, Snowflake, Luggage, Route: RouteIcon, Sparkles };
const Icon = ({ name, className }) => { const C = ICONS[name] || Car; return <C className={className} aria-hidden="true" />; };

export default function TempoLocalityElevated({ data }) {
  const { vehicle: v, place, vehicleProfile, fleet = [], faqs = [], nearby = [], parentLink = null, childLinks = [], originRoutes = [], hubHref = '/tempo-traveller' } = data;
  const heroWa = `Hi, I want to book a ${v.type} in ${place.displayName}. Please share availability and fare.`;
  const isAirport = Boolean(place.isAirport);
  const gallery = Array.isArray(place.gallery) ? place.gallery : [];
  const nav = [
    { href: '#fares', label: 'Fares', count: fleet.length },
    { href: '#connectivity', label: 'Drive times', count: (place.connectivity || []).length },
    { href: '#pickup', label: 'Pickup areas', count: (place.pickupAreas || []).length },
    { href: '#getaways', label: 'Trips', count: (place.getaways || []).length },
    { href: '#faq', label: 'Questions', count: faqs.length },
  ];

  return (
    <Shell>
      <SetStickyCta price={`From ₹${groupDigits(v.lowPrice)}/km`} label={`${v.heroLabel} · ${place.displayName}`} whatsappText={heroWa} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(55% 50% at 12% 8%, #F59E0B33 0%, transparent 60%), radial-gradient(45% 45% at 95% 15%, #1e3a8a33 0%, transparent 55%)' }} />
        <div className="absolute inset-0 -z-10 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        <Glow className="h-72 w-72" color="#F59E0B55" style={{ top: '8%', left: '-4%', opacity: 0.5 }} />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
          <Crumbs items={[{ href: hubHref, label: v.heroLabel }, ...(parentLink ? [{ href: parentLink.href, label: parentLink.name }] : []), { label: place.displayName }]} />
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="order-2 reveal-up lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{place.region} · {place.state}</span>
              <h1 className="speakable-headline font-display-serif mt-6 text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]"><span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{v.heroLabel} in {place.displayName}</span></h1>
              <p className="mt-4 text-base font-medium text-white/80 sm:text-lg">{place.tagline}</p>
              <p className="speakable-lead mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">{place.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex items-baseline gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5"><span className="bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">From ₹{groupDigits(v.lowPrice)}</span><span className="text-sm text-white/55">/km</span></div>
                <div className="flex items-center gap-2"><Stars /><span className="text-sm text-white/65">{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</span></div>
              </div>
              <div className="mt-8"><CtaRow waText={heroWa} /></div>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50">
                {[v.capacity, 'Fully AC fleet', 'Driver & fuel included'].map((b) => <span key={b} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{b}</span>)}
              </div>
            </div>
            <div className="relative isolate order-1 reveal-up lg:order-2">
              <div className="absolute -inset-8 -z-10 rounded-full opacity-50 blur-3xl" style={{ background: 'linear-gradient(135deg, #F59E0B, transparent 70%)' }} />
              <div className="relative overflow-hidden rounded-[2rem] bg-white/[0.04] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/15 backdrop-blur">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image src={place.heroImage} alt={place.heroAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/15 to-transparent" />
                </div>
                <div className="absolute left-4 top-4"><span className="rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-3 py-1 text-xs font-bold text-[#070B16] shadow-lg">{place.displayName}</span></div>
                {fleet[0]?.image && <div className="absolute bottom-20 right-4 h-20 w-28 overflow-hidden rounded-xl shadow-2xl ring-2 ring-white/20 sm:bottom-24 sm:h-24 sm:w-36"><Image src={fleet[0].image} alt={fleet[0].name} fill sizes="144px" className="object-cover" /></div>}
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-white/5">
                  {[[Users, 'Seats', v.capacity.split(' ')[0] + (v.capacity.split(' ')[2] ? `–${v.capacity.split(' ')[2]}` : '')], [IndianRupee, 'From', `₹${groupDigits(v.lowPrice)}/km`], [Clock, 'Local day', v.localKm]].map(([I, label, value]) => (
                    <div key={label} className="flex flex-col items-center gap-1 px-3 py-4 text-center"><I className="h-4 w-4 text-amber-400" aria-hidden="true" /><span className="text-sm font-bold text-white">{value}</span><span className="text-[10px] uppercase tracking-wider text-white/50">{label}</span></div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -right-3 z-10 rounded-2xl border border-white/15 bg-[#070B16]/80 p-3 shadow-2xl backdrop-blur-xl sm:-right-5">
                <div className="flex items-center gap-3"><div className="font-display-serif bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl font-bold leading-none text-transparent">{VERIFIED.ratingValue}</div><div><Stars /><div className="mt-0.5 text-[11px] text-white/55">{VERIFIED.reviewCount} reviews</div></div></div>
              </div>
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
            A {v.type.toLowerCase()} in {place.displayName} costs{' '}
            <strong className="text-white">₹{groupDigits(v.lowPrice)} to ₹{groupDigits(v.highPrice)} per kilometre</strong>{' '}
            depending on the seater, or <strong className="text-white">{v.localRate}</strong> for a
            local day package covering {v.localKm}. Fuel and an experienced driver are included; tolls,
            parking and state permits are billed at actuals.{' '}
            {isAirport ? 'Flights are tracked from the actual arrival time and sixty minutes of free waiting is included.' : `Gate pickup anywhere in ${place.displayName} is standard at no extra charge.`}
          </p>
        </div>
      </div>

      <StatsBand stats={[
        { value: `₹${groupDigits(v.lowPrice)}/km`, label: 'outstation, from' },
        { value: v.localRate, label: `a local day, ${v.localKm}` },
        { value: String((place.pickupAreas || []).length), label: `pickup areas in ${place.displayName}` },
        { value: String((place.connectivity || []).length), label: 'drive times listed' },
      ]} />
      <SectionNav items={nav} />

      <GroupVehicleProfileSection profile={vehicleProfile} label={v.heroLabel} place={place.displayName} tone="dark" />

      {/* -------------------------------------------------------- why here */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Heading kicker="Local knowledge" title={`What makes ${place.displayName} different`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/65 sm:text-base">{place.whyLocal}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {[['Nearest landmark', place.landmark, Landmark], ['District', place.district, Building2], ['Fleet range', v.capacity, Users], ['Local package', v.localKm, Clock]].map(([label, value, I]) => (
                <div key={label} className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-inset ring-white/10"><dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-white/45"><I className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{label}</dt><dd className="mt-1 text-sm font-bold">{value}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/15 shadow-2xl">
            <Image src={gallery[0]?.img || place.heroImage} alt={gallery[0]?.title || place.heroAlt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------- terminals */}
      {isAirport && Array.isArray(place.terminals) && (
        <Section tone="muted">
          <Heading kicker="All three terminals" title="Pickups at T1, T2 and T3" desc="Give us the flight number rather than the terminal when you book. Airlines move between Terminal 1 and Terminal 2 periodically, and the flight number lets us confirm the right one on the day instead of relying on what was true when the booking was made." />
          <div className="mt-10"><LinkCards cols="sm:grid-cols-3" items={place.terminals.map((t) => ({ href: t.href, kicker: t.code, title: t.name, meta: t.note, cta: 'Terminal details' }))} /></div>
        </Section>
      )}

      {/* ------------------------------------------------------ fare table */}
      <Section tone="muted" id="fares">
        <Heading kicker="Transparent pricing" title={`${v.heroLabel} fares in ${place.displayName}`} desc="Rates below are the published per-kilometre outstation fare and the local day package for each seater. Every fare includes fuel and a professional driver. Tolls, parking, and state permits are charged at actuals and appear as separate lines on the invoice — there is no surge pricing and no hidden component." />
        <div className="mt-10 hidden overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10 md:block">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <caption className="sr-only">{v.type} per-kilometre and day-package fares in {place.displayName}</caption>
            <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50"><tr><th scope="col" className="px-5 py-3">Vehicle</th><th scope="col" className="px-5 py-3">Seats</th><th scope="col" className="px-5 py-3">Luggage</th><th scope="col" className="px-5 py-3">Outstation</th><th scope="col" className="px-5 py-3">Local (8hr/80km)</th></tr></thead>
            <tbody className="divide-y divide-white/[0.07]">
              {fleet.map((f) => (
                <tr key={f.id} className="hover:bg-white/[0.03]">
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
        <div className="mt-10 md:hidden"><PhotoCards cols="grid-cols-1" items={fleet.map((f) => ({ image: f.image, title: f.name, meta: `${f.capacity} · ${f.luggage || 'luggage on request'}`, price: f.outstationRate, priceLabel: 'outstation', note: `Local: ${f.localRate}`, badge: f.popular ? 'Most booked' : undefined }))} /></div>
      </Section>

      {/* ---------------------------------------------------- connectivity */}
      <Section id="connectivity">
        <Heading kicker="Distances & drive times" title={`Getting out of ${place.displayName}`} desc="Drive times are realistic door-to-door estimates in normal traffic, not best-case figures. NCR peak hours change them substantially, so for an early flight we will usually suggest a pickup that feels an hour too early — that hour is what separates arriving relaxed from arriving at a closed check-in desk." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(place.connectivity || []).map((c) => (
            <Tile key={c.label}><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon name={c.iconName} className="h-5 w-5" /></span><p className="mt-3 text-sm font-bold">{c.label}</p><div className="mt-2 flex items-baseline gap-2"><span className="font-display-serif text-2xl font-bold text-amber-300">{c.distance}</span><span className="text-xs font-medium text-white/55">{c.time}</span></div></Tile>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------- pickup areas */}
      <Section tone="muted" id="pickup">
        <Heading kicker="Door-to-door coverage" title={`Where we pick up in ${place.displayName}`} desc="Gate pickup is standard everywhere on this list and there is no additional charge for it. Give the driver the specific block, sector or society name — that is genuinely all that is needed, and it saves the phone call that otherwise happens five minutes before departure." />
        <div className="mt-8"><Chips items={(place.pickupAreas || []).map((a) => ({ label: a }))} /></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(place.landmarks || []).map((l) => <div key={l.name} className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-inset ring-white/10"><p className="flex items-center gap-2 text-sm font-bold"><MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{l.name}</p><p className="mt-1 pl-6 text-[13px] leading-relaxed text-white/60">{l.note}</p></div>)}
        </div>
      </Section>

      {/* -------------------------------------------------------- use cases */}
      <Section>
        <Heading kicker="What groups book us for" title={`${v.heroLabel} hire in ${place.displayName}, by occasion`} />
        <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={(place.useCases || []).map((u) => ({ image: u.img, title: u.title, note: u.blurb }))} /></div>
      </Section>

      {/* --------------------------------------------------------- getaways */}
      {(place.getaways || []).length > 0 && (
        <Section tone="muted" id="getaways">
          <Heading kicker="Popular trips" title={`Where groups go from ${place.displayName}`} desc="The same vehicle and driver stay with you for the whole trip, including local sightseeing once you arrive. On a hill station that is worth more than it sounds — arranging transport locally in Manali or Shimla at short notice is both expensive and unreliable." />
          <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={place.getaways.map((g) => ({ href: `${hubHref}/delhi-to-${g.dest}`, image: g.img, alt: `${v.type} to ${g.name}`, title: g.name, meta: `${g.km} · ${g.hours}`, note: 'View fares' }))} /></div>
        </Section>
      )}

      {/* ---------------------------------------------------------- gallery */}
      {gallery.length > 0 && (
        <Section>
          <Heading kicker="The fleet, in context" title="What you are actually booking" />
          <div className="mt-10"><PhotoCards items={gallery.map((g) => ({ image: g.img, title: g.title, note: g.caption }))} /></div>
        </Section>
      )}

      {/* ------------------------------------------------------------ trust */}
      <Section tone="muted">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [BadgeCheck, 'All-inclusive fares', 'Fuel and driver in the quoted rate. Tolls and parking at actuals, itemised on the invoice.'],
            [Shield, 'Verified drivers', 'Commercially licensed, police-verified, and familiar with the route before they are assigned to it.'],
            [Headphones, '24/7 support', 'A real person on the phone during the trip, not a ticket queue — which matters at 2am on a hill road.'],
            [Snowflake, 'Sanitised, fully AC', 'Deep-cleaned before every trip, with fresh linens for overnight journeys on request.'],
          ].map(([I, title, body]) => <Tile key={title} as="li"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><I className="h-5 w-5" aria-hidden="true" /></span><p className="mt-3 font-bold">{title}</p><p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">{body}</p></Tile>)}
        </ul>
      </Section>

      {/* ------------------------------------------------ hub and spoke links */}
      {(childLinks.length > 0 || parentLink) && (
        <Section>
          {childLinks.length > 0 && (<>
            <Heading kicker={`Within ${place.displayName}`} title="Area-specific pages" desc={`These localities sit inside ${place.displayName} district but the journey times from each are genuinely different, so each has its own page with its own pickup points and drive times.`} />
            <div className="mt-6"><Chips items={childLinks.map((c) => ({ href: c.href, label: c.name }))} /></div>
          </>)}
          {parentLink && <p className="mt-4 text-sm text-white/60">{place.displayName} is part of {parentLink.name} district — see the <Link href={parentLink.href} className="font-bold text-amber-300 underline underline-offset-4">{v.heroLabel} in {parentLink.name}</Link> page for district-wide coverage.</p>}
        </Section>
      )}

      {originRoutes.length > 0 && (
        <Section tone="muted">
          <Heading kicker={`Outstation from ${place.displayName}`} title={`${v.type} routes that start in ${place.displayName}`} desc={`Each route has its own page with the distance, the drive time, the fare for this vehicle and where the pickup happens in ${place.displayName}. The coach starts from ${place.displayName}, not from Delhi.`} />
          <div className="mt-6"><Chips items={originRoutes.map((r) => ({ href: r.href, label: `${place.displayName} to ${r.name}`, note: r.type || undefined }))} /></div>
        </Section>
      )}

      <div id="faq"><FaqGrid kicker="Questions we get asked" title={`${v.heroLabel} in ${place.displayName} — FAQs`} faqs={faqs} /></div>

      {nearby.length > 0 && (
        <Section>
          <Heading kicker="Nearby" title="Other NCR pickup areas" />
          <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={nearby.map((n) => ({ href: n.href, image: n.img, alt: `${v.type} in ${n.name}`, title: `${v.heroLabel} in ${n.name}`, note: n.tagline }))} /></div>
        </Section>
      )}

      {/* ----------------------------------------------- closing + enquiry */}
      <section className="relative isolate overflow-hidden border-t border-white/[0.07]">
        <div className="absolute inset-0 -z-10 opacity-20"><Image src={place.heroImage} alt="" fill sizes="100vw" className="object-cover" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#070B16] via-[#070B16]/90 to-[#070B16]/70" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-24">
          <div>
            <h2 className="font-display-serif text-3xl font-bold sm:text-4xl">Book a {v.heroLabel.toLowerCase()} in {place.displayName}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">Tell us the date, the pickup point and how many are travelling. You get a written quote with the fare broken down, and a small advance confirms the vehicle — the balance is payable when the trip is done.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-6 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5"><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</a>
              <a href={wa(heroWa)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp</a>
            </div>
            <ul className="mt-8 space-y-2.5">
              {[`Gate pickup anywhere in ${place.displayName}`, 'Written quote before you commit', 'Same driver for the whole trip', 'GST invoice for corporate bookings'].map((li) => <li key={li} className="flex items-start gap-2.5 text-sm text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{li}</li>)}
            </ul>
          </div>
          <div><QuickEnquiryForm fromCity={place.displayName} pageType="locality" /></div>
        </div>
      </section>
    </Shell>
  );
}
