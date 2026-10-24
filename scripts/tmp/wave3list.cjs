const { load } = require('../week48-source-loader.cjs');
const fs = require('fs');
const { travelByCarWave3 } = load('src/utilis/travelByCarWave3.js');
const slugs = Object.keys(travelByCarWave3((x)=>x));
fs.writeFileSync('scripts/tmp/wave3.txt', slugs.join('\n'));
console.log('wave3 slugs written:', slugs.length);
const urls = slugs.map(s=>`https://www.trivenicabs.in/travel-by-car/${s}`);
fs.writeFileSync('D:/Desktop/triveni_next/2.0/week54/week54-new-urls.txt', urls.join('\n')+'\n');
console.log('URL list written to week54-new-urls.txt');
