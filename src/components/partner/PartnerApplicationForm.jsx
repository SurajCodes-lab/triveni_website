'use client';
// src/components/partner/PartnerApplicationForm.jsx
//
// The application or enquiry form on /attach-your-car, /driver-application and
// /b2b-rates. It records the lead through the site's only enquiry path
// (/api/lead, which lands in the lead sheet) and then hands the same details to
// WhatsApp through openWhatsApp, so dispatch has the application whether or not
// the visitor goes on to send the message. The dark styling is the elevated
// template's; the fields are the ones the lead endpoint accepts.
import { useId, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/icons';
import { openWhatsApp } from '@/utilis/whatsapp';
import { trackButtonClick } from '@/utilis/analytics';

const KINDS = {
  'attach-your-car': { title: 'Attach your vehicle', detailLabel: 'Vehicle', detailOptions: ['Sedan (Dzire, Etios, Amaze)', 'Ertiga / SUV', 'Innova Crysta', 'Tempo traveller 12–17 seats', 'Tempo traveller 20–26 seats', 'Coach / bus'], button: 'Send the details', note: 'Dispatch calls back, checks the papers and puts the vehicle on the roster.' },
  'driver-application': { title: 'Apply to drive', detailLabel: 'Licence class', detailOptions: ['LMV with transport endorsement (cars)', 'Tempo traveller', 'Heavy (coach / bus)', 'Hill-route experience'], button: 'Send the application', note: 'Dispatch calls back and checks the licence and documents.' },
  'b2b-enquiry': { title: 'Ask for the partner quote', detailLabel: 'You are', detailOptions: ['Travel agent / tour operator', 'Hotel / guest house', 'Corporate', 'Event manager', 'Other'], button: 'Request the quote', note: 'The quote comes in writing against the public card.' },
};

export default function PartnerApplicationForm({ kind = 'attach-your-car', source = '' }) {
  const K = KINDS[kind] || KINDS['attach-your-car'];
  const id = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [detail, setDetail] = useState('');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const field = 'h-12 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 text-base text-white placeholder:text-white/40 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/60 [color-scheme:dark]';
  const label = 'mb-1 block text-[11px] font-bold uppercase tracking-[0.16em] text-white/50';

  const submit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) { setErr('Your name, so dispatch knows who to call.'); return; }
    if (digits.length < 10) { setErr('A ten-digit mobile number dispatch can call back on.'); return; }
    if (!detail) { setErr(`Choose the ${K.detailLabel.toLowerCase()}.`); return; }
    setErr('');
    const payload = { type: 'form_lead', name: name.trim(), phone: digits, fromCity: city.trim(), toCity: detail, passengers: '', date: '', pageType: kind, source: source || (typeof window !== 'undefined' ? window.location.pathname : ''), nonce: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}` };
    try { fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {}); } catch { /* the WhatsApp handoff still happens */ }
    trackButtonClick(`${kind}_form`, source || kind);
    const msg = `Hi Triveni Cabs, ${K.title.toLowerCase()} (from ${source || kind}).\n\nName: ${name.trim()}\nPhone: ${digits}\n${city.trim() ? `City: ${city.trim()}\n` : ''}${K.detailLabel}: ${detail}\n${message.trim() ? `\n${message.trim()}\n` : ''}`;
    openWhatsApp(msg);
    setSent(true);
  };

  return (
    <form onSubmit={submit} noValidate aria-labelledby={`${id}-t`} className="rounded-[2rem] bg-[#0B1224] p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 sm:p-7">
      <h2 id={`${id}-t`} className="font-display-serif text-2xl font-bold text-white">{K.title}</h2>
      <p className="mt-1 text-sm text-white/55">{K.note}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label htmlFor={`${id}-n`} className={label}>Name</label><input id={`${id}-n`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} placeholder="Your name" /></div>
        <div><label htmlFor={`${id}-p`} className={label}>Mobile</label><input id={`${id}-p`} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="numeric" autoComplete="tel" className={field} placeholder="10-digit number" /></div>
        <div><label htmlFor={`${id}-c`} className={label}>City</label><input id={`${id}-c`} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" className={field} placeholder="Where you are based" /></div>
        <div>
          <label htmlFor={`${id}-d`} className={label}>{K.detailLabel}</label>
          <select id={`${id}-d`} value={detail} onChange={(e) => setDetail(e.target.value)} className={field} aria-invalid={!!err && !detail}>
            <option value="">Choose</option>
            {K.detailOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2"><label htmlFor={`${id}-m`} className={label}>Anything else</label><textarea id={`${id}-m`} value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className={`${field} h-auto py-3`} placeholder="Routes you know, hours you can run, the volume you bring" /></div>
      </div>
      {err && <p role="alert" className="mt-3 text-xs font-semibold text-rose-300">{err}</p>}
      {sent && !err && <p role="status" className="mt-3 text-xs font-semibold text-emerald-300">Recorded. WhatsApp opens with the same details; dispatch calls back on the number you gave.</p>}
      <button type="submit" className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 px-6 text-[15px] font-bold text-[#070B16] shadow-[0_12px_30px_-10px_rgba(245,158,11,0.7)] transition-transform hover:-translate-y-0.5 sm:w-auto">
        <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />{K.button}
      </button>
      <p className="mt-3 text-[12px] text-white/45">Your number is used to call you back about this application and for nothing else.</p>
    </form>
  );
}
