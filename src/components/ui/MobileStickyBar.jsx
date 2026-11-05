'use client';

import { Phone } from '@/components/ui/icons';
import { trackPhoneCall, trackWhatsAppClick } from '@/utilis/analytics';
import { useStickyCta } from '@/components/ui/StickyCtaContext';
import { waHref, enquiryMessage } from '@/utilis/whatsapp';
import { usePathname } from 'next/navigation';

/**
 * The label for the one button that is on screen on every page.
 *
 * Week 56 UX audit: this read `Book ${page title}` into a 195px button with
 * `truncate`, so live pages were rendering "Book Agra to Jaipur roun...",
 * "Book Outstation cab fro..." and "Book Banks & Financial S...". The element
 * guaranteed to be visible was cutting its own message off mid-word. A short
 * page label still reads naturally; anything longer falls back to the generic
 * action, because a complete short phrase beats a truncated specific one.
 */
function bookLabel(label) {
  const text = String(label || '').trim();
  return text && text.length <= 14 ? `Book ${text}` : 'BOOK NOW';
}

export default function MobileStickyBar() {
  const pathname = usePathname();
  const { config, openQuote } = useStickyCta();
  const hasPrice = Boolean(config?.price);

  return (
    // The 62px minimum on all three children is a layout-shift fix, not a style
    // choice. This bar is server-rendered with config === null, so it ships as a
    // single-line "FREE QUOTE". After hydration the page calls setConfig() with a
    // price and the middle button becomes two lines — "Book Urbania" over
    // "from ₹23" — which made the bar taller and registered as a shift.
    //
    // Lighthouse measured that at CLS 0.090 on the Force Urbania route pages,
    // reproducibly across runs and against a 0.1 failing threshold. It only became
    // visible once the rest of this work pulled first paint forward: previously the
    // bar settled before anything was on screen, so the shift went uncounted.
    //
    // Reserving the taller state's height in both states removes it. The price
    // itself cannot be server-rendered without threading it through every template
    // that sets it.
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-stretch w-full">
        {/* Call Now — 25% width */}
        <a
          href="tel:+917668570551" data-keep-call
          onClick={() => trackPhoneCall('mobile_sticky_bar')}
          aria-label="Call Triveni Cabs"
          className="flex min-w-0 items-center justify-center gap-1 px-1 bg-[#FACF2D] text-black font-bold py-3.5 min-h-[62px] text-[11px] sm:text-xs"
          style={{ flex: '0 0 25%' }}
        >
          <Phone className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">Call</span>
        </a>

        {/* Get Quote — 50% width, DOMINANT — opens the capture form (saves to Sheet) */}
        <button
          type="button"
          onClick={() => openQuote()}
          aria-label={hasPrice ? `Book ${config.label || 'cab'}` : 'Get a free cab quote'}
          className="flex min-w-0 items-center justify-center gap-1.5 px-1 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 font-extrabold py-3.5 min-h-[62px] text-xs sm:text-sm shadow-[0_-2px_12px_rgba(245,158,11,0.35)]"
          style={{ flex: '0 0 50%' }}
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {/* Always two lines, whether or not there is a price.

              The server renders this with config === null, and a page-level effect
              supplies the price after hydration. Rendering one line in the first
              state and two in the second changed the button's height mid-load, which
              Lighthouse scored as a 0.090 layout shift on the Force Urbania routes.
              Reserving the height alone got that to 0.055; keeping the element
              structure identical across both states removes the swap itself. The
              second line is present but empty until the price arrives. */}
          <span className="flex min-w-0 flex-col items-center leading-tight">
            <span className="truncate max-w-full">
              {hasPrice ? bookLabel(config.label) : 'FREE QUOTE'}
            </span>
            <span aria-hidden={!hasPrice} className="text-[11px] font-semibold text-slate-800 truncate max-w-full">
              {hasPrice ? `from ${String(config.price).replace(/^from\s+/i, '')}` : ' '}
            </span>
          </span>
        </button>

        {/* WhatsApp — 25% width */}
        <a
          href={waHref(enquiryMessage(pathname))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('mobile_sticky_bar_whatsapp')}
          aria-label="Chat on WhatsApp"
          className="flex min-w-0 items-center justify-center gap-1 px-1 bg-[#0B6B38] text-white font-bold py-3.5 min-h-[62px] text-[11px] sm:text-xs"
          style={{ flex: '0 0 25%' }}
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span className="truncate">Chat</span>
        </a>
      </div>
    </div>
  );
}
