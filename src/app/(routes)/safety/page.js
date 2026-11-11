// /safety — rebuilt Week 57.
//
// The page this replaces rendered 1,782 words, no photographs, no tables, and
// was essentially a wall of trust badges: "verified drivers", "GPS tracking",
// "24/7 support". Every competitor says exactly the same six things, which is
// why none of it ranks and none of it reassures anyone.
//
// What a passenger actually wants to know is narrower and more concrete: what
// was checked about this driver, what can I ask to see, what happens on a hill
// road, and who do I call when something goes wrong at 2am. This rebuild
// answers those instead.
//
// The hill-route section is the part that does not exist anywhere else in the
// vertical. Triveni's corridors are Shimla, Manali, Char Dham, Spiti and
// Kashmir — mountain driving is the actual safety question for this operator,
// not a generic city-taxi checklist.
import Link from '@/components/ui/CanonicalLink';
import { Phone, Shield, Clock, Star, CheckCircle2, ArrowRight, ShieldCheck, UserCheck, MapPin, Car, Fingerprint, Lock } from '@/components/ui/icons';
import TrackedCta from '@/components/ui/TrackedCta';
import { getSpeakableSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { tightenTitle } from '@/lib/seo/serp-ctr';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const HERO = '/images/sightseeing/Spiti_Valley/Spiti_Valley_hero_section.jpg';

export const metadata = {
  title: tightenTitle('Cab Safety: Driver Checks, Hill Routes & What to Ask For'),
  description: 'How Triveni Cabs vets drivers and vehicles, what documents you can ask to see before you travel, how mountain routes are handled differently, and who to call if something goes wrong.',
  keywords: 'safe cab service, verified cab drivers, cab driver verification, hill route cab safety, mountain road taxi safety, women safe cab, night cab safety, cab safety documents, GPS tracked cab, safe taxi North India',
  authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
  metadataBase: new URL(BASE),
  alternates: { canonical: '/safety' },
  openGraph: {
    title: 'Cab Safety — Driver Checks, Hill Routes & Your Rights as a Passenger',
    description: 'What is checked, what you can ask to see, and how mountain routes are handled differently.',
    type: 'website', locale: 'en_IN', url: `${BASE}/safety`, siteName: 'Triveni Cabs™',
    images: [{ url: HERO, width: 1200, height: 630, alt: 'A Himalayan mountain road — where cab safety actually matters' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Cab Safety | Driver Checks & Hill Routes | Triveni Cabs™',
    description: 'What is checked, what you can ask to see, and how mountain routes are handled differently.',
    creator: '@trivenicabs', site: '@trivenicabs', images: [HERO],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const VERIFICATION = [
  { icon: Fingerprint, title: 'Identity and address', detail: 'Government photo ID and a verified permanent address, cross-checked against the documents on file. A driver whose address cannot be confirmed is not onboarded.' },
  { icon: UserCheck, title: 'Police verification', detail: 'A police clearance for the driver, held on record and renewed. This is the check that most informal operators skip entirely.' },
  { icon: Car, title: 'Commercial licence validity', detail: 'A current commercial driving licence — not a private one — with the badge required to carry passengers for hire. Expiry dates are tracked, not checked once at joining.' },
  { icon: ShieldCheck, title: 'Driving history', detail: 'Prior employment, years behind the wheel and any accident history. Long-distance and hill routes are assigned only to drivers with the experience for them.' },
  { icon: MapPin, title: 'Route competence', detail: 'A driver is cleared for the terrain they actually drive. Plains experience does not qualify someone for Manali, Spiti or the Char Dham roads.' },
  { icon: Lock, title: 'Ongoing conduct', detail: 'Passenger feedback is reviewed against the driver, not just the trip. A pattern of complaints removes a driver from the roster regardless of how busy the season is.' },
];

const HILL_PRACTICE = [
  ['Drivers are route-qualified, not just licensed', 'Shimla, Manali, Kinnaur, Spiti, the Char Dham roads and the Kashmir valley are assigned to drivers who have driven them before. Gradient, blind hairpins, and knowing where the road narrows are learned, not read.'],
  ['Descents are driven in gear, not on the brakes', 'Continuous braking on a long descent overheats the system and causes brake fade — the single most common cause of hill accidents involving hired vehicles. Engine braking is standard practice, not a preference.'],
  ['Vehicles are checked before the route, not after', 'Brakes, tyres including the spare, coolant and lights are inspected before a hill assignment specifically. A vehicle that is fine for Delhi–Agra is not automatically fine for Rohtang.'],
  ['Night driving on hill roads is avoided', 'Mountain roads after dark combine poor visibility, unlit edges and oncoming traffic on blind bends. Schedules are planned so the hill section is driven in daylight wherever the itinerary allows.'],
  ['Weather and closure information is checked that morning', 'High passes, landslide-prone sections and snow closures change daily. The route is confirmed on the day rather than assumed from the booking.'],
  ['Altitude is treated as a real constraint', 'On Ladakh and Spiti itineraries, gaining height too fast is a genuine medical risk. Day one is deliberately light, and a driver who sees symptoms descends rather than continuing.'],
];

export default function SafetyPage() {
  const updatedOn = getContentUpdatedOn('/safety');

  const faqs = [
    {
      question: 'What checks are done on your drivers?',
      answer: 'Six, before a driver carries a passenger: government photo ID with a verified permanent address, police verification held on record, a current commercial licence with the passenger badge, a review of driving history and prior employment, clearance for the specific terrain they will drive, and ongoing review of passenger feedback. Expiry dates on licences and permits are tracked rather than checked once at joining.',
    },
    {
      question: 'What documents can I ask the driver to show me?',
      answer: 'Before you get in you may ask to see the driver\'s commercial driving licence, the vehicle registration certificate, the current insurance certificate, the fitness certificate and the commercial permit. A professional driver will produce them without hesitation. If a driver refuses or cannot, do not travel — call 7668570551 and we will send another vehicle.',
    },
    {
      question: 'How do I confirm the car that arrived is the car that was booked?',
      answer: 'You receive the driver\'s name, phone number and the vehicle registration number before pickup. Check the number plate against that message. If they do not match, do not board — ring the office first. This takes five seconds and is the single most effective check a passenger can make.',
    },
    {
      question: 'Is it safe for a woman to travel alone?',
      answer: 'Yes, and there are specific arrangements for it: the driver\'s details are shared in advance, the trip can be shared live with a family member, the office knows the route, and a request for a particular driver who has driven you before is honoured where possible. Night bookings for solo women passengers are flagged to dispatch so the trip is actively monitored rather than passively logged.',
    },
    {
      question: 'What makes a hill route different?',
      answer: 'Three things: the driver, the vehicle check and the schedule. Hill routes are assigned only to drivers who have driven them before; brakes, tyres, spare, coolant and lights are inspected for the hill assignment specifically; and the itinerary is planned to keep the mountain section in daylight. Descents are driven on engine braking rather than continuous footbrake, which is what prevents brake fade.',
    },
    {
      question: 'Are the vehicles tracked?',
      answer: 'Yes. Every vehicle carries GPS and the office can see it during the trip. You can also share the live trip with someone else from your phone. Tracking is only useful if a person is watching it, so overnight and solo trips are actively monitored by dispatch rather than simply recorded.',
    },
    {
      question: 'What happens if the car breaks down mid-journey?',
      answer: 'Call 7668570551 — the line is answered at any hour. On a major corridor a replacement vehicle is usually arranged within a couple of hours; on a remote hill route it takes longer and we will tell you honestly how long rather than giving an optimistic figure. You are never asked to arrange your own onward transport or to pay twice for a journey you booked once.',
    },
    {
      question: 'What do I do if I am uncomfortable with the driver?',
      answer: 'End the trip and call the office. You do not need to justify the decision or complete the journey first, and you are not charged for a trip you ended because you felt unsafe. The complaint goes against the driver\'s record, and a pattern of them removes the driver from the roster.',
    },
    {
      question: 'Is there a charge for a child seat?',
      answer: 'Child seats are available on request and should be asked for at the time of booking rather than on the day, because they have to be fitted to the assigned vehicle. See the child-seat page for what is available by vehicle type.',
    },
  ];

  /* ── SCHEMA ── */
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Safety', item: `${BASE}/safety` },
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

  const articleSchema = getArticleSchema({
    headline: 'Cab Safety — Driver Checks, Hill Routes and What to Ask For',
    description: 'How drivers and vehicles are vetted, what documents a passenger may ask to see, how mountain routes are handled, and the escalation path when something goes wrong.',
    slug: 'safety',
    image: HERO,
    datePublished: '2025-01-15',
    dateModified: getTodayDate(),
  });

  const speakableSchema = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);

  return (
    <>
      {[breadcrumbSchema, faqSchema, articleSchema, speakableSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="bg-[#0b0f14] text-white">
        {/* ─────────────── HERO ─────────────── */}
        <section className="relative min-h-[82vh] sm:min-h-[74vh] flex items-center overflow-hidden">
          <img
            src={HERO}
            alt="A Himalayan mountain road — the terrain where cab safety practice actually matters"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f14]/95 via-[#0b0f14]/80 to-[#0b0f14]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-transparent to-[#0b0f14]/70" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 w-full">
            <div className="inline-flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/25 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5">
              <ShieldCheck className="w-3.5 h-3.5" /> Six checks before a driver carries a passenger
            </div>

            <h1 className="speakable-headline text-[2rem] leading-[1.15] sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-tight mb-5 max-w-3xl">
              Safety, stated as{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent">
                things you can check
              </span>
            </h1>

            <p className="speakable-lead text-base sm:text-lg text-slate-300 leading-relaxed mb-7 max-w-3xl">
              Every cab company claims verified drivers and GPS tracking, so the claim tells you nothing.
              Here is what is actually checked — identity, police verification, a commercial licence with the
              passenger badge, driving history, and clearance for the specific terrain — and, more usefully,
              what <strong className="text-white">you</strong> can ask to see before you get in: the licence,
              the registration certificate, the insurance, the fitness certificate and the permit. A driver who
              will not show them is a driver you should not travel with. Mountain routes are handled under
              separate rules, set out below.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <TrackedCta type="call" location="safety_hero" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-black px-6 py-4 rounded-2xl font-bold text-base shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all">
                <Phone className="w-5 h-5" /> 24/7 helpline: 7668570551
              </TrackedCta>
              <TrackedCta type="whatsapp" location="safety_hero" message="I have a safety question about my booking" className="inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-xl text-white px-6 py-4 rounded-2xl font-bold text-base border border-white/15 hover:bg-white/[0.12] transition-all">
                WhatsApp us <ArrowRight className="w-4 h-4" />
              </TrackedCta>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-400" /> 4.9 from 354 Google reviews</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-sky-400" /> Helpline answered at any hour</span>
            </div>
          </div>
        </section>

        {/* ─────────── WHAT YOU CAN ASK TO SEE ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-9">
              <div className="text-emerald-400 font-semibold text-sm mb-2 tracking-wide uppercase">Before you get in</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">The five documents you are entitled to see</h2>
              <p className="text-slate-300 leading-relaxed">
                Most passengers never ask, and most operators are quietly glad of it. You have every right to
                ask, it takes under a minute, and a professional driver produces them without being
                defensive about it.
              </p>
            </div>

            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 mb-6">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <caption className="sr-only">Documents a passenger may ask a cab driver to produce</caption>
                <thead>
                  <tr className="text-left">
                    {['Document', 'What it proves', 'What to look at'].map((h) => (
                      <th key={h} scope="col" className="bg-white/[0.06] text-slate-300 font-semibold px-3 py-3 border border-white/10 align-top">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Commercial driving licence', 'The driver may legally carry passengers for hire', 'That it is commercial, not private, and still in date'],
                    ['Registration certificate (RC)', 'The vehicle is registered and the plate is genuine', 'The number matches the plate and the booking message'],
                    ['Insurance certificate', 'You are covered if something happens', 'The expiry date, and that it is commercial cover'],
                    ['Fitness certificate', 'The vehicle has passed its roadworthiness inspection', 'The expiry date'],
                    ['Commercial permit', 'The vehicle is permitted to run for hire on that route', 'That it covers the state you are travelling into'],
                  ].map(([doc, proves, look]) => (
                    <tr key={doc} className="hover:bg-white/[0.03] transition-colors">
                      <td className="px-3 py-3 border border-white/10 font-semibold text-white align-top">{doc}</td>
                      <td className="px-3 py-3 border border-white/10 text-slate-300 align-top">{proves}</td>
                      <td className="px-3 py-3 border border-white/10 text-slate-400 align-top">{look}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-400/[0.07] border border-amber-400/25 rounded-2xl p-5 sm:p-6">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                <strong className="text-white">And one check worth more than all five.</strong> You are sent the
                driver&rsquo;s name, phone number and the vehicle registration number before pickup. Compare the number
                plate in front of you against that message. If they do not match, do not get in — call
                7668570551 first. It takes five seconds and it is the single most effective thing a passenger
                can do.
              </p>
            </div>
          </div>
        </section>

        {/* ─────────── DRIVER VERIFICATION ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">What is checked before a driver is assigned</h2>
            <p className="text-slate-400 mb-9 max-w-3xl">
              Six checks, in order. The last two are the ones that distinguish a managed fleet from a
              phone number with a list of cars.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VERIFICATION.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 hover:border-emerald-400/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
                        <Icon className="w-4.5 h-4.5 text-emerald-300" />
                      </div>
                      <div className="text-xs text-slate-500 font-semibold">Check {i + 1}</div>
                    </div>
                    <h3 className="font-bold mb-2">{v.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{v.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─────────── HILL ROUTES ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-9">
              <div className="text-sky-400 font-semibold text-sm mb-2 tracking-wide uppercase">The part that is specific to us</div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">Mountain routes are driven under different rules</h2>
              <p className="text-slate-300 leading-relaxed">
                Most of our work runs into the hills — Shimla, Manali, Kinnaur, Spiti, the Char Dham roads and
                the Kashmir valley. A city-taxi safety checklist does not cover any of what actually goes wrong
                up there, so these are the standing rules for hill assignments.
              </p>
            </div>

            {/* The terrain these rules exist for. Filenames listed from the
                directory — Char Dham and Ladakh follow different conventions. */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                ['/images/sightseeing/Ladakh/Ladakh_hero_section.jpg', 'Ladakh'],
                ['/images/sightseeing/Char_Dham/Chardham_hero_section.jpg', 'Char Dham'],
                ['/images/sightseeing/Kashmir_Valley/Kashmir_Valley_hero_section.jpg', 'Kashmir valley'],
              ].map(([src, label]) => (
                <div key={src} className="relative rounded-2xl overflow-hidden border border-white/10 h-28 sm:h-40">
                  <img
                    src={src}
                    alt={`${label} — a hill route driven under separate safety rules`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14] via-[#0b0f14]/20 to-transparent" />
                  <div className="absolute bottom-2 left-3 text-xs sm:text-sm font-semibold">{label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {HILL_PRACTICE.map(([title, detail], i) => (
                <div key={title} className="flex gap-4 bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                  <div className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0 text-sky-300 font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1.5">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── WOMEN & NIGHT ─────────── */}
        <section className="py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8">Travelling alone, and travelling at night</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-emerald-400" /> For women travelling alone</h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {[
                    'Driver name, number and vehicle registration sent before pickup.',
                    'Live trip sharing to a family member from your own phone.',
                    'Dispatch actively monitors solo and night trips rather than only logging them.',
                    'A driver who has driven you before can be requested, and is honoured where possible.',
                    'You may end a trip at any point if you are uncomfortable, without justifying it and without being charged.',
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-sky-400" /> Night journeys</h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {[
                    'Long night drives are planned with a rest stop rather than run straight through.',
                    'Hill sections are kept in daylight wherever the itinerary allows.',
                    'On multi-day trips the same driver stays with you, so nobody is driving a second shift unseen.',
                    'The helpline is answered at any hour — not a voicemail or a callback queue.',
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── IF SOMETHING GOES WRONG ─────────── */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">If something goes wrong</h2>
            <p className="text-slate-400 mb-9 max-w-3xl">The honest version, including the parts we cannot fix quickly.</p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                ['The car has broken down', 'Call 7668570551. On a major corridor a replacement is usually arranged within a couple of hours. On a remote hill route it takes longer, and we will tell you how long rather than guess low. You are not asked to arrange your own onward transport, and you do not pay twice.'],
                ['You are uncomfortable with the driver', 'End the trip and call the office. No justification required, no charge for a trip you ended because you felt unsafe. It goes on the driver\'s record, and a pattern removes them from the roster.'],
                ['Something was left in the car', 'Call as soon as you notice. The vehicle and driver are identifiable from your booking, so recovery is usually straightforward — the difficulty is almost always the delay in telling us, not the search.'],
              ].map(([t, d]) => (
                <div key={t} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold mb-2">{t}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-emerald-400/[0.07] border border-emerald-400/25 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div>
                <div className="font-bold mb-1">One number, any hour</div>
                <p className="text-sm text-slate-300">Breakdown, a concern about a driver, a lost phone, a change of plan at midnight — the same line.</p>
              </div>
              <TrackedCta type="call" location="safety_escalation" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-black px-6 py-3.5 rounded-2xl font-bold shrink-0 hover:scale-[1.02] transition-all">
                <Phone className="w-5 h-5" /> 7668570551
              </TrackedCta>
            </div>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className="faq-section py-16 sm:py-20 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8">Questions passengers ask</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-start justify-between gap-4 hover:bg-white/[0.03] transition-colors">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 mt-1 rotate-90 group-open:-rotate-90 transition-transform" />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed">{f.answer}</div>
                </details>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-6">Updated {updatedOn}.</p>
          </div>
        </section>

        {/* ─────────── RELATED ─────────── */}
        <section className="py-14 border-t border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-lg font-bold mb-5 text-slate-300">More on travelling safely</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { href: '/child-safety-seats-outstation-cab', label: 'Child safety seats', desc: 'What is available, and asking in advance' },
                { href: '/women-travelling-alone-by-chauffeur-cab', label: 'Travelling solo', desc: 'Planning a journey with a chauffeur' },
                { href: '/women-safety-cab-service', label: 'Women safety features', desc: 'How solo trips are monitored' },
                { href: '/triveni-cabs-safety-features', label: 'Vehicle safety features', desc: 'What is fitted to the fleet' },
                { href: '/safe-travel-india-for-tourists', label: 'Safe travel in India', desc: 'Advice for visitors' },
                { href: '/outstation-cabs', label: 'Outstation cabs', desc: 'Intercity travel and fares' },
                { href: '/local-taxi', label: 'Local taxi', desc: 'Hourly packages within a city' },
                { href: '/contact', label: 'Contact us', desc: 'Helpline and office details' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 hover:border-emerald-400/40 hover:bg-white/[0.07] transition-all">
                  <div className="font-semibold text-sm">{l.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{l.desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
