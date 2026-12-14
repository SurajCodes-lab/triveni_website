import { adventureLinksFor, adventureUrl } from '@/lib/content/adventure-crosslinks';

// Server-rendered block linking to Triveni Adventure, our Rishikesh operation.
//
// Returns null for any path without an entry, so it is safe to wire into
// templates that serve hundreds of pages — only the Rishikesh, Haridwar and
// Char Dham pages render anything.
//
// These are cross-site links, so they open in a new tab and carry rel="noopener".
// They are NOT marked nofollow: the Adventure site is our own property and the
// link is editorial, pointing a reader at the half of their trip this site does
// not handle.
export default function AdventureActivities({ path, className = '', tone = 'light' }) {
  const block = adventureLinksFor(path);
  if (!block) return null;
  const dark = tone === 'dark';

  return (
    <section
      id="adventure-activities"
      aria-labelledby="adventure-activities-heading"
      className={`${dark ? 'px-5 py-10 text-white sm:px-8 lg:px-12' : 'bg-teal-50/50 px-4 py-8 sm:px-6 sm:py-10'} ${className}`}
    >
      <div className={dark ? 'mx-auto max-w-7xl rounded-[2rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10 sm:p-8' : 'mx-auto max-w-5xl rounded-2xl border border-teal-200 bg-white p-5 sm:p-7'}>
        <p className={`text-xs font-semibold uppercase tracking-wide ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
          Triveni Adventure · Rishikesh
        </p>
        <h2
          id="adventure-activities-heading"
          className={dark ? 'font-display-serif mt-2 text-2xl font-bold text-white sm:text-3xl' : 'mt-2 text-xl font-bold text-slate-900 sm:text-2xl'}
        >
          {block.heading}
        </h2>
        <p className={`mt-3 leading-relaxed ${dark ? 'text-white/65' : 'text-slate-700'}`}>{block.intro}</p>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {block.links.map(([slug, label, note]) => (
            <li key={slug}>
              <a
                href={adventureUrl(slug)}
                target="_blank"
                rel="noopener"
                className={dark ? 'flex min-h-11 flex-col justify-center rounded-xl bg-white/[0.04] px-4 py-3 ring-1 ring-inset ring-white/10 hover:ring-teal-300/50' : 'flex min-h-11 flex-col justify-center rounded-lg border border-teal-200 bg-teal-50/60 px-4 py-3 hover:bg-teal-100'}
              >
                <span className={`flex items-center justify-between gap-2 font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>
                  <span>{label}</span>
                  <span aria-hidden="true" className={dark ? 'text-teal-300' : 'text-teal-700'}>↗</span>
                </span>
                {note && <span className={`mt-0.5 text-sm ${dark ? 'text-white/55' : 'text-slate-600'}`}>{note}</span>}
              </a>
            </li>
          ))}
        </ul>

        <p className={`mt-4 text-sm leading-6 ${dark ? 'text-white/55' : 'text-slate-600'}`}>
          Activities are booked with Triveni Adventure and the cab is booked here. Confirm the
          activity first — its reporting time decides when you need to leave.
        </p>
      </div>
    </section>
  );
}
