// src/components/tourguide/MonumentGuideView.jsx
//
// The ten monument guide pages: "{monument} guide fee" and "do you need a guide
// at {monument}".
//
// The page leads with the answer, in a panel that says Yes or No in type large
// enough to read from across a room — including on the three monuments where
// the answer is no. A page selling guides that recommends one everywhere is not
// answering the question, and the two or three honest noes are what make the
// seven yeses worth believing.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  GuideShell, GuideHero, Section, SectionHead, PullQuote,
  RateGrid, VerdictPanel, CoversList, PhotoMosaic, LinkChipGrid, CtaBand,
  tgStyles as styles,
} from './TourGuideKit';
import { getPalette, getMotif } from './guideTheme';
import { FAQSection } from '@/components/seo/FAQSection';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function MonumentGuideView({
  monument, city, rates, vehicleLabels, licence, faqs,
  otherMonuments, languageLinks, cityLinks, cityGuideHref, url, schema,
}) {
  const palette = getPalette(monument.cityKey);
  const motif = getMotif('monument');
  const f = monument.monumentFacts;
  const needs = monument.verdict === 'yes';

  const waText =
    `Hi Triveni Cabs, I would like a licensed guide at ${monument.name} in ${city.name}. ` +
    `Dates: ___. Language: ___. Half day or full day: ___.`;

  // The gate facts, as a strip. These are the three things a visitor searches
  // for and the three Google prints in its own panel, so they go at the top.
  const gateFacts = [
    f.entry?.indian && { label: 'Entry — Indian', value: f.entry.indian },
    f.entry?.foreign && { label: 'Entry — foreign', value: f.entry.foreign },
    f.entry?.saarc && { label: 'Entry — SAARC', value: f.entry.saarc },
    f.entry?.children && { label: 'Children', value: f.entry.children },
    f.entry?.camera && { label: 'Camera', value: f.entry.camera },
    { label: 'Opens', value: f.open },
    f.close && f.close !== f.open && { label: 'Closes', value: f.close },
    { label: 'Closed on', value: f.closedOn || 'Open all days' },
    { label: 'Time needed', value: f.timeNeeded },
  ].filter(Boolean);

  return (
    <GuideShell palette={palette}>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <SetStickyCta
        price={`guide from ${rupees(rates.guideOnly.halfDay)}`}
        label={`${monument.name} guide`}
        whatsappText={waText}
      />

      <GuideHero
        palette={palette}
        motif={motif}
        image={monument.hero}
        imageAlt={monument.heroAlt}
        eyebrow={`Guide fee · ${monument.name}, ${city.name}`}
        title={`${monument.name} —`}
        titleAccent="guide fee, and whether you need one"
        lead={
          `A licensed guide at ${monument.name} is ${rupees(rates.guideOnly.halfDay)} for a half day and ` +
          `${rupees(rates.guideOnly.fullDay)} for a full day in English, in ten languages up to ₹3,000. ` +
          `Entry to the monument is ${f.entry.indian} for an Indian visitor and ${f.entry.foreign} for a foreign one, ` +
          `paid separately at the gate. It opens at ${f.open}${f.closedOn ? ` and is closed on ${f.closedOn}` : ' and is open every day'}.`
        }
        chips={[
          { label: 'Guide · half day', value: rupees(rates.guideOnly.halfDay) },
          { label: 'Guide · full day', value: rupees(rates.guideOnly.fullDay) },
          { label: 'Entry — Indian', value: f.entry.indian.split(',')[0] },
          { label: 'Time needed', value: f.timeNeeded },
        ]}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Tour guides', href: '/tour-guide' },
          ...(cityGuideHref ? [{ label: `${city.name} tour guide`, href: cityGuideHref }] : []),
          { label: `${monument.name} guide` },
        ]}
        waText={waText}
        ctaLabel="Check guide availability"
      />

      {/* ---------------- 1. The answer ---------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
          <div>
            <SectionHead
              num="01"
              eyebrow="The short answer"
              title={`Do you need a guide at ${monument.name}?`}
            />
            <VerdictPanel
              palette={palette}
              verdict={monument.verdict}
              question={`Do you need a guide at ${monument.name}?`}
              line={monument.verdictLine}
            />
            {monument.skipIf && (
              <div
                className="mt-5 rounded-2xl border-l-4 bg-white p-5"
                style={{ borderColor: needs ? '#B91C1C' : '#15803D' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {needs ? 'When to skip it' : 'When it is worth it anyway'}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{monument.skipIf}</p>
              </div>
            )}
          </div>

          {/* The gate facts. A definition list rather than a table, because this
              is six to nine short pairs and a table at that size is worse. */}
          <div
            className={`${styles.reveal} rounded-2xl border bg-white p-6 sm:p-7`}
            data-reveal
            style={{ borderColor: 'var(--tg-line)' }}
          >
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              At the gate
            </h3>
            <dl className="key-stats mt-5 divide-y" style={{ borderColor: 'var(--tg-line)' }}>
              {gateFacts.map((g) => (
                <div key={g.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{g.label}</dt>
                  <dd className={`${styles.num} text-right text-sm font-bold text-slate-900`}>{g.value}</dd>
                </div>
              ))}
            </dl>
            {f.note && <p className="mt-4 text-[13px] leading-relaxed text-slate-600">{f.note}</p>}
            {f.source && (
              <Link
                href={f.source}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold underline decoration-2 underline-offset-4"
                style={{ color: 'var(--tg-ink)' }}
              >
                Every figure above, on our full {monument.name} guide <span aria-hidden="true">→</span>
              </Link>
            )}
            {f.unesco && (
              <p className="mt-4 border-t pt-4 text-[13px] leading-relaxed text-slate-600" style={{ borderColor: 'var(--tg-line)' }}>
                A UNESCO World Heritage Site, managed by the Archaeological Survey of India — which admits licensed
                guides and stops unlicensed ones at the ticket gate.
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* ---------------- 2. What a guide does here ---------------- */}
      <Section alt>
        <SectionHead
          num="02"
          eyebrow="The guide's part"
          title={`What a guide actually does at ${monument.name}`}
          intro={`Four specific things, rather than "expert commentary". If none of them is worth ${rupees(rates.guideOnly.halfDay)} to you, do not book one.`}
        />
        <CoversList
          items={monument.whatAGuideDoes}
          image={monument.gallery[0]?.src || monument.hero}
          imageAlt={monument.gallery[0]?.alt || monument.heroAlt}
        />
      </Section>

      {/* ---------------- 3. The rate ---------------- */}
      <Section>
        <SectionHead
          num="03"
          eyebrow="What it costs"
          title="The guide fee, and the fee at the gate"
          intro={
            `Our guides are hired by the half or full day rather than per monument, so ${monument.name} normally sits ` +
            `inside a ${city.name} day with one or two other sights. The entry ticket is separate and goes to the ` +
            `monument, not to us.`
          }
        />
        <RateGrid
          rates={rates}
          vehicleLabels={vehicleLabels}
          note={
            `English rates shown. Hindi is lower; the seven foreign languages run ₹2,500 to ₹3,000 a day — the whole ` +
            `card is on the rate-card page. Entry at ${monument.name} is ${f.entry.indian} for an Indian visitor and ` +
            `${f.entry.foreign} for a foreign one, paid at the gate.`
          }
        />

        <div className="mt-8 rounded-2xl border-l-4 bg-white p-6" style={{ borderColor: 'var(--tg-accent)' }}>
          <h3 className="text-sm font-bold text-slate-900">On hiring a guide at the gate instead</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
            {licence.whyItMatters} We do not publish a rate for a guide hired at the gate because we do not set one —
            ask to see the licence card before you agree a price, and check that the photograph matches the person.
          </p>
        </div>
      </Section>

      {/* ---------------- 4. Photography ---------------- */}
      <Section alt>
        <PhotoMosaic
          eyebrow={`${monument.name} and nearby`}
          title="What the visit looks like"
          intro={`Photographed at ${monument.name} and the sights a ${city.name} day usually pairs it with.`}
          items={[
            { src: monument.hero, alt: monument.heroAlt },
            ...monument.gallery,
            ...city.gallery.slice(0, 3),
          ].slice(0, 6)}
        />
      </Section>

      {/* ---------------- 5. FAQ ---------------- */}
      <Section>
        <SectionHead num="05" eyebrow="Questions people ask" title={`${monument.name} guides and tickets`} />
        <div className="faq-answer">
          <FAQSection faqs={faqs} title="" variant="card" showSchema={false} defaultOpen={[0]} showContactCTA />
        </div>
      </Section>

      {/* ---------------- 6. Cross-links ---------------- */}
      <Section alt>
        <SectionHead num="06" eyebrow="Also worth reading" title="The rest of the guide line" />

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              Guide fees at other monuments
            </h3>
            <LinkChipGrid items={otherMonuments} columns="two" />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)' }}>
              A guide in your own language, in {city.name}
            </h3>
            <LinkChipGrid items={languageLinks} columns="two" />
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
              {cityGuideHref && (
                <li>
                  <Link href={cityGuideHref} className="font-semibold underline decoration-2 underline-offset-4">
                    Guide hire across {city.name} — rates, monuments and itineraries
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
                  What a government guide licence is, and how to check it
                </Link>
              </li>
              <li>
                <Link href="/how-to-hire-a-tour-guide-in-india" className="font-semibold underline decoration-2 underline-offset-4">
                  How to hire a guide in India, step by step
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        palette={palette}
        title={needs ? `Book a guide at ${monument.name}` : `Book a ${city.name} day instead`}
        body={
          needs
            ? `Send your dates and the language you want. We come back with a licensed guide, a photograph of their licence card, and the total in writing — from ${rupees(rates.guideOnly.halfDay)} for a half day.`
            : `${monument.name} does not need a guide on its own, but a ${city.name} half or full day does. Send your dates and we will put the right sights together around it, from ${rupees(rates.guideOnly.halfDay)}.`
        }
        waText={waText}
      />
    </GuideShell>
  );
}
