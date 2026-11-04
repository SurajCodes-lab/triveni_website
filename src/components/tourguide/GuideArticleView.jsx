// src/components/tourguide/GuideArticleView.jsx
//
// The composer for the six commercial and trust pages — the rate card, the
// guide-with-driver bundle, the licence explainer, the how-to, the guide roster
// and the reviews page.
//
// These six have no city of their own, so they wear the brand palette rather
// than a city one, and they are prose-led rather than data-led. They still get
// the same hero, the same scroll reveals and the same tilt surfaces as the rest
// of the family, because a reader arriving here from a city page should not feel
// they have left the site.
//
// A page is described by a spec object rather than by its own JSX: hero, then an
// ordered list of blocks, then FAQ and cross-links. Each block names its own
// kind — prose, table, rateCard, steps, cards, callout — so a new page in this
// group is a data change and not another 300-line component.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import {
  GuideShell, GuideHero, Section, SectionHead, PullQuote,
  RateGrid, LicenceCard, IncludesPanel, LinkChipGrid, LanguageMarquee,
  PhotoMosaic, CtaBand, tgStyles as styles,
} from './TourGuideKit';
import { BRAND_PALETTE, getMotif } from './guideTheme';
import { FAQSection } from '@/components/seo/FAQSection';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/* ---------------- block renderers ---------------- */

function Prose({ block }) {
  return (
    <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
      {block.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function DataTable({ block }) {
  return (
    <div className={`${styles.reveal} ${styles.tableWrap}`} data-reveal>
      <table className={styles.table}>
        {block.caption && <caption className="sr-only">{block.caption}</caption>}
        <thead>
          <tr>
            {block.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="text-left font-bold text-slate-900">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className={/^[₹\d]/.test(String(cell)) ? styles.num : undefined}>
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ block }) {
  return (
    <ol className="space-y-5">
      {block.steps.map((s, i) => (
        <li
          key={i}
          className={`${styles.reveal} ${styles.tilt} flex gap-5 rounded-2xl border bg-white p-5 sm:p-6`}
          data-reveal
          data-reveal-delay={i * 70}
          data-tilt="4"
          style={{ borderColor: 'var(--tg-line)' }}
        >
          <div className={styles.sheen} />
          <span
            className={`${styles.num} grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-bold`}
            style={{ background: 'var(--tg-accent)', color: 'var(--tg-accent-ink)' }}
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Cards({ block }) {
  const cols = block.columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid gap-5 ${cols}`}>
      {block.cards.map((c, i) => (
        <article
          key={c.title}
          className={`${styles.reveal} ${styles.tilt} overflow-hidden rounded-2xl border bg-white`}
          data-reveal
          data-reveal-delay={i * 70}
          data-tilt="5"
          style={{ borderColor: 'var(--tg-line)' }}
        >
          <div className={styles.sheen} />
          {c.image && (
            <div className="relative h-36">
              <Image src={c.image} alt={c.imageAlt || c.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
            </div>
          )}
          <div className="p-5">
            {c.eyebrow && (
              <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--tg-ink)', opacity: 0.55 }}>
                {c.eyebrow}
              </p>
            )}
            <h3 className="mt-1.5 text-base font-bold text-slate-900">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-700">{c.body}</p>
            {c.meta && (
              <p className={`${styles.num} mt-3 text-lg font-bold`} style={{ color: 'var(--tg-ink)' }}>
                {c.meta}
              </p>
            )}
            {c.href && (
              <Link
                href={c.href}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold underline decoration-2 underline-offset-4"
                style={{ color: 'var(--tg-ink)' }}
              >
                {c.linkLabel || 'Read more'} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function Callout({ block }) {
  return (
    <div
      className={`${styles.reveal} rounded-2xl border-l-4 p-6 sm:p-7`}
      data-reveal
      style={{ borderColor: 'var(--tg-accent)', background: '#fff' }}
    >
      {block.title && <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-900">{block.title}</h3>}
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700">
        {block.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function Block({ block, rates, vehicleLabels, licence }) {
  switch (block.kind) {
    case 'prose':
      return <Prose block={block} />;
    case 'table':
      return <DataTable block={block} />;
    case 'steps':
      return <Steps block={block} />;
    case 'cards':
      return <Cards block={block} />;
    case 'callout':
      return <Callout block={block} />;
    case 'quote':
      return <PullQuote cite={block.cite}>{block.text}</PullQuote>;
    case 'rateCard':
      return <RateGrid rates={rates} vehicleLabels={vehicleLabels} note={block.note} />;
    case 'includes':
      return <IncludesPanel includes={block.includes} excludes={block.excludes} />;
    case 'licence':
      return (
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <LicenceCard
            palette={BRAND_PALETTE}
            language={null}
            licence={licence}
            dayRate={rates.guideOnly.fullDay}
            halfRate={rates.guideOnly.halfDay}
            region="Ten languages, five regions"
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
            {block.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      );
    case 'mosaic':
      return <PhotoMosaic items={block.items} />;
    case 'marquee':
      return <LanguageMarquee languages={block.languages} />;
    case 'links':
      return <LinkChipGrid items={block.items} columns={block.columns || 'three'} />;
    default:
      return null;
  }
}

/* ---------------- the page ---------------- */

export default function GuideArticleView({ spec, rates, vehicleLabels, licence, faqs, schema }) {
  const palette = BRAND_PALETTE;
  const motif = getMotif('brand');

  return (
    <GuideShell palette={palette}>
      {schema.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}

      <SetStickyCta price={spec.stickyPrice} label={spec.stickyLabel} whatsappText={spec.waText} />

      <GuideHero
        palette={palette}
        motif={motif}
        image={spec.hero}
        imageAlt={spec.heroAlt}
        eyebrow={spec.eyebrow}
        title={spec.title}
        titleAccent={spec.titleAccent}
        lead={spec.lead}
        chips={spec.chips}
        breadcrumb={spec.breadcrumb}
        waText={spec.waText}
        ctaLabel={spec.ctaLabel}
      />

      {spec.sections.map((s, i) => (
        <Section key={s.title || i} alt={i % 2 === 1}>
          <SectionHead
            num={String(i + 1).padStart(2, '0')}
            eyebrow={s.eyebrow}
            title={s.title}
            intro={s.intro}
          />
          <div className="space-y-8">
            {s.blocks.map((b, j) => (
              <Block key={j} block={b} rates={rates} vehicleLabels={vehicleLabels} licence={licence} />
            ))}
          </div>
        </Section>
      ))}

      {faqs?.length > 0 && (
        <Section alt={spec.sections.length % 2 === 1}>
          <SectionHead
            num={String(spec.sections.length + 1).padStart(2, '0')}
            eyebrow="Questions people ask"
            title={spec.faqTitle || 'Questions people ask'}
          />
          <div className="faq-answer">
            <FAQSection faqs={faqs} title="" variant="card" showSchema={false} defaultOpen={[0]} showContactCTA />
          </div>
        </Section>
      )}

      {spec.related?.length > 0 && (
        <Section>
          <SectionHead
            num={String(spec.sections.length + 2).padStart(2, '0')}
            eyebrow="Also in the guide line"
            title="Where to go next"
          />
          <LinkChipGrid items={spec.related} columns="three" />
        </Section>
      )}

      <CtaBand palette={palette} title={spec.ctaTitle} body={spec.ctaBody} waText={spec.waText} />
    </GuideShell>
  );
}
