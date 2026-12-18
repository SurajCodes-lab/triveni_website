// src/components/elevated/Elevated.jsx
//
// Server-rendered primitives in the visual language of the per-seater pages
// (VehicleSeaterClient): the dark ground, the gradient headline, the price pill,
// the photo card with a badge and three specs, the stats band, the ring cards.
// Built for the new-pages list (phase 5) so the bus seater, luxury car, darshan,
// state and tour-hub pages read as one elevated family without a client bundle:
// nothing here uses state, so the whole page is in the HTML a crawler fetches.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button } from '@/components/ds';
import { CONTACT } from '@/lib/nav';
import { VERIFIED } from '@/lib/seo/business-rating';
import { Phone, Star, CheckCircle2, ArrowRight, ChevronRight, ShieldCheck, Clock } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

export const wa = (text) => `https://wa.me/917668570551?text=${encodeURIComponent(text)}`;
const INK = '#070B16';

export function Shell({ children }) {
  return <div className="relative overflow-hidden bg-[#070B16] text-white selection:bg-amber-400 selection:text-[#070B16]">{children}</div>;
}

export function Glow({ className = '', color = '#F59E0B55', style = {} }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute -z-10 rounded-full blur-3xl ${className}`} style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, ...style }} />;
}

export function Stars({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${VERIFIED.ratingValue} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />)}
    </span>
  );
}

export function Crumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-1.5 text-xs text-white/45">
      <Link href="/" className="hover:text-amber-300">Home</Link>
      {items.map((c, i) => (
        <span key={c.href || c.label} className="inline-flex items-center gap-1.5">
          <span aria-hidden="true">/</span>
          {i === items.length - 1 || !c.href ? <span className="text-white/80">{c.label}</span> : <Link href={c.href} className="hover:text-amber-300">{c.label}</Link>}
        </span>
      ))}
    </nav>
  );
}

export function CtaRow({ waText, light = true }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
      <Button href={wa(waText)} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp the trip</Button>
    </div>
  );
}

/**
 * The hero: kicker pill, gradient headline, lead, a price pill (or a plain
 * highlight when no card figure exists), the booking row, and on the right a
 * photo card with a badge and up to three specs.
 */
export function Hero({ crumbs, kicker, title, titleNode, sub, lead, price, priceUnit = '/km onwards', highlight, highlightNote, bullets = [], image, imageAlt, badge, badges = [], inset, specs = [], waText, panel, accent = '#F59E0B' }) {
  const showPanel = Boolean(panel) || specs.length > 0;
  return (
    <>
      {/* A full-bleed photograph of the place or the vehicle, darkened into the
          ink ground along its foot and left edge, with the copy bottom-aligned
          over it. The fare panel, or the caller's enquiry form, overlaps the
          hero's lower edge. `isolate` keeps the -z layers inside the section;
          without it they fall behind the page and vanish (14 Dec 2026). */}
      <section className="relative isolate flex min-h-[600px] flex-col overflow-hidden lg:min-h-[720px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={image} alt={imageAlt || ''} fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/55 to-[#070B16]/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B16]/85 via-[#070B16]/30 to-transparent" />
          <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
          <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full opacity-30 blur-3xl" style={{ background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)` }} />
        </div>
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-8 sm:px-8 lg:px-12 lg:pt-10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <Crumbs items={crumbs} />
            {(badge || badges.length > 0) && (
              <div className="flex flex-wrap gap-2">
                {badge && <span className="rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-3 py-1 text-xs font-bold text-[#070B16] shadow-lg">{badge}</span>}
                {badges.map((b) => <span key={b} className="rounded-full bg-[#070B16]/70 px-3 py-1 text-xs font-bold text-white shadow-lg ring-1 ring-white/15 backdrop-blur">{b}</span>)}
              </div>
            )}
          </div>
          <div className={`mt-auto max-w-3xl ${showPanel ? 'pb-36 lg:pb-44' : 'pb-16 lg:pb-24'}`}>
            {kicker && (
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />{kicker}
              </span>
            )}
            <h1 className="speakable-headline font-display-serif mt-6 text-4xl font-bold leading-[1.04] tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[4.25rem]">
              {titleNode || <span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{title}</span>}
            </h1>
            {sub && <p className="mt-4 text-base font-medium text-white/85 sm:text-lg">{sub}</p>}
            <p className="speakable-lead mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {price ? (
                <div className="flex items-baseline gap-1.5 rounded-2xl border border-white/15 bg-[#070B16]/50 px-4 py-2.5 backdrop-blur">
                  <span className="bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">{price}</span>
                  <span className="text-sm text-white/60">{priceUnit}</span>
                </div>
              ) : highlight ? (
                <div className="rounded-2xl border border-white/15 bg-[#070B16]/50 px-4 py-2.5 backdrop-blur">
                  <span className="bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-lg font-bold text-transparent">{highlight}</span>
                  {highlightNote && <span className="ml-2 text-sm text-white/60">{highlightNote}</span>}
                </div>
              ) : null}
              <div className="flex items-center gap-2"><Stars /><span className="text-sm text-white/70">{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</span></div>
            </div>
            <div className="mt-8"><CtaRow waText={waText} /></div>
            {bullets.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
                {bullets.map((b) => <span key={b} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />{b}</span>)}
              </div>
            )}
          </div>
        </div>
        {/* A second photograph, the vehicle over the place, floats at the hero's lower right on wide screens. */}
        {inset?.src && (
          <div className={`absolute right-5 hidden h-28 w-44 overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/20 sm:right-8 md:block lg:right-12 lg:h-36 lg:w-56 ${showPanel ? 'bottom-44 lg:bottom-52' : 'bottom-24'}`}>
            <Image src={inset.src} alt={inset.alt || ''} fill sizes="224px" className="object-cover" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </section>
      {showPanel && (
        <div className="relative z-10 mx-auto -mt-24 w-full max-w-7xl px-5 sm:px-8 lg:-mt-28 lg:px-12">
          {panel || (
            <div className="grid overflow-hidden rounded-[2rem] bg-[#0B1224]/95 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:grid-cols-[auto_1fr]">
              <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5 sm:border-b-0 sm:border-r">
                <div className="font-display-serif bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-4xl font-bold leading-none text-transparent">{VERIFIED.ratingValue}</div>
                <div><Stars /><div className="mt-0.5 text-[11px] text-white/55">{VERIFIED.reviewCount} reviews on {VERIFIED.source}</div></div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10">
                {specs.slice(0, 3).map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="flex flex-col items-center gap-1 px-3 py-5 text-center">
                      {Icon && <Icon className="h-4 w-4 text-amber-400" aria-hidden="true" />}
                      <span className="text-base font-bold text-white">{s.value}</span>
                      <span className="text-[10px] uppercase tracking-wider text-white/50">{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export function StatsBand({ stats = [] }) {
  if (!stats.length) return null;
  return (
    <section className="relative border-y border-white/[0.07] bg-white/[0.03]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className={`grid grid-cols-2 divide-white/[0.07] lg:divide-x ${{ 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3' }[Math.min(stats.length, 4)] || 'lg:grid-cols-4'}`}>
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-9 text-center lg:text-left">
              <div className="font-display-serif text-4xl font-bold leading-none sm:text-5xl"><span className="bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">{s.value}</span></div>
              <div className="mt-2 text-sm text-white/55">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Heading({ kicker, title, desc, align = 'left', as: Tag = 'h2' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {kicker && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{kicker}</p>}
      <Tag className="font-display-serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</Tag>
      {desc && <p className="mt-4 text-[15px] leading-relaxed text-white/60">{desc}</p>}
    </div>
  );
}

export function Section({ children, tone = 'plain', className = '', id }) {
  const bg = tone === 'muted' ? 'border-y border-white/[0.07] bg-white/[0.025]' : '';
  // scroll-mt keeps an anchored heading clear of the sticky header and the
  // sticky section nav. The scroll-linked fade (reveal-up) goes on the cards,
  // not on the section: a view() timeline on a section taller than the screen
  // would hold it half-faded for as long as the reader scrolls through it.
  return <section id={id} className={`relative scroll-mt-32 py-14 sm:py-16 lg:py-24 ${bg} ${className}`}><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">{children}</div></section>;
}

export function Tile({ children, className = '', as: Tag = 'div' }) {
  return <Tag className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 ring-1 ring-inset ring-white/10 ${className}`}>{children}</Tag>;
}

export function CheckList({ items = [], tone = 'amber' }) {
  const ring = tone === 'emerald' ? 'text-emerald-400' : 'text-amber-400';
  return (
    <ul className="space-y-2.5">
      {items.map((x) => <li key={x} className="flex items-start gap-3 text-[15px] text-white/80"><CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${ring}`} aria-hidden="true" />{x}</li>)}
    </ul>
  );
}

export function KeyValue({ rows = [] }) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-[#0B1224] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10">
      <dl className="divide-y divide-white/[0.07]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 px-6 py-4">
            <dt className="text-sm text-white/55">{k}</dt>
            <dd className="text-right text-sm font-semibold text-white">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Chips({ items = [] }) {
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((l) => (
        <li key={l.href || l.label}>
          {l.href ? (
            <Link href={l.href} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-amber-400/40 hover:text-amber-200">
              {l.label}{l.note && <span className="text-xs font-normal text-white/45">· {l.note}</span>}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/60">{l.label}{l.note && <span className="text-xs text-white/40">· {l.note}</span>}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function LinkCards({ items = [], cols = 'sm:grid-cols-2 lg:grid-cols-4' }) {
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((it) => (
        <li key={it.href || it.title}>
          <Link href={it.href} className="group block h-full rounded-[1.5rem] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10 transition-all hover:-translate-y-0.5 hover:ring-amber-400/40">
            {it.kicker && <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">{it.kicker}</p>}
            <p className="font-display-serif mt-1 text-lg font-bold leading-snug">{it.title}</p>
            {it.meta && <p className="mt-2 text-[13px] text-white/50">{it.meta}</p>}
            {it.price && <p className="mt-3 text-sm"><span className="text-white/45">from </span><span className="font-bold text-amber-300">{it.price}</span></p>}
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white/80 group-hover:text-amber-200">{it.cta || 'Open'}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PhotoCards({ items = [], cols = 'sm:grid-cols-2 lg:grid-cols-4', featured = false }) {
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((it, i) => {
        const big = featured && i === 0;
        const inner = (
          <>
            <div className={big ? 'relative min-h-[16rem] w-full flex-1 overflow-hidden sm:min-h-[20rem]' : 'relative aspect-[4/3] w-full overflow-hidden'}>
              <Image src={it.image} alt={it.alt || it.title} fill sizes={big ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/90 via-[#070B16]/20 to-transparent" />
              {it.badge && <span className="absolute left-3 top-3 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-3 py-1 text-xs font-bold text-[#070B16] shadow-lg">{it.badge}</span>}
            </div>
            <div className="p-3.5 sm:p-4">
              <p className={big ? 'font-display-serif text-2xl font-bold leading-snug sm:text-3xl' : 'font-display-serif text-base font-bold leading-snug sm:text-lg'}>{it.title}</p>
              {it.meta && <p className="mt-1 text-[12px] text-white/50 sm:text-[13px]">{it.meta}</p>}
              {it.price && <p className="mt-2 text-sm"><span className="text-white/45">{it.priceLabel || 'from'} </span><span className="font-bold text-amber-300">{it.price}</span></p>}
              {it.note && <p className="mt-2 text-[12px] text-white/55 sm:text-[13px]">{it.note}</p>}
              {it.href && <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white/70 transition-colors group-hover:text-amber-200">{it.cta || 'Open'}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>}
            </div>
          </>
        );
        const cls = `group ${big ? 'flex h-full flex-col' : 'block h-full'} overflow-hidden rounded-[1.75rem] bg-white/[0.03] ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-amber-400/40 hover:shadow-[0_24px_60px_-30px_rgba(245,158,11,0.35)]`;
        return <li key={it.href || it.title} className={big ? 'reveal-up sm:col-span-2 sm:row-span-2' : 'reveal-up'}>{it.href ? <Link href={it.href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}</li>;
      })}
    </ul>
  );
}

/**
 * A photo mosaic: the first photograph large, the rest in a grid, each with its
 * caption. Server-rendered; the photographs are the place's own from the bank.
 */
export function Gallery({ items = [], cols = 'sm:grid-cols-2 lg:grid-cols-4' }) {
  if (!items.length) return null;
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((g, i) => (
        <li key={g.src} className={`reveal-up ${i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}`}>
          <figure className="group relative h-full overflow-hidden rounded-[1.5rem] ring-1 ring-inset ring-white/10">
            <div className={`relative w-full ${i === 0 ? 'aspect-[4/3] sm:h-full sm:min-h-[20rem]' : 'aspect-[4/3]'}`}>
              <Image src={g.src} alt={g.caption || ''} fill sizes={i === 0 ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, 25vw'} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/85 via-transparent to-transparent" />
            </div>
            {g.caption && <figcaption className="absolute bottom-3 left-4 right-4 text-sm font-semibold text-white drop-shadow">{g.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}

/**
 * A row of anchor chips that jump to the page's sections. It sticks under the
 * site header (60px on phones, 72px from md, the header's own CSS variables)
 * so a long page keeps its map in view, and on a phone it is one row that
 * scrolls sideways instead of four rows of chips (December 2026 revamp).
 */
export function SectionNav({ items = [] }) {
  if (!items.length) return null;
  return (
    <nav aria-label="On this page" className="sticky top-[var(--header-h)] z-[150] border-b border-white/[0.07] bg-[#070B16]/85 backdrop-blur-xl md:top-[var(--header-h-md)]">
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <a key={it.href} href={it.href} className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-white/75 transition-colors hover:border-amber-400/40 hover:text-amber-200">
            {it.label}{typeof it.count === 'number' && <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-xs font-bold text-amber-300">{it.count}</span>}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function FaqGrid({ faqs = [], kicker = 'Before you book', title }) {
  if (!faqs.length) return null;
  return (
    <Section tone="muted">
      <Heading kicker={kicker} title={title} />
      <div className="mt-10 grid items-start gap-3 lg:grid-cols-2">
        {faqs.map((f, i) => (
          <details key={f.question} className="group rounded-2xl bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10 transition-colors open:bg-white/[0.05] open:ring-amber-400/30" open={i === 0}>
            <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold leading-relaxed text-white marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>
              {f.question}
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-amber-300 ring-1 ring-white/10 transition-transform duration-300 group-open:rotate-180 group-open:bg-amber-400 group-open:text-[#070B16]" aria-hidden="true"><ChevronRight className="h-4 w-4 rotate-90" /></span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">{f.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function TrustRow() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/55">
      <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-400" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
      <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />Verified drivers</li>
      <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />Dispatch answers 24x7</li>
    </ul>
  );
}

export function CtaBand({ title, lede, waText, secondary }) {
  return (
    // The amber ground is painted on the section itself, not on a layer behind
    // it: the first live build had it as a -z-10 child, which fell behind the
    // page's dark ground and left ink text on ink (14 Dec 2026).
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 py-20">
      <div className="mx-auto max-w-4xl px-5 text-center text-[#070B16]">
        <h2 className="font-display-serif text-3xl font-bold md:text-5xl">{title}</h2>
        {lede && <p className="mx-auto mt-4 max-w-xl text-lg text-[#070B16]/75">{lede}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* A plain link, not the design-system button: its variants carry their own
              colours and the "secondary" one rendered as a blank white box here. */}
          <a href={CONTACT.phoneHref} data-keep-call className="inline-flex items-center gap-2 rounded-full bg-[#070B16] px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#0B1224]"><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</a>
          <Button href={wa(waText)} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp us</Button>
          {secondary && <Button href={secondary.href} variant="ghost" className="text-[#070B16] hover:bg-[#070B16]/10">{secondary.label}<ChevronRight className="h-4 w-4" aria-hidden="true" /></Button>}
        </div>
      </div>
    </section>
  );
}
