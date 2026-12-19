// src/components/partner/PartnerPage.jsx
//
// The three commercial utility pages (new-pages list, phase 6) on the elevated
// template: what the arrangement is, what is needed, how it works, the public
// card as the reference, and the application or enquiry form.
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, CheckList, Chips, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import PartnerApplicationForm from './PartnerApplicationForm';
import { Car, ShieldCheck, Handshake, ArrowRight } from '@/components/ui/icons';

const ICONS = [Car, ShieldCheck, Handshake];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function PartnerPage({ data: d }) {
  const nav = [...d.sections.map((s) => ({ href: `#${slug(s.kicker)}`, label: s.kicker })), { href: '#apply', label: 'Apply' }, { href: '#faq', label: 'Questions', count: d.faqs.length }];
  return (
    <Shell>
      <SetStickyCta price={d.highlight} label={d.title} whatsappText={d.waText} />
      <Hero
        crumbs={[{ href: '/about', label: 'About' }, { label: d.title }]}
        kicker={d.kicker}
        title={d.title}
        lead={d.lead}
        highlight={d.highlight}
        highlightNote={d.highlightNote}
        bullets={['Every trip in writing', 'Dispatch answers 24x7', 'North India']}
        image={d.image}
        imageAlt={d.imageAlt}
        inset={d.inset}
        badge={d.badge}
        specs={d.specs.map((s, i) => ({ icon: ICONS[i], label: s.label, value: s.value }))}
        waText={d.waText}
      />
      <StatsBand stats={d.stats} />
      <SectionNav items={nav} />
      <Section>
        <Heading kicker="In short" title={d.title} desc={d.intro} />
      </Section>
      {d.sections.map((s, idx) => (
        <Section key={s.kicker} id={slug(s.kicker)} tone={idx % 2 === 0 ? 'muted' : 'plain'}>
          <Heading kicker={s.kicker} title={s.title} />
          {(s.paras || []).map((p) => <p key={p.slice(0, 40)} className="mt-6 max-w-3xl text-[15px] leading-relaxed text-white/75 sm:text-base">{p}</p>)}
          {s.list && <div className="mt-8 max-w-3xl"><Tile><CheckList items={s.list} /></Tile></div>}
          {s.steps && (
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {s.steps.map((st, i) => (
                <li key={st.title} className="reveal-up rounded-[1.75rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10">
                  <span className="font-display-serif text-3xl font-bold text-amber-300">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-3 font-bold text-white">{st.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/60">{st.text}</p>
                </li>
              ))}
            </ol>
          )}
          {s.table && (
            <div className="mt-8 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/55"><tr>{s.table.head.map((h) => <th key={h} className="px-5 py-4 font-semibold">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-white/[0.07]">{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={`${r[0]}-${i}`} className={`px-5 py-4 ${i === 0 ? 'font-semibold text-white' : /^₹/.test(String(c)) ? 'text-amber-300' : 'text-white/60'}`}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
        </Section>
      ))}
      <Section id="apply">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Heading kicker="Apply" title={d.cta.title} desc={d.cta.lede} />
            {d.links.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Also</p>
                <ul className="mt-4 divide-y divide-white/[0.07]">
                  {d.links.map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><ArrowRight className="h-3.5 w-3.5 text-white/45" aria-hidden="true" /></Link></li>)}
                </ul>
              </div>
            )}
            <div className="mt-6"><Chips items={[...d.others, { href: '/pay-online', label: 'Pay online', note: 'on WhatsApp' }]} /></div>
          </div>
          <div className="lg:col-span-7"><PartnerApplicationForm kind={d.formType} source={`/${d.pageSlug}`} /></div>
        </div>
      </Section>
      <div id="faq"><FaqGrid faqs={d.faqs} title={`${d.title}: the questions`} /></div>
      <CtaBand title={d.cta.title} lede={d.cta.lede} waText={d.waText} secondary={{ href: '/contact', label: 'Contact' }} />
    </Shell>
  );
}
