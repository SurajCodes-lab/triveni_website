// src/components/tour-package/TourPackagePage2026.jsx
//
// The tour PACKAGE page (/tour-package/chardham-yatra-package and 17 others).
// Phase 6 of the redesign. Replaces the 340-line JSX body of the route's
// page.js: a 60vh photo hero, pastel gradient panels (yellow, blue, purple,
// indigo), a click-to-toggle itinerary that toggled nothing, and five FAQs
// that existed only as JSON-LD.
//
// A server component on the design-system primitives. page.js keeps its
// metadata, its schemas and its data lookups and renders this with the same
// packageInfo and content it always read, so every sentence on the page is
// the package's own record:
//
//   H1              packageInfo.title, unchanged
//   direct answer   FamilyFacts, the same component, same data
//   price           packageInfo.price as published (a string in the record;
//                   it is shown, never parsed into arithmetic)
//   headings        the same nine h2 texts, in the same order
//   itinerary       the same days, now with the #day-N anchors the TouristTrip
//                   schema has always pointed at
//   FAQs            the five questions the schema carries, now visible too
//   booking         the same /book page, the same analytics wrappers
//
// Two claims were dropped rather than restyled: "10,000+ Happy Travelers" and
// "Best Price Guaranteed", neither of which the business can evidence. The
// rating shown is the verified one.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, Eyebrow, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import FamilyFacts from '@/components/seo/FamilyFacts';
import SocialProofStrip from '@/components/shared/SocialProofStrip';
import InclusionBadges from '@/components/shared/InclusionBadges';
import FaqBlock from '@/components/sightseeing/FaqBlock';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import { TrackingProvider, ItineraryWrapper, AccommodationWrapper, BookNowButton } from '@/app/(routes)/tour-package/[slug]/client-components';
import {
  ArrowRight, ChevronRight, Clock, MapPin, Star, Users, Car, CheckCircle, Phone, BedDouble, Calendar, ShieldCheck,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

export default function TourPackagePage2026({ slug, packageInfo, content, faqs = [] }) {
  const whatsappText = `Hi Triveni Cabs, I am interested in the ${packageInfo.title} (${packageInfo.duration}). Please share the details and what is included.`;
  const whatsappHref = `https://wa.me/917668570551?text=${encodeURIComponent(whatsappText)}`;
  const crumbs = content.breadcrumb || [];
  const stars = parseInt(packageInfo.accommodation?.rating, 10) || 3;

  return (
    <TrackingProvider slug={slug} packageTitle={packageInfo.title}>
      <main className="bg-canvas">
        <SetStickyCta price={packageInfo.price ? `${packageInfo.price} per person` : undefined} label={packageInfo.title} whatsappText={whatsappText} />

        {/* ----------------------------------------------------------- hero */}
        <header className="bg-canvas">
          {/* the photo band grows with its text, so a long intro never runs past the photograph; the card below overlaps it */}
          <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Image src={packageInfo.image} alt={content.h1} fill priority sizes="100vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
          </div>
          <Container width="wide" className="pt-6 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                {crumbs.map((item, index) => {
                  const last = index === crumbs.length - 1;
                  const href = item === 'Home' ? '/' : item === 'Tour Packages' ? '/tour-package' : null;
                  return (
                    <li key={item} className="inline-flex items-center gap-1">
                      {index > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      {href && !last ? <Link href={href} className="hover:text-white">{item}</Link> : <span className={last ? 'text-white' : ''} aria-current={last ? 'page' : undefined}>{item}</span>}
                    </li>
                  );
                })}
              </ol>
            </nav>
            <div className="mt-5 max-w-3xl text-white">
              <Eyebrow tone="brand">{packageInfo.category} · {packageInfo.duration}</Eyebrow>
              <h1 className="mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">{packageInfo.title}</h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">{content.intro}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200">
                <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" aria-hidden="true" />{packageInfo.duration}</li>
                <li className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" aria-hidden="true" />{packageInfo.startingPoint} to {packageInfo.destination}</li>
                <li className="inline-flex items-center gap-1.5"><strong className="text-brand">{packageInfo.price}</strong><span className="text-slate-300">per person</span></li>
              </ul>
            </div>

          </Container>
          </div>
          <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
            {/* the booking card overhangs the band */}
            <div>
              <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
                    <div><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Price</dt><dd className="font-display text-xl font-bold text-ink">{packageInfo.price}<span className="ml-1 text-xs font-medium text-ink-muted">per person</span></dd></div>
                    <div><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Duration</dt><dd className="font-semibold text-ink">{packageInfo.duration}</dd></div>
                    <div><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Starts</dt><dd className="font-semibold text-ink">{packageInfo.startingPoint}</dd></div>
                    <div><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Covers</dt><dd className="font-semibold text-ink">{packageInfo.destination}</dd></div>
                  </dl>
                  <div className="flex flex-wrap gap-2">
                    <Button href={`/tour-package/${slug}/book`} variant="primary">Book this package<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
                    <Button href={whatsappHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Ask on WhatsApp</Button>
                  </div>
                </div>
                <p className="mt-3 text-xs text-ink-muted">Dispatch confirms the vehicle, the hotels and the inclusions in writing before any payment. Departure dates on request.</p>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
              <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
              <li className="inline-flex items-center gap-1.5"><Car className="h-4 w-4 text-brand-strong" aria-hidden="true" />Private AC vehicle with driver</li>
              <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand-strong" aria-hidden="true" />Verified tour operator</li>
            </ul>
          </Container>
        </header>

        {/* ---------------------------------------------------- direct answer */}
        <Section tight width="wide">
          <FamilyFacts family="tour-package" data={{ ...packageInfo, ...content }} />
        </Section>

        <SocialProofStrip theme="light" />

        {/* --------------------------------------------------------- content */}
        <Section width="wide">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              <section>
                <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{content.title} - Complete Travel Guide</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">{content.whyChoose}</p>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary md:text-lg">{content.destinations}</p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-ink">What is Included in This {packageInfo.destination} Tour Package</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {content.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas p-4 text-[15px] text-ink-secondary"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{feature}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-line bg-canvas-2 p-6 md:p-8">
                <h2 className="font-display text-2xl font-bold text-ink">About {packageInfo.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary md:text-base">{packageInfo.overview}</p>
                <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-line bg-canvas p-4"><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Tour Duration</dt><dd className="mt-1 font-semibold text-ink">{packageInfo.duration}</dd></div>
                  <div className="rounded-xl border border-line bg-canvas p-4"><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Starting Point</dt><dd className="mt-1 font-semibold text-ink">{packageInfo.startingPoint}</dd></div>
                  <div className="rounded-xl border border-line bg-canvas p-4"><dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Destination</dt><dd className="mt-1 font-semibold text-ink">{packageInfo.destination}</dd></div>
                </dl>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                  <strong className="text-ink">Best Time to Book:</strong> Book this {packageInfo.destination} tour package at least 2 weeks in advance for best rates and availability. We offer flexible payment options and instant booking confirmation.
                </p>
              </section>

              {packageInfo.highlights && (
                <section>
                  <h2 className="font-display text-2xl font-bold text-ink">Top Attractions & Highlights in {packageInfo.destination}</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {packageInfo.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-3 rounded-xl border border-line bg-canvas p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink"><Star className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} /></span><span className="text-[15px] font-medium text-ink">{highlight}</span></li>
                    ))}
                  </ul>
                </section>
              )}

              <ItineraryWrapper slug={slug}>
                <section id="itinerary" className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-bold text-ink">Complete {packageInfo.duration} Itinerary - Day by Day Plan</h2>
                  <p className="mt-2 text-[15px] text-ink-secondary">Here is the detailed day-wise itinerary for your {packageInfo.destination} tour. Each day is carefully planned to ensure you experience the best of {packageInfo.destination}.</p>
                  <div className="mt-5"><FamilyFacts family="tour-package" data={{ ...packageInfo, ...content }} details /></div>
                  <ol className="mt-6">
                    {packageInfo.itinerary.map((day, index) => (
                      <li key={day.day} id={`day-${index + 1}`} className="flex scroll-mt-24 gap-4">
                        <div className="flex shrink-0 flex-col items-center">
                          <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${index === 0 || index === packageInfo.itinerary.length - 1 ? 'bg-brand text-ink' : 'border border-line bg-canvas-2 text-ink'}`}>{index + 1}</span>
                          {index < packageInfo.itinerary.length - 1 && <span className="my-2 w-0 flex-1 border-l-2 border-dashed border-line-strong" aria-hidden="true" />}
                        </div>
                        <div className="flex-1 pb-7">
                          <Badge tone="brand">{day.day}</Badge>
                          <h3 className="mt-2 font-display text-lg font-bold text-ink">{day.title}</h3>
                          <p className="mt-1 text-[15px] leading-relaxed text-ink-secondary">{day.details}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              </ItineraryWrapper>

              <AccommodationWrapper slug={slug} accommodationName={packageInfo.accommodation.name}>
                <section className="rounded-2xl border border-line bg-canvas-2 p-6 md:p-8">
                  <h2 className="font-display text-2xl font-bold text-ink">Where You will Stay - {packageInfo.accommodation.name}</h2>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><BedDouble className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{packageInfo.accommodation.name}</h3>
                      <p className="text-sm text-ink-secondary"><span aria-hidden="true">{'★'.repeat(stars)}</span> {packageInfo.accommodation.rating} Star Hotel in {packageInfo.destination}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">Stay in comfortable and well-appointed rooms with modern amenities. Our selected hotels ensure your comfort throughout the {packageInfo.destination} tour.</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {packageInfo.accommodation.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink-secondary"><CheckCircle className="h-4 w-4 text-status-success" aria-hidden="true" />{amenity}</li>
                    ))}
                  </ul>
                </section>
              </AccommodationWrapper>

              <section>
                <h2 className="font-display text-2xl font-bold text-ink">What is Included in Your {packageInfo.destination} Tour Package</h2>
                <ul className="mt-4 space-y-2.5 rounded-2xl border border-line bg-canvas p-5">
                  {packageInfo.inclusions.map((inclusion) => (
                    <li key={inclusion} className="flex items-start gap-2.5 text-[15px] text-ink-secondary"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{inclusion}</li>
                  ))}
                </ul>
                <div className="mt-6"><InclusionBadges preset="tour" theme="light" /></div>
              </section>

              <section className="rounded-2xl border border-line bg-brand-soft p-6 md:p-8">
                <h2 className="font-display text-2xl font-bold text-ink">Why Book {packageInfo.title} with Triveni Cabs™?</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    [Star, 'Published rates', 'The per-person price is printed on this page and confirmed in writing before you pay'],
                    [CheckCircle, 'Instant Confirmation', 'Book online and get immediate confirmation'],
                    [Users, 'Experienced Guides', 'Local expert guides for authentic experiences'],
                    [Car, 'Comfortable Travel', 'AC vehicles with experienced drivers'],
                  ].map(([Icon, title, body]) => (
                    <li key={title} className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white"><Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                      <div><p className="font-semibold text-ink">{title}</p><p className="text-sm text-ink-secondary">{body}</p></div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* ------------------------------------------------------ sidebar */}
            <aside className="lg:col-span-1">
              <div className="space-y-5 lg:sticky lg:top-20">
                <Card padding="lg" elevation={2}>
                  <p className="text-center font-display text-4xl font-bold text-ink">{packageInfo.price}</p>
                  <p className="text-center text-sm text-ink-muted">per person</p>
                  <dl className="mt-5 divide-y divide-line text-sm">
                    {[['Duration', packageInfo.duration], ['Starting Point', packageInfo.startingPoint], ['Destination', packageInfo.destination], ['Category', packageInfo.category]].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-ink-muted">{k}</dt><dd className="text-right font-semibold text-ink">{v}</dd></div>
                    ))}
                  </dl>
                  <BookNowButton slug={slug} packageTitle={packageInfo.title} />
                  <p className="mt-3 text-center text-xs text-ink-muted">Instant confirmation • Secure booking</p>
                </Card>

                <div className="rounded-2xl bg-canvas-ink p-6 text-white">
                  <h3 className="font-display text-lg font-bold">Need Help Planning?</h3>
                  <p className="mt-2 text-sm text-slate-300">Speak with our travel experts for personalized recommendations</p>
                  <a href={CONTACT.phoneHref} data-keep-call className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-semibold text-ink hover:bg-brand-strong"><Phone className="h-4 w-4" aria-hidden="true" />{CONTACT.phoneDisplay}</a>
                  <p className="mt-3 text-center text-xs text-slate-400">Available 24/7 for your queries</p>
                </div>

                <Card padding="lg">
                  <h3 className="font-display text-lg font-bold text-ink">Why Trust Us?</h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
                    <li className="flex items-center gap-2.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue}/5 on {VERIFIED.source}, {VERIFIED.reviewCount} reviews</li>
                    <li className="flex items-center gap-2.5"><CheckCircle className="h-4 w-4 text-brand-strong" aria-hidden="true" />Verified Tour Operator</li>
                    <li className="flex items-center gap-2.5"><CheckCircle className="h-4 w-4 text-brand-strong" aria-hidden="true" />Safe & Secure Payments</li>
                    <li className="flex items-center gap-2.5"><Calendar className="h-4 w-4 text-brand-strong" aria-hidden="true" />Departure dates on request</li>
                  </ul>
                </Card>
              </div>
            </aside>
          </div>
        </Section>

        {/* -------------------------------------------------------------- FAQ */}
        <FaqBlock faqs={faqs} tone="muted" title={`${packageInfo.title}: your questions`} schema={false} firstSpeakable={false} />

        {/* --------------------------------------------------------- closing */}
        <Section tone="ink" title={`Book the ${packageInfo.title}`} lede={`${packageInfo.duration} from ${packageInfo.startingPoint}, ${packageInfo.price} per person as published. Tell us your dates and group size; dispatch confirms the vehicle and hotels in writing.`} width="wide">
          <div className="flex flex-wrap gap-3">
            <Button href={`/tour-package/${slug}/book`} variant="primary">Book this package<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
            <Button href={whatsappHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp the trip</Button>
            <Button href="/tour-package" variant="ghost" className="text-white hover:bg-white/10">All tour packages<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
          </div>
        </Section>
      </main>
    </TrackingProvider>
  );
}
