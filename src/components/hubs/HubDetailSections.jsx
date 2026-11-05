// src/components/hubs/HubDetailSections.jsx
//
// The sections a category hub needs to be a page rather than a list of links.
//
// WHY THIS EXISTS
// ---------------
// Measured in Week 56: /cab-service and /taxi-fare render through
// CategoryHubClient, which produces a hero, one intro paragraph, a grid of link
// tiles and a closing call to action. Around 130 words of prose, and schema
// limited to CollectionPage, BreadcrumbList and ItemList. No service node, no
// offer, no price, no fare table.
//
// Both target commercial head terms that return no impressions at all, and the
// pages that do rank for those terms run 2,500 to 4,000 words and show rupee
// figures before the visitor types anything. The deeper shape already existed
// in this repository, in the outstation and one-way hub files; it had simply
// never been applied to the two thinnest pages.
//
// WHAT IT RENDERS, AND WHERE THE NUMBERS COME FROM
// ------------------------------------------------
// Everything here is passed in from the family's own data file. The per-km
// rates come from src/utilis/pricing.js, the fares and surcharges from the
// per-city records. Nothing is written here to fill the template out: a hub
// with no fare data renders no fare table rather than an invented one.
//
// Server component. No client bundle cost.

import Link from '@/components/ui/CanonicalLink';

function Section({ title, lead, children }) {
  return (
    <section className="border-t border-slate-200 bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">{title}</h2>
        {lead && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{lead}</p>}
        <div className="mt-5">{children}</div>
      </div>
    </section>
  );
}

export default function HubDetailSections({
  rateRows = [],
  rateNote,
  highlights = [],
  highlightsTitle,
  highlightsLead,
  examples = [],
  examplesTitle,
  examplesLead,
  faqs = [],
  tables = [],
  closing,
}) {
  return (
    <>
      {rateRows.length > 0 && (
        <Section
          title="What a cab actually costs"
          lead="Per-kilometre rates across the fleet. Fuel, the driver and air conditioning are included; toll, parking, state entry and any night allowance are billed at actuals."
        >
          {/* overflow-x-auto without a breakpoint prefix: a fare table overflows
              on a phone, which is the width the guard is for. */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th scope="col" className="py-2 pr-4 font-semibold">Vehicle</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Seats</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Per km</th>
                  <th scope="col" className="py-2 font-semibold">Typically used for</th>
                </tr>
              </thead>
              <tbody>
                {rateRows.map((r) => (
                  <tr key={r.vehicle} className="border-b border-slate-100 align-top">
                    <td className="py-3 pr-4 font-bold text-slate-900">{r.vehicle}</td>
                    <td className="py-3 pr-4 text-slate-600">{r.seats}</td>
                    <td className="py-3 pr-4 font-bold text-slate-900 [font-variant-numeric:tabular-nums]">{r.perKm}</td>
                    <td className="py-3 text-slate-600">{r.useFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rateNote && <p className="mt-4 text-sm text-slate-600">{rateNote}</p>}
        </Section>
      )}

      {highlights.length > 0 && (
        <Section title={highlightsTitle || 'What you can book'} lead={highlightsLead}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-bold text-slate-900">
                  {h.name}
                  {h.price && <span className="ml-2 font-extrabold text-amber-700">{h.price}</span>}
                </p>
                {h.description && <p className="mt-1 text-sm leading-relaxed text-slate-600">{h.description}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {examples.length > 0 && (
        <Section title={examplesTitle || 'Example fares'} lead={examplesLead}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th scope="col" className="py-2 pr-4 font-semibold">City</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Journey</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Distance</th>
                  <th scope="col" className="py-2 font-semibold">Fare</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((e) => (
                  <tr key={`${e.city}-${e.journey}`} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-semibold text-slate-900">
                      {e.href ? <Link href={e.href} className="underline decoration-slate-300 underline-offset-2 hover:decoration-amber-500">{e.city}</Link> : e.city}
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{e.journey}</td>
                    <td className="py-3 pr-4 text-slate-600 [font-variant-numeric:tabular-nums]">{e.distance}</td>
                    <td className="py-3 font-bold text-slate-900 [font-variant-numeric:tabular-nums]">{e.fare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {tables.filter((t) => t && t.rows && t.rows.length).map((t) => (
        <Section key={t.title} title={t.title} lead={t.lead}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  {t.columns.map((c) => (
                    <th key={c} scope="col" className="py-2 pr-4 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row, i) => (
                  <tr key={row.key || i} className="border-b border-slate-100">
                    {row.cells.map((cell, j) => (
                      <td key={j} className={`py-3 pr-4 ${j === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'} ${/^[₹\d]/.test(String(cell)) ? '[font-variant-numeric:tabular-nums]' : ''}`}>
                        {j === 0 && row.href ? (
                          <Link href={row.href} className="underline decoration-slate-300 underline-offset-2 hover:decoration-amber-500">{cell}</Link>
                        ) : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ))}

      {faqs.length > 0 && (
        <Section title="Questions people ask before booking">
          <dl className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-2xl border border-slate-200 bg-white p-4">
                <dt className="font-bold text-slate-900">{f.question}</dt>
                <dd className="faq-answer mt-1.5 text-sm leading-relaxed text-slate-600">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {closing && (
        <Section title={closing.title}>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{closing.body}</p>
        </Section>
      )}
    </>
  );
}
