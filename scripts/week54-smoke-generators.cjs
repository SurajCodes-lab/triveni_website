/**
 * Week 54: call every content generator over every record, before building.
 *
 * WHY THIS AND NOT A STATIC CHECK
 * -------------------------------
 * uniqueIntroGenerator.js lost its `articleFor` import to a bad guard — the
 * explanatory comment named the module, and the guard skipped the import
 * because the name "already appeared in the source". `articleFor` became an
 * undefined reference inside a template literal, which is valid syntax, so SWC
 * parsed it happily and the module loader imported it happily. It only threw
 * when one of six randomly-selected openers actually ran.
 *
 * It surfaced as a production build failing fifteen minutes in:
 *
 *     Export encountered an error on /travel-by-car/[route]/page:
 *     /travel-by-car/dalhousie-to-delhi
 *
 * with a minified stack naming no file of ours. The same guard pattern had
 * already failed once this week on tempoFleetRates.
 *
 * A static analyser was tried first and abandoned: a regex scope parser
 * reported 10,634 unresolved identifiers across 273 files, almost all false
 * positives from destructuring and object keys. Whether a name is defined at
 * runtime is not a syntax question, so parsing was never going to answer it.
 *
 * EXECUTING the generators does answer it, in seconds — every record, every
 * branch that depends on a record's shape, with a real stack.
 *
 * Run before any build that touched a generator.
 */
const { load } = require('./week48-source-loader.cjs');

let checks = 0;
let failures = 0;

function fail(what, err) {
  failures++;
  console.log('');
  console.log('FAIL  ' + what);
  console.log('      ' + (err && err.message ? err.message : String(err)));
  const stack = String((err && err.stack) || '').split('\n').slice(1, 5);
  for (const line of stack) if (line.indexOf('src') !== -1) console.log('      ' + line.trim());
}

function run(what, fn) {
  try {
    fn();
    checks++;
  } catch (e) {
    fail(what, e);
  }
}

/* ── driving guides: both FAQ generators, the intro, terrain — all 265 ───── */
try {
  const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
  const { travelByCarFaqs } = load('src/utilis/travelByCarFaqs.js');
  const { generateLongTailFaqs } = load('src/utilis/longTailFaqGenerator.js');
  const { generateUniqueIntro } = load('src/utilis/uniqueIntroGenerator.js');
  const { routeClimbs } = load('src/utilis/routeTerrain.js');

  const entries = Object.entries(travelByCarRoutes);
  console.log('travel-by-car: ' + entries.length + ' records');

  for (const pair of entries) {
    const slug = pair[0];
    const r = pair[1];

    run('travelByCarFaqs(' + slug + ')', function () {
      const f = travelByCarFaqs(r);
      if (!Array.isArray(f)) throw new Error('did not return an array');
      for (const q of f) {
        if (!q.question || !q.answer) throw new Error('empty question or answer');
        if (/undefined|NaN|\[object/.test(q.question + ' ' + q.answer)) {
          throw new Error('placeholder leaked into text');
        }
      }
    });

    run('generateUniqueIntro(' + slug + ')', function () {
      const s = generateUniqueIntro({
        origin: r.origin,
        destination: r.destination,
        distance: r.totalDistance + ' km',
        time: r.drivingTime,
        highway: r.highway,
        attractions: [],
        vehicleType: r.bestCarType,
        slug: slug,
      });
      if (!s || typeof s !== 'string') throw new Error('empty intro');
      if (/undefined|NaN/.test(s)) throw new Error('placeholder leaked into intro');
    });

    run('routeClimbs(' + slug + ')', function () {
      routeClimbs(r.roadMap, [r.highway, r.roadCondition, r.bestTime, r.localTip]
        .concat(r.routeNotes || [])
        .concat([r.description]));
    });

    run('longTail travel-by-car(' + slug + ')', function () {
      const f = generateLongTailFaqs({
        mode: 'travel-by-car',
        origin: r.origin,
        destination: r.destination,
        distanceKm: r.totalDistance,
        durationText: r.drivingTime,
        sedanFare: r.cabFares && r.cabFares.sedan,
        suvFare: r.cabFares && r.cabFares.suv,
        tempoFare: r.cabFares && r.cabFares.tempo,
        highway: r.highway,
        roadMap: r.roadMap,
        foodStops: r.foodStops,
        petrolStops: r.petrolStops,
        seasonalWarnings: r.seasonalWarnings,
        bestCarType: r.bestCarType,
      });
      for (const q of f) {
        if (typeof q.answer !== 'string') throw new Error('answer is not a string');
      }
    });
  }
} catch (e) {
  fail('loading travel-by-car modules', e);
}

/* ── taxi fare: 18 cities ────────────────────────────────────────────────── */
try {
  const m = load('src/utilis/taxiFareData.js');
  const slugs = m.getAllTaxiFareSlugs();
  console.log('taxi-fare: ' + slugs.length + ' cities');
  for (const s of slugs) {
    run('getTaxiFareCity(' + s + ')', function () {
      const d = m.getTaxiFareCity(s);
      if (!d || !Array.isArray(d.faqs) || !d.faqs.length) throw new Error('no faqs');
      for (const f of d.faqs) {
        if (!f.question || !f.answer) throw new Error('empty question or answer');
        if (/undefined|NaN|\ba [AEIOU][a-z]/.test(f.question + ' ' + f.answer)) {
          throw new Error('placeholder or wrong article: ' + f.question);
        }
      }
    });
  }
} catch (e) {
  fail('loading taxi-fare modules', e);
}

/* ── tempo and bus: the long-tail generator with their own route facts ───── */
try {
  const { generateLongTailFaqs } = load('src/utilis/longTailFaqGenerator.js');

  const t = load('src/utilis/tempoTravellerData.js');
  const rd = t.routeDescriptions || {};
  const tk = Object.keys(rd);
  console.log('tempo routeDescriptions: ' + tk.length);
  for (const k of tk) {
    const d = rd[k];
    run('longTail tempo(' + k + ')', function () {
      generateLongTailFaqs({
        mode: 'tempo',
        origin: k.split('-to-')[0],
        destination: k.split('-to-')[1] || '',
        distanceKm: parseInt(d.distance, 10),
        durationText: d.travelTime,
        bestTime: d.bestSeason,
        localTip: d.highlights,
        roadCondition: d.roadConditions,
        namedStops: d.stops || [],
        routeNotes: d.highlights ? [d.highlights] : [],
      });
    });
  }

  const b = load('src/utilis/busRoutesData.js');
  const bd = b.busRouteDescriptions || {};
  const bk = Object.keys(bd);
  console.log('bus routeDescriptions: ' + bk.length);
  for (const k of bk) {
    const d = bd[k];
    run('longTail bus(' + k + ')', function () {
      generateLongTailFaqs({
        mode: 'bus',
        origin: k.split('-to-')[0],
        destination: k.split('-to-')[1] || '',
        distanceKm: parseInt(d.distance, 10),
        durationText: d.travelTime,
        bestTime: d.bestSeason,
        localTip: d.travelTips,
        roadCondition: d.busTypes,
        namedStops: d.stops || [],
        routeNotes: d.highlights ? [d.highlights] : [],
      });
    });
  }
} catch (e) {
  fail('loading tempo/bus modules', e);
}

/* ── cab-service cities: 28 ───────────────────────────────────────────────── */
try {
  const m = load('src/utilis/cabServiceCityData.js');
  const slugs = m.getAllCabServiceSlugs();
  console.log('cab-service: ' + slugs.length + ' cities');
  for (const s of slugs) {
    run('getCabServiceCity(' + s + ')', function () {
      const d = m.getCabServiceCity(s);
      if (!d || !Array.isArray(d.faqs) || !d.faqs.length) throw new Error('no faqs');
      for (const f of d.faqs) {
        if (!f.question || !f.answer) throw new Error('empty question or answer');
        const t = f.question + ' ' + f.answer;
        if (/undefined|NaN|\[object/.test(t)) throw new Error('placeholder leaked: ' + f.question);
        if (/a [AEIOU][a-z]|a SUV|for suv/.test(t)) throw new Error('wrong article or casing: ' + t.slice(0, 80));
      }
    });
  }
} catch (e) {
  fail('loading cab-service modules', e);
}

/* ── tours with guide: 80 ─────────────────────────────────────────────────── */
try {
  const d = load('src/utilis/toursWithGuideData.js');
  const e2 = load('src/utilis/toursWithGuideEnrichment.js');
  const slugs = d.getAllTourSlugs();
  console.log('tours-with-guide: ' + slugs.length + ' tours');
  for (const s of slugs) {
    run('getFaqs(' + s + ')', function () {
      const f = e2.getFaqs(d.getTourBySlug(s));
      if (!Array.isArray(f) || f.length < 8) throw new Error('only ' + (f || []).length + ' questions');
      for (const q of f) {
        if (!q.q || !q.a) throw new Error('empty q or a');
        if (/undefined|NaN|\[object|\.\./.test(q.q + ' ' + q.a)) throw new Error('placeholder or double stop: ' + q.q);
      }
    });
  }
} catch (e) {
  fail('loading tours-with-guide modules', e);
}

/* ── bus vs cab: 20 routes ────────────────────────────────────────────────── */
try {
  const m = load('src/utilis/busVsCabData.js');
  const slugs = m.getAllBusVsCabSlugs();
  console.log('bus-vs-cab: ' + slugs.length + ' routes');
  for (const s of slugs) {
    run('getBusVsCabRoute(' + s + ')', function () {
      const r = m.getBusVsCabRoute(s);
      if (!r || !Array.isArray(r.faqs) || r.faqs.length < 5) throw new Error('only ' + ((r && r.faqs) || []).length + ' faqs');
      for (const f of r.faqs) {
        if (!f.question || !f.answer) throw new Error('empty question or answer');
        const t = f.question + ' ' + f.answer;
        if (/undefined|NaN|\[object|₹null/.test(t)) throw new Error('placeholder leaked: ' + f.question);
      }
    });
  }
} catch (e) {
  fail('loading bus-vs-cab modules', e);
}

/* ── vehicle hire routes: 105 ─────────────────────────────────────────────── */
try {
  const m = load('src/utilis/vehicleRouteHireData.js');
  const es = m.getAllVehicleRouteEntries();
  console.log('vehicle-hire: ' + es.length + ' entries');
  for (const e of es) {
    run('getVehicleHireRoute(' + e.vehicleType + '/' + e.routeSlug + ')', function () {
      const r = m.getVehicleHireRoute(e.vehicleType, e.routeSlug);
      if (!r || !Array.isArray(r.faqs) || r.faqs.length < 5) throw new Error('only ' + ((r && r.faqs) || []).length + ' faqs');
      for (const f of r.faqs) {
        if (!f.question || !f.answer) throw new Error('empty question or answer');
        if (/undefined|NaN|\[object|₹null/.test(f.question + ' ' + f.answer)) throw new Error('placeholder: ' + f.question);
      }
    });
  }
} catch (e) {
  fail('loading vehicle-hire modules', e);
}

/* ── corporate combos: 126 ────────────────────────────────────────────────── */
try {
  const c = load('src/utilis/corporateComboData.js');
  const loc = load('src/utilis/corporateCityLocal.js');
  const g = load('src/utilis/corporateComboFaqs.js');
  const params = c.getCorporateComboParams();
  console.log('corporate combos: ' + params.length);
  for (const p of params) {
    run('corporateComboFaqs(' + p.city + '/' + p.sub + ')', function () {
      const combo = c.getCorporateCombo(p.city, p.sub);
      if (!combo) throw new Error('no combo');
      const f = g.corporateComboFaqs(combo.city, combo.item, loc.getCorporateCityLocal(p.city), combo.kind);
      if (!Array.isArray(f) || f.length < 4) throw new Error('only ' + (f || []).length + ' questions');
      for (const q of f) {
        if (!q.question || !q.answer) throw new Error('empty question or answer');
        if (/undefined|NaN|\[object/.test(q.question + ' ' + q.answer)) throw new Error('placeholder: ' + q.question);
      }
    });
  }
} catch (e) {
  fail('loading corporate combo modules', e);
}

/* ── round trips: 79 routes ───────────────────────────────────────────────── */
try {
  const m = load('src/utilis/roundTripData.js');
  const slugs = m.getAllRoundTripSlugs();
  console.log('round-trip: ' + slugs.length + ' routes');
  for (const s of slugs) {
    run('getRoundTripRoute(' + s + ')', function () {
      const r = m.getRoundTripRoute(s);
      if (!r || !Array.isArray(r.faqs) || r.faqs.length < 5) throw new Error('only ' + ((r && r.faqs) || []).length + ' faqs');
      for (const f of r.faqs) {
        if (!f.question || !f.answer) throw new Error('empty question or answer');
        const t = f.question + ' ' + f.answer;
        if (/undefined|NaN|\[object|₹null|Day :/.test(t)) throw new Error('placeholder: ' + f.question);
      }
    });
  }
} catch (e) {
  fail('loading round-trip modules', e);
}

/* ── shared helpers several families now depend on ───────────────────────── */
try {
  const { articleFor } = load('src/utilis/indefiniteArticle.js');
  run('articleFor', function () {
    const cases = [['Agra', 'an'], ['Udaipur', 'an'], ['Delhi', 'a'], ['Universal', 'a'], ['hour', 'an']];
    for (const c of cases) {
      if (articleFor(c[0]) !== c[1]) {
        throw new Error('articleFor("' + c[0] + '") gave "' + articleFor(c[0]) + '", expected "' + c[1] + '"');
      }
    }
  });

  const { parseLeadingNumber } = load('src/utilis/parseLeadingNumber.js');
  run('parseLeadingNumber', function () {
    if (parseLeadingNumber('12-13 hours') !== 12) throw new Error('range parse wrong');
    if (parseLeadingNumber('1,500-2,000 km') !== 1500) throw new Error('separator parse wrong');
    if (parseLeadingNumber('on request') !== null) throw new Error('should be null');
  });

  const { cancellationAnswer } = load('src/lib/seo/cancellation-policy.js');
  run('cancellationAnswer', function () {
    const s = cancellationAnswer('a booking');
    if (!/72 hours/.test(s)) throw new Error('published policy text missing');
  });

  const tfr = load('src/utilis/tempoFleetRates.js');
  run('tempoFleetRates', function () {
    if (tfr.tempoRateFor(12) !== 23) throw new Error('12-seater should read 23 from the fleet table');
    if (!tfr.tempoCalculatorVehicles().length) throw new Error('no calculator rows');
  });

  const bfr = load('src/utilis/busFleetRates.js');
  run('busFleetRates', function () {
    if (!bfr.busCalculatorVehicles().length) throw new Error('no coach rows');
  });

  const tbc = load('src/utilis/travelByCarData.js');
  run('canonicalTravelByCarSlug', function () {
    if (tbc.canonicalTravelByCarSlug('delhi-to-jim-corbett') !== 'delhi-to-corbett') {
      throw new Error('duplicate canonical not resolving');
    }
    if (tbc.canonicalTravelByCarSlug('agra-to-lucknow') !== 'agra-to-lucknow') {
      throw new Error('a non-duplicate should canonical to itself');
    }
  });
} catch (e) {
  fail('loading shared helpers', e);
}

console.log('');
console.log(checks + ' calls succeeded, ' + failures + ' failed.');
if (failures) {
  console.log('Fix these before building — each is a page that will fail to export.');
  process.exit(1);
}
console.log('All generators execute cleanly over every record.');
