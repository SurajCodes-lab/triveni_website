const { load } = require('../week48-source-loader.cjs');
const { parseLeadingNumber } = load('src/utilis/parseLeadingNumber.js');
const cases = ["12-13 hours","5-6 hours","1,500-2,000 km (full circuit)","25-40 km","233 km","18-20 hours (2-day journey)","20-30 min","1-1.5 hours","about 3.5 hrs","",null,undefined,"on request",250,"1,600 km"];
for (const c of cases) console.log(JSON.stringify(c), '->', parseLeadingNumber(c));
