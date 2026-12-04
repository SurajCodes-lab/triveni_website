'use client';

// src/components/sightseeing/SightseeingEnquiry.jsx
//
// The enquiry panel on the sightseeing city and tour pages, and on the tour
// package pages. Phase 6 of the redesign.
//
// Same shape as the tempo city enquiry: three short fields and one honest
// action. There is no live availability to search on this site, so the panel
// composes the trip into a WhatsApp message - the date, the group size and the
// tour or vehicle - and hands it to dispatch, who quote in writing. No price is
// typed into the message. openWhatsApp() fires the lead-capture gate before
// the handoff; a raw window.open would skip the sheet.
//
// `choices` is whatever the page wants the visitor to pick from: the city's
// tours on a city page, the vehicles with their published fares on a tour
// page. The labels come from the page's own data, so the option text can never
// disagree with the table beside it.

import { useId, useState } from 'react';
import { Users, CalendarDays, MapPin } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick } from '@/utilis/analytics';

const GROUPS = ['1-2 people', '3-4 people', '5-6 people', '7-12 people', '13 or more'];

export default function SightseeingEnquiry({
  subject,
  heading,
  choiceLabel = 'Tour',
  choicePlaceholder = 'Choose',
  choices = [],
  choiceRequired = true,
  pickupHint = '',
  trackingId = 'sightseeing_enquiry',
  compact = false,
}) {
  const id = useId();
  const [date, setDate] = useState('');
  const [group, setGroup] = useState('');
  const [choice, setChoice] = useState('');
  const [err, setErr] = useState('');
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    if (choiceRequired && choices.length && !choice) { setErr(`Choose a ${choiceLabel.toLowerCase()} so dispatch quotes the right one.`); return; }
    setErr('');
    const msg = `Hi Triveni Cabs, enquiry from your ${subject} page.\n\n${choice ? `${choiceLabel}: ${choice}\n` : ''}${date ? `Date: ${date}\n` : ''}${group ? `Group: ${group}\n` : ''}${pickupHint ? `Pickup: ${pickupHint}\n` : ''}\nPlease share the fare and what is included.`;
    trackButtonClick(trackingId, subject);
    openWhatsApp(msg);
  };

  const field = 'h-12 w-full rounded-xl border border-line bg-canvas px-3 text-base text-ink placeholder:text-ink-faint hover:border-line-strong focus:outline-none focus:ring-2 focus:ring-focus';
  const label = 'mb-1 block text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted';

  return (
    <form onSubmit={submit} noValidate aria-labelledby={`${id}-t`} className={`rounded-panel border border-line bg-canvas shadow-[var(--elev-3)] ${compact ? 'p-4' : 'p-4 sm:p-5'}`}>
      <h2 id={`${id}-t`} className="font-display text-lg font-bold text-ink">{heading}</h2>
      <div className={`mt-4 grid gap-3 ${compact ? '' : 'md:grid-cols-[1fr_1fr_1fr_auto] md:items-end'}`}>
        {choices.length > 0 && (
          <div>
            <label htmlFor={`${id}-c`} className={label}>{choiceLabel}</label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
              <select id={`${id}-c`} value={choice} onChange={(e) => setChoice(e.target.value)} className={`${field} pl-9 ${err ? 'border-status-danger' : ''}`} aria-invalid={!!err} aria-describedby={err ? `${id}-err` : undefined}>
                <option value="">{choicePlaceholder}</option>
                {choices.map((c) => <option key={c.value || c.label} value={c.value || c.label}>{c.label}{c.note ? ` · ${c.note}` : ''}</option>)}
              </select>
            </div>
          </div>
        )}
        <div>
          <label htmlFor={`${id}-date`} className={label}>Travel date</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <input id={`${id}-date`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={`${field} pl-9`} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-g`} className={label}>Group size</label>
          <div className="relative">
            <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden="true" />
            <select id={`${id}-g`} value={group} onChange={(e) => setGroup(e.target.value)} className={`${field} pl-9`}>
              <option value="">How many people</option>
              {GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <button type="submit" className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-[15px] font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2">
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />Get a written quote
        </button>
      </div>
      {err ? <p id={`${id}-err`} role="alert" className="mt-2 text-xs font-semibold text-status-danger">{err}</p> : <p className="mt-2 text-xs text-ink-muted">Dispatch replies on WhatsApp with the fare in writing. No advance to ask, no surge.</p>}
    </form>
  );
}
