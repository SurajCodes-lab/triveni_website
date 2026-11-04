// src/components/tourguide/GuideTourView.jsx
//
// The seven guided-tour pages: four consolidated single-day tours and three
// multi-day Golden Triangle itineraries.
//
// These differ from the city pages in one structural way — the itinerary is the
// page rather than a section of it — so the day-by-day rail is the first thing
// under the hero and everything else supports it. On a multi-day tour each day
// gets its own rail, and the guide-change note sits between them, because "why
// am I getting a different guide in Jaipur" is the question this itinerary
// actually raises.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  GuideShell, GuideHero, Section, SectionHead, PullQuote,
  RateGrid, MonumentTable, MonumentCarousel, ItineraryRail,
  IncludesPanel, LinkChipGrid, LicenceCard, CtaBand, tgStyles as styles,
} from './TourGuideKit';
import { getPalette, getMotif } from './guideTheme';
import { FAQSection } from '@/components/seo/FAQSection';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function GuideTourView({
  tour, city, monuments, rates, vehicleLabels, licence, faqs,
  priced, siblingTours, cityLinks, languageLinks, url, schema,
}) {
  const palette = getPalette(tour.cityKey);
  const motif = getMotif(tour.kind === 'multi' ? 'city' : 'monument');
  const multi = tour.kind === 'multi';

  const waText =
    `Hi Triveni Cabs, I am interested in the ${tour.name}. Dates: ___. Language: ___. Group size: ___.`;

  const includes = multi
    ? [
        'An AC vehicle with an experienced driver for the whole trip, the same car and driver throughout',
        'All fuel, tolls, parking, interstate taxes and the driver’s allowance and night charges',
        'A Ministry-of-Tourism licensed guide on each sightseeing day, in the language you book',
        'The guide’s licence card photographed and sent before anything is paid',
        'Door-to-door pickup and drop, and a day-wise plan you can change as you go',
        '24-hour contact on the trip, with a number that reaches a person',
      ]
    : [
        `A Ministry-of-Tourism licensed guide for the ${tour.duration.toLowerCase()}, in the language you book`,
        'The guide’s licence card photographed and sent before anything is paid',
        'An AC vehicle with driver on the published rental package',
        'Driver waiting at every stop — no re-booking between monuments',
        'Fuel, tolls and parking within the package distance, and the driver’s allowance',
        'Ticket-counter help: which tier to buy, which gate to use, which queue is short',
      ];

  const excludes = multi
    ? [
        'Hotels and meals. We can arrange the hotels on request and will quote them separately',
        'Monument entry tickets, paid at the gate — the figures are on each city’s guide page',
        'Camera and video charges where a monument levies them',
        'Anything beyond the package distance, at the published per-km rate',
        'Guide and driver gratuity, customary but never compulsory',
      ]
    : [
        'Monument entry tickets, paid at the gate and listed on this page',
        'Meals, and anything you choose to buy during the day',
        'Distance beyond the package’s included kilometres, at the published per-km rate',
        'Camera and video charges where a monument levies them',
        'Gratuity. Customary in India, and the rate is complete without it',
      ];

  return (
    <GuideShell palette={palette}>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <SetStickyCta
        price={priced ? `from ${rupees(priced.from)}` : 'Quoted in writing'}
        label={tour.name}
        whatsappText={waText}
      />

      <GuideHero
        palette={palette}
        motif={motif}
        image={tour.hero}
        imageAlt={tour.heroAlt}
        eyebrow={multi ? `${tour.duration} · ${tour.cities.join(' · ')}` : `${tour.duration} · ${city.name}`}
        // A tour whose own name already contains "with" (the Ranthambore
        // itinerary) reads badly against the default accent — "Golden Triangle
        // with Ranthambore with a licensed guide" — so those records carry
        // their own heading split.
        title={tour.h1 || tour.name.replace(/ with a Guide$|, Guided$/i, '')}
        titleAccent={tour.h1Accent || 'with a licensed guide'}
        lead={tour.intro}
        chips={[
          { label: 'Duration', value: tour.duration },
          priced
            ? { label: multi ? 'From' : 'Full day, with car', value: rupees(priced.from) }
            : { label: 'Price', value: 'Quoted in writing' },
          { label: 'Monuments', value: String(tour.monuments.length) },
          { label: multi ? 'Cities' : 'Licence region', value: multi ? String(tour.cities.length) : city.licenceRegion },
        ]}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Tours with guide', href: '/tours-with-guide' },
          { label: tour.name },
        ]}
        waText={waText}
        ctaLabel="Check dates and availability"
      />

      {/* ---------------- 1. The itinerary ---------------- */}
      <Section>
        <SectionHead
          num="01"
          eyebrow={multi ? 'Day by day' : 'The plan'}
          title={multi ? `${tour.duration}, laid out` : `What the ${tour.duration.toLowerCase()} looks like`}
          intro={
            multi
              ? 'Start times are written against the monuments’ own opening hours rather than rounded, which is why ' +
                'some of them look early. The plan is flexible on the day — this is the version that works if you ' +
                'leave it alone.'
              : null
          }
        />

        <div className={multi ? 'grid gap-12 lg:grid-cols-2 lg:gap-x-16' : 'grid gap-12 md:grid-cols-2 md:gap-16'}>
          {tour.days.map((d, i) => (
            <ItineraryRail
              key={d.day}
              plan={{ title: d.day, note: d.note, stops: d.stops }}
              label={multi ? `Leg ${i + 1} of ${tour.days.length}` : d.day}
            />
          ))}
        </div>

        {tour.closureNote && (
          <div
            className={`${styles.reveal} mt-12 rounded-2xl border-l-4 bg-white p-6`}
            data-reveal
            style={{ borderColor: 'var(--tg-accent)' }}
          >
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-900">Closed days, and how we plan round them</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{tour.closureNote}</p>
          </div>
        )}

        {tour.guideChangeNote && (
          <PullQuote cite="Why the guide changes mid-tour">{tour.guideChangeNote}</PullQuote>
        )}
      </Section>

      {/* ---------------- 2. The monuments ---------------- */}
      <Section alt>
        <SectionHead
          num="02"
          eyebrow="What you will see"
          title={multi ? 'The monuments on this circuit' : `The monuments on this tour`}
          intro="Entry fees and opening hours are each monument’s own, taken from this site’s published guide to it."
        />
        <MonumentCarousel palette={palette} monuments={monuments} label="On this tour" />
        <div className="mt-12">
          <MonumentTable monuments={monuments} cityName={multi ? tour.cities.join(', ') : city.name} />
        </div>
      </Section>

      {/* ---------------- 3. The price ---------------- */}
      <Section>
        <SectionHead
          num="03"
          eyebrow="What it costs"
          title={priced ? 'The price, and what makes it up' : 'How this one is priced'}
          intro={
            priced
              ? multi
                ? `The published ${tour.pkg.label.toLowerCase()} package plus the guide’s day rate, times the number of days. ` +
                  `Both figures are already published on this site, and the total is the two added together.`
                : 'The guide fee plus the published local rental package. Two published figures, added together.'
              : null
          }
        />

        {priced && multi && (
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { label: 'Vehicle package', value: rupees(tour.pkg.price), sub: `${tour.pkg.label} — ${tour.pkg.vehicle}. Fuel, tolls, interstate taxes and driver included.` },
              { label: `Guide · ${priced.days} days`, value: rupees(priced.guideTotal), sub: `${rupees(rates.guideOnly.fullDay)} a day for an English-speaking licensed guide. Another language adds the difference from the rate card.` },
              { label: 'Total', value: rupees(priced.from), sub: 'Hotels, meals and monument tickets are separate. Hotels can be arranged on request.', feature: true },
            ].map((c, i) => (
              <div
                key={c.label}
                className={`${styles.reveal} ${styles.rateCard} ${c.feature ? styles.rateCardFeature : ''} ${styles.tilt} p-6`}
                data-reveal
                data-reveal-delay={i * 80}
                data-tilt="4"
              >
                <div className={styles.sheen} />
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: c.feature ? 'var(--tg-accent)' : 'var(--tg-ink)', opacity: c.feature ? 1 : 0.6 }}
                >
                  {c.label}
                </p>
                <p
                  className={`${styles.figure} mt-3 text-4xl font-bold sm:text-5xl`}
                  style={{ color: c.feature ? 'var(--tg-accent-warm)' : 'var(--tg-ink)' }}
                >
                  <span data-count={String(c.value).replace(/[^\d]/g, '')} data-count-prefix="₹">{c.value}</span>
                </p>
                <p className={`mt-3 text-[13px] leading-relaxed ${c.feature ? 'text-white/60' : 'text-slate-600'}`}>{c.sub}</p>
              </div>
            ))}
          </div>
        )}

        {priced && !multi && (
          <RateGrid
            rates={rates}
            vehicleLabels={vehicleLabels}
            note="English-speaking guide shown. Monument entry tickets are paid at the gate and are listed in the table above."
          />
        )}

        {!priced && (
          <div
            className={`${styles.reveal} rounded-2xl border-l-4 bg-white p-6 sm:p-8`}
            data-reveal
            style={{ borderColor: 'var(--tg-accent)' }}
          >
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-900">
              Why there is no package price on this page
            </h3>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700">
              <p>
                Two parts of this trip are not ours to price. The Golden Triangle half runs on the published package —{' '}
                {rupees(tour.pkg.price)} for {tour.pkg.label.toLowerCase()} — plus {rupees(rates.guideOnly.fullDay)} a
                day for a licensed English-speaking guide. The Ranthambore leg adds roughly 400 kilometres, which bills
                at the published per-km rate, and the safari permits, park vehicle and naturalist are set by the forest
                department and change.
              </p>
              <p>
                So you get one written total with each of those lines shown separately, rather than a rounded package
                figure that hides which part moved. Send your dates and it comes back the same day.
              </p>
            </div>
          </div>
        )}

        {/* The safari is the one line on this page we do not set, so the numbers
            are published as a researched range with the date they were read. */}
        {tour.safariCosts && (
          <div className="mt-8">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              What the safari itself costs
            </h3>
            <div className={`${styles.reveal} ${styles.tableWrap}`} data-reveal>
              <table className={styles.table}>
                <caption className="sr-only">Ranthambore safari charges per person per drive</caption>
                <thead>
                  <tr>
                    <th scope="col">Safari vehicle</th>
                    <th scope="col">Indian visitor</th>
                    <th scope="col">Foreign visitor</th>
                  </tr>
                </thead>
                <tbody>
                  {tour.safariCosts.rows.map((r) => (
                    <tr key={r.vehicle}>
                      <th scope="row" className="text-left font-bold text-slate-900">{r.vehicle}</th>
                      <td className={styles.num}>{r.indian}</td>
                      <td className={styles.num}>{r.foreign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              {tour.safariCosts.note} Read {tour.safariCosts.asOf}; we re-check before quoting rather than relying on
              this page.
            </p>
          </div>
        )}
      </Section>

      {/* ---------------- 4. Included / excluded ---------------- */}
      <Section alt>
        <SectionHead num="04" eyebrow="The fare, stated plainly" title="What is in the price and what is not" />
        <IncludesPanel includes={includes} excludes={excludes} />
      </Section>

      {/* ---------------- 5. The guide ---------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
          <LicenceCard
            palette={palette}
            language={null}
            licence={licence}
            dayRate={rates.guideOnly.fullDay}
            halfRate={rates.guideOnly.halfDay}
            region={multi ? 'Northern Region and Rajasthan' : city.licenceRegion}
          />
          <div>
            <SectionHead num="05" eyebrow="The guide" title="Who comes with you, and how to check them" />
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
              <p>{licence.what}</p>
              <p>{licence.howToVerify}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/licensed-tour-guides-india"
                className="inline-flex items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
                style={{ color: 'var(--tg-ink)' }}
              >
                The licence explainer <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/tour-guide-charges"
                className="inline-flex items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
                style={{ color: 'var(--tg-ink)' }}
              >
                The whole rate card <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------- 6. Photography ---------------- */}
      <Section alt>
        <SectionHead num="06" eyebrow="On this tour" title="What it looks like" />
        <div className={styles.mosaic}>
          {[{ src: tour.hero, alt: tour.heroAlt }, ...tour.gallery].slice(0, 6).map((g, i) => (
            <figure key={g.src} className={styles.tile} tabIndex={0}>
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={i === 0 ? '(max-width: 880px) 100vw, 56vw' : '(max-width: 880px) 50vw, 28vw'}
                className="object-cover"
              />
              <figcaption className={styles.tileCaption}>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ---------------- 7. FAQ ---------------- */}
      <Section>
        <SectionHead num="07" eyebrow="Questions people ask" title={tour.name} />
        <div className="faq-answer">
          <FAQSection faqs={faqs} title="" variant="card" showSchema={false} defaultOpen={[0]} showContactCTA />
        </div>
      </Section>

      {/* ---------------- 8. Cross-links ---------------- */}
      <Section alt>
        <SectionHead num="08" eyebrow="Other guided tours" title="Where to go next" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Other tours with a guide
            </h3>
            <LinkChipGrid items={siblingTours} columns="two" />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              A guide in your own language
            </h3>
            <LinkChipGrid items={languageLinks} columns="two" />
          </div>
        </div>
        {cityLinks.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Everything else in {city.name}
            </h3>
            <LinkChipGrid items={cityLinks} columns="three" />
          </div>
        )}
      </Section>

      <CtaBand
        palette={palette}
        title={`Book the ${tour.name.toLowerCase()}`}
        body={
          priced
            ? `Send your dates, the language you want and how many of you there are. You get a licensed guide, a ` +
              `photograph of their licence card and the total in writing — from ${rupees(priced.from)}.`
            : `Send your dates and you will get one written total, with the vehicle, the guide and the Ranthambore ` +
              `permits shown as separate lines rather than rolled into a rounded figure.`
        }
        waText={waText}
      />
    </GuideShell>
  );
}
