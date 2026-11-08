/**
 * PageAnswer — the direct answer that opens a page.
 *
 * A server component on purpose. The existing DirectAnswer is `'use client'`
 * and animates in with framer-motion from `initial={{ opacity: 0 }}` on
 * `whileInView`, which is the right trade for a block halfway down a page and
 * the wrong one for the block at the top: it starts invisible, waits for the
 * bundle, and is the element most likely to be the LCP. This renders in the
 * server HTML, visible, with no JavaScript of its own.
 *
 * It carries three jobs at once:
 *
 *   1. The reader gets the answer without scrolling or waiting.
 *   2. A search engine printing a direct answer has one plainly marked to take
 *      — `.direct-answer` and `.key-info` are the hooks the rest of the site
 *      already uses, and the Question/Answer itemscope pair is what the
 *      existing speakable markup points at.
 *   3. An assistant composing prose has a sentence that stays true when it is
 *      lifted off the page, with its basis attached. That is what `source` is
 *      for, and it is why the answer should read as a whole sentence naming
 *      its subject rather than as a fragment that depends on the h1 above it.
 *
 * `answer` must be supported by the page's own data. Nothing here invents a
 * figure, and a page with no answer worth stating should render no block.
 */
export default function PageAnswer({ question, answer, facts = [], source, className = '' }) {
  if (!question || !answer) return null;

  return (
    <section
      className={`direct-answer rounded-xl border-l-4 border-amber-500 bg-amber-50/70 p-5 md:p-6 mb-8 ${className}`}
      itemScope
      itemType="https://schema.org/Question"
      aria-label="Quick answer"
    >
      <h2
        className="text-base md:text-lg font-bold text-gray-900 mb-3"
        itemProp="name"
      >
        {question}
      </h2>

      <div itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
        <p
          className="key-info text-lg md:text-xl font-semibold leading-relaxed text-gray-900"
          itemProp="text"
          data-citation-source="true"
        >
          {answer}
        </p>
      </div>

      {facts.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-lg bg-white px-3 py-2 border border-amber-200">
              <dt className="text-xs uppercase tracking-wide text-gray-500">{f.label}</dt>
              <dd className="text-base font-semibold text-gray-900">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {source && (
        <p className="mt-3 text-xs text-gray-600">
          <cite className="not-italic">{source}</cite>
        </p>
      )}
    </section>
  );
}
