const assert = require('node:assert/strict');
const fs = require('node:fs');
const { load } = require('./week48-source-loader.cjs');
const { internalLinkDestination } = load('src/lib/seo/internal-link-destination.js');
const { canonicalLink } = load('src/lib/seo/canonical-link.js');
const { canonicalClientHref } = load('src/lib/seo/client-route-exists.js');
const { servedHref } = load('src/lib/seo/route-exists.js');
const map = JSON.parse(fs.readFileSync('src/generated/link-destinations.json', 'utf8'));
for (const [source, target] of Object.entries(map)) {
  assert.equal(internalLinkDestination(source), target);
  assert.equal(canonicalLink(source + '?party=4#fare'), target + '?party=4#fare');
  assert.equal(canonicalClientHref(source), target);
  assert.equal(servedHref(source), target, source);
}
const example = Object.keys(map)[0];
assert.equal(internalLinkDestination('https://www.trivenicabs.in' + example + '?a=1#fare'), map[example] + '?a=1#fare');
assert.equal(internalLinkDestination('https://www.trivenicabs.in.evil.example' + example), 'https://www.trivenicabs.in.evil.example' + example);
assert.equal(internalLinkDestination('#fare'), '#fare');
assert.equal(internalLinkDestination('tel:7668570551'), 'tel:7668570551');
assert.deepEqual(internalLinkDestination({ pathname: example, query: { party: 4 }, hash: 'fare' }), { pathname: map[example], query: { party: 4 }, hash: 'fare' });
const { toursWithGuideData } = load('src/utilis/toursWithGuideData.js');
const { generateTourWithGuideMetadata } = load('src/lib/seo/metadata-factory.js');
const descriptions = new Set();
const GuidedTourPlanning = load('src/components/content/GuidedTourPlanning.jsx').default;
const { guidedTourNotes } = load('src/utilis/week56GuidedTourNotes.js');
let planningCoverage = 0;
for (const record of Object.values(toursWithGuideData)) {
  assert.ok(GuidedTourPlanning({ tour: record }), record.slug);
  planningCoverage++;
  for (const day of record.itinerary) for (const stop of day.stops) {
    assert.doesNotMatch(stop.stop, /(?:monument|historical site) [123]|science \/ art site|top monument/i, record.slug);
    assert.doesNotMatch(stop.detail, /skip.the.line|skip.line|skipping queue/i, record.slug);
  }
  const meta = generateTourWithGuideMetadata({ ...record, monument: record.monuments[0] });
  assert.ok(meta.description.length <= 155, record.slug);
  assert.match(meta.description, /₹[\d,]+/, record.slug);
  assert.ok(!descriptions.has(meta.description), record.slug);
  descriptions.add(meta.description);
}
assert.equal(Object.keys(guidedTourNotes).length, 40);
console.log(`PASS: ${Object.keys(map).length} final link destinations, URL suffix/object handling, ${descriptions.size} distinct priced guided-tour descriptions, ${planningCoverage} guided-tour planning sections.`);
