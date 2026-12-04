'use client';

// src/components/tempo/TempoRoutePage2026.jsx
//
// The tempo-traveller ROUTE page (/tempo-traveller/delhi-to-manali and 332
// others). Phase 8 of the redesign. Replaces DynamicTempoRoutes (1,494 lines,
// the "Aurora" dark-slate-and-gold template) behind the same props, so the
// route file changes one import.
//
// These are ranking pages, so the rule for this file is stricter than for the
// others: every heading, every FAQ, every link, every fact and every rate the
// old template rendered is rendered here, in the same order, from the same
// data, with the same speakable and direct-answer classes. page.js owns all of
// the JSON-LD and is untouched. What changed:
//
//   surface      the design tokens and primitives instead of glass, foil and
//                gradients; one photo band that grows with its text, with the
//                fare-and-actions card overlapping it
//   figures      three typed numbers are gone - "200+ premium fleet", "100%
//                safe trips" and "2500+ group trips" - because the business
//                cannot evidence them, and the line "4.9 rated with 354 group
//                trips completed" misread the review count as trips. Ratings
//                now read the verified constant. Two typed per-km rates in
//                link cards ("from ₹24/km", "from ₹11/km") read the rate card.
//                The "pricing refreshed weekly against driver invoices" line
//                is gone for the same reason.
//   estimate     the seater panel's figure is the published rate × the route
//                distance × 2 (billed both ways), exactly as before, labelled
//                as an estimate; the calculator below it is the site's shared
//                widget, unchanged
//
// Still a client component: the seater selector is state.

import { useState, useMemo } from 'react';
import { rateText } from '@/utilis/groupVehicleRates';
import clientSlugs from '@/generated/client-slugs.json';
import Link from '@/components/ui/JourneyLink';
import Image from 'next/image';
import {
  MapPin, Users, Clock, Star, Shield, Phone, Car, CheckCircle, ArrowRight, ChevronRight,
  Route, Navigation, Calendar, Compass, CreditCard, Headphones, MapPinned, Zap,
  Mountain, Sun, Play, Crown, ShieldCheck,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { formatDestinationForDisplay } from '@/utilis/tempoColors';
import PriceCalculator from '@/components/seo/PriceCalculator';
import OutboundCitations from '@/components/seo/OutboundCitations';
import ExpertQuote from '@/components/seo/ExpertQuote';
import LongTailFAQ from '@/components/seo/LongTailFAQ';
import { getCitationsForRoute } from '@/utilis/outboundCitations';
import { getFounderQuoteForContext } from '@/utilis/expertQuotes';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { generateUniqueIntro } from '@/utilis/uniqueIntroGenerator';
import { generateLongTailFaqs } from '@/utilis/longTailFaqGenerator';
import CorridorLinks from '@/components/seo/CorridorLinks';
import QuickAnswer from '@/components/seo/QuickAnswer';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import { parseLeadingNumber } from '@/utilis/parseLeadingNumber';
import { tempoRateFor, tempoCalculatorVehicles } from '@/utilis/tempoFleetRates';
import { PER_KM } from '@/utilis/pricing';
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';
import { canonicalLink } from '@/lib/seo/canonical-link';
import { VERIFIED } from '@/lib/seo/business-rating';
import { Button, Container, Section, Card, CardMedia, Eyebrow, Badge } from '@/components/ds';
import OtherVehicleStrip from '@/components/tempo/OtherVehicleStrip';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import CorridorNotesSection from '@/components/corridor/CorridorNotesSection';

const TRUST_ROW = '4.9★ · Since 2015 · No hidden charges · Pay after trip';

// "Contact for details", "On request" and friends are absences wearing a value's
// clothes. Facts that resolve to null are dropped, never rendered as a placeholder.
const PLACEHOLDER_VALUE = /^(contact|on request|on-request|tbd|n\/?a|-|—)/i;
const realValue = (v) => {
  const s = String(v ?? '').trim();
  return s && !PLACEHOLDER_VALUE.test(s) ? s : null;
};
const slugOf = (s) => String(s).toLowerCase().replace(/\s+/g, '-');

function Heading({ eyebrow, title, lede, id }) {
  return (
    <header className="max-w-3xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-2 font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink md:text-3xl">{title}</h2>
      {lede && <p className="mt-3 text-base leading-relaxed text-ink-secondary">{lede}</p>}
    </header>
  );
}

export default function TempoRoutePage2026({ data, destinationAttractions = [] }) {
  const { routeSlug, origin, destination, routeData, hasTouristSpots, localSightseeing, fleet, relatedRoutes, vehicleProfile, corridorNotes, corridorLinks = [] } = data;

  const fleetList = useMemo(() => (Array.isArray(fleet) ? fleet : []), [fleet]);
  const defaultSeaterIdx = Math.max(0, fleetList.findIndex((v) => v?.popular));
  const [selectedIdx, setSelectedIdx] = useState(defaultSeaterIdx);
  const selectedVehicle = fleetList[selectedIdx] || fleetList[0] || null;

  const routeDescription = data?.routeDescription || null;
  const displayDestination = formatDestinationForDisplay(destination);
  const routeDistance = realValue(routeData?.distance) || realValue(routeDescription?.distance);
  const routeDuration = realValue(routeData?.duration) || realValue(routeDescription?.travelTime);
  const uniqueIntro = generateUniqueIntro({
    origin,
    destination: displayDestination,
    distance: routeDistance,
    time: routeDuration,
    highway: '',
    attractions: Array.isArray(localSightseeing)
      ? localSightseeing.slice(0, 2).map((s) => (typeof s === 'string' ? s : (s.title || s.name || s.place || ''))).filter(Boolean)
      : [],
    vehicleType: 'tempo traveller',
    slug: routeSlug,
  });

  const seaterRates = useMemo(() => fleetList
    .map((v) => {
      const seats = (v?.name || '').match(/^(\d+)/);
      return seats && v?.outstationRate ? { seats: seats[1], rate: v.outstationRate } : null;
    })
    .filter(Boolean)
    .sort((a, b) => Number(a.seats) - Number(b.seats)), [fleetList]);

  const FALLBACK_SEATS = [12, 16, 17, 20, 26];
  const lowestRate = seaterRates[0]?.rate || rateText('deluxe', 9);
  const highestRate = seaterRates[seaterRates.length - 1]?.rate || rateText('deluxe', 26);
  const seaterRateSentence = seaterRates.length
    ? seaterRates.map((s) => `${s.rate} for a ${s.seats} seater`).join(', ')
    : FALLBACK_SEATS.map((n) => `${rateText('deluxe', n)} for a ${n} seater`).join(', ');
  const seaterList = seaterRates.length
    ? seaterRates.map((s) => `${s.seats}-seat ${s.rate}`).join(' · ')
    : FALLBACK_SEATS.map((n) => `${n}-seat ${rateText('deluxe', n)}`).join(' · ');
  const firstSeats = seaterRates[0]?.seats || 12;
  const lastSeats = seaterRates[seaterRates.length - 1]?.seats || 26;

  const distanceKmNum = useMemo(() => {
    const n = parseLeadingNumber(routeDistance);
    return Number.isFinite(n) && n > 0 ? n : null;
  }, [routeDistance]);
  const selectedRateNum = selectedVehicle
    ? parseInt(String(selectedVehicle.outstationRate || '').replace(/[^\d]/g, ''), 10) || null
    : null;
  const selectedEstimate = distanceKmNum && selectedRateNum ? Math.round(distanceKmNum * 2 * selectedRateNum) : null;

  const heroSeater = fleetList.find((v) => v?.popular)?.name || fleetList[0]?.name || '17 Seater Tempo Traveller';
  const heroImage = fleetList.find((v) => v?.popular)?.image || '/images/tempo/17_seater.jpg';
  const heroWhatsAppHref = `https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I need a ${heroSeater} from ${origin} to ${displayDestination}. Please share the fare and availability.`)}`;
  const selectedWhatsAppHref = `https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want to book a ${selectedVehicle?.name || 'tempo traveller'} from ${origin} to ${displayDestination}. Please share the exact fare and availability.`)}`;
  const selectedSeats = (selectedVehicle?.name || '').match(/^(\d+)/)?.[1] || '';

  const faqItems = [
    { question: `How much does tempo traveller cost from ${origin} to ${displayDestination}?`, answer: `Tempo traveller rates from ${origin} to ${displayDestination} are set per kilometre by seater: ${seaterRateSentence}. The rate covers fuel, driver and AC; tolls, parking, state permits and the night driver allowance are billed extra. Call +917668570551 for an instant quote.` },
    { question: `What seater options are available for ${origin} to ${displayDestination}?`, answer: `We offer ${seaterList}. The 17 seater is the one most groups pick. All vehicles are AC with pushback seats, music system and charging points.` },
    { question: `How do I book tempo traveller from ${origin} to ${displayDestination}?`, answer: `Simply call +917668570551 or WhatsApp with your travel date, pickup location and group size. You'll receive an instant quote with vehicle options, and driver details reach you on SMS or WhatsApp before the trip.` },
    { question: `Is one-way booking available from ${origin} to ${displayDestination}?`, answer: `Yes, we run both one-way drops and round trips. A tempo traveller is billed at the same per-kilometre rate either way, because the vehicle still has to return to base — there is no one-way discount on tempo. Round trips over more than a day also include the driver's night allowance.` },
    { question: `What facilities are included in the tempo traveller?`, answer: `All our tempo travellers include: AC, pushback seats, music system with Bluetooth, USB charging for all seats, GPS tracking, first aid kit, fire extinguisher, ample luggage space, and clean sanitized interiors.` },
    { question: `Are drivers provided with the tempo traveller?`, answer: `Yes! All bookings include experienced professional drivers with 5+ years experience. They know the ${origin} to ${displayDestination} route well, including best stops for meals. Driver charges and accommodation are included.` },
  ];

  const journeyStats = [
    { icon: Navigation, label: 'Distance', value: routeDistance },
    { icon: Clock, label: 'Travel Time', value: routeDuration },
    { icon: Mountain, label: 'Destination Type', value: routeData.type || 'Tourism' },
    ...(routeDescription?.bestSeason ? [{ icon: Sun, label: 'Best Season', value: routeDescription.bestSeason }] : []),
    { icon: Calendar, label: 'Availability', value: routeData.exists ? 'Popular route · instant booking' : '365 days · 24/7 booking' },
  ].filter((stat) => realValue(stat.value));

  const popularRoutes = [
    { to: 'Manali', type: 'Hill Station' }, { to: 'Shimla', type: 'Hill Station' }, { to: 'Jaipur', type: 'Heritage' }, { to: 'Agra', type: 'Heritage' },
    { to: 'Haridwar', type: 'Spiritual' }, { to: 'Rishikesh', type: 'Adventure' }, { to: 'Dharamshala', type: 'Hill Station' }, { to: 'Amritsar', type: 'Spiritual' },
  ].filter((route) => clientSlugs['tempo-traveller'].includes(`${slugOf(origin)}-to-${slugOf(route.to)}`));

  const distanceKm = parseLeadingNumber(routeDistance);
  const durationHrs = parseLeadingNumber(routeDuration);
  const seater12 = tempoRateFor(12);
  const seater17 = tempoRateFor(17);
  const numberStats = [
    { value: distanceKm, suffix: ' km', label: 'Distance', sublabel: 'one-way' },
    { value: durationHrs, suffix: ' hr', label: 'Drive time', sublabel: 'approx.' },
    { value: seater12, prefix: '₹', suffix: '/km', label: '12-seater', sublabel: 'starting rate' },
    { value: seater17, prefix: '₹', suffix: '/km', label: '17-seater', sublabel: 'starting rate' },
  ].filter((s) => typeof s.value === 'number' && s.value > 0);
  const longTailFaqs = generateLongTailFaqs({
    mode: 'tempo', origin, destination: displayDestination, distanceKm, durationText: routeDuration,
    highway: realValue(routeDescription?.roadConditions), roadCondition: realValue(routeDescription?.roadConditions),
    bestTime: realValue(routeDescription?.bestSeason), localTip: realValue(routeDescription?.highlights),
    namedStops: Array.isArray(routeDescription?.stops) ? routeDescription.stops : [],
    routeNotes: realValue(routeDescription?.highlights) ? [realValue(routeDescription.highlights)] : [],
  });
  const founderQuote = getFounderQuoteForContext('tempo');
  const citations = getCitationsForRoute({ from: origin, to: displayDestination, context: 'outstation' });

  const panelCard = 'rounded-2xl border border-line bg-canvas p-6 md:p-8';

  return (
    <article className="bg-canvas text-ink" itemScope itemType="https://schema.org/TravelAction">
      <SetStickyCta price={`From ${lowestRate}`} label="Tempo Traveller" whatsappText={`Hi, I want to book a tempo traveller from ${origin} to ${displayDestination}. Please share availability and fare.`} />

      {/* ----------------------------------------------------------- hero */}
      <header className="bg-canvas">
        <div className="relative isolate bg-canvas-ink pb-28 md:pb-32">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Image src={heroImage} alt={`${origin} to ${destination} Tempo Traveller — AC 12 to 26 seater with driver`} fill priority sizes="100vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85" />
          </div>
          <Container width="wide" className="pt-6 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-[13px] text-slate-300">
              <ol className="flex flex-wrap items-center gap-1">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li><Link href="/tempo-traveller" className="hover:text-white">Tempo Traveller</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li className="text-white" aria-current="page">{origin} to {displayDestination}</li>
              </ol>
            </nav>
            <div className="mt-5 max-w-3xl text-white">
              <Eyebrow tone="brand">{routeData.type?.toUpperCase() || 'PREMIUM ROUTE'}</Eyebrow>
              <h1 className="speakable-headline mt-2 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-[var(--tracking-tight)] md:text-[2.75rem]">
                <span>{origin}</span>{' '}
                {/* The sr-only word keeps "to" in the heading text at zero layout cost; the arrow stays decorative. */}
                <span className="sr-only"> to </span>{' '}
                <svg className="mx-1 inline h-[0.5em] w-[0.9em] align-middle text-brand sm:mx-2" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" focusable="false"><path d="M1 6h21M17 1l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>{' '}
                <span className="sr-only"> </span>{' '}
                <span>{displayDestination}</span>{' '}
                <span className="mt-2 block text-lg font-semibold text-slate-200 sm:text-xl">
                  Tempo Traveller on Rent · 12–26 Seater AC
                </span>
              </h1>
              <p className="speakable-lead mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 md:text-lg">
                From <strong className="text-brand">{lowestRate}</strong> for a {firstSeats} seater
                — fuel, driver and AC included. One-way drop billed at the same rate as a round trip.
              </p>
            </div>
          </Container>
        </div>

        <Container width="wide" className="relative z-10 -mt-20 md:-mt-24">
          <div className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-ink md:text-3xl">From {lowestRate}</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-secondary">
                  <li className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-strong" aria-hidden="true" />{routeDistance || 'Distance on request'}</li>
                  <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-strong" aria-hidden="true" />{routeDuration || 'Drive time on request'}</li>
                  <li className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-brand-strong" aria-hidden="true" />{firstSeats}–{lastSeats} seats</li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Button href={heroWhatsAppHref} variant="whatsapp" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('tempo_route_hero_primary')} aria-label={`WhatsApp Triveni Cabs for a ${origin} to ${displayDestination} tempo traveller`}>
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book on WhatsApp
                </Button>
                <Button href="tel:+917668570551" variant="secondary" data-keep-call onClick={() => trackPhoneCall('tempo_route_hero_primary')} aria-label={`Call Triveni Cabs for a ${origin} to ${displayDestination} tempo traveller`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />Call +91 76685 70551
                </Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-muted">{TRUST_ROW}</p>
          </div>
        </Container>
      </header>

      {/* ------------------------------------------ seater selector + fare chart */}
      <Section width="wide" id="seater">
        <Heading eyebrow="Choose your tempo" title={`Which tempo traveller size should I book for ${origin} to ${displayDestination}?`} lede={`Tap a seater to see its fare for this route. Every vehicle is AC with pushback seats, music system and charging points — rates per km: ${seaterList}.`} />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4" role="tablist" aria-label="Tempo traveller seater options">
          {fleetList.map((vehicle, idx) => {
            const active = idx === selectedIdx;
            const seatsMatch = (vehicle.name || '').match(/^(\d+)/);
            return (
              <button
                key={vehicle.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(idx)}
                className={`group relative overflow-hidden rounded-2xl border bg-canvas text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${active ? 'border-ink shadow-[var(--elev-2)]' : 'border-line hover:border-line-strong'}`}
              >
                <div className="relative h-24 w-full sm:h-28">
                  <Image src={vehicle.image} alt={`${vehicle.name} — ${vehicle.capacity}`} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw" className="object-cover" />
                  {vehicle.popular && <Badge tone="brand" className="absolute left-2 top-2">Popular</Badge>}
                </div>
                <div className="p-3">
                  <p className="font-display text-sm font-bold leading-tight text-ink sm:text-base">{seatsMatch ? `${seatsMatch[1]} Seater` : vehicle.name}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{vehicle.capacity}</p>
                  <p className="mt-1.5 text-sm font-bold tabular-nums text-ink">{vehicle.outstationRate}<span className="ml-1 text-[11px] font-medium text-ink-muted">outstation</span></p>
                </div>
                {active && <span className="absolute inset-x-0 bottom-0 h-1 bg-brand" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {selectedVehicle && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-canvas shadow-[var(--elev-1)]">
            <div className="grid lg:grid-cols-[1fr_1.1fr]">
              <div className="relative h-52 w-full sm:h-64 lg:h-full lg:min-h-[320px]">
                <Image src={selectedVehicle.image} alt={`${selectedVehicle.name} for ${origin} to ${destination}`} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <div className="flex flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{selectedVehicle.name}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-ink-secondary"><Users className="h-4 w-4 text-brand-strong" aria-hidden="true" />{selectedVehicle.capacity}</p>
                  </div>
                  <Badge tone="brand"><Star className="h-3 w-3" fill="currentColor" aria-hidden="true" />{VERIFIED.ratingValue}</Badge>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {(selectedVehicle.features || []).map((f, i) => <li key={i}><Badge>{f}</Badge></li>)}
                </ul>
                <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-line bg-canvas-2 p-3.5">
                    <dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Outstation</dt>
                    <dd className="mt-0.5 font-display text-xl font-bold tabular-nums text-ink">{selectedVehicle.outstationRate}</dd>
                  </div>
                  <div className="rounded-xl border border-line bg-canvas-2 p-3.5">
                    <dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Local (8 hrs / 80 km)</dt>
                    <dd className="mt-0.5 text-base font-semibold text-ink">{selectedVehicle.localRate}</dd>
                  </div>
                  <div className="col-span-2 rounded-xl border border-line bg-brand-soft p-3.5 sm:col-span-1">
                    <dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{selectedEstimate ? 'Est. this route' : 'Exact fare'}</dt>
                    <dd className="mt-0.5 font-display text-xl font-bold tabular-nums text-ink">{selectedEstimate ? `≈ ₹${selectedEstimate.toLocaleString('en-IN')}` : 'On request'}</dd>
                    {selectedEstimate && <dd className="mt-0.5 text-[11px] text-ink-secondary">{Math.round(distanceKmNum)} km billed both ways</dd>}
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">Rate covers fuel, driver and AC. Tolls, parking, state permits and the night driver allowance are extra. A one-way drop is billed at the same rate as a round trip.</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Button href={selectedWhatsAppHref} variant="whatsapp" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('tempo_route_seater_selector')}>
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Book {selectedSeats} Seater on WhatsApp
                  </Button>
                  <Button href="tel:+917668570551" variant="secondary" data-keep-call onClick={() => trackPhoneCall('tempo_route_seater_selector')}>
                    <Phone className="h-4 w-4" aria-hidden="true" />Call now
                  </Button>
                </div>
                {selectedSeats && (
                  <Link href={`/${selectedSeats}-seater-tempo-traveller`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline">
                    View {selectedSeats} seater details, specs &amp; routes<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {fleetList.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 font-display text-xl font-bold text-ink md:text-2xl">{origin} to {displayDestination} tempo traveller fare chart</h3>
            <ul className="space-y-3 md:hidden">
              <li className="text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Tempo traveller rates from {origin} to {displayDestination}, 2026 — one way and round trip are priced the same</li>
              {fleetList.map((vehicle) => (
                <li key={`fare-card-${vehicle.id}`}>
                  <Card as="article" padding="none">
                    {vehicle.image && (
                      <CardMedia ratio="16 / 7">
                        <Image src={vehicle.image} alt={`${vehicle.name} — ${vehicle.capacity}`} fill sizes="(max-width: 768px) 100vw, 0px" className="object-cover" />
                      </CardMedia>
                    )}
                    <div className="p-4">
                      <p className="font-display text-sm font-bold text-ink">{vehicle.name}</p>
                      <dl className="mt-2.5 space-y-1.5">
                        <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Seating</dt><dd className="text-right text-sm text-ink-secondary">{vehicle.capacity}</dd></div>
                        <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Outstation rate</dt><dd className="text-right text-sm font-bold tabular-nums text-ink">{vehicle.outstationRate}</dd></div>
                        <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Local (8 hrs / 80 km)</dt><dd className="text-right text-sm text-ink-secondary">{vehicle.localRate}</dd></div>
                      </dl>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-hidden rounded-2xl border border-line bg-canvas md:block">
              <table className="w-full text-left text-[15px]">
                <caption className="px-4 pb-3 pt-4 text-left text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">Tempo traveller rates from {origin} to {displayDestination}, 2026 — one way and round trip are priced the same</caption>
                <thead className="bg-canvas-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3">Tempo traveller</th>
                    <th scope="col" className="px-4 py-3">Seating</th>
                    <th scope="col" className="px-4 py-3">Outstation rate</th>
                    <th scope="col" className="px-4 py-3">Local (8 hrs / 80 km)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {fleetList.map((vehicle) => (
                    <tr key={`fare-${vehicle.id}`} className="hover:bg-canvas-2">
                      <th scope="row" className="px-4 py-3 text-left font-semibold text-ink">
                        <span className="flex items-center gap-3">
                          {vehicle.image && <span className="relative block h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-line"><Image src={vehicle.image} alt="" fill sizes="64px" className="object-cover" /></span>}
                          {vehicle.name}
                        </span>
                      </th>
                      <td className="px-4 py-3 text-ink-secondary">{vehicle.capacity}</td>
                      <td className="px-4 py-3 font-display font-bold tabular-nums text-ink">{vehicle.outstationRate}</td>
                      <td className="px-4 py-3 text-ink-secondary">{vehicle.localRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-ink-muted">Rates include fuel, driver and AC. Tolls, parking, state permits and the night driver allowance are extra. A tempo traveller costs the same for a one-way drop as for a round trip.</p>
          </div>
        )}
      </Section>

      {/* -------------------------------------------------------- quote form */}
      <Section tone="ink" tight width="wide">
        <div className="mx-auto max-w-md">
          <div className="mb-3 text-center">
            <h2 className="font-display text-lg font-bold text-white">Get a Quick Quote in 2 Min</h2>
            <p className="mt-0.5 text-xs text-slate-300">Reply on WhatsApp in ~2 min · No spam · Free quote</p>
          </div>
          <QuickEnquiryForm fromCity={origin} toCity={displayDestination} pageType="route" />
        </div>
      </Section>

      {/* ------------------------------------------------------ quick answer */}
      <Section tight width="wide">
        <h2 className="font-display text-2xl font-bold tracking-[var(--tracking-tight)] text-ink md:text-3xl">How much does a tempo traveller from {origin} to {displayDestination} cost?</h2>
        <div className="mt-5">
          <QuickAnswer
            tone="light"
            answer={`${origin} to ${displayDestination} tempo traveller hire is charged per kilometre by seater: ${seaterRateSentence}${routeDistance ? `, over roughly ${routeDistance}` : ''}${routeDuration ? ` and about ${routeDuration} of driving` : ''}. A tempo traveller costs the same for a one-way drop as for a round trip, because the vehicle has to return to base either way — there is no one-way discount on tempo. Every tempo is AC with pushback seats, a music system and charging points, and the rate covers fuel and driver; tolls, parking, state permits and the night driver allowance are billed extra.`}
            facts={[
              { label: 'Distance', value: routeDistance },
              { label: 'Drive time', value: routeDuration },
              { label: `From (${firstSeats} seater)`, value: lowestRate },
              { label: 'Seating', value: `${firstSeats} to ${lastSeats} seats` },
            ].filter((f) => realValue(f.value))}
          />
        </div>
      </Section>

      {/* --------------------------------------------------------- journey */}
      <Section tone="muted" width="wide">
        <Heading eyebrow="Journey details" title={`${origin} to ${displayDestination} road trip guide`} lede={`Everything you need to know about the ${origin} to ${destination} route by tempo traveller — distance, drive time, stops and booking.`} />
        <dl className={`mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 ${{ 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' }[journeyStats.length] || 'lg:grid-cols-3'}`}>
          {journeyStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-line bg-canvas p-4">
              <span className="inline-flex rounded-xl bg-brand-soft p-2.5 text-ink"><stat.icon className="h-5 w-5" aria-hidden="true" /></span>
              <dt className="mt-3 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{stat.label}</dt>
              <dd className="mt-1 font-display text-base font-bold leading-tight text-ink sm:text-lg">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {routeDescription ? (
            <>
              <div className={panelCard}>
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink"><span className="rounded-xl bg-brand-soft p-2"><MapPinned className="h-5 w-5" aria-hidden="true" /></span>Route Overview</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-secondary">{routeDescription.highlights}</p>
                {routeDescription.roadConditions && (
                  <div className="mt-6 rounded-xl border border-line bg-canvas-2 p-4">
                    <p className="mb-1 flex items-center gap-2 text-sm font-bold text-ink"><Route className="h-4 w-4 text-brand-strong" aria-hidden="true" />Road Conditions</p>
                    <p className="text-sm text-ink-secondary">{routeDescription.roadConditions}</p>
                  </div>
                )}
              </div>
              <div className={panelCard}>
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink"><span className="rounded-xl bg-brand-soft p-2"><MapPin className="h-5 w-5" aria-hidden="true" /></span>Popular Stops En-Route</h3>
                <ol className="relative mt-6 space-y-3">
                  <span className="absolute bottom-5 left-[15px] top-5 w-0.5 border-l-2 border-dashed border-line-strong" aria-hidden="true" />
                  {routeDescription.stops.map((stop, index) => {
                    const isFirst = index === 0;
                    const isLast = index === routeDescription.stops.length - 1;
                    return (
                      <li key={index} className="relative pl-12">
                        <span className={`absolute left-0 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${isFirst || isLast ? 'bg-brand text-ink' : 'border border-line bg-canvas text-ink'}`}>{index + 1}</span>
                        <div className="rounded-xl border border-line bg-canvas-2 px-4 py-3">
                          <p className="font-semibold text-ink">{stop}</p>
                          {(isFirst || isLast) && <p className="mt-0.5 text-xs text-ink-muted">{isLast ? 'Final destination' : 'Departure point'}</p>}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </>
          ) : (
            <div className={`${panelCard} lg:col-span-2`}>
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink"><span className="rounded-xl bg-brand-soft p-2"><MapPinned className="h-5 w-5" aria-hidden="true" /></span>{origin} → {displayDestination} by tempo traveller</h3>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">Travel together in one AC tempo traveller from {origin} to {displayDestination} — pushback seats, music system, charging points and space for everyone’s luggage. Your driver handles the highway, the halts and the parking while the whole group rides in one vehicle.</p>
            </div>
          )}

          <div className="rounded-2xl border border-line bg-canvas-ink p-6 text-white md:p-8">
            <h3 className="flex items-center gap-3 font-display text-xl font-bold"><span className="rounded-xl bg-brand p-2 text-ink"><Zap className="h-5 w-5" aria-hidden="true" /></span>Get Instant Quote</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Book your {origin} to {destination} tempo traveller now. Our team is available 24/7 for instant confirmation.</p>
            <div className="mt-5 rounded-xl bg-white/5 p-5">
              <p className="text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-brand">Starting from</p>
              <p className="mt-1 flex items-end gap-1.5"><span className="font-display text-4xl font-bold tabular-nums sm:text-5xl">{lowestRate.replace('/km', '')}</span><span className="mb-1.5 text-sm text-slate-300">/km</span></p>
              <p className="mt-2 text-xs font-semibold text-slate-300">{TRUST_ROW}</p>
              <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                <li className="rounded-full border border-white/20 px-3 py-1">✓ All Inclusive</li>
                <li className="rounded-full border border-white/20 px-3 py-1">✓ No Hidden Charges</li>
              </ul>
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <Button href={heroWhatsAppHref} variant="whatsapp" block target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('tempo_route_quote_card')}><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Booking</Button>
              <Button href="tel:+917668570551" variant="primary" block data-keep-call onClick={() => trackPhoneCall('tempo_route_quote_card')}><Phone className="h-4 w-4" aria-hidden="true" />Call: +91-7668570551</Button>
            </div>
          </div>
        </div>
      </Section>

      <GroupVehicleProfileSection profile={vehicleProfile} label="Tempo Traveller" place={`${origin} to ${destination}`} />
      <CorridorNotesSection notes={corridorNotes} origin={origin} destination={destination} />
      <OtherVehicleStrip slug={routeSlug} current="tempo-traveller" place="route" />

      {/* ---------------------------------------------------- direct answer */}
      <Section tight width="wide">
        <div className="direct-answer rounded-2xl border border-line bg-brand-soft p-6 md:p-8" data-snippet-type="direct-answer">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">How much is a {origin} to {destination} tempo traveller in 2026?</h2>
          <dl className="key-info mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: 'Distance', value: routeDistance },
              { label: 'Duration', value: routeDuration },
              { label: 'Starting Rate', value: lowestRate },
              { label: 'Capacity', value: `${firstSeats}-${lastSeats} Seat` },
            ].filter((f) => realValue(f.value)).map((f) => (
              <div key={f.label} className="rounded-xl border border-line bg-canvas p-4 text-center">
                <dt className="text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="faq-answer speakable-lead mt-5 text-base leading-relaxed text-ink-secondary md:text-lg">
            Tempo traveller hire from <strong className="text-ink">{origin} to {destination}</strong> starts at <strong className="text-ink">{lowestRate}</strong> for a {firstSeats} seater AC tempo.
            {routeDistance && ` The route covers approximately ${routeDistance}`}{routeDuration && ` and takes around ${routeDuration}`}.
            Rates are per kilometre and set by seater — <strong className="text-ink">{seaterList}</strong> — and a one-way drop is billed at the
            same rate as a round trip. Every tempo has pushback seats, AC, a music system, charging points and ample
            luggage space. Perfect for family trips, pilgrimages, wedding groups and corporate outings.
            Book by calling <strong className="text-ink">+91-7668570551</strong> or WhatsApp.
            {' '}Rated {VERIFIED.ratingValue} on {VERIFIED.source} from {VERIFIED.reviewCount} reviews.
          </p>
          {uniqueIntro && <p className="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">{uniqueIntro}</p>}
        </div>
      </Section>

      {/* ---------------------------------------------------------- why us */}
      <Section tone="muted" width="wide">
        <Heading eyebrow="Why Triveni Cabs™" title={`Why book a ${origin} to ${displayDestination} tempo traveller with us?`} lede={`Best tempo traveller service for ${origin} to ${destination} — safe drivers, GPS tracking, 24/7 support, transparent pricing.`} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Shield, 'Safe & Secure', 'GPS tracked vehicles with verified drivers, valid insurance & 24/7 monitoring'],
            [CreditCard, 'Transparent Pricing', 'No hidden charges, fixed rates, multiple payment options available'],
            [Car, 'Premium Fleet', 'Well-maintained AC tempo travellers with pushback seats & music system'],
            [Headphones, '24/7 Support', 'Round-the-clock customer support via call & WhatsApp'],
          ].map(([Icon, title, body]) => (
            <li key={title}>
              <Card padding="lg" className="h-full">
                <span className="inline-flex rounded-xl bg-brand-soft p-3 text-ink"><Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">{body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------------- amenities */}
      <Section width="wide">
        <Heading eyebrow="On board" title={`What amenities does the ${origin} to ${displayDestination} tempo include?`} lede={`AC tempo traveller with pushback seats, music system, GPS tracking and charging points for the ${origin} to ${destination} journey.`} />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { title: 'Comfort Features', icon: Crown, items: ['Pushback Recliner Seats', 'Individual AC Vents', 'LED Reading Lights', 'Premium Interiors', 'Ample Legroom'] },
            { title: 'Safety Equipment', icon: ShieldCheck, items: ['GPS Live Tracking', 'First Aid Kit', 'Fire Extinguisher', 'Valid Insurance', 'Emergency Contacts'] },
            { title: 'Entertainment & More', icon: Play, items: ['Music System', 'USB Charging Points', 'Bluetooth Connectivity', 'Large Luggage Space', 'Curtains for Privacy'] },
          ].map((category) => (
            <li key={category.title}>
              <Card padding="lg" className="h-full">
                <span className="inline-flex rounded-xl bg-brand-soft p-3 text-ink"><category.icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{category.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {category.items.map((item) => <li key={item} className="flex items-center gap-2.5 text-[15px] text-ink-secondary"><CheckCircle className="h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />{item}</li>)}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* -------------------------------------------------------------- FAQ */}
      <Section tone="muted" width="wide">
        <Heading eyebrow="Frequently asked" title={`Questions about the ${origin} to ${displayDestination} tempo traveller`} lede={`Common questions about ${origin} to ${destination} tempo traveller booking, price, seating and more.`} />
        <div className="mt-8 grid items-start gap-3 lg:grid-cols-2">
          {faqItems.map((faq, index) => (
            <details key={faq.question} className="rounded-2xl border border-line bg-canvas p-5" open={index === 0}>
              <summary className="cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden">
                <h3 className="inline text-base font-bold leading-relaxed text-ink">{faq.question}</h3>
              </summary>
              <p className={`mt-3 text-[15px] leading-relaxed text-ink-secondary${index === 0 ? ' speakable-faq-first' : ''}`}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------- attractions */}
      {destinationAttractions.length > 0 && (
        <Section width="wide">
          <Heading eyebrow={`Explore ${destination}`} title={`${destination} tourist attractions by tempo traveller`} lede={`Top places to visit in ${destination} during your ${origin} to ${destination} tempo traveller trip.`} />
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {destinationAttractions.slice(0, 6).map((attraction) => (
              <li key={attraction.name}>
                <Card as="article" padding="lg" className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-ink">{attraction.name}</h3>
                    {attraction.type && <Badge tone="brand" className="shrink-0">{attraction.type}</Badge>}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-ink-secondary">{attraction.description}</p>
                  {attraction.highlights?.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">{attraction.highlights.slice(0, 2).map((h) => <li key={h}><Badge>{h}</Badge></li>)}</ul>
                  )}
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={`/tourist-attractions/${slugOf(destination)}`} variant="secondary"><Compass className="h-4 w-4" aria-hidden="true" />View All {destination} Attractions<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
          </div>
        </Section>
      )}

      {/* -------------------------------------------------- popular routes */}
      <Section tone="muted" width="wide">
        <Heading eyebrow="Keep exploring" title={`More tempo traveller routes from ${origin}`} lede={`Book tempo traveller from ${origin} to Manali, Shimla, Jaipur, Haridwar and more destinations.`} />
        {popularRoutes.length > 0 && (
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {popularRoutes.map((route) => (
              <li key={route.to}>
                <Card interactive padding="md" className="h-full">
                  <Link href={`/tempo-traveller/${slugOf(origin)}-to-${slugOf(route.to)}`} className="block focus-visible:outline-none">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-ink"><MapPin className="h-5 w-5" aria-hidden="true" /></span>
                    <h3 className="mt-3 font-display text-base font-bold text-ink">{origin} to {route.to}</h3>
                    <p className="text-sm text-ink-muted">{route.type}</p>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8">
          <Link href="/tempo-traveller" className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline"><Route className="h-5 w-5" aria-hidden="true" />View All Tempo Traveller Routes<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
      </Section>

      {/* --------------------------------------------------------- closing */}
      <Section tone="ink" width="wide">
        <h2 className="font-display text-3xl font-bold tracking-[var(--tracking-tight)] text-white md:text-4xl">Book {origin} to {displayDestination} Tempo Traveller</h2>
        <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">Call now to book {origin} to {destination} tempo traveller at best price — 12, 17, 20, 26 seater AC available!</p>
        <p className="mt-3 text-sm font-semibold text-slate-300">{TRUST_ROW}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={`https://wa.me/917668570551?text=${encodeURIComponent(`Hi, I want to book tempo traveller from ${origin} to ${destination}. Please share rates.`)}`} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5" aria-hidden="true" />WhatsApp Us</Button>
          <Button href="tel:+917668570551" variant="primary" size="lg" data-keep-call><Phone className="h-5 w-5" aria-hidden="true" />Call: +91 76685 70551</Button>
        </div>
      </Section>

      {corridorLinks.length > 0 && (
        <Section tight width="wide">
          <CorridorLinks links={corridorLinks} fromLabel={origin} toLabel={destination} theme="light" />
        </Section>
      )}

      {/* ------------------------------------------- related routes, same origin */}
      {relatedRoutes && relatedRoutes.length > 0 && (
        <Section width="wide">
          <Heading title={`Groups from ${origin} also book these`} lede={`Related routes for the same vehicle, from ${origin}`} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRoutes.map((r) => (
              <li key={r.slug}>
                <Card interactive padding="md" className="h-full">
                  <Link href={`/tempo-traveller/${r.slug}`} className="flex items-center gap-4 focus-visible:outline-none">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-ink"><Navigation className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0">
                      <h3 className="font-display text-base font-bold text-ink">{origin} to {r.name}</h3>
                      <p className="text-xs text-ink-muted">{r.type} • Tempo Traveller from {rateText('deluxe', 9)}</p>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link href={`/tempo-traveller/${slugOf(origin)}`} className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">View all routes from {origin}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </Section>
      )}

      {/* ------------------------------------------------- other ways to travel */}
      <Section tone="muted" width="wide">
        <Heading title={`What are other ways to travel from ${origin} to ${displayDestination}?`} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: `/bus-routes/${slugOf(origin)}-to-${slugOf(destination)}`, title: `${origin} to ${displayDestination} Bus`, body: '22-56 seater coaches for larger groups' },
            { href: canonicalLink(`/one-way-cab/${slugOf(origin)}-to-${slugOf(destination)}`), title: `${origin} to ${displayDestination} Cab`, body: `Sedan & SUV from ₹${PER_KM.sedan}/km one-way` },
            ...(hasTouristSpots ? [{ href: `/tourist-attractions/${slugOf(destination)}`, title: `${displayDestination} Tourist Spots`, body: 'Top sightseeing places & attractions' }] : []),
            { href: '/sightseeing', title: 'Sightseeing Tours', body: 'Full-day guided sightseeing packages' },
          ].map((item) => (
            <li key={item.href}>
              <Card interactive padding="md" className="h-full">
                <Link href={item.href} className="block focus-visible:outline-none">
                  <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{item.body}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink">Open<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------------ long copy */}
      <Section width="text">
        <h2 className="font-display text-2xl font-bold text-ink">{origin} to {displayDestination} Tempo Traveller — Book AC 12–26 Seater with Driver</h2>
        <p className="mt-5 text-base leading-relaxed text-ink-secondary">
          Book a comfortable AC tempo traveller from {origin} to {displayDestination} with Triveni Cabs™. We offer 12-seater,
          17-seater, 20-seater, and 26-seater Maharaja tempo travellers with professional drivers, GPS tracking, pushback
          recliner seats, music system, and charging points. Our rates start at just <strong className="text-ink">{rateText('deluxe', 12)}</strong> for a 12-seater —
          making group travel affordable and comfortable.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          Whether you are travelling with family, friends, a corporate team, or for a wedding — our {origin} to {displayDestination} tempo
          traveller service is available 24/7 with instant booking confirmation. All prices include fuel, driver charges, and
          vehicle costs. Only toll and state tax are extra. We provide both one-way drop and round-trip packages.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          Triveni Cabs™ is rated {VERIFIED.ratingValue} on {VERIFIED.source} from {VERIFIED.reviewCount} reviews. Our drivers have 5+ years of
          commercial driving experience with police verification and valid licences. Browse our full{' '}
          <Link href="/tempo-traveller" className="font-semibold text-ink underline underline-offset-4">tempo traveller fleet and routes</Link>,
          compare <Link href="/pricing" className="font-semibold text-ink underline underline-offset-4">vehicle pricing</Link>, or{' '}
          <a href="tel:+917668570551" data-keep-call className="font-semibold text-ink underline underline-offset-4">call 7668570551</a> for an instant quote.
        </p>
      </Section>

      {/* ------------------------------------------- by the numbers + calculator */}
      <Section tone="muted" width="wide">
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-3">
            <Heading title={`The ${origin} to ${displayDestination} tempo traveller by the numbers`} lede="Per-km rates by seater size, distance, and approximate drive time, from the published rate card and the route record." />
            {numberStats.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-4">
                {numberStats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-canvas p-5">
                    <dd className="font-display text-3xl font-bold tabular-nums text-ink">{s.prefix || ''}{Number.isInteger(s.value) ? s.value.toLocaleString('en-IN') : s.value}{s.suffix || ''}</dd>
                    <dt className="mt-1 text-sm font-semibold text-ink-secondary">{s.label}{s.sublabel ? <span className="font-normal text-ink-muted"> · {s.sublabel}</span> : null}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="lg:col-span-2">
            <PriceCalculator distanceKm={distanceKm} mode="one-way" oneWayEqualsRoundTrip vehicles={tempoCalculatorVehicles()} tone="amber" originName={origin} destinationName={displayDestination} />
          </div>
        </div>
      </Section>

      {founderQuote && (
        <Section tight width="page">
          <ExpertQuote quote={founderQuote.quote} authorName={founderQuote.author} authorTitle={founderQuote.title} authorOrg={founderQuote.org} tone="light" />
        </Section>
      )}

      <Section width="page">
        <Heading eyebrow="Tempo Q&A" title={`More about hiring a tempo traveller from ${origin} to ${displayDestination}`} />
        <div className="mt-8"><LongTailFAQ faqs={longTailFaqs} tone="light" /></div>
      </Section>

      {citations.length > 0 && (
        <Section tone="muted" tight width="page">
          <OutboundCitations sources={citations} tone="light" heading="Verified against these sources" />
        </Section>
      )}
    </article>
  );
}
