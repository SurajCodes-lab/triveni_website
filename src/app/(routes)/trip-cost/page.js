// Index page for the /trip-cost family.
//
// Week 57: the last of seven dynamic-segment families that had a [route] child
// and no index page. /trip-cost returned 404 while all 44 of its corridor
// children worked, so nothing linked them from a hub and the only crawl path
// in was whatever internal links happened to exist elsewhere.
//
// Every figure is read from corridorTripCostData — the same records the child
// pages render — so this hub cannot quote a cost its own child contradicts.
// Fields are read defensively because the dataset carries both forward and
// reverse corridors and the reverse ones are derived.
import Link from '@/components/ui/CanonicalLink';
import { Phone, ArrowRight, Star, Shield, Clock, Route } from '@/components/ui/icons';
import TrackedCta from '@/components/ui/TrackedCta';
import { getCorridorTripCost, getAllCorridorTripCostSlugs } from '@/utilis/corridorTripCostData';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';
import { getRatingAndReviews } from '@/lib/seo/review-helpers';
import { OUTSTATION_MIN_KM, PER_KM } from '@/utilis/pricing';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const SLUG = 'trip-cost';
const HERO = '/images/sightseeing/Golden_Triangle/Golden_triangle_hero_section.jpg';

function rows() {
  return (getAllCorridorTripCostSlugs() || [])
    .map((slug) => {
      const c = getCorridorTripCost(slug);
      if (!c?.origin || !c?.destination) return null;
      return {
        slug,
        origin: c.origin,
        destination: c.destination,
        duration: c.duration || '',
        highway: c.highway || '',
        toll: c.toll,
        allIn: c.allInSedanDisplay || (c.allInSedan ? `₹${Number(c.allInSedan).toLocaleString('en-IN')}` : null),
        allInRaw: Number(c.allInSedan) || null,
        isReverse: Boolean(c.reverseOf),
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.allInRaw || 0) - (b.allInRaw || 0) || a.destination.localeCompare(b.destination));
}

export async function generateMetadata() {
  const rs = rows();
  const priced = rs.filter((r) => r.allInRaw);
  const lo = priced.length ? priced[0].allIn : null;
  const title = tightenTitle(`Trip Cost Calculator | ${rs.length} Routes Priced All-In`);
  const description = `What a trip actually costs on ${rs.length} North India corridors — fare, toll and the daily minimum, totalled${lo ? `, from ${lo}` : ''}. Nothing added after you book. Call 7668570551.`;
  return {
    title,
    description: tightenDescription(description),
    alternates: { canonical: `${BASE}/${SLUG}` },
    openGraph: {
      title: `${title} | Triveni Cabs™`,
      description,
      url: `${BASE}/${SLUG}`,
      type: 'website',
      images: [HERO],
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Page() {
  const rs = rows();
  const url = `${BASE}/${SLUG}`;
  const priced = rs.filter((r) => r.allInRaw);
  const cheapest = priced[0] || null;
  const dearest = priced[priced.length - 1] || null;
  const withToll = rs.filter((r) => r.toll).length;

  const faqs = [
    {
      question: 'What does "trip cost" include that a fare does not?',
      answer: `A fare is the per-kilometre charge for the car. A trip cost is what you actually hand over: that fare plus the tolls on the corridor, with the ${OUTSTATION_MIN_KM} km daily minimum already applied. The fare covers fuel, the driver and GST at ₹${PER_KM.sedan}/km for a sedan; tolls are the part most quotes leave out, which is why a cheap-looking fare can arrive dearer than a higher one on a corridor with fewer plazas.`,
    },
    {
      question: 'Why do two routes of similar length cost different amounts?',
      answer: `Tolls. Two corridors of the same distance can differ by several hundred rupees depending on how many plazas sit on them and whether the route uses an expressway. The expressway is usually faster and dearer; the trunk road is slower and cheaper. Each corridor page sets out which applies.`,
    },
    {
      question: `Why is there a ${OUTSTATION_MIN_KM} km minimum?`,
      answer: `The car is committed to you for the day and has to return to base whether you use the distance or not, so outstation travel bills a minimum of ${OUTSTATION_MIN_KM} km per day. In practice every sedan trip shorter than that costs the same. Past ${OUTSTATION_MIN_KM} km you pay only for what you travel.`,
    },
    {
      question: 'Are these costs for one way or a round trip?',
      answer: 'One way, unless the corridor page says otherwise. For a same-day return the round trip is usually better value per kilometre, because the return leg is already inside the daily minimum. If you are staying several days, one-way each direction is normally cheaper than holding the car.',
    },
    {
      question: 'Will the final bill match the figure shown?',
      answer: 'For a standard point-to-point run, closely. It will differ if you add stops, change the route on the day, or exceed the daily distance — all charged at the same per-km rate rather than a penalty rate. Tolls are billed at actual with the receipts, so if a plaza rate has changed since we published you pay the real figure, not ours.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable-faq-first'] },
  };

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Trip costs by corridor',
    numberOfItems: rs.length,
    itemListElement: rs.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${r.origin} to ${r.destination} trip cost`,
      url: `${BASE}/${SLUG}/${r.slug}`,
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    serviceType: 'Outstation trip cost estimates',
    name: 'Trip cost by corridor',
    description: `All-in trip costs across ${rs.length} North India corridors, fare and toll totalled.`,
    provider: { '@id': `${BASE}/#localbusiness` },
    ...(cheapest ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: String(cheapest.allInRaw) } } : {}),
    ...getRatingAndReviews(SLUG, 'outstation'),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Trip cost', item: url },
    ],
  };

  const article = getArticleSchema({
    headline: 'Trip Cost by Corridor — Fare and Toll, Totalled',
    description: `What a trip actually costs across ${rs.length} North India corridors.`,
    slug: SLUG,
    image: HERO,
    datePublished: '2025-06-01',
    dateModified: getTodayDate(),
  });

  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);

  return (
    <>
      {[breadcrumb, serviceSchema, faqSchema, itemList, article, speakable].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="min-h-screen bg-[#f8f7f4]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <img
            src={HERO}
            alt="Outstation corridors across North India"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-slate-950/70" />
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-white/60">
              <Link href="/" className="hover:text-white/90">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white/90">Trip cost</span>
            </nav>

            <h1 className="speakable-headline font-display-serif text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
              What the trip actually costs
            </h1>

            <p className="speakable-lead direct-answer mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/75" data-snippet-type="direct-answer">
              A fare is the per-kilometre charge for the car. A <strong>trip cost</strong> is what you
              actually hand over — the fare at ₹{PER_KM.sedan}/km for a sedan, plus the tolls on that
              corridor, with the {OUTSTATION_MIN_KM} km daily minimum already applied. Tolls are the
              part most quotes leave out, which is why a cheap-looking fare can arrive dearer than a
              higher one on a road with fewer plazas. {rs.length} corridors are totalled below
              {cheapest && dearest ? `, from ${cheapest.allIn} to ${dearest.allIn}` : ''}.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <TrackedCta type="call" location="trip_cost_hub_hero" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FACF2D] px-6 py-3.5 text-sm font-bold text-slate-900 transition-all hover:bg-amber-300">
                <Phone className="h-4 w-4" /> Call 7668570551
              </TrackedCta>
              <TrackedCta type="whatsapp" location="trip_cost_hub_hero" message="I want the all-in cost for a trip" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15">
                WhatsApp a route <ArrowRight className="h-4 w-4" />
              </TrackedCta>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 text-[#FACF2D]" /> 4.9 from 354 reviews</span>
              <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-emerald-400" /> Nothing added after booking</span>
              <span className="inline-flex items-center gap-1.5"><Route className="h-3.5 w-3.5 text-sky-400" /> {rs.length} corridors</span>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="border-t border-slate-200/70 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              {rs.length} corridors, cheapest first
            </h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
              Sedan, one way, fare and toll totalled.{withToll > 0 ? ` Toll figures are published for ${withToll} of these corridors; where a plaza rate is not confirmed the cost shown is the fare alone and the page says so.` : ''} Parking and state entry
              fees, where they apply, are charged at actual.
            </p>

            <div className="mt-6 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full border-collapse text-sm" style={{ minWidth: 640 }}>
                <caption className="sr-only">All-in trip cost by corridor</caption>
                <thead>
                  <tr className="text-left">
                    {['Corridor', 'Drive time', 'Highway', 'All-in, sedan'].map((h) => (
                      <th key={h} scope="col" className="border border-slate-700 bg-slate-900 px-3 py-3 font-semibold text-white align-top" style={{ minWidth: 92, wordBreak: 'normal' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rs.map((r, i) => (
                    <tr key={r.slug} className={i % 2 ? 'bg-white' : 'bg-slate-50/70'}>
                      <td className="border border-slate-200 px-3 py-3 align-top" style={{ minWidth: 92 }}>
                        <Link href={`/${SLUG}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">
                          {r.origin} → {r.destination}
                        </Link>
                      </td>
                      <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">{r.duration || '—'}</td>
                      <td className="border border-slate-200 px-3 py-3 align-top text-slate-500 text-xs">{r.highway || '—'}</td>
                      <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap font-bold text-amber-700">{r.allIn || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section border-t border-slate-200/70">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="mb-6 text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              Questions about trip costs
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.question} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-bold text-slate-900 hover:bg-slate-50">
                    <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                    <span className="shrink-0 text-xl leading-none text-amber-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED */}
        <section className="border-t border-slate-200/70 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <h2 className="mb-5 text-lg font-bold text-slate-700">Related</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: '/fare-calculator', label: 'Fare calculator', desc: 'Work out any route' },
                { href: '/toll-cost', label: 'Toll costs', desc: 'Plaza by plaza' },
                { href: '/distance', label: 'Distances', desc: 'Road distance and drive time' },
                { href: '/outstation-cabs', label: 'Outstation cabs', desc: 'How the billing works' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-xl border border-slate-200 bg-[#f8f7f4] px-4 py-3 transition-all hover:border-amber-300 hover:bg-white">
                  <div className="text-sm font-semibold text-slate-900">{l.label}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{l.desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
