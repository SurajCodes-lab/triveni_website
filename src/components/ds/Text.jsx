// src/components/ds/Text.jsx
//
// Eyebrow, Price and Badge. Phase 2 of the redesign.
//
// Eyebrow  - the small uppercase label above a heading. One style, one
//            tracking, so the 2,168 `text-xs` call sites that currently each
//            decide their own letter-spacing have something to converge on.
//
// Price    - a rupee figure. This is the component the brief cares about most
//            and the one this week spent the most time correcting elsewhere:
//            thirteen outstation titles had quoted a floor 50% too high, nine
//            lines had quoted a ceiling as a floor. The rule here is that the
//            figure is a NUMBER passed in by the caller, who got it from
//            fareFor() or the card modules, and the component only formats.
//            It never computes, rounds or chooses between two numbers, so it
//            cannot introduce a price. Tabular numerals so a column of fares
//            lines up; "from" and "per km" are rendered as words rather than
//            punctuation so the qualifier survives a screen reader.
//
// Badge    - a short status or category label. Not a button, not a pill by
//            default (the brief's complaint), and never used for decoration.

import { groupDigits } from '@/utilis/pricing';

export function Eyebrow({ as: Tag = 'p', tone = 'muted', className = '', children }) {
  const color = tone === 'brand' ? 'text-brand-strong' : tone === 'light' ? 'text-slate-300' : 'text-ink-muted';
  return (
    <Tag className={`text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] ${color} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

/**
 * @param {number} amount    rupees, already decided by the caller
 * @param {'from'|'exact'} qualifier  "from ₹3,300" or "₹3,300"
 * @param {string} unit      "per km", "one way", "round trip", "per day" - words, optional
 * @param {'sm'|'md'|'lg'} size
 */
export function Price({ amount, qualifier = 'exact', unit, size = 'md', tone = 'ink', className = '' }) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  const figure = size === 'lg'
    ? 'text-[length:var(--text-price-lg)]'
    : size === 'sm'
      ? 'text-base'
      : 'text-[length:var(--text-price)]';
  const color = tone === 'light' ? 'text-white' : 'text-ink';
  return (
    <span className={`inline-flex items-baseline gap-1.5 whitespace-nowrap ${color} ${className}`.trim()}>
      {qualifier === 'from' && <span className="text-sm font-medium text-ink-muted">from</span>}
      {/* One text node. An earlier version split the rupee sign from the
          digits and added an sr-only "Rupees" - but sr-only text still copies,
          so plain-text extraction read "₹ / Rupees / 3,300" on three lines.
          The label speaks the amount for assistive tech; the copied text is
          exactly what the eye sees. */}
      <span
        className={`font-display font-bold tabular-nums tracking-[var(--tracking-tight)] leading-none ${figure}`}
        aria-label={`${groupDigits(amount)} rupees`}
      >
        {`₹${groupDigits(amount)}`}
      </span>
      {unit && <span className="text-sm font-medium text-ink-muted">{unit}</span>}
    </span>
  );
}

const BADGE_TONES = {
  neutral: 'bg-canvas-2 text-ink-secondary border-line',
  brand: 'bg-brand-soft text-ink border-[#F5DE8A]',
  success: 'bg-status-success-soft text-status-success border-emerald-200',
  warning: 'bg-status-warning-soft text-status-warning border-amber-200',
  danger: 'bg-status-danger-soft text-status-danger border-red-200',
  info: 'bg-status-info-soft text-status-info border-blue-200',
  ink: 'bg-ink text-white border-ink',
};

export function Badge({ tone = 'neutral', pill = false, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-xs font-semibold leading-5 ${pill ? 'rounded-full' : 'rounded-md'} ${BADGE_TONES[tone] || BADGE_TONES.neutral} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
