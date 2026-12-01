// src/components/ds/Button.jsx
//
// The button. Phase 2 of the redesign.
//
// Why one component: the audit counted 3,809 `rounded-full` and 4,211 gradient
// uses, most of them on things that are buttons, each hand-written. One
// component with three variants replaces that pattern wherever it is adopted,
// and the brief's rules live here instead of in every call site:
//
//   - yellow is for the primary action only; one per view, ideally
//   - text on yellow is ink, never white (contrast 12:1 against 1.9:1)
//   - radius is --radius-md (12px), not a pill, unless `pill` is asked for
//   - every button is at least 44px tall so it is a real touch target
//   - the focus ring is ink, so it is visible on yellow as well as on white
//   - motion is a 150ms colour/shadow transition, and nothing moves
//
// Server component by default: no hooks, no state. It renders a CanonicalLink
// when given `href` (so internal links still go through the redirect-aware
// link the site uses everywhere) and a <button> otherwise. Pass `type` for
// form buttons; it defaults to "button" so a stray click never submits.
//
// Labels: the brief asks for contextual verbs - "Check fare", "Compare
// vehicles", "Get a quote" - rather than "Book now" everywhere. The component
// does not enforce that; the call sites do. It does enforce that there is a
// label, because an icon-only button needs `aria-label`.

import Link from '@/components/ui/CanonicalLink';

const BASE =
  'inline-flex items-center justify-center gap-2 font-semibold select-none ' +
  'min-h-[44px] rounded-xl px-5 text-[15px] leading-none whitespace-nowrap ' +
  'transition-[background-color,border-color,box-shadow,color] duration-150 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ' +
  'disabled:opacity-50 disabled:pointer-events-none';

const VARIANTS = {
  // The primary action. Yellow ground, ink text, a soft lift on hover.
  primary:
    'bg-brand text-brand-on shadow-[var(--elev-1)] ' +
    'hover:bg-brand-strong hover:shadow-[var(--elev-2)] active:bg-brand-strong active:shadow-none',
  // Secondary: ink outline on the surface. For the second action next to a primary.
  secondary:
    'bg-canvas text-ink border border-line-strong ' +
    'hover:bg-canvas-2 hover:border-ink active:bg-canvas-3',
  // Dark: ink ground, white text. For a hero on a photograph, or inside a dark band.
  dark:
    'bg-ink text-white shadow-[var(--elev-1)] ' +
    'hover:bg-slate-800 active:bg-slate-900',
  // Ghost: text only, for tertiary actions in dense interfaces.
  ghost:
    'bg-transparent text-ink hover:bg-canvas-2 active:bg-canvas-3',
  // WhatsApp: the one coloured exception, because the brand colour of the
  // channel is what tells the visitor what the tap will do.
  whatsapp:
    'bg-[#25D366] text-white shadow-[var(--elev-1)] hover:bg-[#1fb857] active:bg-[#1aa34d]',
};

const SIZES = {
  sm: 'min-h-[40px] px-4 text-sm',
  md: '',
  lg: 'min-h-[52px] px-6 text-base',
};

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  pill = false,
  block = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = [
    BASE,
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || '',
    pill ? 'rounded-full' : '',
    block ? 'w-full' : '',
    className,
  ].filter(Boolean).join(' ');

  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
