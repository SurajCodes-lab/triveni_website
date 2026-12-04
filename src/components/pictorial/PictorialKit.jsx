'use client';

// PictorialKit — the shared design language for the vehicle city and route
// pages (/force-urbania/* and /maharaja-tempo-traveller/*, 697 pages).
//
// Phase 7 of the redesign moved this kit onto the design system. Every export
// keeps its name, its props and its semantic markup - the H1 with its speakable
// class, the direct-answer paragraph, the real <table>s, the FAQ <h3> + button
// pairs, the breadcrumb nav, every link - so the two templates that render from
// it did not have to change their data flow, and the live pages' titles,
// headings, schema and links are what they were. What changed is the surface:
// tokens instead of slate-and-accent, the Button/Card primitives instead of
// hand-rolled pills, one photo band that grows with its text with the call-
// to-action card overlapping it (the construction the homepage, the tempo city
// page and the sightseeing pages use), and the per-vehicle accent colours
// retired in favour of the one brand. `accent` is still accepted everywhere so
// callers compile; it no longer paints anything.
//
// Two rules every primitive here respects, both learned the hard way on this site:
//
//   1. The hero photo is `priority` and is never wrapped in an entrance
//      animation that starts at opacity 0. Doing that once made the LCP element
//      invisible until hydration finished and pushed mobile LCP to ~11s.
//
//   2. Everything that moves, moves in CSS. No framer-motion is imported by any
//      file in this folder, which keeps these pages off the ~53KB motion bundle.
//      No infinite keyframes either — they cost interaction latency for decoration.

import Link from '@/components/ui/CanonicalLink';
import Image from 'next/image';
import { Button, Card, CardMedia, Eyebrow as DsEyebrow, Badge } from '@/components/ds';
import {
  MapPin, Users, Clock, Star, Shield, Phone, Car, CheckCircle2, ArrowRight,
  Navigation, Plane, Building2, Heart, Briefcase, GraduationCap, Landmark,
  Camera, TrainFront, Bus, Milestone, Hotel, ChevronDown, ChevronRight, Snowflake, Luggage,
  IndianRupee, BadgeCheck, Headphones, Route, Sparkles, Mountain, Compass,
  Crown, Gem, Gauge, Receipt, ShieldCheck,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';
import { groupDigits } from '@/utilis/pricing';

export const PHONE = '+917668570551';
export const wa = (text) => `https://wa.me/917668570551?text=${encodeURIComponent(text)}`;

// Icon names arrive from data as strings. Anything referenced by the datasets
// must be listed here — a missing entry falls back to Car rather than throwing
// at prerender, which is how a sibling client once failed the whole build.
const ICONS = {
  MapPin, Users, Clock, Star, Shield, Car, Navigation, Plane, Building2,
  Heart, Briefcase, GraduationCap, Landmark, Camera, TrainFront, Bus,
  Milestone, Hotel, Snowflake, Luggage, Route, Sparkles, Mountain, Compass,
  Crown, Gem, Gauge, Receipt, ShieldCheck, BadgeCheck, Headphones,
};
export const Icon = ({ name, className }) => {
  const C = ICONS[name] || Car;
  return <C className={className} aria-hidden="true" />;
};

/* ── Per-vehicle accent ──────────────────────────────────────────────
   Kept for the callers that still read the label; the colour is no longer
   painted anywhere in this kit (one brand, per the redesign brief). */
export const VEHICLE_ACCENT = {
  'tempo-traveller': { accent: '#E07A1F', tint: 'amber', label: 'Group travel' },
  'force-urbania': { accent: '#2563EB', tint: 'blue', label: 'Executive travel' },
  'maharaja-tempo-traveller': { accent: '#9F1239', tint: 'rose', label: 'Luxury travel' },
};
export const accentFor = (slug) => (VEHICLE_ACCENT[slug] || VEHICLE_ACCENT['tempo-traveller']).accent;

const WIDE = 'mx-auto w-full max-w-[var(--container-wide)] px-4 sm:px-6';

/* ── Hero ────────────────────────────────────────────────────────────
   Plain SSR markup. The photo paints from the server response. The band
   grows with its text; the card with the facts and the two actions overlaps
   it from below, so the first phone screen holds the headline, the price
   and the way to ask. */
export function PictorialHero({
  image, alt, accent, crumbs = [], badge, badgeIcon = 'MapPin',
  h1, tagline, lead, pills = [], waText, trackKey, children,
}) {
  const [lead0, ...rest] = pills;
  return (
    <header className="bg-canvas">
      <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
        </div>
        <div className={`${WIDE} pt-6 md:pt-10`}>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                {crumbs.map((c, i) => (
                  <li key={c.href || c.name} className="inline-flex items-center gap-1">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    {c.href ? (
                      <Link href={c.href} className="hover:text-white">{c.name}</Link>
                    ) : (
                      <span className="text-white" aria-current="page">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="mt-5 max-w-3xl text-white">
            {badge && (
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand">
                <Icon name={badgeIcon} className="h-3.5 w-3.5" />
                {badge}
              </p>
            )}
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {h1}
            </h1>
            {tagline && <p className="mt-3 text-base font-medium text-slate-200 md:text-lg">{tagline}</p>}
            {lead && <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-base">{lead}</p>}
          </div>
        </div>
      </div>

      <div className={`${WIDE} relative z-10 -mt-20 md:-mt-24`}>
        <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              {lead0 && (
                <p className="font-display text-2xl font-bold tabular-nums text-ink md:text-3xl">{lead0.label}</p>
              )}
              {rest.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-secondary">
                  {rest.map((p) => (
                    <li key={p.label} className="inline-flex items-center gap-1.5">
                      <Icon name={p.iconName || 'Star'} className="h-4 w-4 text-brand-strong" />
                      {p.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <CtaPair accent={accent} waText={waText} trackKey={`${trackKey}_hero`} className="mt-0" />
          </div>
          <p className="mt-3 text-xs text-ink-muted">Dispatch replies with the fare in writing. Fuel and the driver are in the rate; tolls, parking and permits are itemised at actuals.</p>
        </div>
        {children}
      </div>
    </header>
  );
}

export function CtaPair({ accent, waText, trackKey, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`.trim()}>
      <Button href={wa(waText)} variant="whatsapp" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick(trackKey, waText)}>
        <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
        WhatsApp for a quote
      </Button>
      <Button href={`tel:${PHONE}`} variant="secondary" data-keep-call onClick={() => trackPhoneCall(trackKey)}>
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call 7668570551
      </Button>
    </div>
  );
}

export function Eyebrow({ children, accent, tone }) {
  return <DsEyebrow tone={tone || 'muted'}>{children}</DsEyebrow>;
}

export function SectionHead({ eyebrow, title, sub, accent, onDark = false }) {
  return (
    <header className="max-w-3xl">
      {eyebrow && <DsEyebrow tone={onDark ? 'brand' : 'muted'}>{eyebrow}</DsEyebrow>}
      <h2 className={`mt-2 font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] md:text-3xl ${onDark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {sub && (
        <p className={`mt-3 text-base leading-[var(--leading-normal)] ${onDark ? 'text-slate-300' : 'text-ink-secondary'}`}>
          {sub}
        </p>
      )}
    </header>
  );
}

/* ── Direct-answer block (the paragraph search engines lift) ── */
export function QuickAnswer({ accent, children }) {
  return (
    <section className="bg-canvas">
      <div className={`${WIDE} py-8 md:py-10`}>
        <div className="rounded-2xl border border-line bg-canvas-2 p-5 sm:p-6">
          <DsEyebrow>In short</DsEyebrow>
          {/* Week 56: this paragraph is the page's answer and carried no class,
              so the speakable specification every page emits resolved to
              nothing on the 800+ pages built from the pictorial templates. */}
          <p
            className="direct-answer mt-2 text-[15px] leading-relaxed text-ink-secondary sm:text-base [&_strong]:text-ink"
            data-snippet-type="direct-answer"
          >
            {children}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Fare table: real <table> on desktop with a photo in each row, the
      same rows as cards on mobile. Google parses the table for fares. ── */
export function FareTable({ fleet = [], accent, title, sub, eyebrow = 'Transparent pricing' }) {
  if (!fleet.length) return null;
  const th = 'px-5 py-3.5 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';
  return (
    <section className="bg-canvas">
      <div className={`${WIDE} py-[var(--space-section)] md:py-[var(--space-section-md)]`}>
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} accent={accent} />

        <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-line md:block">
          <table className="w-full sm:min-w-[640px] border-collapse bg-canvas text-left text-[15px] rt-stack">
            <caption className="sr-only">{title}</caption>
            <thead className="bg-canvas-2">
              <tr>
                <th scope="col" className={th}>Vehicle</th>
                <th scope="col" className={th}>Seats</th>
                <th scope="col" className={th}>Luggage</th>
                <th scope="col" className={th}>Outstation</th>
                <th scope="col" className={th}>Local (8hr/80km)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {fleet.map((f) => (
                <tr key={f.id || f.name} className="hover:bg-canvas-2">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                    <span className="flex items-center gap-3">
                      <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-line">
                        <Image src={f.image} alt={f.name} fill sizes="64px" className="object-cover" />
                      </span>
                      <span>
                        {f.name}
                        {f.popular && <Badge tone="brand" className="ml-2">Popular</Badge>}
                      </span>
                    </span>
                  </th>
                  <td className="px-5 py-3.5 text-ink-secondary">{f.capacity}</td>
                  <td className="px-5 py-3.5 text-ink-secondary">{f.luggage || '—'}</td>
                  <td className="px-5 py-3.5 font-display font-bold tabular-nums text-ink">{f.outstationRate}</td>
                  <td className="px-5 py-3.5 text-ink-secondary">{f.localRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 grid gap-4 md:hidden">
          {fleet.map((f) => (
            <li key={f.id || f.name}>
              <Card as="article" padding="none">
                <CardMedia ratio="16 / 9">
                  <Image src={f.image} alt={f.name} fill sizes="100vw" className="object-cover" />
                  {f.popular && <Badge tone="brand" className="absolute left-3 top-3">Most booked</Badge>}
                </CardMedia>
                <div className="p-4">
                  <p className="font-display text-base font-bold text-ink">{f.name}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{f.capacity} · {f.luggage || 'luggage on request'}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                    <span className="font-display text-lg font-bold tabular-nums text-ink">{f.outstationRate}</span>
                    <span className="text-xs font-semibold text-ink-secondary">{f.localRate}</span>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Photo card grid (destinations, routes, use cases, related links) ── */
export function PhotoCards({ items = [], accent, cols = 3 }) {
  if (!items.length) return null;
  const grid = cols === 4
    ? 'sm:grid-cols-2 lg:grid-cols-4'
    : cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <ul className={`mt-8 grid gap-5 ${grid}`}>
      {items.map((it) => {
        const inner = (
          <>
            <CardMedia ratio="16 / 10">
              <Image
                src={it.img}
                alt={it.alt || it.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {it.iconName && (
                <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink/85 text-white">
                  <Icon name={it.iconName} className="h-4 w-4" />
                </span>
              )}
            </CardMedia>
            <div className="p-4">
              <h3 className="font-display text-base font-bold leading-snug text-ink">{it.title}</h3>
              {it.meta && <p className="mt-0.5 text-xs font-medium text-ink-muted">{it.meta}</p>}
              {it.body && <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">{it.body}</p>}
              {it.href && <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">See the page<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>}
            </div>
          </>
        );
        return (
          <li key={it.title}>
            <Card as={it.href ? 'div' : 'article'} interactive={!!it.href} padding="none" className="group h-full">
              {it.href ? <Link href={it.href} className="block h-full focus-visible:outline-none">{inner}</Link> : inner}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

/* ── Stat / fact grid on the muted band ── */
export function StatBand({ eyebrow, title, sub, items = [], accent }) {
  if (!items.length) return null;
  return (
    <section className="border-y border-line bg-canvas-2">
      <div className={`${WIDE} py-[var(--space-section)] md:py-[var(--space-section-md)]`}>
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} accent={accent} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <li key={c.label}>
              <Card padding="md" className="h-full">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink">
                  <Icon name={c.iconName} className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-ink-secondary">{c.label}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-2xl font-bold tabular-nums text-ink">{c.value}</span>
                  {c.sub && <span className="text-xs font-medium text-ink-muted">{c.sub}</span>}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Trust strip ── */
export function TrustStrip({ accent, items }) {
  const list = items || [
    { iconName: 'BadgeCheck', title: 'All-inclusive fares', body: 'Fuel and driver in the quoted rate. Tolls and parking at actuals, itemised on the invoice.' },
    { iconName: 'Shield', title: 'Verified drivers', body: 'Commercially licensed, police-verified, and familiar with the route before being assigned to it.' },
    { iconName: 'Headphones', title: '24/7 support', body: 'A real person on the phone during the trip — which matters at 2am on a hill road.' },
    { iconName: 'Snowflake', title: 'Sanitised, fully AC', body: 'Deep-cleaned before every trip, with fresh linens for overnight journeys on request.' },
  ];
  return (
    <section className="bg-canvas">
      <div className={`${WIDE} py-[var(--space-section)] md:py-[var(--space-section-md)]`}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((t) => (
            <li key={t.title}>
              <Card padding="md" className="h-full">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink">
                  <Icon name={t.iconName} className="h-5 w-5" />
                </span>
                <p className="mt-3 font-display text-base font-bold text-ink">{t.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-secondary">{t.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── FAQ accordion (CSS transitions only) ── */
export function FaqAccordion({ faqs = [], accent, title, eyebrow = 'Questions we get asked', open, setOpen }) {
  if (!faqs.length) return null;
  return (
    <section className="bg-canvas">
      <div className={`${WIDE} py-[var(--space-section)] md:py-[var(--space-section-md)]`}>
        <SectionHead eyebrow={eyebrow} title={title} accent={accent} />
        <div className="mt-8 grid items-start gap-3 lg:grid-cols-2">
          {faqs.map((f, i) => {
            const q = f.question || f.q;
            const a = f.answer || f.a;
            return (
              <div
                key={q}
                className={`overflow-hidden rounded-2xl border bg-canvas transition-colors duration-200 ${open === i ? 'border-line-strong shadow-[var(--elev-1)]' : 'border-line'}`}
              >
                <h3 className="m-0">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <span className={`text-base font-bold leading-relaxed text-ink ${i === 0 ? 'speakable-faq-first' : ''}`}>{q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                </h3>
                {open === i && (
                  <p className="border-t border-line px-5 py-4 text-[15px] leading-relaxed text-ink-secondary">{a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA band ── */
export function CtaBand({ image, accent, title, body, waText, trackKey, bullets = [], children }) {
  return (
    <section className="relative isolate overflow-hidden bg-canvas-ink text-white">
      {image && (
        <div className="absolute inset-0 -z-10 opacity-20">
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      )}
      <div className={`${WIDE} grid gap-10 py-[var(--space-section)] md:grid-cols-[1.1fr_1fr] md:py-[var(--space-section-md)]`}>
        <div>
          <h2 className="font-display text-2xl font-bold tracking-[var(--tracking-tight)] md:text-3xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">{body}</p>
          <CtaPair accent={accent} waText={waText} trackKey={`${trackKey}_footer`} className="mt-6" />
          {bullets.length > 0 && (
            <ul className="mt-8 space-y-2.5">
              {bullets.map((li) => (
                <li key={li} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {li}
                </li>
              ))}
            </ul>
          )}
        </div>
        {children && <div className="rounded-2xl bg-canvas p-1 text-ink shadow-[var(--elev-3)]">{children}</div>}
      </div>
    </section>
  );
}

/* ── Vehicle switcher: same page, other fleet ── */
export function VehicleSwitch({ others = [], accent, suffix }) {
  if (!others.length) return null;
  return (
    <section className="border-t border-line bg-canvas-2">
      <div className={`${WIDE} py-8 md:py-10`}>
        <DsEyebrow>Other vehicles</DsEyebrow>
        <p className="mt-2 text-sm text-ink-secondary">Same journey, a different fleet:</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {others.map((o) => (
            <Button key={o.href} href={suffix ? `${o.href}/${suffix}` : o.href} variant="secondary" size="sm">
              {o.heroLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Trip fare table: the fare for THIS corridor, per seater, worked on the
      published per-km rate and the billed distance (300 km per day minimum).
      Real <table> on desktop, cards on mobile. The arithmetic is the page's
      existing published method, unchanged. ── */
export function TripFareTable({ fleet = [], distance, accent, origin, destination, vehicleLabel }) {
  const m = /(\d[\d,]*)\s*km/i.exec(String(distance || ''));
  const km = m ? Number(m[1].replace(/,/g, '')) : 0;
  const rows = fleet.filter((f) => f.perKm);
  if (!km || !rows.length) return null;
  const oneWayKm = Math.max(km, 300);
  const roundKm = Math.max(km * 2, 600);
  const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const title = `${origin} to ${destination} by ${vehicleLabel}: the fare for each seater`;
  const th = 'px-5 py-3.5 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';
  return (
    <section className="border-b border-line bg-canvas-2">
      <div className={`${WIDE} py-[var(--space-section)] md:py-[var(--space-section-md)]`}>
        <SectionHead
          eyebrow="What this trip costs"
          title={title}
          sub={`Worked on the ${km} km drive at each seater's outstation rate${km < 300 ? ', billed on the 300 km per day minimum' : ''}; the two-day round trip is worked on ${roundKm.toLocaleString('en-IN')} km. Fuel and the driver are included. Tolls, parking and state permits are added at actuals and itemised on the invoice.`}
          accent={accent}
        />
        <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-line bg-canvas md:block">
          <table className="w-full sm:min-w-[640px] border-collapse text-left text-[15px] rt-stack">
            <caption className="sr-only">{title}</caption>
            <thead className="bg-canvas-2">
              <tr>
                <th scope="col" className={th}>Seater</th>
                <th scope="col" className={th}>Seats</th>
                <th scope="col" className={th}>Rate</th>
                <th scope="col" className={th}>One way · {oneWayKm.toLocaleString('en-IN')} km</th>
                <th scope="col" className={th}>Two-day round trip · {roundKm.toLocaleString('en-IN')} km</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((f) => (
                <tr key={f.id || f.name} className="hover:bg-canvas-2">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                    {f.name}
                    {f.popular && <Badge tone="brand" className="ml-2">Popular</Badge>}
                  </th>
                  <td className="px-5 py-3.5 text-ink-secondary">{f.capacity}</td>
                  <td className="px-5 py-3.5 text-ink-secondary">₹{groupDigits(f.perKm)}/km</td>
                  <td className="px-5 py-3.5 font-display text-lg font-bold tabular-nums text-ink">{inr(f.perKm * oneWayKm)}</td>
                  <td className="px-5 py-3.5 font-semibold tabular-nums text-ink">{inr(f.perKm * roundKm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:hidden">
          {rows.map((f) => (
            <li key={f.id || f.name}>
              <Card padding="sm">
                <p className="font-display text-base font-bold text-ink">{f.name}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{f.capacity} · ₹{groupDigits(f.perKm)}/km</p>
                <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">One way</span>
                    <span className="font-display text-xl font-bold tabular-nums text-ink">{inr(f.perKm * oneWayKm)}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Two-day round trip</span>
                    <span className="text-base font-semibold tabular-nums text-ink">{inr(f.perKm * roundKm)}</span>
                  </span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Each figure is the seater&apos;s published per-kilometre rate multiplied by the billed distance. The written quote confirms it for your date and pickup point.
        </p>
      </div>
    </section>
  );
}

/* ── Route stepper: pickup, the planned halts and the drop as a card strip ── */
export function RouteStepper({ origin, destination, stops = [], accent }) {
  const points = [
    { name: origin, tag: 'Pickup', iconName: 'MapPin' },
    ...stops.map((s, i) => ({ name: s, tag: `Halt ${i + 1}` })),
    { name: destination, tag: 'Drop', iconName: 'Milestone' },
  ];
  return (
    <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((p, i) => (
        <li key={`${p.name}-${i}`} className="flex items-start gap-3 rounded-2xl border border-line bg-canvas p-4">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${p.iconName ? 'bg-brand text-ink' : 'bg-ink text-white'}`}>
            {p.iconName ? <Icon name={p.iconName} className="h-4 w-4" /> : i}
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{p.tag}</span>
            <span className="mt-0.5 block text-sm font-bold text-ink">{p.name}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
