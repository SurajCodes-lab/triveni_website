// src/components/luxury/LuxuryCarPage.jsx
//
// Luxury car rental, by city or by model (new-pages list, phase 5), on the
// elevated template. The Innova Crysta's figures come from pricing.js; every
// other model is shown as a written quote, because no card prices it.
import { Shell, Hero, StatsBand, Section, Heading, Tile, KeyValue, CheckList, Chips, LinkCards, PhotoCards, FaqGrid, CtaBand } from '@/components/elevated/Elevated';
import { SetStickyCta } from '@/components/ui/StickyCtaContext';
import { OUTSTATION_MIN_KM, rupees } from '@/utilis/pricing';
import { Users, Crown, Gem, Briefcase, Heart, Plane, Route as RouteIcon } from '@/components/ui/icons';

export default function LuxuryCarPage({ data: d }) {
  const isCity = d.kind === 'city';
  const name = isCity ? d.city.displayName : d.model.name;
  const inn = isCity ? d.innova : d.model;
  const waText = isCity ? `Hi, I want to hire a luxury car in ${d.city.displayName}. Please share the models and a quote.` : `Hi, I want to hire a ${d.model.name}. Please share the variants and a quote.`;
  const hasCard = !!(inn && inn.card);

  return (
    <Shell>
      <SetStickyCta price={hasCard && !isCity ? `₹${inn.card.perKm}/km` : 'Written quote'} label={isCity ? `Luxury car in ${name}` : name} whatsappText={waText} />
      <Hero
        crumbs={[{ href: '/luxury-car-rental-delhi-with-driver', label: 'Luxury Car Rental' }, { label: isCity ? name : `${name} on Rent` }]}
        kicker={isCity ? `Luxury car rental · ${name}` : `Luxury fleet · ${d.model.kind}`}
        title={isCity ? `Luxury Car Rental in ${name}` : `${name} on Rent`}
        lead={d.intro}
        price={hasCard && !isCity ? `₹${inn.card.perKm}` : null}
        highlight={hasCard && !isCity ? null : isCity ? `Innova Crysta ₹${d.innova.card.perKm}/km on the card` : 'Quoted in writing for the trip'}
        highlightNote={hasCard && !isCity ? null : isCity ? 'premium models on written quote' : 'variant named, chauffeur and fuel included'}
        bullets={['Chauffeur and fuel included', 'Model named on the quote', 'Tolls and parking at actual']}
        image={d.image}
        imageAlt={isCity ? `Luxury car rental in ${name}` : `${name} on rent with chauffeur`}
        badge={isCity ? 'Chauffeur-driven' : d.model.kind}
        specs={isCity ? [{ icon: Crown, label: 'Models', value: String(d.models.length) }, { icon: Users, label: 'Seats', value: '4 to 7' }, { icon: Gem, label: 'Chauffeur', value: 'Included' }] : [{ icon: Users, label: 'Seats', value: String(d.model.seats) }, { icon: Crown, label: 'Variants', value: String(d.model.variants.length) }, { icon: Gem, label: 'Chauffeur', value: 'Included' }]}
        waText={waText}
        accent="#C2410C"
      />
      <StatsBand stats={isCity ? [
        { value: String(d.models.length), label: 'models, Audi to vintage' },
        { value: `₹${d.innova.card.perKm}`, label: 'per km, Innova Crysta on the card' },
        { value: rupees(d.innova.card.dayFare), label: `a ${OUTSTATION_MIN_KM} km day in the Innova Crysta` },
        { value: rupees(d.innova.card.localBase), label: 'a half-day in the city, Innova Crysta' },
      ] : hasCard ? [
        { value: `₹${inn.card.perKm}`, label: 'per km, on the published card' },
        { value: rupees(inn.card.dayFare), label: `a ${OUTSTATION_MIN_KM} km day starts at` },
        { value: rupees(inn.card.localBase), label: 'half-day in the city, 4 hr / 40 km' },
        { value: String(d.cities.length), label: 'cities' },
      ] : [
        { value: String(d.model.variants.length), label: 'variants' },
        { value: String(d.model.seats), label: 'seats' },
        { value: String(d.cities.length), label: 'cities' },
        { value: 'Written', label: 'quote, the car named' },
      ]} />

      {isCity ? (
        <>
          <Section>
            <Heading kicker="The fleet" title={`Luxury cars for hire in ${name}`} desc="Each model has its own page with the variants. The price shown is the card's where a card exists; the rest are quoted in writing with the car named." />
            <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-3" items={d.models.map((m) => ({ href: m.href, image: m.image, title: m.name, meta: `${m.kind} · ${typeof m.seats === 'number' ? `${m.seats} seats` : `${m.seats} seats`}`, price: m.priceText, priceLabel: m.card ? 'from' : '', badge: m.card ? 'On the rate card' : null }))} /></div>
          </Section>
          <Section tone="muted">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <Heading kicker="What a day costs" title="The one figure on the card, and the rest" desc={`The Innova Crysta is priced from pricing.js like every car on this site. The premium models are not on a per-kilometre card, so ${name} dispatch quotes them in writing for the trip.`} />
                <div className="mt-8"><KeyValue rows={[
                  ['Innova Crysta, outstation', `₹${d.innova.card.perKm}/km, ${OUTSTATION_MIN_KM} km a day minimum`],
                  [`A ${OUTSTATION_MIN_KM} km day in the Innova Crysta`, rupees(d.innova.card.dayFare)],
                  ['Innova Crysta, half-day in the city', `${rupees(d.innova.card.localBase)} (4 hr / 40 km)`],
                  ['Audi, BMW, Mercedes-Benz', 'Written quote, the variant named'],
                  ['Toyota Fortuner', 'Written quote'],
                  ['Vintage car', 'By the event, decoration agreed'],
                ]} /></div>
              </div>
              <div>
                <Heading kicker={`Used for, in ${name}`} title="Where a luxury car earns its keep" />
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[['Weddings', 'The decorated entry and the vidai; the vintage car and the S-Class book out first.', Heart], ['Executive days', 'A sedan with a chauffeur for the day, meetings to dinner, the car waiting.', Briefcase], ['Airport transfers', 'Meet and greet at the terminal, the name board, the luggage handled.', Plane], ['The road out of town', 'The Fortuner or the Q7 for the hills; billed both ways, the published minimum.', RouteIcon]].map(([t, body, Icon]) => (
                    <Tile key={t}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display-serif mt-4 text-xl font-bold">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-white/65">{body}</p></Tile>
                  ))}
                </div>
                {d.uses.length > 0 && <div className="mt-6"><Chips items={d.uses} /></div>}
              </div>
            </div>
          </Section>
          {d.corridors.length > 0 && (
            <Section>
              <Heading kicker="The roads out" title={`Outstation from ${name} in a luxury car`} desc="The corridor pages give the distance, the drive and the card fares; a luxury car is quoted on the same distance both ways." />
              <div className="mt-10"><LinkCards items={d.corridors.map((c) => ({ href: c.href, kicker: 'Corridor', title: `${name} to ${c.name}`, cta: 'Distance and the drive' }))} /></div>
            </Section>
          )}
          <Section tone="muted">
            <Heading kicker="Elsewhere" title="Luxury car rental in other cities" />
            <div className="mt-6"><Chips items={d.otherCities.map((c) => ({ href: c.href, label: c.name }))} /></div>
          </Section>
        </>
      ) : (
        <>
          <Section>
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <Heading kicker="Variants" title={`The ${name} range`} desc={d.model.lead} />
                <div className="mt-8"><KeyValue rows={d.model.variants.map((v) => [v.name, `${v.type} · ${v.capacity}`])} /></div>
                {(d.model.weddingHref || d.model.pages.length > 0) && <div className="mt-6"><Chips items={[...(d.model.weddingHref ? [{ href: d.model.weddingHref, label: `${name} for a wedding`, note: 'decoration options' }] : []), ...d.model.pages.map((p) => ({ href: p, label: p.replace(/^\//, '').split('-').map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' ') }))]} /></div>}
              </div>
              <div>
                <Heading kicker="On board" title="What comes with the car" />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Tile><p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Included</p><div className="mt-3"><CheckList tone="emerald" items={['Chauffeur for the booking', 'Fuel', 'AC', ...d.model.features.slice(0, 4)]} /></div></Tile>
                  <Tile><p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">At actual</p><div className="mt-3"><CheckList items={['Tolls and state taxes', 'Parking', "Chauffeur's night allowance, overnight trips", 'Decoration beyond the agreed option']} /></div></Tile>
                </div>
              </div>
            </div>
          </Section>
          <Section tone="muted">
            <Heading kicker="Where" title={`${name} on rent, city by city`} desc="Each city page lists the uses and the roads out of that city." />
            <div className="mt-8"><Chips items={d.cities.map((c) => ({ href: c.href, label: c.name }))} /></div>
          </Section>
          <Section>
            <Heading kicker="The rest of the fleet" title="Other luxury models" />
            <div className="mt-10"><PhotoCards cols="sm:grid-cols-2 lg:grid-cols-5" items={d.others.map((m) => ({ href: m.href, image: m.image, title: m.name, meta: m.kind, price: m.priceText, priceLabel: m.card ? 'from' : '' }))} /></div>
          </Section>
        </>
      )}

      <FaqGrid faqs={d.faqs} title={isCity ? `Luxury car rental in ${name}: your questions` : `${name} on rent: your questions`} />
      <CtaBand title={isCity ? `Book a luxury car in ${name}` : `Book a ${name}`} lede="Tell us the city, the dates and the occasion. Dispatch names the car and the fare in writing, chauffeur and fuel included." waText={waText} secondary={{ href: '/luxury-car-rental-delhi-with-driver', label: 'The luxury fleet' }} />
    </Shell>
  );
}
