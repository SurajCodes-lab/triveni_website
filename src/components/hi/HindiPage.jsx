// src/components/hi/HindiPage.jsx
//
// The Hindi pages (new-pages list, phase 6) on the elevated template. One
// renderer for the ten records in hindiPagesData.js: hero, stats, a section
// row, then each section's paragraphs, facts, table, photo cards, chips or
// steps, the FAQ grid and the CTA band. Noto Sans Devanagari is loaded here
// and handed to the template's three font variables, so the serif headline
// and the sans body both set in a face that has the script; the site's Latin
// faces have no Devanagari and would otherwise fall to whatever the device has.
import { Noto_Sans_Devanagari } from 'next/font/google';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, KeyValue, Chips, PhotoCards, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { Route as RouteIcon, Clock, IndianRupee, Globe } from '@/components/ui/icons';

const hindi = Noto_Sans_Devanagari({ subsets: ['devanagari', 'latin'], weight: ['400', '600', '700'], display: 'swap', variable: '--font-hindi' });
const ICONS = [RouteIcon, Clock, IndianRupee];

export default function HindiPage({ data: d }) {
  const nav = [...d.sections.map((s) => ({ href: `#${s.id}`, label: s.kicker || s.title })), { href: '#faq', label: 'सवाल-जवाब', count: d.faqs.length }];
  return (
    <div lang="hi" className={hindi.variable} style={{ '--font-serif': 'var(--font-hindi), Georgia, serif', '--font-sans': 'var(--font-hindi), system-ui, sans-serif', '--font-display': 'var(--font-hindi), system-ui, sans-serif' }}>
      <Shell>
        <SetStickyCta price={d.highlight} label={d.title} whatsappText={d.waText} />
        <Hero
          crumbs={d.crumbs}
          kicker={d.kicker}
          title={d.title}
          lead={d.lead}
          highlight={d.highlight}
          highlightNote={d.highlightNote}
          bullets={['ईंधन, ड्राइवर और AC शामिल', 'लिखित किराया पहले', 'टोल और पार्किंग अलग']}
          image={d.image}
          imageAlt={d.imageAlt}
          inset={d.inset}
          badge={d.badge}
          specs={(d.specs || []).slice(0, 3).map((s, i) => ({ icon: ICONS[i], label: s.label, value: s.value }))}
          waText={d.waText}
        />
        <StatsBand stats={d.stats} />
        <SectionNav items={nav} />
        {d.en && (
          <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
            <Link href={d.en} hrefLang="en-IN" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80 hover:border-amber-400/40 hover:text-amber-200"><Globe className="h-4 w-4 text-amber-400" aria-hidden="true" />यह पेज अंग्रेज़ी में: {d.enLabel}</Link>
          </div>
        )}

        {d.sections.map((s, idx) => (
          <Section key={s.id} id={s.id} tone={idx % 2 === 1 ? 'muted' : 'plain'}>
            <Heading kicker={s.kicker} title={s.title} />
            {(s.paras || []).map((p) => <p key={p.slice(0, 48)} className="mt-6 max-w-3xl text-[15px] leading-relaxed text-white/75 sm:text-base">{p}</p>)}
            {s.table && (
              <div className="mt-8 overflow-x-auto rounded-[2rem] ring-1 ring-inset ring-white/10">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-white/[0.04] text-xs tracking-wider text-white/55">
                    <tr>{s.table.head.map((h, i) => <th key={h} className={`px-5 py-4 font-semibold ${i > 0 ? 'text-right' : ''}`}>{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {s.table.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => <td key={`${row[0]}-${i}`} className={`px-5 py-4 ${i === 0 ? 'font-semibold text-white' : i === row.length - 1 || /^₹/.test(String(cell)) ? 'text-right text-amber-300' : 'text-right text-white/70'}`}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.cards && s.cards.length > 0 && <div className="mt-8"><PhotoCards items={s.cards} /></div>}
            {s.steps && s.steps.length > 0 && (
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
            {s.kv && s.kv.length > 0 && <div className="mt-8 grid gap-5 lg:grid-cols-2"><div className="self-start"><KeyValue rows={s.kv} /></div>{s.chips && s.chips.length > 0 && <div><Chips items={s.chips} /></div>}</div>}
            {(!s.kv || !s.kv.length) && s.chips && s.chips.length > 0 && <div className="mt-8"><Chips items={s.chips} /></div>}
          </Section>
        ))}

        {d.gallery && d.gallery.length >= 3 && (
          <Section>
            <Heading kicker="तस्वीरों में" title={d.imageAlt} />
            <div className="mt-10"><Gallery items={d.gallery} /></div>
          </Section>
        )}

        <div id="faq"><FaqGrid faqs={d.faqs} kicker="अक्सर पूछे जाने वाले सवाल" title="सवाल-जवाब" /></div>
        {d.others && d.others.length > 0 && (
          <Section>
            <Heading kicker="हिन्दी में और पेज" title="और पढ़ें" />
            <div className="mt-8"><Chips items={d.others} /></div>
          </Section>
        )}
        <CtaBand title={d.cta.title} lede={d.cta.lede} waText={d.waText} secondary={d.en ? { href: d.en, label: 'English page' } : undefined} />
      </Shell>
    </div>
  );
}
