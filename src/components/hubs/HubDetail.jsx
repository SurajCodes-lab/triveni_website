// Shared detail blocks for the CategoryHubClient `children` slot.
//
// Week 57: six hubs on that template (/packages, /tour-package,
// /best-time-to-visit, /how-to-reach, /bus-vs-cab, /train-taxi) passed nothing
// into `children` and rendered as 611-734 word link lists — three H2s, two of
// which were template furniture. Each of those hubs HAS a rich dataset behind
// it; none of it reached the hub page.
//
// These components exist so the six render a real table built from their own
// children's data without each page reinventing the markup. Styling matches
// the light CategoryHubClient shell (#f8f7f4 / slate / amber), not the dark
// theme used by the standalone hubs rebuilt in Phase 14.
import Link from '@/components/ui/CanonicalLink';

export function HubSection({ title, lead, children, id, tone = 'light' }) {
  const bg = tone === 'tint' ? 'bg-white' : 'bg-[#f8f7f4]';
  return (
    <section id={id} className={`${bg} border-t border-slate-200/70`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">{title}</h2>
        {lead && <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600 leading-relaxed">{lead}</p>}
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
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table className="w-full border-collapse text-sm" style={{ minWidth }}>
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="text-left">
              {headings.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="bg-slate-900 text-white font-semibold px-3 py-3 border border-slate-700 align-top"
                  style={{ minWidth: 92, wordBreak: 'normal', overflowWrap: 'normal' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 ? 'bg-white' : 'bg-slate-50/70'}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="px-3 py-3 border border-slate-200 align-top text-slate-700"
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
      {note && <p className="mt-3 text-xs text-slate-500">{note}</p>}
    </>
  );
}

/** Direct-answer block. Carries the speakable hook the hubs were missing. */
export function HubAnswer({ children }) {
  return (
    <div
      className="speakable-lead direct-answer rounded-2xl border border-amber-300/70 bg-amber-50 px-5 py-5 text-sm sm:text-base leading-relaxed text-slate-800"
      data-snippet-type="direct-answer"
    >
      {children}
    </div>
  );
}

export function HubCards({ cards }) {
  if (!cards?.length) return null;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="group rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-amber-300 hover:shadow-md transition-all"
        >
          {c.img && (
            <div className="relative h-40 overflow-hidden bg-slate-100">
              <img
                src={c.img}
                alt={c.alt || c.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          )}
          <div className="p-4">
            <div className="font-bold text-slate-900 group-hover:text-amber-700">{c.title}</div>
            {c.sub && <div className="text-xs text-slate-500 mt-0.5">{c.sub}</div>}
            {c.body && <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.body}</p>}
            {c.price && <div className="mt-3 font-bold text-amber-700">{c.price}</div>}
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
    <section className="faq-section bg-white border-t border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight mb-6">{title}</h2>
        <div className="space-y-3">
          {items.map((f, i) => (
            <details
              key={f.question}
              className="group rounded-2xl border border-slate-200 bg-[#f8f7f4] overflow-hidden"
              open={i === 0}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-bold text-slate-900 flex items-start justify-between gap-4 hover:bg-slate-50">
                <span className={i === 0 ? 'speakable-faq-first' : ''}>{f.question}</span>
                <span className="text-amber-600 shrink-0 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.answer}</div>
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
