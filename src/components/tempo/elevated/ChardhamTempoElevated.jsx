// src/components/tempo/elevated/ChardhamTempoElevated.jsx
//
// The Char Dham, Kedarnath and Do Dham by tempo traveller pages (ten of them)
// on the elevated template (December 2026 revamp). Replaces ChardhamTempoClient
// behind the same props: the same H1, lead answer, packages, seater table,
// dham facts and 2026 opening dates, itinerary, inclusions, fare breakdown,
// comparison, tips, amenities, FAQs, reviews, links and the rich block. The
// four dhams carry their own photographs from the bank. One typed claim is
// gone ("2500+ completed pilgrimages"), which the business cannot evidence;
// the verified rating stands in for it. Server-rendered: the calculator is
// the one island.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Crumbs, Stars, Glow, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, Chips, LinkCards, PhotoCards, FaqGrid, CtaBand, wa } from '@/components/elevated/Elevated';
import { TrustTiles } from './TempoKit';
import InfographicPanel from '@/components/seo/InfographicPanel';
import PriceCalculator from '@/components/seo/PriceCalculator';
import OutboundCitations from '@/components/seo/OutboundCitations';
import ExpertQuote from '@/components/seo/ExpertQuote';
import LongTailFAQ from '@/components/seo/LongTailFAQ';
import GroupVehicleProfileSection from '@/components/vehicle/GroupVehicleProfileSection';
import { parseLeadingNumber } from '@/utilis/parseLeadingNumber';
import { tempoRateFor, tempoCalculatorVehicles } from '@/utilis/tempoFleetRates';
import { getCitationsForRoute } from '@/utilis/outboundCitations';
import { getFounderQuoteForContext } from '@/utilis/expertQuotes';
import { generateLongTailFaqs } from '@/utilis/longTailFaqGenerator';
import { placeGallery } from '@/utilis/placeImages';
import { VERIFIED } from '@/lib/seo/business-rating';
import {
  DHAM_FACTS, OPENING_DATES_2026, SEATER_COMPARISON, CHARTER_INCLUSIONS, CHARTER_EXCLUSIONS, ROAD_ALTITUDE_TIPS, GROUP_SEATING_GUIDANCE,
  WHY_TEMPO_ROWS, ORIGIN_DISTANCES, getChardhamFareBreakdown, getChardhamExtendedFaqs, getSiblingChardhamLinks,
} from '@/utilis/chardhamData';
import { MapPin, Users, Star, Shield, Phone, CheckCircle2, Navigation, Clock, Sun, Mountain, Sparkles, Plane, User, XCircle } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';

const DarkTable = ({ caption, head, rows, highlightCol }) => (
  <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-inset ring-white/10">
    <table className="w-full min-w-[640px] text-left text-[15px]">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-white/[0.04] text-xs font-bold uppercase tracking-[0.16em] text-white/50"><tr>{head.map((h, i) => <th key={h} scope="col" className={`px-5 py-3 ${i === highlightCol ? 'text-amber-300' : ''}`}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-white/[0.07]">
        {rows.map((r, i) => <tr key={i} className={`hover:bg-white/[0.03] ${r.hot ? 'bg-amber-400/[0.06]' : ''}`}>{r.cells.map((c, j) => <td key={j} className={`px-5 py-4 ${j === 0 ? 'font-semibold text-white' : j === highlightCol ? 'font-bold text-amber-300' : 'text-white/70'}`}>{c}</td>)}</tr>)}
      </tbody>
    </table>
  </div>
);

export default function ChardhamTempoElevated({ data, reviews = [], reviewCount = 0, vehicleProfile = null }) {
  const { title, origin, destination, duration, intro, whyChoose, packages, itinerary, features, images, slug } = data;
  const startPrice = packages?.[0]?.price || '₹70,000';
  const seventeenPrice = packages?.find((p) => /17/.test(p.vehicle))?.price || '₹85,000';
  const allFaqs = getChardhamExtendedFaqs(data);
  const fareRows = getChardhamFareBreakdown(data);
  const siblings = getSiblingChardhamLinks(slug || data.slug);
  const dist = ORIGIN_DISTANCES[origin] || null;
  const isFullCircuit = destination === 'Chardham Yatra';
  const leadAnswer = `The ${title} by tempo traveller is a ${duration} ${isFullCircuit ? 'four-dham' : ''} pilgrimage covering ${isFullCircuit ? 'Yamunotri, Gangotri, Kedarnath and Badrinath' : destination}. Charters start from ${startPrice} (12-seater) to the 26-seater Maharaja, with the popular 17-seater around ${seventeenPrice} — all-inclusive of an AC tempo, hill driver, fuel, tolls and parking.`;
  const dhamPhotos = placeGallery('chardham', 8);
  const photoFor = (name) => dhamPhotos.find((g) => new RegExp(name, 'i').test(g.src))?.src || null;
  const heroImage = images?.hero || '/images/tempo_hero_section.jpg';
  const waYatra = 'Jai Bhole! I am interested in Chardham Yatra package.';
  const durationDays = parseLeadingNumber(duration);
  const stats = [
    { value: durationDays, suffix: ' days', label: 'Yatra duration', sublabel: 'incl. all dhams' },
    { value: 4, label: 'Dhams covered', sublabel: 'Yamunotri, Gangotri, Kedarnath, Badrinath' },
    { value: tempoRateFor(17), prefix: '₹', suffix: '/km', label: '17-seater', sublabel: 'starting rate' },
    VERIFIED && { value: VERIFIED.ratingValue, suffix: ' / 5', label: 'Pilgrim rating', sublabel: `${VERIFIED.source}, ${VERIFIED.reviewCount} reviews`, format: 'decimal' },
  ].filter((s) => s && typeof s.value === 'number' && s.value > 0);
  const longTailFaqs = generateLongTailFaqs({ mode: 'tempo', origin: origin || 'Haridwar', destination: destination || 'Char Dham', distanceKm: 1600, durationText: `${durationDays} days` });
  const founderQuote = getFounderQuoteForContext('tempo');
  const citations = getCitationsForRoute({ from: origin || 'Haridwar', to: 'Kedarnath', context: 'outstation' });
  const whyIcon = (t) => { const l = t.toLowerCase(); return l.includes('airport') ? Plane : l.includes('safety') || l.includes('verified') ? Shield : l.includes('time') || l.includes('24/7') ? Clock : l.includes('comfort') || l.includes('seats') ? User : l.includes('expert') || l.includes('guide') ? Star : CheckCircle2; };
  const nav = [
    { href: '#packages', label: '2026 packages', count: (packages || []).length },
    { href: '#seaters', label: 'Seater comparison' },
    { href: '#dhams', label: 'The four dhams', count: 4 },
    { href: '#itinerary', label: 'Itinerary', count: (itinerary || []).length },
    { href: '#fare', label: 'Fare breakdown' },
    { href: '#faq', label: 'Questions', count: (allFaqs || []).length },
  ];

  return (
    <Shell>
      {/* ----------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10"><Image src={heroImage} alt={`${title} - Triveni Cabs`} fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-b from-[#070B16]/80 via-[#070B16]/70 to-[#070B16]" /></div>
        <Glow className="h-80 w-80" color="#F59E0B55" style={{ top: '10%', left: '-6%', opacity: 0.5 }} />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
          <Crumbs items={[{ href: '/tempo-traveller', label: 'Tempo Traveller' }, { href: '/chardham-yatra', label: 'Char Dham Yatra' }, { label: title }]} />
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200 backdrop-blur"><Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" />Chardham Yatra 2026<Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" /></span>
            <h1 className="speakable-headline font-display-serif mt-8 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4.2rem]">
              <span className="bg-gradient-to-br from-white via-white to-amber-200/80 bg-clip-text text-transparent">{title}</span>{' '}
              <span className="mt-2 block bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-3xl text-transparent md:text-5xl lg:text-6xl">by Tempo Traveller</span>
            </h1>
            <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 text-xl font-light text-amber-100 md:text-3xl">
              <span>Journey to Moksha</span>
              <span className="font-bold text-amber-400">Yamunotri · Gangotri · Kedarnath · Badrinath</span>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="tel:+917668570551" data-keep-call className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-8 py-4 text-base font-black text-[#070B16] shadow-[0_12px_36px_-10px_rgba(250,207,45,0.55)] transition-transform hover:-translate-y-0.5"><Phone className="h-5 w-5" aria-hidden="true" />Book Your Yatra</a>
              <a href={wa(waYatra)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur transition-colors hover:bg-white/20"><WhatsAppIcon className="h-5 w-5 text-green-400" aria-hidden="true" />WhatsApp Inquiry</a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5"><Stars /> {VERIFIED.ratingValue} on {VERIFIED.source}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />{duration}</span>
              <span className="inline-flex items-center gap-1.5"><Shield className="h-4 w-4 text-amber-400" aria-hidden="true" />Verified hill drivers</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />{origin} → {destination}</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </section>

      <StatsBand stats={[{ value: duration, label: 'Duration' }, { value: startPrice, label: '12-seater charter, from' }, { value: isFullCircuit ? '4 dhams' : destination, label: isFullCircuit ? 'Yamunotri, Gangotri, Kedarnath, Badrinath' : 'the darshan on this circuit' }, { value: `${VERIFIED.ratingValue}★`, label: `${VERIFIED.reviewCount} reviews on ${VERIFIED.source}` }]} />
      <SectionNav items={nav} />

      <GroupVehicleProfileSection profile={vehicleProfile} label="Tempo Traveller" place="the Chardham Yatra" tone="dark" />

      {/* ------------------------------------------------------ quick answer */}
      <Section>
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25 md:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" />Quick Answer</span>
          <p className="speakable-lead mt-4 text-lg font-medium leading-relaxed text-white/85 md:text-xl">{leadAnswer}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[[Clock, 'Duration', duration], [Users, 'Seating', '12-26 Seater'], [Star, 'Starts At', startPrice], [Mountain, 'Dhams', isFullCircuit ? 'All 4' : destination]].map(([I, label, value]) => (
              <div key={label} className="rounded-xl bg-[#070B16]/60 p-3 text-center ring-1 ring-inset ring-white/10"><I className="mx-auto mb-1 h-5 w-5 text-amber-400" aria-hidden="true" /><div className="text-xs uppercase tracking-wide text-white/45">{label}</div><div className="text-sm font-bold">{value}</div></div>
            ))}
          </div>
        </div>
      </Section>

      {/* --------------------------------------------------- why choose us */}
      <Section tone="muted">
        <div className="mx-auto max-w-4xl text-center">
          <Heading align="center" kicker="Sacred Journey" title={<>Why Choose Triveni for your <span className="text-amber-300">Pilgrimage?</span></>} />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{intro}</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {(whyChoose || []).map((item) => { const I = whyIcon(item.title); return (
            <Tile key={item.title}><div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><I className="h-6 w-6" aria-hidden="true" /></span><div><h3 className="font-display-serif text-xl font-bold">{item.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-white/60">{item.desc}</p></div></div></Tile>
          ); })}
        </div>
      </Section>

      {/* ------------------------------------------------------- packages */}
      <Section id="packages">
        <Heading align="center" kicker="Transparent pricing" title="2026 Yatra Packages" desc="Transparent pricing. No hidden costs. Pure devotion." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(packages || []).map((pkg, idx) => (
            <Tile key={pkg.type} className={idx === 1 ? 'ring-amber-400/50' : ''}>
              {idx === 1 && <span className="absolute right-5 top-5 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#070B16]">Most Popular</span>}
              <h3 className="font-display-serif text-xl font-bold">{pkg.type} Package</h3>
              <p className="mt-1 text-sm text-white/50">{pkg.vehicle} Tempo Traveller</p>
              <p className="mt-5 flex items-baseline gap-1"><span className="font-display-serif bg-gradient-to-br from-amber-300 to-orange-500 bg-clip-text text-4xl font-bold tabular-nums text-transparent">{pkg.price}</span><span className="text-white/45">/ Total</span></p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/70">
                {[pkg.vehicle, 'Fuel, Driver, Tolls Included', duration, `Pickup from ${origin}`].map((x) => <li key={x} className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />{x}</li>)}
              </ul>
              <a href={wa(`I want to book ${pkg.type} Package for ${title} at ${pkg.price}`)} target="_blank" rel="noopener noreferrer" className={`mt-8 block w-full rounded-full py-3.5 text-center text-sm font-bold transition-transform hover:-translate-y-0.5 ${idx === 1 ? 'bg-gradient-to-br from-amber-300 to-orange-500 text-[#070B16] shadow-lg' : 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/10'}`}>Select Package</a>
            </Tile>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------ seater comparison */}
      <Section tone="muted" id="seaters">
        <Heading align="center" kicker="Choose Your Vehicle" title="12 vs 17 vs 26 Seater Tempo" desc={`Compare seating capacity, luggage space and per-km rates to pick the right tempo traveller for your ${origin} Char Dham group.`} />
        <div className="mt-12"><DarkTable caption="Seater comparison for the Char Dham tempo charter" head={['Seater', 'Ideal Group', 'Luggage', 'Best For', 'Approx Rate']} highlightCol={4} rows={SEATER_COMPARISON.map((row, i) => ({ hot: i === 2, cells: [<>{row.seater}{i === 2 && <span className="ml-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#070B16]">Popular</span>}</>, row.ideal, row.luggage, row.bestFor, row.perKm] }))} /></div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {GROUP_SEATING_GUIDANCE.map((g) => <Tile key={g.profile}><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Users className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif text-xl font-bold">{g.profile}</h3></div><p className="mt-4 text-[15px] leading-relaxed text-white/65">{g.advice}</p></Tile>)}
        </div>
      </Section>

      {/* ------------------------------------------------------- the dhams */}
      <Section id="dhams">
        <Heading align="center" kicker="The Four Dhams" title="Altitudes & 2026 Opening Dates" desc="Each dham, its presiding deity, river and altitude — plus the 2026 kapat (gate-opening) dates for planning your Yatra." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DHAM_FACTS.map((d) => { const opening = OPENING_DATES_2026.find((o) => o.dham === d.name); const photo = photoFor(d.name); return (
            <article key={d.name} className="overflow-hidden rounded-[1.75rem] bg-white/[0.03] ring-1 ring-inset ring-white/10">
              {photo && <div className="relative aspect-[4/3] w-full"><Image src={photo} alt={`${d.name} Dham`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-transparent" /><span className="absolute left-3 top-3 rounded-full bg-[#070B16]/80 px-3 py-1 text-xs font-bold text-amber-300 ring-1 ring-white/15 backdrop-blur">{d.altitude}</span></div>}
              <div className="p-5">
                <h3 className="font-display-serif text-xl font-bold">{d.name}</h3>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {[['Deity', d.deity], ['River', d.river], ['District', d.district], ['Access', d.trek]].map(([k, v]) => <div key={k} className="flex justify-between gap-2"><dt className="text-white/45">{k}</dt><dd className="text-right font-medium text-white/85">{v}</dd></div>)}
                  {opening && <div className="flex justify-between gap-2 border-t border-white/10 pt-1.5"><dt className="text-white/45">2026 opening</dt><dd className="text-right font-semibold text-amber-300"><a href={opening.source} target="_blank" rel="noopener noreferrer" className="underline">{opening.opens}</a></dd></div>}
                </dl>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-white/50">{d.note}</p>
              </div>
            </article>
          ); })}
        </div>
        {dist && (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[[`${origin} → Haridwar`, dist.toHaridwar], [`${origin} → Kedarnath base`, dist.toKedarnath], ['Full circuit', dist.circuit]].map(([k, v]) => <Tile key={k} className="text-center"><p className="text-xs uppercase tracking-wide text-white/45">{k}</p><p className="font-display-serif mt-2 text-2xl font-bold text-amber-300">{v}</p></Tile>)}
          </div>
        )}
      </Section>

      {/* ------------------------------------------------------- itinerary */}
      <Section tone="muted" id="itinerary">
        <Heading align="center" kicker="Day by day" title="Day-wise Itinerary" desc="A carefully planned schedule for your comfort and Darshan." />
        <ol className="relative mx-auto mt-12 max-w-4xl space-y-8 border-l-2 border-amber-400/30 pl-8 md:pl-12">
          {(itinerary || []).map((day) => (
            <li key={day.day} className="relative">
              <span className="absolute -left-[41px] top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-xs font-bold text-[#070B16] ring-4 ring-[#070B16] md:-left-[57px]">{day.day}</span>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Day {day.day}</p>
              <h3 className="font-display-serif mt-1 text-xl font-bold">{day.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{day.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ------------------------------------------- included / excluded */}
      <Section>
        <Heading align="center" kicker="The charter" title="What’s Included & Excluded" desc="Our tempo traveller charter is a transparent vehicle-only package. Here is exactly what your fare covers." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Tile className="ring-emerald-400/25 bg-gradient-to-b from-emerald-400/[0.07] to-transparent"><h3 className="font-display-serif flex items-center gap-2 text-xl font-bold"><CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />Included in the Charter</h3><ul className="mt-4 space-y-3">{CHARTER_INCLUSIONS.map((x) => <li key={x} className="flex items-start gap-3 text-sm text-white/80"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />{x}</li>)}</ul></Tile>
          <Tile><h3 className="font-display-serif flex items-center gap-2 text-xl font-bold"><Navigation className="h-5 w-5 text-amber-400" aria-hidden="true" />Not Included (Pay Direct)</h3><ul className="mt-4 space-y-3">{CHARTER_EXCLUSIONS.map((x) => <li key={x} className="flex items-start gap-3 text-sm text-white/65"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-white/30" aria-hidden="true" />{x}</li>)}</ul></Tile>
        </div>
      </Section>

      {/* --------------------------------------------------- fare breakdown */}
      <Section tone="muted" id="fare">
        <Heading align="center" kicker="Budget the yatra" title={`${title} Fare Breakdown`} desc={`Estimated 2026 cost components so you can budget the full ${duration} Yatra for your group.`} />
        <div className="mt-12"><DarkTable caption={`${title} fare breakdown`} head={['Cost Component', 'Details', 'Estimate']} highlightCol={2} rows={fareRows.map((r) => ({ cells: [r.component, r.detail, r.amount] }))} /></div>
        <p className="mt-4 text-center text-xs text-white/45">Estimates for 2026. The tempo charter is fixed per package; accommodation, meals and optional trek transport vary by choice. Call 7668570551 for a firm quote.</p>
      </Section>

      {/* ------------------------------------------------------ why tempo */}
      <Section>
        <Heading align="center" kicker="Car, tempo or bus" title="Why a Tempo Traveller for Char Dham Groups?" desc="A tempo traveller beats both a car and a full-size bus for a 12-24 pilgrim group on Uttarakhand hill roads." />
        <div className="mt-12"><DarkTable caption="Tempo traveller against a car and a full bus for Char Dham" head={['Factor', 'Tempo Traveller', 'Car / SUV', 'Full Bus']} highlightCol={1} rows={WHY_TEMPO_ROWS.map((r) => ({ cells: [r.factor, r.tempo, r.car, r.bus] }))} /></div>
      </Section>

      {/* ------------------------------------------------------------ tips */}
      <Section tone="muted">
        <Heading align="center" kicker="Prepare" title="Road & Altitude Tips for Pilgrims" desc="High-altitude darshan at 3,000 m+ needs preparation. Follow these tips for a safe, comfortable Char Dham Yatra." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {ROAD_ALTITUDE_TIPS.map((tip, i) => <div key={tip} className="flex items-start gap-4 rounded-2xl bg-white/[0.03] p-5 ring-1 ring-inset ring-white/10"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-sm font-bold text-amber-300 ring-1 ring-amber-400/25">{i + 1}</span><p className="text-sm leading-relaxed text-white/75">{tip}</p></div>)}
        </div>
      </Section>

      {features && features.length > 0 && (
        <Section>
          <Heading align="center" kicker="On board" title="Included Amenities" />
          <div className="mt-8 flex flex-wrap justify-center gap-3">{features.map((f) => <span key={f} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80"><Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />{f}</span>)}</div>
        </Section>
      )}

      <div id="faq"><FaqGrid kicker="Pilgrim Queries" title={`${title} — FAQs`} faqs={(allFaqs || []).map((f) => ({ question: `Q. ${f.question}`, answer: f.answer }))} /></div>

      {reviews && reviews.length > 0 && (
        <Section>
          <Heading align="center" kicker="Verified Pilgrim Reviews" title="What Yatris Say About Their Tempo Yatra" desc={`${VERIFIED.ratingValue} / 5 from ${reviewCount > 0 ? reviewCount : VERIFIED.reviewCount} pilgrim reviews`} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => <Tile key={r.name}><Stars /><p className="mt-4 text-sm leading-relaxed text-white/75">“{r.body}”</p><div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400/15 text-amber-300"><User className="h-4 w-4" aria-hidden="true" /></span><span className="text-sm font-semibold">{r.name}</span></div></Tile>)}
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------- related links */}
      <Section tone="muted">
        <Heading align="center" kicker="Keep planning" title="Plan Your Char Dham Yatra" desc="Explore other origins, the Char Dham hub and tempo traveller options." />
        <div className="mt-12"><LinkCards cols="sm:grid-cols-3" items={[
          { href: '/chardham-yatra', kicker: 'The hub', title: 'Char Dham Yatra Hub', meta: 'All packages, vehicles and dham guides in one place.' },
          { href: '/chardham-yatra-cost-by-car', kicker: 'Smaller groups', title: 'Char Dham Cost by Car', meta: 'Compare car/SUV fares for smaller pilgrim groups.' },
          { href: '/tempo-traveller', kicker: 'The fleet', title: 'Tempo Traveller Fleet', meta: '12-26 seater AC tempo travellers for any route.' },
        ]} /></div>
        {siblings && siblings.length > 0 && (
          <div className="mt-10 text-center">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/45">Char Dham Tempo from Other Origins</h3>
            <div className="mt-4 flex justify-center"><Chips items={siblings.map((s) => ({ href: s.href, label: s.anchor, note: s.price || undefined }))} /></div>
          </div>
        )}
      </Section>

      <CtaBand title="Start Your Sacred Journey Today" lede="Book early to ensure availability during peak Yatra season 2026." waText="Hi Triveni Cabs, I would like a quote for Char Dham Yatra by tempo traveller." secondary={{ href: '#packages', label: 'See the packages' }} />

      {/* ------------------------------------------------------ long copy */}
      <Section>
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display-serif text-2xl font-bold sm:text-3xl">{data.title} by Tempo Traveller — Complete Pilgrimage Package</h2>
          <p className="mt-5 text-base leading-relaxed text-white/70">Embark on the sacred Chardham Yatra from {data.origin} with Triveni Cabs™’ premium tempo traveller service. Our {data.duration} package covers all four holy shrines — Kedarnath, Badrinath, Gangotri, and Yamunotri — with AC tempo travellers, experienced mountain drivers, and a carefully planned day-wise itinerary for a comfortable pilgrimage experience.</p>
          <p className="mt-4 text-base leading-relaxed text-white/70">Our Chardham tempo traveller packages start from <strong className="text-white">{data.packages?.[0]?.price || '₹70,000'}</strong> and include vehicle charges, fuel, driver allowance, toll, and parking. Choose from 12-seater to 26-seater Maharaja AC tempo travellers with pushback recliner seats, music system, and GPS tracking — ideal for family groups, senior citizens, and community pilgrimages.</p>
          <p className="mt-4 text-base leading-relaxed text-white/70">Rated {VERIFIED.ratingValue} on {VERIFIED.source} from {VERIFIED.reviewCount} reviews, with experienced Uttarakhand road drivers and 24/7 roadside assistance, Triveni Cabs™ ensures a safe and comfortable Chardham Yatra. View our full <Link href="/tempo-traveller" className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">tempo traveller fleet</Link>, explore <Link href="/religious-tours" className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">other pilgrimage tours</Link>, or <a href="tel:+917668570551" data-keep-call className="font-semibold text-white underline underline-offset-4 hover:text-amber-200">call 7668570551</a> to book your Yatra today.</p>
        </div>
      </Section>

      {/* ------------------------------------------------------ rich block */}
      <Section tone="muted">
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-3"><InfographicPanel title={`${title} by the numbers`} subtitle="Duration, dham coverage, per-km rates by seater size, and verified pilgrim rating. All-inclusive tempo charter for the full circuit." stats={stats} tone="amber" /></div>
          <div className="lg:col-span-2"><PriceCalculator distanceKm={1600} mode="round-trip" vehicles={tempoCalculatorVehicles()} tone="amber" originName={origin || 'Haridwar'} destinationName={destination || 'Char Dham'} /></div>
        </div>
      </Section>
      {founderQuote && <Section><div className="mx-auto max-w-4xl"><ExpertQuote quote={founderQuote.quote} authorName={founderQuote.author} authorTitle={founderQuote.title} authorOrg={founderQuote.org} tone="dark" /></div></Section>}
      <Section tone="muted"><div className="mx-auto max-w-4xl"><Heading align="center" kicker="Yatra Q&A" title={`More about the ${title}`} /><div className="mt-10"><LongTailFAQ faqs={longTailFaqs} tone="dark" /></div></div></Section>
      {citations.length > 0 && <Section><div className="mx-auto max-w-4xl"><OutboundCitations sources={citations} tone="dark" heading="Verified against these sources" /></div></Section>}
    </Shell>
  );
}
