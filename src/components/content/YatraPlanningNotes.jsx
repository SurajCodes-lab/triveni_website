import { yatraPlanningNotes } from '@/utilis/week56YatraPlanning';

export default function YatraPlanningNotes({ slug }) {
  const note = yatraPlanningNotes[slug];
  if (!note) return null;
  return <section className="border-y border-white/10 bg-slate-950/60 px-4 py-8 sm:px-6" aria-labelledby="yatra-booking-plan-heading">
    <div className="mx-auto max-w-5xl rounded-2xl border border-amber-300/20 bg-white/[0.03] p-5 sm:p-7">
      <h2 id="yatra-booking-plan-heading" className="text-xl font-bold text-amber-200">What should you confirm for this journey?</h2>
      <p className="mt-3 max-w-4xl leading-relaxed text-slate-200">{note}</p>
    </div>
  </section>;
}
