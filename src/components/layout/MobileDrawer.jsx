'use client';

// src/components/layout/MobileDrawer.jsx
//
// The mobile navigation: a hamburger button and a right-side drawer. Phase 3
// of the redesign.
//
// What it does, and why each piece is there:
//   - the four service groups are native <details>/<summary> accordions: no
//     JavaScript to open them, keyboard and screen-reader behaviour for free,
//     and the links are in the server HTML
//   - the drawer locks body scroll while open, closes on Escape, on the scrim,
//     on any link, and on route change; focus moves to the drawer heading on
//     open and back to the button on close
//   - Call and WhatsApp sit at the bottom as full-width buttons, because on a
//     phone those two are the most-tapped things in any menu on this site
//   - the seasonal items the layout resolves by date come in as a prop and
//     render as a short chip row, so the drawer carries the same seasonal
//     links the old header did
//
// The open/closed state is a CLASS swap, not the hidden attribute: Tailwind's
// `flex` utility outranks preflight's [hidden]{display:none}, and the first
// build rendered the drawer open on every page. Width is an inline style for
// the same reason - nothing here depends on an arbitrary class being emitted.
//
// Width is min(22rem, 88vw); the panel slides 100% -> 0 over 240ms with the
// token ease, and nothing else animates. prefers-reduced-motion removes the
// slide via the global rule in globals.css.

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from '@/components/ui/CanonicalLink';
import { Menu, X, Phone, ChevronDown } from '@/components/ui/icons';
import { WhatsAppIcon } from '@/components/ui/icons';
import { trackNavigation, trackPhoneCall, trackWhatsAppClick } from '@/utilis/analytics';
import { NAV_GROUPS, NAV_LINKS, CONTACT } from '@/lib/nav';
import NavIcon from './NavIcon';

export default function MobileDrawer({ seasonalNav = [] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btnRef = useRef(null);
  const headingRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => headingRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      btnRef.current?.focus();
    };
  }, [open]);

  const nav = (label, href, where) => () => { trackNavigation(label, href, where); setOpen(false); };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink hover:bg-brand-strong/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus xl:hidden"
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
      </button>

      {/* scrim */}
      <div
        onClick={() => setOpen(false)}
        className={open ? 'fixed inset-0 z-modal-backdrop bg-ink/40 motion-safe:animate-[fade-in_200ms_ease-out] xl:hidden' : 'hidden'}
        aria-hidden="true"
      />

      {/* panel */}
      <div
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className={open ? 'fixed inset-y-0 right-0 z-modal flex flex-col bg-canvas shadow-[var(--elev-3)] motion-safe:animate-[slide-in-right_240ms_var(--ease-out)] xl:hidden' : 'hidden'}
        style={{ width: 'min(22rem, 88vw)' }}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-4">
          <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1} className="font-display text-lg font-bold text-ink outline-none">
            Menu
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink hover:bg-canvas-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2">
          {NAV_GROUPS.map((g, i) => (
            <details key={g.key} className="group border-b border-line last:border-b-0" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-ink marker:content-none hover:bg-canvas-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus [&::-webkit-details-marker]:hidden">
                {g.label}
                <ChevronDown className="h-4 w-4 text-ink-muted transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-2">
                {g.items.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      onClick={nav(it.label, it.href, 'drawer')}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink-secondary hover:bg-canvas-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink">
                        <NavIcon name={it.icon} className="h-4 w-4" />
                      </span>
                      {it.label}
                    </Link>
                  </li>
                ))}
                {g.viewAll && (
                  <li>
                    <Link href={g.viewAll.href} onClick={nav(g.viewAll.label, g.viewAll.href, 'drawer')} className="block px-3 py-2.5 pl-14 text-sm font-semibold text-ink underline-offset-4 hover:underline">
                      {g.viewAll.label}
                    </Link>
                  </li>
                )}
              </ul>
            </details>
          ))}

          <ul className="border-t border-line py-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={nav(l.label, l.href, 'drawer')} className="block rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-canvas-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {Array.isArray(seasonalNav) && seasonalNav.length > 0 && (
            <div className="border-t border-line px-3 py-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] text-ink-muted">This season</p>
              <ul className="flex flex-wrap gap-2">
                {seasonalNav.slice(0, 8).map((s) => {
                  const label = s.label || s.name || s.title;
                  if (!label || !s.href) return null;
                  return (
                    <li key={s.href}>
                      <Link href={s.href} onClick={nav(label, s.href, 'drawer_season')} className="inline-flex items-center rounded-lg border border-line bg-canvas-2 px-2.5 py-1.5 text-[13px] font-medium text-ink-secondary hover:border-line-strong hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>

        <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-line p-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
          <a
            href={CONTACT.phoneHref}
            data-keep-call
            onClick={() => trackPhoneCall('drawer', CONTACT.phoneHref.replace('tel:', ''))}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-ink px-4 text-[15px] font-semibold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call now
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('drawer', '', 'mobile_drawer')}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-[15px] font-semibold text-white hover:bg-[#1fb857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
