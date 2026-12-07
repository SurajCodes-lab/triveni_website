'use client';

// src/components/rental/RentalEnquiry.jsx
//
// The enquiry panel on the rental pages (the five package pages and the
// nineteen monthly city pages). Week 61 redesign of the rental family.
//
// Four fields - which vehicle, from when, where, and a line about the use -
// and one action that composes the request into a WhatsApp message to
// dispatch. There is no live availability on this site, so the honest verb is
// a written quote, not "book now". The message carries no price; the vehicle
// list is passed in from the published package record, so the option labels
// and the rate table on the page cannot disagree.
//
// openWhatsApp fires the sheet-backed gate first (the capture form records
// the lead), then the handoff. A raw window.open would skip it.

import { useId, useState } from 'react';
import { Car, CalendarDays, MapPin, MessageSquare } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick, trackQuoteStart } from '@/utilis/analytics';

export default function RentalEnquiry({ title, context, vehicles = [], cities = [], placeLabel = 'Pickup city', trackKey = 'rental_enquiry', submitLabel = 'Get a written quote' }) {
  const id = useId();
  const [vehicle, setVehicle] = useState('');
  const [date, setDate] = useState('');
  const [place, setPlace] = useState('');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    if (!vehicle) { setErr('Choose a vehicle so dispatch quotes the right one.'); return; }
    setErr('');
    const msg = `Hi Triveni Cabs, enquiry from your ${context} page.\n\nVehicle: ${vehicle}\n${date ? `From: ${date}\n` : ''}${place ? `${placeLabel}: ${place}\n` : ''}${note ? `Use: ${note}\n` : ''}\nPlease share the rate in writing and what is included.`;
    trackButtonClick(trackKey, context);
    openWhatsApp(msg);
  };

  const field = 'h-12 w-full rounded-xl border border-line bg-canvas px-3 text-base text-ink placeholder:text-ink-faint hover:border-line-strong focus:outline-none focus:ring-2 focus:ring-focus';
  const label = 'mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';

  return (
    <form onSubmit={submit} onFocusCapture={() => trackQuoteStart(context)} noValidate aria-labelledby={`${id}-t`} className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
      <h2 id={`${id}-t`} className="font-display text-lg font-bold text-ink">{title}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_1.2fr_auto] md:items-end">
        <div>
          <label htmlFor={`${id}-v`} className={label}>Vehicle</label>
          <div className="relative">
            <Car className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <select id={`${id}-v`} value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={`${field} pl-9 ${err ? 'border-status-danger' : ''}`} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined}>
              <option value="">Which vehicle</option>
              {vehicles.map((v) => <option key={v.key} value={v.sub ? `${v.label} (${v.sub})` : v.label}>{v.sub ? `${v.label} · ${v.sub}` : v.label}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-d`} className={label}>From</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-d`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={`${field} pl-9`} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-p`} className={label}>{placeLabel}</label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-p`} list={cities.length ? `${id}-dl` : undefined} value={place} onChange={(e) => setPlace(e.target.value)} placeholder="City or area" className={`${field} pl-9`} autoComplete="off" />
            {cities.length > 0 && <datalist id={`${id}-dl`}>{cities.map((c) => <option key={c} value={c} />)}</datalist>}
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-n`} className={label}>What it is for</label>
          <div className="relative">
            <MessageSquare className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-n`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Office commute, a shoot, a visit" className={`${field} pl-9`} autoComplete="off" />
          </div>
        </div>
        <button type="submit" className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-[15px] font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2">
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />{submitLabel}
        </button>
      </div>
      {err ? <p id={`${id}-err`} role="alert" className="mt-2 text-xs font-semibold text-status-danger">{err}</p> : <p className="mt-2 text-xs text-ink-muted">Dispatch replies on WhatsApp with the rate in writing. No advance to ask, no surge.</p>}
    </form>
  );
}
