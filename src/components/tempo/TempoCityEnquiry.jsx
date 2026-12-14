'use client';

// src/components/tempo/TempoCityEnquiry.jsx
//
// The enquiry panel on a tempo-traveller city page. Phase 5 of the redesign.
//
// Three fields - where to, when, how many seats - and one action that composes
// the trip into a WhatsApp message to dispatch. That is the booking flow this
// site has for group vehicles (there is no live availability to search), and
// the brief's rule for that case is a transparent quote request with an honest
// verb, not a fake "Book now". The sheet-backed gate in StickyCtaContext still
// captures the lead before the WhatsApp handoff, because this link is a
// wa.me link like every other on the site.
//
// The seater list is the published fleet table passed in from the server, so
// the options and their rates can never disagree with the table on the page.
// No price appears in the message; dispatch quotes in writing.

import { useId, useState } from 'react';
import { Users, CalendarDays, MapPin } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick } from '@/utilis/analytics';

export default function TempoCityEnquiry({ city, seaters = [], destinations = [], tone = 'light' }) {
  const dark = tone === 'dark';
  const id = useId();
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [seats, setSeats] = useState('');
  const [err, setErr] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    if (!seats) { setErr('Choose a seater so dispatch quotes the right vehicle.'); return; }
    setErr('');
    const msg = `Hi Triveni Cabs, tempo traveller enquiry from your ${city} page.\n\nFrom: ${city}\n${to ? `To: ${to}\n` : ''}${date ? `Date: ${date}\n` : ''}Seater: ${seats}\n\nPlease share the fare and what is included.`;
    trackButtonClick('tempo_city_enquiry', `tempo-traveller/${city.toLowerCase()}`);
    // openWhatsApp fires the gate event first: the capture form records the
    // lead to the sheet, then the handoff happens. A raw window.open skips it.
    openWhatsApp(msg);
  };

  const field = dark
    ? 'h-12 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 text-base text-white placeholder:text-white/40 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/60 [color-scheme:dark]'
    : 'h-12 w-full rounded-xl border border-line bg-canvas px-3 text-base text-ink placeholder:text-ink-faint hover:border-line-strong focus:outline-none focus:ring-2 focus:ring-focus';
  const label = dark
    ? 'mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-white/50'
    : 'mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';
  const iconCls = dark ? 'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40' : 'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint';

  return (
    <form onSubmit={submit} noValidate aria-labelledby={`${id}-t`} className={dark ? 'rounded-[2rem] bg-[#0B1224] p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 sm:p-6' : 'rounded-panel border border-line bg-canvas p-4 shadow-[var(--elev-3)] sm:p-5'}>
      <h2 id={`${id}-t`} className={dark ? 'font-display-serif text-xl font-bold text-white' : 'font-display text-lg font-bold text-ink'}>Get a written fare for {city}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <div>
          <label htmlFor={`${id}-to`} className={label}>Going to</label>
          <div className="relative">
            <MapPin className={iconCls} aria-hidden="true" />
            <input id={`${id}-to`} list={`${id}-dl`} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Destination or 'local sightseeing'" className={`${field} pl-9`} autoComplete="off" />
            <datalist id={`${id}-dl`}>{destinations.map((d) => <option key={d} value={d} />)}</datalist>
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-date`} className={label}>Travel date</label>
          <div className="relative">
            <CalendarDays className={iconCls} aria-hidden="true" />
            <input id={`${id}-date`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={`${field} pl-9`} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-seats`} className={label}>Seats</label>
          <div className="relative">
            <Users className={iconCls} aria-hidden="true" />
            <select id={`${id}-seats`} value={seats} onChange={(e) => setSeats(e.target.value)} className={`${field} pl-9 ${err ? 'border-status-danger' : ''}`} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined}>
              <option value="">How many people</option>
              {seaters.map((s) => <option key={s.key} value={s.label}>{s.label} · ₹{s.ratePerKm}/km</option>)}
            </select>
          </div>
        </div>
        <button type="submit" className={dark ? 'inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-6 text-[15px] font-bold text-[#070B16] shadow-[0_12px_30px_-10px_rgba(245,184,46,0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60' : 'inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-[15px] font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2'}>
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Get a group quote
        </button>
      </div>
      {err ? <p id={`${id}-err`} role="alert" className="mt-2 text-xs font-semibold text-status-danger">{err}</p> : <p className={dark ? 'mt-2 text-xs text-white/45' : 'mt-2 text-xs text-ink-muted'}>Dispatch replies on WhatsApp with the fare in writing. No advance to ask, no surge.</p>}
    </form>
  );
}
