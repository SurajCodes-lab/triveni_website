'use client';

// src/components/layout/MegaMenu.jsx
//
// One desktop navigation group: a trigger and its panel. Phase 3 of the
// redesign.
//
// Behaviour, in the order a person meets it:
//   - pointer: opens on hover after a short intent delay, closes when the
//     pointer leaves trigger and panel both (a 120ms grace so the diagonal
//     move from trigger to panel does not close it)
//   - keyboard: Enter / Space / ArrowDown on the trigger opens and moves
//     focus to the first link; Escape closes and returns focus to the
//     trigger; Tab walks the links and leaves naturally
//   - touch on a desktop-width screen: the first tap opens, the second on
//     the same trigger closes; links inside are ordinary links
//   - any route change closes it
//
// Semantics: a <button aria-expanded aria-controls> and a plain <div> of
// links. Not role="menu" - that pattern is for application menus and makes
// screen readers announce "menu, 8 items" for what is a list of pages.
//
// Rendering: the panel is in the DOM when closed (hidden with `hidden`), so
// the links are in the server HTML for crawlers and the open is instant.
//
// No entrance animation on the wrapper - deliberately. A keyframe animation
// promoted it to its own compositor layer, and Chrome then ordered that layer
// BELOW the hero's composited layers (the hero text runs the scroll-driven
// `reveal-up` animation, which keeps it on a layer), so the homepage hero
// painted through an opaque, hit-testable panel. Computed styles said white,
// opacity 1, on top; the pixels disagreed. z-index 9999 on the header changed
// nothing; animation-fill-mode: both changed nothing; animation: none fixed
// it - proven by screenshot in both headless modes. An instant open is also
// what the platforms the brief names do. The drawer keeps its slide: it is a
// fixed overlay above everything, and its end state was checked the same way.

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from '@/components/ui/CanonicalLink';
import { ChevronDown, ArrowRight } from '@/components/ui/icons';
import { trackNavigation } from '@/utilis/analytics';
import NavIcon from './NavIcon';

export default function MegaMenu({ group }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const closeTimer = useRef(null);
  const openTimer = useRef(null);
  const pathname = usePathname();

  // close on navigation
  useEffect(() => { setOpen(false); }, [pathname]);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const clearTimers = () => { clearTimeout(closeTimer.current); clearTimeout(openTimer.current); };
  const onEnter = () => { clearTimers(); openTimer.current = setTimeout(() => setOpen(true), 60); };
  const onLeave = () => { clearTimers(); closeTimer.current = setTimeout(() => setOpen(false), 120); };

  const onTriggerKey = (e) => {
    if (e.key === 'ArrowDown' || (!open && (e.key === 'Enter' || e.key === ' '))) {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus());
    }
  };

  const cols = group.items.length > 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';

  return (
    <div ref={rootRef} className="relative" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKey}
        className={`inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${open ? 'bg-canvas-2 text-ink' : 'text-ink-secondary hover:bg-canvas-2 hover:text-ink'}`}
      >
        {group.label}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div
        id={id}
        ref={panelRef}
        hidden={!open}
        className="absolute left-0 top-full z-popover pt-2"
      >
        <div className="w-[min(56rem,calc(100vw-2rem))] overflow-hidden rounded-panel border border-line bg-canvas shadow-[var(--elev-3)]">
          <div className="grid lg:grid-cols-[15rem_1fr]">
            {/* intro column */}
            <div className="hidden border-r border-line bg-canvas-2 p-6 lg:block">
              <p className="font-display text-lg font-bold leading-snug text-ink">{group.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{group.intro}</p>
              {group.viewAll && (
                <Link
                  href={group.viewAll.href}
                  onClick={() => trackNavigation(group.viewAll.label, group.viewAll.href, 'header_mega')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
                >
                  {group.viewAll.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
            {/* items */}
            <ul className={`grid gap-1 p-3 sm:grid-cols-2 ${cols}`}>
              {group.items.map((it) => (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    onClick={() => trackNavigation(it.label, it.href, 'header_mega')}
                    className="group flex gap-3 rounded-xl p-3 transition-colors duration-150 hover:bg-canvas-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-ink">
                      <NavIcon name={it.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold leading-snug text-ink group-hover:underline underline-offset-4">{it.label}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">{it.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
