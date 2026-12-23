// src/components/wedding/WeddingModelCityPage.jsx
//
// One wedding-car model in one city (new-pages list, phase 9) on the elevated
// template: the city's photograph with the car inset, the variants and what
// each is for, the decoration options, the city's season and venues from the
// wedding records, the guests' legs, and the pages around it. Quoted in
// writing: no card on this site prices the wedding fleet, and the page prints
// no figure.
import Image from 'next/image';
import Link from '@/components/ui/CanonicalLink';
import { Shell, Hero, StatsBand, SectionNav, Section, Heading, Tile, KeyValue, CheckList, Chips, Gallery, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { Crown, Users, Heart, MapPin, ArrowRight, Sparkles } from '@/components/ui/icons';

export default function WeddingModelCityPage({ data: d }) {
  const { M, model, name } = d;
  const waText = `Hi, I want ${M.article} ${M.short} wedding car in ${name}. Please share a written quote for the date.`;
  const nav = [
    { href: '#variants', label: 'The cars', count: d.variants.length },
    { href: '#quote', label: 'The quote' },
    { href: '#city', label: `Weddings in ${name}` },
    ...(d.decoration.length ? [{ href: '#decor', label: 'Decoration' }] : []),
    ...(d.gallery.length >= 3 ? [{ href: '#pictures', label: 'In pictures' }] : []),
    { href: '#faq', label: 'Questions', count: d.faqs.length },
  ];
  const seats = d.variants.map((v) => parseInt(v.capacity, 10)).filter(Boolean);
  const seatRange = seats.length ? `${Math.min(...seats)}${Math.max(...seats) !== Math.min(...seats) ? ` to ${Math.max(...seats)}` : ''}` : '4';
  return (
    <Shell>
      <SetStickyCta price="Written quote" label={`${M.short} wedding car, ${name}`} whatsappText={waText} />
      <Hero
        crumbs={d.cityHref === '/wedding' ? [{ href: '/wedding', label: 'Wedding Cars' }, { label: `${M.short} in ${name}` }] : [{ href: '/wedding', label: 'Wedding Cars' }, { href: d.cityHref, label: name }, { label: M.short }]}
        kicker={`Wedding car · ${name}`}
        title={`${M.short} Wedding Car in ${name}`}
        lead={d.lead}
        highlight="Quoted in writing for the day"
        highlightNote="the variant, the hours and the decoration named"
        bullets={['Chauffeur in uniform', 'Decorated for the entry', 'Held for the date once approved']}
        image={d.image}
        imageAlt={d.hasCityPhoto ? `${name}, where the wedding is` : `${model.name} in ${name}`}
        inset={d.inset}
        badge={d.isVintage ? 'Vintage' : 'Luxury'}
        accent="#C2410C"
        specs={[{ icon: Crown, label: 'Variants', value: String(d.variants.length) }, { icon: Users, label: 'Seats', value: seatRange }, { icon: Heart, label: 'Decoration', value: d.decoration.length ? `${d.decoration.length} options` : 'Floral' }]}
        waText={waText}
      />
      <StatsBand stats={[
        { value: String(d.variants.length), label: `${M.short} variants for the day` },
        ...(d.venues.length || d.destinations.length ? [{ value: String(d.venues.length || d.destinations.length), label: d.venues.length ? `venues ${name} is known for` : `destinations within a drive` }] : [{ value: '24x7', label: 'dispatch, the car held once approved' }]),
        { value: d.decoration.length ? String(d.decoration.length) : '1', label: 'decoration options, named on the quote' },
        { value: '1', label: 'written quote, the car held once approved' },
      ]} />
      <SectionNav items={nav} />

      <Section id="variants">
        <Heading kicker="The cars" title="The cars, and the moment each is for" desc={d.intro} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] ring-1 ring-inset ring-white/10">
              <Image src={model.heroImage} alt={`${model.name} for a wedding in ${name}`} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6"><p className="font-display-serif text-2xl font-bold">{model.name}</p>{model.tagline && <p className="mt-1 text-sm text-white/70">{model.tagline}</p>}</div>
            </div>
            {d.features.length > 0 && <div className="mt-6"><Chips items={d.features.map((f) => ({ label: f }))} /></div>}
          </div>
          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/[0.07] rounded-[2rem] bg-[#0B1224] px-6 ring-1 ring-inset ring-white/10">
              {d.variants.map((v) => (
                <li key={v.name} className="py-4">
                  <p className="font-semibold text-white">{v.name}<span className="ml-2 text-xs font-normal text-white/45">{v.type} · {v.capacity}</span></p>
                  <p className="mt-1 text-[13px] text-white/60">{v.ideal}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="quote" tone="muted">
        <Heading kicker="The quote" title="How a wedding car is priced here" desc={`No rate card on this site prices the wedding fleet, so a ${M.short} is quoted in writing for the date; what moves the figure is below, and the national ${model.name.toLowerCase()} page lists the published day-rate ranges by variant.`} />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The variant</p><p className="font-display-serif mt-3 text-2xl font-bold">{d.variants.map((v) => v.name.replace(/^(Audi|BMW|Mercedes|Vintage|Classic|Retro)\s+/, '')).join(' · ')}</p><p className="mt-2 text-sm text-white/60">Each is a different car and a different figure; the quote names the one you chose.</p></Tile>
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The hours</p><p className="font-display-serif mt-3 text-2xl font-bold">Entry, baraat, vidai</p><p className="mt-2 text-sm text-white/60">A single function or the whole day; a wedding car waits more than it drives, and the standing hours are on the quote.</p></Tile>
          <Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">The decoration</p><p className="font-display-serif mt-3 text-2xl font-bold">{d.decoration.length ? d.decoration.map((o) => o.name).join(' · ') : 'Floral'}</p><p className="mt-2 text-sm text-white/60">Named on the quote, in the colours you choose.</p></Tile>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="self-start"><KeyValue rows={[['In the quote', 'The car, the chauffeur, fuel, the decoration named'], ['At actual', 'Tolls, parking, venue entry where charged'], ['Held', 'For the date, once the quote is approved'], ['The guests', 'Airport and station legs at the card rates'], ['Payment', 'As agreed on the quote']]} /></div>
          <Tile>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Read before you ask</p>
            <ul className="mt-4 divide-y divide-white/[0.07]">
              {d.links.slice(0, 5).map((l) => <li key={l.href}><Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-sm"><span className="font-semibold text-white/85 group-hover:text-amber-200">{l.label}</span><span className="inline-flex items-center gap-1 text-white/45">{l.note}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span></Link></li>)}
            </ul>
          </Tile>
        </div>
      </Section>

      <Section id="city">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Heading kicker={`Weddings in ${name}`} title={`The season, the venues and the baraat in ${name}`} />
            {d.local.seasonWindow && <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{d.local.seasonWindow}</p>}
            {d.local.venueGeography && <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">{d.local.venueGeography}</p>}
            {d.local.baraatNote && <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">{d.local.baraatNote}</p>}
            {d.local.vehicleFit && <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base"><span className="font-semibold text-white/85">The {M.short} here: </span>{d.local.vehicleFit}</p>}
            {!d.local.seasonWindow && <p className="mt-6 text-[15px] leading-relaxed text-white/75 sm:text-base">{d.cityRec.description}</p>}
            {d.venues.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Venues {name} is known for</p>
                <div className="mt-4"><Chips items={d.venues.map((v) => ({ label: v.area ? `${v.name} · ${v.area}` : v.name }))} /></div>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            {d.local.guestArrival && (
              <Tile>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><MapPin className="h-4 w-4" aria-hidden="true" />The guests arriving</p>
                <p className="mt-4 text-[14px] leading-relaxed text-white/70">{d.local.guestArrival}</p>
              </Tile>
            )}
            {d.destinations.length > 0 && (
              <div className={d.local.guestArrival ? 'mt-5' : ''}>
                <Tile>
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"><Sparkles className="h-4 w-4" aria-hidden="true" />A destination wedding from {name}</p>
                  <dl className="mt-4 divide-y divide-white/[0.07] text-sm">
                    {d.destinations.map((x) => <div key={x.name} className="flex justify-between gap-4 py-3"><dt className="font-semibold text-white">{x.name}</dt><dd className="text-white/60">{[x.distance, x.time].filter(Boolean).join(' · ')}</dd></div>)}
                  </dl>
                  <p className="mt-3 text-[12px] text-white/45">The decorated car travels with the party; the leg is on the same written quote.</p>
                </Tile>
              </div>
            )}
          </div>
        </div>
      </Section>

      {d.decoration.length > 0 && (
        <Section id="decor" tone="muted">
          <Heading kicker="Decoration" title="What goes on the car" desc="Each option is named on the quote; the colours follow the wedding." />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {d.decoration.map((o) => <li key={o.name} className="reveal-up rounded-[1.75rem] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10"><p className="font-display-serif text-xl font-bold">{o.name}</p><p className="mt-2 text-[14px] leading-relaxed text-white/60">{o.description}</p></li>)}
          </ul>
          {model.features?.length > 0 && <div className="mt-8 max-w-3xl"><Tile><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">With every booking</p><div className="mt-4"><CheckList items={d.features} /></div></Tile></div>}
        </Section>
      )}

      {d.gallery.length >= 3 && (
        <Section id="pictures">
          <Heading kicker="In pictures" title={`${name}, the setting`} />
          <div className="mt-10"><Gallery items={d.gallery} /></div>
        </Section>
      )}

      {(d.siblings.length > 0 || d.otherCities.length > 0) && (
        <Section tone="muted">
          <Heading kicker="More" title={`Other cars in ${name}, and the ${M.short} elsewhere`} />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {d.siblings.length > 0 && <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">In {name}</p><div className="mt-4"><Chips items={d.siblings} /></div></div>}
            {d.otherCities.length > 0 && <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{M.short} wedding car in other cities</p><div className="mt-4"><Chips items={d.otherCities} /></div></div>}
          </div>
        </Section>
      )}

      <div id="faq"><FaqGrid faqs={d.faqs} title={`${M.short} for a wedding in ${name}: the questions`} /></div>
      <CtaBand title={`Book ${M.article} ${M.short} for the wedding in ${name}`} lede="Say the date, the venue and the function; the written quote names the car, the hours and the decoration, and the car is held once you approve it." waText={waText} secondary={{ href: d.cityHref, label: d.cityHref === '/wedding' ? 'Wedding cars, every city' : `Wedding cars in ${name}` }} />
    </Shell>
  );
}
