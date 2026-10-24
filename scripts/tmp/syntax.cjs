const { transformSync } = require('next/dist/build/swc');
const fs = require('fs');
const files = [
  'src/components/seo/AnimatedStatCounter.jsx',
  'src/components/seo/PriceCalculator.jsx',
  'src/components/travel-by-car/TravelByCarClient.jsx',
  'src/components/oneway/OneWayCabRouteClient.jsx',
  'src/components/DynamicTempoRoutes.js',
  'src/components/DynamicBusRoutesClient.js',
  'src/components/TempoCityClient.js',
  'src/components/ChardhamTempoClient.js',
  'src/utilis/parseLeadingNumber.js',
  'src/utilis/tempoFleetRates.js',
  'src/utilis/busFleetRates.js',
];
let bad = 0;
for (const f of files) {
  try {
    transformSync(fs.readFileSync(f, 'utf8'), { filename: f, jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } } }, module: { type: 'commonjs' } });
    console.log('ok   ' + f);
  } catch (e) { bad++; console.log('FAIL ' + f + '\n  ' + String(e.message).split('\n').slice(0, 4).join('\n  ')); }
}
process.exit(bad ? 1 : 0);
