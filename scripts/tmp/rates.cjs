const { load } = require('../week48-source-loader.cjs');
const { TEMPO_PER_KM, tempoCalculatorVehicles } = load('src/utilis/tempoFleetRates.js');
const { BUS_RATES, busCalculatorVehicles } = load('src/utilis/busFleetRates.js');
console.log('TEMPO_PER_KM', TEMPO_PER_KM);
console.log('tempo calc  ', tempoCalculatorVehicles());
console.log('BUS_RATES   ', BUS_RATES.map(b => `${b.seats}:${b.fromRatePerKm}`).join(' '));
console.log('bus calc    ', busCalculatorVehicles());
