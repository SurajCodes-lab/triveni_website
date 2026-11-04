import { guidedTourNotes } from '@/utilis/week56GuidedTourNotes';
import { getCityLanguageNote } from '@/utilis/tourGuide/cityLanguageNotes';
import { getLanguage } from '@/utilis/tourGuide/languages';

export default function GuidedTourPlanning({ tour }) {
  const advice = guidedTourNotes[tour.slug];
  const languageKey = String(tour.guideLanguage || '').toLowerCase();
  const language = languageKey ? getLanguage(languageKey) : null;
  const cityKeys = tour.cluster === 'C-gt' ? ['delhi', 'agra', 'jaipur'] : ['agra'];
  const notes = tour.group === 'C' ? cityKeys.map(key => ({ city: key, note: getCityLanguageNote(key, languageKey) })).filter(item => item.note) : [];
  if (!advice && !language && !notes.length) return null;
  return <section className="border-y border-slate-200 bg-amber-50/60 px-4 py-9 sm:px-6" aria-labelledby="guided-tour-planning-heading">
    <div className="mx-auto max-w-5xl">
      <h2 id="guided-tour-planning-heading" className="text-xl font-bold text-slate-900">What should you plan for this tour?</h2>
      {advice && <p className="mt-3 max-w-4xl leading-relaxed text-slate-700">{advice}</p>}
      {tour.group === 'B' && language && <div className="mt-4 space-y-3 leading-relaxed text-slate-700">
        <p>{language.travellerNote}</p><p>{language.register}</p><p>{language.pronunciation}</p>
      </div>}
      {notes.map(({ city, note }) => <div key={city} className="mt-5 rounded-xl border border-amber-200 bg-white p-5">
        <h3 className="font-semibold capitalize text-slate-900">{language?.name} commentary in {city}</h3>
        {tour.cluster !== 'C-sameday' && <p className="mt-2 leading-relaxed text-slate-700">{note.angle}</p>}
        {tour.cluster !== 'C-gt' && <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">{note.covers.map(item => <li key={item}>{item}</li>)}</ul>}
      </div>)}
    </div>
  </section>;
}
