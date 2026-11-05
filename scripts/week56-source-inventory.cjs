const fs = require('node:fs');
const { load } = require('./week48-source-loader.cjs');
const dham = load('src/utilis/chardhamYatraData.js');
const tours = load('src/utilis/toursWithGuideData.js');
const best = load('src/utilis/bestTimeToVisitData.js');
const groups = {};
for (const slug of dham.getAllSlugs()) {
  const record = dham.getRouteBySlug(slug);
  const type = record.pageType;
  if (!groups[type]) groups[type] = { count: 0, example: record };
  groups[type].count++;
}
const tourGroups = {};
for (const slug of tours.getAllTourSlugs()) {
  const record = tours.getTourBySlug(slug);
  const type = record.city || record.group || record.tourType || 'other';
  if (!tourGroups[type]) tourGroups[type] = { count: 0, example: record };
  tourGroups[type].count++;
}
const data = { chardham: groups, tours: tourGroups, bestTimeExample: best.getBestTimeData(best.getAllBestTimeSlugs()[0]) };
fs.writeFileSync('docs/week56/source-inventory.json', JSON.stringify(data, null, 2));
console.log(JSON.stringify({ chardham: Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, { count: v.count, keys: Object.keys(v.example) }])),
  tours: Object.fromEntries(Object.entries(tourGroups).map(([k, v]) => [k, { count: v.count, keys: Object.keys(v.example) }])) }, null, 2));
