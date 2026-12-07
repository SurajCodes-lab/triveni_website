'use client';

// src/components/airport/AirportEnquiry.jsx
//
// The enquiry panel on the airport city pages. Week 61 rebuild of the airport
// family (the Delhi page first, the weakest commercial page on the site).
//
// Five fields, all of them things dispatch needs before it can quote a fixed
// airport fare: the flight number, the date, the terminal, where the car is
// going, and which vehicle. One action composes them into a WhatsApp message.
// The vehicle list and terminal list are passed in from the page, so the
// options cannot disagree with the tables on it. The message carries no
// price.
//
// openWhatsApp fires the sheet-backed gate first (the capture form records
// the lead), then the handoff. A raw window.open would skip it.

import { useId, useState } from 'react';
import { Plane, CalendarDays, MapPin, Car, Building2 } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick, trackQuoteStart } from '@/utilis/analytics';

export default function AirportEnquiry({ title, context, airport, terminals = [], vehicles = [], trackKey = 'airport_enquiry', submitLabel = 'Get the fixed fare' }) {
  const id = useId();
  const [flight, setFlight] = useState('');
  const [date, setDate] = useState('');
  const [terminal, setTerminal] = useState('');
  const [drop, setDrop] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [err, setErr] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    if (!drop.trim()) { setErr('Tell us where the car is going, so dispatch can quote the fixed fare.'); return; }
    setErr('');
    const msg = `Hi Triveni Cabs, airport pickup enquiry from your ${context} page.\n\nAirport: ${airport}\n${flight ? `Flight: ${flight}\n` : ''}${date ? `Date: ${date}\n` : ''}${terminal ? `Terminal: ${terminal}\n` : ''}Drop: ${drop}\n${vehicle ? `Vehicle: ${vehicle}\n` : ''}\nPlease confirm the fixed fare in writing and the meeting point.`;
    trackButtonClick(trackKey, context);
    openWhatsApp(msg);
  };

  const field = 'h-12 w-full rounded-xl border border-line bg-canvas px-3 text-base text-ink placeholder:text-ink-faint hover:border-line-strong focus:outline-none focus:ring-2 focus:ring-focus';
  const label = 'mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';

  return (
    <form onSubmit={submit} onFocusCapture={() => trackQuoteStart(context)} noValidate aria-labelledby={`${id}-t`} className="rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5">
      <h2 id={`${id}-t`} className="font-display text-lg font-bold text-ink">{title}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.4fr_1.2fr_auto] lg:items-end">
        <div>
          <label htmlFor={`${id}-f`} className={label}>Flight number</label>
          <div className="relative">
            <Plane className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-f`} value={flight} onChange={(e) => setFlight(e.target.value)} placeholder="6E 204" className={`${field} pl-9`} autoComplete="off" />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-d`} className={label}>Date</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-d`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={`${field} pl-9`} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-tm`} className={label}>Terminal</label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            {terminals.length > 0 ? (
              <select id={`${id}-tm`} value={terminal} onChange={(e) => setTerminal(e.target.value)} className={`${field} pl-9`}>
                <option value="">Which terminal</option>
                {terminals.map((t) => <option key={t.code} value={t.code}>{t.label}</option>)}
              </select>
            ) : (
              <input id={`${id}-tm`} value={terminal} onChange={(e) => setTerminal(e.target.value)} placeholder="If the airport has more than one" className={`${field} pl-9`} autoComplete="off" />
            )}
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-p`} className={label}>Going to</label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-p`} value={drop} onChange={(e) => setDrop(e.target.value)} placeholder="Hotel, area or city" className={`${field} pl-9 ${err ? 'border-status-danger' : ''}`} autoComplete="off" aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-v`} className={label}>Vehicle</label>
          <div className="relative">
            <Car className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <select id={`${id}-v`} value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={`${field} pl-9`}>
              <option value="">Any</option>
              {vehicles.map((v) => <option key={v.key} value={v.sub ? `${v.label} (${v.sub})` : v.label}>{v.sub ? `${v.label} · ${v.sub}` : v.label}</option>)}
            </select>
          </div>
        </div>
        <button type="submit" className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-[15px] font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2">
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />{submitLabel}
        </button>
      </div>
      {err ? <p id={`${id}-err`} role="alert" className="mt-2 text-xs font-semibold text-status-danger">{err}</p> : <p className="mt-2 text-xs text-ink-muted">Dispatch replies on WhatsApp with the fixed fare and the meeting point in writing. No advance to ask, no surge.</p>}
    </form>
  );
}
