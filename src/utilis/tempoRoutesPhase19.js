// Thirty-three tempo-traveller corridors (new-pages list, phase 19, 30 December
// 2026; Haridwar to Mussoorie came with phases 17 and 18), each giving a tempo
// traveller, a Force Urbania and a Maharaja route page through the shared
// tempoRoutes dataset. The destination types are the dataset's own vocabulary.
// Each routeDescriptions entry below is built from the corridor record the site
// already holds for the pair: its drive time and distance, its best-season note
// where the record carries one, and highlights composed from the record's
// description, highway and stops; nothing is written where the record holds
// nothing, and the corridor that already had an entry (Jaipur to Mount Abu)
// keeps it.
export const PHASE19_TEMPO_ROUTES = {
  'Haridwar': [
    { name: 'Nainital', type: 'Lakes' },
    { name: 'Shimla', type: 'Hill Station' },
    { name: 'Varanasi', type: 'Spiritual' },
  ],
  'Jaipur': [
    { name: 'Ahmedabad', type: 'Metro' },
    { name: 'Amritsar', type: 'Heritage' },
    { name: 'Bikaner', type: 'Desert' },
    { name: 'Chandigarh', type: 'Metro' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Lucknow', type: 'Heritage' },
    { name: 'Mathura', type: 'Spiritual' },
    { name: 'Mount Abu', type: 'Hill Station' },
    { name: 'Ranthambore', type: 'Wildlife' },
    { name: 'Rishikesh', type: 'Spiritual' },
  ],
  'Jaisalmer': [
    { name: 'Delhi', type: 'Metro' },
    { name: 'Udaipur', type: 'Lakes' },
  ],
  'Jim Corbett': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Nainital', type: 'Lakes' },
    { name: 'Rishikesh', type: 'Spiritual' },
  ],
  'Jodhpur': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Ajmer', type: 'Pilgrimage' },
    { name: 'Bikaner', type: 'Desert' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Mount Abu', type: 'Hill Station' },
    { name: 'Pushkar', type: 'Pilgrimage' },
  ],
  'Kasauli': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Kasol': [
    { name: 'Amritsar', type: 'Heritage' },
    { name: 'Chandigarh', type: 'Metro' },
  ],
};

export const PHASE19_ROUTE_DESCRIPTIONS = {
  'haridwar-to-nainital': { travelTime: '5-6 hours', distance: '200 km', highlights: 'Lake city visit from Haridwar.', stops: [] },
  'haridwar-to-shimla': { travelTime: '6-8 hours', distance: '320 km', highlights: 'Hill station trip from Haridwar.', stops: [] },
  'haridwar-to-varanasi': { travelTime: '15-18 hours', distance: '850 km', highlights: 'Spiritual journey to Varanasi from Haridwar.', stops: [] },
  'jaipur-to-ahmedabad': { travelTime: '10-11 hours', distance: '655 km', bestSeason: 'October to March. This is a desert-edge corridor and the summer heat between Chittorgarh and Ajmer is severe.', highlights: 'Long-distance travel from Jaipur to Gujarat\'s commercial capital. The road runs via NH-48. Ajmer, Bhilwara, Chittorgarh, Udaipur lie on the way.', stops: ['Jaipur', 'Ajmer', 'Bhilwara', 'Chittorgarh', 'Udaipur', 'Ahmedabad'] },
  'jaipur-to-amritsar': { travelTime: '10-11 hours', distance: '630 km', highlights: 'Visit the Golden Temple from Jaipur with our comfortable cab service.', stops: [] },
  'jaipur-to-bikaner': { travelTime: '5-6 hours', distance: '330 km', bestSeason: 'October to March. Bikaner Camel Festival in January is unique.', highlights: 'Explore the camel city of Bikaner from Jaipur. The road runs via NH-52 (via Sikar, Fatehpur, Ratangarh). Sikar, Fatehpur, Ratangarh lie on the way.', stops: ['Jaipur', 'Sikar', 'Fatehpur', 'Ratangarh', 'Bikaner'] },
  'jaipur-to-chandigarh': { travelTime: '8-9 hours', distance: '520 km', highlights: 'Travel from Jaipur to the City Beautiful with our comfortable taxi service.', stops: [] },
  'jaipur-to-dehradun': { travelTime: '7-8 hours', distance: '460 km', highlights: 'Travel from Jaipur to Dehradun, the capital of Uttarakhand.', stops: [] },
  'jaipur-to-haridwar': { travelTime: '7-8 hours', distance: '430 km', highlights: 'Sacred journey from Jaipur to Haridwar with our premium cab service.', stops: [] },
  'jaipur-to-lucknow': { travelTime: '12-15 hours', distance: '670 km', highlights: 'Visit the City of Nawabs from Jaipur.', stops: [] },
  'jaipur-to-mathura': { travelTime: '5-6 hours', distance: '245 km', highlights: 'Visit Krishna birthplace from Jaipur.', stops: [] },
  'jaipur-to-ranthambore': { travelTime: '3-3.5 hours', distance: '180 km', bestSeason: 'October to June. Park closed during monsoon. Zone 3-5 have best tiger sighting.', highlights: 'Tiger safari at Ranthambore from Jaipur. The road runs via NH-21 / NH-552 (via Tonk, Sawai Madhopur). Tonk, Sawai Madhopur lie on the way.', stops: ['Jaipur', 'Tonk', 'Sawai Madhopur', 'Ranthambore'] },
  'jaipur-to-rishikesh': { travelTime: '7-8 hours', distance: '440 km', highlights: 'Visit the Yoga Capital from Jaipur with our reliable taxi service.', stops: [] },
  'jaisalmer-to-delhi': { travelTime: '12-13 hours', distance: '780 km', bestSeason: 'October to March. Desert Festival in February is a unique experience.', highlights: 'Capital city from Jaisalmer. The road runs via NH-48 to Jaipur-Ajmer, then via Jodhpur and NH-125. Jaipur, Jodhpur, Pokhran lie on the way.', stops: ['Jaisalmer', 'Jaipur', 'Jodhpur', 'Pokhran', 'Delhi'] },
  'jaisalmer-to-udaipur': { travelTime: '8-9 hours', distance: '530 km', bestSeason: 'October to March. Desert Festival in February.', highlights: 'City of Lakes from Jaisalmer. The road runs via NH-68 via Jodhpur. Ranakpur, Jodhpur lie on the way.', stops: ['Jaisalmer', 'Ranakpur', 'Jodhpur', 'Udaipur'] },
  'jim-corbett-to-agra': { travelTime: '6-8 hours', distance: '350 km', highlights: 'Taj Mahal from Jim Corbett.', stops: [] },
  'jim-corbett-to-dehradun': { travelTime: '4-5 hours', distance: '200 km', highlights: 'State capital from Jim Corbett.', stops: [] },
  'jim-corbett-to-delhi': { travelTime: '5-6 hours', distance: '260 km', bestSeason: 'November to June. Core zones close during monsoon (July-September); winter mornings give the best tiger sightings.', highlights: 'Travel from Jim Corbett to Delhi with our comfortable cab service. The road runs via NH-9 via Moradabad. Moradabad, Gajraula lie on the way.', stops: ['Jim Corbett', 'Moradabad', 'Gajraula', 'Delhi'] },
  'jim-corbett-to-haridwar': { travelTime: '3-4 hours', distance: '150 km', highlights: 'Holy city from Jim Corbett.', stops: [] },
  'jim-corbett-to-nainital': { travelTime: '2-3 hours', distance: '120 km', highlights: 'Lake city from Jim Corbett.', stops: [] },
  'jim-corbett-to-rishikesh': { travelTime: '3-4 hours', distance: '180 km', highlights: 'Yoga Capital from Jim Corbett.', stops: [] },
  'jodhpur-to-agra': { travelTime: '10-12 hours', distance: '580 km', highlights: 'Taj Mahal from Jodhpur.', stops: [] },
  'jodhpur-to-ajmer': { travelTime: '4-5 hours', distance: '210 km', highlights: 'Dargah Sharif from Jodhpur.', stops: [] },
  'jodhpur-to-bikaner': { travelTime: '5-6 hours', distance: '250 km', highlights: 'Camel City from Jodhpur.', stops: [] },
  'jodhpur-to-delhi': { travelTime: '9-10 hours', distance: '590 km', bestSeason: 'October to March. Rajasthan International Folk Festival (RIFF) in October is special.', highlights: 'Travel from Jodhpur to Delhi with our comfortable cab service. The road runs via NH-62 via Ajmer, then NH-48 to Delhi. Ajmer, Jaipur bypass, Neemrana lie on the way.', stops: ['Jodhpur', 'Ajmer', 'Jaipur bypass', 'Neemrana', 'Delhi'] },
  'jodhpur-to-mount-abu': { travelTime: '5 hours', distance: '265 km', highlights: 'Hill station from Jodhpur. The road runs via NH-62 via Pali & Sirohi. Pali, Sirohi, Abu Road lie on the way.', stops: ['Jodhpur', 'Pali', 'Sirohi', 'Abu Road', 'Mount Abu'] },
  'jodhpur-to-pushkar': { travelTime: '4-5 hours', distance: '200 km', highlights: 'Holy town from Jodhpur.', stops: [] },
  'kasauli-to-agra': { travelTime: '9-10 hours', distance: '540 km', highlights: 'Kasauli down to the plains and through Delhi to Agra for the Taj Mahal, the hill-station-to-Golden-Triangle run.', stops: [] },
  'kasauli-to-delhi': { travelTime: '5-6 hours', distance: '290 km', highlights: 'Kasauli down to Delhi through Parwanoo and Zirakpur, then NH44 — the return leg of the weekend hill run. The road runs via NH-44 via Ambala & Zirakpur, then Parwanoo road. Karnal, Ambala, Parwanoo lie on the way.', stops: ['Kasauli', 'Karnal', 'Ambala', 'Parwanoo', 'Delhi'] },
  'kasauli-to-jaipur': { travelTime: '9-10 hours', distance: '550 km', highlights: 'Kasauli to Jaipur via Chandigarh, Ambala and Rewari, bypassing Delhi on the way into Rajasthan.', stops: [] },
  'kasol-to-amritsar': { travelTime: '9-10 hours', distance: '400 km', highlights: 'Long drive from Kasol to Amritsar via Mandi, Bilaspur, and Ludhiana to visit the Golden Temple.', stops: [] },
  'kasol-to-chandigarh': { travelTime: '8-9 hours', distance: '310 km', bestSeason: 'March to June, September to November. Avoid monsoon landslide season in Parvati Valley.', highlights: 'Travel from Kasol to Chandigarh through scenic Himachal mountain roads via Mandi and Bilaspur. The road runs via NH-3 via Bhuntar, Mandi and Bilaspur. Bhuntar, Mandi, Bilaspur lie on the way.', stops: ['Kasol', 'Bhuntar', 'Mandi', 'Bilaspur', 'Chandigarh'] },
};
