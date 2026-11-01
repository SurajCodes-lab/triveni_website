'use client';

/**
 * What the drive is actually like, on any family's corridor page.
 *
 * One component for sixteen families, for the same reason the group-vehicle
 * profile is one component for six clients: the alternative is sixteen copies
 * of the same JSX drifting apart, and the last two times content was added to
 * a family here the mistake was a client that got missed.
 *
 * Self-contained styling, because the families that need this look nothing
 * like each other — the hire pages, the one-way cab pages, the trip-cost pages
 * and the group-vehicle pictorial pages have four different visual languages
 * and three different UI kits between them. `accent` is the raw colour string
 * the pictorial kit passes around and falls back to a neutral, so a caller may
 * ignore it.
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
}) {
  if (!notes) return null;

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
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: accent }}
        >
          The drive
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>

        {routeLine && (
          <p className="mt-4 flex items-start gap-2 text-[15px] leading-relaxed text-slate-600">
            <Route className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{routeLine}</span>
          </p>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {blocks.map((b) => (
            <div
              key={b.label}
              className={
                b.tone === 'amber'
                  ? 'rounded-2xl border border-amber-200 bg-amber-50/60 p-6'
                  : 'rounded-2xl border border-slate-200 bg-slate-50 p-6'
              }
            >
              <h3
                className={
                  'flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] ' +
                  (b.tone === 'amber' ? 'text-amber-700' : 'text-slate-500')
                }
              >
                <b.icon className="h-4 w-4" aria-hidden="true" />
                {b.label}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
