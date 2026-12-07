// Every WhatsApp link on the site, built in one place.
//
// A bare wa.me link opens an empty chat. The customer types "hi", and the
// enquiry lands on the office phone with no sign of which of ~2,700 pages they
// were reading — so the first two minutes of every call are spent working out
// what the person actually wants. A link built here always arrives with the
// enquiry already written.
//
// Centralised rather than spread across the 555 call sites for a second reason:
// when the CRM starts reading enquiries off WhatsApp, the tracking code that
// ties a message back to the page that produced it is one change here instead
// of 555 of them.

import { phoneNumber } from './contact';
import { trackWhatsAppClick, whatsAppIntentRecentlyRecorded } from './analytics';

/** The office number in the form wa.me expects: country code, no punctuation. */
export const WA_NUMBER = `91${phoneNumber}`;

/**
 * How hard the site insists on a phone number before opening WhatsApp.
 *
 *   'required'  — no way through without one. Most enquiries captured, and
 *                 some share of casual taps lost; that trade is the point.
 *   'skippable' — asked, with a visible way past. Captures less, loses nobody.
 *   'off'       — straight to WhatsApp, as before.
 *
 * A switch rather than a decision baked into 480 links: nobody knows the real
 * drop-off yet, because the old `whatsapp_sent` number was inferred from a tab
 * regaining focus. When a fortnight of actual leads says something, this is one
 * value to change.
 */
export const GATE_MODE =
  process.env.NEXT_PUBLIC_WA_GATE === 'skippable' ? 'skippable'
  : process.env.NEXT_PUBLIC_WA_GATE === 'off' ? 'off'
  : 'required';

/** How a button that opens WhatsApp in code reaches the gate. */
export const GATE_EVENT = 'triveni:whatsapp';

/** Said when a link has no better idea of what the person is after. */
const FALLBACK = 'Hi Triveni Cabs, I would like a quote for a trip.';

/**
 * A URL path turned into something a person would recognise.
 *
 * "/12-seater-tempo-traveller/jaipur" becomes "12 Seater Tempo Traveller -
 * Jaipur", which reads naturally in a message and still tells the office
 * exactly which page produced the enquiry.
 */
export function pageLabel(path) {
  const clean = String(path || '').split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (!clean || clean === '/') return 'your home page';

  return clean
    .split('/')
    .filter(Boolean)
    .map((segment) =>
      segment
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        // Keep the words people actually write in capitals.
        .replace(/\bAc\b/g, 'AC')
        .replace(/\bSuv\b/g, 'SUV')
        .replace(/\bNcr\b/g, 'NCR')
        .replace(/\bIgi\b/g, 'IGI'),
    )
    .join(' - ');
}

/**
 * The default enquiry for a button that only knows which page it is on.
 *
 * Used by the floating button, the sticky bar and the other site-wide calls to
 * action, where the page is the only context there is.
 */
export function enquiryMessage(path, intent = 'I would like a quote') {
  const label = pageLabel(path);
  return `Hi Triveni Cabs, ${intent}.\n\nI was looking at: ${label}`;
}

/**
 * A wa.me link with the message already in it.
 *
 * Safe to call while rendering on the server — it reads nothing from the
 * browser — so it can be used directly in an href.
 */
export function waHref(message) {
  const text = String(message || '').trim() || FALLBACK;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * The same link, opened. For buttons that handle their own click.
 *
 * Goes through the gate rather than straight to WhatsApp, so a button written
 * in code is asked for a number exactly like an ordinary link is. Falls back to
 * opening directly if the gate is not mounted, because failing to reach
 * WhatsApp is worse than failing to capture a number.
 */
export function openWhatsApp(message) {
  if (typeof window === 'undefined') return;
  const url = waHref(message);

  if (GATE_MODE === 'off') {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }

  const event = new CustomEvent(GATE_EVENT, { detail: { url }, cancelable: true });
  const handled = !window.dispatchEvent(event) || window.__triveniWaGate === true;
  if (!handled) window.open(url, '_blank', 'noopener,noreferrer');

  // Week 61: a button that opens WhatsApp in code is a WhatsApp intent like any
  // link, but no click reaches the site-wide fallback that counts untracked
  // links. Record it here, after the caller's own handler (if any) has run, and
  // only if nothing recorded one in the same gesture.
  setTimeout(() => {
    if (whatsAppIntentRecentlyRecorded()) return;
    const family = window.location.pathname.split('/').filter(Boolean)[0] || 'home';
    try { trackWhatsAppClick(`wa_code_${family}`, message, 'openWhatsApp'); } catch { /* never block the handoff */ }
  }, 0);
}

export default waHref;
