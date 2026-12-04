// Shared detail blocks for the CategoryHubClient `children` slot.
//
// Week 57: six hubs on that template (/packages, /tour-package,
// /best-time-to-visit, /how-to-reach, /bus-vs-cab, /train-taxi) passed nothing
// into `children` and rendered as 611-734 word link lists — three H2s, two of
// which were template furniture. Each of those hubs HAS a rich dataset behind
// it; none of it reached the hub page.
//
// These components exist so the six render a real table built from their own
// children's data without each page reinventing the markup. Phase 9 of the
// redesign moved the classes onto the design tokens; the markup - the H2s, the
// real <table>, the direct-answer block with its speakable class, the FAQ
// <details> with the first question's speakable class - is as it was.
import Link from '@/components/ui/CanonicalLink';

export function HubSection({ title, lead, children, id, tone = 'light' }) {
  const bg = tone === 'tint' ? 'bg-canvas' : 'bg-canvas-2';
  return (
    <section id={id} className={`${bg} border-t border-line`}>
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-[var(--space-section)] sm:px-6 md:py-[var(--space-section-md)]">
        <h2 className="font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink md:text-3xl">{title}</h2>
        {lead && <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary">{lead}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/**
 * Horizontally scrollable data table.
 * `rows` is an array of arrays; a cell may be a string or JSX.
 * Column minimum widths plus word-break:normal are deliberate — without them
 * the narrow-screen layout breaks cells mid-word, which is the mobile defect
 * found in the blog tables earlier this week.
 */
export function HubTable({ caption, headings, rows, minWidth = 640, note }) {
  if (!rows?.length) return null;
  return (
    <>
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="overflow-hidden rounded-2xl border border-line">
          <table className="w-full border-collapse text-[15px]" style={{ minWidth }}>
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="text-left">
                {headings.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="bg-canvas-2 px-3 py-3 align-top text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted"
                    style={{ minWidth: 92, wordBreak: 'normal', overflowWrap: 'normal' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row, i) => (
                <tr key={i} className="bg-canvas hover:bg-canvas-2">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className="px-3 py-3 align-top text-ink-secondary [&_a]:text-ink [&_strong]:text-ink"
                      style={{ minWidth: 92, wordBreak: 'normal', overflowWrap: 'normal' }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {note && <p className="mt-3 text-xs text-ink-muted">{note}</p>}
    </>
  );
}

/** Direct-answer block. Carries the speakable hook the hubs were missing. */
export function HubAnswer({ children }) {
  return (
    <div
      className="speakable-lead direct-answer rounded-2xl border border-line bg-brand-soft px-5 py-5 text-[15px] leading-relaxed text-ink-secondary sm:text-base [&_strong]:text-ink"
      data-snippet-type="direct-answer"
    >
      {children}
    </div>
  );
}

export function HubCards({ cards }) {
  if (!cards?.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="group overflow-hidden rounded-2xl border border-line bg-canvas shadow-[var(--elev-1)] transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-[var(--elev-3)]"
        >
          {c.img && (
            <div className="relative h-40 overflow-hidden bg-canvas-2">
              <img
                src={c.img}
                alt={c.alt || c.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}
          <div className="p-4">
            <div className="font-display text-base font-bold text-ink">{c.title}</div>
            {c.sub && <div className="mt-0.5 text-xs text-ink-muted">{c.sub}</div>}
            {c.body && <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{c.body}</p>}
            {c.price && <div className="mt-3 font-display font-bold tabular-nums text-ink">{c.price}</div>}
          </div>
        </Link>
      ))}
    </div>
  );
}

/** FAQ block. The first question carries .speakable-faq-first. */
export function HubFaq({ items, title = 'Questions people ask' }) {
  if (!items?.length) return null;
  return (
    <section className="faq-section border-t border-line bg-canvas">
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-[var(--space-section)] sm:px-6 md:py-[var(--space-section-md)]">
        <h2 className="mb-6 font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink md:text-3xl">{title}</h2>
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {items.map((f, i) => (
            <details
              key={f.question}
              className="group overflow-hidden rounded-2xl border border-line bg-canvas"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-base font-bold leading-relaxed text-ink marker:content-none hover:bg-canvas-2 [&::-webkit-details-marker]:hidden">
                <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                <span className="shrink-0 text-xl leading-none text-ink-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-ink-secondary">{f.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** FAQPage schema for a hub's question list. */
export function hubFaqSchema(items) {
  if (!items?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.speakable-faq-first'] },
  };
}
