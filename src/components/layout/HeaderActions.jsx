'use client';

// src/components/layout/HeaderActions.jsx
//
// The two actions on the right of the header: the phone number and "Get a
// quote". Phase 3 of the redesign.
//
// This is a client island for two reasons only: the calls are tracked, and
// the quote button opens the capture form that StickyCtaContext owns (the
// same form the mobile bar opens, which writes the enquiry to the sheet before
// the WhatsApp handoff). Everything else in the header is server-rendered.
//
// The phone link keeps `data-keep-call`: the WhatsApp click interceptor in
// StickyCtaContext leaves links carrying that attribute alone.
//
// On small screens only the phone icon shows, as a 44px target; the quote
// action lives in the sticky bottom bar there, so it is not repeated here.

import { Phone } from '@/components/ui/icons';
import { trackPhoneCall, trackButtonClick } from '@/utilis/analytics';
import { useStickyCta } from '@/components/ui/StickyCtaContext';
import { CONTACT } from '@/lib/nav';

export default function HeaderActions() {
  const { openQuote } = useStickyCta();
  const number = CONTACT.phoneHref.replace('tel:', '');

  return (
    <div className="flex items-center gap-2">
      <a
        href={CONTACT.phoneHref}
        data-keep-call
        onClick={() => trackPhoneCall('header', number)}
        aria-label={`Call ${CONTACT.phoneDisplay}`}
        className="inline-flex h-11 items-center gap-2 rounded-xl px-2.5 text-[15px] font-semibold text-ink hover:bg-canvas-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus 2xl:px-3"
      >
        <Phone className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
        <span className="hidden whitespace-nowrap 2xl:inline tabular-nums">{CONTACT.phoneDisplay}</span>
      </a>
      <button
        type="button"
        onClick={() => { trackButtonClick('get_quote', 'header'); openQuote?.(); }}
        className="hidden min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 text-[15px] font-semibold text-brand-on shadow-[var(--elev-1)] transition-[background-color,box-shadow] duration-150 hover:bg-brand-strong hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 md:inline-flex"
      >
        Get a quote
      </button>
    </div>
  );
}
