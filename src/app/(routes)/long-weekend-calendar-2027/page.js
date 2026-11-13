// /long-weekend-calendar-2027 — created Week 57.
//
// The 2026 calendar has two windows left on it (25–27 Dec and 1–3 Jan) and is
// dead content from January. "Long weekends 2027" searches begin ramping in
// November, so the URL wants to exist and be indexed now rather than in March.
//
// The page leads on what the arithmetic actually says, which is unflattering
// and therefore worth saying: 2027 is a poor year for fixed-date holidays.
// Three of the five fall on a weekend. Only two produce a break, and one of
// those needs a day of leave.
//
// Lunar festival dates — Holi, Diwali, Janmashtami, Raksha Bandhan — are NOT
// on this page. They cannot be derived arithmetically and were not verifiable
// here, and a wrong festival date makes somebody book the wrong week off work.
// The page says so plainly instead of padding itself with guesses.
import Link from '@/components/ui/CanonicalLink';
import { Calendar, Phone, ArrowRight, Star, Shield, Clock } from '@/components/ui/icons';
import TrackedCta from '@/components/ui/TrackedCta';
import {
  FIXED_HOLIDAYS_2027,
  USABLE_2027,
  WASTED_2027,
  FESTIVALS_PENDING_2027,
} from '@/utilis/longWeekends2027';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getArticleSchema, getTodayDate } from '@/lib/seo/speakable-helpers';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const SLUG = 'long-weekend-calendar-2027';
const HERO = '/images/sightseeing/Mussoorie/Mussoorie_Hero_section.jpg';

export async function generateMetadata() {
  const title = tightenTitle('Long Weekends 2027: Only Two Work — Here Is the Maths');
  const description = `Three of 2027's five fixed national holidays fall on a weekend. Only New Year (Fri–Sun) and Republic Day (4 days for one day's leave) produce a break. Plan early.`;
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
  const url = `${BASE}/${SLUG}`;
  const best = USABLE_2027.reduce((a, b) => (b.spanDays > (a?.spanDays || 0) ? b : a), null);

  const faqs = [
    {
      question: 'How many long weekends are there in 2027?',
      answer: `From the fixed-date national holidays, only two. New Year's Day falls on a Friday, giving 1–3 January off with no leave at all, and Republic Day falls on a Tuesday, so one day of leave on Monday 25 January turns it into a four-day break from the 23rd. The other three fixed holidays — Independence Day, Gandhi Jayanti and Christmas — all land on a Saturday or Sunday in 2027 and gain you nothing. Additional long weekends will come from the festival calendar, whose dates are lunar and confirmed closer to the time.`,
    },
    {
      question: 'Why do three holidays fall on a weekend in 2027?',
      answer: 'Chance. A fixed date moves forward one weekday each year, or two across a leap year, so each holiday cycles through the week. 2027 happens to be the year Independence Day (15 August), Gandhi Jayanti (2 October) and Christmas all land on a Saturday or Sunday at once. It is an unusually poor year; 2028 moves every one of them on.',
    },
    {
      question: 'Which is the best break to plan around?',
      answer: `Republic Day. One day of leave on Monday 25 January buys four days from Saturday 23rd to Tuesday 26th, and late January is excellent travelling weather in the plains and Rajasthan — cool, clear and before the heat. It is the single most efficient leave day in the 2027 calendar.`,
    },
    {
      question: 'Where can I get to in three or four days?',
      answer: 'Three days comfortably reaches Rishikesh, Haridwar, Jaipur, Agra or Shimla from Delhi. Four days opens up Udaipur, Amritsar, Jim Corbett, the Kumaon lakes or Dharamshala without the trip being all driving. Beyond that you want five or more, which in 2027 means pairing leave with a festival date once those are confirmed.',
    },
    {
      question: 'Why are Holi and Diwali not on this page?',
      answer: 'Because their dates are lunar and we had no way to verify the 2027 dates when this page was written. A wrong festival date here would make somebody book the wrong week off work, which is worse than saying nothing. They will be added once confirmed rather than estimated.',
    },
    {
      question: 'When should I book a cab for a long weekend?',
      answer: 'Two to three weeks ahead for these windows. Long weekends are exactly when everyone travels at once, and the larger vehicles and hill-route drivers go first. Fares do not rise — there is no surge pricing — but availability tightens sharply, and Republic Day weekend is one of the busiest of the year.',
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
    name: '2027 fixed-date national holidays in India',
    numberOfItems: FIXED_HOLIDAYS_2027.length,
    itemListElement: FIXED_HOLIDAYS_2027.map((h, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${h.name} — ${h.weekday} ${h.date}`,
    })),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Long weekends 2027', item: url },
    ],
  };

  const article = getArticleSchema({
    headline: 'Long Weekends in 2027 — the Two That Work',
    description: "Three of 2027's five fixed national holidays fall on a weekend. The arithmetic, and what to do with it.",
    slug: SLUG,
    image: HERO,
    datePublished: getTodayDate(),
    dateModified: getTodayDate(),
  });

  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);

  return (
    <>
      {[breadcrumb, faqSchema, itemList, article, speakable].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="min-h-screen bg-[#f8f7f4]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <img
            src={HERO}
            alt="Hill station travel on a long weekend in North India"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-slate-950/70" />
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-white/60">
              <Link href="/" className="hover:text-white/90">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white/90">Long weekends 2027</span>
            </nav>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
              <Calendar className="h-3.5 w-3.5" /> 2027 planning
            </div>

            <h1 className="speakable-headline font-display-serif text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
              Long weekends in 2027 — only two of them work
            </h1>

            <p className="speakable-lead direct-answer mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/75" data-snippet-type="direct-answer">
              <strong className="text-white">
                Three of 2027&rsquo;s five fixed national holidays fall on a weekend
              </strong>{' '}
              — Independence Day on a Sunday, Gandhi Jayanti and Christmas both on a Saturday — so
              they gain you nothing. Only two produce a break:{' '}
              <strong className="text-white">New Year&rsquo;s Day</strong>, a Friday, giving 1&ndash;3
              January with no leave, and <strong className="text-white">Republic Day</strong>, a
              Tuesday, where one day off on Monday 25 January buys four days from the 23rd. That
              makes Republic Day the single most efficient leave day of the year.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <TrackedCta type="call" location="lw2027_hero" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FACF2D] px-6 py-3.5 text-sm font-bold text-slate-900 transition-all hover:bg-amber-300">
                <Phone className="h-4 w-4" /> Call 7668570551
              </TrackedCta>
              <TrackedCta type="whatsapp" location="lw2027_hero" message="I want to plan a 2027 long weekend trip" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15">
                Plan a trip <ArrowRight className="h-4 w-4" />
              </TrackedCta>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 text-[#FACF2D]" /> 4.9 from 354 reviews</span>
              <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-emerald-400" /> No surge pricing</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-sky-400" /> 24/7 dispatch</span>
            </div>
          </div>
        </section>

        {/* THE TWO THAT WORK */}
        <section className="border-t border-slate-200/70 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              The two breaks worth planning around
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {USABLE_2027.map((h) => (
                <div key={h.id} className="rounded-2xl border border-emerald-300 bg-emerald-50/60 p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {h.windowDays} · {h.spanDays} days
                  </div>
                  <div className="mt-1 text-2xl font-black text-slate-900">{h.window}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-600">
                    {h.name} · {h.weekday}
                  </div>
                  <div className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200">
                    {h.leaveDays === 0 ? 'No leave needed' : `${h.leaveDays} day of leave`}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{h.verdict}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.idea}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE FULL TABLE */}
        <section className="border-t border-slate-200/70">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              All five fixed holidays, and where they land
            </h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
              A fixed date moves forward one weekday a year, so each holiday cycles through the
              week. 2027 is the year three of them land on a weekend at once — unlucky, and worth
              knowing before you plan leave around them.
            </p>

            <div className="mt-6 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full border-collapse text-sm" style={{ minWidth: 620 }}>
                <caption className="sr-only">2027 fixed national holidays and the breaks they create</caption>
                <thead>
                  <tr className="text-left">
                    {['Holiday', 'Date', 'Day', 'Leave needed', 'Days off'].map((h) => (
                      <th key={h} scope="col" className="border border-slate-700 bg-slate-900 px-3 py-3 font-semibold text-white align-top" style={{ minWidth: 92, wordBreak: 'normal' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FIXED_HOLIDAYS_2027.map((h, i) => (
                    <tr key={h.id} className={h.spanDays === 0 ? 'bg-slate-100/70' : i % 2 ? 'bg-white' : 'bg-slate-50/70'}>
                      <td className="border border-slate-200 px-3 py-3 align-top font-semibold text-slate-900">{h.name}</td>
                      <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">
                        {new Date(`${h.date}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })}
                      </td>
                      <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">{h.weekday}</td>
                      <td className="border border-slate-200 px-3 py-3 align-top whitespace-nowrap text-slate-700">
                        {h.spanDays === 0 ? '—' : h.leaveDays === 0 ? 'None' : `${h.leaveDays} day`}
                      </td>
                      <td className={`border border-slate-200 px-3 py-3 align-top whitespace-nowrap font-bold ${h.spanDays === 0 ? 'text-slate-400' : 'text-emerald-700'}`}>
                        {h.spanDays === 0 ? 'Weekend only' : `${h.spanDays} days`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {WASTED_2027.length > 0 && (
              <p className="mt-4 text-sm text-slate-600">
                <strong className="text-slate-900">{WASTED_2027.length} of {FIXED_HOLIDAYS_2027.length} gain you nothing:</strong>{' '}
                {WASTED_2027.map((h) => h.name).join(', ')}. Every weekday above was calculated,
                not copied — 1 January 2027 is a Friday and the rest follow from it.
              </p>
            )}
          </div>
        </section>

        {/* THE HONEST GAP */}
        {FESTIVALS_PENDING_2027 && (
          <section className="border-t border-slate-200/70 bg-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
              <h2 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
                What is missing from this page, and why
              </h2>
              <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm sm:text-base leading-relaxed text-slate-700">
                <p>
                  India&rsquo;s best long weekends are not the fixed holidays — they are the
                  festivals. <strong className="text-slate-900">Holi, Diwali, Janmashtami, Raksha
                  Bandhan, Ganesh Chaturthi and Eid</strong> move every year because they follow
                  lunar calendars, and in a year as poor as 2027 for fixed dates, they are where
                  the good breaks will come from.
                </p>
                <p className="mt-3">
                  They are not on this page because we could not verify the 2027 dates when it was
                  written, and a wrong date here would have somebody book the wrong week off work.
                  We would rather publish five holidays we are certain of than eleven we are not.
                  They will be added once confirmed.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="faq-section border-t border-slate-200/70">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
            <h2 className="mb-6 text-xl sm:text-3xl font-black tracking-tight text-slate-900">
              Questions about 2027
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

        {/* CTA + RELATED */}
        <section className="border-t border-slate-200/70 bg-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-black">
              {best ? `Planning the ${best.window} break?` : 'Planning a long weekend?'}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-white/70 sm:text-base">
              Fares do not rise on a long weekend — there is no surge pricing — but availability
              does tighten. Two to three weeks ahead is the right time to book.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <TrackedCta type="call" location="lw2027_footer" className="inline-flex items-center gap-2 rounded-full bg-[#FACF2D] px-7 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-amber-300">
                <Phone className="h-4 w-4" /> Call 7668570551
              </TrackedCta>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200/70 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
            <h2 className="mb-5 text-lg font-bold text-slate-700">Plan the trip</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: '/long-weekend-calendar-2026', label: 'Long weekends 2026', desc: 'What is left this year' },
                { href: '/where-to-go', label: 'Where to go by month', desc: 'The right place at the right time' },
                { href: '/weekend-getaways-from-delhi-by-car', label: 'Weekend getaways', desc: 'Within reach of Delhi' },
                { href: '/outstation-cabs', label: 'Outstation cabs', desc: 'Fares and how billing works' },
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
