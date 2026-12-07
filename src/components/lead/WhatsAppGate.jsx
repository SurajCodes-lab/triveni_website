'use client';

// Asks for a phone number before handing anyone over to WhatsApp.
//
// The problem it solves: a wa.me tap told us nothing. The person left for
// WhatsApp and either wrote or did not, and the site could only guess which —
// `whatsapp_sent` fired when they came back to the tab after eight seconds,
// which is an inference, not a customer. Anyone who tapped and drifted off was
// invisible and unreachable.
//
// One field, because the prefilled message already carries the trip: the page,
// the vehicle, the route. The number is the only thing that cannot be recovered
// afterwards, so it is the only thing asked for.
//
// Mounted once in the root layout and listening on the document rather than
// wrapping 480 links: it catches every WhatsApp link on the site including the
// ones inside blog HTML, which are strings and cannot be given a component.

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { captureLead } from '@/utilis/captureLead';
import { trackQuoteStart } from '@/utilis/analytics';
import { GATE_MODE, GATE_EVENT } from '@/utilis/whatsapp';

/** Remembered for the visit, so nobody is asked twice in one session. */
const SEEN_KEY = 'tc_wa_phone';

function remembered() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SEEN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function remember(value) {
  try {
    window.sessionStorage.setItem(SEEN_KEY, JSON.stringify(value));
  } catch {
    /* a private window is not a reason to block the enquiry */
  }
}

/**
 * Records what somebody did, without needing them to finish anything.
 *
 * Fire-and-forget, keepalive, and never awaited: this runs while the person is
 * being handed to WhatsApp, and must not delay that by a millisecond. It is
 * also never a lead — the CRM files these for attribution only, so the enquiry
 * list stays a list of people with phone numbers.
 *
 * The nonce exists because the CRM de-duplicates on the payload, and two
 * visitors tapping the same page in the same second are two visitors.
 */
function beacon(type, path) {
  if (typeof window === 'undefined') return;
  try {
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        type,
        source: path,
        pageType: pageTypeOf(path),
        nonce: Math.random().toString(36).slice(2) + Date.now().toString(36),
      }),
    }).catch(() => {});
  } catch {
    /* a blocked request is not a reason to interrupt the handoff */
  }
}

/** The page family, so the CRM can group enquiries by the kind of page. */
function pageTypeOf(path) {
  const p = String(path || '');
  if (/tempo-traveller|seater/.test(p)) return 'tempo';
  if (/airport/.test(p)) return 'airport';
  if (/bus-/.test(p)) return 'bus';
  if (/chardham|yatra|dham|pilgrimage/.test(p)) return 'dham';
  if (/corporate/.test(p)) return 'corporate_quote';
  if (/blog|guide|travel-guide/.test(p)) return 'article';
  if (/tour|sightseeing|package/.test(p)) return 'package';
  if (/wedding/.test(p)) return 'wedding';
  if (/taxi-fare|pricing|cost/.test(p)) return 'pricing';
  return 'route';
}

export default function WhatsAppGate() {
  const pathname = usePathname();
  const [target, setTarget] = useState(null);   // the wa.me URL being held
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  /**
   * Hand over to WhatsApp, which is what the person asked for.
   *
   * `gave` says whether a number came with them, so the difference between
   * "asked and answered" and "asked and declined" is a number in the CRM rather
   * than a guess.
   */
  const proceed = useCallback(
    (url, gave = false) => {
      setTarget(null);
      if (typeof window === 'undefined' || !url) return;
      if (!gave) beacon('whatsapp_skipped', pathname);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [pathname],
  );

  /** Decide whether this tap needs asking, and hold it if so. */
  const intercept = useCallback(
    (url) => {
      // Before anything else, and regardless of what they do next. This is the
      // only record of a page that creates interest but no enquiry.
      beacon('whatsapp_click', pathname);

      if (GATE_MODE === 'off') return proceed(url);

      const known = remembered();
      if (known?.phone) {
        // Already given once this visit. Record the new page, then go — asking
        // again for a number we have would be an obstacle for its own sake.
        captureLead({
          type: 'form_lead',
          name: known.name || '',
          phone: known.phone,
          source: pathname,
          pageType: pageTypeOf(pathname),
        });
        return proceed(url, true);
      }

      setPhone('');
      setName('');
      setError('');
      trackQuoteStart('whatsapp_gate');
      setTarget(url);
    },
    [pathname, proceed],
  );

  // ── every WhatsApp link on the site, caught before it opens ────────────
  useEffect(() => {
    if (GATE_MODE === 'off') return undefined;

    const onClick = (event) => {
      // A modified click is the person deliberately choosing their own way.
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
        return;
      }
      const anchor = event.target?.closest?.('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
      if (!anchor) return;

      const url = anchor.getAttribute('href');
      if (!url) return;

      event.preventDefault();
      intercept(url);
    };

    // Capture phase, so a component's own onClick (analytics, mostly) still
    // runs but the navigation never does.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [intercept]);

  // ── the buttons that open WhatsApp in code rather than with an href ────
  useEffect(() => {
    if (GATE_MODE === 'off') return undefined;
    const onAsk = (event) => intercept(event.detail?.url);
    window.addEventListener(GATE_EVENT, onAsk);
    // Tells openWhatsApp that something is listening, so it does not also open
    // the link itself and leave the person with two tabs.
    window.__triveniWaGate = true;
    return () => {
      window.removeEventListener(GATE_EVENT, onAsk);
      window.__triveniWaGate = false;
    };
  }, [intercept]);

  useEffect(() => {
    if (target) inputRef.current?.focus();
  }, [target]);

  // Escape closes it. Trapping someone in a dialog loses the enquiry outright.
  useEffect(() => {
    if (!target) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setTarget(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [target]);

  if (!target) return null;

  const digits = phone.replace(/\D/g, '').slice(-10);

  const submit = (e) => {
    e.preventDefault();
    if (digits.length !== 10) {
      setError('Please enter your 10-digit mobile number.');
      return;
    }
    setBusy(true);

    const value = { phone: digits, name: name.trim() };
    remember(value);
    captureLead({
      type: 'form_lead',
      name: value.name,
      phone: value.phone,
      source: pathname,
      pageType: pageTypeOf(pathname),
    });

    // Opened in the same gesture, so the browser does not treat it as a popup.
    proceed(target, true);
    setBusy(false);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-gate-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setTarget(null);
      }}
    >
      <div className="w-full max-w-sm rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl">
        <h2 id="wa-gate-title" className="text-lg font-black text-slate-900">
          Your mobile number
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          So we can call you back if WhatsApp does not reach you. We will open WhatsApp next.
        </p>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <div>
            <label htmlFor="wa-gate-phone" className="sr-only">
              Mobile number
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 focus-within:border-emerald-600">
              <span className="text-sm font-bold text-slate-500">+91</span>
              <input
                ref={inputRef}
                id="wa-gate-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={14}
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                className="w-full bg-transparent py-3 text-base outline-none"
              />
            </div>
            {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
          </div>

          <div>
            <label htmlFor="wa-gate-name" className="sr-only">
              Your name
            </label>
            <input
              id="wa-gate-name"
              type="text"
              autoComplete="name"
              placeholder="Your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-3 text-base outline-none focus:border-emerald-600"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-[#25D366] py-3.5 text-base font-black text-black transition hover:bg-[#1fb757] disabled:opacity-60"
          >
            {busy ? 'Opening WhatsApp…' : 'Continue to WhatsApp'}
          </button>

          {/* Only when the switch allows it. On "required" there is no way past,
              which is the point; the escape is the dialog itself closing. */}
          {GATE_MODE === 'skippable' && (
            <button
              type="button"
              onClick={() => proceed(target)}
              className="w-full py-1 text-center text-xs font-semibold text-slate-500 underline"
            >
              or just chat on WhatsApp
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
