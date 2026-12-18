// src/components/tempo/elevated/TempoSeaterElevated.jsx
//
// One seater of the tempo traveller fleet, nationally (/17-seater-tempo-
// traveller) or in one city (/tempo-traveller/jaipur/17-seater), on the
// elevated template (December 2026 revamp). Replaces VehicleSeaterClient for
// the tempo family behind the same data object (the Urbania and Maharaja
// seaters keep the old client). Same H1, same intro, same FAQs and links;
// gone are the "10,000+ trips" line and the invented testimonials, which the
// business cannot evidence; the rating is the verified one. Server-rendered:
// nothing here needs state.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, CheckList, KeyValue, Chips, Gallery, PhotoCards, LinkCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { IncludedExcluded, Steps, DestinationCards } from './TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { canonicalHref } from '@/lib/seo/route-exists';
import { groupDigits, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import { placeHero } from '@/utilis/placeImages';
import {
  Users, Snowflake, Route as RouteIcon, Receipt, Crown, Sparkles, Gauge, ShieldCheck, Heart, Building2, Mountain, Plane, Zap, Luggage, MapPin, CheckCircle2,
} from '@/components/ui/icons';

const USP_ICONS = { Users, Snowflake, Route: RouteIcon, Receipt, Crown, Sparkles, Gauge, ShieldCheck };
const USECASE_ICONS = { Heart, Building2, Users, Mountain, Plane, Crown };
const HOW_TO = [
  { title: 'Share your trip', text: 'Call or WhatsApp your route, dates and group size — we confirm availability and the right fit.' },
  { title: 'Get a clear quote', text: 'An instant per-km quote with inclusions and any toll/driver-allowance details — no hidden charges.' },
  { title: 'Confirm the booking', text: 'Approve and confirm with a small advance. We lock in your AC vehicle and assign an experienced driver.' },
  { title: 'Travel in comfort', text: 'Your vehicle arrives on time. Enjoy AC comfort, premium seats and 24/7 support throughout.' },
];
const INCLUDED = ['Experienced, verified driver', 'Fuel for the entire trip', 'Air conditioning throughout', 'Premium / push-back seats', 'GST invoice on request', '24/7 customer support'];
const EXCLUDED = ['Tolls, parking & state taxes (at actuals)', 'Driver allowance for overnight trips', 'Night-driving charge after 11 PM', 'Monument / entry tickets', 'Meals & accommodation for guests'];

const routeName = (slug) => String(slug).split('-to-')[1]?.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || slug;
const routeOrigin = (slug) => String(slug).split('-to-')[0]?.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || '';

export default function TempoSeaterElevated({ data, jsonLd }) {
  const waText = `Hi Triveni Cabs™, I'd like to book the ${data.name}. Please share the quote.`;
  const stats = (data.stats || []).map((s) => (/average rating/i.test(s.label) ? { value: `${VERIFIED.ratingValue}★`, label: `${VERIFIED.reviewCount} reviews on ${VERIFIED.source}` } : s));
  const routes = Array.isArray(data.routes) ? data.routes : [];
  const origins = [...new Set(routes.map(routeOrigin))];
  const singleOrigin = origins.length === 1 ? origins[0] : null;
  const fleetGallery = (data.gallery || []).map((src, i) => ({ src, caption: i === 0 ? data.name : `${data.type} fleet` }));
  const cityGallery = Array.isArray(data.cityGallery) ? data.cityGallery : [];
  // A city seater page opens on the city, with the vehicle inset; a national one on the vehicle itself.
  const cityPhoto = data.city?.displayName ? placeHero(data.city.displayName) : null;
  const heroImage = cityPhoto || data.heroImage;
  // One line in the hero; the full intro follows under "About this vehicle".
  const heroLead = [data.capacity, data.luggage, `${data.bandText || `from ₹${groupDigits(data.perKm)}/km`} outstation, ${OUTSTATION_MIN_KM} km a day minimum`, 'fuel, driver and AC included'].filter(Boolean).join(' · ');
  const nav = [
    { href: '#about', label: 'The vehicle' },
    { href: '#onboard', label: "What's on board" },
    ...(routes.length ? [{ href: '#routes', label: 'Routes', count: Math.min(routes.length, 8) }] : []),
    ...(cityGallery.length ? [{ href: '#city', label: 'The city', count: cityGallery.length }] : []),
    { href: '#faq', label: 'Questions', count: (data.faqs || []).length },
    ...(data.otherSeaters?.length ? [{ href: '#seaters', label: 'Other seaters', count: data.otherSeaters.length }] : []),
  ];

  return (
    <Shell>
      <SetStickyCta price={`₹${groupDigits(data.perKm)}/km`} label={`Book ${data.name}`} whatsappText={waText} />
      <Hero
        crumbs={[{ href: data.typeSlugHref, label: data.typeShortName }, { label: data.name }]}
        kicker={data.kicker}
        title={data.heroTitle}
        lead={heroLead}
        price={`₹${groupDigits(data.perKm)}`}
        priceUnit="/km onwards"
        bullets={['Driver included', 'Fully AC', 'No surge pricing']}
        image={heroImage}
        imageAlt={`${data.name} — Triveni Cabs`}
        badge={data.premium ? `${data.name} · Luxury spec` : data.name}
        badges={cityPhoto ? [data.city.displayName] : []}
        inset={cityPhoto ? { src: data.heroImage, alt: data.name } : undefined}
        specs={[{ icon: Users, label: 'Seats', value: String(data.seats) }, { icon: Luggage, label: 'Luggage', value: String(data.luggage || '').split(' ')[0] }, { icon: Snowflake, label: 'AC', value: 'Yes' }]}
        waText={waText}
        accent={data.accent || '#F59E0B'}
      />
      <StatsBand stats={stats} />
      <SectionNav items={nav} />

      {/* ------------------------------------------------- about + ideal for */}
      <Section id="about">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading kicker="About this vehicle" title={`The ${data.name}`} />
            <p className="mt-6 text-[15px] leading-relaxed text-white/65">{data.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/917668570551?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5">WhatsApp a quote</a>
              <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">Call 7668570551</a>
            </div>
          </div>
          <div>
            <Heading kicker="Ideal for" title="Who should book this" />
            <ul className="mt-6 space-y-3">
              {(data.idealFor || []).map((x) => (
                <li key={x} className="flex items-start gap-3 rounded-2xl bg-white/[0.03] px-4 py-3.5 text-sm text-white/80 ring-1 ring-inset ring-white/10">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-400/20"><CheckCircle2 className="h-4 w-4 text-amber-400" aria-hidden="true" /></span>{x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- usps */}
      <Section tone="muted">
        <Heading align="center" kicker="Why this vehicle" title={data.whyChooseTitle} desc={data.tagline} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {(data.usps || []).map((u) => {
            const Icon = USP_ICONS[u.icon] || Zap;
            return (
              <Tile key={u.title}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-7 w-7" aria-hidden="true" /></span>
                <h3 className="font-display-serif mt-6 text-2xl font-bold leading-tight">{u.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{u.desc}</p>
              </Tile>
            );
          })}
        </div>
      </Section>

      {/* ----------------------------------------- specs + features + pricing */}
      <Section id="onboard">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading kicker="What's onboard" title="Everything included, nothing hidden" desc="A consistent standard across the fleet — every vehicle ships with the same comfort kit." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {(data.features || []).map((f) => (
                <div key={f} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] px-4 py-3.5 ring-1 ring-inset ring-white/10">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-400/20"><CheckCircle2 className="h-4 w-4 text-amber-400" aria-hidden="true" /></span>
                  <span className="text-sm text-white/80">{f}</span>
                </div>
              ))}
            </div>
            <div className="mt-8"><IncludedExcluded included={INCLUDED} excluded={EXCLUDED} /></div>
          </div>
          <div>
            <Heading kicker="Pricing & specs" title="Transparent ₹/km — quoted before you pay" desc={data.comparison} />
            <div className="mt-8"><KeyValue rows={data.specs || []} /></div>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------- use cases */}
      <Section tone="muted">
        <Heading align="center" kicker="Built for" title="One vehicle, every kind of group trip" />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {(data.useCases || []).map((u) => {
            const Icon = USECASE_ICONS[u.icon] || Zap;
            return (
              <Tile key={u.label} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-7 w-7" aria-hidden="true" /></span>
                <p className="mt-4 font-semibold">{u.label}</p>
                <p className="mt-1 text-xs text-white/50">{u.desc}</p>
              </Tile>
            );
          })}
        </div>
      </Section>

      {/* ----------------------------------------------------------- fleet */}
      {fleetGallery.length > 0 && (
        <Section>
          <Heading align="center" kicker="The fleet" title="Real vehicles, real comfort" />
          <div className="mt-12"><Gallery items={fleetGallery} cols="sm:grid-cols-2 lg:grid-cols-3" /></div>
        </Section>
      )}

      {/* ---------------------------------------------- the city, in pictures */}
      {cityGallery.length > 0 && (
        <Section tone="muted" id="city">
          <Heading align="center" kicker="The city" title={data.cityGalleryTitle || 'Where the road starts'} desc="Photographs from the site's own bank." />
          <div className="mt-12"><Gallery items={cityGallery} /></div>
        </Section>
      )}

      {/* ---------------------------------------------------- routes + cities */}
      <Section id="routes">
        <Heading align="center" kicker="Where we operate" title={data.citiesTitle || 'Available across 50+ cities'} desc={data.citiesDesc || 'City-wise landing pages for every variant are being rolled out per the SEO expansion plan.'} />
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {(data.cities || []).map((c) => <span key={c} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80"><MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{c}</span>)}
        </div>
        {routes.length > 0 && (
          <div className="mt-14">
            <Heading kicker={data.routesTitle || 'Popular Delhi-origin routes'} title={singleOrigin ? `Where the ${data.seats} seater goes from ${singleOrigin}` : `Where the ${data.seats} seater goes`} />
            <div className="mt-10"><DestinationCards origin={singleOrigin} routes={routes.slice(0, 8).map((r) => ({ name: routeName(r), href: canonicalHref(`/${r}`), meta: singleOrigin ? null : `from ${routeOrigin(r)}` }))} /></div>
            <div className="mt-10 rounded-[2rem] bg-[#0B1224] p-7 ring-1 ring-inset ring-white/10 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/20"><RouteIcon className="h-5 w-5" aria-hidden="true" /></span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{data.routesLabel || 'All Delhi-origin routes'}</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
                {routes.map((r) => (
                  <Link key={r} href={canonicalHref(`/${r}`)} className="inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-amber-300">
                    <span className="capitalize">{r.split('-to-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' → ')}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </Section>

      {/* ------------------------------------------------------- how to book */}
      <Section tone="muted">
        <Heading align="center" kicker="How booking works" title="Booked in under 5 minutes" />
        <div className="mt-12"><Steps steps={HOW_TO} /></div>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      <div id="faq"><FaqGrid kicker="FAQ" title="Questions, answered" faqs={data.faqs || []} /></div>

      {/* --------------------------------------------- other seaters + types */}
      {(data.otherSeaters?.length > 0 || data.otherTypes?.length > 0) && (
        <Section id="seaters">
          {data.otherSeaters?.length > 0 && (
            <>
              <Heading align="center" kicker="More variants" title={`Other ${data.typeShortName} seaters`} />
              <div className="mt-12"><PhotoCards items={data.otherSeaters.map((s) => ({ href: `/${s.slug}`, image: s.image, title: s.name, meta: s.capacity, price: `₹${groupDigits(s.perKm)}/km`, priceLabel: 'from' }))} /></div>
            </>
          )}
          {data.otherTypes?.length > 0 && (
            <div className="mt-16">
              <Heading align="center" kicker="Compare vehicle types" title="Looking at a different group size or budget?" />
              <div className="mt-12"><PhotoCards cols="sm:grid-cols-2" items={data.otherTypes.map((t) => ({ href: `/${t.slug}`, image: t.image, title: t.type, meta: t.kicker, price: `₹${groupDigits(t.perKm)}/km`, priceLabel: 'from', note: t.tagline }))} /></div>
            </div>
          )}
        </Section>
      )}

      <CtaBand title={`Ready to book your ${data.name}?`} lede="Tell us your route, date and group size. You'll get a transparent per-km quote in minutes — no surge, no hidden charges." waText={waText} secondary={{ href: data.typeSlugHref, label: data.typeShortName }} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </Shell>
  );
}
