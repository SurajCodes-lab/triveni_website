// src/components/sightseeing/SightseeingTourPage2026.jsx
//
// The sightseeing TOUR page (/sightseeing/jaipur-full-day-city-tour and 131
// others). Phase 6 of the redesign. Replaces SightseeingDetailClient (1,007
// lines, 'use client', a 62vh slate-950 hero, a second sticky bar, share and
// bookmark buttons, glass panels).
//
// A server component on the design-system primitives with three client
// islands: the enquiry panel in the hero, the quick enquiry form in the
// sidebar and the compact fare calculator (the last two exactly as the old
// template loaded them). Everything the page says is the tour's own record,
// read the same way as before:
//
//   H1              tour.name, unchanged, still the speakable headline
//   quick answer    the same sentence, built the same way
//   fare table      TourFareTable, the same component, in its light tone
//   at a glance     the same direct-answer block with the same classes
//   content         about, highlights with their photographs, the itinerary,
//                   inclusions and exclusions, tips, best time - all in the DOM
//   FAQs            generateTourFAQs with the same arguments, same schema
//   links           related tours, cross-service, related guides, the
//                   sightseeing hub and the city page
//
// The second sticky price bar is gone: the site-wide sticky bar is set from
// here with the tour's lowest fare instead, so a phone shows one bar, not two.
// Every WhatsApp handoff is a wa.me link or openWhatsApp(), so the lead-capture
// gate sees all of them; the old template's raw window.open bypassed it.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Price, Badge } from '@/components/ds';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import QuickAnswer from '@/components/seo/QuickAnswer';
import TourFareTable from '@/components/seo/TourFareTable';
import { RelatedTours, CrossServiceLinks } from '@/components/seo/RelatedContent';
import { generateTourFAQs } from '@/lib/seo/faq-generator';
import { VERIFIED } from '@/lib/seo/business-rating';
import { CONTACT } from '@/lib/nav';
import SightseeingEnquiry from './SightseeingEnquiry';
import FaqBlock from './FaqBlock';
import { FareCalculatorIsland, QuickEnquiryIsland } from './ClientIslands';
import {
  ArrowRight, ChevronRight, Clock, MapPin, Star, Users, Calendar, CheckCircle, XCircle, Phone, Mail, Sparkles, Zap, SlidersHorizontal, Edit, Globe, User,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import PublishedTerms from '@/components/seo/PublishedTerms';

const VEHICLE_LABELS = { sedan: 'Sedan', suv: 'SUV', tempoTraveller: 'Tempo Traveller (12)', tempoTraveller17: 'Tempo Traveller (17)', carRental: 'Car rental' };
const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function SightseeingTourPage2026({ tour, cityLabel = null, citySlug = null, relatedTours = [], relatedContent = [], richContent = null }) {
  const tourCity = tour.name.split(' ')[0];
  const pickupCity = cityLabel || tourCity;
  const fares = [tour.price?.sedan, tour.price?.suv, tour.price?.tempoTraveller, tour.price?.carRental].filter(Boolean);
  const fromFare = fares.length ? Math.min(...fares) : null;

  // --- the quick answer, built exactly as the old template built it ---
  const rawHighlights = (tour.highlights || []).map(String);
  const structuredHighlights = rawHighlights.filter((h) => h.includes(' - '));
  const topSpots = (structuredHighlights.length ? structuredHighlights : rawHighlights)
    .map((h) => h.split(' - ')[0].trim())
    .filter(Boolean)
    .reduce((acc, spot) => {
      const lower = spot.toLowerCase();
      if (acc.some((s) => s.toLowerCase().includes(lower) || lower.includes(s.toLowerCase()))) return acc;
      acc.push(spot);
      return acc;
    }, [])
    .slice(0, 4);
  const fleetLine = [
    tour.price?.sedan && `₹${tour.price.sedan.toLocaleString()} sedan`,
    tour.price?.suv && `₹${tour.price.suv.toLocaleString()} SUV`,
    tour.price?.tempoTraveller && `₹${tour.price.tempoTraveller.toLocaleString()} Tempo Traveller`
  ].filter(Boolean).join(', ');
  const durationPhrase = /^half day$/i.test(tour.duration || '') ? 'half a day' : tour.duration;
  const quickAnswerText = [
    `The ${tour.name} is a private-cab sightseeing tour that takes ${durationPhrase}${fromFare ? ` and starts at ₹${fromFare.toLocaleString()}` : ''}${fleetLine ? ` (${fleetLine})` : ''}.`,
    topSpots.length ? ` It covers ${topSpots.join(', ')}${rawHighlights.length > topSpots.length ? ' and more' : ''}.` : '',
    ` The fare covers the vehicle, fuel, tolls, parking and an experienced driver, with free pickup from your ${pickupCity} hotel, home or station. Book on +91-7668570551 or WhatsApp.`
  ].join('');
  const quickAnswerFacts = [
    { label: 'Duration', value: tour.duration },
    fromFare ? { label: 'Starts from', value: `₹${fromFare.toLocaleString()}` } : null,
    { label: 'Pickup', value: `Free ${pickupCity} pickup` },
    { label: 'Stops covered', value: `${(tour.highlights || []).length}+` }
  ].filter(Boolean);

  const bookingMessage = `Hello! I'm interested in booking the ${tour.name} tour. Can you provide more details?`;
  const bookingHref = `https://wa.me/917668570551?text=${encodeURIComponent(bookingMessage)}`;

  const sectionAnchors = [
    { id: 'overview', label: 'Overview' },
    tour.itinerary?.length ? { id: 'itinerary', label: 'Itinerary' } : null,
    (tour.inclusions?.length || tour.exclusions?.length) ? { id: 'inclusions', label: 'What’s Included' } : null,
    tour.tips?.length ? { id: 'tips', label: 'Travel Tips' } : null,
    { id: 'fare-calculator', label: 'Fare estimate' },
  ].filter(Boolean);

  const vehicleChoices = Object.entries(VEHICLE_LABELS)
    .filter(([key]) => tour.price?.[key])
    .map(([key, label]) => ({ label, note: rupees(tour.price[key]) }));

  const faqs = generateTourFAQs({
    tourName: tour.name,
    city: tourCity,
    duration: tour.duration,
    price: tour.price?.sedan,
    highlights: tour.highlights || [],
    inclusions: tour.inclusions || []
  });

  return (
    <main className="bg-canvas" itemScope itemType="https://schema.org/TouristTrip">
      <SetStickyCta price={fromFare ? `From ₹${fromFare.toLocaleString('en-IN')}` : undefined} label={tour.name} whatsappText={bookingMessage} />

      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        {/* the photo band grows with its text, so a long intro never runs past the photograph; the card below overlaps it */}
        <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {tour.heroImage && <Image src={tour.heroImage} alt={tour.name} fill priority fetchPriority="high" quality={75} sizes="100vw" className="object-cover object-center" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
        </div>
        <Container width="wide" className="pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/sightseeing" className="hover:text-white">Sightseeing</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href={citySlug ? `/sightseeing/${citySlug}` : `/sightseeing#${tourCity.toLowerCase()}`} className="hover:text-white">{pickupCity}</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="text-white" aria-current="page">{tour.name}</li>
            </ol>
          </nav>
          <div className="mt-5 max-w-3xl text-white">
            <div className="flex flex-wrap items-center gap-2">
              {tour.category && <Badge tone="brand">{tour.category}</Badge>}
              {tour.difficulty && <Badge tone="ink" className="border-white/30 bg-white/10">{tour.difficulty}</Badge>}
            </div>
            <h1 className="speakable-headline mt-3 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
              {tour.name}
            </h1>
            <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">{tour.shortDescription}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200">
              <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" aria-hidden="true" />{tour.duration}</li>
              {fromFare && <li className="inline-flex items-center gap-1.5"><span className="text-slate-300">from</span><strong className="text-brand">₹{fromFare.toLocaleString('en-IN')}</strong><span className="text-slate-300">for the whole tour</span></li>}
              {tour.groupSize && <li className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-brand" aria-hidden="true" />{tour.groupSize}</li>}
            </ul>
          </div>

        </Container>
        </div>
        <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
          <div>
            <SightseeingEnquiry
              subject={tour.name}
              heading={`Get a written fare for the ${tour.name}`}
              choiceLabel="Vehicle"
              choicePlaceholder="Which vehicle"
              choices={vehicleChoices}
              pickupHint={`${pickupCity} hotel, home or station`}
              trackingId="sightseeing_tour_enquiry"
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-secondary md:text-sm">
            <li className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-brand-strong" aria-hidden="true" />{VERIFIED.ratingValue} on Google, {VERIFIED.reviewCount} reviews</li>
            <li className="inline-flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-brand-strong" aria-hidden="true" />Fuel, tolls, parking and driver included</li>
            <li className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-strong" aria-hidden="true" />Free {pickupCity} pickup</li>
          </ul>
        </Container>
      </header>

      {/* ---------------------------------------------------- quick answer */}
      <Section tight width="wide">
        <QuickAnswer question={`What does the ${tour.name} include and what does it cost?`} answer={quickAnswerText} facts={quickAnswerFacts} tone="light" />
        <div className="mt-6" aria-labelledby="tour-fare-heading">
          <TourFareTable tour={tour} tone="light" className="shadow-none" />
        </div>
      </Section>

      {/* ------------------------------------------------------ at a glance */}
      <Section tone="muted" tight width="wide">
        <div className="direct-answer rounded-2xl border border-line bg-canvas p-6 md:p-8" data-snippet-type="direct-answer">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{tour.name} — at a glance</h2>
          <div className="key-info mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-canvas-2 p-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Duration</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{tour.duration}</p>
            </div>
            <div className="rounded-xl border border-line bg-brand-soft p-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Sedan Price</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">₹{tour.price?.sedan?.toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-line bg-canvas-2 p-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Highlights</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{tour.highlights?.length || 0}+</p>
            </div>
          </div>
          <p className="faq-answer mt-5 text-base leading-relaxed text-ink-secondary md:text-lg">
            The <strong className="text-ink">{tour.name}</strong> follows a fixed itinerary over {durationPhrase} with door-to-door AC transport.
            {topSpots.length > 0 && ` The route takes in ${topSpots.join(', ')}.`}
            {tour.inclusions?.length > 0 && ` Your fare includes ${tour.inclusions.slice(0, 3).join(', ').toLowerCase()}.`}
            {tour.bestTimeToVisit && ` Best time to travel: ${tour.bestTimeToVisit}.`}
            {tour.groupSize && ` Suitable for ${tour.groupSize}.`}
            {' '}Timings stay flexible — tell your driver where you want to linger.
          </p>
        </div>
      </Section>

      {/* -------------------------------------------------- in-page anchors */}
      <div className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur">
        <Container width="wide">
          <nav aria-label="Tour sections" className="scrollbar-hide -mx-4 flex gap-1.5 overflow-x-auto px-4 py-2.5 sm:mx-0 sm:px-0">
            {sectionAnchors.map((a) => (
              <a key={a.id} href={`#${a.id}`} className="whitespace-nowrap rounded-full border border-line bg-canvas px-4 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-ink hover:text-ink sm:text-sm">{a.label}</a>
            ))}
          </nav>
        </Container>
      </div>

      {/* --------------------------------------------------------- content */}
      <Section width="wide">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <article id="overview" className="scroll-mt-24">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Sparkles className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                <h2 className="font-display text-2xl font-bold text-ink">About This Tour</h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">{tour.fullDescription}</p>
            </article>

            {tour.highlights && (
              <section>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Star className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                  <h2 className="font-display text-2xl font-bold text-ink">Tour Highlights</h2>
                </div>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tour.highlights.map((highlight, index) => {
                    if (!highlight) return null;
                    const placeName = highlight.split(' - ')[0].trim();
                    const description = highlight.split(' - ')[1]?.trim() || '';
                    const imageUrl = tour.images && tour.images[index] ? tour.images[index] : null;
                    return (
                      <li key={index} className={index === 0 ? 'sm:col-span-2' : ''}>
                        <Card as="article" padding="none" className="h-full">
                          {imageUrl && (
                            <CardMedia ratio={index === 0 ? '2 / 1' : '4 / 3'}>
                              <Image src={imageUrl} alt={placeName} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                            </CardMedia>
                          )}
                          <div className="flex items-start gap-3 p-4">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink text-xs font-bold text-white">{index + 1}</span>
                            <div>
                              <p className="font-display text-base font-bold text-ink">{placeName}</p>
                              {description && <p className="mt-1 text-sm text-ink-secondary">{description}</p>}
                            </div>
                          </div>
                        </Card>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {tour.itinerary && (
              <section id="itinerary" className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><MapPin className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                  <h2 className="font-display text-2xl font-bold text-ink">Detailed Itinerary</h2>
                </div>
                <p className="mt-2 text-sm text-ink-muted">Hour by hour, stop by stop — your driver keeps this rhythm but never rushes you.</p>
                <ol className="mt-6">
                  {tour.itinerary.map((item, index) => (
                    <li key={index} className="flex gap-4">
                      <div className="flex shrink-0 flex-col items-center">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${index === 0 || index === tour.itinerary.length - 1 ? 'bg-brand text-ink' : 'border border-line bg-canvas-2 text-ink'}`}>{index + 1}</span>
                        {index < tour.itinerary.length - 1 && <span className="my-2 w-0 flex-1 border-l-2 border-dashed border-line-strong" aria-hidden="true" />}
                      </div>
                      <div className="flex-1 pb-7">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="brand">{item.time}</Badge>
                          {item.duration && <span className="text-xs text-ink-muted">({item.duration})</span>}
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-ink">{item.activity}</h3>
                        {item.description && <p className="mt-1 text-[15px] leading-relaxed text-ink-secondary">{item.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {(tour.inclusions || tour.exclusions) && (
              <section id="inclusions" className="scroll-mt-24 grid gap-6 md:grid-cols-2">
                {tour.inclusions && (
                  <Card as="div" padding="lg">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-status-success-soft text-status-success"><CheckCircle className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                      <h2 className="font-display text-xl font-bold text-ink">What’s Included</h2>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {tour.inclusions.map((item, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-[15px] text-ink-secondary"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                  </Card>
                )}
                {tour.exclusions && (
                  <Card as="div" padding="lg">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-status-danger-soft text-status-danger"><XCircle className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                      <h2 className="font-display text-xl font-bold text-ink">What’s Not Included</h2>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {tour.exclusions.map((item, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-[15px] text-ink-secondary"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-danger" aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                  </Card>
                )}
              </section>
            )}

            {tour.tips && (
              <section id="tips" className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Zap className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                  <h2 className="font-display text-2xl font-bold text-ink">Travel Tips</h2>
                </div>
                <ol className="mt-5 space-y-3">
                  {tour.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3 rounded-xl border border-line bg-canvas p-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink text-xs font-bold text-white">{index + 1}</span>
                      <p className="text-[15px] leading-relaxed text-ink-secondary">{tip}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="rounded-2xl border border-line bg-brand-soft p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white"><SlidersHorizontal className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="font-display text-xl font-bold text-ink">Make it yours</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary md:text-base">Every traveller has unique preferences. This tour can be fully customised to match your interests, schedule and requirements.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  [Edit, 'Modify Itinerary', 'Add, remove, or replace destinations'],
                  [Clock, 'Flexible Timing', 'Adjust pickup time and duration'],
                  [Users, 'Group Size', 'Private or group tours available'],
                  [Sparkles, 'Special Requests', 'Photo tours, food tours, or specific interests'],
                ].map(([Icon, title, desc]) => (
                  <li key={title} className="flex items-start gap-3 rounded-xl border border-line bg-canvas p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" strokeWidth={1.75} />
                    <div><p className="font-semibold text-ink">{title}</p><p className="text-sm text-ink-secondary">{desc}</p></div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={bookingHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Customize This Tour</Button>
                <Button href={CONTACT.phoneHref} variant="secondary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call to Discuss</Button>
              </div>
            </section>

            {tour.bestTimeToVisit && (
              <section>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><Calendar className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} /></span>
                  <h2 className="font-display text-2xl font-bold text-ink">Best Time to Visit</h2>
                </div>
                <p className="mt-3 text-base text-ink-secondary md:text-lg">{tour.bestTimeToVisit}</p>
              </section>
            )}
          </div>

          {/* ------------------------------------------------------ sidebar */}
          <aside className="lg:col-span-1">
            <div className="space-y-5 lg:sticky lg:top-20">
              <QuickEnquiryIsland fromCity={tour.name.split(' ')[0]} toCity="" pageType="sightseeing" />

              <Card padding="lg">
                <h3 className="font-display text-lg font-bold text-ink">Our rating</h3>
                <div className="mt-3 flex items-center gap-3">
                  <span className="font-display text-4xl font-bold text-ink">{VERIFIED.ratingValue}</span>
                  <div>
                    <div className="flex gap-0.5" aria-hidden="true">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-brand-strong" fill="currentColor" />)}</div>
                    <p className="mt-1 text-sm text-ink-secondary">{VERIFIED.reviewCount.toLocaleString('en-IN')} reviews on {VERIFIED.source}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">This is our overall rating across every journey we run, not a score for this tour on its own. Read the reviews on our Google listing.</p>
              </Card>

              <div className="rounded-2xl bg-canvas-ink p-6 text-white">
                <h3 className="font-display text-lg font-bold">Need Help?</h3>
                <p className="mt-2 text-sm text-slate-300">Our travel experts are available 24/7 to assist you with bookings and queries.</p>
                <ul className="mt-4 space-y-2">
                  <li><a href={CONTACT.phoneHref} data-keep-call className="flex items-center gap-3 rounded-xl bg-white/10 p-3 text-sm font-semibold hover:bg-white/15"><Phone className="h-4 w-4" aria-hidden="true" />+91 7668570551</a></li>
                  <li><a href={bookingHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-brand p-3 text-sm font-semibold text-ink hover:bg-brand-strong"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Us</a></li>
                  <li><a href="mailto:cabstriveni@gmail.com" className="flex items-center gap-3 rounded-xl bg-white/10 p-3 text-sm font-semibold hover:bg-white/15"><Mail className="h-4 w-4" aria-hidden="true" /><span className="break-all">cabstriveni@gmail.com</span></a></li>
                </ul>
              </div>

              <Card padding="lg">
                <h3 className="font-display text-lg font-bold text-ink">Why Choose Us</h3>
                <ul className="mt-3 space-y-2.5">
                  {[[CheckCircle, 'Instant Confirmation'], [User, 'Professional Drivers'], [Globe, 'Multilingual Guides'], [Sparkles, '100% Customizable']].map(([Icon, text]) => (
                    <li key={text} className="flex items-center gap-2.5 text-sm text-ink-secondary"><Icon className="h-4 w-4 text-brand-strong" aria-hidden="true" />{text}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </aside>
        </div>
      </Section>

      {/* ------------------------------------------------- fare calculator */}
      <Section tone="muted" id="fare-calculator" eyebrow="Plan your budget" title="Get an instant fare estimate" lede="Calculate the cost for your sightseeing trip" align="center" width="wide" className="scroll-mt-16">
        <FareCalculatorIsland className="mx-auto max-w-md" />
      </Section>

      {/* Week 61: the published terms behind the fare, before the FAQ */}
      <PublishedTerms hire="outstation" basis={`The fare on this page is a package for the vehicle, the driver and the stops listed for ${tour.name}, confirmed in writing before the day. Time at each stop is part of the day, not waiting.`} />

      {/* -------------------------------------------------------------- FAQ */}
      <FaqBlock faqs={faqs} title={`${tour.name}, answered`} lede="Everything you need to know before booking" headingId="tour-faq-heading" />

      {/* ---------------------------------------------------- related tours */}
      <RelatedTours city={tourCity} tours={relatedTours} currentSlug={tour.slug} title="More Tours You Might Like" className="bg-canvas-2" />

      {/* -------------------------------------------- cross-service links */}
      <CrossServiceLinks city={tourCity} title={`Other Services in ${tourCity}`} />

      {/* ------------------------------------------------ related guides */}
      {relatedContent && relatedContent.length > 0 && (
        <Section tone="muted" eyebrow="Keep reading" title="Related guides" lede={`Explore more about ${tourCity}`} width="wide">
          <ul className="grid gap-4 md:grid-cols-2">
            {relatedContent.slice(0, 4).map((item) => (
              <li key={item.url}>
                <Card as="article" interactive padding="md" className="h-full">
                  <Link href={item.url} className="block focus-visible:outline-none">
                    <p className="font-display text-base font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-ink-secondary">{item.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">Read<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" width="wide">
        <p className="font-display text-2xl font-bold text-white md:text-3xl">Ready to experience {tour.name}?</p>
        <p className="mt-3 max-w-2xl text-base text-slate-300">Book now and create unforgettable memories — one message, and your car, driver and itinerary are set.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={bookingHref} variant="whatsapp" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book Now via WhatsApp</Button>
          <Button href={CONTACT.phoneHref} variant="primary" data-keep-call><Phone className="h-4 w-4" aria-hidden="true" />Call {CONTACT.phoneDisplay}</Button>
          {citySlug && <Button href={`/sightseeing/${citySlug}`} variant="ghost" className="text-white hover:bg-white/10">All {pickupCity} tours<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>}
        </div>
      </Section>

      {richContent}
    </main>
  );
}
