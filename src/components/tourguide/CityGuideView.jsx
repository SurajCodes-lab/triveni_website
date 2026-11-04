// src/components/tourguide/CityGuideView.jsx
//
// The eight city guide-hire pages. These are the broadest page in the family —
// the one that answers "tour guide in Jaipur" rather than "Spanish-speaking
// guide in Jaipur" — so they carry the whole language table rather than one
// language, and they are the hub the eighty city-and-language pages link up to.
//
// The city layer here is the same data the city-and-language pages use, laid out
// differently: the rate table is ten rows rather than one, the monuments get
// flip cards as well as the carousel and the table, and the page ends on the
// language grid rather than on a single cross-link.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  GuideShell, GuideHero, Section, SectionHead, PullQuote,
  RateGrid, MonumentFlipCards, MonumentTable, MonumentCarousel,
  ItineraryRail, IncludesPanel, LinkChipGrid, LanguageMarquee, LicenceCard,
  CtaBand, tgStyles as styles,
} from './TourGuideKit';
import { getPalette, getMotif } from './guideTheme';
import { FAQSection } from '@/components/seo/FAQSection';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function CityGuideView({
  city, monuments, ticketed, rates, vehicleLabels, licence, languages,
  languageLinks, monumentPageLinks, otherCities, cityLinks, faqs, url, schema,
  halfDayFactor,
}) {
  const palette = getPalette(city.key);
  const motif = getMotif('city');

  const closures = monuments.filter((m) => m.closedOn);
  const unesco = monuments.filter((m) => m.unesco);
  // `languages` arrives sorted cheapest-first with both rates attached, so the
  // range in the hero lead is read off the data rather than restated.
  const cheapest = languages[0];
  const dearest = languages[languages.length - 1];

  const waText =
    `Hi Triveni Cabs, I would like a licensed tour guide in ${city.name}. ` +
    `Dates: ___. Language: ___. Half day or full day: ___. Group size: ___.`;

  const includes = [
    `A Ministry-of-Tourism licensed Regional Level Guide for the ${city.licenceRegion}`,
    'The guide’s licence card photographed and sent on WhatsApp at confirmation, before anything is paid',
    'An AC vehicle with a driver on the published rental package, if you take the bundled rate',
    'Driver waiting at every stop for the full package duration — no re-booking between sights',
    'Fuel, tolls within the package distance, parking at the monuments, and the driver’s allowance',
    'Ticket-counter help: which tier to buy, which gate to use, and which queue is the short one',
  ];

  const excludes = [
    `Monument entry tickets, paid at the gate — the ${city.name} figures are in the table on this page`,
    'Meals, shopping and any optional activity during the day',
    'Distance beyond the package’s included kilometres, at the published per-km rate',
    'Guide and driver gratuity, customary but never compulsory',
    'Monument camera or video charges where the monument levies them',
  ];

  return (
    <GuideShell palette={palette}>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <SetStickyCta
        price={`from ${rupees(rates.guideOnly.halfDay)}`}
        label={`Tour guide · ${city.name}`}
        whatsappText={waText}
      />

      <GuideHero
        palette={palette}
        motif={motif}
        image={city.hero}
        imageAlt={city.heroAlt}
        eyebrow={`Licensed tour guides · ${city.name}, ${city.state}`}
        title="Hire a tour guide in"
        titleAccent={city.name}
        lead={
          `A licensed guide in ${city.name} is ${rupees(rates.guideOnly.fullDay)} for a full day of eight hours and ` +
          `${rupees(rates.guideOnly.halfDay)} for a half day of four, in English — ${languages.length} languages are ` +
          `available, from ${rupees(cheapest.dayRate)} to ${rupees(dearest.dayRate)} a day. ` +
          `This page carries all ${monuments.length} of the city's main monuments with their entry fees and opening hours, ` +
          `a half-day and a full-day itinerary, and the licence basis you can check before you pay.`
        }
        chips={[
          { label: 'Full day · 8 hours', value: rupees(rates.guideOnly.fullDay) },
          { label: 'Half day · 4 hours', value: rupees(rates.guideOnly.halfDay) },
          { label: 'Languages', value: `${languages.length} available` },
          { label: 'Monuments covered', value: String(monuments.length) },
        ]}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Tour guides', href: '/tour-guide' },
          { label: `${city.name} tour guide` },
        ]}
        waText={waText}
        ctaLabel={`Check guide availability in ${city.name}`}
      />

      {/* ---------------- 1. Guiding here ---------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
          <div>
            <SectionHead
              num="01"
              eyebrow={`Guiding in ${city.name}`}
              title={`What a guide is actually for in ${city.name}`}
            />
            <PullQuote cite={`${city.name}, ${city.state}`}>{city.guidingNote}</PullQuote>
            <p className="text-[15px] leading-relaxed text-slate-700">
              <strong className="font-bold text-slate-900">Orientation.</strong> {city.orientation}
            </p>
            {unesco.length > 0 && (
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                <strong className="font-bold text-slate-900">
                  {unesco.length} UNESCO World Heritage {unesco.length === 1 ? 'site' : 'sites'}.
                </strong>{' '}
                {unesco.map((m) => m.name).join(', ')} — all of which admit a licensed guide and turn an unlicensed one
                away at the ticket gate.
              </p>
            )}
          </div>

          <figure
            className={`${styles.reveal} ${styles.tilt} relative aspect-[4/3] overflow-hidden rounded-2xl`}
            data-reveal
            data-tilt="6"
          >
            <Image
              src={city.gallery[0]?.src || city.hero}
              alt={city.gallery[0]?.alt || city.heroAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover"
            />
            <div className={styles.sheen} />
          </figure>
        </div>
      </Section>

      {/* ---------------- 2. The rate ---------------- */}
      <Section alt>
        <SectionHead
          num="02"
          eyebrow="What it costs"
          title={`Guide rates in ${city.name}`}
          intro={
            `The fee below is for an English-speaking guide. The guide fee is set by language rather than by city, so ` +
            `the ten-language table underneath applies in ${city.name} exactly as it does in Delhi. The vehicle half of a ` +
            `bundled day is the site's published 4 hr / 40 km and 8 hr / 80 km rental package — every total here is two ` +
            `published rates added together.`
          }
        />
        <RateGrid
          rates={rates}
          vehicleLabels={vehicleLabels}
          note={`The half-day guide fee is ${Math.round(halfDayFactor * 100)}% of the day rate, rounded up to the nearest ₹50. Monument entry is extra and listed by monument below.`}
        />

        <div className="mt-10">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
            All ten languages, in {city.name}
          </h3>
          <div className={`${styles.reveal} ${styles.tableWrap}`} data-reveal>
            <table className={styles.table}>
              <caption className="sr-only">Guide day and half-day rates by language in {city.name}</caption>
              <thead>
                <tr>
                  <th scope="col">Language</th>
                  <th scope="col">Half day</th>
                  <th scope="col">Full day</th>
                  <th scope="col">Who it serves</th>
                  <th scope="col">Page</th>
                </tr>
              </thead>
              <tbody>
                {languages.map((l) => (
                  <tr key={l.key}>
                    <th scope="row" className="text-left font-bold text-slate-900">
                      {l.name}{' '}
                      <span className="font-normal text-slate-400" lang={l.bcp47}>
                        {l.nativeName}
                      </span>
                    </th>
                    <td className={styles.num}>{rupees(l.halfDayRate)}</td>
                    <td className={`${styles.num} font-bold`}>{rupees(l.dayRate)}</td>
                    <td className="max-w-xs text-[13px] text-slate-600">{l.markets}</td>
                    <td>
                      {l.href ? (
                        <Link href={l.href} className="font-semibold underline decoration-2 underline-offset-4">
                          {l.name} in {city.name}
                        </Link>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ---------------- 3. The monuments ---------------- */}
      <Section>
        <SectionHead
          num="03"
          eyebrow="What you will see"
          title={`${city.name}'s monuments, and what they cost at the gate`}
          intro={
            `Every figure is taken from this site's own published guide to that monument, linked from each card and row. ` +
            `${closures.length > 0
              ? `Plan around the closures: ${closures.map((m) => `${m.name} on ${m.closedOn}`).join(', ')}.`
              : 'None of them closes for a weekly rest day.'}`
          }
        />

        <MonumentCarousel palette={palette} monuments={monuments} label={`${city.name} monuments`} />

        <div className="mt-12">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
            Turn a card for the guide’s part
          </h3>
          <MonumentFlipCards monuments={monuments} />
        </div>

        <div className="mt-12">
          <MonumentTable monuments={monuments} cityName={city.name} />
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {ticketed.length} of {monuments.length} carry a published entry fee. Where one is not shown it is because this
            site holds no verified figure for it, and a gap is better than an unchecked number.
          </p>
        </div>

        {monumentPageLinks.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Do you need a guide at each one? An honest answer per monument
            </h3>
            <LinkChipGrid items={monumentPageLinks} columns="three" />
          </div>
        )}
      </Section>

      {/* ---------------- 4. The two days ---------------- */}
      <Section alt>
        <SectionHead
          num="04"
          eyebrow="The shape of the day"
          title={`A half day and a full day in ${city.name}`}
          intro="Both plans are written against this city's own monument opening hours, which is why the start times are what they are."
        />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ItineraryRail plan={city.halfDay} label={`Half day · ${rupees(rates.guideOnly.halfDay)} guide`} />
          <ItineraryRail plan={city.fullDay} label={`Full day · ${rupees(rates.guideOnly.fullDay)} guide`} />
        </div>
      </Section>

      {/* ---------------- 5. Included / excluded ---------------- */}
      <Section>
        <SectionHead num="05" eyebrow="The fare, stated plainly" title="What is in the price and what is not" />
        <IncludesPanel includes={includes} excludes={excludes} />
      </Section>

      {/* ---------------- 6. The licence ---------------- */}
      <Section alt>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
          <LicenceCard
            palette={palette}
            language={null}
            licence={licence}
            dayRate={rates.guideOnly.fullDay}
            halfRate={rates.guideOnly.halfDay}
            region={city.licenceRegion}
          />
          <div>
            <SectionHead num="06" eyebrow="The credential" title="What a government guide licence is, and how to check one" />
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
              <p>{licence.what}</p>
              <p>{licence.whyItMatters}</p>
              <p>
                <strong className="font-bold text-slate-900">In {city.name}:</strong>{' '}
                {licence.regions[city.region]}
              </p>
            </div>
            <Link
              href="/licensed-tour-guides-india"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
              style={{ color: 'var(--tg-ink)' }}
            >
              The full licence explainer <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Section>

      {/* ---------------- 7. FAQ ---------------- */}
      <Section>
        <SectionHead num="07" eyebrow="Questions people ask" title={`Guides in ${city.name}`} />
        <div className="faq-answer">
          <FAQSection faqs={faqs} title="" variant="card" showSchema={false} defaultOpen={[0]} showContactCTA />
        </div>
      </Section>

      {/* ---------------- 8. Cross-links ---------------- */}
      <Section alt>
        <SectionHead
          num="08"
          eyebrow="Narrow it down"
          title="By language, by city, or by everything else here"
        />
        <div className="mb-10">
          <LanguageMarquee languages={languages} />
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              A specific language in {city.name}
            </h3>
            <LinkChipGrid items={languageLinks} columns="two" />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Guide hire in another city
            </h3>
            <LinkChipGrid items={otherCities} columns="two" />
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Everything else in {city.name}
            </h3>
            <LinkChipGrid items={cityLinks} columns="two" />
          </div>
          <div className="rounded-2xl border bg-white p-6" style={{ borderColor: 'var(--tg-line)' }}>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Before you book
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tour-guide-charges" className="font-semibold underline decoration-2 underline-offset-4">
                  The whole published rate card, all ten languages
                </Link>
              </li>
              <li>
                <Link href="/how-to-hire-a-tour-guide-in-india" className="font-semibold underline decoration-2 underline-offset-4">
                  How to hire a guide in India, step by step
                </Link>
              </li>
              <li>
                <Link href="/licensed-tour-guides-india" className="font-semibold underline decoration-2 underline-offset-4">
                  Licensed against unlicensed, and why it matters at the gate
                </Link>
              </li>
              <li>
                <Link href="/private-tour-with-guide-and-driver" className="font-semibold underline decoration-2 underline-offset-4">
                  Guide, vehicle and driver on one price
                </Link>
              </li>
              <li>
                <Link href="/our-tour-guides" className="font-semibold underline decoration-2 underline-offset-4">
                  The guides, by language and region
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        palette={palette}
        title={`Book a licensed guide in ${city.name}`}
        body={
          `Send your dates, the language you want and whether you need half a day or a full one. We come back with a ` +
          `licensed guide, a photograph of their licence card, and the total in writing before anything is paid — from ` +
          `${rupees(rates.guideOnly.halfDay)} for a half day in English.`
        }
        waText={waText}
      />
    </GuideShell>
  );
}
