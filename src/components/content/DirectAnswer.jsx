// src/components/content/DirectAnswer.jsx
//
// The direct answer block, for the families that had none.
//
// WHY THIS EXISTS
// ---------------
// Measured across all 3,843 built pages in Week 53: only 905 carry a direct,
// extractable answer near the top. The gap is concentrated in exactly the
// families that matter commercially:
//
//     Corridor / route    601 pages    0%
//     One-way cab         180 pages    0%
//     Corporate           150 pages    0%
//     Round trip           79 pages    0%
//     Char Dham            51 pages    0%
//     Near-city list       29 pages    0%
//     Wedding              26 pages    0%
//     Toll                 25 pages    0%
//     Airport / station   123 pages    1%
//     Distance            206 pages   18%
//
// That matters more on this site than on most. Roughly two and a half million of
// the quarter's six and a half million impressions sit on questions Google
// answers in its own results page, and a better listing does not recover them —
// that was tested on the attraction guides across a million impressions and
// found to make no difference. The only route into that volume is to be the
// source the generated answer is built from, and an answer engine retrieves
// passages, not pages. The passage it prefers is short, self-contained, and
// answers the question outright.
//
// Most pages here open with context and reach the answer several paragraphs
// down, which makes them poor candidates even when they hold the best answer
// available.
//
// WHAT IT RENDERS, AND WHY IN THIS SHAPE
// --------------------------------------
//   heading  — the question as somebody actually types it. An engine matches a
//              heading to a question before it matches a paragraph.
//   lead     — forty to sixty words answering it outright, with the figure in
//              it. Not a summary of the page and not marketing copy: the answer,
//              stated first, in a form that can be lifted and attributed.
//   facts    — three to five label/value pairs in a real <dl>. This is the
//              shape most readily extracted, and it is also what the Week 52
//              table work established: a figure with its name beside it.
//
// The page continues exactly as it did. Nothing is removed to make room.
//
// THE RULE IT ENFORCES
// --------------------
// It returns null unless it has both a lead and at least two facts. Every caller
// derives those from the page's OWN data, so no sentence is reusable for another
// page with a name swapped — which is the same constraint CityQuickAnswer
// documents, and the reason the family audit found the list shapes
// distinguishable while the grid shapes were not.
//
// A page that cannot say something true and specific gets no block rather than a
// generic one.

/* Week 54 — the `tone` prop.
 *
 * Every family this block was first built for renders on a white page, so the
 * component painted one palette: slate text on white, inside a slate-50 band.
 * Four of the families reached this week do not. /airport-service and
 * /delhi-ncr-airports-guide render inside AirportShell, /wedding/cars/* and
 * /wedding/baraat-tempo-traveller on bg-slate-950, /wedding/doli-car-rental on
 * #0F0A1A, /railway-station-taxi on a dark hub shell. Dropping a white card
 * into those reads as a rendering fault rather than as the page's answer, and a
 * block a reader distrusts on sight is not worth the retrieval it earns.
 *
 * So `tone` selects the palette and nothing else — same markup, same id, same
 * eyebrow wording, same <dl>. 'light' reproduces the original classes exactly
 * and is the default, so the ~70 pages already calling this component are
 * untouched by the addition.
 */
const TONES = {
  light: {
    band: 'border-y border-slate-200 bg-slate-50/70',
    card: 'border-slate-200 bg-white',
    eyebrow: 'text-amber-700',
    heading: 'text-slate-900',
    lead: 'text-slate-700',
    rule: 'border-slate-200',
    label: 'text-slate-500',
    value: 'text-slate-900',
    note: 'text-slate-600',
  },
  dark: {
    band: 'border-y border-white/10 bg-white/[0.03]',
    card: 'border-white/10 bg-white/[0.05]',
    eyebrow: 'text-amber-300',
    heading: 'text-white',
    lead: 'text-slate-300',
    rule: 'border-white/15',
    label: 'text-slate-400',
    value: 'text-white',
    note: 'text-slate-400',
  },
};

export default function DirectAnswer({
  heading,
  lead,
  facts = [],
  note,
  id = 'direct-answer',
  tone = 'light',
}) {
  const usable = (Array.isArray(facts) ? facts : []).filter(
    (f) => f && f.label && f.value !== null && f.value !== undefined && String(f.value).trim() !== '',
  );

  if (!lead || usable.length < 2) return null;

  const t = TONES[tone] || TONES.light;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${t.band} px-4 py-8 sm:px-6 sm:py-10`}
    >
      <div className={`mx-auto max-w-5xl rounded-2xl border ${t.card} p-5 sm:p-7`}>
        {/* The eyebrow is the retrieval cue, and it is the same wording the 905
            pages that already carry a block use ("— the short answer"). Keeping
            one phrase across the site means one detector finds all of them. */}
        <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${t.eyebrow}`}>
          Short answer
        </p>
        <h2 id={`${id}-heading`} className={`mt-1 text-xl font-bold ${t.heading} sm:text-2xl`}>
          {heading}
        </h2>

        {/* The lifted passage. Kept as one paragraph deliberately: an engine
            retrieving half an answer is worse than retrieving none. */}
        <p data-snippet-type="direct-answer" className={`direct-answer mt-3 max-w-[72ch] leading-relaxed ${t.lead}`}>{lead}</p>

        <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {usable.map((f) => (
            <div key={f.label} className={`border-l-2 ${t.rule} pl-3`}>
              <dt className={`text-xs font-semibold uppercase tracking-wide ${t.label}`}>
                {f.label}
              </dt>
              <dd className={`mt-0.5 font-bold ${t.value} [font-variant-numeric:tabular-nums]`}>
                {f.value}
              </dd>
            </div>
          ))}
        </dl>

        {note && <p className={`mt-5 text-sm ${t.note}`}>{note}</p>}
      </div>
    </section>
  );
}
