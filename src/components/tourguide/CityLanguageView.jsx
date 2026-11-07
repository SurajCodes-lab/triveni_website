// src/components/tourguide/CityLanguageView.jsx
//
// The eighty city-and-language pages.
//
// The page is laid out in the order a reader's questions actually arrive: what
// does it cost, who is the guide and can I check them, what will we see and what
// does that cost at the gate, what does the day look like, why this language
// here, what is and is not included, and then the questions this particular
// intersection raises.
//
// Three layers of content meet on each of these pages — the city (eight
// values), the language (ten), and the intersection note (eighty) — and the
// sections below are ordered so that the eighty-value layer sits in the middle
// of the page rather than at the bottom, where a reader would never reach it.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  GuideShell, GuideHero, Section, SectionHead, PullQuote,
  LicenceCard, RateGrid, MonumentTable, MonumentCarousel,
  ItineraryRail, CoversList, IncludesPanel, LinkChipGrid, LanguageMarquee,
  CtaBand, tgStyles as styles,
} from './TourGuideKit';
import { getPalette, getMotif } from './guideTheme';
import { FAQSection } from '@/components/seo/FAQSection';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function CityLanguageView({
  city, language, note, monuments, rates, vehicleLabels, licence,
  siblingLanguages, siblingCities, cityLinks, languages, faqs, url, schema,
  cityGuideHref, languageHubHref,
}) {
  const palette = getPalette(city.key);
  const motif = getMotif('language');

  const ticketed = monuments.filter((m) => m.entry);
  const freeEntry = monuments.filter((m) => m.entry && /free/i.test(m.entry.indian));
  const closures = monuments.filter((m) => m.closedOn);

  const waText =
    `Hi Triveni Cabs, I need a ${language.name}-speaking guide in ${city.name}. ` +
    `Dates: ___. Half day or full day: ___. Group size: ___.`;

  const includes = [
    `A Ministry-of-Tourism licensed Regional Level Guide for the ${city.licenceRegion}, examined in ${language.name}`,
    'The guide’s licence card photographed and sent on WhatsApp at confirmation, before anything is paid',
    `${rates.fullDay.package === undefined ? '' : ''}An AC vehicle with driver on the published rental package, if you book the bundled rate`,
    'Driver waiting time at every stop for the whole package duration',
    'Fuel, tolls within the package distance, and the driver’s allowance',
    'Help at the ticket counters, including which tier to buy and which gate to use',
  ].filter(Boolean);

  const excludes = [
    `Monument entry tickets — these are paid at the gate and the figures for ${city.name} are in the table above`,
    'Meals, and any shopping or activity you choose during the day',
    'Distance beyond the package’s included kilometres, charged at the published per-km rate',
    'Guide or driver gratuity, which is customary but never compulsory',
    'Monument camera and video charges where the monument levies them',
  ];

  return (
    <GuideShell palette={palette}>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <SetStickyCta
        price={`${rupees(rates.guideOnly.fullDay)}/day`}
        label={`${language.name} guide · ${city.name}`}
        whatsappText={waText}
      />

      <GuideHero
        palette={palette}
        motif={motif}
        image={city.hero}
        imageAlt={city.heroAlt}
        eyebrow={`${language.name}-speaking guide · ${city.name}`}
        nativeScript={{ text: language.nativeName, lang: language.bcp47 }}
        title={`${/^[AEIOU]/i.test(language.name) ? 'An' : 'A'} ${language.name}-speaking guide in`}
        titleAccent={city.name}
        lead={
          `A licensed ${language.name}-speaking guide in ${city.name} costs ${rupees(rates.guideOnly.fullDay)} for a full day ` +
          `of eight hours and ${rupees(rates.guideOnly.halfDay)} for a half day of four. ` +
          `With an AC car and driver on the published package, a full day is ${rupees(rates.fullDay.sedan)}. ` +
          `${city.name} has ${monuments.length} monuments on this page with their entry fees and opening hours, ` +
          `and the guide’s Ministry-of-Tourism licence card is sent to you before you pay anything.`
        }
        chips={[
          { label: 'Full day · 8 hours', value: rupees(rates.guideOnly.fullDay) },
          { label: 'Half day · 4 hours', value: rupees(rates.guideOnly.halfDay) },
          { label: 'With car and driver', value: `from ${rupees(rates.halfDay.sedan)}` },
          { label: 'Licence region', value: city.licenceRegion },
        ]}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Tour guides', href: '/tour-guide' },
          ...(languageHubHref ? [{ label: `${language.name} guides`, href: languageHubHref }] : []),
          { label: city.name },
        ]}
        waText={waText}
        ctaLabel={`Check ${language.name} guide availability`}
      />

      {/* ---------------- 1. The rate, and the credential ---------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <SectionHead
              num="01"
              eyebrow="What it costs"
              title={`${language.name} guide rates in ${city.name}`}
              intro={
                `The guide fee is set by language, not by city — a ${language.name} speaker is ` +
                `${rupees(rates.guideOnly.fullDay)} a day in ${city.name} and the same in Delhi. The vehicle half of a ` +
                `bundled day is the published 4 hr / 40 km and 8 hr / 80 km rental package, so every figure below is two ` +
                `published rates added together and nothing else.`
              }
            />
            <RateGrid
              rates={rates}
              vehicleLabels={vehicleLabels}
              note={
                `The half-day guide fee is 60% of the day rate, rounded up to the nearest ₹50 — the rule is printed on the ` +
                `rate card so the arithmetic is checkable. Monument entry is extra and is listed by monument further down this page.`
              }
            />
          </div>

          <div className="lg:pt-24">
            <LicenceCard
              palette={palette}
              language={language}
              licence={licence}
              dayRate={rates.guideOnly.fullDay}
              halfRate={rates.guideOnly.halfDay}
              region={city.licenceRegion}
            />
            <p className="mt-5 text-[13px] leading-relaxed text-slate-600">
              <strong className="font-bold text-slate-900">Why the licence matters here.</strong>{' '}
              {licence.whyItMatters}
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------- 2. The monuments, in 3D ---------------- */}
      <Section alt>
        <SectionHead
          num="02"
          eyebrow="What you will see"
          title={`The monuments of ${city.name}, with what they cost at the gate`}
          intro={
            `Every fee and opening time below is the figure published on this site's own guide to that monument, ` +
            `linked from each row. ${closures.length > 0
              ? `Watch the closures: ${closures.map((m) => `${m.name} is shut on ${m.closedOn}`).join(', ')}.`
              : 'None of them closes for a weekly rest day.'}`
          }
        />
        <MonumentCarousel palette={palette} monuments={monuments} label={`${city.name} monuments`} />

        <div className="mt-12">
          <MonumentTable monuments={monuments} cityName={city.name} />
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {ticketed.length} of {monuments.length} carry a published entry fee.
            {freeEntry.length > 0 && ` ${freeEntry.length} are free to enter.`}{' '}
            Where a fee is not shown it is because this site does not hold a verified figure for it, and we would rather
            leave a gap than print a number nobody has checked.
          </p>
        </div>
      </Section>

      {/* ---------------- 3. Why this language, in this city ---------------- */}
      <Section>
        <SectionHead
          num="03"
          eyebrow={`${language.name} in ${city.name}`}
          title={`What a ${language.name} commentary does here that it does not do elsewhere`}
        />
        <PullQuote cite={`${language.name} · ${city.name}`}>{note.angle}</PullQuote>
        <CoversList
          title={`What does a ${language.name}-speaking guide in ${city.name} do on the day?`}
          intro={language.register}
          items={note.covers}
          image={city.gallery[1]?.src || city.hero}
          imageAlt={city.gallery[1]?.alt || city.heroAlt}
        />
      </Section>

      {/* ---------------- 4. The two days ---------------- */}
      <Section alt>
        <SectionHead
          num="04"
          eyebrow="The shape of the day"
          title={`A half day and a full day in ${city.name}`}
          intro={city.guidingNote}
        />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ItineraryRail plan={city.halfDay} label={`Half day · ${rupees(rates.guideOnly.halfDay)} guide`} />
          <ItineraryRail plan={city.fullDay} label={`Full day · ${rupees(rates.guideOnly.fullDay)} guide`} />
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate-600">
          <strong className="font-bold text-slate-900">Orientation.</strong> {city.orientation}
        </p>
      </Section>

      {/* ---------------- 5. Included / excluded ---------------- */}
      <Section>
        <SectionHead
          num="05"
          eyebrow="The fare, stated plainly"
          title={`What does a ${language.name}-speaking guide in ${city.name} cost, and what is extra?`}
        />
        <IncludesPanel includes={includes} excludes={excludes} />
      </Section>

      {/* ---------------- 6. The language itself ---------------- */}
      <Section alt>
        <SectionHead
          num="06"
          eyebrow={`About ${language.name} guides`}
          title={`Working in ${language.name}`}
          intro={language.travellerNote}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { h: 'Who it serves', b: language.markets },
            { h: 'How names are handled', b: language.pronunciation },
            { h: 'Notice we need', b: language.noticeNote },
          ].map((c, i) => (
            <div
              key={c.h}
              className={`${styles.reveal} ${styles.tilt} rounded-2xl border bg-white p-6`}
              data-reveal
              data-reveal-delay={i * 80}
              data-tilt="5"
            >
              <div className={styles.sheen} />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--tg-ink)', opacity: 0.6 }}>
                {c.h}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-slate-700">{c.b}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-white p-6 sm:p-8" style={{ borderColor: 'var(--tg-line)' }}>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
            The licence, and how to check it
          </h3>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <p className="text-[14px] leading-relaxed text-slate-700">{licence.what}</p>
            <p className="text-[14px] leading-relaxed text-slate-700">{licence.howToVerify}</p>
          </div>
          <p className="mt-5 border-t pt-5 text-[13px] leading-relaxed text-slate-600" style={{ borderColor: 'var(--tg-line)' }}>
            {city.name} is licensed under the {city.licenceRegion}. {licence.regions[city.region]}
          </p>
        </div>
      </Section>

      {/* ---------------- 7. The city in photographs ---------------- */}
      <Section>
        <SectionHead
          num="07"
          eyebrow={`${city.name} in photographs`}
          title={`What the day looks like`}
          intro={`Photographed on the ${city.name} routes these itineraries use.`}
        />
        <div className={`${styles.mosaic}`}>
          {city.gallery.slice(0, 6).map((g, i) => (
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

      {/* ---------------- 8. FAQ ---------------- */}
      <Section alt>
        <SectionHead num="08" eyebrow="Questions people ask" title={`${language.name} guides in ${city.name}`} />
        <div className="faq-answer">
          <FAQSection faqs={faqs} title="" variant="card" showSchema={false} defaultOpen={[0]} showContactCTA />
        </div>
      </Section>

      {/* ---------------- 9. The two axes ---------------- */}
      <Section>
        <SectionHead
          num="09"
          eyebrow="Other combinations"
          title={`Looking for a different language in ${city.name}, or ${language.name} in another city?`}
          intro="The two directions a reader usually wants next. Every rate shown is the published day rate for that language."
        />

        <div className="mt-2">
          <LanguageMarquee languages={languages} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Nine other languages in {city.name}
            </h3>
            <LinkChipGrid items={siblingLanguages} columns="two" />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              {language.name} guides in seven other cities
            </h3>
            <LinkChipGrid items={siblingCities} columns="two" />
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Everything else in {city.name}
            </h3>
            <LinkChipGrid items={cityLinks} columns="two" />
          </div>
          <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--tg-line)', background: 'var(--tg-tint-alt)' }}>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Start somewhere broader
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {cityGuideHref && (
                <li>
                  <Link href={cityGuideHref} className="font-semibold underline decoration-2 underline-offset-4">
                    Guide hire in {city.name}, in any language
                  </Link>
                </li>
              )}
              {languageHubHref && (
                <li>
                  <Link href={languageHubHref} className="font-semibold underline decoration-2 underline-offset-4">
                    {language.name}-speaking guides across India
                  </Link>
                </li>
              )}
              <li>
                <Link href="/tour-guide-charges" className="font-semibold underline decoration-2 underline-offset-4">
                  The whole published rate card
                </Link>
              </li>
              <li>
                <Link href="/licensed-tour-guides-india" className="font-semibold underline decoration-2 underline-offset-4">
                  What a government guide licence actually is
                </Link>
              </li>
              <li>
                <Link href="/private-tour-with-guide-and-driver" className="font-semibold underline decoration-2 underline-offset-4">
                  Guide, vehicle and driver on one price
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        palette={palette}
        title={`Book a ${language.name}-speaking guide in ${city.name}`}
        body={
          `Send your dates and the length of day you want. We come back with a named licensed guide, a photograph of ` +
          `their licence card, and the total in writing — ${rupees(rates.guideOnly.fullDay)} for the guide on a full day, ` +
          `or ${rupees(rates.fullDay.sedan)} with a sedan and driver included.`
        }
        waText={waText}
      />
    </GuideShell>
  );
}
