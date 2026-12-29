// src/components/tempo/elevated/TempoRouteElevated.jsx
//
// The tempo-traveller ROUTE page on the elevated template (December 2026
// revamp; 333 ranking pages). Replaces TempoRoutePage2026 behind the same
// props. The rule for this file is the ranking rule: every heading, every FAQ,
// every link, every fact and every rate the Week 60 template rendered is
// rendered here, in the same order, from the same data, with the same
// speakable and direct-answer classes; page.js owns the JSON-LD and is
// untouched. A server component: the seater selector is the one client
// island (TempoRouteSeaterPicker), the shared calculator and enquiry form are
// the islands they always were. What the revamp adds: the destination's own
// photograph in the hero and a mosaic of it, the stops drawn as a timeline,
// the related routes as photo cards, and the dark ground of the family.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, Crumbs, CtaRow, Stars, Glow, StatsBand, SectionNav, Section, Heading, Tile, LinkCards, Gallery, FaqGrid, CtaBand, wa } from '@/components/elevated/Elevated';
import { DestinationCards, TrustTiles } from './TempoKit';
import TempoRouteSeaterPicker from './TempoRouteSeaterPicker';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import PriceCalculator from '@/components/seo/PriceCalculator';
import OutboundCitations from '@/components/seo/OutboundCitations';
import ExpertQuote from '@/components/seo/ExpertQuote';
import LongTailFAQ from '@/components/seo/LongTailFAQ';
import CorridorLinks from '@/components/seo/CorridorLinks';
import QuickAnswer from '@/components/seo/QuickAnswer';
import RelatedLinks from '@/components/seo/RelatedLinks';
import AdventureActivities from '@/components/content/AdventureActivities';
import OtherVehicleStrip from '@/components/tempo/OtherVehicleStrip';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import CorridorNotesSection from '@/components/corridor/CorridorNotesSection';
import { rateText } from '@/utilis/groupVehicleRates';
import { formatDestinationForDisplay } from '@/utilis/tempoColors';
import { getCitationsForRoute } from '@/utilis/outboundCitations';
import { getFounderQuoteForContext } from '@/utilis/expertQuotes';
import { generateUniqueIntro } from '@/utilis/uniqueIntroGenerator';
import { generateLongTailFaqs } from '@/utilis/longTailFaqGenerator';
import { parseLeadingNumber } from '@/utilis/parseLeadingNumber';
import { tempoRateFor, tempoCalculatorVehicles } from '@/utilis/tempoFleetRates';
import { PER_KM } from '@/utilis/pricing';
import { canonicalLink } from '@/lib/seo/canonical-link';
import { routeExists } from '@/lib/seo/route-exists';
import { VERIFIED } from '@/lib/seo/business-rating';
import { destinationPhoto, destinationGallery, tempoPhoto, placeDisplayName } from '@/utilis/tempoPhotos';
import {
  MapPin, Users, Clock, Shield, Phone, Car, CheckCircle2, ArrowRight, Route as RouteIcon, Navigation, Calendar, Compass,
  CreditCard, Headphones, MapPinned, Zap, Mountain, Sun, Play, Crown, ShieldCheck,
} from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const TRUST_ROW = '4.9★ · Since 2015 · No hidden charges · Pay after trip';
// "Contact for details", "On request" and friends are absences wearing a value's
// clothes. Facts that resolve to null are dropped, never rendered as a placeholder.
const PLACEHOLDER_VALUE = /^(contact|on request|on-request|tbd|n\/?a|-|—)/i;
const realValue = (v) => { const s = String(v ?? '').trim(); return s && !PLACEHOLDER_VALUE.test(s) ? s : null; };
const slugOf = (s) => String(s).toLowerCase().replace(/\s+/g, '-');
const FALLBACK_SEATS = [12, 16, 17, 20, 26];

export default function TempoRouteElevated({ data, destinationAttractions = [], moneyLinks = [], blogLinks = [], path }) {
  const { routeSlug, origin, destination, routeData, hasTouristSpots, localSightseeing, fleet, relatedRoutes, vehicleProfile, corridorNotes, corridorLinks = [] } = data;
  const fleetList = Array.isArray(fleet) ? fleet : [];
  const routeDescription = data?.routeDescription || null;
  const displayDestination = formatDestinationForDisplay(destination);
  const routeDistance = realValue(routeData?.distance) || realValue(routeDescription?.distance);
  const routeDuration = realValue(routeData?.duration) || realValue(routeDescription?.travelTime);
  const uniqueIntro = generateUniqueIntro({
    origin, destination: displayDestination, distance: routeDistance, time: routeDuration, highway: '',
    attractions: Array.isArray(localSightseeing) ? localSightseeing.slice(0, 2).map((s) => (typeof s === 'string' ? s : (s.title || s.name || s.place || ''))).filter(Boolean) : [],
    vehicleType: 'tempo traveller', slug: routeSlug,
  });

  const seaterRates = fleetList
    .map((v) => { const seats = (v?.name || '').match(/^(\d+)/); return seats && v?.outstationRate ? { seats: seats[1], rate: v.outstationRate } : null; })
    .filter(Boolean).sort((a, b) => Number(a.seats) - Number(b.seats));
  const lowestRate = seaterRates[0]?.rate || rateText('deluxe', 9);
  const highestRate = seaterRates[seaterRates.length - 1]?.rate || rateText('deluxe', 26);
  const seaterRateSentence = seaterRates.length ? seaterRates.map((s) => `${s.rate} for a ${s.seats} seater`).join(', ') : FALLBACK_SEATS.map((n) => `${rateText('deluxe', n)} for a ${n} seater`).join(', ');
  const seaterList = seaterRates.length ? seaterRates.map((s) => `${s.seats}-seat ${s.rate}`).join(' · ') : FALLBACK_SEATS.map((n) => `${n}-seat ${rateText('deluxe', n)}`).join(' · ');
  const firstSeats = seaterRates[0]?.seats || 12;
  const lastSeats = seaterRates[seaterRates.length - 1]?.seats || 26;
  const distanceKmNumRaw = parseLeadingNumber(routeDistance);
  const distanceKmNum = Number.isFinite(distanceKmNumRaw) && distanceKmNumRaw > 0 ? distanceKmNumRaw : null;
  const heroSeater = fleetList.find((v) => v?.popular)?.name || fleetList[0]?.name || '17 Seater Tempo Traveller';
  const vehicleImage = fleetList.find((v) => v?.popular)?.image || tempoPhoto(17);
  const placePhoto = destinationPhoto(displayDestination);
  const heroImage = placePhoto || vehicleImage;
  const gallery = destinationGallery(displayDestination, 8);
  const galleryPlace = placeDisplayName(displayDestination) || displayDestination;
  const heroWhatsApp = `Hi, I need a ${heroSeater} from ${origin} to ${displayDestination}. Please share the fare and availability.`;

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
  ].filter((route) => routeExists(`/tempo-traveller/${slugOf(origin)}-to-${slugOf(route.to)}`));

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
  const nav = [
    { href: '#seater', label: 'Choose your tempo', count: fleetList.length },
    { href: '#fare', label: 'Fare chart' },
    { href: '#journey', label: 'The journey' },
    ...(destinationAttractions.length ? [{ href: '#attractions', label: `See ${displayDestination}`, count: Math.min(6, destinationAttractions.length) }] : []),
    { href: '#faq', label: 'Questions', count: faqItems.length },
    { href: '#more-routes', label: `More from ${origin}` },
  ];

  return (
    <Shell>
      <article itemScope itemType="https://schema.org/TravelAction">
        <SetStickyCta price={`From ${lowestRate}`} label="Tempo Traveller" whatsappText={`Hi, I want to book a tempo traveller from ${origin} to ${displayDestination}. Please share availability and fare.`} />

        {/* ----------------------------------------------------------- hero */}
        <Hero
          crumbs={[{ href: '/tempo-traveller', label: 'Tempo Traveller' }, { label: `${origin} to ${displayDestination}` }]}
          kicker={routeData.type?.toUpperCase() || 'PREMIUM ROUTE'}
          titleNode={<>
            <span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{origin}</span>{' '}
            {/* The sr-only word keeps "to" in the heading text at zero layout cost; the arrow stays decorative. */}
            <span className="sr-only"> to </span>{' '}
            <svg className="mx-1 inline h-[0.5em] w-[0.9em] align-middle text-amber-400 sm:mx-2" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" focusable="false"><path d="M1 6h21M17 1l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>{' '}
            <span className="sr-only"> </span>{' '}
            <span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{displayDestination}</span>{' '}
            <span className="mt-3 block font-sans text-lg font-semibold text-white/80 sm:text-xl">Tempo Traveller on Rent · 12–26 Seater AC</span>
          </>}
          lead={<>From <strong className="text-amber-300">{lowestRate}</strong> for a {firstSeats} seater — fuel, driver and AC included. One-way drop billed at the same rate as a round trip.</>}
          price={`From ${lowestRate.replace('/km', '')}`}
          priceUnit={`/km, ${firstSeats} seater`}
          bullets={[routeDistance || 'Distance on request', routeDuration || 'Drive time on request', `${firstSeats}–${lastSeats} seats`]}
          image={heroImage}
          imageAlt={`${origin} to ${destination} Tempo Traveller — AC 12 to 26 seater with driver`}
          badge={placePhoto ? displayDestination : heroSeater}
          badges={routeDistance ? [routeDistance] : []}
          inset={placePhoto ? { src: vehicleImage, alt: heroSeater } : undefined}
          specs={[{ icon: MapPin, label: 'Distance', value: routeDistance || 'On request' }, { icon: Clock, label: 'Drive', value: routeDuration || 'On request' }, { icon: Users, label: 'Seats', value: `${firstSeats} to ${lastSeats}` }]}
          waText={heroWhatsApp}
        />

        {numberStats.length > 0 && <StatsBand stats={numberStats.map((s) => ({ value: `${s.prefix || ''}${Number.isInteger(s.value) ? s.value.toLocaleString('en-IN') : s.value}${s.suffix || ''}`, label: `${s.label}${s.sublabel ? ` · ${s.sublabel}` : ''}` }))} />}
        <SectionNav items={nav} />

        {/* ------------------------------------------ seater selector + fare chart */}
        <Section id="seater">
          <Heading kicker="Choose your tempo" title={`Which tempo traveller size should I book for ${origin} to ${displayDestination}?`} desc={`Tap a seater to see its fare for this route. Every vehicle is AC with pushback seats, music system and charging points — rates per km: ${seaterList}.`} />
          <div className="mt-10"><TempoRouteSeaterPicker fleet={fleetList} origin={origin} destination={destination} displayDestination={displayDestination} distanceKmNum={distanceKmNum} /></div>

          {fleetList.length > 0 && (
            <div className="mt-14" id="fare">
              <h3 className="font-display-serif mb-5 text-2xl font-bold">{origin} to {displayDestination} tempo traveller fare chart</h3>
              <ul className="space-y-3 md:hidden">
                <li className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Tempo traveller rates from {origin} to {displayDestination}, 2026 — one way and round trip are priced the same</li>
                {fleetList.map((vehicle) => (
                  <li key={`fare-card-${vehicle.id}`}>
                    <article className="overflow-hidden rounded-[1.5rem] bg-white/[0.03] ring-1 ring-inset ring-white/10">
                      {vehicle.image && <div className="relative aspect-[16/7] w-full"><Image src={vehicle.image} alt={`${vehicle.name} — ${vehicle.capacity}`} fill sizes="(max-width: 768px) 100vw, 0px" className="object-cover" /></div>}
                      <div className="p-4">
                        <p className="font-display-serif text-base font-bold">{vehicle.name}</p>
                        <dl className="mt-2.5 space-y-1.5">
                          <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Seating</dt><dd className="text-right text-sm text-white/70">{vehicle.capacity}</dd></div>
                          <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Outstation rate</dt><dd className="text-right text-sm font-bold tabular-nums text-amber-300">{vehicle.outstationRate}</dd></div>
                          <div className="flex items-baseline justify-between gap-3"><dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">Local (8 hrs / 80 km)</dt><dd className="text-right text-sm text-white/70">{vehicle.localRate}</dd></div>
                        </dl>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-hidden rounded-[1.75rem] ring-1 ring-inset ring-white/10 md:block">
                <table className="w-full text-left text-[15px]">
                  <caption className="px-5 pb-3 pt-4 text-left text-xs font-bold uppercase tracking-[0.16em] text-white/50">Tempo traveller rates from {origin} to {displayDestination}, 2026 — one way and round trip are priced the same</caption>
                  <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                    <tr>
                      <th scope="col" className="px-5 py-3">Tempo traveller</th>
                      <th scope="col" className="px-5 py-3">Seating</th>
                      <th scope="col" className="px-5 py-3">Outstation rate</th>
                      <th scope="col" className="px-5 py-3">Local (8 hrs / 80 km)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {fleetList.map((vehicle) => (
                      <tr key={`fare-${vehicle.id}`} className="hover:bg-white/[0.03]">
                        <th scope="row" className="px-5 py-3 text-left font-semibold">
                          <span className="flex items-center gap-3">
                            {vehicle.image && <span className="relative block h-10 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15"><Image src={vehicle.image} alt="" fill sizes="64px" className="object-cover" /></span>}
                            {vehicle.name}
                          </span>
                        </th>
                        <td className="px-5 py-3 text-white/70">{vehicle.capacity}</td>
                        <td className="px-5 py-3 font-display-serif font-bold tabular-nums text-amber-300">{vehicle.outstationRate}</td>
                        <td className="px-5 py-3 text-white/70">{vehicle.localRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-white/45">Rates include fuel, driver and AC. Tolls, parking, state permits and the night driver allowance are extra. A tempo traveller costs the same for a one-way drop as for a round trip.</p>
            </div>
          )}
        </Section>

        {/* -------------------------------------------------------- quote form */}
        <Section tone="muted">
          <div className="mx-auto max-w-md">
            <div className="mb-4 text-center">
              <h2 className="font-display-serif text-2xl font-bold">Get a Quick Quote in 2 Min</h2>
              <p className="mt-1 text-xs text-white/55">Reply on WhatsApp in ~2 min · No spam · Free quote</p>
            </div>
            <QuickEnquiryForm fromCity={origin} toCity={displayDestination} pageType="route" />
          </div>
        </Section>

        {/* ------------------------------------------------------ quick answer */}
        <Section>
          <h2 className="font-display-serif text-3xl font-bold tracking-tight sm:text-4xl">How much does a tempo traveller from {origin} to {displayDestination} cost?</h2>
          <div className="mt-6">
            <QuickAnswer
              tone="dark"
              answer={`${origin} to ${displayDestination} tempo traveller hire is charged per kilometre by seater: ${seaterRateSentence}${routeDistance ? `, over roughly ${routeDistance}` : ''}${routeDuration ? ` and about ${routeDuration} of driving` : ''}. A tempo traveller costs the same for a one-way drop as for a round trip, because the vehicle has to return to base either way — there is no one-way discount on tempo. Every tempo is AC with pushback seats, a music system and charging points, and the rate covers fuel and driver; tolls, parking, state permits and the night driver allowance are billed extra.`}
              facts={[{ label: 'Distance', value: routeDistance }, { label: 'Drive time', value: routeDuration }, { label: `From (${firstSeats} seater)`, value: lowestRate }, { label: 'Seating', value: `${firstSeats} to ${lastSeats} seats` }].filter((f) => realValue(f.value))}
            />
          </div>
        </Section>

        {/* --------------------------------------------------------- journey */}
        <Section tone="muted" id="journey">
          <Heading kicker="Journey details" title={`${origin} to ${displayDestination} road trip guide`} desc={`Everything you need to know about the ${origin} to ${destination} route by tempo traveller — distance, drive time, stops and booking.`} />
          <dl className={`mt-10 grid grid-cols-2 gap-3 md:gap-4 ${{ 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5' }[journeyStats.length] || 'md:grid-cols-3'}`}>
            {journeyStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-inset ring-white/10">
                <span className="inline-flex rounded-xl bg-amber-400/15 p-2.5 text-amber-300 ring-1 ring-amber-400/25"><stat.icon className="h-5 w-5" aria-hidden="true" /></span>
                <dt className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">{stat.label}</dt>
                <dd className="font-display-serif mt-1 text-base font-bold leading-tight sm:text-lg">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {routeDescription ? (
              <>
                <Tile>
                  <h3 className="font-display-serif flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-amber-400/15 p-2 text-amber-300 ring-1 ring-amber-400/25"><MapPinned className="h-5 w-5" aria-hidden="true" /></span>Route Overview</h3>
                  <p className="mt-4 text-base leading-relaxed text-white/65">{routeDescription.highlights}</p>
                  {routeDescription.roadConditions && (
                    <div className="mt-6 rounded-xl bg-white/[0.04] p-4 ring-1 ring-inset ring-white/10">
                      <p className="mb-1 flex items-center gap-2 text-sm font-bold"><RouteIcon className="h-4 w-4 text-amber-400" aria-hidden="true" />Road Conditions</p>
                      <p className="text-sm text-white/65">{routeDescription.roadConditions}</p>
                    </div>
                  )}
                </Tile>
                {/* The stops stepper only where the description lists stops; phase 15 entries built from the corridor records carry an empty array when the record names none. */}
                {Array.isArray(routeDescription.stops) && routeDescription.stops.length > 0 && (
                  <Tile>
                  <h3 className="font-display-serif flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-amber-400/15 p-2 text-amber-300 ring-1 ring-amber-400/25"><MapPin className="h-5 w-5" aria-hidden="true" /></span>Popular Stops En-Route</h3>
                  <ol className="relative mt-6 space-y-3">
                    <span className="absolute bottom-5 left-[15px] top-5 w-0.5 border-l-2 border-dashed border-white/20" aria-hidden="true" />
                    {routeDescription.stops.map((stop, index) => {
                      const isFirst = index === 0;
                      const isLast = index === routeDescription.stops.length - 1;
                      return (
                        <li key={index} className="relative pl-12">
                          <span className={`absolute left-0 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${isFirst || isLast ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-[#070B16]' : 'bg-[#0B1224] text-white ring-1 ring-white/15'}`}>{index + 1}</span>
                          <div className="rounded-xl bg-white/[0.04] px-4 py-3 ring-1 ring-inset ring-white/10">
                            <p className="font-semibold">{stop}</p>
                            {(isFirst || isLast) && <p className="mt-0.5 text-xs text-white/45">{isLast ? 'Final destination' : 'Departure point'}</p>}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  </Tile>
                )}
              </>
            ) : (
              <Tile className="lg:col-span-2">
                <h3 className="font-display-serif flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-amber-400/15 p-2 text-amber-300 ring-1 ring-amber-400/25"><MapPinned className="h-5 w-5" aria-hidden="true" /></span>{origin} → {displayDestination} by tempo traveller</h3>
                <p className="mt-4 text-base leading-relaxed text-white/65">Travel together in one AC tempo traveller from {origin} to {displayDestination} — pushback seats, music system, charging points and space for everyone’s luggage. Your driver handles the highway, the halts and the parking while the whole group rides in one vehicle.</p>
              </Tile>
            )}

            <div className="rounded-[2rem] bg-gradient-to-b from-amber-400/15 to-white/[0.02] p-6 ring-1 ring-inset ring-amber-400/25 md:p-8">
              <h3 className="font-display-serif flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 p-2 text-[#070B16]"><Zap className="h-5 w-5" aria-hidden="true" /></span>Get Instant Quote</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">Book your {origin} to {destination} tempo traveller now. Our team is available 24/7 for instant confirmation.</p>
              <div className="mt-5 rounded-xl bg-[#070B16]/60 p-5 ring-1 ring-inset ring-white/10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">Starting from</p>
                <p className="mt-1 flex items-end gap-1.5"><span className="font-display-serif bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-4xl font-bold tabular-nums text-transparent sm:text-5xl">{lowestRate.replace('/km', '')}</span><span className="mb-1.5 text-sm text-white/55">/km</span></p>
                <p className="mt-2 text-xs font-semibold text-white/55">{TRUST_ROW}</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-white/75">
                  <li className="rounded-full border border-white/20 px-3 py-1">✓ All Inclusive</li>
                  <li className="rounded-full border border-white/20 px-3 py-1">✓ No Hidden Charges</li>
                </ul>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <a href={wa(heroWhatsApp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#070B16] shadow-lg transition-transform hover:-translate-y-0.5"><WhatsAppIcon className="h-4 w-4" aria-hidden="true" />WhatsApp Booking</a>
                <a href="tel:+917668570551" data-keep-call className="inline-flex items-center justify-center gap-2 rounded-full bg-[#070B16] px-5 py-3 text-sm font-bold text-white ring-1 ring-white/15 transition-colors hover:bg-[#0B1224]"><Phone className="h-4 w-4" aria-hidden="true" />Call: +91-7668570551</a>
              </div>
            </div>
          </div>
        </Section>

        <GroupVehicleProfileSection profile={vehicleProfile} label="Tempo Traveller" place={`${origin} to ${destination}`} tone="dark" />
        <CorridorNotesSection notes={corridorNotes} origin={origin} destination={destination} tone="dark" />
        <OtherVehicleStrip slug={routeSlug} current="tempo-traveller" place="route" tone="dark" />

        {/* ---------------------------------------------------- direct answer */}
        <Section>
          <div className="direct-answer rounded-[2rem] bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25 md:p-8" data-snippet-type="direct-answer">
            <h2 className="font-display-serif text-2xl font-bold md:text-3xl">How much is a {origin} to {destination} tempo traveller in 2026?</h2>
            <dl className="key-info mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[{ label: 'Distance', value: routeDistance }, { label: 'Duration', value: routeDuration }, { label: 'Starting Rate', value: lowestRate }, { label: 'Capacity', value: `${firstSeats}-${lastSeats} Seat` }].filter((f) => realValue(f.value)).map((f) => (
                <div key={f.label} className="rounded-xl bg-[#070B16]/60 p-4 text-center ring-1 ring-inset ring-white/10">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">{f.label}</dt>
                  <dd className="font-display-serif mt-1 text-lg font-bold tabular-nums">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="faq-answer speakable-lead mt-5 text-base leading-relaxed text-white/75 md:text-lg">
              Tempo traveller hire from <strong className="text-white">{origin} to {destination}</strong> starts at <strong className="text-white">{lowestRate}</strong> for a {firstSeats} seater AC tempo.
              {routeDistance && ` The route covers approximately ${routeDistance}`}{routeDuration && ` and takes around ${routeDuration}`}.
              Rates are per kilometre and set by seater — <strong className="text-white">{seaterList}</strong> — and a one-way drop is billed at the
              same rate as a round trip. Every tempo has pushback seats, AC, a music system, charging points and ample
              luggage space. Perfect for family trips, pilgrimages, wedding groups and corporate outings.
              Book by calling <strong className="text-white">+91-7668570551</strong> or WhatsApp.
              {' '}Rated {VERIFIED.ratingValue} on {VERIFIED.source} from {VERIFIED.reviewCount} reviews.
            </p>
            {uniqueIntro && <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">{uniqueIntro}</p>}
          </div>
        </Section>

        {/* ---------------------------------------------------------- why us */}
        <Section tone="muted">
          <Heading kicker="Why Triveni Cabs™" title={`Why book a ${origin} to ${displayDestination} tempo traveller with us?`} desc={`Best tempo traveller service for ${origin} to ${destination} — safe drivers, GPS tracking, 24/7 support, transparent pricing.`} />
          <div className="mt-10"><TrustTiles items={[
            [Shield, 'Safe & Secure', 'GPS tracked vehicles with verified drivers, valid insurance & 24/7 monitoring'],
            [CreditCard, 'Transparent Pricing', 'No hidden charges, fixed rates, multiple payment options available'],
            [Car, 'Premium Fleet', 'Well-maintained AC tempo travellers with pushback seats & music system'],
            [Headphones, '24/7 Support', 'Round-the-clock customer support via call & WhatsApp'],
          ]} /></div>
        </Section>

        {/* ------------------------------------------------------- amenities */}
        <Section>
          <Heading kicker="On board" title={`What amenities does the ${origin} to ${displayDestination} tempo include?`} desc={`AC tempo traveller with pushback seats, music system, GPS tracking and charging points for the ${origin} to ${destination} journey.`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Comfort Features', icon: Crown, items: ['Pushback Recliner Seats', 'Individual AC Vents', 'LED Reading Lights', 'Premium Interiors', 'Ample Legroom'] },
              { title: 'Safety Equipment', icon: ShieldCheck, items: ['GPS Live Tracking', 'First Aid Kit', 'Fire Extinguisher', 'Valid Insurance', 'Emergency Contacts'] },
              { title: 'Entertainment & More', icon: Play, items: ['Music System', 'USB Charging Points', 'Bluetooth Connectivity', 'Large Luggage Space', 'Curtains for Privacy'] },
            ].map((category) => (
              <Tile key={category.title} as="li">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><category.icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="font-display-serif mt-5 text-xl font-bold">{category.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {category.items.map((item) => <li key={item} className="flex items-center gap-2.5 text-[15px] text-white/75"><CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />{item}</li>)}
                </ul>
              </Tile>
            ))}
          </ul>
        </Section>

        {/* -------------------------------------------------------------- FAQ */}
        <div id="faq"><FaqGrid kicker="Frequently asked" title={`Questions about the ${origin} to ${displayDestination} tempo traveller`} faqs={faqItems} /></div>

        {/* ----------------------------------------------------- attractions */}
        {destinationAttractions.length > 0 && (
          <Section id="attractions">
            <Heading kicker={`Explore ${destination}`} title={`${destination} tourist attractions by tempo traveller`} desc={`Top places to visit in ${destination} during your ${origin} to ${destination} tempo traveller trip.`} />
            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {destinationAttractions.slice(0, 6).map((attraction) => (
                <Tile key={attraction.name} as="li">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display-serif text-xl font-bold">{attraction.name}</h3>
                    {attraction.type && <span className="shrink-0 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-400/25">{attraction.type}</span>}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-white/65">{attraction.description}</p>
                  {attraction.highlights?.length > 0 && <ul className="mt-3 flex flex-wrap gap-2">{attraction.highlights.slice(0, 2).map((h) => <li key={h} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">{h}</li>)}</ul>}
                </Tile>
              ))}
            </ul>
            <div className="mt-8">
              <Link href={`/tourist-attractions/${slugOf(destination)}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-amber-400/40 hover:text-amber-200"><Compass className="h-4 w-4" aria-hidden="true" />View All {destination} Attractions<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </Section>
        )}

        {/* --------------------------------------------------------- pictures */}
        {gallery.length > 0 && (
          <Section tone="muted">
            <Heading kicker="In pictures" title={`${galleryPlace}, where this road ends`} desc="Photographs from the site's own bank." />
            <div className="mt-10"><Gallery items={gallery} /></div>
          </Section>
        )}

        {/* -------------------------------------------------- popular routes */}
        <Section id="more-routes">
          <Heading kicker="Keep exploring" title={`More tempo traveller routes from ${origin}`} desc={`Book tempo traveller from ${origin} to Manali, Shimla, Jaipur, Haridwar and more destinations.`} />
          {popularRoutes.length > 0 && <div className="mt-10"><DestinationCards origin={origin} routes={popularRoutes.map((r) => ({ name: r.to, type: r.type, href: `/tempo-traveller/${slugOf(origin)}-to-${slugOf(r.to)}` }))} /></div>}
          <div className="mt-8">
            <Link href="/tempo-traveller" className="inline-flex items-center gap-2 font-semibold text-white/85 underline-offset-4 hover:text-amber-200 hover:underline"><RouteIcon className="h-5 w-5" aria-hidden="true" />View All Tempo Traveller Routes<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </div>
        </Section>

        {/* --------------------------------------------------------- closing */}
        <CtaBand title={`Book ${origin} to ${displayDestination} Tempo Traveller`} lede={`Call now to book ${origin} to ${destination} tempo traveller at best price — 12, 17, 20, 26 seater AC available! ${TRUST_ROW}`} waText={`Hi, I want to book tempo traveller from ${origin} to ${destination}. Please share rates.`} secondary={{ href: '#seater', label: 'Pick a seater' }} />

        {corridorLinks.length > 0 && (
          <Section>
            <CorridorLinks links={corridorLinks} fromLabel={origin} toLabel={destination} theme="dark" />
          </Section>
        )}

        {/* ------------------------------------------- related routes, same origin */}
        {relatedRoutes && relatedRoutes.length > 0 && (
          <Section tone="muted">
            <Heading title={`Groups from ${origin} also book these`} desc={`Related routes for the same vehicle, from ${origin}`} />
            <div className="mt-10"><DestinationCards origin={origin} routes={relatedRoutes.map((r) => ({ name: r.name, href: `/tempo-traveller/${r.slug}`, meta: `${r.type} • Tempo Traveller from ${rateText('deluxe', 9)}` }))} cols="sm:grid-cols-2 lg:grid-cols-3" /></div>
            <div className="mt-6">
              {/* Origins without a city page (Bharatpur, Bodhgaya) show no city link. */}
              {routeExists(`/tempo-traveller/${slugOf(origin)}`) && (
                <Link href={`/tempo-traveller/${slugOf(origin)}`} className="inline-flex items-center gap-2 font-semibold text-white/85 underline-offset-4 hover:text-amber-200 hover:underline">View all routes from {origin}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              )}
            </div>
          </Section>
        )}

        {/* ------------------------------------------------- other ways to travel */}
        <Section>
          <Heading title={`What are other ways to travel from ${origin} to ${displayDestination}?`} />
          <div className="mt-10"><LinkCards items={[
            { href: `/bus-routes/${slugOf(origin)}-to-${slugOf(destination)}`, title: `${origin} to ${displayDestination} Bus`, meta: '22-56 seater coaches for larger groups' },
            { href: canonicalLink(`/one-way-cab/${slugOf(origin)}-to-${slugOf(destination)}`), title: `${origin} to ${displayDestination} Cab`, meta: `Sedan & SUV from ₹${PER_KM.sedan}/km one-way` },
            ...(hasTouristSpots ? [{ href: `/tourist-attractions/${slugOf(destination)}`, title: `${displayDestination} Tourist Spots`, meta: 'Top sightseeing places & attractions' }] : []),
            { href: '/sightseeing', title: 'Sightseeing Tours', meta: 'Full-day guided sightseeing packages' },
          ].filter((l) => routeExists(l.href))} /></div>
        </Section>

        {/* ------------------------------------------------------ long copy */}
        <Section tone="muted">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display-serif text-2xl font-bold sm:text-3xl">{origin} to {displayDestination} Tempo Traveller — Book AC 12–26 Seater with Driver</h2>
            <p className="mt-5 text-base leading-relaxed text-white/70">
              Book a comfortable AC tempo traveller from {origin} to {displayDestination} with Triveni Cabs™. We offer 12-seater,
              17-seater, 20-seater, and 26-seater Maharaja tempo travellers with professional drivers, GPS tracking, pushback
              recliner seats, music system, and charging points. Our rates start at just <strong className="text-white">{rateText('deluxe', 12)}</strong> for a 12-seater —
              making group travel affordable and comfortable.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Whether you are travelling with family, friends, a corporate team, or for a wedding — our {origin} to {displayDestination} tempo
              traveller service is available 24/7 with instant booking confirmation. All prices include fuel, driver charges, and
              vehicle costs. Only toll and state tax are extra. We provide both one-way drop and round-trip packages.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Triveni Cabs™ is rated {VERIFIED.ratingValue} on {VERIFIED.source} from {VERIFIED.reviewCount} reviews. Our drivers have 5+ years of
              commercial driving experience with police verification and valid licences. Browse our full{' '}
              <Link href="/tempo-traveller" className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">tempo traveller fleet and routes</Link>,
              compare <Link href="/pricing" className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">vehicle pricing</Link>, or{' '}
              <a href="tel:+917668570551" data-keep-call className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">call 7668570551</a> for an instant quote.
            </p>
          </div>
        </Section>

        {/* ------------------------------------------- by the numbers + calculator */}
        <Section>
          <div className="grid gap-6 lg:grid-cols-5 lg:gap-10">
            <div className="lg:col-span-3">
              <Heading title={`The ${origin} to ${displayDestination} tempo traveller by the numbers`} desc="Per-km rates by seater size, distance, and approximate drive time, from the published rate card and the route record." />
              {numberStats.length > 0 && (
                <dl className="mt-10 grid grid-cols-2 gap-4">
                  {numberStats.map((s) => (
                    <Tile key={s.label}>
                      <dd className="font-display-serif bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-3xl font-bold tabular-nums text-transparent">{s.prefix || ''}{Number.isInteger(s.value) ? s.value.toLocaleString('en-IN') : s.value}{s.suffix || ''}</dd>
                      <dt className="mt-1 text-sm font-semibold text-white/70">{s.label}{s.sublabel ? <span className="font-normal text-white/45"> · {s.sublabel}</span> : null}</dt>
                    </Tile>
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
          <Section tone="muted">
            <div className="mx-auto max-w-4xl"><ExpertQuote quote={founderQuote.quote} authorName={founderQuote.author} authorTitle={founderQuote.title} authorOrg={founderQuote.org} tone="dark" /></div>
          </Section>
        )}

        <Section>
          <div className="mx-auto max-w-4xl">
            <Heading kicker="Tempo Q&A" title={`More about hiring a tempo traveller from ${origin} to ${displayDestination}`} />
            <div className="mt-10"><LongTailFAQ faqs={longTailFaqs} tone="dark" /></div>
          </div>
        </Section>

        {citations.length > 0 && (
          <Section tone="muted">
            <div className="mx-auto max-w-4xl"><OutboundCitations sources={citations} tone="dark" heading="Verified against these sources" /></div>
          </Section>
        )}

        {path && <AdventureActivities path={path} tone="dark" />}

        {(moneyLinks.length > 0 || blogLinks.length > 0) && (
          <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
            {moneyLinks.length > 0 && <RelatedLinks heading={`Popular in ${origin}`} links={moneyLinks} ariaLabel={`Popular ${origin} services`} tone="dark" />}
            {blogLinks.length > 0 && <RelatedLinks heading="Trip guides & tips" links={blogLinks} ariaLabel={`${origin} to ${displayDestination} travel guides`} tone="dark" />}
          </div>
        )}
      </article>
    </Shell>
  );
}
