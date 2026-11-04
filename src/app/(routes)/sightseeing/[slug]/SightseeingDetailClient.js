'use client';

// ============================================================================
// SightseeingDetailClient — Ultra-Premium v2 (Aug 2026)
// Sightseeing family keeps its EMERALD/TEAL identity on slate-950.
// Foil headline = emerald-tinted gradient (from-emerald-200 via-emerald-400
// to-teal-600); GOLD is reserved for CTAs and prices only.
// v2 uplift: cinematic photo hero, serif+foil headline, glass panels, stat
// tiles (no label/value rows), itinerary as a lane-motif timeline, highlight
// photo cards, FAQ 2-per-row. The old hidden-tab layout is flattened into
// stacked rhythm bands so every section is in the DOM (SEO + AEO win).
// Zero framer-motion (CSS-only, INP-friendly); icons only from
// '@/components/ui/icons'; every image has sizes + a fixed container (no CLS).
// ============================================================================

import { useState } from 'react';
import Link from '@/components/ui/CanonicalLink';
import Image from 'next/image';
import {
  MapPin, Clock, Sparkles, Star, Users, Calendar, CheckCircle, XCircle,
  Phone, Mail, Share2, Bookmark, ArrowLeft, Globe, ChevronDown,
  MessageCircle, SlidersHorizontal, Edit, Zap, Compass, User
} from '@/components/ui/icons';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';
import { generateFAQSchema } from '@/lib/seo/schema-generators';

import dynamic from 'next/dynamic';

// Dynamically import below-fold components
const FareCalculator = dynamic(() => import('@/components/calculator/FareCalculator'), { ssr: false });
const QuickEnquiryForm = dynamic(() => import('@/components/ui/QuickEnquiryForm'), { ssr: false });

// Shared Components
import SocialProofStrip from '@/components/shared/SocialProofStrip';
// Rich UI + ranking-lift components added May 2026

// SEO Components
import QuickAnswer from '@/components/seo/QuickAnswer';
import { SEOBreadcrumb } from '@/components/seo/Breadcrumb';
import { RelatedTours, CrossServiceLinks } from '@/components/seo/RelatedContent';
import { generateTourFAQs } from '@/lib/seo/faq-generator';
// linkingHelper is NOT imported here. It pulls in sightseeingData.js (1.24 MB)
// and this is a client component, so the whole dataset shipped to the browser on
// all 170 sightseeing pages. Both results now arrive as props.
// Week 54: the rating shown here is the verified business rating only.
import { VERIFIED } from '@/lib/seo/business-rating';
import TourFareTable from '@/components/seo/TourFareTable';

/* Emerald lane motif — a quiet road-lane divider, this family's signature. */
function EmeraldLane({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400/80" />
      <span className="h-0 flex-1 border-t-2 border-dashed border-emerald-400/25" />
      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-400/60" />
      <span className="h-0 flex-1 border-t-2 border-dashed border-emerald-400/25" />
      <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400/80" />
    </div>
  );
}

/* Section heading used inside the content column. */
function PanelHeading({ icon: Icon, children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/25 to-teal-500/25 ring-1 ring-emerald-400/30">
        <Icon className="h-5 w-5 text-emerald-300" />
      </span>
      <h2 className="text-2xl font-black text-white sm:text-3xl">{children}</h2>
    </div>
  );
}

/* FAQ — 2-per-row glass accordions. Emits the same FAQPage schema the old
   FAQSection component emitted (showSchema parity preserved). */
function FaqGrid({ faqs, title, subtitle }) {
  const [open, setOpen] = useState(0);
  if (!faqs || faqs.length === 0) return null;
  const schema = generateFAQSchema(faqs);
  return (
    <section className="bg-slate-950 px-4 py-14 sm:px-6 md:py-20" aria-labelledby="tour-faq-heading">
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-300/90">Before you book</p>
          <h2 id="tour-faq-heading" className="text-3xl font-black leading-tight text-white sm:text-4xl">
            {title}{' '}
            <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
              answered
            </span>
          </h2>
          {subtitle && <p className="mt-4 text-sm text-slate-400 sm:text-base">{subtitle}</p>}
        </div>
        <EmeraldLane className="mx-auto mt-8 max-w-xs" />
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`h-fit rounded-2xl border bg-white/5 backdrop-blur-xl transition-colors duration-300 ${
                  isOpen ? 'border-emerald-400/40' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm font-bold leading-snug text-white sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function SightseeingDetailClient({ tour, cityLabel = null, relatedTours = [], relatedContent: relatedContentProp = [], richContent = null}) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const tourCity = tour.name.split(' ')[0];
  const relatedContent = relatedContentProp;
  // Week 53: the per-slug review list and count were removed from this page —
  // both were generated, not collected. Week 54 finished that job: the per-tour
  // rating and total, and the hash-derived "live urgency" figures, are gone too.
  // The only rating on the page is now the verified one, from VERIFIED below.

  // --- Quick Answer (AEO/GEO) — fact-first summary built only from tour data ---
  // cityLabel comes from the sightseeingData grouping; tourCity is a first-word
  // guess off the tour name and gets it wrong for names like "Amber Fort Tour".
  const pickupCity = cityLabel || tourCity;
  const fares = [tour.price?.sedan, tour.price?.suv, tour.price?.tempoTraveller, tour.price?.carRental].filter(Boolean);
  const fromFare = fares.length ? Math.min(...fares) : null;
  // Highlights read "Name - description", but some entries are plain selling
  // points ("Golden hour photography paradise"). Prefer the "Name - …" form so
  // we quote places, and drop entries already covered by a longer one
  // ("City Palace" under "Hawa Mahal & City Palace").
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
  // Durations are free text ("8-10 hours", "3 Days / 2 Nights", "Half day"),
  // so keep the sentence article-free rather than gluing "a" in front.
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
    // Week 54: was `tour.reviews.averageRating` with a fallback to the stop
    // count. The rating was invented per tour, so the fallback is now the only
    // branch - and it was the honest one all along.
    { label: 'Stops covered', value: `${(tour.highlights || []).length}+` }
  ].filter(Boolean);

  const bookingMessage = `Hello! I'm interested in booking the ${tour.name} tour. Can you provide more details?`;
  const bookingHref = `https://wa.me/917668570551?text=${encodeURIComponent(bookingMessage)}`;

  const shareUrl = () => {
    if (navigator.share) {
      navigator.share({
        title: tour.name,
        text: tour.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleBooking = () => {
    trackWhatsAppClick('sightseeing_detail', bookingMessage);
    window.open(bookingHref, '_blank');
  };

  // In-page anchors that replace the old hidden tabs — all content stays in
  // the DOM now; these just jump the reader down the page.
  const sectionAnchors = [
    { id: 'overview', label: 'Overview' },
    tour.itinerary?.length ? { id: 'itinerary', label: 'Itinerary' } : null,
    (tour.inclusions?.length || tour.exclusions?.length) ? { id: 'inclusions', label: 'What’s Included' } : null,
    tour.tips?.length ? { id: 'tips', label: 'Travel Tips' } : null,
  ].filter(Boolean);

  return (
    <main className="min-h-screen bg-slate-950" itemScope itemType="https://schema.org/TouristTrip">
      {/* ============================================ */}
      {/* HERO — cinematic destination photography      */}
      {/* ============================================ */}
      <header>
        <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-slate-950 sm:min-h-[68vh]">
          {/* Fixed full-bleed photo — no CLS */}
          <div className="absolute inset-0">
            {tour.heroImage ? (
              <>
                <Image
                  src={tour.heroImage}
                  alt={tour.name}
                  fill
                  priority
                  fetchPriority="high"
                  quality={88}
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-transparent to-teal-950/35" />
              </>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950" />
            )}
          </div>

          {/* Emerald aurora glows */}
          <div className="pointer-events-none absolute right-6 top-16 h-72 w-72 rounded-full bg-emerald-500/15 blur-[130px]" aria-hidden />
          <div className="pointer-events-none absolute bottom-32 left-4 h-52 w-52 rounded-full bg-teal-400/10 blur-[110px]" aria-hidden />

          {/* Back Button */}
          <Link
            href="/sightseeing"
            className="absolute left-4 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-xl transition-all hover:bg-white/20 active:scale-95 sm:left-6 sm:top-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tours
          </Link>

          {/* Action Buttons */}
          <div className="absolute right-4 top-5 z-20 flex gap-2.5 sm:right-6 sm:top-6">
            <button
              type="button"
              onClick={shareUrl}
              aria-label={`Share ${tour.name}`}
              className="rounded-full border border-white/20 bg-white/10 p-3 shadow-lg backdrop-blur-xl transition-all hover:bg-white/20 active:scale-90"
            >
              <Share2 className="h-5 w-5 text-white" />
            </button>
            <button
              type="button"
              onClick={() => setIsBookmarked(!isBookmarked)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this tour'}
              aria-pressed={isBookmarked}
              className="rounded-full border border-white/20 bg-white/10 p-3 shadow-lg backdrop-blur-xl transition-all hover:bg-white/20 active:scale-90"
            >
              <Bookmark className={`h-5 w-5 ${isBookmarked ? 'text-emerald-400' : 'text-white'}`} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 w-full">
            <div className="container mx-auto px-4 pb-10 pt-14 sm:pt-24 sm:px-6 sm:pb-12">
              {/* Tags Row */}
              <div className="mb-4 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-sm sm:text-xs">
                  {tour.category}
                </span>
                {tour.difficulty && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-white/80 backdrop-blur-sm">
                    {tour.difficulty}
                  </span>
                )}
                {/* REMOVED Week 54: a per-tour rating badge reading "4.7 (3421)".
                    sightseeingData.js stores a `reviews` object per tour -
                    { averageRating: 4.7, totalReviews: 3421 } on this one, 2543
                    on another - and none of it came from collected reviews.
                    Worse, the same page carries the verified Google figure
                    (4.9 from 354) further down, so it contradicted itself. */}
              </div>

              <h1 className="speakable-headline max-w-4xl text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {tour.name}
              </h1>
              {/* Week 56: the strapline used to sit inside the h1, so every tour's
                  heading read "<tour name>a private car, a patient driver, your
                  pace." Same look, outside the heading. */}
              <p className="mt-2 max-w-4xl font-serif italic text-xl font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent sm:text-2xl md:text-3xl">
                a private car, a patient driver, your pace.
              </p>

              <p className="speakable-lead mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
                {tour.shortDescription}
              </p>

              {/* Stat tiles — glass, data-driven */}
              <div className="mt-6 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xl">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-300/70">
                    <Clock className="h-3 w-3" /> Duration
                  </p>
                  <p className="mt-1 text-sm font-black leading-tight text-white sm:text-base">{tour.duration}</p>
                </div>
                {fromFare && (
                  <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-3.5 backdrop-blur-xl">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-300/80">From</p>
                    <p className="mt-1 text-sm font-black leading-tight text-amber-300 sm:text-base">₹{fromFare.toLocaleString()}</p>
                  </div>
                )}
                {tour.groupSize && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xl">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-300/70">
                      <Users className="h-3 w-3" /> Group
                    </p>
                    <p className="mt-1 text-sm font-black leading-tight text-white sm:text-base">{tour.groupSize}</p>
                  </div>
                )}
                {tour.languages && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-xl">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-300/70">
                      <Globe className="h-3 w-3" /> Languages
                    </p>
                    <p className="mt-1 truncate text-sm font-black leading-tight text-white sm:text-base">
                      {tour.languages.slice(0, 2).join(', ')}{tour.languages.length > 2 && '…'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </header>

      {/* ============================================ */}
      {/* STICKY PRICING BAR — prices gold, compact CTAs */}
      {/* ============================================ */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-slate-900/85 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-3 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
            <div className="flex w-full items-center justify-center gap-4 overflow-x-auto sm:w-auto sm:justify-start sm:gap-6">
              {[
                tour.price.sedan && { label: 'Sedan', value: tour.price.sedan },
                tour.price.suv && { label: 'SUV', value: tour.price.suv },
                tour.price.tempoTraveller && { label: 'Tempo', value: tour.price.tempoTraveller },
              ].filter(Boolean).map((p, i, arr) => (
                <div key={p.label} className="flex items-center gap-4 sm:gap-6">
                  <div className="text-center sm:text-left">
                    <p className="whitespace-nowrap text-lg font-black leading-tight text-amber-300 sm:text-xl">
                      ₹{p.value.toLocaleString()}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">{p.label}</p>
                  </div>
                  {i < arr.length - 1 && <span className="h-8 w-px bg-white/10" aria-hidden />}
                </div>
              ))}
            </div>

            <div className="flex w-full gap-2 sm:w-auto sm:gap-2.5">
              <a
                href="tel:+917668570551"
                onClick={() => trackPhoneCall('sightseeing_detail_bar')}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:flex-none sm:px-5"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <button
                type="button"
                onClick={handleBooking}
                className="sheen glow-gold inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-sm font-black text-slate-900 transition-transform hover:scale-[1.02] active:scale-95 sm:flex-none sm:px-6"
              >
                <MessageCircle className="h-4 w-4" />
                Book via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* REMOVED Week 54: the "live urgency strip".
          It published, on 132 sightseeing pages:

            "13 people viewing now · 70 booked in the last 30 days ·
             Last booked 12 min ago"

          None of it was measured. getUrgencySignals derived all three from a
          character-sum hash of the SLUG:

            bookedThisMonth = 30 + (hash % 70)
            viewingNow      = 3 + (hash % 12)
            lastBooked      = ['12 min','34 min','1 hour','2 hours','4 hours'][hash % 5]

          So the figures never changed, never reflected anyone, and were a
          function of the URL. Presenting invented live activity as fact is a
          deceptive-practice problem as well as an untrue one, and it is the
          same class as the templated customer reviews removed from 270 pages
          earlier this week. */}

      {/* === QUICK ANSWER (AEO/GEO) — fact-first, kept high on the page === */}
      <section className="bg-slate-950 px-4 pt-6 pb-2">
        <div className="mx-auto max-w-4xl rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10 p-1.5">
          <QuickAnswer
            question={`What does the ${tour.name} include and what does it cost?`}
            answer={quickAnswerText}
            facts={quickAnswerFacts}
            tone="dark"
            className="border-emerald-500/20"
          />
        </div>
      </section>

      {/* === FARE TABLE (AEO/GEO) ============================================
           A real <table>, not styled divs. Google table snippets require an
           actual table with a header row, and an assistant asked what this
           tour costs needs the vehicle-to-price relationship stated rather
           than inferred from DOM order. None of the 170 sightseeing pages
           contained a <table> before this. ==================================== */}
      <section className="bg-slate-950 px-4 py-6" aria-labelledby="tour-fare-heading">
        <div className="mx-auto max-w-4xl">
          <TourFareTable tour={tour} tone="dark" />
        </div>
      </section>

      {/* Mobile-only Quick Quote Form — fills the lg-sidebar gap */}
      <section className="border-b border-emerald-500/20 bg-slate-950 px-4 py-6 lg:hidden">
        <div className="rounded-2xl border border-emerald-500/25 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 text-center">
            {/* Week 54: a form label, not a section. The page had FIVE CTA
                headings - this one, "Get an instant fare estimate", "Ready to
                experience X?", "Book your Delhi cab" and "Book a cab". A call
                to action does not earn an impression; five of them in the
                outline bury the ones that do. The fare-estimate block keeps its
                h2 because it answers a query ("what does it cost"); the rest are
                labels. */}
            <p className="text-lg font-bold text-white">Get a Quote in 2 Min</p>
            <p className="mt-0.5 text-xs text-slate-400">Reply on WhatsApp in ~2 minutes · No spam</p>
          </div>
          <QuickEnquiryForm fromCity={tourCity} toCity="" pageType="sightseeing" />
        </div>
      </section>

      {/* Social Proof Strip */}
      <SocialProofStrip theme="dark" />

      {/* === AT-A-GLANCE (deeper detail; the fact-first Quick Answer sits above) === */}
      <section className="bg-slate-900 px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="direct-answer rounded-3xl border border-emerald-500/20 bg-white/5 p-6 backdrop-blur-xl md:p-8" data-snippet-type="direct-answer">
            <h2 className="mb-5 text-2xl font-black text-white md:text-3xl">
              {tour.name} —{' '}
              <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
                at a glance
              </span>
            </h2>
            <div className="key-info mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Duration</p>
                <p className="text-lg font-black text-emerald-300 sm:text-xl">{tour.duration}</p>
              </div>
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-center">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Sedan Price</p>
                <p className="text-lg font-black text-amber-300 sm:text-xl">₹{tour.price?.sedan?.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Highlights</p>
                <p className="text-lg font-black text-white sm:text-xl">{tour.highlights?.length || 0}+</p>
              </div>
              {/* Week 54: a fourth tile here read `{tour.reviews?.averageRating || 4.8}★`.
                  Both halves were invented - the per-tour rating stored in
                  sightseeingData, and a hardcoded 4.8 for any tour without one.
                  It is removed rather than replaced: `groupSize` is the obvious
                  candidate and the hero already shows it, and substituting one
                  number for another is how the 4.8 got here. Three real facts
                  beat four with one made up, so the grid is three columns. */}
            </div>
            <p className="faq-answer text-base leading-relaxed text-slate-300 md:text-lg">
              The <strong className="text-white">{tour.name}</strong> follows a fixed itinerary over {durationPhrase} with door-to-door AC transport.
              {topSpots.length > 0 && ` The route takes in ${topSpots.join(', ')}.`}
              {tour.inclusions?.length > 0 && ` Your fare includes ${tour.inclusions.slice(0, 3).join(', ').toLowerCase()}.`}
              {tour.bestTimeToVisit && ` Best time to travel: ${tour.bestTimeToVisit}.`}
              {tour.groupSize && ` Suitable for ${tour.groupSize}.`}
              {' '}Timings stay flexible — tell your driver where you want to linger.
            </p>
          </div>
        </div>
      </section>

      {/* In-page anchors — replaces the old hidden tabs; all content below is in the DOM */}
      <div className="border-b border-white/5 bg-slate-900/60 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6">
          <nav aria-label="Tour sections" className="scrollbar-hide -mx-4 flex gap-1.5 overflow-x-auto px-4 py-2.5 sm:mx-0 sm:px-0">
            {sectionAnchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300 sm:text-sm"
              >
                {a.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-slate-950">
        <div className="container mx-auto px-4 py-4 sm:px-6">
          <SEOBreadcrumb
            items={[
              { name: 'Sightseeing', url: '/sightseeing' },
              { name: tour.name.split(' ')[0], url: `/sightseeing#${tour.name.split(' ')[0].toLowerCase()}` },
              { name: tour.name }
            ]}
            variant="minimal"
            showSchema={false}
          />
        </div>
      </div>

      {/* ============================================ */}
      {/* CONTENT — stacked rhythm bands + sidebar      */}
      {/* ============================================ */}
      <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-8 sm:py-10 md:py-12">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-emerald-500/5 blur-[180px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full bg-teal-500/5 blur-[140px]" aria-hidden />

        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
            {/* Main Content — everything stacked, nothing hidden behind tabs */}
            <div className="space-y-8 lg:col-span-2">
              {/* About */}
              <div id="overview" className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                <PanelHeading icon={Sparkles}>About This Tour</PanelHeading>
                <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                  {tour.fullDescription}
                </p>
              </div>

              {/* Highlights — photo cards (honest index-mapped tour.images) */}
              {tour.highlights && (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                  <PanelHeading icon={Star}>Tour Highlights</PanelHeading>
                  <EmeraldLane className="mb-6 max-w-xs" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                    {tour.highlights.map((highlight, index) => {
                      if (!highlight) return null;
                      const placeName = highlight.split(' - ')[0].trim();
                      const description = highlight.split(' - ')[1]?.trim() || '';
                      const imageUrl = tour.images && tour.images[index] ? tour.images[index] : null;

                      return (
                        <div
                          key={index}
                          className={`group relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:border-emerald-500/50 ${
                            index === 0 ? 'sm:col-span-2 sm:row-span-1' : ''
                          }`}
                        >
                          {imageUrl && (
                            <div className={`relative w-full overflow-hidden ${index === 0 ? 'h-56' : 'h-48'}`}>
                              <Image
                                src={imageUrl}
                                alt={placeName}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                            </div>
                          )}
                          <div className={`${imageUrl ? 'absolute bottom-0 left-0 right-0' : 'bg-white/5'} p-4`}>
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
                                {index + 1}
                              </span>
                              <div>
                                {/* Week 54: a card label, not a section.
                          All six Tour Highlights are named again in the Detailed
                          Itinerary below - Red Fort, Akshardham, India Gate, Lotus
                          Temple, Qutub Minar and Humayun’s Tomb, 6 of 6 - so the
                          outline named every monument twice. The itinerary is the
                          block that keeps its headings: it is a real sequence and it
                          also covers Jama Masjid and Raj Ghat. All of the descriptive
                          text here stays; only the outline entry goes. */}
                                <p className="mb-1 text-base font-bold text-white sm:text-lg">{placeName}</p>
                                {description && (
                                  <p className={`text-xs sm:text-sm ${imageUrl ? 'text-slate-300' : 'text-slate-400'}`}>
                                    {description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Itinerary — lane-motif timeline */}
              {tour.itinerary && (
                <div id="itinerary" className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl sm:p-6 md:p-8">
                  <PanelHeading icon={MapPin}>Detailed Itinerary</PanelHeading>
                  <p className="mb-7 -mt-2 text-sm text-slate-400">
                    Hour by hour, stop by stop — your driver keeps this rhythm but never rushes you.
                  </p>
                  <div>
                    {tour.itinerary.map((item, index) => (
                      <div key={index} className="group flex gap-3 sm:gap-4 md:gap-6">
                        <div className="flex flex-shrink-0 flex-col items-center">
                          <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black shadow-lg sm:h-12 sm:w-12 sm:text-base ${
                            index === 0 || index === tour.itinerary.length - 1
                              ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-emerald-500/30'
                              : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                          }`}>
                            {index + 1}
                          </span>
                          {index < tour.itinerary.length - 1 && (
                            <span className="my-2 w-0 flex-1 border-l-2 border-dashed border-emerald-400/30" aria-hidden />
                          )}
                        </div>
                        <div className="flex-1 pb-7 sm:pb-8">
                          <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                            <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300 sm:text-sm">
                              {item.time}
                            </span>
                            {item.duration && (
                              <span className="text-xs text-slate-500 sm:text-sm">({item.duration})</span>
                            )}
                          </div>
                          <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-emerald-300 sm:text-lg md:text-xl">
                            {item.activity}
                          </h3>
                          {item.description && (
                            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">{item.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Inclusions / Exclusions — card stacks */}
              {(tour.inclusions || tour.exclusions) && (
                <div id="inclusions" className="scroll-mt-24 space-y-6">
                  {tour.inclusions && (
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl sm:p-6 md:p-8">
                      <PanelHeading icon={CheckCircle}>What’s Included</PanelHeading>
                      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                        {tour.inclusions.map((item, index) => (
                          <div key={index} className="flex items-start gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4 transition-all hover:border-emerald-500/30">
                            <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                            <span className="text-sm text-slate-300 sm:text-base">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {tour.exclusions && (
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl sm:p-6 md:p-8">
                      <PanelHeading icon={XCircle}>What’s Not Included</PanelHeading>
                      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                        {tour.exclusions.map((item, index) => (
                          <div key={index} className="flex items-start gap-3 rounded-xl border border-rose-500/10 bg-rose-500/5 p-4 transition-all hover:border-rose-500/30">
                            <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-400" />
                            <span className="text-sm text-slate-300 sm:text-base">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Travel Tips — numbered cards */}
              {tour.tips && (
                <div id="tips" className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                  <PanelHeading icon={Zap}>Travel Tips</PanelHeading>
                  <div className="space-y-3">
                    {tour.tips.map((tip, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-emerald-400/30"
                      >
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-sm font-bold text-white shadow-lg shadow-emerald-500/30">
                          {index + 1}
                        </span>
                        <p className="leading-relaxed text-slate-300">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customization band */}
              <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 backdrop-blur-xl">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" aria-hidden />
                <div className="relative p-6 sm:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-3 shadow-xl shadow-emerald-500/30">
                      <SlidersHorizontal className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                    </span>
                    <h3 className="text-xl font-black text-white sm:text-2xl">
                      Make it{' '}
                      <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
                        yours
                      </span>
                    </h3>
                  </div>

                  <p className="mb-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                    Every traveller has unique preferences. This tour can be fully customised to match
                    your interests, schedule and requirements.
                  </p>

                  <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {[
                      { icon: Edit, title: 'Modify Itinerary', desc: 'Add, remove, or replace destinations' },
                      { icon: Clock, title: 'Flexible Timing', desc: 'Adjust pickup time and duration' },
                      { icon: Users, title: 'Group Size', desc: 'Private or group tours available' },
                      { icon: Sparkles, title: 'Special Requests', desc: 'Photo tours, food tours, or specific interests' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-emerald-500/30">
                        <item.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                        <div>
                          <h4 className="mb-1 text-sm font-bold text-white sm:text-base">{item.title}</h4>
                          <p className="text-xs text-slate-400 sm:text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleBooking}
                      className="sheen glow-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3.5 text-sm font-black text-slate-900 transition-transform hover:scale-[1.01] active:scale-95"
                    >
                      <SlidersHorizontal className="h-4 w-4" />
                      Customize This Tour
                    </button>
                    <a
                      href="tel:+917668570551"
                      onClick={() => trackPhoneCall('sightseeing_detail_customize')}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-white/5 px-5 py-3.5 text-sm font-bold text-emerald-300 transition-all hover:bg-emerald-500/10"
                    >
                      <Phone className="h-4 w-4" />
                      Call to Discuss
                    </a>
                  </div>
                </div>
              </div>

              {/* Best Time to Visit */}
              {tour.bestTimeToVisit && (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
                  <PanelHeading icon={Calendar}>Best Time to Visit</PanelHeading>
                  <p className="text-base font-medium text-slate-300 sm:text-lg">{tour.bestTimeToVisit}</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick Enquiry Form */}
                <QuickEnquiryForm
                  fromCity={tour.name.split(' ')[0]}
                  toCity=""
                  pageType="sightseeing"
                />

                {/* Rating — Week 53.
                    This block previously rendered a per-slug review count and a
                    list of named reviewers with five-star ratings and review
                    bodies, under the heading "Verified Traveller Reviews". None
                    of it was collected: the count came from hashing the slug
                    (getReviewCount in sightseeingEnrichment) and the names and
                    bodies from a fixed pool of fifty invented reviewers. The
                    same fifty names rendered across 155 pages, some on more than
                    seventy each.
                    Workstream A removed that layer from the structured data and
                    left the visible rendering in place, so the page said one
                    thing to a crawler and another to a reader.
                    What is published now is the single figure the business can
                    evidence — the Google Business Profile rating — attributed to
                    its source, with no individual reviews at all. */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                  <h3 className="mb-4 text-xl font-bold text-white">Our rating</h3>
                  <div className="flex items-center gap-3">
                    <div className="text-4xl font-black text-emerald-300">{VERIFIED.ratingValue}</div>
                    <div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-amber-400" fill="currentColor" />
                        ))}
                      </div>
                      <div className="mt-1 text-sm text-slate-400">
                        {VERIFIED.reviewCount.toLocaleString('en-IN')} reviews on {VERIFIED.source}
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-400">
                    This is our overall rating across every journey we run, not a score for this
                    tour on its own. Read the reviews on our Google listing.
                  </p>
                </div>

                {/* Need Help */}
                <div className="relative overflow-hidden rounded-3xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600" aria-hidden />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" aria-hidden />
                  <div className="relative p-6 text-white">
                    <h3 className="mb-3 text-xl font-black">Need Help?</h3>
                    <p className="mb-4 text-sm text-emerald-100">
                      Our travel experts are available 24/7 to assist you with bookings and queries.
                    </p>
                    <div className="space-y-3">
                      <a
                        href="tel:+917668570551"
                        onClick={() => trackPhoneCall('sightseeing_detail_sidebar')}
                        className="flex items-center gap-3 rounded-xl bg-white/10 p-3 transition-colors hover:bg-white/20"
                      >
                        <Phone className="h-5 w-5" />
                        <span className="font-semibold">+91 7668570551</span>
                      </a>
                      <a
                        href={bookingHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick('sightseeing_detail_sidebar', bookingMessage)}
                        className="sheen flex items-center gap-3 rounded-xl bg-amber-400 p-3 font-black text-slate-900 transition-transform hover:scale-[1.01]"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span>WhatsApp Us</span>
                      </a>
                      <a href="mailto:cabstriveni@gmail.com" className="flex items-center gap-3 rounded-xl bg-white/10 p-3 transition-colors hover:bg-white/20">
                        <Mail className="h-5 w-5" />
                        <span className="break-all font-semibold">cabstriveni@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <h3 className="mb-4 text-lg font-bold text-white">Why Choose Us</h3>
                  <div className="space-y-3">
                    {[
                      { icon: CheckCircle, text: 'Instant Confirmation' },
                      { icon: User, text: 'Professional Drivers' },
                      { icon: Globe, text: 'Multilingual Guides' },
                      { icon: Sparkles, text: '100% Customizable' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-sm text-slate-400">
                        <item.icon className="h-5 w-5 text-emerald-400" />
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fare Calculator */}
      <section className="relative bg-slate-900/50 py-12" id="fare-calculator">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent" aria-hidden />
        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="mb-8 text-center">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-300/90">Plan your budget</p>
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              Get an instant{' '}
              <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
                fare estimate
              </span>
            </h2>
            <p className="mt-2 text-slate-400">Calculate the cost for your sightseeing trip</p>
          </div>
          <FareCalculator variant="compact" className="mx-auto max-w-md" />
        </div>
      </section>

      {/* FAQ — 2-per-row glass grid (same generator + schema as before) */}
      <FaqGrid
        faqs={generateTourFAQs({
          tourName: tour.name,
          city: tour.name.split(' ')[0],
          duration: tour.duration,
          price: tour.price?.sedan,
          highlights: tour.highlights || [],
          inclusions: tour.inclusions || []
        })}
        title={`${tour.name},`}
        subtitle="Everything you need to know before booking"
      />

      {/* Related Tours */}
      <RelatedTours
        city={tour.name.split(' ')[0]}
        tours={relatedTours}
        currentSlug={tour.slug}
        title={`More Tours You Might Like`}
      />

      {/* Cross-Service Links */}
      <CrossServiceLinks
        city={tour.name.split(' ')[0]}
        title={`Other Services in ${tour.name.split(' ')[0]}`}
      />

      {/* Related Guides */}
      {relatedContent && relatedContent.length > 0 && (
        <section className="bg-slate-950 px-4 py-10 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-300/90">Keep reading</p>
            <h2 className="mt-2 text-3xl font-black text-white">
              Related{' '}
              <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">guides</span>
            </h2>
            <p className="mb-8 mt-1 text-slate-400">Explore more about {tourCity}</p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {relatedContent.slice(0, 4).map((item, index) => (
                <Link
                  key={index}
                  href={item.url}
                  className="group rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/30 hover:bg-white/10"
                >
                  <h3 className="font-semibold text-white transition-colors group-hover:text-emerald-400">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================ */}
      {/* BOTTOM CTA — night-drive band, gold action    */}
      {/* ============================================ */}
      <section className="relative overflow-hidden bg-slate-950 py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950" aria-hidden />
        <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-[130px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 rounded-full bg-teal-400/10 blur-[110px]" aria-hidden />

        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6">
          <Compass className="mx-auto mb-5 h-9 w-9 text-emerald-300" aria-hidden />
          {/* Week 54: a closing CTA, demoted from h2 - see the note above. */}
          <p className="mx-auto max-w-3xl text-2xl font-black leading-tight text-white sm:text-3xl md:text-4xl">
            Ready to experience{' '}
            <span className="font-serif italic font-medium bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
              {tour.name}?
            </span>
          </p>
          <p className="mx-auto mb-7 mt-4 max-w-2xl text-sm text-emerald-100/70 sm:text-base">
            Book now and create unforgettable memories — one message, and your car, driver and itinerary are set.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleBooking}
              className="sheen glow-gold inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-sm font-black text-slate-900 transition-transform hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              Book Now via WhatsApp
            </button>
            <a
              href="tel:+917668570551"
              onClick={() => trackPhoneCall('sightseeing_detail_final')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Call +91 7668570551
            </a>
          </div>
        </div>
      </section>

      {/* RICH UI + RANKING BLOCK — added May 2026 */}
      {richContent}
    </main>
  );
}
