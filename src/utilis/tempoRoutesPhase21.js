// 34 tempo-traveller corridors (new-pages list, phase 21, 3 January 2027),
// each giving a tempo traveller, a Force Urbania and a Maharaja route page through
// the shared tempoRoutes dataset. The destination types are the dataset's own
// vocabulary. Each routeDescriptions entry below is built from the corridor record
// the site already holds for the pair: its drive time and distance, its best-season
// note where the record carries one, and highlights composed from the record's
// description, highway and stops; nothing is written where the record holds
// nothing, and a departure-time tip in the record's season slot is left out rather
// than shown as a season.
export const PHASE21_TEMPO_ROUTES = {
  'Mount Abu': [
    { name: 'Delhi', type: 'Metro' },
  ],
  'Mussoorie': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Chandigarh', type: 'Metro' },
  ],
  'Nainital': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Jaipur', type: 'Royal' },
    { name: 'Lucknow', type: 'Heritage' },
    { name: 'Rishikesh', type: 'Spiritual' },
  ],
  'Noida': [
    { name: 'Lucknow', type: 'Heritage' },
  ],
  'Pahalgam': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Prayagraj': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Ayodhya', type: 'Spiritual' },
    { name: 'Chitrakoot', type: 'Spiritual' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jaipur', type: 'Royal' },
    { name: 'Kanpur', type: 'Metro' },
    { name: 'Lucknow', type: 'Heritage' },
    { name: 'Varanasi', type: 'Spiritual' },
  ],
  'Pushkar': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jodhpur', type: 'Blue City' },
  ],
  'Ranthambore': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Bharatpur', type: 'Wildlife' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Rishikesh': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Ahmedabad', type: 'Metro' },
    { name: 'Amritsar', type: 'Heritage' },
    { name: 'Ayodhya', type: 'Spiritual' },
    { name: 'Chandigarh', type: 'Metro' },
    { name: 'Dehradun', type: 'Valley' },
  ],
};

export const PHASE21_ROUTE_DESCRIPTIONS = {
  'mount-abu-to-delhi': { travelTime: '12-13 hours', distance: '750 km', highlights: 'Capital city from Mount Abu. The road runs via NH-48 via Jaipur, Ajmer & Abu Road. Jaipur, Ajmer, Abu Road lie on the way.', stops: ['Mount Abu', 'Jaipur', 'Ajmer', 'Abu Road', 'Delhi'] },
  'mussoorie-to-agra': { travelTime: '7-9 hours', distance: '380 km', highlights: 'Taj Mahal from Mussoorie.', stops: [] },
  'mussoorie-to-chandigarh': { travelTime: '5-6 hours', distance: '190 km', highlights: 'Modern city from Mussoorie. The road runs via Via Paonta Sahib & Dehradun. Paonta Sahib, Dehradun, Library Chowk viewpoint lie on the way.', stops: ['Mussoorie', 'Paonta Sahib', 'Dehradun', 'Library Chowk viewpoint', 'Chandigarh'] },
  'nainital-to-agra': { travelTime: '7-9 hours', distance: '370 km', highlights: 'Taj Mahal from Nainital.', stops: [] },
  'nainital-to-dehradun': { travelTime: '7-8 hours', distance: '290 km', bestSeason: 'March to June, September to November.', highlights: 'State capital from Nainital. The road runs via Via Haridwar & Haldwani. Haridwar, Haldwani, Bhimtal lie on the way.', stops: ['Nainital', 'Haridwar', 'Haldwani', 'Bhimtal', 'Dehradun'] },
  'nainital-to-haridwar': { travelTime: '5-6 hours', distance: '200 km', highlights: 'Holy city from Nainital.', stops: [] },
  'nainital-to-jaipur': { travelTime: '10-11 hours', distance: '530 km', bestSeason: 'March to June and September to November. Winter is cold but clear for lake and mountain views.', highlights: 'Pink City from Nainital. The road runs via NH-48 & NH-9 via Delhi. Haldwani, Rampur, Moradabad, Ghaziabad lie on the way.', stops: ['Nainital', 'Haldwani', 'Rampur', 'Moradabad', 'Ghaziabad', 'Jaipur'] },
  'nainital-to-lucknow': { travelTime: '7-9 hours', distance: '420 km', highlights: 'City of Nawabs from Nainital.', stops: [] },
  'nainital-to-rishikesh': { travelTime: '4-5 hours', distance: '200 km', highlights: 'Yoga Capital from Nainital.', stops: [] },
  'noida-to-lucknow': { travelTime: '6-7 hours', distance: '550 km', highlights: 'Visit the City of Nawabs from Noida with our cab service.', stops: [] },
  'pahalgam-to-agra': { travelTime: '2-day drive (with overnight halt)', distance: '1100 km', highlights: 'Pahalgam to Agra by road through Jammu and Delhi, a two-day drive from the Lidder valley to the Taj Mahal.', stops: [] },
  'pahalgam-to-delhi': { travelTime: '2-day journey via Jammu & Srinagar', distance: '870 km', bestSeason: 'The mountain highway is best in summer; winter brings snow and possible road closures. Check road and weather conditions before travelling.', highlights: 'Pahalgam to Delhi by road, joining NH44 at Anantnag for the Jammu highway, usually with a night at Jammu. The road runs via NH-44 (Jammu-Srinagar). Jammu, Srinagar (common overnight halt) lie on the way.', stops: ['Pahalgam', 'Jammu', 'Srinagar (common overnight halt)', 'Delhi'] },
  'pahalgam-to-jaipur': { travelTime: '2-day drive (with overnight halt)', distance: '1110 km', highlights: 'Pahalgam to Jaipur by road via Jammu, Punjab and Rewari, a two-day drive to the Pink City.', stops: [] },
  'prayagraj-to-agra': { travelTime: '7-8 hours', distance: '435 km', highlights: 'Prayagraj to Agra for the Taj Mahal, the long westward run via Kanpur and Etawah onto the Agra-Lucknow Expressway.', stops: [] },
  'prayagraj-to-ayodhya': { travelTime: '3-4 hours', distance: '165 km', highlights: 'Prayagraj to Ayodhya for Ram Janmabhoomi, the route most Sangam visitors take next.', stops: [] },
  'prayagraj-to-chitrakoot': { travelTime: '2-3 hours', distance: '115 km', highlights: 'Prayagraj to Chitrakoot on NH35 for Kamadgiri and the Ram Ghat, the Ramayana circuit\'s next stop after the Sangam.', stops: [] },
  'prayagraj-to-delhi': { travelTime: '11-13 hours', distance: '670 km', highlights: 'Prayagraj to Delhi, the full length of the Agra-Lucknow and Yamuna expressways, with an overnight halt an option at Agra.', stops: [] },
  'prayagraj-to-jaipur': { travelTime: '11-12 hours', distance: '705 km', highlights: 'Prayagraj to Jaipur for the Pink City, west past Agra and across into Rajasthan via Bharatpur.', stops: [] },
  'prayagraj-to-kanpur': { travelTime: '3-4 hours', distance: '200 km', highlights: 'Prayagraj to Kanpur on the Lucknow-Kanpur side of the Ganga, for industry, the university and onward trains.', stops: [] },
  'prayagraj-to-lucknow': { travelTime: '3.5-4 hours', distance: '200 km', bestSeason: 'October to March. Maha Kumbh Mela is the world\'s largest gathering.', highlights: 'Prayagraj to Lucknow on the Purvanchal corridor, for the Imambara, Hazratganj and the airport. The road runs via Purvanchal Expressway / NH-232. Pratapgarh lie on the way.', stops: ['Prayagraj', 'Pratapgarh', 'Lucknow'] },
  'prayagraj-to-varanasi': { travelTime: '2.5-3 hours', distance: '125 km', bestSeason: 'October to March. Maha Kumbh Mela period is extraordinary (but extremely crowded).', highlights: 'Prayagraj to Varanasi along the Ganga for the ghats and Kashi Vishwanath, the standard second leg of the pilgrimage. The road runs via NH-19 via Gyanpur. Gyanpur lie on the way.', stops: ['Prayagraj', 'Gyanpur', 'Varanasi'] },
  'pushkar-to-agra': { travelTime: '7-9 hours', distance: '380 km', highlights: 'Taj Mahal from Pushkar.', stops: [] },
  'pushkar-to-delhi': { travelTime: '7-8 hours', distance: '400 km', bestSeason: 'October to March. Pushkar Camel Fair (November) is world-famous.', highlights: 'Capital city from Pushkar. The road runs via NH-48 via Jaipur to Ajmer, then to Pushkar. Jaipur, Kishangarh, Ajmer lie on the way.', stops: ['Pushkar', 'Jaipur', 'Kishangarh', 'Ajmer', 'Delhi'] },
  'pushkar-to-jodhpur': { travelTime: '4-5 hours', distance: '200 km', highlights: 'Blue City from Pushkar.', stops: [] },
  'ranthambore-to-agra': { travelTime: '5-6 hours', distance: '260 km', highlights: 'Taj Mahal from Ranthambore.', stops: [] },
  'ranthambore-to-bharatpur': { travelTime: '4-5 hours', distance: '210 km', highlights: 'Bird sanctuary from Ranthambore.', stops: [] },
  'ranthambore-to-delhi': { travelTime: '6-7 hours', distance: '380 km', highlights: 'Capital city from Ranthambore. The road runs via NH-48 via Jaipur, then NH-552 to Sawai Madhopur. Jaipur, Dausa, Sawai Madhopur lie on the way.', stops: ['Ranthambore', 'Jaipur', 'Dausa', 'Sawai Madhopur', 'Delhi'] },
  'ranthambore-to-jaipur': { travelTime: '3-3.5 hours', distance: '180 km', bestSeason: 'October to June. Park closed during monsoon. Zone 3-5 have best tiger sighting.', highlights: 'Pink City from Ranthambore. The road runs via NH-21 / NH-552 (via Tonk, Sawai Madhopur). Tonk, Sawai Madhopur lie on the way.', stops: ['Ranthambore', 'Tonk', 'Sawai Madhopur', 'Jaipur'] },
  'rishikesh-to-agra': { travelTime: '5-6 hours', distance: '290 km', highlights: 'Visit the iconic Taj Mahal from Rishikesh with our reliable taxi service.', stops: [] },
  'rishikesh-to-ahmedabad': { travelTime: '14-15 hours', distance: '910 km', highlights: 'Long-distance travel from Rishikesh to Gujarat\'s commercial capital.', stops: [] },
  'rishikesh-to-amritsar': { travelTime: '7-8 hours', distance: '380 km', highlights: 'Visit the Golden Temple from Rishikesh with our comfortable cab service.', stops: [] },
  'rishikesh-to-ayodhya': { travelTime: '12-13 hours', distance: '730 km', highlights: 'Sacred journey from Rishikesh to Ayodhya with our reliable taxi service.', stops: [] },
  'rishikesh-to-chandigarh': { travelTime: '4-5 hours', distance: '200 km', highlights: 'Travel from Rishikesh to Chandigarh with our comfortable taxi service.', stops: [] },
  'rishikesh-to-dehradun': { travelTime: '1-1.5 hours', distance: '45 km', bestSeason: 'Year-round.', highlights: 'Travel from Rishikesh to Dehradun with our reliable taxi service. The road runs via NH-7 via Doiwala.', stops: [] },
};
