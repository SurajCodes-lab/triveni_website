const { load } = require('../week48-source-loader.cjs');
const { travelByCarRoutes } = load('src/utilis/travelByCarData.js');
const { travelByCarFaqs } = load('src/utilis/travelByCarFaqs.js');
const r = travelByCarRoutes['manali-to-delhi'];
console.log('fields:', Object.keys(r).join(', '));
console.log('stages:', (r.roadMap||[]).length, '| tips:', (r.drivingTips||[]).length, '| stops:', (r.foodStops||[]).length, '| pumps:', r.petrolStops, '| warn:', r.seasonalWarnings ? Object.keys(r.seasonalWarnings) : null, '| bestCar:', r.bestCarType);
const d = travelByCarFaqs(r);
console.log('derived count:', d.length);
d.forEach((q,i)=>console.log('  D'+(i+1)+'. '+q.question));
