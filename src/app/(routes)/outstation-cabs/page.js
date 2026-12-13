// /outstation-cabs — rebuilt Week 57.
//
// The page this replaces carried 2,473 rendered words and exactly one image:
// the logo. Everything a customer actually wants to know before booking an
// intercity cab — what the fare covers, why a 230 km trip and a 290 km trip
// cost the same, what a round trip is billed on — was either missing or buried
// in a link grid.
//
// Two decisions shape this rebuild:
//
// 1. Fares are COMPUTED, never typed. Every figure on this page comes from
//    fareFor() in src/utilis/pricing.js and every distance from distanceData.
//    A hardcoded fare here is how /distance and /one-way-cab once quoted two
//    different prices for the same journey.
//
// 2. The 300 km minimum leads. It is the single most misunderstood thing about
//    outstation billing and the usual response is to hide it in the fine print.
//    Stating it plainly, with the arithmetic shown, is both more honest and a
//    better answer than any competitor currently gives — which is exactly what
//    earns a featured snippet.
import Link from '@/components/ui/CanonicalLink';
import { Phone, MapPin, Shield, Clock, Users, Star, Car, CheckCircle2, ArrowRight, IndianRupee, Route, Navigation, X } from '@/components/ui/icons';
import { getGeneralContent, getWeddingPages } from '@/utilis/linkingHelper';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getSpeakableSchema, getArticleSchema, getHowToSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import TrackedCta from '@/components/ui/TrackedCta';
import { tightenTitle } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { cancellationAnswer } from '@/lib/seo/cancellation-policy';
import { fareFor, rupees, OUTSTATION_MIN_KM, PER_KM } from '@/utilis/pricing';
import { getDistanceRoute } from '@/utilis/distanceData';
import { STATE_SLUGS, STATE_NAMES } from '@/utilis/stateHubData';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const HERO = '/images/sightseeing/Golden_Triangle/Golden_triangle_hero_section.jpg';

export const metadata = {
  title: tightenTitle('Outstation Cab Booking | Sedan ₹11/km | Fare Shown Upfront'),
  description: 'Outstation cabs across North India from ₹11/km. Fuel, driver and GST included; tolls and parking extra. Minimum 300 km a day — the arithmetic is on the page. Call 7668570551.',
  keywords: 'outstation cab booking, outstation taxi, intercity cab, outstation cab service, one way outstation cab, round trip cab booking, outstation cab fare, outstation cab per km rate, long distance taxi North India, outstation car rental with driver',
  authors: [{ name: 'Triveni Cabs™' }],
  creator: 'Triveni Cabs™',
  publisher: 'Triveni Cabs™',
  metadataBase: new URL(BASE),
  alternates: { canonical: '/outstation-cabs' },
  openGraph: {
    title: 'Outstation Cab Booking | ₹11/km Sedan | North India',
    description: 'Intercity cabs from ₹11/km. Fuel, driver and GST included. Minimum 300 km a day, stated upfront with the arithmetic shown.',
    type: 'website', locale: 'en_IN', url: `${BASE}/outstation-cabs`, siteName: 'Triveni Cabs™',
    images: [{ url: HERO, width: 1200, height: 630, alt: 'Outstation cab destinations across North India' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Outstation Cab Booking | ₹11/km | Triveni Cabs™',
    description: 'Intercity cabs from ₹11/km. Fuel, driver and GST included, tolls extra. Call 7668570551.',
    creator: '@trivenicabs', site: '@trivenicabs', images: [HERO],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

/* ── Route set. Distances and durations are READ from distanceData, never typed
   here; the photograph filenames are listed from the directory because the
   repository spelling is inconsistent (Agra_Hero_section vs jaipur_hero_section
   vs Jim_corbett_hero_section vs the misspelled Amristar_hero_section). ── */
const FEATURED = [
  { slug: 'delhi-to-agra', img: '/images/sightseeing/Agra/Agra_Hero_section.jpg', blurb: 'The Taj, Agra Fort and Fatehpur Sikri on the way back.' },
  { slug: 'delhi-to-jaipur', img: '/images/sightseeing/Jaipur/jaipur_hero_section.jpg', blurb: 'Amber Fort, the City Palace and Hawa Mahal.' },
  { slug: 'delhi-to-haridwar', img: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg', blurb: 'Har Ki Pauri and the evening Ganga Aarti.' },
  { slug: 'delhi-to-rishikesh', img: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg', blurb: 'Laxman Jhula, the ashrams and the rafting stretch.' },
  { slug: 'delhi-to-shimla', img: '/images/sightseeing/Shimla/shimla_hero_section.jpg', blurb: 'The Ridge, Mall Road and the Kalka toy train.' },
  { slug: 'delhi-to-nainital', img: '/images/sightseeing/Nainital/Nainital_hero_section.jpg', blurb: 'Naini Lake, Snow View and the Kumaon lakes below.' },
  { slug: 'delhi-to-dehradun', img: '/images/sightseeing/Dehradun/Dehradun_hero_section.jpg', blurb: 'Robber’s Cave, the FRI and the road up to Mussoorie.' },
  { slug: 'delhi-to-mussoorie', img: '/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg', blurb: 'Camel’s Back Road, Gun Hill and Kempty Falls.' },
  { slug: 'delhi-to-jim-corbett', img: '/images/sightseeing/Jim_Corbett/Jim_corbett_hero_section.jpg', blurb: 'Safari zones, the Dhikala booking and the Ramganga.' },
  { slug: 'delhi-to-chandigarh', img: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg', blurb: 'The Rock Garden, Sukhna Lake and the Capitol Complex.' },
  { slug: 'delhi-to-amritsar', img: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg', blurb: 'The Golden Temple, Jallianwala Bagh and Wagah.' },
  { slug: 'delhi-to-dharamshala', img: '/images/sightseeing/Dharamshala/Dharamshala_hero_section.jpg', blurb: 'McLeodganj, the Dalai Lama temple and Bhagsunag.' },
];

const VEHICLES = [
  { key: 'sedan', name: 'Sedan', examples: 'Dzire, Etios, Amaze', seats: '4 passengers', bags: '2 large bags', perKm: PER_KM.sedan },
  { key: 'ertiga', name: 'Ertiga', examples: 'Maruti Ertiga', seats: '6 passengers', bags: '3 large bags', perKm: PER_KM.ertiga },
  { key: 'innova', name: 'Innova Crysta', examples: 'Toyota Innova Crysta', seats: '6–7 passengers', bags: '4 large bags', perKm: PER_KM.innova },
  { key: 'tempo', name: 'Tempo Traveller', examples: '12–17 seater', seats: '12–17 passengers', bags: 'Roof carrier', perKm: PER_KM.tempo },
];

export default function OutstationCabsPage() {
  const updatedOn = getContentUpdatedOn('/outstation-cabs');
  const ratingAndReviews = getRatingAndReviews('outstation-cabs-hub', 'outstation');

  // Resolve every featured route against the real dataset. A slug that no
  // longer exists drops out rather than rendering an empty card.
  // createRoute() exposes the distance as `distance.km` (not `distanceKm`) and
  // pre-formats fares into `cabFares` using the same pricing engine. Reading
  // those rather than recomputing keeps this page identical to /distance.
  const routes = FEATURED.map((f) => {
    const r = getDistanceRoute(f.slug);
    const km = r?.distance?.km;
    if (!km) return null;
    return {
      ...f,
      origin: r.origin,
      destination: r.destination,
      km,
      duration: r.duration,
      highway: r.highway || '',
      sedan: r.cabFares?.sedan || rupees(fareFor(km, 'sedan').amount),
      innova: r.cabFares?.innova || rupees(fareFor(km, 'innova').amount),
      atFloor: km < OUTSTATION_MIN_KM,
    };
  }).filter(Boolean);

  // The worked example that makes the 300 km floor concrete.
  const agra = routes.find((r) => r.slug === 'delhi-to-agra');
  const jaipur = routes.find((r) => r.slug === 'delhi-to-jaipur');
  const amritsar = routes.find((r) => r.slug === 'delhi-to-amritsar');
  const floorSedan = rupees(OUTSTATION_MIN_KM * PER_KM.sedan);

  const faqs = [
    {
      question: 'What does the outstation cab fare include?',
      answer: `The per-km fare covers fuel, the driver and GST. Tolls, state entry permits, parking and any night allowance are charged at actual and shown on the bill. Nothing is added afterwards that was not quoted first — you are told the toll estimate for your route before you travel, not after.`,
    },
    {
      question: `Why is there a ${OUTSTATION_MIN_KM} km minimum?`,
      answer: `An outstation cab is committed to you for the whole day and has to return to base whether you use the full distance or not. Billing is therefore a minimum of ${OUTSTATION_MIN_KM} km per day. In practice this means every sedan trip shorter than ${OUTSTATION_MIN_KM} km costs ${floorSedan}${agra && jaipur ? ` — ${agra.origin} to ${agra.destination} at ${agra.km} km and ${jaipur.origin} to ${jaipur.destination} at ${jaipur.km} km are the same price` : ''}. Beyond ${OUTSTATION_MIN_KM} km you pay only for the kilometres you actually travel.`,
    },
    {
      question: 'Is a one-way cab cheaper than a round trip?',
      answer: `For a single journey where you are not coming back, yes — you pay for one direction instead of two. For a trip where you return within a day or two, a round trip is almost always cheaper per kilometre, because the return leg is already priced into the daily minimum. The rule of thumb: staying one night or less, book the round trip; staying longer or not returning at all, book one-way.`,
    },
    {
      question: 'What is the per-km rate for each vehicle?',
      answer: `Sedan ₹${PER_KM.sedan}/km, Ertiga ₹${PER_KM.ertiga}/km, Innova Crysta ₹${PER_KM.innova}/km and Tempo Traveller ₹${PER_KM.tempo}/km. Those rates include fuel, driver and GST. The same rates are used to calculate every fare shown on this page.`,
    },
    {
      question: 'Are tolls included in the fare?',
      answer: 'No. Tolls are charged at actual, because they vary by route and change without notice. You are given an estimate for your corridor before departure and the actual receipts at the end. Quoting a fare with "tolls included" would mean padding it to cover the worst case, which costs you more on most trips.',
    },
    {
      question: 'Can I book an outstation cab for a one-day return trip?',
      answer: `Yes, and it is the most common booking we take. A same-day return to a destination within about 250 km — Agra, Jaipur, Haridwar, Chandigarh — is comfortable if you start early. The fare is the daily minimum of ${OUTSTATION_MIN_KM} km unless the round trip exceeds it, in which case you pay the actual distance.`,
    },
    {
      question: 'How far in advance should I book?',
      answer: 'For a sedan on a common corridor, a few hours is usually enough. For an Innova or a Tempo Traveller, for a hill route, or during Char Dham season, school holidays and the wedding months, book two to three days ahead — the larger vehicles run out first and hill-route drivers are a smaller pool.',
    },
    {
      question: 'Will the same driver stay with me for the whole trip?',
      answer: 'Yes. On a multi-day outstation trip the same driver and the same vehicle stay with you from start to finish. You are not handed between drivers at city boundaries, and the driver manages their own rest within the day.',
    },
    {
      question: 'Do you charge a night allowance?',
      answer: 'A night allowance applies when the driver has to stay overnight away from base, and it is a fixed amount per night rather than a percentage of the fare. It is quoted with the rest of the fare before you book, never added at the end.',
    },
    { question: 'What is your cancellation policy?', answer: cancellationAnswer() },
  ];

  /* ── SCHEMA ── */
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service',
    '@id': `${BASE}/outstation-cabs/#service`,
    serviceType: 'Outstation Cab Booking Service',
    name: 'Outstation Cab Booking — North India',
    description: `Intercity chauffeur-driven cab hire across North India. Sedan from ₹${PER_KM.sedan}/km with fuel, driver and GST included; minimum ${OUTSTATION_MIN_KM} km per day billing.`,
    provider: { '@id': `${BASE}/#localbusiness` },
    brand: { '@type': 'Brand', name: 'Triveni Cabs' },
    areaServed: [...new Set(routes.map((r) => r.destination))].slice(0, 12).map((n) => ({ '@type': 'City', name: n })),
    offers: {
      '@type': 'AggregateOffer', priceCurrency: 'INR',
      lowPrice: String(fareFor(OUTSTATION_MIN_KM, 'sedan').amount),
      highPrice: String(fareFor(600, 'tempo').amount),
    },
    ...ratingAndReviews,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Outstation Cabs', item: `${BASE}/outstation-cabs` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable-faq-first'] },
  };

  // An ItemList of real corridors with real prices — this is the node that can
  // win a "cheapest cab Delhi to X" style result, so it carries actual offers.
  const routeListSchema = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    name: 'Popular outstation cab routes from Delhi',
    itemListElement: routes.map((r, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Service',
        name: `${r.origin} to ${r.destination} cab`,
        url: `${BASE}/distance/${r.slug}`,
        offers: { '@type': 'Offer', price: String(fareFor(r.km, 'sedan').amount), priceCurrency: 'INR' },
      },
    })),
  };

  const howToSchema = getHowToSchema({
    name: 'How to book an outstation cab',
    description: 'Book a chauffeur-driven intercity cab in four steps.',
    totalTime: 'PT3M',
    steps: [
      { name: 'Tell us the route and date', text: 'Call or WhatsApp 7668570551 with your pickup city, destination, date and time.' },
      { name: 'Pick the vehicle', text: `Choose a sedan for up to 4 passengers, an Ertiga or Innova for 6–7, or a Tempo Traveller for 12–17.` },
      { name: 'Confirm the quoted fare', text: 'You receive the full fare before booking, including the toll estimate and any night allowance.' },
      { name: 'Travel', text: 'The driver arrives at the pickup time. The same driver and vehicle stay with you for the whole trip.' },
    ],
  });

  const articleSchema = getArticleSchema({
    headline: 'Outstation Cab Booking Across North India',
    description: `How intercity cab fares actually work: per-km rates, the ${OUTSTATION_MIN_KM} km daily minimum, and what is and is not included.`,
    slug: 'outstation-cabs',
    image: HERO,
    datePublished: '2025-01-15',
    dateModified: getTodayDate(),
  });

  const speakableSchema = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);

  const generalLinks = getGeneralContent?.() || [];
  const weddingLinks = getWeddingPages?.() || [];

  return (
    <>
      {[breadcrumbSchema, serviceSchema, faqSchema, routeListSchema, howToSchema, articleSchema, speakableSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="bg-[#0b0f14] text-white">
        {/* ─────────────── HERO ─────────────── */}
        <section className="relative min-h-[88vh] sm:min-h-[80vh] flex items-center overflow-hidden">
          <img
            src={HERO}
            alt="Taj Mahal, Amber Fort and India Gate — outstation cab destinations across North India"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f14]/95 via-[#0b0f14]/80 to-[#0b0f14]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-transparent to-[#0b0f14]/70" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center w-full">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/25 text-amber-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5">
                <Navigation className="w-3.5 h-3.5" />
                North India · {routes.length}+ corridors priced on this page
              </div>

              <h1 className="speakable-headline text-[2rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight mb-5">
                Outstation cabs with the{' '}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                  whole fare shown first
                </span>
              </h1>

              <p className="speakable-lead text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-2xl">
                An outstation cab from Triveni Cabs is charged per kilometre — sedan ₹{PER_KM.sedan}/km,
                Innova Crysta ₹{PER_KM.innova}/km — with fuel, the driver and GST already in that rate.
                Tolls and parking are charged at actual. Billing is a minimum of {OUTSTATION_MIN_KM} km a day,
                which means every sedan trip shorter than {OUTSTATION_MIN_KM} km comes to {floorSedan};
                past that you pay only for the distance you travel. The arithmetic is set out below rather
                than left in the fine print.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {VEHICLES.map((v) => (
                  <div key={v.key} className="bg-white/[0.06] backdrop-blur border border-white/10 rounded-xl px-3.5 py-2">
                    <div className="text-[11px] text-slate-400 leading-none mb-1">{v.name}</div>
                    <div className="text-sm font-bold text-amber-300 leading-none">₹{v.perKm}/km</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <TrackedCta type="call" location="outstation_hub_hero" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-6 py-4 rounded-2xl font-bold text-base shadow-xl shadow-amber-500/20 hover:shadow-amber-500/35 hover:scale-[1.02] transition-all">
                  <Phone className="w-5 h-5" /> Call 7668570551
                </TrackedCta>
                <TrackedCta type="whatsapp" location="outstation_hub_hero" message="I want to book an outstation cab" className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-xl text-white px-6 py-4 rounded-2xl font-bold text-base border border-white/15 hover:bg-white/[0.12] transition-all">
                  WhatsApp a route <ArrowRight className="w-4 h-4" />
                </TrackedCta>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7 text-xs sm:text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-400" /> 4.9 from 354 Google reviews</span>
                <span className="inline-flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> Verified drivers</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-sky-400" /> 24/7 dispatch</span>
              </div>
            </div>

            {/* Enquiry card */}
            <div className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl">
              <h2 className="text-lg font-bold mb-1">Get the fare for your route</h2>
              <p className="text-sm text-slate-400 mb-4">Tell us the cities and date — you get the full figure, tolls estimated, before you commit.</p>
              <QuickEnquiryForm pageType="route" />
            </div>
          </div>
        </section>

        {/* ─────────── THE 300 KM RULE ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10">
              <div className="text-amber-400 font-semibold text-sm mb-2 tracking-wide uppercase">The part nobody explains</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
                Why {agra ? `${agra.km} km` : 'a shorter trip'} and {jaipur ? `${jaipur.km} km` : 'a longer one'} cost the same
              </h2>
              <p className="text-slate-300 leading-relaxed">
                An outstation cab is yours for the day, and it has to drive home afterwards whether you used
                the full distance or not. So outstation travel is billed on a minimum of {OUTSTATION_MIN_KM} km
                per day. Every operator in India works this way; most of them only mention it once the invoice
                arrives. Here is what it actually does to the price.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
              {[agra, jaipur, amritsar].filter(Boolean).map((r) => (
                <div key={r.slug} className={`rounded-2xl p-5 border ${r.atFloor ? 'bg-amber-400/[0.07] border-amber-400/25' : 'bg-emerald-400/[0.07] border-emerald-400/25'}`}>
                  <div className="text-xs text-slate-400 mb-1">{r.origin} → {r.destination}</div>
                  <div className="text-3xl font-extrabold mb-1">{r.sedan}</div>
                  <div className="text-sm text-slate-300 mb-3">sedan, one way</div>
                  <div className="text-xs leading-relaxed text-slate-400">
                    {r.km} km actual.{' '}
                    {r.atFloor
                      ? <>Below the {OUTSTATION_MIN_KM} km floor, so billed at {OUTSTATION_MIN_KM} km — <span className="text-amber-300 font-semibold">{(r.km / OUTSTATION_MIN_KM * 100).toFixed(0)}% of what you pay for</span>.</>
                      : <>Above the floor, so billed on the real {r.km} km at ₹{PER_KM.sedan}/km — <span className="text-emerald-300 font-semibold">you pay for exactly what you travel</span>.</>}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-white/[0.04] border border-white/10 rounded-2xl p-5 sm:p-6">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                <strong className="text-white">What to do with that.</strong> If your destination is comfortably
                under {OUTSTATION_MIN_KM} km, you are paying for {OUTSTATION_MIN_KM} km regardless — so add the
                second stop you were hesitating over. A Delhi–Agra booking that also takes in Fatehpur Sikri, or
                a Delhi–Haridwar run that continues to Rishikesh, costs nothing extra until the day&rsquo;s total
                crosses {OUTSTATION_MIN_KM} km. Most people leave that distance unused.
              </p>
            </div>
          </div>
        </section>

        {/* ─────────── FARE TABLE ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">Fares on {routes.length} popular corridors</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">
              One-way fares including fuel, driver and GST. Tolls and parking are extra and charged at actual.
              Distances are road distances, not straight-line.
            </p>

            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <caption className="sr-only">One-way outstation cab fares from Delhi by vehicle</caption>
                <thead>
                  <tr className="text-left">
                    {['Route', 'Distance', 'Drive time', `Sedan ₹${PER_KM.sedan}/km`, `Innova ₹${PER_KM.innova}/km`].map((h) => (
                      <th key={h} scope="col" className="bg-white/[0.06] text-slate-300 font-semibold px-3 py-3 border border-white/10 whitespace-nowrap align-top">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routes.map((r) => (
                    <tr key={r.slug} className="hover:bg-white/[0.03] transition-colors">
                      <td className="px-3 py-3 border border-white/10 align-top">
                        <Link href={`/distance/${r.slug}`} className="font-semibold text-white hover:text-amber-300 transition-colors">
                          {r.origin} → {r.destination}
                        </Link>
                        {r.highway && <div className="text-[11px] text-slate-500 mt-0.5">{r.highway}</div>}
                      </td>
                      <td className="px-3 py-3 border border-white/10 align-top whitespace-nowrap">{r.km} km</td>
                      <td className="px-3 py-3 border border-white/10 align-top whitespace-nowrap">{r.duration}</td>
                      <td className="px-3 py-3 border border-white/10 align-top whitespace-nowrap font-bold text-amber-300">{r.sedan}</td>
                      <td className="px-3 py-3 border border-white/10 align-top whitespace-nowrap">{r.innova}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Fares calculated at the published per-km rates with the {OUTSTATION_MIN_KM} km daily minimum applied. Updated {updatedOn}.
            </p>
          </div>
        </section>

        {/* ─────────── ROUTE CARDS WITH PHOTOGRAPHS ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">Where people actually go</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">Every route below has its own page with the full corridor detail — road condition, toll plazas, stops and the best time to travel.</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {routes.map((r) => (
                <Link
                  key={r.slug}
                  href={`/distance/${r.slug}`}
                  className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] hover:border-amber-400/40 transition-all hover:-translate-y-1"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={r.img}
                      alt={`${r.destination} — outstation cab from ${r.origin}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-[#0b0f14]/35 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="text-lg font-bold leading-tight">{r.destination}</div>
                      <div className="text-xs text-slate-300">{r.km} km · {r.duration}</div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-slate-400 leading-relaxed mb-3 min-h-[40px]">{r.blurb}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-300 font-bold">{r.sedan} <span className="text-xs font-normal text-slate-500">sedan</span></span>
                      <span className="text-xs text-slate-400 inline-flex items-center gap-1 group-hover:text-amber-300 transition-colors">
                        Route detail <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── INCLUDED / EXTRA ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">What the fare covers, and what it does not</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">
              Stated in full, because the complaint people have about intercity cabs is almost never the price —
              it is being told the price late.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-emerald-400/[0.06] border border-emerald-400/20 rounded-2xl p-6">
                <h3 className="text-emerald-300 font-bold mb-4 flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> In the quoted fare</h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {[
                    ['Fuel', 'For the entire distance, whatever the pump price does that week.'],
                    ['Driver', 'Their wage and their daily allowance.'],
                    ['GST', 'Already in the per-km rate, not added at the end.'],
                    ['The vehicle for the full day', 'Including waiting time at your stops.'],
                    ['The same driver throughout', 'No handovers at city or state boundaries.'],
                  ].map(([t, d]) => (
                    <li key={t} className="flex gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">{t}.</strong> {d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-400/[0.06] border border-amber-400/20 rounded-2xl p-6">
                <h3 className="text-amber-300 font-bold mb-4 flex items-center gap-2"><IndianRupee className="w-5 h-5" /> Charged at actual, on top</h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {[
                    ['Tolls', 'Estimated for your corridor before you travel; receipts at the end.'],
                    ['State entry permits', 'Where a route crosses a state border that levies one.'],
                    ['Parking', 'At hotels, monuments and airports.'],
                    ['Night allowance', 'A fixed amount per night when the driver stays away from base.'],
                    ['Distance beyond the plan', `Charged at the same per-km rate, not a penalty rate.`],
                  ].map(([t, d]) => (
                    <li key={t} className="flex gap-2.5">
                      <X className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">{t}.</strong> {d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── ONE-WAY VS ROUND TRIP ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">One-way or round trip?</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">The answer depends on one thing: whether you are coming back, and how soon.</p>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3"><Route className="w-5 h-5 text-sky-400" /><h3 className="font-bold text-lg">Book one-way when</h3></div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li>• You are not returning at all — a relocation, an airport drop in another city, a leg of a longer itinerary.</li>
                  <li>• You are staying several days and do not want a vehicle idle at the hotel.</li>
                  <li>• You are flying one direction and driving the other.</li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">You pay for one direction. The driver&rsquo;s return is our problem, not yours.</p>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3"><Car className="w-5 h-5 text-amber-400" /><h3 className="font-bold text-lg">Book a round trip when</h3></div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li>• You are back the same day or the next — a day trip to Agra, a weekend in Rishikesh.</li>
                  <li>• You want the car with you at the destination for local sightseeing.</li>
                  <li>• You are travelling with family, luggage or elderly passengers and want one vehicle throughout.</li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">Cheaper per kilometre, because the return leg is already inside the daily minimum.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── VEHICLES ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">Which vehicle</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">Seating is the real constraint on a long drive — a sedan with four adults and four suitcases is uncomfortable by hour three.</p>

            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full min-w-[620px] border-collapse text-sm">
                <caption className="sr-only">Outstation vehicle comparison with per-km rates</caption>
                <thead>
                  <tr className="text-left">
                    {['Vehicle', 'Typical models', 'Comfortable for', 'Luggage', 'Rate'].map((h) => (
                      <th key={h} scope="col" className="bg-white/[0.06] text-slate-300 font-semibold px-3 py-3 border border-white/10 whitespace-nowrap align-top">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VEHICLES.map((v) => (
                    <tr key={v.key}>
                      <td className="px-3 py-3 border border-white/10 font-semibold text-white align-top whitespace-nowrap">{v.name}</td>
                      <td className="px-3 py-3 border border-white/10 text-slate-400 align-top">{v.examples}</td>
                      <td className="px-3 py-3 border border-white/10 align-top whitespace-nowrap">{v.seats}</td>
                      <td className="px-3 py-3 border border-white/10 text-slate-400 align-top whitespace-nowrap">{v.bags}</td>
                      <td className="px-3 py-3 border border-white/10 font-bold text-amber-300 align-top whitespace-nowrap">₹{v.perKm}/km</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className="faq-section py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8">Questions people ask before booking</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-start justify-between gap-4 hover:bg-white/[0.03] transition-colors">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400 shrink-0 mt-1 rotate-90 group-open:-rotate-90 transition-transform" />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── CLOSING CTA ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">Tell us the route — we will quote the whole thing</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Fare, toll estimate and any night allowance, before you book. Dispatch answers at any hour.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <TrackedCta type="call" location="outstation_hub_footer" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-7 py-4 rounded-2xl font-bold shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-all">
                <Phone className="w-5 h-5" /> Call 7668570551
              </TrackedCta>
              <TrackedCta type="whatsapp" location="outstation_hub_footer" message="I want an outstation cab fare" className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-xl text-white px-7 py-4 rounded-2xl font-bold border border-white/15 hover:bg-white/[0.12] transition-all">
                WhatsApp us <ArrowRight className="w-4 h-4" />
              </TrackedCta>
            </div>
          </div>
        </section>

        {/* ─────────── RELATED ─────────── */}
        <section className="py-14 border-t border-white/5 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg font-bold mb-5 text-slate-300">Related services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { href: '/one-way-cab', label: 'One-way cab', desc: 'Pay for a single direction' },
                { href: '/local-taxi', label: 'Local taxi', desc: 'Hourly packages within a city' },
                { href: '/airport-service', label: 'Airport transfer', desc: 'Terminal pickups and drops' },
                { href: '/tempo-traveller', label: 'Tempo Traveller', desc: '12–17 seaters for groups' },
                { href: '/distance', label: 'Distance & fare guides', desc: 'Corridor detail, route by route' },
                { href: '/toll-cost', label: 'Toll information', desc: 'Plaza-by-plaza on major corridors' },
                { href: '/safety', label: 'Safety standards', desc: 'Driver checks and hill-route practice' },
                { href: '/tour-package', label: 'Tour packages', desc: 'Multi-day itineraries with a car' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all">
                  <div className="font-semibold text-sm">{l.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{l.desc}</div>
                </Link>
              ))}
            </div>

            {(generalLinks.length > 0 || weddingLinks.length > 0) && (
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 mt-8 pt-6 border-t border-white/5">
                {[...generalLinks, ...weddingLinks].slice(0, 12).map((l) => (
                  <Link key={l.href || l.url} href={l.href || l.url} className="text-xs text-slate-500 hover:text-amber-300 transition-colors">
                    {l.label || l.title || l.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
        {/* New-pages list, phase 5: the state hubs, both ways round. */}
        <section className="border-t border-slate-800 bg-slate-950" aria-labelledby="state-hubs">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-400">By state</p>
            <h2 id="state-hubs" className="mt-2 text-2xl font-extrabold text-white md:text-3xl">Cabs from Delhi, and taxis across each state</h2>
            <p className="mt-2 max-w-3xl text-[15px] text-slate-400">Every corridor into the state with its distance and fare, and every city the site serves inside it.</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {STATE_SLUGS.map((s) => (
                <li key={s} className="text-[15px] text-slate-300">
                  <Link href={`/cabs-from-delhi-to-${s}`} className="font-semibold text-white underline-offset-4 hover:text-amber-300 hover:underline">Delhi to {STATE_NAMES[s]}</Link>
                  <span className="text-slate-600"> · </span>
                  <Link href={`/taxi-service/${s}`} className="underline-offset-4 hover:text-amber-300 hover:underline">taxis in {STATE_NAMES[s]}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
