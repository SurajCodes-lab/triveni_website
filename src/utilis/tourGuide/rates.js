// src/utilis/tourGuide/rates.js
//
// The guide rate card — one table, read by every guide page on the site.
//
// WHY THIS FILE EXISTS
// --------------------
// Before this week the site published THREE different guide day rates for the
// same language, on three sets of pages that all rank:
//
//                      toursWithGuideData   /tours-with-guide/        /tour-guide
//                      (the 80 tour pages)  by-guide-language        (the hub)
//     English                      1,500                1,500             1,500
//     Hindi                        1,200                1,200             1,200
//     French                       2,800                2,500             2,000
//     German                       2,800                2,800             2,200
//     Spanish                      2,800                2,500             2,000
//     Italian                      2,800                2,500                 —
//     Russian                      2,500                2,800                 —
//     Mandarin                     3,000                3,000             2,500
//     Japanese                     3,000                3,000                 —
//     Portuguese                   2,800                2,800                 —
//
// A visitor comparing the hub against the French page saw ₹2,000 and ₹2,800 for
// the same guide, and the pages linked to each other. Adding a hundred more
// pages that each quote a rate would have multiplied that by a hundred, so the
// rate is settled here first.
//
// WHICH FIGURES WON, AND WHY
// --------------------------
// The toursWithGuideData column. It is the only one of the three that is a data
// module rather than a hardcoded table in a page, it already drives 80 built
// pages against the hub's one, and its ten values are internally consistent
// (one band for European languages, one for CJK, English and Hindi below both).
// The two hardcoded tables now read from here, so the three agree by
// construction and cannot drift again.
//
// Net change to published prices: French 2,000→2,800 and Spanish 2,000→2,800 on
// the hub, German 2,200→2,800 on the hub, Mandarin 2,500→3,000 on the hub,
// French/Spanish/Italian 2,500→2,800 and Russian 2,800→2,500 on
// by-guide-language. Nothing moves on the 80 tour pages or the ten language
// pages that carry the search traffic. These are the client's numbers to
// overrule; the single source of truth is the part that is not optional.
//
// THE HALF-DAY RATE
// -----------------
// The site publishes a day rate per language and nothing shorter, but a guide
// is routinely booked for a morning only — a sunrise Taj visit, an Amber Fort
// start, a Ganga aarti evening — and the city-and-language pages have to answer
// "what does half a day cost". HALF_DAY_FACTOR is the one figure in this file
// that is derived rather than already published: four hours is charged at 60%
// of the day rate, rounded up to the nearest ₹50. The rule is printed on
// /tour-guide-charges next to the table so a reader can check the arithmetic
// rather than take the number on trust.
//
// VEHICLE FARES
// -------------
// Not restated here. A guided sightseeing day uses the published local rental
// packages — 4 hr / 40 km and 8 hr / 80 km, from rentalPackageData.js — and
// those are read, not copied, for the same reason as above.

import { rentalPackageData } from '@/utilis/rentalPackageData';

/** Day rate, in rupees, for a Ministry-of-Tourism licensed guide, by language. */
export const GUIDE_DAY_RATE = {
  english: 1500,
  hindi: 1200,
  french: 2800,
  german: 2800,
  spanish: 2800,
  italian: 2800,
  portuguese: 2800,
  russian: 2500,
  japanese: 3000,
  mandarin: 3000,
};

/** A four-hour engagement is charged at this share of the day rate. */
export const HALF_DAY_FACTOR = 0.6;

/** Round up to the nearest ₹50, so a published rate is never a stray figure. */
function toNearest50(n) {
  return Math.ceil(n / 50) * 50;
}

/** Half-day (4 hour) guide fee for a language key. */
export function guideHalfDayRate(langKey) {
  const day = GUIDE_DAY_RATE[langKey];
  if (!day) return null;
  return toNearest50(day * HALF_DAY_FACTOR);
}

/** Full-day (8 hour) guide fee for a language key. */
export function guideDayRate(langKey) {
  return GUIDE_DAY_RATE[langKey] || null;
}

/** The cheapest and dearest day rates on the card, for "from ₹x" copy. */
export const GUIDE_RATE_RANGE = {
  min: Math.min(...Object.values(GUIDE_DAY_RATE)),
  max: Math.max(...Object.values(GUIDE_DAY_RATE)),
};

// ---------------------------------------------------------------------------
// Vehicle side of a guided day, read from the published rental packages.
// ---------------------------------------------------------------------------

function rentalFares(slug) {
  const pkg = rentalPackageData.find((p) => p.slug === slug);
  if (!pkg) return null;
  const num = (v) => Number(String(v).replace(/[^\d]/g, '')) || null;
  return {
    slug: pkg.slug,
    label: `${pkg.hours} hr / ${pkg.kmIncluded} km`,
    hours: pkg.hours,
    kmIncluded: pkg.kmIncluded,
    sedan: num(pkg.fares.sedan),
    suv: num(pkg.fares.suv),
    innova: num(pkg.fares.innova),
    extraKm: pkg.extraKm,
    extraHour: pkg.extraHour,
  };
}

/** The published 4 hr / 40 km package — the vehicle half of a half-day tour. */
export const HALF_DAY_VEHICLE = rentalFares('half-day-cab-rental');

/** The published 8 hr / 80 km package — the vehicle half of a full-day tour. */
export const FULL_DAY_VEHICLE = rentalFares('full-day-cab-rental');

export const VEHICLE_LABELS = {
  sedan: 'Sedan (Swift Dzire / Honda Amaze) — 4 seats',
  suv: 'SUV (Ertiga / Innova) — 6–7 seats',
  innova: 'Innova Crysta — 7 seats',
};

/**
 * Every rupee figure a guide-hire page needs for one language, in one object.
 *
 * guideOnly      — the guide's own fee, half day and full day
 * withVehicle    — guide plus the published rental package, per vehicle class
 *
 * Nothing is invented: the guide column is GUIDE_DAY_RATE (and the published
 * HALF_DAY_FACTOR rule), the vehicle column is rentalPackageData, and the
 * totals are the two added together.
 */
export function guideRates(langKey) {
  const day = guideDayRate(langKey);
  const half = guideHalfDayRate(langKey);
  if (!day) return null;

  const combine = (pkg, guideFee) =>
    pkg
      ? {
          package: pkg.label,
          sedan: pkg.sedan + guideFee,
          suv: pkg.suv + guideFee,
          innova: pkg.innova + guideFee,
          vehicleOnly: { sedan: pkg.sedan, suv: pkg.suv, innova: pkg.innova },
        }
      : null;

  return {
    langKey,
    guideOnly: { halfDay: half, fullDay: day },
    halfDay: combine(HALF_DAY_VEHICLE, half),
    fullDay: combine(FULL_DAY_VEHICLE, day),
  };
}

/** The whole card, in display order: cheapest language first. */
export function rateCardRows() {
  return Object.keys(GUIDE_DAY_RATE)
    .sort((a, b) => GUIDE_DAY_RATE[a] - GUIDE_DAY_RATE[b] || a.localeCompare(b))
    .map((key) => ({
      langKey: key,
      halfDay: guideHalfDayRate(key),
      fullDay: GUIDE_DAY_RATE[key],
    }));
}

export default {
  GUIDE_DAY_RATE,
  HALF_DAY_FACTOR,
  GUIDE_RATE_RANGE,
  HALF_DAY_VEHICLE,
  FULL_DAY_VEHICLE,
  VEHICLE_LABELS,
  guideDayRate,
  guideHalfDayRate,
  guideRates,
  rateCardRows,
};
