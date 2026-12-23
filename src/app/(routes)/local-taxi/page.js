// /local-taxi — rebuilt Week 57.
//
// The page this replaces rendered 2,137 words and one image (the logo), and it
// quoted ₹1,200 for the 4hr/40km sedan package FOURTEEN times. No city offers
// that price. The 35 city pages beneath this hub quote ₹1,499–₹1,899, and the
// fare engine's published half-day package is ₹2,200. A customer landing here
// and clicking through to /local-taxi/delhi saw ₹1,200 become ₹1,799.
//
// This rebuild reads every price from localTaxiCityData — the same source the
// city pages render — so the hub and its children can no longer disagree. The
// headline figure is therefore the real floor (Agra, ₹1,499), not ₹1,200.
//
// The per-city price table is the reason to keep this page: a real, sourced
// comparison of hourly cab rates across 35 cities is something no competitor
// publishes, and it explains its own pattern (hill stations cost more because
// of terrain and running costs; pilgrimage towns sit at the floor).
import Link from '@/components/ui/CanonicalLink';
import { Phone, MapPin, Shield, Clock, Star, Car, CheckCircle2, ArrowRight, IndianRupee, Navigation } from '@/components/ui/icons';
import { getGeneralContent } from '@/utilis/linkingHelper';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { getSpeakableSchema, getArticleSchema, getHowToSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import QuickEnquiryForm from '@/components/ui/QuickEnquiryForm';
import TrackedCta from '@/components/ui/TrackedCta';
import { tightenTitle } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { cancellationAnswer } from '@/lib/seo/cancellation-policy';
import localTaxiCities from '@/utilis/localTaxiCityData';
import { LOCALITIES } from '@/utilis/localityTaxiData';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const HERO = '/images/sightseeing/Delhi/Delhi_hero_section.jpg';

const rs = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/* Every price below is derived at build time from localTaxiCityData. */
const CITY_LIST = Object.values(localTaxiCities).filter((c) => c && c.packages?.length);
const pkgOf = (c, prefix) => c.packages.find((p) => p.name.startsWith(prefix));
const SEDAN_4H = CITY_LIST.map((c) => pkgOf(c, '4 Hours')?.sedan).filter(Boolean);
const FLOOR_4H = Math.min(...SEDAN_4H);
const CEIL_4H = Math.max(...SEDAN_4H);
const SEDAN_8H = CITY_LIST.map((c) => pkgOf(c, '8 Hours')?.sedan).filter(Boolean);
const FLOOR_8H = Math.min(...SEDAN_8H);
const CEIL_8H = Math.max(...SEDAN_8H);
const FLOOR_CITY = CITY_LIST.find((c) => pkgOf(c, '4 Hours')?.sedan === FLOOR_4H);

// Photographs for the featured city cards, listed from the directory because
// the repository spelling varies (jaipur_hero_section vs Agra_Hero_section).
const FEATURED_IMG = {
  delhi: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
  agra: '/images/sightseeing/Agra/Agra_Hero_section.jpg',
  jaipur: '/images/sightseeing/Jaipur/jaipur_hero_section.jpg',
  varanasi: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg',
  amritsar: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg',
  haridwar: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg',
  rishikesh: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
  chandigarh: '/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg',
  shimla: '/images/sightseeing/Shimla/shimla_hero_section.jpg',
};
const FEATURED = Object.keys(FEATURED_IMG)
  .map((slug) => CITY_LIST.find((c) => c.slug === slug))
  .filter(Boolean);

export const metadata = {
  title: tightenTitle(`Local Taxi by the Hour | 4hr/40km from ${rs(FLOOR_4H)} | 35 Cities`),
  description: `Hourly cab packages in 35 North India cities. 4hr/40km from ${rs(FLOOR_4H)}, 8hr/80km from ${rs(FLOOR_8H)}. Fuel and driver included; the price for every city is listed. Call 7668570551.`,
  keywords: 'local taxi service, hourly taxi, local cab booking, 4 hour taxi package, 8 hour taxi package, hourly cab rental, city taxi booking, local sightseeing taxi, full day taxi hire, local taxi rates',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL(BASE),
  alternates: { canonical: '/local-taxi' },
  openGraph: {
    title: `Local Taxi by the Hour | From ${rs(FLOOR_4H)} | 35 Cities`,
    description: `Hourly cab packages across North India. 4hr/40km from ${rs(FLOOR_4H)}. Every city's price listed on one page.`,
    type: 'website', locale: 'en_IN', url: `${BASE}/local-taxi`, siteName: 'Triveni Cabs™',
    images: [{ url: HERO, width: 1200, height: 630, alt: 'Local taxi service across North India' }],
  },
  twitter: {
    card: 'summary_large_image', title: `Local Taxi by the Hour | From ${rs(FLOOR_4H)} | Triveni Cabs™`,
    description: `Hourly cab packages in 35 cities. Fuel and driver included. Call 7668570551.`,
    creator: '@trivenicabs', site: '@trivenicabs', images: [HERO],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function LocalTaxiPage() {
  const updatedOn = getContentUpdatedOn('/local-taxi');
  const ratingAndReviews = getRatingAndReviews('local-taxi-hub', 'city');

  const priceRows = CITY_LIST
    .map((c) => ({
      slug: c.slug,
      city: c.city,
      h4: pkgOf(c, '4 Hours')?.sedan,
      h8: pkgOf(c, '8 Hours')?.sedan,
      h12: pkgOf(c, '12 Hours')?.sedan,
      full: pkgOf(c, 'Full Day')?.sedan,
      suv4: pkgOf(c, '4 Hours')?.suv,
    }))
    .filter((r) => r.h4 && r.h8)
    .sort((a, b) => a.h4 - b.h4 || a.city.localeCompare(b.city));

  const faqs = [
    {
      question: 'How much does a local taxi cost per hour?',
      answer: `Local taxis are sold as hourly packages rather than by the hour alone. A 4 hour / 40 km sedan package runs from ${rs(FLOOR_4H)} to ${rs(CEIL_4H)} depending on the city, and an 8 hour / 80 km package from ${rs(FLOOR_8H)} to ${rs(CEIL_8H)}. ${FLOOR_CITY ? `${FLOOR_CITY.city} is the cheapest at ${rs(FLOOR_4H)}` : ''}; hill stations are the most expensive because the terrain costs more in fuel and wear. Every city's price is listed on this page.`,
    },
    {
      question: 'What is included in an hourly taxi package?',
      answer: 'The package covers the vehicle, the driver and fuel within the stated hours and kilometres, plus air conditioning and GPS tracking. Tolls, parking and any state entry fee are charged at actual. Usage beyond the package — extra hours or extra kilometres — is billed at the published overage rate, not a penalty rate.',
    },
    {
      question: 'What happens if I go over the package hours or kilometres?',
      answer: 'You are charged for what you actually use. Extra kilometres and extra hours are billed at the city rate — typically around ₹14/km and ₹200/hour for a sedan, more for an SUV. The driver tells you when you are approaching the limit rather than letting it run up silently.',
    },
    {
      question: 'Is a local taxi cheaper than an app cab for a day of errands?',
      answer: 'For a single point-to-point ride, an app cab is usually cheaper. For a day with several stops and waiting in between — shopping, hospital visits, a round of meetings, sightseeing — an hourly package is almost always cheaper, because you are not paying a fresh fare plus waiting charges at every stop, and there is no surge pricing.',
    },
    {
      question: 'Can the driver wait while I shop or attend an appointment?',
      answer: 'Yes — that is the point of an hourly package. The car and driver stay with you for the whole booking. Waiting time is included in the hours you have booked, so there is no separate waiting charge.',
    },
    {
      question: 'Which cities have local taxi service?',
      answer: `${CITY_LIST.length} cities across North India, including Delhi NCR, Agra, Jaipur, Chandigarh, Lucknow, Varanasi, Amritsar, Haridwar, Rishikesh, Dehradun, Shimla, Manali, Udaipur, Jodhpur and Jaisalmer. Each has its own page with local prices, coverage areas and the sights worth combining in one booking.`,
    },
    {
      question: 'How quickly can I get a local taxi?',
      answer: 'In the larger cities we can usually arrange a sedan within 30 to 60 minutes. For a guaranteed vehicle — particularly an SUV, or anything during wedding season or a festival — book two to four hours ahead.',
    },
    {
      question: 'Are night bookings available?',
      answer: 'Yes, the service runs 24 hours. A nominal night charge applies on bookings that run between roughly 10 PM and 6 AM, and it is quoted with the fare rather than added afterwards.',
    },
    { question: 'What is your cancellation policy?', answer: cancellationAnswer() },
  ];

  /* ── SCHEMA ── */
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service',
    '@id': `${BASE}/local-taxi/#service`,
    serviceType: 'Local Taxi & Hourly Cab Rental',
    name: 'Local Taxi — Hourly Cab Packages',
    description: `Hourly chauffeur-driven cab packages in ${CITY_LIST.length} North India cities. 4hr/40km from ${rs(FLOOR_4H)} including fuel and driver.`,
    provider: { '@id': `${BASE}/#localbusiness` },
    brand: { '@type': 'Brand', name: 'Triveni Cabs' },
    areaServed: CITY_LIST.slice(0, 15).map((c) => ({ '@type': 'City', name: c.city })),
    offers: {
      '@type': 'AggregateOffer', priceCurrency: 'INR',
      lowPrice: String(FLOOR_4H),
      highPrice: String(Math.max(...CITY_LIST.map((c) => pkgOf(c, 'Full Day')?.suv || 0))),
      offerCount: String(CITY_LIST.length * 4),
    },
    ...ratingAndReviews,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Local Taxi', item: `${BASE}/local-taxi` },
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

  const cityListSchema = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    name: 'Local taxi hourly packages by city',
    itemListElement: priceRows.map((r, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Service',
        name: `Local taxi in ${r.city}`,
        url: `${BASE}/local-taxi/${r.slug}`,
        offers: { '@type': 'Offer', price: String(r.h4), priceCurrency: 'INR', description: '4 hours / 40 km, sedan' },
      },
    })),
  };

  const howToSchema = getHowToSchema({
    name: 'How to book a local taxi by the hour',
    description: 'Book an hourly chauffeur-driven cab in four steps.',
    totalTime: 'PT3M',
    steps: [
      { name: 'Pick the city and the package', text: 'Choose 4hr/40km, 8hr/80km, 12hr/120km or a full day, depending on how long you need the car.' },
      { name: 'Call or WhatsApp', text: 'Send your city, date, start time and pickup address to 7668570551.' },
      { name: 'Confirm the fare', text: 'You get the package price and the overage rates before booking.' },
      { name: 'Use the car', text: 'The driver stays with you for the whole booking, including waiting at each stop.' },
    ],
  });

  const articleSchema = getArticleSchema({
    headline: 'Local Taxi Service — Hourly Cab Packages Across North India',
    description: `What hourly cab packages cost in ${CITY_LIST.length} cities, what they include, and when they beat an app cab.`,
    slug: 'local-taxi',
    image: HERO,
    datePublished: '2025-01-15',
    dateModified: getTodayDate(),
  });

  const speakableSchema = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const generalLinks = getGeneralContent?.() || [];

  return (
    <>
      {[breadcrumbSchema, serviceSchema, faqSchema, cityListSchema, howToSchema, articleSchema, speakableSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="bg-[#0b0f14] text-white">
        {/* ─────────────── HERO ─────────────── */}
        <section className="relative min-h-[86vh] sm:min-h-[78vh] flex items-center overflow-hidden">
          <img
            src={HERO}
            alt="City sightseeing by hourly cab across North India"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f14]/95 via-[#0b0f14]/80 to-[#0b0f14]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-transparent to-[#0b0f14]/70" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center w-full">
            <div>
              <div className="inline-flex items-center gap-2 bg-sky-400/10 border border-sky-400/25 text-sky-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5">
                <MapPin className="w-3.5 h-3.5" />
                {CITY_LIST.length} cities · every price listed
              </div>

              <h1 className="speakable-headline text-[2rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight mb-5">
                A car and driver{' '}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-400 bg-clip-text text-transparent">
                  for as long as you need
                </span>
              </h1>

              <p className="speakable-lead text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-2xl">
                A local taxi is an hourly package, not a meter. Four hours and 40 km costs between{' '}
                {rs(FLOOR_4H)} and {rs(CEIL_4H)} depending on the city; eight hours and 80 km between{' '}
                {rs(FLOOR_8H)} and {rs(CEIL_8H)}. Fuel, the driver and air conditioning are included, and the
                car waits with you at every stop — so a day of shopping, hospital visits or sightseeing is one
                price instead of a fresh fare each time you get back in. All {CITY_LIST.length} city prices are
                in the table below.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {[['4 hr / 40 km', FLOOR_4H], ['8 hr / 80 km', FLOOR_8H],
                  ['12 hr / 120 km', Math.min(...CITY_LIST.map((c) => pkgOf(c, '12 Hours')?.sedan || Infinity))],
                  ['Full day', Math.min(...CITY_LIST.map((c) => pkgOf(c, 'Full Day')?.sedan || Infinity))]].map(([label, price]) => (
                  <div key={label} className="bg-white/[0.06] backdrop-blur border border-white/10 rounded-xl px-3.5 py-2">
                    <div className="text-[11px] text-slate-400 leading-none mb-1">{label}</div>
                    <div className="text-sm font-bold text-sky-300 leading-none">from {rs(price)}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <TrackedCta type="call" location="local_taxi_hub_hero" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-500 text-black px-6 py-4 rounded-2xl font-bold text-base shadow-xl shadow-sky-500/20 hover:shadow-sky-500/35 hover:scale-[1.02] transition-all">
                  <Phone className="w-5 h-5" /> Call 7668570551
                </TrackedCta>
                <TrackedCta type="whatsapp" location="local_taxi_hub_hero" message="I want to book a local taxi by the hour" className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-xl text-white px-6 py-4 rounded-2xl font-bold text-base border border-white/15 hover:bg-white/[0.12] transition-all">
                  WhatsApp us <ArrowRight className="w-4 h-4" />
                </TrackedCta>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7 text-xs sm:text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-400" /> 4.9 from 354 Google reviews</span>
                <span className="inline-flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> Verified drivers</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-sky-400" /> No surge pricing</span>
              </div>
            </div>

            <div className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl">
              <h2 className="text-lg font-bold mb-1">Book an hourly cab</h2>
              <p className="text-sm text-slate-400 mb-4">Tell us the city and how long you need the car.</p>
              <QuickEnquiryForm pageType="city" />
            </div>
          </div>
        </section>

        {/* ─────────── WHEN IT BEATS AN APP CAB ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10">
              <div className="text-sky-400 font-semibold text-sm mb-2 tracking-wide uppercase">The honest comparison</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">When an hourly cab is cheaper — and when it is not</h2>
              <p className="text-slate-300 leading-relaxed">
                An hourly package is not always the right answer, and saying so is more useful than pretending
                otherwise. It comes down to how many times you get out of the car.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-emerald-400/[0.06] border border-emerald-400/20 rounded-2xl p-6">
                <h3 className="text-emerald-300 font-bold mb-4 flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Book an hourly package when</h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {[
                    ['You have three or more stops', 'Each app-cab leg is a fresh fare, and waiting between them costs extra on top.'],
                    ['Someone has to wait for you', 'A hospital appointment, a government office, a bank — the car stays, at no separate waiting charge.'],
                    ['You are sightseeing', 'Monuments are spread out and finding a return ride at each one wastes the day.'],
                    ['It is wedding or festival season', 'App surge pricing is at its worst exactly when you need a car most. A package price does not move.'],
                    ['You have luggage or elderly passengers', 'One vehicle for the day beats loading and unloading five times.'],
                  ].map(([t, d]) => (
                    <li key={t} className="flex gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">{t}.</strong> {d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="text-slate-300 font-bold mb-4 flex items-center gap-2"><Navigation className="w-5 h-5" /> Use an app cab when</h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {[
                    ['It is one ride, one way', 'A single airport drop or a trip across town is cheaper on the meter.'],
                    ['You need a car in five minutes', 'We can usually manage 30 to 60; an app can sometimes do better off-peak.'],
                    ['The journey is very short', 'Under about 10 km with no waiting, a package is more car than you need.'],
                  ].map(([t, d]) => (
                    <li key={t} className="flex gap-2.5">
                      <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      <span><strong className="text-white">{t}.</strong> {d}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-white/5">
                  We would rather tell you this than take a booking you did not need and lose you as a customer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── PRICE BY CITY ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">What an hourly cab costs in {priceRows.length} cities</h2>
            <p className="text-slate-400 mb-6 max-w-3xl">
              Sedan package prices, cheapest city first. SUV packages run roughly 40% higher. Fuel, driver and
              AC are included; tolls, parking and state entry fees are charged at actual.
            </p>

            <div className="bg-sky-400/[0.06] border border-sky-400/20 rounded-2xl p-5 mb-6">
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">Why the spread.</strong> {FLOOR_CITY ? `${FLOOR_CITY.city} and the other pilgrimage and heritage towns sit at the ${rs(FLOOR_4H)} floor` : `The cheapest cities sit at ${rs(FLOOR_4H)}`} — compact, flat, short distances between sights. Hill
                stations such as Shimla, Manali, Kasol and Srinagar are at the top of the range at {rs(CEIL_4H)},
                because gradient, engine wear and slower average speeds genuinely cost more per kilometre. Metro
                cities fall in between, where traffic rather than terrain is what consumes the hours.
              </p>
            </div>

            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full min-w-[620px] border-collapse text-sm">
                <caption className="sr-only">Sedan hourly package prices by city</caption>
                <thead>
                  <tr className="text-left">
                    {['City', '4 hr / 40 km', '8 hr / 80 km', '12 hr / 120 km', 'Full day', 'SUV 4 hr'].map((h) => (
                      <th key={h} scope="col" className="bg-white/[0.06] text-slate-300 font-semibold px-3 py-3 border border-white/10 whitespace-nowrap align-top">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((r) => (
                    <tr key={r.slug} className="hover:bg-white/[0.03] transition-colors">
                      <td className="px-3 py-2.5 border border-white/10 align-top">
                        <Link href={`/local-taxi/${r.slug}`} className="font-semibold text-white hover:text-sky-300 transition-colors">{r.city}</Link>
                      </td>
                      <td className="px-3 py-2.5 border border-white/10 align-top whitespace-nowrap font-bold text-sky-300">{rs(r.h4)}</td>
                      <td className="px-3 py-2.5 border border-white/10 align-top whitespace-nowrap">{rs(r.h8)}</td>
                      <td className="px-3 py-2.5 border border-white/10 align-top whitespace-nowrap">{r.h12 ? rs(r.h12) : '—'}</td>
                      <td className="px-3 py-2.5 border border-white/10 align-top whitespace-nowrap">{r.full ? rs(r.full) : '—'}</td>
                      <td className="px-3 py-2.5 border border-white/10 align-top whitespace-nowrap text-slate-400">{r.suv4 ? rs(r.suv4) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">Updated {updatedOn}. Extra kilometres and hours beyond the package are billed at the city overage rate.</p>
          </div>
        </section>

        {/* New-pages list, phase 11 (23 December 2026): the locality pages on the engine's packages. */}
        <section className="py-10 sm:py-14 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">By locality across the NCR</h2>
            <p className="text-slate-400 mb-6 max-w-3xl">A page for the neighbourhood rather than the city: the packages on the card, the airport and station legs the site records for it, and where a half day goes from there.</p>
            <ul className="flex flex-wrap gap-2.5">
              {Object.entries(LOCALITIES).map(([slug, l]) => (
                <li key={slug}><Link href={`/local-taxi/${slug}`} className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-sky-400/50 hover:text-sky-200">{l.name}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─────────── FEATURED CITIES WITH PHOTOGRAPHS ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">Where people book by the hour</h2>
            <p className="text-slate-400 mb-8 max-w-3xl">Each city page lists its own coverage areas, the sights worth combining in one booking, and local advice on timing.</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURED.map((c) => {
                const p4 = pkgOf(c, '4 Hours');
                const p8 = pkgOf(c, '8 Hours');
                return (
                  <Link
                    key={c.slug}
                    href={`/local-taxi/${c.slug}`}
                    className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] hover:border-sky-400/40 transition-all hover:-translate-y-1"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={FEATURED_IMG[c.slug]}
                        alt={`Local taxi service in ${c.city}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-[#0b0f14]/35 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4">
                        <div className="text-lg font-bold leading-tight">{c.city}</div>
                        {p4 && <div className="text-xs text-slate-300">4 hr / 40 km from {rs(p4.sedan)}</div>}
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-slate-400 leading-relaxed mb-3 min-h-[40px]">
                        {(c.popularLocations || []).slice(0, 3).join(', ')}
                        {(c.popularLocations || []).length > 3 ? ' and more.' : '.'}
                      </p>
                      <div className="flex items-center justify-between">
                        {p8 && <span className="text-sky-300 font-bold text-sm">{rs(p8.sedan)} <span className="text-xs font-normal text-slate-500">full 8 hr</span></span>}
                        <span className="text-xs text-slate-400 inline-flex items-center gap-1 group-hover:text-sky-300 transition-colors">
                          City detail <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {priceRows.filter((r) => !FEATURED_IMG[r.slug]).map((r) => (
                <Link key={r.slug} href={`/local-taxi/${r.slug}`} className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:border-sky-400/40 hover:text-sky-300 transition-all">
                  {r.city} <span className="text-xs text-slate-500">{rs(r.h4)}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── WHAT'S INCLUDED ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8">What the package covers</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-emerald-400/[0.06] border border-emerald-400/20 rounded-2xl p-6">
                <h3 className="text-emerald-300 font-bold mb-4 flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Included</h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {['The vehicle and driver for the full booking', 'Fuel within the package kilometres', 'Air conditioning', 'Waiting time at every stop', 'GPS tracking on the vehicle', 'GST'].map((t) => (
                    <li key={t} className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-400/[0.06] border border-amber-400/20 rounded-2xl p-6">
                <h3 className="text-amber-300 font-bold mb-4 flex items-center gap-2"><IndianRupee className="w-5 h-5" /> Charged at actual</h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {['Tolls and state entry fees', 'Parking charges', 'Extra kilometres beyond the package', 'Extra hours beyond the package', 'Night charge between roughly 10 PM and 6 AM'].map((t) => (
                    <li key={t} className="flex gap-2.5"><ArrowRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className="faq-section py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8">Questions people ask</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-start justify-between gap-4 hover:bg-white/[0.03] transition-colors">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <ArrowRight className="w-4 h-4 text-sky-400 shrink-0 mt-1 rotate-90 group-open:-rotate-90 transition-transform" />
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
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">Need a car for the day?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">Tell us the city and the hours — you get the package price and the overage rates before you book.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <TrackedCta type="call" location="local_taxi_hub_footer" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-500 text-black px-7 py-4 rounded-2xl font-bold shadow-xl shadow-sky-500/20 hover:scale-[1.02] transition-all">
                <Phone className="w-5 h-5" /> Call 7668570551
              </TrackedCta>
              <TrackedCta type="whatsapp" location="local_taxi_hub_footer" message="I need a local taxi by the hour" className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-xl text-white px-7 py-4 rounded-2xl font-bold border border-white/15 hover:bg-white/[0.12] transition-all">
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
                { href: '/outstation-cabs', label: 'Outstation cabs', desc: 'Intercity, per kilometre' },
                { href: '/airport-service', label: 'Airport transfer', desc: 'Terminal pickups and drops' },
                { href: '/4hr-40km-local-cab', label: '4hr/40km package', desc: 'The half-day option in detail' },
                { href: '/full-day-cab-rental', label: 'Full-day rental', desc: 'A full working day' },
                { href: '/tempo-traveller', label: 'Tempo Traveller', desc: '12–17 seaters for groups' },
                { href: '/corporate-transportation-service', label: 'Corporate accounts', desc: 'Monthly billing and reporting' },
                { href: '/safety', label: 'Safety standards', desc: 'Driver checks and vehicle rules' },
                { href: '/tour-package', label: 'Tour packages', desc: 'Multi-day itineraries with a car' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 hover:border-sky-400/40 hover:bg-white/[0.07] transition-all">
                  <div className="font-semibold text-sm">{l.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{l.desc}</div>
                </Link>
              ))}
            </div>

            {generalLinks.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 mt-8 pt-6 border-t border-white/5">
                {generalLinks.slice(0, 10).map((l) => (
                  <Link key={l.url} href={l.url} className="text-xs text-slate-500 hover:text-sky-300 transition-colors">{l.title}</Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
