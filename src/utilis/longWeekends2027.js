// 2027 long weekends — the fixed-date national holidays only.
//
// Week 57. Every weekday below was computed, not looked up: 2027-01-01 is a
// Friday (2026-01-01 was a Thursday and 2026 is not a leap year). The whole
// table was then verified against Python's calendar before being written here.
//
// WHAT IS DELIBERATELY ABSENT
//
// India's best long weekends are festival-driven — Holi, Diwali, Janmashtami,
// Raksha Bandhan, Ganesh Chaturthi, Eid — and those dates are lunar. They
// cannot be derived arithmetically and could not be verified from inside this
// repository, so they are NOT in this file. Publishing a guessed festival date
// makes somebody book the wrong week off work, which is worse than publishing
// nothing. They get added when the client confirms them; `festivalsPending`
// drives the honest note on the page until then.
//
// The 2026 equivalent lives in longWeekends2026.js and expires on 3 Jan 2027.

export const FESTIVALS_PENDING_2027 = true;

/**
 * Fixed-date national holidays in 2027, every weekday computed.
 * `leaveDays` is how many days of annual leave turn it into `spanDays` off.
 */
export const FIXED_HOLIDAYS_2027 = [
  {
    id: 'new-year-2027',
    name: "New Year's Day",
    date: '2027-01-01',
    weekday: 'Friday',
    window: '1–3 January 2027',
    windowDays: 'Fri–Sun',
    leaveDays: 0,
    spanDays: 3,
    verdict: 'A clean three-day weekend with no leave at all.',
    idea: 'Enough for Rishikesh, Jaipur, Agra or a Shimla dash if you leave on the Thursday night.',
  },
  {
    id: 'republic-day-2027',
    name: 'Republic Day',
    date: '2027-01-26',
    weekday: 'Tuesday',
    window: '23–26 January 2027',
    windowDays: 'Sat–Tue',
    leaveDays: 1,
    spanDays: 4,
    verdict: 'The best fixed-date break of the year: four days for one day of leave.',
    idea: 'Four days reaches Udaipur, Amritsar, Jim Corbett or the Kumaon lakes comfortably.',
  },
  {
    id: 'independence-day-2027',
    name: 'Independence Day',
    date: '2027-08-15',
    weekday: 'Sunday',
    window: '14–15 August 2027',
    windowDays: 'Sat–Sun',
    leaveDays: 0,
    spanDays: 0,
    verdict: 'Falls on a Sunday — no extra day gained.',
    idea: 'An ordinary weekend. Monsoon anyway, so the hills are a gamble and the plains are humid.',
  },
  {
    id: 'gandhi-jayanti-2027',
    name: 'Gandhi Jayanti',
    date: '2027-10-02',
    weekday: 'Saturday',
    window: '2–3 October 2027',
    windowDays: 'Sat–Sun',
    leaveDays: 0,
    spanDays: 0,
    verdict: 'Falls on a Saturday — no extra day gained.',
    idea: 'A wasted holiday, but early October is the best travelling weather of the year.',
  },
  {
    id: 'christmas-2027',
    name: 'Christmas Day',
    date: '2027-12-25',
    weekday: 'Saturday',
    window: '25–26 December 2027',
    windowDays: 'Sat–Sun',
    leaveDays: 0,
    spanDays: 0,
    verdict: 'Falls on a Saturday — no extra day gained.',
    idea: 'Peak season in the hills regardless; book early if you want snow.',
  },
];

/** The ones that actually produce a break. */
export const USABLE_2027 = FIXED_HOLIDAYS_2027.filter((h) => h.spanDays >= 3);

/** The ones lost to the weekend. */
export const WASTED_2027 = FIXED_HOLIDAYS_2027.filter((h) => h.spanDays === 0);

/** Next upcoming 2027 window, IST-safe. */
export function getNextLongWeekend2027(now = new Date()) {
  const next = USABLE_2027.find(
    (h) => now <= new Date(`${h.date}T23:59:59+05:30`),
  );
  if (!next) return null;
  const startMs = new Date(`${next.date}T00:00:00+05:30`).getTime();
  const daysToGo = Math.max(0, Math.ceil((startMs - now.getTime()) / 86400000));
  return { ...next, daysToGo };
}

export default FIXED_HOLIDAYS_2027;
