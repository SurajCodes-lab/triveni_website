import Link from '@/components/ui/CanonicalLink';
import { priorityPageGuides } from '@/lib/content/priority-page-guides';
import { canonicalLink } from '@/lib/seo/canonical-link';

// Server-rendered slot: the client template receives only this page's markup.
export default function PriorityPageGuide({ path, tone = 'light' }) {
  const guide = priorityPageGuides[path];
  if (!guide) return null;
  const dark = tone === 'dark';
  // An entry may carry only metaTitle and metaDescription — a listing override
  // with no on-page block. guide.sections.map() threw on those, so the renderer
  // now treats the block as absent rather than crashing the page at build.
  const sections = Array.isArray(guide.sections) ? guide.sections : [];
  const links = Array.isArray(guide.links) ? guide.links : [];
  if (!guide.title && !guide.intro && !sections.length) return null;
  return (
    <section id="journey-planning" aria-labelledby="journey-planning-heading" className={dark ? 'px-5 py-10 text-white sm:px-8 lg:px-12' : 'bg-amber-50/60 px-4 py-8 sm:px-6 sm:py-10'}>
      <div className={dark ? 'mx-auto max-w-7xl rounded-[2rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10 sm:p-8' : 'mx-auto max-w-5xl rounded-2xl border border-amber-200 bg-white p-5 sm:p-7'}>
        <h2 id="journey-planning-heading" className={dark ? 'font-display-serif text-2xl font-bold text-white sm:text-3xl' : 'text-xl font-bold text-slate-900 sm:text-2xl'}>{guide.title}</h2>
        {guide.intro && <p className={`mt-3 leading-relaxed ${dark ? 'text-white/65' : 'text-slate-700'}`}>{guide.intro}</p>}
        {sections.length > 0 && (
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {sections.map(([heading, text]) => (
            <div key={heading}>
              <h3 className={`font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>{heading}</h3>
              <p className={`mt-2 text-sm leading-6 ${dark ? 'text-white/65' : 'text-slate-700'}`}>{text}</p>
            </div>
          ))}
        </div>
        )}
        {guide.sources?.length > 0 && (
          <p className={`mt-5 text-sm leading-6 ${dark ? 'text-white/55' : 'text-slate-600'}`}>Visitor information:{' '}
            {guide.sources.map(([label, href], i) => <span key={href}>{i > 0 ? ' · ' : ''}<a href={href} className={dark ? 'underline underline-offset-4 hover:text-white' : 'underline underline-offset-4 hover:text-slate-900'}>{label}</a></span>)}
          </p>
        )}
        {links.length > 0 && (
        <nav aria-label="Related journey planning" className={`mt-5 flex flex-wrap gap-3 border-t pt-4 ${dark ? 'border-white/10' : 'border-slate-200'}`}>
          {links.map(([label, href]) => <Link key={href} href={canonicalLink(href)} className={dark ? 'inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/85 hover:border-amber-400/40 hover:text-amber-200' : 'inline-flex min-h-11 items-center rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-100'}>{label}</Link>)}
        </nav>
        )}
      </div>
    </section>
  );
}
