// Regression gates for the three failures already observed in this programme:
// dropping a distance fare, exceeding a budget, or calling a subtotal all-in.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { load } = require('./week48-source-loader.cjs');
const seo = load('src/lib/seo/serp-ctr.js');
const distance = load('src/utilis/distanceData.js');
const costs = load('src/utilis/corridorTripCostData.js');
const { deriveTripCostAnswer } = load('src/utilis/directAnswers.js');
const { buildGuideMetadata } = load('src/lib/seo/guide-schema.js');
const { buildGTMetadata } = load('src/components/tours/goldenTrianglePageBuilder.js');
const { buildEventVehicleMetadata } = load('src/components/events/eventVehicleBuilder.js');
for (let length = 150; length < 400; length++) {
  const text = ('Accurate journey detail with fares and exclusions. ').repeat(10).slice(0, length);
  assert.ok(seo.tightenDescription(text).length <= 155);
}
for (const slug of distance.getAllDistanceRouteSlugs()) {
  const route = distance.getDistanceRoute(slug);
  const meta = seo.buildDistanceMeta(route, slug);
  assert.ok(meta.description.length <= 155, slug);
  assert.match(meta.description, /(?:sedan|cab|fare).*?₹/i, slug);
  assert.ok(meta.title.length <= 60, slug);
}
for (const slug of costs.getAllCorridorTripCostSlugs()) {
  const record = costs.getCorridorTripCost(slug);
  const answer = deriveTripCostAnswer(record);
  assert.ok(answer && answer.facts.length >= 2, slug);
  assert.doesNotMatch(answer.lead, /all in|all-inclusive/i, slug);
  assert.match(answer.lead, /parking/i, slug);
  if (record.toll.estimate) assert.match(answer.lead, /planning estimate/i, slug);
}
const example = buildGuideMetadata({ path: '/example', title: 'Example', metaDescription: 'Useful route-specific facts and fare information. '.repeat(10), publishedOn: '2026-11-04' });
assert.ok(example.description.length <= 155);
assert.ok(buildGTMetadata('golden-triangle-tour-from-chandigarh').description.length <= 155);
for (const slug of ['luxury-bus-for-events', 'luxury-car-for-events', 'tempo-traveller-for-events']) {
  assert.ok(buildEventVehicleMetadata(slug).description.length <= 155, slug);
}
const censusPath = process.argv[2];
if (censusPath) {
  const census = JSON.parse(fs.readFileSync(censusPath, 'utf8'));
  assert.equal(census.buildId, fs.readFileSync('.next/BUILD_ID', 'utf8').trim());
  assert.equal(census.summary.descriptionsOver155, 0);
  assert.equal(census.summary.titlesOver60, 0);
  assert.equal(census.summary.distanceFareMissing.length, 0);
  assert.equal(census.summary.unknownSelectors.length, 0);
}
console.log(`PASS: ${distance.getAllDistanceRouteSlugs().length} distance snippets; ${costs.getAllCorridorTripCostSlugs().length} trip-cost answers; boundary and shared-factory regressions${censusPath ? '; full rendered budget gates' : ''}.`);
