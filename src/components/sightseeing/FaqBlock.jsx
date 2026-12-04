// src/components/sightseeing/FaqBlock.jsx
//
// The FAQ band on the redesigned inner pages. Phase 6 of the redesign.
//
// Server component. The questions come in from the same generators the old
// client accordions used (generateCityFAQs, generateTourFAQs, or a page's own
// list), so the text is unchanged; what changes is that the answers are in the
// DOM for every reader and every crawler, as <details>, with no JavaScript
// between the question and the answer. The FAQPage JSON-LD is emitted here
// from the same array, exactly as the old FaqGrid emitted it, so the schema
// and the visible text can never drift apart.

import { Section } from '@/components/ds';
import { generateFAQSchema } from '@/lib/seo/schema-generators';

export default function FaqBlock({ faqs = [], eyebrow = 'Before you book', title, lede, schema = true, firstSpeakable = true, tone = 'surface', headingId }) {
  if (!faqs.length) return null;
  const json = schema ? generateFAQSchema(faqs) : null;
  return (
    <Section eyebrow={eyebrow} title={title} lede={lede} tone={tone} width="wide" aria-labelledby={headingId}>
      {json && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />}
      <div className="grid items-start gap-3 lg:grid-cols-2">
        {faqs.map((f, i) => (
          <details key={f.question} className="group rounded-2xl border border-line bg-canvas p-5" open={i === 0}>
            <summary className={`cursor-pointer list-none text-base font-bold leading-relaxed text-ink marker:content-none [&::-webkit-details-marker]:hidden ${i === 0 && firstSpeakable ? 'speakable-faq-first' : ''}`}>{f.question}</summary>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{f.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
