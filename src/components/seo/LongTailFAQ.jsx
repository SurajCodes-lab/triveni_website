/**
 * LongTailFAQ — a question list whose answers are actually in the page.
 *
 * WHAT WAS WRONG (measured Week 54)
 * ---------------------------------
 * This component rendered the answer only for the row the reader had open:
 *
 *     {isOpen && (<div itemProp="acceptedAnswer" ...>{f.answer}</div>)}
 *
 * One row of sixteen is open on first paint, so the served HTML carried the
 * other fifteen as bare question text. Across the build: 524 pages, 8,384
 * microdata Question nodes, and 7,860 of them — 93.8% — published a question
 * with no answer attached. The answers were in no JSON-LD either; the page's
 * FAQPage block is built from a different array.
 *
 * Two consequences. A Question node asserting a name and no acceptedAnswer is
 * not valid Q&A markup, so the block earned nothing. And a reader arriving from
 * search met a wall of fifteen questions the page appeared not to answer.
 *
 * The component's own header had been claiming the opposite all along: "Renders
 * each Q as a <details> (microdata schema:Question / schema:Answer) so AI
 * engines see structured Q&A even without parsing JSON-LD."
 *
 * WHAT IT DOES NOW
 * ----------------
 * Exactly that. <details>/<summary>, so every answer is in the HTML, the markup
 * is complete, and the collapse works with no JavaScript at all — which is also
 * why this file no longer needs 'use client' or useState. The first row is open
 * by default, as before.
 */

export default function LongTailFAQ({
  faqs = [],
  heading,
  tone = 'light',
  className = '',
}) {
  if (!faqs?.length) return null;
  const dark = tone === 'dark';

  return (
    <section
      className={`long-tail-faq ${className}`}
      aria-label={heading || 'Frequently asked questions'}
    >
      {heading && (
        <h2 className={`text-2xl md:text-4xl font-black mb-6 ${dark ? 'text-white' : 'text-slate-900'}`}>{heading}</h2>
      )}
      <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
        {faqs.map((f, i) => (
          <details
            key={f.question || i}
            open={i === 0}
            className={`long-tail-faq-item group rounded-2xl border transition-all ${dark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'} open:shadow-md`}
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
          >
            <summary
              className={`w-full cursor-pointer list-none px-5 md:px-6 py-4 flex justify-between items-start gap-4 ${dark ? 'text-white' : 'text-slate-900'}`}
            >
              <span className="font-semibold text-base md:text-lg leading-snug" itemProp="name">
                {f.question}
              </span>
              <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform group-open:rotate-45 ${dark ? 'bg-amber-500/20 text-amber-200' : 'bg-amber-100 text-amber-700'}`} aria-hidden="true">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </summary>
            <div
              className={`px-5 md:px-6 pb-5 ${dark ? 'text-white/80' : 'text-slate-700'}`}
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
            >
              <div className={`text-base leading-relaxed ${i === 0 ? 'speakable-faq-first faq-answer' : 'faq-answer'}`} itemProp="text">
                {f.answer}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
