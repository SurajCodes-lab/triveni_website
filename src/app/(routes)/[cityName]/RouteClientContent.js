'use client';

// ============================================================================
// RouteClientContent — Ultra-Premium v2 uplift (Aug 2026)
// Covers ~400 pages: city hubs (/delhi) and x-to-y routes (/delhi-to-agra).
// v2 idiom: cinematic visible destination-photo hero, serif display headlines
// with gold-foil accent word, glass panels, dark↔warm-light section rhythm,
// gold lane motif, TrustSeal emblem, sheen gold CTAs with black text.
// No framer-motion — CSS-only transitions (INP-friendly). 360px-first.
// All AEO/speakable markup, FAQs, links and data-driven content preserved.
// ============================================================================

import { cancellationShort } from '@/lib/seo/cancellation-policy';
import React, { useState, useMemo, useCallback } from "react";
import { openWhatsApp } from '@/utilis/whatsapp';
import SeasonalCorridorCallout from '@/components/seasonal/SeasonalCorridorCallout';
import { getRegionTheme } from '@/utilis/regionThemes';
import RegionNotesStrip from '@/components/seo/RegionNotesStrip';
import RoadParagraph from '@/components/seo/RoadParagraph';
import Link from '@/components/ui/JourneyLink';
import Image from "next/image";
// Centralized icon imports for better bundle optimization
import {
  Phone, MapPin, Car, ChevronRight, Users, ArrowRight, Clock,
  Star, Shield, CheckCircle, Navigation, CreditCard, Headphones,
  Award, Sparkles, Route, Fuel, Zap, Gift, Bus,
  BadgeCheck, Snowflake, CircleDot, ShieldCheck
} from "@/components/ui/icons";
import { WhatsAppIcon as BsWhatsapp } from "@/components/ui/icons";
import { phoneNumber } from '@/utilis/contact';
// officeLocations and cityLocalInfo are NOT imported here. Between them they
// are ~51 KB of lookup tables covering every city, and this client component
// renders on 322 route pages to show one entry from each. Both lookups now
// happen on the server and arrive as props.
import OfficeLocations from "@/components/cities/OfficeLocations";
import dynamic from 'next/dynamic';

// Dynamically import FareCalculator (client-only, below fold)
const FareCalculator = dynamic(() => import('@/components/calculator/FareCalculator'), { ssr: false });
import CityRouteVehicles from '@/components/cityroute/CityRouteVehicles';
import RouteLine from '@/components/ui/RouteLine';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { generateUniqueIntro } from '@/utilis/uniqueIntroGenerator';
import { getCityImage, heroBlurDataURL } from '@/utilis/imageUtils';

// SEO Components
import QuickAnswer from '@/components/seo/QuickAnswer';
import { canonicalClientHref } from '@/lib/seo/client-route-exists';
import { groupDigits } from '@/utilis/pricing';
// relatedContent, relatedRoutes and serviceCrossLinks arrive as props now,
// computed on the server. Importing linkingHelper here pulled sightseeingData.js
// (1.3 MB) into the browser bundle for every one of these 322 pages.

// Vehicle image mapping
const vehicleImageMap = {
  'Sedan': '/images/car/swift_dzire.jpg',
  'SUV Ertiga': '/images/car/ertiga.jpg',
  'SUV Innova': '/images/car/innova_crysta.jpg',
  '12 Seater Tempo': '/images/tempo/12_seater.jpg',
  '16 Seater Tempo': '/images/tempo/16_seater.jpg',
  '17 Seater Tempo': '/images/tempo/17_seater.jpg',
  '20 Seater Tempo': '/images/tempo/20_seater.jpg',
  '26 Seater Maharaja': '/images/tempo/26_seater.jpg',
  'Tempo Traveller': '/images/tempo/17_seater.jpg',
  '22 Seater Mini Bus': '/images/bus/22_SEATER_BUS.jpg',
  '25 Seater Mini Bus': '/images/bus/25_SEATER_BUS.jpg',
  '27 Seater Coach': '/images/bus/27_SEATER_BUS.jpg',
  '35 Seater Coach': '/images/bus/35_SEATER_BUS.jpg',
  '41 Seater Bus': '/images/bus/41_SEATER_BUS.jpg',
  '45 Seater Luxury Bus': '/images/bus/45_SEATER_BUS.jpg',
  '52 Seater Bus': '/images/bus/49_SEATER_BUS.jpg',
  '56 Seater Volvo Bus': '/images/bus/56_SEATER_BUS.jpg'
};

const vehicleCapacityMap = {
  'Sedan': { seats: '4', bags: '2', icon: Car, type: 'car' },
  'SUV Ertiga': { seats: '6', bags: '3', icon: Car, type: 'car' },
  'SUV Innova': { seats: '7', bags: '4', icon: Car, type: 'car' },
  '12 Seater Tempo': { seats: '12', bags: '12', icon: Users, type: 'tempo' },
  '16 Seater Tempo': { seats: '16', bags: '16', icon: Users, type: 'tempo' },
  '17 Seater Tempo': { seats: '17', bags: '17', icon: Users, type: 'tempo' },
  '20 Seater Tempo': { seats: '20', bags: '20', icon: Users, type: 'tempo' },
  '26 Seater Maharaja': { seats: '26', bags: '26', icon: Users, type: 'tempo' },
  'Tempo Traveller': { seats: '17', bags: '17', icon: Users, type: 'tempo' },
  '22 Seater Mini Bus': { seats: '22', bags: '22', icon: Bus, type: 'bus' },
  '25 Seater Mini Bus': { seats: '25', bags: '25', icon: Bus, type: 'bus' },
  '27 Seater Coach': { seats: '27', bags: '27', icon: Bus, type: 'bus' },
  '35 Seater Coach': { seats: '35', bags: '35', icon: Bus, type: 'bus' },
  '41 Seater Bus': { seats: '41', bags: '41', icon: Bus, type: 'bus' },
  '45 Seater Luxury Bus': { seats: '45', bags: '45', icon: Bus, type: 'bus' },
  '52 Seater Bus': { seats: '52', bags: '52', icon: Bus, type: 'bus' },
  '56 Seater Volvo Bus': { seats: '56', bags: '56', icon: Bus, type: 'bus' }
};

// Honest photo for any fare-row vehicle: exact map hit first, then derived.
// Week 56: "a Agra" and "a Udaipur" were rendering in headings. The article
// has to follow the word it precedes.
const article = (word) => (/^[aeiou]/i.test(String(word || '').trim()) ? 'an' : 'a');

function getFareVehicleImage(name) {
  if (vehicleImageMap[name]) return vehicleImageMap[name];
  const n = String(name || '').toLowerCase();
  const seatMatch = n.match(/(\d+)\s*seater/);
  if (seatMatch && ['12', '16', '17', '20', '26'].includes(seatMatch[1]) && !n.includes('bus') && !n.includes('coach')) {
    return `/images/tempo/${seatMatch[1]}_seater.jpg`;
  }
  if (n.includes('ertiga')) return '/images/car/ertiga.jpg';
  if (n.includes('innova') || n.includes('suv')) return '/images/car/innova_crysta.jpg';
  if (n.includes('bus') || n.includes('coach')) return '/images/bus/45_SEATER_BUS.jpg';
  if (n.includes('tempo') || n.includes('maharaja') || n.includes('traveller')) return '/images/tempo/17_seater.jpg';
  return '/images/car/swift_dzire.jpg';
}

// A city name put straight into an href produces "/jim corbett", which is not a
// page. Both /jim-corbett and /mount-abu exist and were unreachable through these
// links; the server log shows the malformed versions being requested and 404ing.
function citySlug(name) {
  return String(name || '').trim().toLowerCase().replace(/\s+/g, '-');
}

function createRouteSlug(cityName, destination) {
  if (!cityName || !destination) return '';
  return `${cityName.toLowerCase().replace(/\s+/g, '-')}-to-${destination.toLowerCase().replace(/\s+/g, '-')}`;
}

// Gold lane divider — the v2 route motif under section headings.
function LaneDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <span className="h-[2px] w-14 route-dashed text-amber-400/70" />
      <CircleDot className="h-3.5 w-3.5 text-amber-400" />
      <span className="h-[2px] w-14 route-dashed text-amber-400/70" />
    </div>
  );
}

// TrustSeal emblem — compact circular brand seal.
function TrustSeal({ tone = 'dark' }) {
  const isDark = tone === 'dark';
  return (
    <div className="flex items-center gap-3">
      <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${isDark ? 'border border-amber-400/50 bg-amber-400/10' : 'border border-amber-500/40 bg-amber-400/10'}`}>
        <div className="absolute inset-1 rounded-full border border-dashed border-amber-400/40" aria-hidden="true" />
        <Award className={`h-6 w-6 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
      </div>
      <div className="min-w-0">
        <p className={`text-[0.65rem] font-black uppercase tracking-[0.22em] ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>Triveni TrustSeal</p>
        <p className={`text-xs font-semibold ${isDark ? 'text-white/70' : 'text-slate-600'}`}>4.9★ · Verified drivers · Since 2015</p>
      </div>
    </div>
  );
}

export default function RouteClientContent({
  sightseeingHref,
  cityName,
  formattedCityName,
  destination,
  formattedDestination,
  estimatedDistance,
  estimatedTime,
  route,
  routes,
  vehiclesServices, relatedContent = [], relatedRoutes = [], serviceCrossLinks = [],
  destinationInfo = null, routeOffices = [], seasonalCallout = null, roadParagraph = null, planningGuide = null, stopLinks, officeAndRelated = null, travelGuidesAndPopular = null, whyChooseRouteInfoHighlights = null, thingsToDo = null, fareChart = null,}) {
  const [tripType, setTripType] = useState('oneWay');
  // Regional design system for this destination (palette, motif, driving notes).
  const region = getRegionTheme(formattedDestination || destination);
  // Phase 3: unique, entity-rich, slug-seeded intro so each city-route page reads differently.
  const uniqueIntro = generateUniqueIntro({
    origin: formattedCityName || cityName,
    destination: formattedDestination || destination,
    distance: (route && route.distance) || estimatedDistance,
    time: (route && route.time) || estimatedTime,
    highway: (route && (route.routeHighlights || route.highway)) || '',
    attractions: (route && (route.popularStops || route.attractions)) || [],
    vehicleType: 'AC sedan, SUV or tempo',
    slug: createRouteSlug(cityName, destination),
  });

  // routeOffices arrives as a prop. See the note on the imports above.

  const handleCallNow = useCallback(() => {
    window.location.href = `tel:+91${phoneNumber}`;
  }, []);

  const whatsappMessage = useMemo(
    () => `Hi, I want to book a ${tripType === 'roundTrip' ? 'round trip' : 'one-way'} cab from ${formattedCityName} to ${formattedDestination}. Please share pricing and availability.`,
    [formattedCityName, formattedDestination, tripType]
  );

  // Week 61: through the capture sheet (phone, optional name), then WhatsApp.
  const handleWhatsApp = useCallback(() => {
    openWhatsApp(whatsappMessage);
  }, [whatsappMessage]);

  // Vehicle-specific booking — richer lead than the generic route message.
  const handleVehicleBook = useCallback((v) => {
    const msg = `Hi, I want to book a ${v?.name || 'cab'} from ${formattedCityName} to ${formattedDestination} (${tripType === 'roundTrip' ? 'round trip' : 'one way'})${v?.price ? ` — ${v.price}` : ''}. Please share availability.`;
    openWhatsApp(msg);
  }, [formattedCityName, formattedDestination, tripType]);

  // Cinematic hero photo — destination first, origin as fallback.
  const heroImage = getCityImage(formattedDestination) || getCityImage(formattedCityName);

  // Helper to check if vehicle is a large vehicle (tempo/bus/coach/maharaja)
  const isLargeVehicle = (vehicleName) => {
    if (!vehicleName) return false;
    const name = vehicleName.toLowerCase();
    return name.includes('bus') ||
           name.includes('tempo') ||
           name.includes('coach') ||
           name.includes('maharaja') ||
           name.includes('seater');
  };

  // Helper to check if vehicle is a car (sedan/suv)
  const isCarVehicle = (vehicleName) => {
    if (!vehicleName) return false;
    const name = vehicleName.toLowerCase();
    return name.includes('sedan') || name.includes('suv') || name.includes('innova') || name.includes('ertiga');
  };

  // Filter vehicles based on trip type - only show cars for one-way
  const filteredVehicles = useMemo(() => {
    if (!route?.prices) return [];
    if (tripType === 'oneWay') {
      return route.prices.filter(p => p.vehicle && isCarVehicle(p.vehicle));
    }
    return route.prices;
  }, [route?.prices, tripType]);

  const tempoAndBusVehicles = useMemo(() => {
    if (!route?.prices) return [];
    return route.prices.filter(p => p.vehicle && isLargeVehicle(p.vehicle) && !isCarVehicle(p.vehicle));
  }, [route?.prices]);

  // Week 56: the group-travel notice and the fare-table footnote were each one
  // fixed sentence, carried word for word by 322 of the 402 corridor pages. Both
  // are now written from this corridor's own record: the group vehicles it
  // actually prices, its distance and drive time, and its own fares.
  const groupVehicleSentence = useMemo(() => {
    const names = tempoAndBusVehicles.map((v) => v.vehicle).filter(Boolean);
    if (!names.length) return '';
    const list = names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
    const leg = (route && route.distance) || estimatedDistance;
    const hours = (route && route.time) || estimatedTime;
    const where = `${formattedCityName || cityName} to ${formattedDestination || destination}`;
    const run = leg && hours ? `${where} is ${leg} each way, about ${hours} on the road. ` : `${where}. `;
    return `${run}For a group that means ${list} — one vehicle, one driver, and everyone arriving together instead of the party splitting across three cars.`;
  }, [tempoAndBusVehicles, route, estimatedDistance, estimatedTime, formattedCityName, cityName, formattedDestination, destination]);


  // Shape the priced vehicle list for the redesigned VehicleCard grid.
  // Product images render object-contain there, so nothing gets cropped.
  const displayVehicles = useMemo(() => {
    return filteredVehicles.map((v) => {
      const info = vehicleCapacityMap[v.vehicle] || {};
      const seatMatch = String(v.vehicle).match(/(\d+)\s*seater/i);
      return {
        name: v.vehicle,
        image: vehicleImageMap[v.vehicle] || '/images/car/swift_dzire.jpg',
        seats: info.seats || (seatMatch ? seatMatch[1] : '4'),
        price: tripType === 'oneWay' ? v.price : v.roundTrip,
      };
    });
  }, [filteredVehicles, tripType]);

  const startingPrice = useMemo(() => {
    if (!filteredVehicles.length) return "3,300";
    const prices = filteredVehicles.map(p => {
      const price = tripType === 'oneWay' ? p.price : p.roundTrip;
      return parseInt(price?.replace('₹', '').replace(',', '') || '0');
    });
    return Math.min(...prices).toLocaleString();
  }, [filteredVehicles, tripType]);

  // Stable, tripType-independent figures for the Quick Answer block so the
  // extractable text does not change when the visitor flips the trip toggle.
  const answerFares = useMemo(() => {
    const prices = route?.prices || [];
    const pick = (re) => prices.find((p) => p.vehicle && re.test(p.vehicle));
    const sedan = pick(/sedan/i);
    const suv = pick(/innova/i) || pick(/suv|ertiga/i);
    const tempo = prices.find((p) => p.vehicle && /tempo|seater/i.test(p.vehicle) && !isCarVehicle(p.vehicle));
    return {
      sedanOneWay: sedan?.price || null,
      sedanRoundTrip: sedan?.roundTrip || null,
      suvName: suv?.vehicle || null,
      suvOneWay: suv?.price || null,
      tempoName: tempo?.vehicle || null,
      tempoFare: tempo?.roundTrip || tempo?.price || null,
    };
  }, [route?.prices]);

  const fareNoteSentence = useMemo(() => {
    const where = `${formattedCityName || cityName} to ${formattedDestination || destination}`;
    const origin = formattedCityName || cityName;
    const parts = [];
    if (answerFares.sedanOneWay && answerFares.sedanRoundTrip) {
      parts.push(`A sedan on ${where} is ${answerFares.sedanOneWay} one way and ${answerFares.sedanRoundTrip} for the return journey.`);
    } else if (answerFares.sedanOneWay) {
      parts.push(`A sedan on ${where} is ${answerFares.sedanOneWay} one way.`);
    }
    if (answerFares.tempoName && answerFares.tempoFare) {
      parts.push(`The ${answerFares.tempoName} is ${answerFares.tempoFare} whichever way you book it, because a vehicle that size drives back to ${origin} empty if you do not travel back in it.`);
    } else {
      parts.push('Group vehicles cost the same one way as return, because the vehicle returns to base either way.');
    }
    return parts.join(' ');
  }, [answerFares, formattedCityName, cityName, formattedDestination, destination]);

  // Quick Answer facts — omit anything missing or placeholder so the fact strip
  // never shows "Contact Us" style values.
  const quickAnswerFacts = useMemo(() => ([
    { label: 'Distance', value: route.distance || estimatedDistance },
    { label: 'Drive time', value: route.time || estimatedTime },
    { label: 'Sedan one way', value: answerFares.sedanOneWay || `₹${groupDigits(startingPrice)}` },
    { label: 'Vehicles', value: '4 to 56 seats' },
  ].filter((f) => f.value && !/contact\s*us|on\s*request|n\/?a/i.test(String(f.value)))), [route.distance, route.time, estimatedDistance, estimatedTime, answerFares.sedanOneWay, startingPrice]);

  const faqs = [
    {
      // Week 49 gap fix: the plan's Workstream F asked for the FAQ question
      // closest to the page's main search to be phrased the way the export's
      // own queries read ("delhi to agra cab price", "chandigarh to kasauli
      // taxi fare") rather than in formal site copy ("What is the taxi fare
      // from..."). This corridor family covers both wordings, so the
      // question leads with the export's literal phrase and keeps the
      // grammatical question after it.
      //
      // The answer below also used to add a flat, made-up ₹600 to the sedan
      // figure for "the SUV rate", which matched neither the Ertiga (₹15/km)
      // nor the Innova (₹18/km) rate-card figure for any real corridor. It
      // now reads the same recomputed SUV/Innova fare the quick-answer strip
      // already uses. A missing SUV row requires a quote, not an invented fare.
      q: `${formattedCityName} to ${formattedDestination} cab price — what is the taxi fare?`,
      a: `The one-way sedan fare is ${answerFares.sedanOneWay || 'available on request'}. ${answerFares.suvOneWay ? `${answerFares.suvName || 'SUV'} rates start from ${answerFares.suvOneWay}.` : 'Contact us for the SUV fare and availability on this route.'} All prices include fuel, driver charges, and applicable taxes. Toll and parking charges are extra.`
    },
    {
      q: `How long does it take to travel from ${formattedCityName} to ${formattedDestination}?`,
      a: `The journey takes approximately ${route.time || estimatedTime}, covering a distance of ${route.distance || estimatedDistance}. Travel time may vary based on traffic, weather, and road conditions.`
    },
    {
      // Week 50 keyword separation. This page is the corridor's general booking
      // page and should own "<origin> to <destination> cab" and "taxi fare".
      // One-way and round-trip travel each have their own page, and this page
      // was answering both at a length that made the search engine prefer it
      // for all three searches — leaving the dedicated pages twenty places
      // below their siblings. The question stays, because people do ask it
      // here; the full treatment belongs to the page named after it, which the
      // corridor block below links to by name.
      q: `Is one-way cab available from ${formattedCityName} to ${formattedDestination}?`,
      a: `Yes. ${answerFares.sedanOneWay ? `A one-way sedan starts at ${answerFares.sedanOneWay}` : 'Contact us for the one-way sedan fare'} and no return fare is charged — you pay for the outward journey only. The vehicle-by-vehicle one-way fares and the drop-off terms are set out in full on the ${formattedCityName} to ${formattedDestination} one-way cab page.`
    },
    {
      q: `What vehicles are available for this route?`,
      // Week 56 on-page audit: this answer was byte-identical on 322 corridor
      // pages, in the visible text AND in the FAQPage structured data, so those
      // pages shipped the same structured answer to a question searchers ask.
      // Every value below is already rendered elsewhere on this page.
      a: [
        `${formattedCityName} to ${formattedDestination} is ${route.distance || estimatedDistance}, around ${route.time || estimatedTime} by road, so every vehicle in the fleet can run it.`,
        answerFares.sedanOneWay ? `A sedan is ${answerFares.sedanOneWay} one way and seats four.` : 'A sedan seats four.',
        answerFares.suvOneWay ? `${answerFares.suvName || 'An SUV'} is ${answerFares.suvOneWay} and seats six to seven, which is the usual choice when luggage or a hill road is involved.` : 'An SUV seats six to seven.',
        answerFares.tempoFare ? `${answerFares.tempoName || 'A tempo traveller'} is ${answerFares.tempoFare} for a group of twelve or more.` : 'A tempo traveller carries twelve to twenty-six.',
        'All of them are air conditioned and GPS tracked.',
      ].filter(Boolean).join(' ')
    },
    {
      q: `How do I book a cab from ${formattedCityName} to ${formattedDestination}?`,
      a: `Call ${phoneNumber} or send a WhatsApp message with your pickup point in ${formattedCityName}, the date and time, and how many are travelling. ${route.time || estimatedTime} of driving means an early start suits most ${formattedDestination} trips, so the pickup time is worth agreeing first. Driver and vehicle details are confirmed before pickup.`
    },
    {
      q: `What is included in the ${formattedCityName} to ${formattedDestination} fare?`,
      a: [
        answerFares.sedanOneWay
          ? `The ${answerFares.sedanOneWay} sedan fare covers the vehicle, the fuel for all ${route.distance || estimatedDistance}, the driver's allowance and the air conditioning.`
          : `The quoted fare covers the vehicle, the fuel for all ${route.distance || estimatedDistance}, the driver's allowance and the air conditioning.`,
        `Toll, parking and any state entry charge on the ${formattedCityName} to ${formattedDestination} road are billed at actuals rather than marked up, and a night allowance applies if the driver stays over.`,
        'The figure you are quoted does not move with traffic or demand.',
      ].join(' ')
    }
  ];

  // Get destination city info for "Things to Do" section
  // destinationInfo arrives as a prop. See the note on the imports above.

  return (
    <article className="min-h-screen bg-[#FAFAFA]" itemScope itemType="https://schema.org/TravelAction">

      {/* ==================== HERO — CINEMATIC DESTINATION PHOTO (v2) ==================== */}
      <div className="grain-overlay relative overflow-hidden bg-slate-950">
        {/* Destination photo backdrop — fixed container, scrim only where text sits */}
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={`${formattedDestination} — book a cab from ${formattedCityName} to ${formattedDestination}`}
            fill
            priority
            sizes="100vw"
            quality={80}
            placeholder="blur"
            blurDataURL={heroBlurDataURL}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 to-transparent" />
        </div>
        {/* soft top hairline in brand gold */}
        <div className={`absolute inset-x-0 top-0 z-20 h-[3px] ${region.laneStrip}`} />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            <li><Link href="/" className="text-white/60 hover:text-white transition-colors">Home</Link></li>
            <ChevronRight className="w-4 h-4 text-white/40" />
            <li><Link href={`/${citySlug(cityName)}`} className="text-white/60 hover:text-white transition-colors">{formattedCityName}</Link></li>
            <ChevronRight className="w-4 h-4 text-white/40" />
            <li className="min-w-0 break-words text-[#FACF2D] font-medium">{formattedDestination}</li>
          </ol>
        </nav>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Left: copy */}
            <div className="min-w-0">
              {/* region eyebrow — the page's regional identity, before anything generic */}
              <div className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] backdrop-blur-md ${region.chip}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${region.chipDot}`} aria-hidden="true" />
                {region.eyebrow}
              </div>
              {/* trust chip */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-xs text-white/80">
                <Star className="h-3.5 w-3.5 text-amber-400" fill="currentColor" />
                <span className="font-semibold">4.9</span>
                <span className="mx-1 h-3 w-px bg-white/20" />
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-white/60">Verified drivers</span>
              </div>

              {/* serif display headline with gold-foil destination */}
              <h1 className="speakable-headline font-serif text-balance text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {formattedCityName}{' '}
                {/* sr-only carries the word "to" so the heading text reads "Agra to
                    Ahmedabad" for a crawler. The arrow is decorative: it is drawn by a
                    CSS ::before pseudo-element so it is NOT part of the DOM text —
                    aria-hidden hides it from screen readers but not from Googlebot,
                    which was reading the heading as "Delhi to → Agra" (Week 47). */}
                <span className="sr-only"> to </span>{' '}
                <span className="mx-2 font-sans text-white/40 before:content-['→'] sm:mx-3" aria-hidden="true" />{' '}
                <span className="sr-only"> </span>{' '}
                <span className="text-gradient-gold">{formattedDestination}</span>{' '}
                <span className="mt-2 block font-sans text-lg font-bold text-white/75 sm:text-2xl">Taxi &amp; Cab Service</span>
              </h1>
              <p className={`mt-3 max-w-lg text-sm font-semibold sm:text-base ${region.accentText}`}>{region.tagline}</p>

              {/* route lane chip */}
              <div className="mt-5 max-w-md rounded-2xl glass-dark px-4 py-3">
                <RouteLine from={formattedCityName} to={formattedDestination} tone="dark" />
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/60">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" /> {route.distance || estimatedDistance}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-400" /> {route.time || estimatedTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-amber-400" /> 4–56 seats
                  </span>
                </div>
              </div>

              {/* CTAs — full width on mobile, compact on desktop */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="sheen glow-gold flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-black text-slate-900 transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto lg:py-2.5"
                >
                  <BsWhatsapp className="h-5 w-5" />
                  Book on WhatsApp
                </button>
                <a
                  href={`tel:+91${phoneNumber}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto lg:py-2.5"
                >
                  <Phone className="h-4 w-4" /> Call {phoneNumber}
                </a>
              </div>

              {/* TrustSeal emblem */}
              <div className="mt-6">
                <TrustSeal tone="dark" />
              </div>
            </div>

            {/* Right: glass price card */}
            <div className="relative">
              <div className="border-gradient-gold group relative overflow-hidden rounded-3xl glass-dark p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Fixed all-inclusive fare</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-5xl font-black text-white sm:text-6xl">₹{groupDigits(startingPrice)}</span>
                  <span className="mb-2 text-sm text-white/50">
                    /{tripType === 'roundTrip' ? 'round trip' : 'one way'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-white/50">Fuel · driver · GST included</p>

                {/* Trip toggle.
                    The track was bg-white/5 sitting on an already-dark hero, which
                    is barely a visible edge, and the selected half was painted by
                    swapping a background class instantly. Neither told you it was a
                    control you could slide, so it did not read as a switch at all.
                    Now the track has a real border, the selected half is a pill that
                    physically travels between the two halves, and each button
                    reports aria-pressed so it is announced as a toggle.
                    The pill is exactly one half wide and the track has no gap, so
                    translate-x-full lands it precisely on the other half. */}
                <div
                  role="group"
                  aria-label="Trip type"
                  className="relative mt-5 grid grid-cols-2 rounded-xl border border-white/20 bg-slate-900/50 p-1"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-amber-400 shadow-lg shadow-amber-500/30 transition-transform duration-300 ease-out ${
                      tripType === 'roundTrip' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  {[
                    { k: 'oneWay', label: 'One Way' },
                    { k: 'roundTrip', label: 'Round Trip' },
                  ].map((t) => (
                    <button
                      key={t.k}
                      type="button"
                      aria-pressed={tripType === t.k}
                      onClick={() => setTripType(t.k)}
                      className={`relative z-10 rounded-lg py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                        tripType === t.k ? 'text-slate-900' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-black text-slate-900 transition-colors hover:bg-amber-50"
                >
                  Get Instant Quote <ArrowRight className="h-4 w-4" />
                </button>

                {/* mini trust row */}
                <div className="mt-4 flex items-center justify-between text-[0.7rem] text-white/50">
                  <span>✓ No advance</span>
                  <span>✓ {cancellationShort()}</span>
                  <span>✓ 24×7</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges. Week 61: the second quote form that sat here is gone; the hero card's
            "Get Instant Quote" opens the capture sheet and then WhatsApp. */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-10">
            {[
              { icon: BadgeCheck, label: 'Verified Drivers' },
              { icon: Shield, label: 'GPS Tracking' },
              { icon: Award, label: 'Best Price' },
              { icon: Headphones, label: '24/7 Support' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/70">
                <item.icon className="w-5 h-5 text-[#FACF2D]" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== AEO QUICK ANSWER — above-the-fold extractable answer ==================== */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 pt-8">
        <div className="max-w-4xl mx-auto">
          <QuickAnswer
            tone="light"
            question={`How much is a cab from ${formattedCityName} to ${formattedDestination}?`}
            answer={`A ${formattedCityName} to ${formattedDestination} cab starts at ${answerFares.sedanOneWay || `₹${groupDigits(startingPrice)}`} one way in an AC sedan${answerFares.suvOneWay && answerFares.suvName ? `, and ${answerFares.suvOneWay} in a ${answerFares.suvName}` : ''}${answerFares.sedanRoundTrip ? `; the same sedan is ${answerFares.sedanRoundTrip} as a round trip with the driver waiting for you` : ''}. The road distance is about ${route.distance || estimatedDistance} and the drive takes around ${route.time || estimatedTime}.${answerFares.tempoFare && answerFares.tempoName ? ` Group travellers can book a ${answerFares.tempoName} from ${answerFares.tempoFare}.` : ''} Fares cover fuel, driver and GST; tolls, parking and state permits are charged as per actuals.`}
            facts={quickAnswerFacts}
          />
        </div>
      </section>

      {/* In-window festival / yatra call-out for this destination (server-resolved, null on most routes). */}
      <SeasonalCorridorCallout callout={seasonalCallout} />

      {/* Region-specific driving notes — palette and copy differ by destination region. */}
      <RegionNotesStrip theme={region} origin={formattedCityName} destination={formattedDestination} />

      {/* Week 48 A3: hand-written paragraph about the physical road (server-resolved, null when none exists). */}
      <RoadParagraph paragraph={roadParagraph} theme={region} />
      {planningGuide}

      {/* Trust Strip */}
      <div className="bg-white border-b border-gray-100 py-3 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 md:gap-10 text-sm text-gray-600 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> 4.9★ Google Rating
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="w-4 h-4 text-blue-500" /> Verified drivers
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Shield className="w-4 h-4 text-green-500" /> Since 2015
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-4 h-4 text-red-500" /> 50+ Cities
            </span>
          </div>
        </div>
      </div>

      {/* ==================== DIRECT ANSWER BOX (AEO/Featured Snippet Target) ==================== */}
      <section className="py-8 md:py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="direct-answer bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 md:p-8 border border-amber-200/60" data-snippet-type="direct-answer">
            <h2 className="font-serif text-2xl md:text-3xl font-black tracking-tight text-slate-900 mb-4">
              How much is {article(formattedCityName)} {formattedCityName} to {formattedDestination} taxi in 2026?
            </h2>
            {/* v2 stat tiles — gold icon chip + foil key figure */}
            <div className="key-info grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
              {[
                { icon: Navigation, label: 'Distance', value: route.distance || estimatedDistance },
                { icon: Clock, label: 'Duration', value: route.time || estimatedTime },
                { icon: CreditCard, label: 'Starting Fare', value: `₹${groupDigits(startingPrice)}` },
                { icon: Star, label: 'Rating', value: '4.9★' },
              ].map((tile, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-amber-100 shadow-sm">
                  <div className="mb-2 inline-flex rounded-xl bg-amber-400/15 p-2">
                    <tile.icon className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="text-[0.65rem] text-slate-500 uppercase tracking-wider font-bold mb-0.5">{tile.label}</p>
                  <p className="text-xl font-black text-gradient-gold">{tile.value}</p>
                </div>
              ))}
            </div>
            <p className="speakable-lead faq-answer text-slate-700 leading-relaxed text-base md:text-lg">
              The {formattedCityName} to {formattedDestination} taxi fare starts from <strong>₹{groupDigits(startingPrice)}</strong> for a sedan (one way).
              The road distance is approximately <strong>{route.distance || estimatedDistance}</strong> and the journey takes around <strong>{route.time || estimatedTime}</strong>.
              {route.routeHighlights ? ` The route goes ${route.routeHighlights.toLowerCase()}.` : ''}
              {route.bestTimeToTravel ? ` Best time to travel: ${route.bestTimeToTravel}.` : ''}
              Triveni Cabs™ offers AC sedan, SUV, tempo traveller, and bus options with verified professional drivers, GPS tracking, and 24/7 booking.
              Book by calling <strong>+91-7668570551</strong> or WhatsApp for instant confirmation.
            </p>
            {/* Week 49 (Workstream E): the at-a-glance rows a booking search wants,
                in the pattern the airport pages took in Week 48: distance, drive
                time, the fare per vehicle from the rate card, and the pickup. Every
                value is the page's own record; nothing is typed here. */}
            {(() => {
              const pick = (name) => (Array.isArray(route?.prices) ? route.prices.find((p) => p && p.vehicle === name) : null);
              const sedan = pick('Sedan'); const innova = pick('SUV Innova'); const tempo = pick('12 Seater Tempo');
              const rows = [
                ['Distance', route?.distance || estimatedDistance],
                ['Drive time', route?.time || estimatedTime],
                ['Sedan, one way', sedan?.price],
                ['Sedan, round trip', sedan?.roundTrip],
                ['Innova Crysta, one way', innova?.price],
                ['12-seater Tempo Traveller', tempo?.price],
                ['Pickup', `Anywhere in ${formattedCityName}, at your time`],
              ].filter(([, v]) => v);
              return rows.length >= 4 ? (
                <dl className="key-facts mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3" aria-label={`${formattedCityName} to ${formattedDestination} cab at a glance`}>
                  {rows.map(([k, v]) => (
                    <div key={k}><dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{k}</dt><dd className="text-sm font-bold text-slate-900">{v}</dd></div>
                  ))}
                </dl>
              ) : null;
            })()}
            {uniqueIntro && (
              <p className="mt-4 text-slate-600 leading-relaxed text-base md:text-lg">
                {uniqueIntro}
              </p>
            )}
          </div>

          {/* Route Tags — keyword signals */}
          {route.tags && route.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {route.tags.map((tag, i) => (
                <span key={i} className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-sm font-medium border border-slate-200">
                  {tag}
                </span>
              ))}
              <span className="bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-sm font-medium border border-amber-200">
                One Way Available
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium border border-green-200">
                24/7 Service
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ==================== VEHICLE SELECTION — AURORA REDESIGN ==================== */}
      <CityRouteVehicles
        from={formattedCityName}
        to={formattedDestination}
        vehicles={displayVehicles}
        tripType={tripType}
        onBook={handleVehicleBook}
      />

      {/* Group Travel Notice */}
      {tripType === 'oneWay' && tempoAndBusVehicles.length > 0 && (
        <section className="bg-aurora-light pb-14 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <Users className="h-5 w-5 text-amber-600" />
                    <h3 className="font-black text-slate-900">Travelling in a group?</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {groupVehicleSentence}
                  </p>
                </div>
                <button
                  onClick={() => setTripType('roundTrip')}
                  className="sheen shrink-0 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                >
                  View Group Vehicles
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {fareChart}


      {whyChooseRouteInfoHighlights}

      {/* ==================== DETAILED TRAVEL GUIDE (Unique Prose Content for SEO) ==================== */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-4xl font-black tracking-tight text-slate-900 mb-6">
            Complete guide — how to plan {article(formattedCityName)} {formattedCityName} to <span className="text-gradient-gold">{formattedDestination}</span> trip by cab
          </h2>
          <div className="prose prose-lg prose-slate max-w-none" data-snippet-type="travel-guide">
            <p>
              Planning a trip from {formattedCityName} to {formattedDestination}? The road journey covers approximately {route.distance || estimatedDistance} and
              takes around {route.time || estimatedTime} by cab. {route.routeHighlights ? `The route goes ${route.routeHighlights.toLowerCase()}, offering a comfortable and scenic drive.` : `The highway connecting these two cities is well-maintained, making it a comfortable drive.`}
            </p>

            <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Why Choose a Cab Over Bus or Train?</h3>
            <p>
              While buses and trains are available on the {formattedCityName} to {formattedDestination} route, a private cab offers unmatched flexibility.
              You can stop at {route.popularStops?.length > 0 ? route.popularStops.slice(0, 3).join(', ') : 'popular attractions'} along the way,
              travel at your own pace, and enjoy door-to-door pickup and drop. Families with children, senior citizens, and groups especially benefit
              from the comfort and convenience of a private taxi.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">{formattedCityName} to {formattedDestination} Cab Fare Breakdown</h3>
            <p>
              The {formattedCityName} to {formattedDestination} cab fare starts at ₹{groupDigits(startingPrice)} for an AC sedan (Swift Dzire / Toyota Etios).
              SUV options like Ertiga and Innova Crysta are available at slightly higher rates, ideal for families of 5-7 people.
              For larger groups, tempo travellers (12-26 seater) and buses (22-56 seater) offer cost-effective per-person pricing.
              All fares include fuel, driver charges, and applicable taxes. Toll and parking charges are extra and paid directly.
            </p>

            {route.bestTimeToTravel && (
              <>
                <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Best Time to Travel from {formattedCityName} to {formattedDestination}</h3>
                <p>
                  {route.bestTimeToTravel}. Starting early in the morning helps avoid traffic congestion near city exits and ensures a cooler,
                  more pleasant journey. If you are planning a round trip, we recommend an overnight stay at the destination to avoid driver fatigue
                  and make the most of your visit.
                </p>
              </>
            )}

            {route.localTip && (
              <>
                <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Insider Tips for This Route</h3>
                <p>
                  {route.localTip}. Our experienced drivers, many with over 10 years of driving on this route, can suggest the best food stops,
                  scenic viewpoints, and restroom facilities along the highway. Do not hesitate to ask your driver for recommendations—they know
                  the route inside out.
                </p>
              </>
            )}

            <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Booking Process</h3>
            <p>
              Booking your {formattedCityName} to {formattedDestination} cab with Triveni Cabs™ takes under 2 minutes. Call us at <strong>+91-7668570551</strong> or
              send a WhatsApp message with your travel date, pickup time, and number of passengers. We confirm your booking instantly with driver name,
              vehicle number, and phone number. No advance payment required—pay after your trip. Our drivers carry a 4.9-star Google rating.
            </p>
          </div>
        </div>
      </section>

      {thingsToDo}

      {/* ==================== FAQ SECTION ==================== */}
      {/* FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#FACF2D]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" aria-hidden="true" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 px-5 py-2.5 rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-700">Got Questions?</span>
            </div>
            <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Frequently asked <span className="text-gradient-gold">questions</span> about {formattedCityName} to {formattedDestination} cab
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Fare, booking &amp; travel info for {formattedCityName} to {formattedDestination} cab service
            </p>
            <LaneDivider className="mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, index) => (
              <div key={index} className="group h-full">
                <div className="relative bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl h-full">
                  {/* Gradient accent */}
                  <div className="h-1.5 bg-gradient-to-r from-[#FACF2D] via-amber-400 to-[#D4A017]" />

                  <div className="p-4 md:p-6">
                    {/* Question */}
                    <div className="flex items-start gap-3 md:gap-4 mb-4">
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-2xl bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-400/30">
                        <span className="text-base md:text-lg font-black text-slate-900">?</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base md:text-lg leading-snug pt-1 min-w-0">{faq.q}</h3>
                    </div>

                    {/* Answer */}
                    <div className="pl-0 md:pl-14">
                      <div className="bg-slate-50 rounded-2xl p-3 md:p-4 border border-slate-100">
                        <p className={`text-slate-600 leading-relaxed text-sm md:text-base${index === 0 ? ' speakable-faq-first' : ''}`}>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-slate-500 mb-4">Need more help with your {formattedCityName} to {formattedDestination} trip?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCallNow}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 lg:py-2.5 rounded-full font-bold transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Us Now
              </button>
              <button
                onClick={handleWhatsApp}
                className="sheen glow-gold inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 px-8 py-3.5 lg:py-2.5 rounded-full font-black transition-colors"
              >
                <BsWhatsapp className="w-5 h-5" />
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>


      {officeAndRelated}


      {/* ==================== FINAL CTA — DARK AURORA ==================== */}
      <section className="bg-aurora grain-overlay relative overflow-hidden py-16 md:py-24">
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
            Ready to book a <span className="text-gradient-gold">{formattedCityName} to {formattedDestination}</span> cab?
          </h2>
          <p className="text-white/70 text-lg mb-6 max-w-2xl mx-auto">
            Instant confirmation. AC vehicles. One way &amp; round trip. Best price guaranteed. 24/7 available.
          </p>
          <div className="mb-10 flex justify-center">
            <TrustSeal tone="dark" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleCallNow}
              className="sheen glow-gold w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-slate-900 px-10 py-4 lg:py-3 rounded-full font-black text-lg flex items-center justify-center gap-3 transition-colors active:scale-[0.98]"
            >
              <Phone className="w-6 h-6" />
              Call {phoneNumber}
            </button>

            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto border border-white/15 bg-white/5 hover:bg-white/10 text-white px-10 py-4 lg:py-3 rounded-full font-bold text-lg flex items-center justify-center gap-3 backdrop-blur-sm transition-colors active:scale-[0.98]"
            >
              <BsWhatsapp className="w-6 h-6" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* ==================== FARE CALCULATOR ==================== */}
      <div id="fare-calculator">
        <FareCalculator variant="full" defaultFrom={formattedCityName} defaultTo={formattedDestination} />
      </div>

      {/* FAQ & Popular Routes handled by inline sections above */}

      {travelGuidesAndPopular}

      {/* Global mobile sticky bar becomes price/route-aware (replaces the old custom bar) */}
      <SetStickyCta
        price={`₹${groupDigits(startingPrice)}`}
        label={`${formattedCityName} to ${formattedDestination} cab`}
        whatsappText={whatsappMessage}
      />

    </article>
  );
}
