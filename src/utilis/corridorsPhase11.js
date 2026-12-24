// Fifty-five root corridor pages (new-pages list, phase 11, 23 December 2026):
// fifty journeys that had no page in any family and five reverse legs whose
// opposite direction already had one. They are rows for cityRoutesData.js,
// merged into the recorded corridor dataset below it, so the root corridor
// template, the city hub, the sitemap and every resolver read them like the
// rows that were always there.
//
// DISTANCES. The stream's rule is that no distance is invented. Each row
// carries where its figure comes from:
//   site      the site already records it (a corridor row, an airport route, a
//             places page, a guide); the figure is the site's own.
//   sources   the site held nothing, or held two figures that disagree, and
//             the figure is the one independent public distance sources agree
//             on within a few kilometres (searched 23 December 2026); where the
//             site's own guide carried a figure its own corridors contradict,
//             the sourced figure is used and the guide is noted for correction.
//   reverse   the forward direction's recorded distance.
// The drive times are the sources' approximations, given as ranges.
//
// PRICES. The car rows are recomputed by normalizeCityRoutePrices() from the
// distance; the group rows are built here from the issued cards at module load
// (the group card both ways with the daily minimum applied once, the bus card
// the same), so nothing below is a typed figure.
import { fareFor, rupees, OUTSTATION_MIN_KM } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { BUS_RATES } from './busFleetRates';

const bothWays = (km, perKm) => Math.max(km * 2, OUTSTATION_MIN_KM) * perKm;
const TEMPO = [[12, '12 Seater Tempo'], [16, '16 Seater Tempo'], [17, '17 Seater Tempo'], [20, '20 Seater Tempo'], [26, '26 Seater Maharaja']];
const BUS_LABEL = { 22: '22 Seater Mini Bus', 25: '25 Seater Mini Bus', 27: '27 Seater Coach', 35: '35 Seater Coach', 41: '41 Seater Bus', 45: '45 Seater Luxury Bus', 49: '49 Seater Bus', 52: '52 Seater Bus', 56: '56 Seater Volvo Bus' };
export function prices(km) {
  const car = (v) => rupees(fareFor(km, v).amount);
  const rt = (v) => rupees(fareFor(km, v).amount * 2);
  return [
    { vehicle: 'Sedan', price: car('sedan'), roundTrip: rt('sedan') },
    { vehicle: 'SUV Ertiga', price: car('ertiga'), roundTrip: rt('ertiga'), capacity: '6 guests' },
    { vehicle: 'SUV Innova', price: car('innova'), roundTrip: rt('innova'), capacity: '7 guests' },
    ...TEMPO.map(([seats, vehicle]) => { const p = rupees(bothWays(km, rateFrom('deluxe', seats))); return { vehicle, price: p, roundTrip: p, capacity: `${seats} guests` }; }),
    ...BUS_RATES.map((b) => { const p = rupees(bothWays(km, b.fromRatePerKm)); return { vehicle: BUS_LABEL[b.seats] || `${b.seats} Seater Bus`, price: p, roundTrip: p, capacity: `${b.seats} guests` }; }),
  ];
}

// [origin city key, destination, km, time, basis, description, tags, highlights?, stops?]
const ROWS = [
  // --- Agra
  ['Agra', 'Etawah', 130, '2-2.5 hours', 'sources', 'Etawah on the Agra–Lucknow Expressway, with the lion safari park outside the town; a short run from Agra on the expressway.', ['Agra–Lucknow Expressway', 'Lion safari'], 'Via the Agra–Lucknow Expressway'],
  ['Agra', 'Orchha', 230, '4-5 hours', 'sources', 'Orchha on the Betwa, the Bundela capital of palaces, cenotaphs and the Ram Raja temple, reached from Agra through Gwalior and Jhansi.', ['Bundela palaces', 'Via Gwalior and Jhansi'], 'Via Gwalior and Jhansi on NH-44', ['Gwalior', 'Jhansi']],
  // --- Amritsar
  ['Amritsar', 'Anandpur Sahib', 185, '3-3.5 hours', 'sources', 'Anandpur Sahib, where the Khalsa was founded: Takht Sri Kesgarh Sahib and the Virasat-e-Khalsa museum, in the Shivalik foothills.', ['Takht Kesgarh Sahib', 'Virasat-e-Khalsa'], 'Via Jalandhar and Nawanshahr', ['Jalandhar', 'Nawanshahr']],
  ['Amritsar', 'Chintpurni', 160, '3-3.5 hours', 'sources', 'Chintpurni, the Shakti Peeth in Una district on the Nau Devi circuit, reached from Amritsar through Hoshiarpur and Talwara.', ['Shakti Peeth', 'Nau Devi circuit'], 'Via Hoshiarpur and Talwara', ['Hoshiarpur', 'Talwara']],
  ['Amritsar', 'Jammu', 210, '3-4 hours', 'sources', 'Jammu, the winter capital and the road-head for Katra and the Kashmir valley, up NH-44 from Amritsar through Pathankot.', ['Gateway to Katra', 'NH-44'], 'Via Pathankot on NH-44', ['Pathankot', 'Kathua']],
  ['Amritsar', 'Ludhiana', 140, '2.5-3 hours', 'sources', 'Ludhiana, the industrial capital of Punjab, down the Grand Trunk Road from Amritsar through Jalandhar and Phagwara.', ['Grand Trunk Road', 'Business travel'], 'Via Jalandhar and Phagwara on NH-44', ['Jalandhar', 'Phagwara']],
  ['Amritsar', 'Pathankot', 110, '2-2.5 hours', 'site', 'Pathankot, the junction town where the plains end and the roads to Dalhousie, Dharamshala and Jammu begin.', ['Gateway to the hills', 'Batala road'], 'Via Batala and Gurdaspur', ['Batala', 'Gurdaspur']],
  ['Amritsar', 'Patiala', 235, '4-4.5 hours', 'sources', 'Patiala, the royal city of Qila Mubarak, the Sheesh Mahal and the Baradari gardens, south-east of Amritsar past Ludhiana.', ['Qila Mubarak', 'Royal Punjab'], 'Via Ludhiana', ['Jalandhar', 'Ludhiana']],
  ['Amritsar', 'Vaishno Devi', 230, '4-5 hours', 'site', 'Katra, the base for the Vaishno Devi yatra, from Amritsar up NH-44 through Pathankot and Jammu; the car drops at the yatra base.', ['Vaishno Devi yatra', 'Katra base'], 'Via Pathankot and Jammu on NH-44', ['Pathankot', 'Jammu']],
  // --- Bikaner
  ['Bikaner', 'Mandawa', 190, '3-4 hours', 'sources', 'Mandawa, the painted havelis of Shekhawati, east of Bikaner across the desert belt through Fatehpur.', ['Shekhawati havelis', 'Painted town'], 'Via Fatehpur, Shekhawati', ['Fatehpur']],
  // --- Chandigarh
  ['Chandigarh', 'Bir Billing', 270, '5-6 hours', 'site', 'Bir Billing in the Kangra valley, the paragliding site and the Tibetan colony, reached from Chandigarh through Mandi and Joginder Nagar.', ['Paragliding', 'Kangra valley'], 'Via Mandi and Joginder Nagar', ['Mandi', 'Joginder Nagar']],
  ['Chandigarh', 'Kufri', 130, '3.5-4.5 hours', 'site', 'Kufri, the hill resort beyond Shimla on the Narkanda road, with the Himalayan Nature Park and Mahasu Peak; the drive is the Shimla road and a little more.', ['Beyond Shimla', 'Snow in winter'], 'Via Kalka and Shimla', ['Kalka', 'Solan', 'Shimla']],
  // --- Dehradun
  ['Dehradun', 'Auli', 275, '8-9 hours', 'site', 'Auli, the ski slopes above Joshimath, up the Alaknanda on the Badrinath road from Dehradun through Rishikesh and Rudraprayag.', ['Ski slopes', 'Badrinath road'], 'Via Rishikesh, Devprayag and Rudraprayag', ['Rishikesh', 'Devprayag', 'Rudraprayag', 'Joshimath']],
  ['Dehradun', 'Chopta', 230, '7-8 hours', 'site', 'Chopta, the meadow below Tungnath, up through Devprayag and Rudraprayag from Dehradun; the car waits at Chopta while you walk to the temple.', ['Tungnath trek base', 'Garhwal meadows'], 'Via Rishikesh, Devprayag and Rudraprayag', ['Rishikesh', 'Devprayag', 'Rudraprayag', 'Ukhimath']],
  // --- Delhi
  ['Delhi', 'Sariska', 200, '3.5-4.5 hours', 'site', 'Sariska Tiger Reserve in the Aravallis, the closest tiger reserve to Delhi, down NH-48 and through Alwar.', ['Tiger reserve', 'Via Alwar'], 'Via Gurgaon and Alwar on NH-48 and NH-248A', ['Gurgaon', 'Alwar']],
  // --- Gurgaon
  ['Gurgaon', 'Alwar', 130, '2.5-3 hours', 'sources', 'Alwar, the Bala Quila, the City Palace and Siliserh Lake, the first Rajasthan town down NH-48 from Gurgaon.', ['Bala Quila', 'Sariska nearby'], 'Via NH-48 and NH-248A', ['Dharuhera', 'Bhiwadi']],
  // --- Haridwar
  ['Haridwar', 'Lansdowne', 105, '2.5-3 hours', 'sources', 'Lansdowne, the quiet cantonment hill station above Kotdwar, reached from Haridwar through Najibabad and Kotdwar.', ['Cantonment hill station', 'Via Kotdwar'], 'Via Najibabad and Kotdwar', ['Najibabad', 'Kotdwar']],
  // --- Jaipur
  ['Jaipur', 'Alwar', 150, '3-3.5 hours', 'sources', 'Alwar from Jaipur up NH-48 through Shahpura and Kotputli: the Bala Quila, the City Palace museum and the road on to Sariska.', ['Bala Quila', 'Sariska nearby'], 'Via Shahpura and Kotputli on NH-48', ['Shahpura', 'Kotputli']],
  ['Jaipur', 'Bundi', 210, '4-4.5 hours', 'site', 'Bundi, the painted palace, the stepwells and the Taragarh fort, south of Jaipur through Tonk.', ['Stepwells', 'Garh Palace'], 'Via Tonk and Deoli', ['Tonk', 'Deoli']],
  ['Jaipur', 'Chittorgarh', 310, '5-5.5 hours', 'sources', 'Chittorgarh, the largest fort in India, with the Vijay Stambh and the Padmini palace, south-west of Jaipur past Bhilwara.', ['Chittorgarh Fort', 'Mewar history'], 'Via Kishangarh and Bhilwara', ['Kishangarh', 'Bhilwara']],
  ['Jaipur', 'Mandawa', 170, '3.5-4 hours', 'site', 'Mandawa, the open-air gallery of Shekhawati havelis, north of Jaipur through Sikar.', ['Shekhawati havelis', 'Fresco town'], 'Via Sikar on NH-52', ['Chomu', 'Sikar']],
  ['Jaipur', 'Neemrana', 150, '2.5-3 hours', 'sources', 'Neemrana, the fort-palace hotel on the Delhi road, from Jaipur up NH-48 through Kotputli and Behror.', ['Neemrana Fort Palace', 'On the Delhi road'], 'Via Kotputli and Behror on NH-48', ['Shahpura', 'Kotputli', 'Behror']],
  // --- Jim Corbett
  ['Jim Corbett', 'Ranikhet', 95, '2.5-3 hours', 'sources', 'Ranikhet, the cantonment town with the Jhula Devi temple and the golf course, up from Ramnagar on the Corbett side of Kumaon.', ['Kumaon cantonment', 'Jhula Devi temple'], 'Via Ramnagar and Bhikiyasain', ['Ramnagar', 'Mohan']],
  // --- Lucknow
  ['Lucknow', 'Chitrakoot', 230, '5-5.5 hours', 'sources', 'Chitrakoot, the ghats on the Mandakini and the Kamadgiri parikrama of the Ramayana, south of Lucknow through Raebareli.', ['Ramayana circuit', 'Kamadgiri parikrama'], 'Via Raebareli and Fatehpur', ['Raebareli', 'Fatehpur']],
  ['Lucknow', 'Dudhwa', 230, '5 hours', 'site', 'Dudhwa National Park on the Nepal border, the tiger, rhino and swamp-deer reserve north of Lucknow through Sitapur and Lakhimpur.', ['Tiger reserve', 'Terai forest'], 'Via Sitapur and Lakhimpur Kheri', ['Sitapur', 'Lakhimpur Kheri', 'Palia']],
  ['Lucknow', 'Fatehpur Sikri', 370, '5.5-6.5 hours', 'sources', 'Fatehpur Sikri, the Mughal capital of the Buland Darwaza, beyond Agra on the Agra–Lucknow Expressway.', ['Mughal capital', 'Buland Darwaza'], 'Via the Agra–Lucknow Expressway and Agra', ['Agra']],
  ['Lucknow', 'Jhansi', 290, '5 hours', 'site', 'Jhansi, the fort of Rani Lakshmibai and the gateway to Orchha and Khajuraho, south-west of Lucknow through Kanpur.', ['Jhansi Fort', 'Gateway to Orchha'], 'Via Kanpur and Orai', ['Kanpur', 'Orai']],
  ['Lucknow', 'Mathura', 390, '5.5-6.5 hours', 'sources', 'Mathura, the Krishna Janmabhoomi and the Yamuna ghats, west of Lucknow on the Agra–Lucknow Expressway and the Yamuna Expressway.', ['Krishna Janmabhoomi', 'Braj'], 'Via the Agra–Lucknow and Yamuna Expressways', ['Agra']],
  ['Lucknow', 'Sarnath', 310, '5-6 hours', 'site', 'Sarnath, where the Buddha preached his first sermon, outside Varanasi on the Purvanchal Expressway from Lucknow.', ['Buddhist circuit', 'Dhamek Stupa'], 'Via the Purvanchal Expressway', ['Sultanpur', 'Jaunpur']],
  ['Lucknow', 'Sultanpur', 140, '3 hours', 'site', 'Sultanpur on the Gomti, the historic town on the Varanasi road east of Lucknow, and the halt for Ayodhya and Varanasi journeys.', ['Gomti town', 'On the Varanasi road'], 'Via the Purvanchal Expressway or NH-731', ['Haidergarh']],
  // --- Mathura
  ['Mathura', 'Gwalior', 175, '3-4 hours', 'site', 'Gwalior, the hill fort, the Jai Vilas palace and the Tansen tomb, south of Mathura past Agra and Dholpur on NH-44.', ['Gwalior Fort', 'Via Agra'], 'Via Agra and Dholpur on NH-44', ['Agra', 'Dholpur']],
  ['Mathura', 'Lucknow', 390, '5.5-6.5 hours', 'sources', 'Lucknow, the Nawabi capital, east of Mathura on the Yamuna and Agra–Lucknow Expressways.', ['Nawabi Lucknow', 'Expressway drive'], 'Via the Yamuna and Agra–Lucknow Expressways', ['Agra', 'Etawah']],
  ['Mathura', 'Noida', 165, '2-3 hours', 'site', 'Noida from Mathura up the Yamuna Expressway; the return leg of the Braj day for the NCR.', ['Yamuna Expressway', 'NCR drop'], 'Via the Yamuna Expressway', ['Jewar']],
  // --- Meerut
  ['Meerut', 'Jaipur', 370, '6-7 hours', 'sources', 'Jaipur from Meerut through the NCR and down NH-48; the Pink City in a day and a half.', ['Pink City', 'Via Delhi NCR'], 'Via the Delhi–Meerut Expressway and NH-48', ['Ghaziabad', 'Gurgaon', 'Neemrana']],
  // --- Noida
  ['Noida', 'Alwar', 170, '3 hours', 'site', 'Alwar from Noida across the NCR and down NH-48: the Bala Quila, Siliserh Lake and Sariska beyond.', ['Bala Quila', 'Sariska nearby'], 'Via Gurgaon and NH-48', ['Gurgaon', 'Bhiwadi']],
  ['Noida', 'Bharatpur', 180, '3-3.5 hours', 'sources', 'Bharatpur, the Keoladeo bird sanctuary and the Lohagarh fort, down the Yamuna Expressway from Noida past Mathura.', ['Keoladeo bird sanctuary', 'Yamuna Expressway'], 'Via the Yamuna Expressway and Mathura', ['Mathura']],
  ['Noida', 'Lansdowne', 250, '5.5 hours', 'site', 'Lansdowne, the quiet cantonment hill station, from Noida through Meerut, Najibabad and Kotdwar.', ['Cantonment hill station', 'Via Kotdwar'], 'Via Meerut, Najibabad and Kotdwar', ['Meerut', 'Najibabad', 'Kotdwar']],
  // --- Rishikesh
  ['Rishikesh', 'Jim Corbett', 180, '3-4 hours', 'site', 'Jim Corbett from Rishikesh along the Terai through Haridwar, Najibabad and Kotdwar to Ramnagar.', ['Tiger reserve', 'Terai road'], 'Via Haridwar, Najibabad and Kashipur', ['Haridwar', 'Najibabad', 'Kashipur']],
  ['Rishikesh', 'Nainital', 200, '4-5 hours', 'site', 'Nainital from Rishikesh along the foothills through Haridwar, Najibabad and Kaladhungi to the lake.', ['Naini Lake', 'Foothills road'], 'Via Haridwar, Najibabad and Kaladhungi', ['Haridwar', 'Najibabad', 'Kaladhungi']],
  // --- Shimla
  // 310 until 23 Dec 2026 evening (the outstation record's reverse leg); the places
  // guide's 240 is what independent sources give for the hill road, and the SEO
  // stream is correcting the 310 at its source.
  ['Shimla', 'Dharamshala', 240, '7-8 hours', 'site', 'Dharamshala and McLeodganj from Shimla through Bilaspur, Mandi and Kangra; a long hill day across Himachal.', ['Kangra valley', 'Across Himachal'], 'Via Bilaspur, Mandi and Palampur', ['Bilaspur', 'Mandi', 'Palampur']],
  ['Shimla', 'Rampur', 130, '3.5-4 hours', 'sources', 'Rampur Bushahr on the Sutlej, the old Kinnaur trade town, east of Shimla on the Hindustan–Tibet road through Narkanda.', ['Hindustan–Tibet road', 'Sutlej valley'], 'Via Kufri and Narkanda on NH-5', ['Kufri', 'Narkanda']],
  ['Shimla', 'Sangla', 215, '7-8 hours', 'site', 'Sangla in the Baspa valley of Kinnaur, beyond Rampur and Karcham on the Hindustan–Tibet road.', ['Kinnaur', 'Baspa valley'], 'Via Narkanda, Rampur and Karcham on NH-5', ['Narkanda', 'Rampur', 'Karcham']],
  ['Shimla', 'Sarahan', 165, '5-6 hours', 'site', 'Sarahan, the Bhimakali temple above the Sutlej, beyond Rampur on the Hindustan–Tibet road from Shimla.', ['Bhimakali temple', 'Sutlej valley'], 'Via Narkanda and Rampur on NH-5', ['Narkanda', 'Rampur', 'Jeori']],
  // --- Udaipur
  ['Udaipur', 'Bundi', 265, '4-4.5 hours', 'sources', 'Bundi, the painted palace and the stepwells of Hadoti, north-east of Udaipur through Chittorgarh.', ['Stepwells', 'Garh Palace'], 'Via Chittorgarh and Bijolia', ['Chittorgarh', 'Bijolia']],
  ['Udaipur', 'Dungarpur', 105, '2 hours', 'sources', 'Dungarpur, the Udai Bilas palace and the Juna Mahal of the Vagad country, south of Udaipur on NH-48.', ['Udai Bilas Palace', 'Vagad'], 'Via NH-48 south', ['Kherwara']],
  ['Udaipur', 'Jawai', 150, '3 hours', 'site', 'Jawai, the leopard hills and the dam in Pali district, north-west of Udaipur on the Jodhpur road.', ['Leopard country', 'Jawai Bandh'], 'Via Gogunda and Sumerpur', ['Gogunda', 'Sumerpur']],
  // --- Varanasi
  ['Varanasi', 'Bodh Gaya', 250, '5-6 hours', 'site', 'Bodh Gaya, the Mahabodhi temple where the Buddha attained enlightenment, east of Varanasi through Sasaram and Gaya.', ['Buddhist circuit', 'Mahabodhi Temple'], 'Via Sasaram and Gaya', ['Sasaram', 'Dehri', 'Gaya']],
  ['Varanasi', 'Chitrakoot', 250, '6-7 hours', 'sources', 'Chitrakoot, the ghats on the Mandakini of the Ramayana, west of Varanasi through Mirzapur and Prayagraj.', ['Ramayana circuit', 'Kamadgiri parikrama'], 'Via Mirzapur and Prayagraj', ['Mirzapur', 'Prayagraj']],
  ['Varanasi', 'Kushinagar', 250, '5-6 hours', 'site', 'Kushinagar, the Mahaparinirvana temple where the Buddha passed away, north-east of Varanasi through Gorakhpur.', ['Buddhist circuit', 'Mahaparinirvana Temple'], 'Via Jaunpur, Azamgarh and Gorakhpur', ['Azamgarh', 'Gorakhpur']],
  ['Varanasi', 'Sasaram', 130, '3 hours', 'sources', 'Sasaram, the tomb of Sher Shah Suri in its lake, east of Varanasi on the Grand Trunk Road.', ['Sher Shah Suri tomb', 'Grand Trunk Road'], 'Via Mohania on NH-19', ['Mohania']],
  // --- the five reverse legs, the forward record's distance
  ['Agra', 'Ajmer', 375, '7-9 hours', 'reverse', 'Ajmer, the dargah of Khwaja Moinuddin Chishti and the Ana Sagar lake, west of Agra through Bharatpur and Jaipur.', ['Ajmer Sharif dargah', 'Via Jaipur'], 'Via Bharatpur and Jaipur', ['Bharatpur', 'Jaipur']],
  ['Agra', 'Bodhgaya', 850, '12-14 hours', 'reverse', 'Bodh Gaya from Agra, the long east road through Kanpur, Prayagraj and Varanasi; a two-day drive with a night on the way.', ['Buddhist circuit', 'Two-day drive'], 'Via Kanpur, Prayagraj and Varanasi', ['Kanpur', 'Prayagraj', 'Varanasi']],
  ['Agra', 'Dalhousie', 790, '14-16 hours', 'reverse', 'Dalhousie from Agra through Delhi, Chandigarh and Pathankot; a two-day drive to the Himachal hill station.', ['Himachal hill station', 'Two-day drive'], 'Via Delhi, Chandigarh and Pathankot', ['Delhi', 'Chandigarh', 'Pathankot']],
  ['Agra', 'Faridabad', 200, '3-4 hours', 'reverse', 'Faridabad from Agra up the Yamuna Expressway and across to the Mathura Road; the NCR drop on the Haryana side.', ['NCR drop', 'Yamuna Expressway'], 'Via the Yamuna Expressway and Palwal', ['Mathura', 'Palwal']],
  ['Agra', 'Ghaziabad', 210, '3-4 hours', 'reverse', 'Ghaziabad from Agra up the Yamuna Expressway and through Noida; the NCR drop on the east side.', ['NCR drop', 'Yamuna Expressway'], 'Via the Yamuna Expressway and Noida', ['Mathura', 'Noida']],
];

/** Rows keyed by the corridor dataset's city key, ready to merge (shared with phase 12). */
export function toCorridorMap(rows) {
  return rows.reduce((acc, [city, destination, km, time, basis, description, tags, routeHighlights, popularStops, bestTimeToTravel]) => {
    (acc[city] = acc[city] || []).push({ destination, distance: `${km} km`, time, description, tags, ...(routeHighlights ? { routeHighlights } : {}), popularStops: popularStops || [], ...(bestTimeToTravel ? { bestTimeToTravel } : {}), distanceBasis: basis, prices: prices(km) });
    return acc;
  }, {});
}
export const PHASE11_CORRIDORS = toCorridorMap(ROWS);

export const slugify = (s) => String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const PHASE11_CORRIDOR_SLUGS = ROWS.map(([city, destination]) => `${slugify(city)}-to-${slugify(destination)}`);

/** Merge into a corridor dataset in place; a destination a city already has is left alone. */
// Each row joins the dataset that already carries its city (Delhi, Agra,
// Jaipur and the rest sit in the full set; Lucknow, Varanasi and the others in
// the basic set); a city in neither (Noida, Gurgaon) starts a list in `dataset`.
// The two sets are spread together into allCityRoutes, so a row must never
// create a second copy of a city that exists in the other set.
export function mergeCorridorMap(map, dataset, primary) {
  for (const [city, rows] of Object.entries(map)) {
    const list = (primary && primary[city]) || dataset[city] || (dataset[city] = []);
    for (const row of rows) if (!list.some((r) => r && r.destination && r.destination.toLowerCase() === row.destination.toLowerCase())) list.push(row);
  }
  return dataset;
}
export function mergePhase11Corridors(dataset, primary) { return mergeCorridorMap(PHASE11_CORRIDORS, dataset, primary); }
