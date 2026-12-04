import Link from '@/components/ui/CanonicalLink';
import { Phone, ArrowRight, ChevronRight, MapPin, ShieldCheck, Clock, Star } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { canonicalClientHref } from '@/lib/seo/client-route-exists';
import { Button, Container, Section, Card, Eyebrow } from '@/components/ds';
import { VERIFIED } from '@/lib/seo/business-rating';

const PHONE = '+917668570551';
const WA = 'https://wa.me/917668570551';

// Server-safe category-hub landing page. Lists every route/city in a category as
// internal links (crawl + internal-link equity), with hero, intro, CTAs and trust row.
// Phase 9 of the redesign moved it onto the design system: the same photo band
// that grows with its text, the two actions in a card overlapping it, the link
// list as cards, the one dark band at the close. Same H1, same intro, same
// links, same headings; seventeen hubs render from this file.
// Props:
//   title, subtitle, intro (string), breadcrumbLabel,
//   items: [{ href, label, sub? }], total (number, optional),
//   columns (optional grid hint), waText (optional prefilled WhatsApp text)
export default function CategoryHubClient({
  title,
  subtitle,
  intro,
  breadcrumbLabel,
  items = [],
  waText,
  // Week 57: all fourteen hubs on this template rendered ZERO photographs —
  // the only <img> on any of them was the site logo. A photographic hero is
  // optional so a hub without a sensible image degrades to the plain ink band
  // rather than rendering a broken one. Plain <img>, server rendered,
  // fetchPriority high: this is the LCP element and must not wait on hydration.
  heroImage,
  heroAlt,
  // Week 56: the detail sections were rendering as a sibling after </main>,
  // so the page's own fare table and questions sat outside its primary
  // content. They belong inside, ahead of the closing call to action.
  children,
}) {
  const count = items.length;
  const wa = `${WA}?text=${encodeURIComponent(waText || `Hi, I want to book a cab. (${breadcrumbLabel || title})`)}`;

  return (
    <main className="bg-canvas">
      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        <div className="relative isolate bg-canvas-ink pb-24 md:pb-28">
          {heroImage && (
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <img
                src={heroImage}
                alt={heroAlt || title}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
            </div>
          )}
          <Container width="wide" className="pt-6 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li className="text-white" aria-current="page">{breadcrumbLabel || title}</li>
              </ol>
            </nav>
            <div className="mt-5 max-w-3xl text-white">
              {subtitle && <Eyebrow tone="brand">{subtitle}</Eyebrow>}
              <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
                {title}
              </h1>
              {intro && (
                <p data-speakable className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
                  {intro}
                </p>
              )}
            </div>
          </Container>
        </div>

        <Container width="wide" className="relative z-10 -mt-16 md:-mt-20">
          <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-secondary">
                <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
                <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Verified drivers</li>
                <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />24/7 support</li>
                <li className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-strong" aria-hidden="true" />{count}+ routes</li>
              </ul>
              <div className="flex flex-wrap gap-2.5">
                <Button href={wa} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Quote</Button>
                <Button href={`tel:${PHONE}`} variant="secondary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call 7668570551</Button>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* ------------------------------------------------------ links grid */}
      <Section width="wide" title={`All ${breadcrumbLabel || title} (${count})`} lede="Tap any route for fares, details and instant booking.">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <li key={it.href}>
              <Card interactive padding="none" className="h-full">
                <Link
                  href={canonicalClientHref(it.href)}
                  className="group flex h-full items-center justify-between gap-3 px-4 py-3 focus-visible:outline-none"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-ink">{it.label}</span>
                    {it.sub && <span className="block truncate text-[12px] text-ink-muted">{it.sub}</span>}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-ink" aria-hidden="true" />
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* Page detail: fare table, what you can book, questions. Supplied by the
          hub's own page file from its family data, so a hub with nothing to add
          renders nothing here. */}
      {children}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" width="wide" title="Not sure which option fits?" lede="Tell us your route — we'll share the best fare and vehicle in minutes.">
        <div className="flex flex-wrap gap-3">
          <Button href={`tel:${PHONE}`} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call Now</Button>
          <Button href={wa} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Us</Button>
        </div>
      </Section>
    </main>
  );
}
