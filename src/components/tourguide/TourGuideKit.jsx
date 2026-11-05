// src/components/tourguide/TourGuideKit.jsx
//
// The blocks every page in the guide-hire family is built from. Server
// components throughout — the only client code on these pages is the motion
// island and the two WebGL layers, and both of those decorate markup that is
// already complete.
//
// The palette arrives as CSS custom properties on GuideShell and every block
// below reads var(--tg-*), so one city record changes the whole page's colour
// without a single conditional class name.

import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import styles from './tourguide.module.css';
import { paletteVars } from './guideTheme';
import GuideMotion from './GuideMotion';
import GuideScene from './GuideScene';
import GuideCarousel3D from './GuideCarousel3D';
import TrackedCta from '@/components/ui/TrackedCta';
import { waHref } from '@/utilis/whatsapp';

const PHONE_DISPLAY = '+91 7668570551';

/* ================================================================== *
 * Shell
 * ================================================================== */

export function GuideShell({ palette, children }) {
  return (
    <div className={`${styles.page} ${styles.stage}`} style={paletteVars(palette)}>
      <GuideMotion />
      {children}
    </div>
  );
}

/* ================================================================== *
 * Hero
 * ================================================================== */

/**
 * The hero. Three layers, in paint order:
 *
 *   1. a real <Image> with priority, which is the largest contentful paint and
 *      is complete before any JavaScript runs
 *   2. the WebGL scene, which fades in over it and takes the photograph into
 *      three dimensions
 *   3. the content, on its own plane above both
 *
 * Because layer 1 is a genuine image and layer 3 is genuine text, the page is
 * finished and readable at first paint. Layer 2 is the enhancement.
 */
export function GuideHero({
  palette,
  motif,
  image,
  imageAlt,
  eyebrow,
  title,
  titleAccent,
  lead,
  chips = [],
  breadcrumb = [],
  waText,
  ctaLabel = 'Check guide availability',
  nativeScript,
}) {
  const heightClass = motif.heroHeight === 'tall' ? styles.heroTall : styles.heroMid;
  const scrimClass = motif.scrim === 'side' ? styles.scrimSide : styles.scrimBottom;

  return (
    <header className={`${styles.hero} ${heightClass} flex items-end`}>
      <div className={styles.heroPhoto} data-parallax="0.08">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: 'center 38%' }}
        />
      </div>

      <GuideScene
        image={image}
        accent={palette.accent}
        ink={palette.ink}
        className="absolute inset-0 z-[1]"
      />

      <div className={scrimClass} />
      <div className={styles.heroGlow} data-parallax="0.05" />

      <div className={`${styles.heroBody} mx-auto w-full max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:pb-20`}>
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-white/55">
              {breadcrumb.map((c, i) => (
                <li key={c.href || c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="transition hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className={`${styles.eyebrow} text-white/75`}>{eyebrow}</p>

        {nativeScript && (
          <p
            className={`${styles.display} mt-4 text-[2.75rem] leading-none sm:text-6xl`}
            style={{ color: palette.accentWarm }}
            lang={nativeScript.lang}
          >
            {nativeScript.text}
          </p>
        )}

        <h1 className={`${styles.display} mt-3 max-w-3xl text-[2rem] font-bold text-white sm:text-5xl lg:text-[3.4rem]`}>
          {title}{' '}
          {titleAccent && (
            <>
              {' '}
              <span className={styles.displayAccent}>{titleAccent}</span>
            </>
          )}
        </h1>

        {lead && (
          <p className="direct-answer mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
            {lead}
          </p>
        )}

        {chips.length > 0 && (
          <div className={`${styles.chipRow} key-stats mt-8 max-w-3xl`}>
            {chips.map((c) => (
              <div key={c.label} className={styles.chip}>
                <p className={styles.chipLabel}>{c.label}</p>
                <p className={styles.chipValue}>{c.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <TrackedCta
            type="whatsapp"
            location="guide_hero"
            href={waHref(waText)}
            message={waText}
            className={`${styles.cta} inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg`}
            ariaLabel={ctaLabel}
          >
            <span
              className="grid h-5 w-5 place-items-center rounded-full text-[10px]"
              style={{ background: palette.accentInk, color: palette.accent }}
              aria-hidden="true"
            >
              ✓
            </span>
            {ctaLabel}
          </TrackedCta>

          <TrackedCta
            type="call"
            location="guide_hero"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            Call {PHONE_DISPLAY}
          </TrackedCta>
        </div>
      </div>

      {/* Inline, because this is the one colour on the page that cannot be a
          custom property: it is on a button that sits on the photograph. */}
      <style>{`
        .${styles.hero} .${styles.cta} {
          background: ${palette.accent};
          color: ${palette.accentInk};
        }
      `}</style>
    </header>
  );
}

/* ================================================================== *
 * Section furniture
 * ================================================================== */

export function Section({ children, alt = false, className = '', id }) {
  return (
    <section
      id={id}
      className={`px-4 py-14 sm:px-6 sm:py-18 lg:py-24 ${className}`}
      style={{ background: alt ? 'var(--tg-tint-alt)' : 'var(--tg-tint)' }}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, num, align = 'left' }) {
  return (
    <div
      className={`${styles.reveal} relative mb-9 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
      data-reveal
    >
      {num && (
        <span className={`${styles.sectionNum} pointer-events-none absolute -top-8 ${align === 'center' ? 'left-1/2 -translate-x-1/2' : '-left-1'} font-bold`} aria-hidden="true">
          {num}
        </span>
      )}
      <div className="relative">
        {eyebrow && (
          <p className={styles.eyebrow} style={{ color: 'var(--tg-ink)' }}>
            {eyebrow}
          </p>
        )}
        <h2 className={`${styles.display} mt-3 text-[1.75rem] font-bold sm:text-4xl`} style={{ color: 'var(--tg-ink)' }}>
          {title}
        </h2>
        {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">{intro}</p>}
      </div>
    </div>
  );
}

export function PullQuote({ children, cite }) {
  return (
    <blockquote className={`${styles.reveal} relative my-10 border-l-4 pl-6`} data-reveal style={{ borderColor: 'var(--tg-accent)' }}>
      <p className={`${styles.pullQuote} text-slate-900`}>{children}</p>
      {cite && <footer className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{cite}</footer>}
    </blockquote>
  );
}

/* ================================================================== *
 * Licence card — the credential motif
 * ================================================================== */

export function LicenceCard({ palette, language, licence, dayRate, halfRate, region }) {
  return (
    <div className={`${styles.tilt} ${styles.licence}`} data-tilt="8">
      <div className={styles.sheen} />
      <div className={styles.tiltInner}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
              {licence.authority}
            </p>
            <p className="mt-1.5 text-sm font-bold text-white">{licence.licence}</p>
          </div>
          <div className={styles.licenceHole} aria-hidden="true">
            RLG
            <br />
            CARD
          </div>
        </div>

        {language && (
          <p className={styles.licenceScript} lang={language.bcp47}>
            {language.nativeName}
          </p>
        )}

        <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/15 pt-5 text-left">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Language examined in</dt>
            <dd className="mt-0.5 text-sm font-bold text-white">{language ? language.name : 'Ten languages'}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Licensing region</dt>
            <dd className="mt-0.5 text-sm font-bold text-white">{region}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Full day · 8 hours</dt>
            <dd className={`${styles.num} mt-0.5 text-lg font-bold`} style={{ color: palette.accentWarm }}>
              ₹{dayRate.toLocaleString('en-IN')}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Half day · 4 hours</dt>
            <dd className={`${styles.num} mt-0.5 text-lg font-bold`} style={{ color: palette.accentWarm }}>
              ₹{halfRate.toLocaleString('en-IN')}
            </dd>
          </div>
        </dl>

        <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/65">
          {licence.howToVerify}
        </p>
      </div>
    </div>
  );
}

/* ================================================================== *
 * Rate card
 * ================================================================== */

/**
 * The money. Two cards, half day and full day, each with the guide fee and the
 * three vehicle totals. Every figure is the sum of two published rates and the
 * card says which two, because a price a reader cannot check is a price they
 * will not believe.
 */
export function RateGrid({ rates, vehicleLabels, note }) {
  const Card = ({ tier, data, feature }) => (
    <div
      className={`${styles.reveal} ${styles.rateCard} ${feature ? styles.rateCardFeature : ''} ${styles.tilt} p-6 sm:p-7`}
      data-reveal
      data-tilt="4"
    >
      <div className={styles.sheen} />
      <p
        className="text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ color: feature ? 'var(--tg-accent)' : 'var(--tg-ink)', opacity: feature ? 1 : 0.6 }}
      >
        {tier.label}
      </p>
      <p className={`mt-1 text-xs ${feature ? 'text-white/60' : 'text-slate-500'}`}>{tier.hint}</p>

      <p className="mt-5 flex items-baseline gap-1.5">
        <span className={`${styles.figure} text-5xl font-bold sm:text-6xl`} style={{ color: feature ? 'var(--tg-accent-warm)' : 'var(--tg-ink)' }}>
          <span data-count={tier.guide} data-count-prefix="₹">₹{tier.guide.toLocaleString('en-IN')}</span>
        </span>
        <span className={`text-xs font-semibold ${feature ? 'text-white/60' : 'text-slate-500'}`}>guide only</span>
      </p>

      <div className={`${styles.notch} my-6 h-px`} style={{ background: feature ? 'rgba(255,255,255,0.16)' : 'var(--tg-line)' }} />

      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${feature ? 'text-white/55' : 'text-slate-500'}`}>
        With a vehicle and driver
      </p>
      <dl className="mt-3 space-y-2.5">
        {['sedan', 'suv', 'innova'].map((v) => (
          <div key={v} className="flex items-baseline justify-between gap-3">
            <dt className={`text-[13px] ${feature ? 'text-white/80' : 'text-slate-700'}`}>{vehicleLabels[v]}</dt>
            <dd className={`${styles.num} text-base font-bold ${feature ? 'text-white' : 'text-slate-900'}`}>
              ₹{data[v].toLocaleString('en-IN')}
            </dd>
          </div>
        ))}
      </dl>

      <p className={`mt-5 text-[11px] leading-relaxed ${feature ? 'text-white/50' : 'text-slate-500'}`}>
        Guide {`₹${tier.guide.toLocaleString('en-IN')}`} plus the published {data.package} rental package. Monument
        entry tickets are paid at the gate and are not included.
      </p>
    </div>
  );

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        <Card
          tier={{ label: 'Half day', hint: '4 hours, 40 km included', guide: rates.guideOnly.halfDay }}
          data={rates.halfDay}
        />
        <Card
          tier={{ label: 'Full day', hint: '8 hours, 80 km included', guide: rates.guideOnly.fullDay }}
          data={rates.fullDay}
          feature
        />
      </div>
      {note && <p className="mt-5 text-xs leading-relaxed text-slate-500">{note}</p>}
    </div>
  );
}

/* ================================================================== *
 * Monument flip cards
 * ================================================================== */

/**
 * A monument per card, photographic on the front with its hours and fee, and
 * what the guide covers on the back. The flip is a 3D rotation; the back face is
 * in the DOM regardless, so nothing is hidden from a reader without JavaScript.
 */
export function MonumentFlipCards({ monuments, covers = [] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {monuments.slice(0, 6).map((m, i) => (
        <div
          key={m.name}
          className={`${styles.reveal} ${styles.flip}`}
          data-reveal
          data-reveal-delay={i * 70}
          data-flip
          data-flipped="0"
          role="button"
          tabIndex={0}
          aria-pressed="false"
          aria-label={`${m.name} — turn the card for what a guide covers`}
        >
          <div className={styles.flipInner}>
            {/* Front */}
            <article className={`${styles.flipFace} border bg-white`} style={{ borderColor: 'var(--tg-line)' }}>
              {m.image && (
                <div className="relative h-32 shrink-0 overflow-hidden">
                  <Image src={m.image} alt={m.imageAlt || m.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                  {m.unesco && (
                    <span
                      className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em]"
                      style={{ background: 'var(--tg-accent)', color: 'var(--tg-accent-ink)' }}
                    >
                      UNESCO
                    </span>
                  )}
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-bold text-slate-900">{m.name}</h3>
                <dl className="mt-3 space-y-1.5 text-xs">
                  {m.entry && (
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold uppercase tracking-[0.1em] text-slate-400">Entry</dt>
                      <dd className="text-slate-700">
                        {m.entry.indian}
                        {m.entry.foreign && m.entry.foreign !== m.entry.indian ? ` · ${m.entry.foreign} foreign` : ''}
                      </dd>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <dt className="w-16 shrink-0 font-bold uppercase tracking-[0.1em] text-slate-400">Hours</dt>
                    <dd className="text-slate-700">
                      {m.open}
                      {m.close && m.close !== m.open ? ` – ${m.close}` : ''}
                    </dd>
                  </div>
                  {m.closedOn && (
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-bold uppercase tracking-[0.1em] text-slate-400">Closed</dt>
                      <dd className="font-semibold" style={{ color: 'var(--tg-ink)' }}>
                        {m.closedOn}
                      </dd>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <dt className="w-16 shrink-0 font-bold uppercase tracking-[0.1em] text-slate-400">Needs</dt>
                    <dd className="text-slate-700">{m.timeNeeded}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-3 text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--tg-ink)', opacity: 0.5 }}>
                  Turn for the guide’s part →
                </p>
              </div>
            </article>

            {/* Back */}
            <article
              className={`${styles.flipFace} ${styles.flipBack} p-5`}
              style={{ background: 'var(--tg-ink)', color: '#fff' }}
            >
              <h3 className="text-base font-bold" style={{ color: 'var(--tg-accent-warm)' }}>
                {m.name}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/80">
                {m.extra || covers[i % Math.max(1, covers.length)] || 'Your guide covers the history, the layout and the practical sequence of the visit.'}
              </p>
              {m.guide && (
                <Link
                  href={m.guide}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold underline decoration-2 underline-offset-4"
                  style={{ color: 'var(--tg-accent)' }}
                >
                  Timings, fees and full guide <span aria-hidden="true">→</span>
                </Link>
              )}
            </article>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================================================================== *
 * Monument table — the complete tabular version
 * ================================================================== */

export function MonumentTable({ monuments, cityName }) {
  return (
    <div className={`${styles.reveal} ${styles.tableWrap}`} data-reveal>
      <table className={styles.table}>
        <caption className="sr-only">
          Entry fees, opening hours and time needed at the main monuments of {cityName}
        </caption>
        <thead>
          <tr>
            <th scope="col">Monument</th>
            <th scope="col">Entry — Indian</th>
            <th scope="col">Entry — foreign</th>
            <th scope="col">Hours</th>
            <th scope="col">Closed</th>
            <th scope="col">Time needed</th>
          </tr>
        </thead>
        <tbody>
          {monuments.map((m) => (
            <tr key={m.name}>
              <th scope="row" className="text-left font-bold text-slate-900">
                {m.guide ? (
                  <Link href={m.guide} className="underline decoration-1 underline-offset-2 hover:no-underline">
                    {m.name}
                  </Link>
                ) : (
                  m.name
                )}
                {m.unesco && <span className="ml-1.5 align-middle text-[9px] font-bold uppercase tracking-wide text-slate-400">UNESCO</span>}
              </th>
              <td className={styles.num}>{m.entry?.indian || <span className="text-slate-400">Not published</span>}</td>
              <td className={styles.num}>{m.entry?.foreign || <span className="text-slate-400">Not published</span>}</td>
              <td>
                {m.open}
                {m.close && m.close !== m.open ? ` – ${m.close}` : ''}
              </td>
              <td className="font-semibold">{m.closedOn || <span className="font-normal text-slate-400">Open all days</span>}</td>
              <td>{m.timeNeeded}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================================================================== *
 * Itinerary rail
 * ================================================================== */

export function ItineraryRail({ plan, label }) {
  return (
    <div className={`${styles.reveal}`} data-reveal>
      <p className={styles.eyebrow} style={{ color: 'var(--tg-ink)' }}>
        {label}
      </p>
      <h3 className={`${styles.display} mt-2.5 text-xl font-bold sm:text-2xl`} style={{ color: 'var(--tg-ink)' }}>
        {plan.title}
      </h3>
      {plan.note && <p className="mt-3 text-sm leading-relaxed text-slate-600">{plan.note}</p>}

      <ol className={`${styles.rail} mt-6`} data-rail>
        <span className={styles.railTrack} aria-hidden="true">
          <span className={styles.railFill} />
        </span>
        {plan.stops.map((s) => (
          <li key={s.time + s.place} className={styles.railStop}>
            <span className={`${styles.railDot} ${styles.num}`}>{s.time}</span>
            <div className="pt-1">
              <p className="text-sm font-bold text-slate-900">{s.place}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ================================================================== *
 * Covers list — "what your guide does"
 * ================================================================== */

export function CoversList({ items, image, imageAlt, title, intro }) {
  return (
    <div className="grid gap-9 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-12">
      <div>
        {title && (
          <h3 className={`${styles.display} text-xl font-bold sm:text-2xl`} style={{ color: 'var(--tg-ink)' }}>
            {title}
          </h3>
        )}
        {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{intro}</p>}
        <ul className="mt-7 space-y-5">
          {items.map((it, i) => (
            <li key={i} className={`${styles.reveal} flex gap-4`} data-reveal data-reveal-delay={i * 60}>
              <span
                className={`${styles.num} grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold`}
                style={{ background: 'var(--tg-accent)', color: 'var(--tg-accent-ink)' }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="pt-1 text-[15px] leading-relaxed text-slate-700">{it}</p>
            </li>
          ))}
        </ul>
      </div>

      {image && (
        <figure
          className={`${styles.reveal} ${styles.tilt} relative aspect-[4/5] overflow-hidden rounded-2xl`}
          data-reveal
          data-tilt="5"
        >
          <Image src={image} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          <div className={styles.sheen} />
        </figure>
      )}
    </div>
  );
}

/* ================================================================== *
 * Photo mosaic
 * ================================================================== */

export function PhotoMosaic({ items, title, eyebrow, intro }) {
  if (!items?.length) return null;
  return (
    <div>
      {(title || eyebrow) && <SectionHead eyebrow={eyebrow} title={title} intro={intro} />}
      <div className={`${styles.mosaic} ${styles.reveal}`} data-reveal>
        {items.slice(0, 6).map((it, i) => (
          <figure key={it.src} className={styles.tile} tabIndex={0}>
            <Image
              src={it.src}
              alt={it.alt}
              fill
              sizes={i === 0 ? '(max-width: 880px) 100vw, 56vw' : '(max-width: 880px) 50vw, 28vw'}
              className="object-cover"
            />
            <figcaption className={styles.tileCaption}>{it.alt}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== *
 * 3D carousel wrapper
 * ================================================================== */

export function MonumentCarousel({ palette, monuments, label = 'Monuments' }) {
  const items = monuments
    .filter((m) => m.image)
    .map((m) => ({
      src: m.image,
      alt: m.imageAlt || m.name,
      title: m.name,
      href: m.guide,
      meta: [
        m.entry?.indian && { label: 'Entry — Indian', value: m.entry.indian },
        m.entry?.foreign && { label: 'Entry — foreign', value: m.entry.foreign },
        { label: 'Hours', value: m.close && m.close !== m.open ? `${m.open} – ${m.close}` : m.open },
        m.closedOn && { label: 'Closed', value: m.closedOn },
        { label: 'Time needed', value: m.timeNeeded },
      ].filter(Boolean),
    }));

  if (items.length === 0) return null;

  return <GuideCarousel3D items={items} accent={palette.accent} ink={palette.ink} label={label} />;
}

/* ================================================================== *
 * Includes / excludes
 * ================================================================== */

export function IncludesPanel({ includes, excludes }) {
  const Col = ({ heading, items, mark, tone }) => (
    <div className={`${styles.reveal} rounded-2xl border bg-white p-6`} data-reveal style={{ borderColor: 'var(--tg-line)' }}>
      <h3 className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: tone }}>
        {heading}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[14px] leading-relaxed text-slate-700">
            <span className="mt-0.5 shrink-0 font-bold" style={{ color: tone }} aria-hidden="true">
              {mark}
            </span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Col heading="What the fare covers" items={includes} mark="✓" tone="#15803D" />
      <Col heading="What it does not" items={excludes} mark="✕" tone="#B91C1C" />
    </div>
  );
}

/* ================================================================== *
 * Link chip grid — the cross-link matrix
 * ================================================================== */

export function LinkChipGrid({ items, columns = 'auto' }) {
  const cols =
    columns === 'two'
      ? 'sm:grid-cols-2'
      : columns === 'three'
        ? 'sm:grid-cols-2 lg:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`grid gap-2.5 ${cols}`}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={styles.linkChip}>
          <span>{it.label}</span>
          {it.meta && <span>{it.meta}</span>}
        </Link>
      ))}
    </div>
  );
}

/* ================================================================== *
 * Language marquee
 * ================================================================== */

export function LanguageMarquee({ languages }) {
  const row = languages.map((l) => (
    <span key={l.key} className={styles.marqueeItem} lang={l.bcp47}>
      {l.nativeName}
    </span>
  ));
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.marqueeTrack}>{row}</div>
      <div className={styles.marqueeTrack}>{row}</div>
    </div>
  );
}

/* ================================================================== *
 * Verdict panel — the monument pages' answer
 * ================================================================== */

export function VerdictPanel({ palette, verdict, line, question }) {
  const isYes = verdict === 'yes';
  return (
    <div className={`${styles.reveal} ${styles.verdict} ${isYes ? '' : styles.verdictNo} ${styles.tilt}`} data-reveal data-tilt="5">
      <div className={styles.sheen} />
      <div className="relative grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-8">
        <p className={styles.verdictMark} aria-hidden="true">
          {isYes ? 'Yes' : 'No'}
        </p>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
            {question}
          </p>
          <p className="direct-answer mt-3 text-[15px] leading-relaxed text-white/85 sm:text-lg">{line}</p>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== *
 * CTA band
 * ================================================================== */

export function CtaBand({ palette, title, body, waText, ctaLabel = 'Send the dates on WhatsApp' }) {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20" style={{ background: palette.ink }}>
      <div
        className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full"
        style={{ background: `radial-gradient(circle, ${palette.glowA} 0%, transparent 68%)` }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className={`${styles.display} text-2xl font-bold text-white sm:text-4xl`}>{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-base">{body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <TrackedCta
            type="whatsapp"
            location="guide_footer"
            href={waHref(waText)}
            message={waText}
            className={`${styles.cta} inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold`}
          >
            {ctaLabel}
          </TrackedCta>
          <TrackedCta
            type="call"
            location="guide_footer"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Call {PHONE_DISPLAY}
          </TrackedCta>
        </div>
        <p className="mt-5 text-xs text-white/45">
          We send the guide’s licence card before you pay anything. Nothing is charged to confirm.
        </p>
      </div>
      <style>{`
        section .${styles.cta} { background: ${palette.accent}; color: ${palette.accentInk}; }
      `}</style>
    </section>
  );
}

export { styles as tgStyles };
