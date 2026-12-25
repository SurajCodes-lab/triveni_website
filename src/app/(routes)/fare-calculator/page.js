import Link from '@/components/ui/CanonicalLink';
import FareCalculator from '@/components/calculator/FareCalculator';
import QuickAnswer from '@/components/seo/QuickAnswer';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { OUTSTATION_MIN_KM, PER_KM } from '@/utilis/pricing';
import { rateText } from '@/utilis/groupVehicleRates';
import PageHeroImage from '@/components/content/PageHeroImage';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';

export const metadata = {
  // Two queries bring people here: "taxi fare calculator" and "cab fare
  // calculator". The old title carried the first as a phrase and only the
  // word "Cab" from the second, so it matched one of the two properly.
  title: tightenTitle('Taxi & Cab Fare Calculator 2026 — Sedan, SUV, Tempo Rates'),
  description:
    tightenDescription('Free taxi fare calculator: sedan ₹11/km, SUV ₹15–18/km, tempo traveller from ₹25/km, bus from ₹30/km. Enter your route, get the all-inclusive fare instantly — fuel, driver and GST included.'),
  keywords:
    'taxi fare calculator, cab fare calculator india, outstation cab fare calculator, tempo traveller fare calculator, delhi taxi fare per km, cab rate calculator 2026',
  alternates: { canonical: `${BASE}/fare-calculator` },
  openGraph: {
    title: 'Taxi & Cab Fare Calculator — Instant All-Inclusive Rates',
    description:
      'Work out any one-way or round-trip fare in seconds. Sedan ₹11/km · SUV ₹15–18 · Tempo from ₹24 · Bus ₹30+. No hidden charges.',
    url: `${BASE}/fare-calculator`,
    type: 'website',
    siteName: 'Triveni Cabs™',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const RATE_ROWS = [
  ['Sedan (Dzire / Etios)', '₹11/km', '4 passengers', 'One-way discount applies'],
  ['SUV Ertiga', '₹15/km', '6 passengers', 'One-way discount applies'],
  ['SUV Innova Crysta', '₹18/km', '7 passengers', 'One-way discount applies'],
  // Week 58: rates read from the issued card. The round-trip note stays on every
  // row — a tempo has no return load, so a one-way booking is billed both ways.
  ['Tempo Traveller 9-seater', rateText('deluxe', 9), '9 passengers', 'Billed as round trip'],
  ['Tempo Traveller 12-seater', rateText('deluxe', 12), '12 passengers', 'Billed as round trip'],
  ['Tempo Traveller 14/15-seater', rateText('deluxe', 15), '15 passengers', 'Billed as round trip'],
  ['Tempo Traveller 16/17-seater', rateText('deluxe', 17), '17 passengers', 'Billed as round trip'],
  ['Tempo Traveller 20-seater', rateText('deluxe', 20), '20 passengers', 'Billed as round trip'],
  ['Tempo Traveller 25/26-seater', rateText('deluxe', 26), '26 passengers', 'Billed as round trip'],
  ['Maharaja Tempo 9-seater', rateText('maharaja', 9), '9 passengers', 'Billed as round trip'],
  ['Maharaja Tempo 12-seater', rateText('maharaja', 12), '12 passengers', 'Billed as round trip'],
  ['Maharaja Tempo 15/16-seater', rateText('maharaja', 16), '16 passengers', 'Billed as round trip'],
  ['Force Urbania 9-seater', rateText('urbania', 9), '9 passengers', 'Billed as round trip'],
  ['Force Urbania 12/13-seater', rateText('urbania', 13), '13 passengers', 'Billed as round trip'],
  ['Force Urbania 16/17-seater', rateText('urbania', 17), '17 passengers', 'Billed as round trip'],
  ['Maharaja Urbania VIP 9/12-seater', rateText('urbaniaVip', 12), '12 passengers', 'Billed as round trip'],
  ['Bus (22–56 seater)', 'from ₹30/km', 'up to 56', 'Billed as round trip'],
];

export default function FareCalculatorPage() {
  // Week 57: this page targets "taxi cost per km india" and carried no FAQPage
  // schema at all. Rates are read from the pricing engine so the answers cannot
  // drift from the calculator above them.
  const faqs = [
    {
      question: 'How much does a taxi cost per km in India?',
      answer: `A chauffeur-driven sedan is ₹${PER_KM.sedan}/km, an Ertiga ₹${PER_KM.ertiga}/km, an Innova Crysta ₹${PER_KM.innova}/km and a Tempo Traveller from ₹${PER_KM.tempo}/km, rising to ₹36/km for the 20 and 26-seaters. Those rates already include fuel, the driver and GST. Tolls, state entry permits and parking are charged at actual on top.`,
    },
    {
      question: 'Why is my short trip costing more per km than a long one?',
      answer: `Because outstation travel is billed on a minimum of ${OUTSTATION_MIN_KM} km per day. The car is committed to you for the day and has to return to base whether you use the distance or not, so any trip shorter than ${OUTSTATION_MIN_KM} km is charged at ${OUTSTATION_MIN_KM} km. A 230 km run and a 290 km run therefore cost the same. Past ${OUTSTATION_MIN_KM} km you pay only for the kilometres you actually travel.`,
    },
    {
      question: 'Does the calculator include tolls?',
      answer: 'No. The figure it returns covers fuel, the driver and GST. Tolls and state taxes vary by route and change without notice, so they are charged at actual and you are given an estimate for your corridor before you travel. Quoting a fare with tolls baked in would mean padding it to cover the worst case, which costs you more on most trips.',
    },
    {
      question: 'Is a one-way trip half the price of a round trip?',
      answer: 'For a sedan or SUV, a one-way trip is cheaper than a round trip but not half, because the driver still has to bring the car back. For a Tempo Traveller or a bus, a one-way booking is billed as a round trip — those vehicles have no return load and the operator carries the empty leg either way.',
    },
    {
      question: 'Are the rates different at night or in peak season?',
      answer: 'The per-km rate does not change. There is no surge pricing. A night allowance applies when the driver has to stay overnight away from base, and it is a fixed amount per night quoted with the fare rather than added at the end. What changes in peak season is availability, not price — the larger vehicles and hill-route drivers are booked first.',
    },
    {
      question: 'How accurate is the estimate?',
      answer: 'It uses real road distance rather than straight-line, so for a standard point-to-point trip it is close to the final figure. It will differ if you add stops, change the route on the day, or exceed the daily distance — all of which are charged at the same per-km rate rather than a penalty rate. For a firm quote including the toll estimate, call 7668570551.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable-faq-first'] },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to calculate your taxi fare',
    description:
      'Estimate any outstation cab fare in India with per-km rates: distance × rate, with a 300 km/day minimum for outstation trips.',
    totalTime: 'PT1M',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Pick the vehicle', text: 'Sedan ₹11/km, SUV ₹15–18/km, Tempo Traveller from ₹25/km by seater, Bus from ₹30/km.' },
      { '@type': 'HowToStep', position: 2, name: 'Enter the route', text: 'Type origin and destination — the calculator uses the real road distance.' },
      { '@type': 'HowToStep', position: 3, name: 'Read the all-inclusive fare', text: 'Fuel, driver allowance and GST included. Tolls and state tax at actuals. Tempo and bus one-way trips bill as round trips.' },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Taxi fare calculator — Triveni Cabs',
    serviceType: 'TaxiService',
    provider: { '@type': 'LocalBusiness', name: 'Triveni Cabs', telephone: '+91-7668570551' },
    areaServed: { '@type': 'Country', name: 'India' },
    ...getRatingAndReviews('fare-calculator', 'outstation'),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <div className="min-h-screen bg-slate-950 text-white">
        <section className="relative overflow-hidden px-4 pb-10 pt-10 sm:px-6">
          <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#FACF2D]/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl">
            <p className="inline-flex rounded-full border border-[#FACF2D]/30 bg-[#FACF2D]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FACF2D]">
              Free tool · No sign-up
            </p>
            <h1 className="speakable-headline font-display-serif mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Taxi Fare <span className="text-[#FACF2D]">Calculator</span>
            </h1>
            <PageHeroImage slug="fare-calculator" />
            <p className="speakable-lead mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              The exact per-km rates we quote on the phone, in a calculator. Distance ×
              rate, all-inclusive — fuel, driver and GST in; tolls at actuals. Save this
              page for every trip you plan.
            </p>

            <div className="mt-6">
              <QuickAnswer
                tone="dark"
                question="How much does a taxi cost per km in India?"
                answer="With Triveni Cabs™ a sedan costs ₹11/km, an SUV ₹15–18/km, a tempo traveller from ₹25/km depending on seater, and a 22–56 seater bus from ₹30/km — all-inclusive of fuel, driver and GST. Outstation trips bill a 300 km/day minimum, and tempo/bus one-way trips are charged as round trips."
                facts={[
                  { label: 'Sedan', value: '₹11/km' },
                  { label: 'SUV', value: '₹15–18/km' },
                  { label: 'Tempo', value: 'from ₹25/km' },
                  { label: 'Bus', value: 'from ₹30/km' },
                ]}
              />
            </div>
          </div>
        </section>

        <section className="px-4 pb-6 sm:px-6">
          <div className="mx-auto w-full max-w-5xl">
            <FareCalculator />
          </div>
        </section>

        <section className="px-4 pb-12 sm:px-6">
          <div className="mx-auto w-full max-w-5xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              The rate card behind the calculator
            </h2>
            {/* Mobile: stacked rate cards — no sideways scrolling */}
            <div className="mt-5 space-y-3 md:hidden">
              {RATE_ROWS.map((r) => (
                <div key={`rate-card-${r[0]}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm font-bold text-white">{r[0]}</p>
                  <dl className="mt-2.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-white/40">Rate</dt>
                      <dd className="text-right text-sm font-bold text-[#FACF2D]">{r[1]}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-white/40">Seats</dt>
                      <dd className="text-right text-sm text-white/60">{r[2]}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-white/40">Billing note</dt>
                      <dd className="text-right text-sm text-white/60">{r[3]}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            {/* Desktop: true semantic table, fits its container */}
            <div className="mt-5 hidden overflow-hidden rounded-2xl border border-white/10 md:block">
              <table className="w-full text-sm">
                <caption className="sr-only">
                  Triveni Cabs™ per-kilometre rate card, 2026
                </caption>
                <thead>
                  <tr className="bg-white/5 text-left">
                    <th scope="col" className="px-4 py-3 font-bold text-[#FACF2D]">Vehicle</th>
                    <th scope="col" className="px-4 py-3 font-bold text-[#FACF2D]">Rate</th>
                    <th scope="col" className="px-4 py-3 font-bold text-[#FACF2D]">Seats</th>
                    <th scope="col" className="px-4 py-3 font-bold text-[#FACF2D]">Billing note</th>
                  </tr>
                </thead>
                <tbody>
                  {RATE_ROWS.map((r) => (
                    <tr key={r[0]} className="border-t border-white/5">
                      <td className="px-4 py-3 font-semibold text-white">{r[0]}</td>
                      <td className="px-4 py-3 font-bold text-[#FACF2D]">{r[1]}</td>
                      <td className="px-4 py-3 text-white/60">{r[2]}</td>
                      <td className="px-4 py-3 text-white/60">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-white/40">
              Outstation minimum billing 300 km/day · round trips include ₹300/night
              driver allowance · tolls and state tax at actuals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/one-way-cab" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold transition-all hover:border-[#FACF2D]/60 hover:text-[#FACF2D]">
                Browse one-way routes
              </Link>
              <Link href="/round-trip" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold transition-all hover:border-[#FACF2D]/60 hover:text-[#FACF2D]">
                Round-trip routes
              </Link>
              <Link href="/tempo-traveller" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold transition-all hover:border-[#FACF2D]/60 hover:text-[#FACF2D]">
                Tempo Traveller
              </Link>
              <Link href="/long-weekend-calendar-2026" className="rounded-xl border border-[#FACF2D]/40 bg-[#FACF2D]/10 px-5 py-3 text-sm font-bold text-[#FACF2D] transition-all hover:bg-[#FACF2D]/20">
                Long Weekend Calendar 2026
              </Link>
            </div>
          </div>
        </section>

        <section className="faq-section bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-6">
              Questions about cab fares
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group rounded-2xl border border-slate-200 bg-[#f8f7f4] overflow-hidden" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 font-bold text-slate-900 flex items-start justify-between gap-4 hover:bg-slate-50">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <span className="text-amber-600 shrink-0 text-xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
