// src/components/rental/RentalPackagePage2026.jsx
//
// The rental package page: /monthly-car-rental, /half-day-cab-rental,
// /full-day-cab-rental, /multi-day-cab-hire and /airport-city-tour-combo.
// Week 61 redesign of the rental family.
//
// Replaces RentalPackageClient (496 lines, 'use client', a 70vh gradient hero,
// gold-foil headlines and a typed "10,000+ trips" line) with a server
// component on the design-system primitives and one client island, the
// enquiry panel. Same props as the old component, so each page.js changes one
// import and one tag. Everything the page says is the package record it was
// already reading:
//
//   fares, extra km, extra hour   rental.fares / extraKm / extraHour, the
//                                 published strings, shown as written
//   inclusions, exclusions, best-for uses, cities, description, FAQs   the same arrays
//   the heading                   headingLead + headingTail, one string, so the
//                                 H1 text is byte-identical to the old page
//   the rating                    VERIFIED, not a typed figure
//
// Two things the old template said are gone rather than restyled: the
// "10,000+ trips" trust line and "Thousands of happy customers", neither of
// which the business measures. The rating shown is the verified one with its
// source and count.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import RentalEnquiry from './RentalEnquiry';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import {
  ArrowRight, MapPin, Clock, ShieldCheck, Star, Phone, ChevronRight, Check, IndianRupee, Car, Navigation, Zap,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const DEFAULT_FLEET = [
  { src: '/images/car/swift_dzire.jpg', alt: 'Swift Dzire sedan from the Triveni Cabs fleet' },
  { src: '/images/car/ertiga.jpg', alt: 'Ertiga SUV from the Triveni Cabs fleet' },
  { src: '/images/car/innova_crysta.jpg', alt: 'Innova Crysta from the Triveni Cabs fleet' },
];

const DEFAULT_LINKS = [
  { href: '/full-day-cab-rental', label: 'Full Day Cab Rental' },
  { href: '/half-day-cab-rental', label: 'Half Day Cab Rental' },
  { href: '/multi-day-cab-hire', label: 'Multi-Day Cab Hire' },
  { href: '/monthly-car-rental', label: 'Monthly Car Rental' },
  { href: '/outstation-cabs', label: 'Outstation Cab Service' },
  { href: '/tour-package', label: 'Tour Packages from Delhi' },
  { href: '/tempo-traveller', label: 'Tempo Traveller Hire' },
  { href: '/airport-city-tour-combo', label: 'Airport + City Tour Combo' },
];

export default function RentalPackagePage2026({ rental, heroImage = null, fleetImages = null, shortAnswer = null }) {
  const hero = typeof heroImage === 'string' ? { src: heroImage, alt: '' } : heroImage;
  const fleet = Array.isArray(fleetImages) && fleetImages.length >= 3 ? fleetImages : DEFAULT_FLEET;
  const heading = `${rental.headingLead || rental.duration} ${rental.headingTail || 'Cab Rental Package'}`;
  const waText = `Hi! I want to book ${rental.title}. Please share availability and pricing details.`;
  const waHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(waText)}`;
  const vehicles = [
    { key: 'sedan', type: 'Sedan', desc: 'Swift Dzire / Honda Amaze', capacity: '4 Passengers', fare: rental.fares.sedan, extra: rental.extraKm?.sedan, extraHr: rental.extraHour?.sedan },
    { key: 'suv', type: 'SUV', desc: 'Ertiga / Innova', capacity: '6 Passengers', fare: rental.fares.suv, extra: rental.extraKm?.suv, extraHr: rental.extraHour?.suv, popular: true },
    { key: 'innova', type: 'Innova Crysta', desc: 'Premium Comfort', capacity: '6 Passengers', fare: rental.fares.innova, extra: rental.extraKm?.innova, extraHr: rental.extraHour?.innova },
  ];
  const links = rental.relatedLinks || DEFAULT_LINKS;

  return (
    <div className="bg-canvas">
      <SetStickyCta price={`From ${rental.fares.sedan}`} label={rental.headingLead || rental.title} whatsappText={waText} />

      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate bg-canvas">
        <div className="absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden bg-canvas-ink md:h-[340px]">
          {hero?.src && <Image src={hero.src} alt="" fill priority sizes="100vw" className="object-cover object-center" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/outstation-cabs" className="hover:text-white">Cab Services</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{rental.duration} Rental</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <Eyebrow tone="brand">{rental.duration} package · {rental.km}</Eyebrow>
            <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {heading}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
              {rental.speakableLead || `Sedan ${rental.fares.sedan}, SUV ${rental.fares.suv}, Innova Crysta ${rental.fares.innova}. ${rental.km}, with the vehicle, fuel and driver in the rate.`}
            </p>
          </div>

          {/* the enquiry card overhangs the band, as every redesigned page does */}
          <div className="mt-6 md:mt-8">
            <RentalEnquiry
              title={`Get a written quote for ${rental.headingLead || rental.title}`}
              context={rental.slug}
              vehicles={vehicles.map((v) => ({ key: v.key, label: v.type, sub: v.fare }))}
              cities={rental.cities || []}
              trackKey="rental_package_enquiry"
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Verified drivers</li>
            <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />Dispatch answers 24x7</li>
          </ul>
        </Container>
      </section>

      {shortAnswer}

      {/* ------------------------------------------------------ the vehicles */}
      <Section eyebrow="Vehicle options" title="Choose your vehicle" lede={`Three classes on the same ${rental.duration} package. The rate is the published one; extra kilometres and hours are billed only if you go past what is included.`} width="wide">
        <ul className="grid gap-4 md:grid-cols-3">
          {vehicles.map((v, i) => (
            <li key={v.key}>
              <Card as="article" padding="none" className="h-full">
                <CardMedia ratio="4 / 3">
                  <Image src={fleet[i].src} alt={fleet[i].alt || v.type} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </CardMedia>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{v.type}</h3>
                      <p className="mt-0.5 text-[13px] text-ink-muted">{v.desc} · {v.capacity}</p>
                    </div>
                    {v.popular && <Badge tone="brand">Most booked</Badge>}
                  </div>
                  <p className="mt-4 font-display text-2xl font-bold tabular-nums text-ink">{v.fare}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[13px]">
                    {v.extra && <><dt className="text-ink-muted">Extra km</dt><dd className="font-semibold text-ink">{v.extra}</dd></>}
                    {v.extraHr && <><dt className="text-ink-muted">Extra hour</dt><dd className="font-semibold text-ink">{v.extraHr}</dd></>}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button href={waHref} variant="whatsapp" size="sm" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book this</Button>
                    <Button href={CONTACT.phoneHref} variant="secondary" size="sm" data-keep-call aria-label={`Call to book ${v.type}`}><Phone className="h-4 w-4" aria-hidden="true" />Call</Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------- included and extra charges */}
      <Section tone="muted" eyebrow="The package" title="What’s included" width="wide">
        <div className="grid gap-6 md:grid-cols-2">
          <Card as="article" padding="lg">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><Check className="h-5 w-5 text-status-success" aria-hidden="true" />Included in package</h3>
            <ul className="mt-4 space-y-2.5">
              {rental.inclusions.map((item) => <li key={item} className="flex gap-2.5 text-[15px] text-ink-secondary"><Check className="mt-1 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{item}</li>)}
            </ul>
          </Card>
          <Card as="article" padding="lg">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><IndianRupee className="h-5 w-5 text-brand-strong" aria-hidden="true" />Extra charges</h3>
            <ul className="mt-4 space-y-2.5">
              {rental.exclusions.map((item) => <li key={item} className="flex gap-2.5 text-[15px] text-ink-secondary"><IndianRupee className="mt-1 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />{item}</li>)}
            </ul>
          </Card>
        </div>
      </Section>

      {/* ------------------------------------------------------- fare table */}
      <Section eyebrow="The fares" title={`How much does a ${rental.duration} cab cost?`} lede={`Flat rates for ${rental.duration} / ${rental.km}. No surge pricing; extra km and hours billed transparently only if you exceed the package.`} width="wide">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <caption className="sr-only">{rental.duration} rental fares by vehicle</caption>
            <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3">Vehicle</th>
                <th scope="col" className="px-4 py-3">Package fare</th>
                <th scope="col" className="px-4 py-3">Extra km</th>
                <th scope="col" className="px-4 py-3">Extra hour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Sedan (4 seater)', rental.fares.sedan, rental.extraKm?.sedan, rental.extraHour?.sedan],
                ['SUV (6 seater)', rental.fares.suv, rental.extraKm?.suv, rental.extraHour?.suv],
                ['Innova Crysta (6 seater)', rental.fares.innova, rental.extraKm?.innova, rental.extraHour?.innova],
              ].map(([type, fare, km, hr]) => (
                <tr key={type} className="hover:bg-canvas-2">
                  <th scope="row" className="px-4 py-4 font-semibold text-ink">{type}</th>
                  <td className="px-4 py-4 font-display text-base font-bold tabular-nums text-ink">{fare}</td>
                  <td className="px-4 py-4 text-ink-secondary">{km || '—'}</td>
                  <td className="px-4 py-4 text-ink-secondary">{hr || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13px] text-ink-muted">Fares include AC vehicle, fuel and driver. Toll, parking and night charges (after 10 PM) are extra at actuals.</p>
      </Section>

      {/* ---------------------------------------------------------- best for */}
      {Array.isArray(rental.bestFor) && rental.bestFor.length > 0 && (
        <Section tone="muted" eyebrow="Best uses" title="Perfect for" width="wide">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rental.bestFor.map((use) => (
              <li key={use} className="flex items-center gap-3 rounded-2xl border border-line bg-canvas p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink"><Zap className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.75} /></span>
                <span className="text-[15px] font-medium text-ink">{use}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ------------------------------------------------------------ cities */}
      {Array.isArray(rental.cities) && rental.cities.length > 0 && (
        <Section eyebrow="Where" title="Available cities" width="wide">
          <ul className="flex flex-wrap gap-2.5">
            {rental.cities.map((city) => <li key={city}><Badge className="px-3 py-1.5 text-sm"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{city}</Badge></li>)}
          </ul>
        </Section>
      )}

      {/* ------------------------------------------------------- description */}
      {rental.description && (
        <Section tone="muted" eyebrow="The package, in full" title="About this package" width="text">
          <div className="space-y-4">
            {String(rental.description).split('\n\n').map((para, i) => <p key={i} className="text-[16px] leading-relaxed text-ink-secondary">{para}</p>)}
          </div>
        </Section>
      )}

      {/* -------------------------------------------------------- why Triveni */}
      <Section eyebrow="Why Triveni" title="Why choose Triveni Cabs™?" width="wide">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            [ShieldCheck, 'No hidden charges', 'The rate you are quoted is the rate you pay'],
            [Star, `${VERIFIED.ratingValue} on ${VERIFIED.source}`, `${VERIFIED.reviewCount} reviews`],
            [Clock, 'Punctual pickup', 'The driver arrives on time, every time'],
            [Car, 'Clean AC cars', 'A well-maintained fleet'],
          ].map(([Icon, title, desc]) => (
            <li key={title} className="rounded-2xl border border-line bg-canvas p-5 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-ink"><Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
              <h3 className="mt-3 font-display text-base font-bold text-ink">{title}</h3>
              <p className="mt-1 text-[13px] text-ink-muted">{desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      {Array.isArray(rental.faqs) && rental.faqs.length > 0 && (
        <Section tone="muted" eyebrow="Before you book" title={`${rental.duration} cab rental: your questions`} width="wide">
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {rental.faqs.map((f, i) => (
              <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
                <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
                <p className="faq-answer mt-3 text-[15px] leading-relaxed text-ink-secondary" data-snippet-type="faq">{f.answer}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------- more services */}
      <Section eyebrow="Explore more" title="More services" width="wide">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.href}>
              <Card as="article" interactive padding="md" className="h-full">
                <Link href={l.href} className="flex h-full items-start gap-3 focus-visible:outline-none">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-strong" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-ink">{l.label}</span>
                    {l.desc && <span className="mt-0.5 block text-[13px] text-ink-muted">{l.desc}</span>}
                  </span>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" title={`Book your ${rental.duration} cab`} lede={`${rental.km} included, from ${rental.fares.sedan} for a sedan. A dedicated vehicle and driver at your disposal, with no surge pricing.`} width="wide">
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          <Button href={waHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp us</Button>
          <Button href="/outstation-cabs" variant="ghost" className="text-white hover:bg-white/10">All cab services<Navigation className="h-4 w-4" aria-hidden="true" /></Button>
        </div>
      </Section>
    </div>
  );
}
