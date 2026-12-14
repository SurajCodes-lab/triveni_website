'use client';

/**
 * What the drive is actually like, on any family's corridor page.
 *
 * One component for sixteen families, for the same reason the group-vehicle
 * profile is one component for six clients: the alternative is sixteen copies
 * of the same JSX drifting apart, and the last two times content was added to
 * a family here the mistake was a client that got missed.
 *
 * Self-contained styling, on the design tokens since Phase 7 of the redesign
 * (the tokens are global, so this reads the same on a redesigned page and an
 * older one). `accent` is still accepted so callers compile; it no longer
 * paints anything.
 *
 * Every string rendered here is read from distanceData.js via
 * getCorridorNotes. Nothing is composed, inferred or reworded in this file,
 * and each block is conditional on its own field.
 */

import { CalendarRange, Lightbulb, Route, Signpost } from 'lucide-react';

export default function CorridorNotesSection({
  notes,
  origin,
  destination,
  accent = '#f97316',
  heading,
  // The vehicle hire pages draw the stop list themselves in a Route Details
  // section, so they take the highway name and leave the stops alone.
  showStops = true,
  // December 2026 tempo revamp: the tempo family renders on a dark ground.
  tone = 'light',
}) {
  if (!notes) return null;
  const dark = tone === 'dark';
  const c = dark
    ? { section: 'border-y border-white/[0.07] bg-white/[0.025] text-white', eyebrow: 'text-amber-300', h2: 'text-white', line: 'text-white/65', icon: 'text-amber-400', plain: 'rounded-2xl bg-white/[0.03] p-6 ring-1 ring-inset ring-white/10', amber: 'rounded-2xl bg-amber-400/10 p-6 ring-1 ring-inset ring-amber-400/25', h3: 'text-white/50', body: 'text-white/70' }
    : { section: 'border-y border-line bg-canvas-2', eyebrow: 'text-ink-muted', h2: 'text-ink', line: 'text-ink-secondary', icon: 'text-brand-strong', plain: 'rounded-2xl border border-line bg-canvas p-6', amber: 'rounded-2xl border border-line bg-brand-soft p-6', h3: 'text-ink-muted', body: 'text-ink-secondary' };

  const from = origin || notes.origin;
  const to = destination || notes.destination;
  const title =
    heading ||
    (from && to ? `What the ${from} to ${to} drive is like` : 'What the drive is like');

  const blocks = [
    notes.roadCondition && {
      icon: Signpost,
      label: 'Road and surface',
      body: notes.roadCondition,
      tone: 'plain',
    },
    notes.bestTime && {
      icon: CalendarRange,
      label: 'When to go',
      body: notes.bestTime,
      tone: 'plain',
    },
    notes.localTip && {
      icon: Lightbulb,
      label: 'Worth knowing',
      body: notes.localTip,
      tone: 'amber',
    },
    notes.overview && {
      icon: Route,
      label: 'Route overview',
      body: notes.overview,
      tone: 'plain',
    },
  ].filter(Boolean);

  const routeLine = [
    notes.highway,
    showStops && Array.isArray(notes.majorStops) && notes.majorStops.length
      ? notes.majorStops.join(' · ')
      : null,
  ]
    .filter(Boolean)
    .join(' — ');

  return (
    <section className={c.section}>
      <div className="mx-auto w-full max-w-[var(--container-wide)] px-4 py-[var(--space-section)] sm:px-6 md:py-[var(--space-section-md)]">
        <p className={`text-xs font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.eyebrow}`}>
          The drive
        </p>
        <h2 className={`mt-2 font-display text-[length:var(--text-section)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] md:text-3xl ${c.h2}`}>
          {title}
        </h2>

        {routeLine && (
          <p className={`mt-4 flex items-start gap-2 text-base leading-relaxed ${c.line}`}>
            <Route className={`mt-[3px] h-4 w-4 shrink-0 ${c.icon}`} aria-hidden="true" />
            <span>{routeLine}</span>
          </p>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {blocks.map((b) => (
            <div
              key={b.label}
              className={
                b.tone === 'amber' ? c.amber : c.plain
              }
            >
              <h3 className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[var(--tracking-eyebrow)] ${c.h3}`}>
                <b.icon className="h-4 w-4" aria-hidden="true" />
                {b.label}
              </h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${c.body}`}>{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
