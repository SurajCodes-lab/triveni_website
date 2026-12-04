'use client';

// src/components/home/BookingEngine.jsx
//
// The unified booking engine from the brief's section 2. Phase 4 of the
// redesign.
//
// Eight services as icon tabs; each shows the fields that service needs; one
// primary action per tab. Everything it does is something the site already
// does - it never fabricates availability, a confirmed booking, or a live
// price:
//
//   Outstation   -> /search?from&to&type&date[&returnDate]   (the existing
//                   search page, same params the old widget sent)
//   everything   -> the enquiry: the gate records the lead to the sheet
//   else            through /api/lead, then opens WhatsApp with the trip
//                   written out, which is the booking flow the site has.
//
// Why this shape and not a fake "Search" on every tab: the brief says "where
// instant booking is unavailable, use a transparent enquiry or quote-request
// flow". There is no live availability on this site. So the tempo tab's
// button reads "Get a group quote" and opens WhatsApp, and the airport tab's
// reads "Request this transfer". Honest labels, the contextual verbs the brief
// asks for.
//
// The city list arrives as a prop from the server (it is the same on every
// render and the data behind it is 470 KiB - the old widget's note on this
// still stands). Date inputs are native: iOS and Android open their own
// pickers, which is the accessible mobile date picker the brief wants, and the
// 16px font rule in globals.css stops the iOS zoom.
//
// State is one object keyed by field, reset per tab so a leftover value from
// Outstation cannot leak into an Airport enquiry.

import { useId, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import CityAutocomplete from './CityAutocomplete';
import { Search, ArrowRight, Plane, Clock, Users, Bus, Sparkles, Compass, Map, Car, RefreshCw } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick } from '@/utilis/analytics';

const SERVICES = [
  { key: 'outstation', label: 'Outstation', icon: Car },
  { key: 'local', label: 'Local rental', icon: Clock },
  { key: 'airport', label: 'Airport', icon: Plane },
  { key: 'tempo', label: 'Tempo Traveller', icon: Users },
  { key: 'bus', label: 'Bus', icon: Bus },
  { key: 'urbania', label: 'Force Urbania', icon: Sparkles },
  { key: 'sightseeing', label: 'Sightseeing', icon: Compass },
  { key: 'tour', label: 'Tour package', icon: Map },
];

const AIRPORTS = [
  'Delhi IGI (DEL)', 'Jaipur (JAI)', 'Chandigarh (IXC)', 'Amritsar (ATQ)',
  'Lucknow (LKO)', 'Dehradun Jolly Grant (DED)', 'Varanasi (VNS)', 'Noida Jewar (DXN)',
];

const LOCAL_PACKAGES = [
  { value: '4hr-40km', label: '4 hours / 40 km' },
  { value: '8hr-80km', label: '8 hours / 80 km' },
  { value: '12hr-120km', label: '12 hours / 120 km' },
  { value: 'full-day', label: 'Full day, outstation rate' },
];

const GROUP_SIZES = {
  tempo: ['9 seats', '12 seats', '16-17 seats', '20 seats', '26 seats'],
  bus: ['22 seats', '27 seats', '35 seats', '41 seats', '45 seats', '49 seats', '56 seats'],
  urbania: ['9 seats', '12-13 seats', '16-17 seats'],
};

const TODAY = () => new Date().toISOString().slice(0, 10);

function compose(service, f) {
  const line = (k, v) => (v ? `${k}: ${v}\n` : '');
  const head = {
    local: `Local rental enquiry`,
    airport: `Airport ${f.direction === 'drop' ? 'drop' : 'pickup'} enquiry`,
    tempo: `Tempo Traveller enquiry`,
    bus: `Bus hire enquiry`,
    urbania: `Force Urbania enquiry`,
    sightseeing: `Sightseeing enquiry`,
    tour: `Tour package enquiry`,
  }[service] || 'Cab enquiry';
  return (
    `Hi Triveni Cabs, ${head.toLowerCase()} from your website.\n\n` +
    line('City', f.city) + line('Pickup', f.pickup) + line('Airport', f.airport) +
    line('Direction', f.direction) + line('From', f.from) + line('To', f.to) +
    line('Destination', f.destination) + line('Date', f.date) + line('Time', f.time) +
    line('Return', f.returnDate) + line('Package', f.pkg) + line('Group size', f.seats) +
    line('Travellers', f.travellers) + `\nPlease share the fare and what is included.`
  );
}

export default function BookingEngine({ cities = [] }) {
  const router = useRouter();
  const id = useId();
  const [service, setService] = useState('outstation');
  const [f, setF] = useState({ tripType: 'oneway', direction: 'pickup' });
  const [errors, setErrors] = useState({});
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: typeof v === 'string' ? v : v?.target?.value ?? '' }));

  const switchTo = (key) => {
    setService(key);
    setF({ tripType: 'oneway', direction: 'pickup' });
    setErrors({});
    trackButtonClick(`booking_tab_${key}`, 'home_booking_engine');
  };

  const validate = () => {
    const e = {};
    const need = (k, msg) => { if (!f[k]) e[k] = msg; };
    if (service === 'outstation') {
      need('from', 'Pickup city'); need('to', 'Destination'); need('date', 'Date');
      if (f.from && f.to && f.from.toLowerCase() === f.to.toLowerCase()) e.to = 'Pick a different city';
      if (f.tripType === 'roundtrip') { need('returnDate', 'Return date'); if (f.returnDate && f.date && f.returnDate < f.date) e.returnDate = 'After the pickup date'; }
    } else if (service === 'local') { need('city', 'City'); need('date', 'Date'); need('pkg', 'Package'); }
    else if (service === 'airport') { need('airport', 'Airport'); need('pickup', f.direction === 'drop' ? 'Pickup address' : 'Drop address'); need('date', 'Date'); }
    else if (['tempo', 'bus', 'urbania'].includes(service)) { need('from', 'Pickup city'); need('to', 'Destination'); need('date', 'Date'); need('seats', 'Seats'); }
    else if (service === 'sightseeing') { need('destination', 'Destination'); need('date', 'Date'); }
    else if (service === 'tour') { need('destination', 'Destination'); need('date', 'Start date'); }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (service === 'outstation') {
      const p = new URLSearchParams({ from: f.from.toLowerCase(), to: f.to.toLowerCase(), type: f.tripType, date: f.date });
      if (f.tripType === 'roundtrip' && f.returnDate) p.set('returnDate', f.returnDate);
      trackButtonClick('booking_search_outstation', 'home_booking_engine');
      router.push(`/search?${p.toString()}`);
      return;
    }
    trackButtonClick(`booking_enquiry_${service}`, 'home_booking_engine');
    // openWhatsApp fires the gate event so the lead is captured to the sheet
    // before the handoff; a raw window.open would skip the gate entirely.
    openWhatsApp(compose(service, f));
  };

  const cta = {
    outstation: ['Check fare', Search],
    local: ['Get a package quote', WhatsAppIcon],
    airport: ['Request this transfer', WhatsAppIcon],
    tempo: ['Get a group quote', WhatsAppIcon],
    bus: ['Get a coach quote', WhatsAppIcon],
    urbania: ['Get an Urbania quote', WhatsAppIcon],
    sightseeing: ['Plan this day', WhatsAppIcon],
    tour: ['Explore this package', WhatsAppIcon],
  }[service];
  const CtaIcon = cta[1];
  const isGroup = ['tempo', 'bus', 'urbania'].includes(service);

  // ---- field primitives (local to this file: they carry the engine's own density)
  const Label = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">{children}</label>
  );
  const Err = ({ k }) => (errors[k] ? <p className="mt-1 text-xs font-semibold text-status-danger" role="alert">{errors[k]}</p> : null);
  const inputCls = (k) => `h-12 w-full rounded-xl border bg-canvas px-3 text-base text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-focus ${errors[k] ? 'border-status-danger' : 'border-line hover:border-line-strong'}`;
  const Field = ({ k, label, children }) => (
    <div className="min-w-0">
      <Label htmlFor={`${id}-${k}`}>{label}</Label>
      {children}
      <Err k={k} />
    </div>
  );
  const DateField = ({ k, label, min }) => (
    <Field k={k} label={label}>
      <input id={`${id}-${k}`} type="date" min={min || TODAY()} value={f[k] || ''} onChange={set(k)} className={inputCls(k)} />
    </Field>
  );
  const TimeField = ({ k = 'time', label = 'Pickup time' }) => (
    <Field k={k} label={label}>
      <input id={`${id}-${k}`} type="time" value={f[k] || ''} onChange={set(k)} className={inputCls(k)} />
    </Field>
  );
  const SelectField = ({ k, label, options, placeholder }) => (
    <Field k={k} label={label}>
      <select id={`${id}-${k}`} value={f[k] || ''} onChange={set(k)} className={inputCls(k)}>
        <option value="">{placeholder}</option>
        {options.map((o) => (typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
      </select>
    </Field>
  );
  // CityAutocomplete owns its own label and input id (it takes label, value,
  // onChange, cities, placeholder, icon). So the engine passes the eyebrow as
  // `label` and renders only the error line beneath it.
  const CityField = ({ k, label, placeholder }) => (
    <div className={`min-w-0 ${errors[k] ? '[&_input]:border-status-danger' : ''}`}>
      <CityAutocomplete label={label} value={f[k] || ''} onChange={set(k)} cities={cities} placeholder={placeholder} />
      <Err k={k} />
    </div>
  );
  const TextField = ({ k, label, placeholder }) => (
    <Field k={k} label={label}>
      <input id={`${id}-${k}`} type="text" value={f[k] || ''} onChange={set(k)} placeholder={placeholder} className={inputCls(k)} autoComplete="off" />
    </Field>
  );
  const Segment = ({ k, options }) => (
    <div role="radiogroup" className="inline-flex rounded-xl border border-line bg-canvas-2 p-1">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={f[k] === v} onClick={() => set(k)(v)}
          className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold transition-colors ${f[k] === v ? 'bg-canvas text-ink shadow-[var(--elev-1)]' : 'text-ink-muted hover:text-ink'}`}>
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <section aria-labelledby={`${id}-title`} className="rounded-panel border border-line bg-canvas shadow-[var(--elev-3)]">
      <h2 id={`${id}-title`} className="sr-only">Book a cab, group vehicle or tour</h2>

      {/* service tabs. On a phone only three of the eight fit, and a row that
          simply stops gives no sign that it scrolls. Two cues, both passive:
          the row ends in a soft fade with a small chevron (hidden once scrolled
          to the end), and the row keeps its native horizontal scroll with
          momentum. Desktop fits all eight, so the cue is not shown there. */}
      <div className="relative border-b border-line">
        <div
          role="tablist"
          aria-label="Service"
          onScroll={(e) => {
            const el = e.currentTarget;
            const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
            el.parentElement.dataset.atEnd = atEnd ? '1' : '0';
          }}
          className="flex gap-1 overflow-x-auto px-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch]"
        >
          {SERVICES.map(({ key, label, icon: Icon }) => {
          const on = key === service;
          return (
            <button key={key} role="tab" type="button" aria-selected={on} aria-controls={`${id}-panel`} id={`${id}-tab-${key}`}
              onClick={() => switchTo(key)}
              className={`relative flex min-h-[48px] shrink-0 items-center gap-2 rounded-t-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${on ? 'text-ink' : 'text-ink-muted hover:text-ink'}`}>
              <Icon className={`h-[18px] w-[18px] ${on ? 'text-ink' : 'text-ink-faint'}`} aria-hidden="true" strokeWidth={1.75} />
              <span className="whitespace-nowrap">{label}</span>
              {on && <span aria-hidden="true" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" />}
            </button>
          );
        })}
        </div>
        {/* the "more to the right" cue: fade + chevron, phones only, gone at the end */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex w-16 items-center justify-end bg-gradient-to-l from-canvas via-canvas/90 to-transparent pr-2 transition-opacity duration-200 md:hidden [[data-at-end='1']>&]:opacity-0"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line bg-canvas text-ink-muted shadow-[var(--elev-1)]">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <form id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${service}`} onSubmit={onSubmit} noValidate className="p-4 sm:p-5">
        {service === 'outstation' && (
          <>
            <Segment k="tripType" options={[['oneway', 'One way'], ['roundtrip', 'Round trip']]} />
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr_1fr_auto] md:items-end">
              <CityField k="from" label="From" placeholder="Pickup city" />
              <button type="button" onClick={() => setF((s) => ({ ...s, from: s.to || '', to: s.from || '' }))} aria-label="Swap cities"
                className="hidden h-12 w-12 items-center justify-center self-end rounded-xl border border-line text-ink-muted hover:border-line-strong hover:text-ink md:inline-flex">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </button>
              <CityField k="to" label="To" placeholder="Drop city" />
              <DateField k="date" label="Departure" />
              {f.tripType === 'roundtrip' ? <DateField k="returnDate" label="Return" min={f.date || TODAY()} /> : <TimeField />}
            </div>
          </>
        )}

        {service === 'local' && (
          <div className="grid gap-3 md:grid-cols-4 md:items-end">
            <CityField k="city" label="City" placeholder="Which city" />
            <TextField k="pickup" label="Pickup location" placeholder="Area or landmark" />
            <DateField k="date" label="Date" />
            <SelectField k="pkg" label="Package" options={LOCAL_PACKAGES} placeholder="Choose hours" />
          </div>
        )}

        {service === 'airport' && (
          <>
            <Segment k="direction" options={[['pickup', 'Pickup from airport'], ['drop', 'Drop to airport']]} />
            <div className="mt-4 grid gap-3 md:grid-cols-4 md:items-end">
              <SelectField k="airport" label="Airport" options={AIRPORTS} placeholder="Choose airport" />
              <TextField k="pickup" label={f.direction === 'drop' ? 'Pickup address' : 'Drop address'} placeholder="Hotel, home or office" />
              <DateField k="date" label={f.direction === 'drop' ? 'Flight date' : 'Arrival date'} />
              <TimeField label={f.direction === 'drop' ? 'Flight time' : 'Landing time'} />
            </div>
          </>
        )}

        {isGroup && (
          <div className="grid gap-3 md:grid-cols-5 md:items-end">
            <CityField k="from" label="Pickup city" placeholder="Where the group boards" />
            <CityField k="to" label="Destination" placeholder="Where to" />
            <DateField k="date" label="Travel date" />
            <DateField k="returnDate" label="Return (optional)" min={f.date || TODAY()} />
            <SelectField k="seats" label="Seats needed" options={GROUP_SIZES[service]} placeholder="Group size" />
          </div>
        )}

        {(service === 'sightseeing' || service === 'tour') && (
          <div className="grid gap-3 md:grid-cols-3 md:items-end">
            <CityField k="destination" label="Destination" placeholder={service === 'tour' ? 'Rajasthan, Himachal, Char Dham…' : 'City to explore'} />
            <DateField k="date" label={service === 'tour' ? 'Start date' : 'Date'} />
            <SelectField k="travellers" label="Travellers" options={['1-2', '3-4', '5-7', '8-12', '13-20', '20+']} placeholder="How many" />
          </div>
        )}

        <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-ink-muted">
            {service === 'outstation'
              ? 'Fares are per kilometre from the published rate card. Tolls, parking and state tax are billed at actuals.'
              : 'You will get a written fare on WhatsApp. No advance to ask, no surge.'}
          </p>
          <button type="submit"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand px-6 text-base font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 sm:min-w-[220px]">
            <CtaIcon className="h-5 w-5" aria-hidden="true" />
            {cta[0]}
            {service === 'outstation' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </form>
    </section>
  );
}
