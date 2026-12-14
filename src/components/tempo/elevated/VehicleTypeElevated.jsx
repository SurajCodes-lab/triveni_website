// src/components/tempo/elevated/VehicleTypeElevated.jsx
//
// A vehicle-type hub (the Maharaja Tempo Traveller first) on the elevated
// template (December 2026 revamp). Replaces VehicleTypeClient behind the same
// props. Same H1, same lede, same seaters, USPs, features, specs, cities,
// routes, FAQs and comparison; the seaters are photo cards instead of a
// tabbed selector, so the whole page is in the HTML. Gone: "10,000+ trips"
// and the invented testimonials; the rating is the verified one.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Gallery, PhotoCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { IncludedExcluded, Steps, DestinationCards } from './TempoKit';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { routeExists, canonicalHref } from '@/lib/seo/route-exists';
import { groupDigits } from '@/utilis/pricing';
import { VERIFIED } from '@/lib/seo/business-rating';
import {
  Users, Snowflake, Route as RouteIcon, Receipt, Crown, Sparkles, Gauge, ShieldCheck, Heart, Building2, Mountain, Plane, Zap, Luggage, MapPin, CheckCircle2, Fuel, ArrowRight,
} from '@/components/ui/icons';

const USP_ICONS = { Users, Snowflake, Route: RouteIcon, Receipt, Crown, Sparkles, Gauge, ShieldCheck };
const USECASE_ICONS = { Heart, Building2, Users, Mountain, Plane, Crown };
const HOW_TO = [
  { title: 'Share your trip', text: 'Call or WhatsApp your route, dates and group size — we confirm the right variant and availability.' },
  { title: 'Get a clear quote', text: 'An instant per-km quote with inclusions and any toll/driver-allowance details — no hidden charges.' },
  { title: 'Confirm the booking', text: 'Approve and confirm with a small advance. We lock in your AC vehicle and assign an experienced driver.' },
  { title: 'Travel in comfort', text: 'Your vehicle arrives on time. Enjoy AC comfort, premium seats and 24/7 support throughout.' },
];
const INCLUDED = ['Experienced, verified driver', 'Fuel for the entire trip', 'Air conditioning throughout', 'Premium / push-back seats', 'GST invoice on request', '24/7 customer support'];
const EXCLUDED = ['Tolls, parking & state taxes (at actuals)', 'Driver allowance for overnight trips', 'Night-driving charge after 11 PM', 'Monument / entry tickets', 'Meals & accommodation for guests'];
const routeName = (slug) => String(slug).split('-to-')[1]?.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || slug;

function CompareTable({ current, others }) {
  const cols = [current, ...others].filter(Boolean);
  if (cols.length < 2) return null;
  const rows = [
    ['Seats', (c) => c.seaters.map((s) => s.seats).join(' / ')],
    ['From', (c) => `₹${groupDigits(c.perKm)}/km`],
    ['Capacity', (c) => c.capacity],
    ['Best for', (c) => c.kicker],
    ['Driver', () => 'Included'],
    ['AC', () => 'Full AC'],
  ];
  return (
    <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
      <table className="w-full min-w-[640px] text-left text-[15px]">
        <caption className="sr-only">Tempo Traveller, Force Urbania and Maharaja compared</caption>
        <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
          <tr><th scope="col" className="px-5 py-3"><span className="sr-only">Feature</span></th>{cols.map((c) => <th key={c.slug} scope="col" className={`px-5 py-3 ${c.slug === current.slug ? 'text-amber-300' : ''}`}>{c.type}<span className="block font-normal normal-case tracking-normal text-white/45">{c.kicker}</span></th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.07]">
          {rows.map(([label, render]) => (
            <tr key={label} className="hover:bg-white/[0.03]">
              <th scope="row" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/45">{label}</th>
              {cols.map((c) => <td key={c.slug} className={`px-5 py-4 font-semibold ${c.slug === current.slug ? 'text-amber-300' : 'text-white/85'}`}>{render(c)}</td>)}
            </tr>
          ))}
          <tr>
            <td className="px-5 py-5" />
            {cols.map((c) => <td key={c.slug} className="px-5 py-5"><Link href={`/${c.slug}`} className={c.slug === current.slug ? 'inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-4 py-2 text-xs font-semibold text-[#070B16]' : 'inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10'}>{c.slug === current.slug ? "You're here" : 'View'}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link></td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function VehicleTypeElevated({ data, otherTypes = [], jsonLd }) {
  const waText = `Hi Triveni Cabs™, I'd like to book a ${data.shortName}. Please share the quote.`;
  const stats = (data.stats || []).map((s) => (/rating|trips/i.test(s.label) || /10,000/.test(String(s.value)) ? { value: `${VERIFIED.ratingValue}★`, label: `${VERIFIED.reviewCount} reviews on ${VERIFIED.source}` } : s));
  const capacityParts = String(data.capacity || '').split(' ');
  const routes = Array.isArray(data.routes) ? data.routes : [];
  const routeHref = (r) => (routeExists(`/${data.slug}/${r}`) ? `/${data.slug}/${r}` : canonicalHref(`/${r}`));
  const cityHref = (c) => `/${data.slug}/${String(c).toLowerCase().replace(/\s+/g, '-')}`;
  const nav = [
    { href: '#seaters', label: 'Pick the seater', count: data.seaters.length },
    { href: '#why', label: 'Why this vehicle' },
    { href: '#onboard', label: "What's on board" },
    { href: '#fleet', label: 'The fleet' },
    { href: '#cities', label: 'Cities', count: (data.cities || []).length },
    { href: '#faq', label: 'Questions', count: (data.faqs || []).length },
    ...(otherTypes.length ? [{ href: '#compare', label: 'Compare' }] : []),
  ];

  return (
    <Shell>
      <SetStickyCta price={`₹${groupDigits(data.perKm)}/km`} label={`Book ${data.shortName}`} whatsappText={waText} />
      <Hero
        crumbs={[{ label: data.shortName }]}
        kicker={data.kicker}
        title={data.heroTitle}
        lead={data.heroSubtitle}
        price={`₹${groupDigits(data.perKm)}`}
        priceUnit="/km onwards"
        bullets={['Driver included', 'Fully AC', 'No surge pricing']}
        image={data.heroImage}
        imageAlt={`${data.name} — Triveni Cabs`}
        badge={data.premium ? `${data.shortName} · Luxury spec` : data.shortName}
        specs={[{ icon: Users, label: 'Seats', value: `${capacityParts[0]}–${capacityParts[2] || ''}` }, { icon: Luggage, label: 'Luggage', value: String(data.luggage || '').split(' ')[0] }, { icon: Snowflake, label: 'AC', value: 'Yes' }]}
        waText={waText}
        accent={data.accent || '#F59E0B'}
      />
      <StatsBand stats={stats} />
      <SectionNav items={nav} />

      {/* --------------------------------------------------------- seaters */}
      <Section id="seaters">
        <Heading align="center" kicker="Choose your variant" title="Pick the exact seater for your group" desc="Every variant is fully AC with an experienced driver included. Don't overpay for empty seats — match the vehicle to your group size." />
        <div className="mt-12"><PhotoCards cols={data.seaters.length > 3 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'} items={data.seaters.map((s) => ({ href: routeExists(`/${s.seats}-seater-${data.slug}`) ? `/${s.seats}-seater-${data.slug}` : null, image: s.image, title: s.name, meta: `${s.capacity} · ${s.luggage}`, price: `₹${groupDigits(s.perKm)}/km`, priceLabel: 'outstation from', note: s.blurb }))} /></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[Users, 'Seating', data.capacity], [Luggage, 'Luggage', data.luggage], [Snowflake, 'AC', 'Fully air-conditioned'], [Fuel, 'Fuel', 'Included in ₹/km']].map(([Icon, label, value]) => (
            <div key={label} className="flex items-start gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-inset ring-white/10"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" /><div><div className="text-[10px] uppercase tracking-[0.14em] text-white/45">{label}</div><div className="text-sm font-semibold">{value}</div></div></div>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------------ usps */}
      <Section tone="muted" id="why">
        <Heading align="center" kicker="Why this vehicle" title={data.whyChooseTitle} desc={data.tagline} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {(data.usps || []).map((u) => { const Icon = USP_ICONS[u.icon] || Zap; return (
            <Tile key={u.title}><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-7 w-7" aria-hidden="true" /></span><h3 className="font-display-serif mt-6 text-2xl font-bold leading-tight">{u.title}</h3><p className="mt-3 text-[15px] leading-relaxed text-white/65">{u.desc}</p></Tile>
          ); })}
        </div>
      </Section>

      {/* ------------------------------------------------------- use cases */}
      <Section>
        <Heading align="center" kicker="Built for" title="One vehicle, every kind of group trip" desc="From a wedding baraat to a corporate offsite — this is the vehicle groups reach for." />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {(data.useCases || []).map((u) => { const Icon = USECASE_ICONS[u.icon] || Zap; return (
            <Tile key={u.label} className="text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-7 w-7" aria-hidden="true" /></span><p className="mt-4 font-semibold">{u.label}</p><p className="mt-1 text-xs text-white/50">{u.desc}</p></Tile>
          ); })}
        </div>
      </Section>

      {/* ----------------------------------------------- features + specs */}
      <Section tone="muted" id="onboard">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading kicker="What's onboard" title="Everything included, nothing hidden" desc="A consistent standard across the fleet — every vehicle ships with the same comfort kit." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {(data.features || []).map((f) => <div key={f} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] px-4 py-3.5 ring-1 ring-inset ring-white/10"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-400/20"><CheckCircle2 className="h-4 w-4 text-amber-400" aria-hidden="true" /></span><span className="text-sm text-white/80">{f}</span></div>)}
            </div>
          </div>
          <div>
            <Heading kicker="Pricing & specs" title="Transparent ₹/km — quoted before you pay" desc={data.comparison} />
            <div className="mt-8"><KeyValue rows={data.specs || []} /></div>
            <div className="mt-6"><IncludedExcluded included={INCLUDED} excluded={EXCLUDED} /></div>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- fleet */}
      {(data.gallery || []).length > 0 && (
        <Section id="fleet">
          <Heading align="center" kicker="The fleet" title="Real vehicles, real comfort" desc="A look at the vehicles in this class. Studio shots of every variant coming soon." />
          <div className="mt-12"><Gallery items={data.gallery.map((src, i) => ({ src, caption: i === 0 ? data.shortName : `${data.shortName} fleet` }))} cols="sm:grid-cols-2 lg:grid-cols-3" /></div>
        </Section>
      )}

      {/* ------------------------------------------------- cities + routes */}
      <Section tone="muted" id="cities">
        <Heading align="center" kicker="Where we operate" title="Available across 50+ cities" desc="Tap any city or locality for its own fares, vehicles and routes. We run this coach across Delhi NCR and our major origin cities." />
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {(data.cities || []).map((c) => { const href = cityHref(c); const inner = <><MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{c}</>; return routeExists(href)
            ? <Link key={c} href={href} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-amber-400/40 hover:text-amber-200">{inner}</Link>
            : <span key={c} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">{inner}</span>; })}
        </div>
        {routes.length > 0 && (
          <div className="mt-14">
            <Heading kicker="Popular Delhi-origin routes" title={`Where the ${data.shortName} goes from Delhi`} />
            <div className="mt-10"><DestinationCards origin="Delhi" routes={routes.slice(0, 8).map((r) => ({ name: routeName(r), href: routeHref(r) }))} /></div>
            <div className="mt-10 rounded-[2rem] bg-[#0B1224] p-7 ring-1 ring-inset ring-white/10 sm:p-8">
              <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/20"><RouteIcon className="h-5 w-5" aria-hidden="true" /></span><span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">All Delhi-origin routes</span></div>
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
                {routes.map((r) => <Link key={r} href={routeHref(r)} className="inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-amber-300"><span className="capitalize">{r.split('-to-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' → ')}</span></Link>)}
              </div>
            </div>
          </div>
        )}
      </Section>

      {/* ------------------------------------------------------- how to book */}
      <Section>
        <Heading align="center" kicker="How booking works" title="Booked in under 5 minutes" desc="No app, no surge, no back-and-forth. One call or message and your vehicle is locked in." />
        <div className="mt-12"><Steps steps={HOW_TO} /></div>
      </Section>

      <div id="faq"><FaqGrid kicker="FAQ" title="Questions, answered" faqs={data.faqs || []} /></div>

      {otherTypes.length > 0 && (
        <Section id="compare">
          <Heading align="center" kicker="Compare the fleet" title="Tempo Traveller vs Force Urbania vs Maharaja" desc="Three vehicles, one standard of service. Compare seats, starting price and best-fit use case side by side." />
          <div className="mt-12"><CompareTable current={data} others={otherTypes} /></div>
          <div className="mt-16"><Heading align="center" kicker="Compare vehicle types" title="Looking at a different group size or budget?" desc="Three vehicles, one standard of service. See which fits your trip." /></div>
          <div className="mt-12"><PhotoCards cols="sm:grid-cols-2" items={otherTypes.map((t) => ({ href: `/${t.slug}`, image: t.image, title: t.type, meta: t.kicker, price: `₹${groupDigits(t.perKm)}/km`, priceLabel: 'from', note: t.tagline }))} /></div>
        </Section>
      )}

      <CtaBand title={`Ready to book your ${data.shortName}?`} lede="Tell us your route, date and group size. You'll get a transparent per-km quote in minutes — no surge, no hidden charges, no app needed." waText={waText} secondary={{ href: '#seaters', label: 'Pick a seater' }} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </Shell>
  );
}
