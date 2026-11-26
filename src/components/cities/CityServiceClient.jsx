'use client';

import { useEffect, useMemo, useCallback, useState } from "react";
// Centralized icon imports for better bundle optimization
import {
  MapPin, Phone, Car, Clock, Shield, CheckCircle,
  Users, ChevronRight, Star, ArrowRight, Sparkles,
  CreditCard, Headphones, Award, Heart, Navigation,
  Bus, ChevronDown, Route, Fuel, Gift, BadgeCheck,
  Timer, Snowflake, Search, Filter, X, Play,
  Calendar, Sun, Thermometer, CloudSun
} from "@/components/ui/icons";
import Link from '@/components/ui/CanonicalLink';
import Image from "next/image";
import { WhatsAppIcon as BsWhatsapp } from '@/components/ui/icons';
import { phoneNumber } from '@/utilis/contact';
// bestTimeToVisitData is NOT imported here. It is a 69 KB seasonal table for
// every destination, and this component displays one city's row. The row is
// selected on the server and arrives as a prop.
import { motion } from "framer-motion";
import dynamic from 'next/dynamic';

// Dynamically import below-fold components
const FareCalculator = dynamic(() => import('@/components/calculator/FareCalculator'), { ssr: false });
const CityRoutes = dynamic(() => import("@/components/cities/CityRoutes"));
const CityLocalInfoSection = dynamic(() => import("@/components/cities/CityLocalInfoSection"));
const QuickEnquiryForm = dynamic(() => import('@/components/ui/QuickEnquiryForm'), { ssr: false });

// SEO Components
import { SEOBreadcrumb } from '@/components/seo/Breadcrumb';
import { FAQSection } from '@/components/seo/FAQSection';
import { CrossServiceLinks, NearbyDestinations, PopularRoutes } from '@/components/seo/RelatedContent';
import SocialProofStrip from '@/components/shared/SocialProofStrip';
import InclusionBadges from '@/components/shared/InclusionBadges';
// linkingHelper is NOT imported here. It pulls in sightseeingData.js (1.24 MB)
// and this is a client component, so the whole dataset shipped to the browser.
// These values are computed on the server and arrive as props.
import { trackWhatsAppClick, trackPhoneCall } from '@/utilis/analytics';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

// City data with images
const cityHeroData = {
  'Delhi': {
    image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    tagline: 'Gateway to North India',
    icon: '🏛️',
    gradient: 'from-blue-600 to-indigo-700',
    highlights: ['Agra', 'Jaipur', 'Manali', 'Shimla']
  },
  'Jaipur': {
    image: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg',
    tagline: 'The Pink City',
    icon: '🏰',
    gradient: 'from-pink-500 to-rose-600',
    highlights: ['Udaipur', 'Jodhpur', 'Delhi', 'Agra']
  },
  'Chandigarh': {
    image: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg',
    tagline: 'The City Beautiful',
    icon: '🌳',
    gradient: 'from-emerald-500 to-teal-600',
    highlights: ['Shimla', 'Manali', 'Kasol', 'Delhi']
  },
  'Agra': {
    image: '/images/sightseeing/Agra/Agra_Hero_section.jpg',
    tagline: 'Home of Taj Mahal',
    icon: '🕌',
    gradient: 'from-amber-500 to-orange-600',
    highlights: ['Delhi', 'Jaipur', 'Mathura', 'Vrindavan']
  },
  'Shimla': {
    image: '/images/sightseeing/Shimla/shimla_hero_section.jpg',
    tagline: 'Queen of Hills',
    icon: '🏔️',
    gradient: 'from-cyan-500 to-blue-600',
    highlights: ['Manali', 'Kufri', 'Chandigarh', 'Delhi']
  },
  'Dehradun': {
    image: '/images/chardham/chardham-dehradun-hero.webp',
    tagline: 'Gateway to Uttarakhand',
    icon: '🌲',
    gradient: 'from-green-500 to-emerald-600',
    highlights: ['Mussoorie', 'Rishikesh', 'Haridwar', 'Delhi']
  },
  'Rishikesh': {
    image: '/images/chardham/chardham-rishikesh-hero.webp',
    tagline: 'Yoga Capital of World',
    icon: '🧘',
    gradient: 'from-teal-500 to-cyan-600',
    highlights: ['Haridwar', 'Badrinath', 'Kedarnath', 'Delhi']
  },
  'Haridwar': {
    image: '/images/chardham/chardham-haridwar-hero.webp',
    tagline: 'Gateway to Gods',
    icon: '🙏',
    gradient: 'from-orange-500 to-amber-600',
    highlights: ['Rishikesh', 'Kedarnath', 'Badrinath', 'Delhi']
  },
  'Manali': {
    image: '/images/packages/manali.webp',
    tagline: 'Adventure Paradise',
    icon: '⛷️',
    gradient: 'from-sky-500 to-indigo-600',
    highlights: ['Leh', 'Rohtang', 'Shimla', 'Delhi']
  },
  'Amritsar': {
    image: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg',
    tagline: 'Golden Temple City',
    icon: '🛕',
    gradient: 'from-yellow-500 to-orange-500',
    highlights: ['Wagah', 'Delhi', 'Chandigarh', 'Jammu']
  },
  'Jodhpur': {
    image: '/images/packages/rajasthan.webp',
    tagline: 'The Blue City',
    icon: '🏯',
    gradient: 'from-blue-500 to-indigo-600',
    highlights: ['Jaisalmer', 'Udaipur', 'Jaipur', 'Delhi']
  },
  'Udaipur': {
    image: '/images/packages/rajasthan.webp',
    tagline: 'City of Lakes',
    icon: '🚣',
    gradient: 'from-violet-500 to-purple-600',
    highlights: ['Mount Abu', 'Jodhpur', 'Jaipur', 'Delhi']
  },
  'Ayodhya': {
    image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp',
    tagline: 'Ram Janmabhoomi',
    icon: '🛕',
    gradient: 'from-orange-500 to-red-600',
    highlights: ['Varanasi', 'Lucknow', 'Prayagraj', 'Delhi']
  },
  'Ahmedabad': {
    image: '/images/destinations/delhi.webp',
    tagline: 'Heritage City of Gujarat',
    icon: '🏛️',
    gradient: 'from-red-500 to-orange-600',
    highlights: ['Dwarka', 'Somnath', 'Kutch', 'Mumbai']
  },
  'Varanasi': {
    image: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg',
    tagline: 'Spiritual Capital of India',
    icon: '🙏',
    gradient: 'from-orange-500 to-red-600',
    highlights: ['Sarnath', 'Ayodhya', 'Lucknow', 'Bodhgaya']
  },
  'Lucknow': {
    image: '/images/sightseeing/Lucknow/Lucknow_hero_section.jpg',
    tagline: 'City of Nawabs',
    icon: '🏛️',
    gradient: 'from-amber-500 to-yellow-600',
    highlights: ['Agra', 'Varanasi', 'Ayodhya', 'Delhi']
  },
  'Mathura': {
    image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp',
    tagline: 'Birthplace of Lord Krishna',
    icon: '🙏',
    gradient: 'from-blue-500 to-purple-600',
    highlights: ['Vrindavan', 'Agra', 'Delhi', 'Govardhan']
  },
  'Nainital': {
    image: '/images/sightseeing/Nainital/Nainital_hero_section.jpg',
    tagline: 'Lake District of India',
    icon: '🏔️',
    gradient: 'from-cyan-500 to-blue-600',
    highlights: ['Bhimtal', 'Jim Corbett', 'Ranikhet', 'Delhi']
  },
  'Mussoorie': {
    image: '/images/sightseeing/Mussoorie/Mussorrie_hero_section.jpg',
    tagline: 'Queen of the Hills',
    icon: '⛰️',
    gradient: 'from-green-500 to-teal-600',
    highlights: ['Dehradun', 'Haridwar', 'Rishikesh', 'Delhi']
  },
  'Jim Corbett': {
    image: '/images/sightseeing/Jim_Corbett/Jim_corbett_hero_section.jpg',
    tagline: 'Tiger Country',
    icon: '🐅',
    gradient: 'from-amber-600 to-green-600',
    highlights: ['Nainital', 'Ranikhet', 'Haridwar', 'Delhi']
  },
  'Pushkar': {
    image: '/images/sightseeing/Ajmer_Pushkar/Pushkar_Lake_Ghats.jpg',
    tagline: 'The Holy Lake City',
    icon: '🙏',
    gradient: 'from-yellow-500 to-orange-500',
    highlights: ['Ajmer', 'Jaipur', 'Jodhpur', 'Udaipur']
  },
  'Ajmer': {
    image: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg',
    tagline: 'Dargah Sharif City',
    icon: '🕌',
    gradient: 'from-green-600 to-teal-600',
    highlights: ['Pushkar', 'Jaipur', 'Jodhpur', 'Delhi']
  },
  'Mount Abu': {
    image: '/images/sightseeing/Mount_Abu/mount_abu_hero_section.jpg',
    tagline: 'Oasis in the Desert',
    icon: '🏔️',
    gradient: 'from-emerald-500 to-cyan-600',
    highlights: ['Udaipur', 'Jodhpur', 'Ahmedabad', 'Jaipur']
  },
  'Bikaner': {
    image: '/images/sightseeing/Bikaner/Bikaner_hero_section.jpg',
    tagline: 'Camel Country',
    icon: '🐪',
    gradient: 'from-orange-500 to-amber-600',
    highlights: ['Jaisalmer', 'Jodhpur', 'Jaipur', 'Delhi']
  },
  'Jaisalmer': {
    image: '/images/sightseeing/Jaisalmer/Jaisalmer_hero_section.jpg',
    tagline: 'The Golden City',
    icon: '🏰',
    gradient: 'from-yellow-500 to-amber-600',
    highlights: ['Jodhpur', 'Bikaner', 'Jaipur', 'Delhi']
  },
  'Ranthambore': {
    image: '/images/sightseeing/Ranthambore/Rathambore day safari.jpg',
    tagline: 'Kingdom of Tigers',
    icon: '🐯',
    gradient: 'from-amber-600 to-orange-600',
    highlights: ['Jaipur', 'Bharatpur', 'Agra', 'Delhi']
  },
  'Dharamshala': {
    image: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg',
    tagline: 'Little Tibet of India',
    icon: '🏔️',
    gradient: 'from-blue-600 to-indigo-600',
    highlights: ['McLeodganj', 'Dalhousie', 'Amritsar', 'Chandigarh']
  }
};

// Vehicle data
const vehicleTypes = [
  { type: 'Sedan', seats: '4', price: '₹11/km', image: '/images/car/swift_dzire.jpg', rating: '4.9' },
  { type: 'SUV Ertiga', seats: '6', price: '₹15/km', image: '/images/car/ertiga.jpg', rating: '4.8' },
  { type: 'SUV Innova', seats: '7', price: '₹18/km', image: '/images/car/innova_crysta.jpg', rating: '4.9' },
  { type: 'Tempo Traveller', seats: '12-17', price: '₹24/km', image: '/images/tempo/17_seater.jpg', rating: '4.8' },
  { type: 'Mini Bus', seats: '22-27', price: '₹28/km', image: '/images/bus/25_SEATER_BUS.jpg', rating: '4.7' },
  { type: 'Luxury Bus', seats: '35-56', price: '₹35/km', image: '/images/bus/45_SEATER_BUS.jpg', rating: '4.8' }
];

export default function CityServiceClient({
  formattedCityName,
  citySpots,
  details,
  vehiclesServices,
  cityLocalInfo, nearbyDestinations = [], relatedRoutes = [], relatedContent = [], cityRoutes = [], bestTimeInfo = null,
  builtCorridorSlugs = null,
  // Week 54: a slot for the city's direct answer, rendered immediately after
  // the hero.
  //
  // CityQuickAnswer used to render AFTER this whole component, which put it
  // behind the hero, the social proof strip, the trust strip, the vehicle
  // fleet, the "police-verified drivers / Transparent Pricing / Premium Fleet"
  // boilerplate AND the full FAQ list. Measured on the built pages that is
  // 64.8% of the visible text on /bikaner, 54.6% on /gurgaon and 38.7% on
  // /jaipur - it varied with how much content the city had, which is the
  // signature of a block that was simply last rather than placed. The FAQ
  // answered the question before the answer block did.
  //
  // The Week 51 comment at the call site read "a direct answer at the top of
  // the city hub". This is where that was meant to put it.
  afterHero = null }) {
  const [mounted, setMounted] = useState(false);
  const [activeVehicleTab, setActiveVehicleTab] = useState('all');
  const [expandedFaq, setExpandedFaq] = useState(0);

  const cityData = cityHeroData[formattedCityName] || {
    image: '/images/about/about_banner.webp',
    tagline: 'Premium Taxi Service',
    icon: '📍',
    gradient: 'from-slate-600 to-slate-700',
    highlights: ['Delhi', 'Jaipur', 'Agra']
  };

  // Week 48: the hero "Popular Routes" card used to link /<city>-to-<dest> for
  // every highlight above, and 23 of those corridors were never built (Shimla to
  // Kufri, Ahmedabad to Dwarka, Nainital to Bhimtal …). page.js now passes the
  // corridor slugs that exist for this city from the build manifest; a highlight
  // is only linked when its page is in that list. If nothing survives, the card
  // falls back to the city's real route dataset, and hides itself if that is
  // empty too. When the prop is absent (older caller) the list is left as-is.
  const citySlug = formattedCityName.toLowerCase().replace(/\s+/g, '-');
  const corridorExists = (dest) => !builtCorridorSlugs
    || builtCorridorSlugs.includes(`${citySlug}-to-${dest.toLowerCase().replace(/\s+/g, '-')}`);
  let popularRouteDests = cityData.highlights.filter(corridorExists);
  if (popularRouteDests.length === 0) {
    popularRouteDests = cityRoutes.map((r) => r && r.destination).filter((d) => d && corridorExists(d)).slice(0, 4);
  }

  const handleWhatsAppClick = useCallback(() => {
    trackWhatsAppClick('city_service');
    const message = `Hi, I need taxi service from ${formattedCityName}. Please share rates and availability.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  }, [formattedCityName]);

  const handleCallClick = useCallback(() => {
    trackPhoneCall('city_service');
    window.open(`tel:+91${phoneNumber}`, '_blank');
  }, []);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  // Filter vehicles
  const filteredVehicles = useMemo(() => {
    if (activeVehicleTab === 'all') return vehicleTypes;
    if (activeVehicleTab === 'car') return vehicleTypes.filter(v =>
      v.type.toLowerCase().includes('sedan') || v.type.toLowerCase().includes('suv')
    );
    if (activeVehicleTab === 'tempo') return vehicleTypes.filter(v =>
      v.type.toLowerCase().includes('tempo')
    );
    if (activeVehicleTab === 'bus') return vehicleTypes.filter(v =>
      v.type.toLowerCase().includes('bus')
    );
    return vehicleTypes;
  }, [activeVehicleTab]);

  // Week 50. Every one of the 227 city hubs asked the same twelve questions with
  // only the city name substituted — measured at 100% identical across the hubs
  // sampled, once the name was replaced by a placeholder. A family of pages that
  // differs only by a proper noun is read as one page repeated, which is why this
  // family sits at an average position of 13.7 while the toll pages, whose every
  // page carries figures true only of it, sit at 5.1.
  //
  // These three questions are built from the city's OWN route records — the
  // corridors actually run from it, their real distances and drive times — so no
  // two hubs ask the same thing. Nothing is invented: every figure here is
  // already displayed further down the same page.
  //
  // Deliberately no fares. The route records carry pre-rate-card prices on some
  // corridors, and quoting one here would put a figure on the hub that contradicts
  // the corridor page for the same journey. Distance and drive time are facts the
  // rate card does not govern.
  const cityFacts = (cityRoutes || []).filter((r) => r && r.destination && r.distance);
  // The phrasing is varied by city as well as the facts. Many cities share the
  // same busiest destination — a dozen hubs across the north all run to Delhi
  // first — so asking "How far is Delhi from <city>?" on every one of them
  // reproduces the identical-heading problem in a new form: different page, same
  // sentence. Seeding the wording from the city's name gives the same fact a
  // different question on each hub, which is also how people actually search:
  // "how far is", "distance from ... to", "how many km" are three different
  // queries for one fact.
  const citySeed = formattedCityName.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7);
  // Salted per question. Without the salt every question on a hub draws the
  // same variant index, so a city gets phrasing 0 three times and three
  // variants yield only three distinct hubs. Salting gives 27 combinations,
  // which matters because the busiest destination is Delhi for a dozen of
  // these cities and the destination alone does not separate them.
  const pick = (variants, salt = 0) => variants[Math.abs(citySeed + salt * 7) % variants.length];
  const localFaqs = [];
  if (cityFacts[0]) {
    localFaqs.push({
      q: pick([
        `How far is ${cityFacts[0].destination} from ${formattedCityName}?`,
        `What is the distance from ${formattedCityName} to ${cityFacts[0].destination}?`,
        `How many km is ${formattedCityName} to ${cityFacts[0].destination} by road?`,
      ], 0),
      a: `${formattedCityName} to ${cityFacts[0].destination} is ${cityFacts[0].distance} by road${cityFacts[0].time ? `, about ${cityFacts[0].time} of driving` : ''}. It is the most booked route from ${formattedCityName}, and the fare for every vehicle is on the ${formattedCityName} to ${cityFacts[0].destination} page.`
    });
  }
  if (cityFacts[1]) {
    localFaqs.push({
      q: pick([
        `How long does the drive from ${formattedCityName} to ${cityFacts[1].destination} take?`,
        `${formattedCityName} to ${cityFacts[1].destination} — how many hours by cab?`,
        `What is the travel time from ${formattedCityName} to ${cityFacts[1].destination}?`,
      ], 1),
      a: `${cityFacts[1].time || 'The drive'} for the ${cityFacts[1].distance} run${cityFacts[1].time ? '' : ' from ' + formattedCityName + ' to ' + cityFacts[1].destination}. Leaving early avoids the worst of the traffic at the city exit.`
    });
  }
  if (cityFacts.length >= 3) {
    localFaqs.push({
      q: pick([
        `Which routes can I book from ${formattedCityName}?`,
        `Where can I travel by cab from ${formattedCityName}?`,
        `Which outstation routes run from ${formattedCityName}?`,
      ], 2),
      a: `The routes run most often from ${formattedCityName} are ${cityFacts.slice(0, 4).map((r) => `${r.destination} (${r.distance})`).join(', ')}. Outstation cabs run from ${formattedCityName} to any city in North India on request.`
    });
  }

  const faqs = [
    ...localFaqs,
    {
      q: `How to book a taxi in ${formattedCityName}?`,
      a: `Simply call us at ${phoneNumber} or WhatsApp for instant booking. Share your pickup location, destination, date, time, and number of passengers. You'll receive immediate confirmation with driver details.`
    },
    {
      q: `What are the taxi rates in ${formattedCityName}?`,
      a: `Our rates start from Rs.11/km for sedans. Price includes fuel, driver, and basic charges. Toll and parking extra. No hidden charges. Get instant fare estimate on call.`
    },
    {
      q: `Is one-way taxi available from ${formattedCityName}?`,
      a: `Yes! We offer one-way taxi service from ${formattedCityName} to all major cities. Pay only for the distance traveled without any return charges.`
    },
    {
      q: `What vehicles are available in ${formattedCityName}?`,
      a: `We have Sedan (4 seater), SUV Ertiga (6 seater), Innova (7 seater), Tempo Traveller (12-26 seater), and Buses (22-56 seater). All AC with GPS.`
    },
    {
      q: `Do you provide airport transfer in ${formattedCityName}?`,
      a: `Yes, we provide reliable airport pickup and drop service in ${formattedCityName}. 24/7 availability with flight tracking. Meet and greet service available.`
    },
    {
      q: `Which is the best cab service in ${formattedCityName}?`,
      a: `Triveni Cabs™ is rated 4.9★ with 10,000+ completed trips in ${formattedCityName}. We offer the lowest fares starting ₹11/km with AC vehicles, GPS tracking, and verified professional drivers for local, outstation, and airport taxi service.`
    }
  ];

  return (
    <article className="min-h-screen bg-[#FAFAFA]" itemScope itemType="https://schema.org/TaxiService">

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[48svh] sm:min-h-[60svh] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={cityData.image}
            alt={`Taxi Service in ${formattedCityName}`}
            fill
            priority
            fetchPriority="high"
            quality={70}
            className="object-cover opacity-40"
            sizes="100vw"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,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"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/70 to-slate-950/90" />
        </div>

        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#FACF2D]/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pt-8 md:pb-28">

          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="mb-4 sm:mb-8"
          >
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-white/60 hover:text-white transition-colors">Home</Link>
              </li>
              <ChevronRight className="w-4 h-4 text-white/40" />
              <li className="text-[#FACF2D] font-medium">{formattedCityName}</li>
            </ol>
          </motion.nav>

          {/* BENTO GRID HERO */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">

            {/* Main Content - Left */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 xl:col-span-8"
            >
              <div className="bg-white/5 backdrop-blur-2xl rounded-[2rem] p-6 md:p-10 border border-white/10 h-full">

                {/* Badge */}
                <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
                  <span className="text-4xl">{cityData.icon}</span>
                  <div className="bg-[#FACF2D] px-4 py-2 rounded-full">
                    <span className="text-black font-bold text-sm">{cityData.tagline.toUpperCase()}</span>
                  </div>
                </div>

                {/* Main Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-3 sm:mb-4 leading-[1.1]">
                  Taxi Service in{' '}
                  <span className="block text-[#FACF2D]">{formattedCityName}</span>
                </h1>

                <p className="text-white/70 text-lg md:text-xl mb-5 sm:mb-8 max-w-xl">
                  Best cab service in {formattedCityName} for local, outstation &amp; airport trips. AC sedan, SUV &amp; tempo with verified drivers.
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-2 sm:gap-3 mb-5 sm:mb-8">
                  {[
                    { icon: MapPin, value: '500+', label: 'Routes' },
                    { icon: Star, value: '4.9', label: 'Rating' },
                    { icon: Users, value: '50K+', label: 'Trips' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-xl px-4 py-2 sm:px-5 sm:py-3 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
                          i === 0 ? 'from-blue-500 to-blue-600' :
                          i === 1 ? 'from-amber-500 to-orange-500' :
                          'from-emerald-500 to-emerald-600'
                        } flex items-center justify-center`}>
                          <stat.icon className="w-5 h-5 text-white" fill={i === 1 ? 'white' : 'none'} />
                        </div>
                        <div>
                          <p className="text-white font-bold text-lg">{stat.value}</p>
                          <p className="text-white/50 text-xs">{stat.label}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    onClick={handleCallClick}
                    
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#FACF2D] hover:bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-[#FACF2D]/25 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </motion.button>

                  <motion.button
                    onClick={handleWhatsAppClick}
                    
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/10 hover:bg-white/15 backdrop-blur-xl text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 border border-white/20 transition-colors"
                  >
                    <BsWhatsapp className="w-5 h-5" />
                    WhatsApp
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Side Cards */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4 md:gap-6"
            >
              {/* Popular Routes Card — only corridors that exist (Week 48).
                  Hidden below lg: the same routes are listed in full, with
                  fares, in the Routes from <city> section further down this
                  page, so on a phone this card was 390px of repetition between
                  the headline and the first real content. */}
              {popularRouteDests.length > 0 && (
              <div className="hidden lg:block bg-white/5 backdrop-blur-2xl rounded-[2rem] p-6 border border-white/10">
                {/* Week 54: a hero widget label, not a document section. As an
                    <h3> sitting between the <h1> and the page's first <h2> it
                    skipped a level on 32 city pages. The routes themselves are
                    links; this labels them. */}
                <p className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <Route className="w-5 h-5 text-[#FACF2D]" />
                  Popular Routes
                </p>
                <div className="space-y-3">
                  {popularRouteDests.map((dest, i) => (
                    <Link
                      key={i}
                      href={`/${citySlug}-to-${dest.toLowerCase().replace(/\s+/g, '-')}`}
                      className="flex items-center justify-between bg-white/5 hover:bg-white/10 rounded-xl p-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FACF2D] to-amber-400 flex items-center justify-center text-xs font-bold text-black">
                          {dest.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{formattedCityName} to {dest}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#FACF2D] group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
                <Link
                  href="#routes"
                  className="mt-4 flex items-center justify-center gap-2 text-[#FACF2D] font-bold text-sm hover:gap-3 transition-all"
                >
                  View all routes
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              )}

              {/* Quick Booking Card — hidden below lg. It introduces the quote
                  form that follows it, which on a phone sits directly beneath
                  and needs no introduction. */}
              <div className="hidden lg:block bg-gradient-to-br from-[#FACF2D] to-amber-400 rounded-[2rem] p-6 relative overflow-hidden flex-1">

                <div className="relative z-10">
                  <p className="text-black font-bold text-lg mb-2">Quick Booking</p>
                  <p className="text-black/70 text-sm mb-4">Get instant fare estimate</p>

                  <div className="space-y-3">
                    <a
                      onClick={() => trackPhoneCall('city_service')} href={`tel:+91${phoneNumber}`}
                      className="flex items-center gap-3 bg-black text-[#FACF2D] px-4 py-3 rounded-xl font-bold text-sm hover:bg-black/90 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {phoneNumber}
                    </a>
                    <button
                      onClick={handleWhatsAppClick}
                      className="w-full flex items-center justify-center gap-3 bg-white/90 text-black px-4 py-3 rounded-xl font-bold text-sm hover:bg-white transition-colors"
                    >
                      <BsWhatsapp className="w-4 h-4" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <QuickEnquiryForm fromCity={formattedCityName} pageType="city" />
            </motion.div>

          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 1, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          >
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
          </motion.div>
        </div>
      </section>

      {/* Week 54: the city's direct answer, straight after the hero. Passed in
          from the server page so it stays server-rendered HTML. */}
      {afterHero}

      {/* Social Proof */}
      <SocialProofStrip theme="light" />

      {/* Trust Strip */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 md:gap-10 text-sm text-gray-600 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> 4.9★ Google Rating
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="w-4 h-4 text-blue-500" /> 10,000+ Trips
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
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {formattedCityName} Taxi Service — Quick Info
            </h2>
            <div className="key-info grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 text-center border border-amber-100">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Starting Rate</p>
                <p className="text-xl font-black text-green-700">₹11/km</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center border border-amber-100">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Vehicles</p>
                <p className="text-xl font-black text-slate-900">6 Types</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center border border-amber-100">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Available</p>
                <p className="text-xl font-black text-slate-900">24/7</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center border border-amber-100">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Rating</p>
                <p className="text-xl font-black text-amber-600">4.9★</p>
              </div>
            </div>
            <p className="faq-answer text-slate-700 leading-relaxed text-base md:text-lg">
              Triveni Cabs™ is the <strong>best-rated taxi service in {formattedCityName}</strong> with a 4.9-star rating and 10,000+ completed trips.
              Our {formattedCityName} cab service starts from just <strong>₹11 per km</strong> for AC sedans (Swift Dzire, Toyota Etios).
              We offer local taxi, outstation cabs, airport transfers, sightseeing tours, wedding car rental, and corporate transportation in {formattedCityName}.
              All vehicles are AC, GPS-tracked, and driven by police-verified professional drivers.
              Book instantly by calling <strong>+91-7668570551</strong> or WhatsApp — no advance payment required.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== ROUTES SECTION ==================== */}
      <section id="routes" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CityRoutes cityName={formattedCityName} routesForCity={cityRoutes} />
        </div>
      </section>


      {/* ==================== VEHICLE FLEET SECTION ==================== */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-slate-900 text-[#FACF2D] px-5 py-2.5 rounded-full mb-6">
              <Car className="w-4 h-4" />
              <span className="text-sm font-bold">OUR FLEET</span>
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              Choose Your Vehicle
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              From sedans to luxury buses - we have the perfect vehicle for your journey
            </p>
          </motion.div>

          {/* Vehicle Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {[
              { id: 'all', label: 'All', icon: Sparkles },
              { id: 'car', label: 'Cars & SUVs', icon: Car },
              { id: 'tempo', label: 'Tempo Traveller', icon: Users },
              { id: 'bus', label: 'Buses', icon: Bus }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveVehicleTab(tab.id)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all ${
                  activeVehicleTab === tab.id
                    ? 'bg-slate-900 text-[#FACF2D]'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Vehicle Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all group"
              >
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50">
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.type} taxi in ${formattedCityName}`}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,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"
                  />
                  {/* Week 54: the per-vehicle rating badge was removed from
                      here. It pinned a score - 4.8 for the Ertiga, the Tempo
                      Traveller and the Luxury Bus, 4.9 for the rest - to each
                      vehicle type. The vehicles were never rated individually;
                      the one rating this business has is the 4.9 on its Google
                      Business Profile, which is a rating of the service, not of
                      a model of car. The `rating` field is left in the vehicle
                      data, unused, so this note stays attached to it. */}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{vehicle.type}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {vehicle.seats} Seats
                        </span>
                        <span className="flex items-center gap-1">
                          <Snowflake className="w-4 h-4" />
                          AC
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {['GPS', 'Music', 'Charger'].map((f, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-medium">
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-sm text-slate-500">Starting from</p>
                      <p className="text-2xl font-black text-slate-900">{vehicle.price}</p>
                    </div>
                    <button
                      onClick={handleWhatsAppClick}
                      className="bg-slate-900 hover:bg-[#FACF2D] text-white hover:text-black px-6 py-3 rounded-xl font-bold text-sm transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ==================== WHY CHOOSE US - BENTO GRID ==================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              Why Choose Our Taxi Service in {formattedCityName}?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Trusted by 10,000+ customers for reliable cab booking in {formattedCityName}
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

            {/* Large Card - Safety */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">100% Safe & Secure Journey</h3>
                <p className="text-white/80 text-lg mb-6 max-w-xl">
                  All our drivers are police-verified with 5+ years of experience.
                  Real-time GPS tracking and 24/7 monitoring for your safety.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Verified Drivers', 'GPS Tracking', 'Live Sharing', 'SOS Support'].map((item, i) => (
                    <span key={i} className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Pricing Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-200"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-5">
                <CreditCard className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Transparent Pricing</h3>
              <p className="text-slate-600 mb-4">
                No hidden charges. Clear breakdown of fare, toll, and taxes.
              </p>
              <div className="flex items-center gap-2 text-emerald-600 font-medium">
                <CheckCircle className="w-5 h-5" />
                <span>Fixed rates guaranteed</span>
              </div>
            </motion.div>

            {/* Fleet Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-200"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
                <Car className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Premium Fleet</h3>
              <p className="text-slate-600 mb-4">
                AC vehicles from Sedan to 56-seater buses. Clean and sanitized.
              </p>
              <div className="flex items-center gap-2 text-emerald-600 font-medium">
                <CheckCircle className="w-5 h-5" />
                <span>Regular maintenance</span>
              </div>
            </motion.div>

            {/* Support Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white"
            >
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-5">
                <Headphones className="w-7 h-7 text-[#FACF2D]" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Customer Support</h3>
              <p className="text-white/70 mb-4">
                Round-the-clock assistance via call and WhatsApp.
              </p>
              <a onClick={() => trackPhoneCall('city_service')} href={`tel:+91${phoneNumber}`} className="text-[#FACF2D] font-bold text-lg">
                {phoneNumber}
              </a>
            </motion.div>

            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl p-6 md:p-8 text-white"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">50,000+ Happy Trips</h3>
              <p className="text-white/80 mb-4">
                Trusted by families, corporates, and tour operators.
              </p>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                ))}
                <span className="ml-2 font-bold">4.9/5</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ==================== TOURIST SPOTS ==================== */}
      {citySpots && citySpots.length > 0 && (
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-slate-900 text-[#FACF2D] px-5 py-2.5 rounded-full mb-6">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-bold">EXPLORE</span>
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
                Places to Visit in {formattedCityName}
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Explore top tourist destinations with our reliable taxi service
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {citySpots.slice(0, 6).map((spot, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-100"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={spot.image || '/images/about/about_banner.webp'}
                      alt={spot.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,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"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">{spot.name}</h3>
                  </div>
                  <div className="p-5">
                    <p className="mb-4 break-words text-sm leading-relaxed text-slate-600">{spot.description}</p>
                    <button
                      onClick={handleWhatsAppClick}
                      className="text-[#FACF2D] font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Book taxi visit
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* ==================== CITY LOCAL INFO ==================== */}
      {cityLocalInfo && (
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CityLocalInfoSection cityLocalInfo={cityLocalInfo} cityName={formattedCityName} />
          </div>
        </section>
      )}


      {/* ==================== BEST TIME TO VISIT SECTION ==================== */}
      {(() => {
        const visitData = bestTimeInfo;
        if (!visitData) return null;

        const crowdColor = (crowd) => {
          if (crowd === 'Very High') return 'bg-red-100 text-red-700';
          if (crowd === 'High') return 'bg-orange-100 text-orange-700';
          if (crowd === 'Medium') return 'bg-yellow-100 text-yellow-700';
          if (crowd === 'Low') return 'bg-green-100 text-green-700';
          if (crowd === 'Very Low') return 'bg-emerald-100 text-emerald-700';
          if (crowd === 'None') return 'bg-gray-100 text-gray-500';
          return 'bg-gray-100 text-gray-600';
        };

        const pricingColor = (pricing) => {
          if (pricing === 'Peak') return 'bg-red-100 text-red-700';
          if (pricing === 'Moderate') return 'bg-yellow-100 text-yellow-700';
          if (pricing === 'Budget') return 'bg-green-100 text-green-700';
          if (pricing === 'Closed') return 'bg-gray-200 text-gray-500';
          return 'bg-gray-100 text-gray-600';
        };

        return (
          <section className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
            {/* Background decoration */}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              {/* Section Header */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10 md:mb-14"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FACF2D]/20 to-yellow-100 px-5 py-2.5 rounded-full mb-6">
                  <Calendar className="w-5 h-5 text-[#D4A017]" />
                  <span className="text-sm font-bold text-[#D4A017]">TRAVEL PLANNING</span>
                </div>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
                  Best Time to Visit <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A017] to-[#FACF2D]">{formattedCityName}</span>
                </h2>
                <p className="text-slate-600 text-lg max-w-3xl mx-auto">
                  {visitData.overview}
                </p>
              </motion.div>

              {/* Quick Info Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10 md:mb-14"
              >
                <div className="bg-white rounded-xl border-2 border-gray-100 hover:border-[#FACF2D] px-4 md:px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all">
                  <div className="p-2 rounded-lg bg-[#FACF2D]">
                    <Sun className="w-4 h-4 md:w-5 md:h-5 text-black" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-medium">Peak Season</p>
                    <p className="text-gray-900 font-bold text-sm">{visitData.peakSeason}</p>
                  </div>
                </div>
                <div className="bg-white rounded-xl border-2 border-gray-100 hover:border-[#FACF2D] px-4 md:px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all">
                  <div className="p-2 rounded-lg bg-blue-500">
                    <CloudSun className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-medium">Off Season</p>
                    <p className="text-gray-900 font-bold text-sm">{visitData.offSeason}</p>
                  </div>
                </div>
                <div className="bg-white rounded-xl border-2 border-gray-100 hover:border-[#FACF2D] px-4 md:px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all">
                  <div className="p-2 rounded-lg bg-green-500">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-medium">Ideal Duration</p>
                    <p className="text-gray-900 font-bold text-sm">{visitData.idealDuration}</p>
                  </div>
                </div>
              </motion.div>

              {/* Seasons Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-10 md:mb-14">
                {visitData.seasons.map((season, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white rounded-2xl border-2 border-gray-100 hover:border-[#FACF2D] p-5 md:p-6 h-full shadow-md hover:shadow-xl transition-all duration-300">
                      {/* Season Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-lg ${
                            season.name.includes('Summer') || season.name.includes('Spring') ? 'bg-amber-100' :
                            season.name.includes('Winter') || season.name.includes('Autumn') ? 'bg-blue-100' :
                            season.name.includes('Monsoon') ? 'bg-teal-100' :
                            'bg-gray-100'
                          }`}>
                            {season.name.includes('Summer') || season.name.includes('Spring') ? (
                              <Sun className={`w-5 h-5 ${season.name.includes('Summer') || season.name.includes('Spring') ? 'text-amber-600' : 'text-gray-600'}`} />
                            ) : season.name.includes('Winter') || season.name.includes('Autumn') ? (
                              <Snowflake className="w-5 h-5 text-blue-600" />
                            ) : (
                              <CloudSun className="w-5 h-5 text-teal-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{season.name}</h3>
                            <p className="text-xs text-gray-500">{season.months}</p>
                          </div>
                        </div>
                      </div>

                      {/* Temperature */}
                      <div className="flex items-center gap-2 mb-3 p-2.5 bg-gray-50 rounded-lg">
                        <Thermometer className="w-4 h-4 text-red-500" />
                        <span className="text-sm font-medium text-gray-700">Temperature: <span className="font-bold text-gray-900">{season.temp}</span></span>
                      </div>

                      {/* Crowd & Pricing Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${crowdColor(season.crowd)}`}>
                          {season.crowd} Crowd
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${pricingColor(season.pricing)}`}>
                          {season.pricing} Pricing
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 leading-relaxed">{season.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Festivals Section */}
              {visitData.festivals && visitData.festivals.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 md:p-8 shadow-md">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[#FACF2D]">
                        <Sparkles className="w-5 h-5 text-black" />
                      </div>
                      Festivals & Events in {formattedCityName}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visitData.festivals.map((festival, index) => (
                        <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:border-[#FACF2D] hover:shadow-md transition-all">
                          <div className="flex items-start gap-3">
                            <div className="p-1.5 rounded-lg bg-[#FACF2D]/20 mt-0.5">
                              <Calendar className="w-4 h-4 text-[#D4A017]" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900 text-sm">{festival.name}</h4>
                              <p className="text-xs font-medium text-[#D4A017] mb-1">{festival.month}</p>
                              <p className="text-xs text-gray-600 leading-relaxed">{festival.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </section>
        );
      })()}

      {/* ==================== SEO CONTENT SECTION — Search Query Targeted ==================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Was "Why Choose Our Taxi Service in {city}" — word for word the
                heading of the feature grid several sections above, on all 46
                city pages. The grid answers "why us" in bullets; this is the
                long-form detail, so it is named for that. */}
            <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-8">
              Taxi service in {formattedCityName}, in detail
            </h2>

            <div className="prose prose-lg max-w-none text-slate-700 space-y-6">
              <p>
                Looking for a reliable <strong>taxi service in {formattedCityName}</strong>? Triveni Cabs™ is the
                highest-rated <strong>cab service in {formattedCityName}</strong> with 4.9&#9733; ratings from
                10,000+ travellers. Whether you need a <strong>{formattedCityName} local taxi</strong> for
                sightseeing, an airport transfer, or outstation travel, we provide AC sedan, SUV, and tempo
                traveller options starting at just &#8377;11/km. Our fleet of well-maintained vehicles and
                professional, verified drivers ensure a safe and comfortable journey every time you ride with us.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 !mt-10">
                Best {formattedCityName} Cab Booking &mdash; Online &amp; Instant
              </h3>
              <p>
                <strong>{formattedCityName} cab booking</strong> takes just 2 minutes with Triveni Cabs™. Call
                us at <strong>{phoneNumber}</strong>, WhatsApp us, or fill our quick online enquiry form. We
                believe in complete transparency &mdash; no surge pricing, no hidden charges, GPS-tracked
                vehicles, and verified drivers available 24/7. We serve 50+ routes from {formattedCityName} with
                fixed fares displayed upfront so you know exactly what you pay before your trip begins.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 !mt-10">
                Local &amp; Outstation Cab Service from {formattedCityName}
              </h3>
              <p>
                Our <strong>{formattedCityName} cab service</strong> covers local sightseeing, point-to-point
                transfers, outstation trips, and multi-day packages. Popular routes include {formattedCityName} to
                Delhi, {formattedCityName} to Chandigarh, {formattedCityName} to Shimla, and {formattedCityName} local
                tour packages. All vehicles are AC, well-maintained, and driven by professional, verified drivers
                who know {formattedCityName}&apos;s roads inside out.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 !mt-10">
                {formattedCityName} Local Taxi Service for Sightseeing
              </h3>
              <p>
                Exploring {formattedCityName}&apos;s top attractions &mdash; Hadimba Temple, Solang Valley,
                Rohtang Pass, Old Manali, and Mall Road &mdash; is best done with a <strong>{formattedCityName} local
                taxi service</strong>. Our drivers double as knowledgeable local guides, suggesting the best
                stops, photo points, and hidden gems most tourists miss. Book a half-day or full-day{' '}
                <strong>taxi in {formattedCityName}</strong> and enjoy a hassle-free sightseeing experience with
                door-to-door pickup and drop.
              </p>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 !mt-10">
                Why Travellers Prefer Our Cabs in {formattedCityName}
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li><strong>Lowest fares</strong> &mdash; Sedan from &#8377;11/km, SUV from &#8377;14/km, Tempo Traveller from &#8377;24/km</li>
                <li><strong>No hidden charges</strong> &mdash; Toll, parking, and driver allowance clearly stated upfront</li>
                <li><strong>24/7 availability</strong> &mdash; Early morning flights, late-night arrivals &mdash; we never say no</li>
                <li><strong>GPS-tracked rides</strong> &mdash; Real-time vehicle tracking shared with you and your family</li>
                <li><strong>Verified drivers</strong> &mdash; Background-checked, experienced hill-road drivers</li>
                <li><strong>One-way &amp; round trip</strong> &mdash; Pay only for the distance you travel on one-way trips</li>
                <li><strong>Instant booking</strong> &mdash; Call {phoneNumber} or WhatsApp for same-day confirmation</li>
              </ul>

              <p className="!mt-8">
                Whether you&apos;re searching for the <strong>best taxi service in {formattedCityName}</strong>,
                need a quick <strong>{formattedCityName} cab booking</strong> for an outstation trip, or want
                a reliable <strong>cab service in {formattedCityName}</strong> for local sightseeing &mdash;
                Triveni Cabs™ has you covered. Join 50,000+ happy travellers who trust us for safe, affordable,
                and comfortable <strong>cabs in {formattedCityName}</strong> every day.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== FAQ SECTION ==================== */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        {/* Background decoration */}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FACF2D]/20 to-yellow-100 px-5 py-2.5 rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-[#D4A017]" />
              <span className="text-sm font-bold text-[#D4A017]">GOT QUESTIONS?</span>
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              {formattedCityName} Taxi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A017] to-[#FACF2D]">FAQs</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Everything about cab booking, rates &amp; taxi service in {formattedCityName}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="relative bg-white rounded-3xl border-2 border-slate-100 overflow-hidden transition-all duration-500 hover:border-[#FACF2D] hover:shadow-2xl hover:shadow-[#FACF2D]/20 hover:-translate-y-2 h-full">
                  {/* Gradient accent */}
                  <div className="h-2 bg-gradient-to-r from-[#FACF2D] via-yellow-400 to-[#D4A017]" />

                  <div className="p-4 md:p-6 lg:p-8">
                    {/* Question */}
                    <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-5">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-[#FACF2D] to-amber-400 flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FACF2D]/30 group-hover:scale-110 transition-transform">
                        <span className="text-lg md:text-xl font-black text-black">?</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base md:text-lg leading-snug pt-1.5 md:pt-2 min-w-0">{faq.q}</h3>
                    </div>

                    {/* Answer */}
                    <div className="pl-0 md:pl-14 lg:pl-16">
                      <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-2xl p-3 md:p-4 border border-slate-100">
                        <p className="text-slate-600 leading-relaxed text-sm md:text-base">{faq.a}</p>
                      </div>
                    </div>
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-slate-500 mb-4">Still have questions?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCallClick}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Us Now
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 bg-[#FACF2D] hover:bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105"
              >
                <BsWhatsapp className="w-5 h-5" />
                WhatsApp Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ==================== FARE CALCULATOR ==================== */}
      <div id="fare-calculator">
        <FareCalculator variant="full" defaultFrom={formattedCityName} />
      </div>

      {/* ==================== TRAVEL GUIDES & TOURS ==================== */}
      {(() => {
        // arrives as a prop (see the note on the import above).
        return relatedContent && relatedContent.length > 0 && (
          <section className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Travel Guides & Tours</h2>
              <p className="text-gray-600 mb-6">Plan your trip with our detailed guides</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedContent.slice(0, 6).map((item, index) => (
                  <Link key={index} href={item.url} className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-yellow-400 hover:shadow-lg transition-all duration-300">
                    <h3 className="text-gray-900 font-semibold group-hover:text-yellow-600 transition-colors">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* What's Included */}
      <InclusionBadges preset="outstation" theme="light" />

      {/* ==================== SEO: RELATED CONTENT ==================== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Cross Service Links */}
            <CrossServiceLinks
              city={formattedCityName}
              title={`Our Services in ${formattedCityName}`}
            />

            {/* Nearby Destinations */}
            <NearbyDestinations
              currentCity={formattedCityName}
              destinations={nearbyDestinations}
              title="Explore Nearby Cities"
              limit={6}
            />
          </div>

          {/* Popular Routes */}
          <div className="mt-12">
            <PopularRoutes
              city={formattedCityName}
              routes={relatedRoutes}
              title={`Popular Routes from ${formattedCityName}`}
              limit={8}
            />
          </div>
        </div>
      </section>


      {/* ==================== FINAL CTA ==================== */}
      <section className="py-16 md:py-24 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-white mb-4">
              Ready to Book Your <span className="text-[#FACF2D]">{formattedCityName}</span> Taxi?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Get instant confirmation. Professional drivers. Best price guaranteed. Available 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleCallClick}
                
                whileTap={{ scale: 0.98 }}
                className="bg-[#FACF2D] hover:bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-[#FACF2D]/25 transition-colors"
              >
                <Phone className="w-6 h-6" />
                Call {phoneNumber}
              </motion.button>

              <motion.button
                onClick={handleWhatsAppClick}
                
                whileTap={{ scale: 0.98 }}
                className="bg-white hover:bg-slate-100 text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-colors"
              >
                <BsWhatsapp className="w-6 h-6" />
                WhatsApp Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Feed the GLOBAL mobile sticky bar with city context (no duplicate bar) */}
      <SetStickyCta
        price="₹11/km"
        label={`Taxi in ${formattedCityName}`}
        whatsappText={`Hi, I need taxi service in ${formattedCityName}. Please share rates and availability.`}
      />

    </article>
  );
}
