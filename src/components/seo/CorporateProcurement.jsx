/**
 * CorporateProcurement — the supplier-document half of a corporate page.
 *
 * Week 57. The site does not reach the first ten results for corporate employee
 * transport in Noida, and every operator that does is an independent of
 * comparable size. What those pages carry is procurement substance: billing
 * models, how to get set up as an approved vendor, compliance, fleet.
 *
 * The site holds better versions of all of it — corporatePricingModels,
 * corporateVsAggregator, corporateOnboardingSteps and corporateCompliance — and
 * renders them ONLY on the national hub. The nine city pages, which are what a
 * buyer searching "corporate cab service <city>" actually lands on, imported
 * the fleet and the benefits and none of the four. So the page a buyer reaches
 * described a cab service and the page they did not reach described a supplier.
 *
 * This is a server component and the blocks render in the server HTML: the
 * point is that a buyer and a crawler both read them without waiting for a
 * bundle. It takes `city` so each page's copy names the city it is about rather
 * than repeating one national sentence nine times.
 */
export default function CorporateProcurement({ city, pricingModels = [], vsAggregator = [], onboardingSteps = [], compliance = [] }) {
  const where = city ? ` in ${city}` : '';

  return (
    <>
      {pricingModels.length > 0 && (
        <section className="py-16 bg-slate-50" aria-labelledby="corp-pricing">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 id="corp-pricing" className="text-3xl font-bold text-slate-900 mb-3">
                How corporate billing works{where}
              </h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Pay per trip, lock a fixed monthly rate, or run a dedicated fleet. Every model includes a GST invoice and a dedicated account manager.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {pricingModels.map((m) => (
                <div
                  key={m.id}
                  className={`relative rounded-3xl p-8 border flex flex-col ${
                    m.popular
                      ? 'bg-slate-900 border-cyan-400/40 shadow-2xl shadow-cyan-500/20'
                      : 'bg-white border-slate-200 shadow-lg'
                  }`}
                >
                  {m.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      MOST POPULAR
                    </span>
                  )}
                  <div className="text-4xl mb-4" aria-hidden="true">{m.icon}</div>
                  <h3 className={`text-xl font-bold mb-1 ${m.popular ? 'text-white' : 'text-slate-900'}`}>{m.name}</h3>
                  <p className={`text-sm mb-3 ${m.popular ? 'text-slate-300' : 'text-slate-500'}`}>{m.headline}</p>
                  <div className={`text-lg font-black mb-4 ${m.popular ? 'text-cyan-400' : 'text-cyan-600'}`}>{m.rateFrom}</div>
                  <div className="text-xs uppercase tracking-wide font-semibold mb-2 text-slate-400">Best for</div>
                  <p className={`text-sm mb-4 ${m.popular ? 'text-slate-200' : 'text-slate-600'}`}>{m.bestFor}</p>
                  <ul className="space-y-2 mt-auto">
                    {(m.inclusions || []).map((inc) => (
                      <li key={inc} className={`text-sm flex gap-2 ${m.popular ? 'text-slate-200' : 'text-slate-700'}`}>
                        <span className="text-cyan-500" aria-hidden="true">✓</span>
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-4 pt-4 border-t text-xs ${m.popular ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                    {m.billing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {vsAggregator.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="corp-vs">
          <div className="max-w-6xl mx-auto px-4">
            <h2 id="corp-vs" className="text-3xl font-bold text-slate-900 mb-3 text-center">
              A corporate contract{where} compared with ride-hailing apps
            </h2>
            <p className="text-slate-600 text-center mb-8 max-w-3xl mx-auto">
              The questions a transport or admin manager is asked to answer before a supplier is approved.
            </p>
            {/* Wide table, so it scrolls inside its own container rather than
                making the page scroll sideways on a phone. */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="text-left px-5 py-3 font-semibold">Requirement</th>
                    <th scope="col" className="text-left px-5 py-3 font-semibold">Triveni corporate contract</th>
                    <th scope="col" className="text-left px-5 py-3 font-semibold">Ride-hailing app</th>
                  </tr>
                </thead>
                <tbody>
                  {vsAggregator.map((row, i) => (
                    <tr key={row.feature} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                      <th scope="row" className="text-left px-5 py-3 font-semibold text-slate-900 align-top">{row.feature}</th>
                      <td className="px-5 py-3 text-slate-700 align-top">{row.triveni}</td>
                      <td className="px-5 py-3 text-slate-500 align-top">{row.aggregator}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {onboardingSteps.length > 0 && (
        <section className="py-16 bg-slate-50" aria-labelledby="corp-onboard">
          <div className="max-w-5xl mx-auto px-4">
            <h2 id="corp-onboard" className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Setting up an account{where}
            </h2>
            <p className="text-slate-600 text-center mb-8">
              From first enquiry to daily operations, with a proposal inside 24 hours.
            </p>
            <ol className="space-y-4">
              {onboardingSteps.map((s) => (
                <li key={s.step} className="flex gap-4 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-600 text-white font-bold grid place-items-center">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{s.title}</h3>
                    <p className="text-sm text-slate-600">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {compliance.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="corp-compliance">
          <div className="max-w-6xl mx-auto px-4">
            <h2 id="corp-compliance" className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Compliance, safety and reporting
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {compliance.map((c) => (
                <div key={c.title} className="rounded-2xl p-6 border border-slate-200 bg-slate-50">
                  <div className="text-3xl mb-3" aria-hidden="true">{c.icon}</div>
                  <h3 className="font-bold text-slate-900 mb-2">{c.title}</h3>
                  <p className="text-sm text-slate-600">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
