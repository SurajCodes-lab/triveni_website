const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { generateLongTailFaqs } = load('src/utilis/longTailFaqGenerator.js');
const pick = ['delhi-to-manali','agra-to-jaipur','varanasi-to-ayodhya','amritsar-to-dharamshala','delhi-to-meerut'];
const sets = {};
for (const slug of pick) {
  const r = travelByCarRoutes[slug];
  const f = generateLongTailFaqs({
    mode: 'travel-by-car', origin: r.origin, destination: r.destination,
    distanceKm: r.totalDistance, durationText: r.drivingTime,
    sedanFare: r.cabFares?.sedan, suvFare: r.cabFares?.suv, tempoFare: r.cabFares?.tempo,
    roadMap: r.roadMap, foodStops: r.foodStops, petrolStops: r.petrolStops,
    seasonalWarnings: r.seasonalWarnings, bestCarType: r.bestCarType,
  });
  sets[slug] = f;
  console.log(`\n=== ${slug}  (${f.length} questions)`);
  f.forEach((q,i) => console.log(`  ${i+1}. ${q.question}`));
}
console.log('\n--- first answer, delhi-to-manali ---');
console.log(sets['delhi-to-manali'][0].answer);
console.log('\n--- first answer, agra-to-jaipur ---');
console.log(sets['agra-to-jaipur'][0].answer);
