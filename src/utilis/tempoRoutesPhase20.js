// Thirty-three tempo-traveller corridors (new-pages list, phase 20, 2 January
// 2027; Kasol to Chandigarh came with phase 19), each giving a tempo traveller,
// a Force Urbania and a Maharaja route page through the shared tempoRoutes
// dataset. The destination types are the dataset's own vocabulary. Each
// routeDescriptions entry below is built from the corridor record the site
// already holds for the pair: its drive time and distance, its best-season note
// where the record carries one, and highlights composed from the record's
// description, highway and stops; nothing is written where the record holds
// nothing, and a departure-time tip in the record's season slot is left out
// rather than shown as a season.
export const PHASE20_TEMPO_ROUTES = {
  'Kasol': [
    { name: 'Delhi', type: 'Metro' },
    { name: 'Dharamshala', type: 'Hill Station' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Kullu', type: 'Valley' },
    { name: 'Manali', type: 'Hill Station' },
    { name: 'Shimla', type: 'Hill Station' },
  ],
  'Leh Ladakh': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Delhi', type: 'Metro' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Lucknow': [
    { name: 'Chandigarh', type: 'Metro' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Jaipur', type: 'Royal' },
    { name: 'Rishikesh', type: 'Spiritual' },
  ],
  'Manali': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Amritsar', type: 'Heritage' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Dharamshala', type: 'Hill Station' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Mathura': [
    { name: 'Ayodhya', type: 'Spiritual' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Jaipur', type: 'Royal' },
    { name: 'Varanasi', type: 'Spiritual' },
  ],
  'McLeodganj': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Jaipur', type: 'Royal' },
  ],
  'Meerut': [
    { name: 'Agra', type: 'Heritage' },
    { name: 'Dehradun', type: 'Valley' },
    { name: 'Haridwar', type: 'Spiritual' },
    { name: 'Jim Corbett', type: 'Wildlife' },
    { name: 'Mathura', type: 'Spiritual' },
    { name: 'Mussoorie', type: 'Hill Station' },
    { name: 'Nainital', type: 'Lakes' },
    { name: 'Rishikesh', type: 'Spiritual' },
  ],
};

export const PHASE20_ROUTE_DESCRIPTIONS = {
  'kasol-to-delhi': { travelTime: '11-12 hours', distance: '520 km', bestSeason: 'March to November. Avoid monsoon landslide risks.', highlights: 'Scenic drive from Kasol to Delhi via Mandi, Bilaspur and Chandigarh through the Parvati Valley. The road runs via Parvati Valley road to Bhuntar, then NH-21 via Mandi & Chandigarh to NH-44. Bhuntar, Mandi, Chandigarh bypass lie on the way.', stops: ['Kasol', 'Bhuntar', 'Mandi', 'Chandigarh bypass', 'Delhi'] },
  'kasol-to-dharamshala': { travelTime: '5-6 hours', distance: '195 km', highlights: 'Mountain drive from Kasol to Dharamshala, home of the Dalai Lama, via Mandi and Palampur.', stops: [] },
  'kasol-to-haridwar': { travelTime: '10-11 hours', distance: '460 km', highlights: 'Drive from Kasol to the holy city of Haridwar via Mandi, Bilaspur, Chandigarh, and Roorkee.', stops: [] },
  'kasol-to-kullu': { travelTime: '1-2 hours', distance: '42 km', highlights: 'Quick drive from Kasol to Kullu town, the gateway to the Kullu Valley.', stops: [] },
  'kasol-to-manali': { travelTime: '2.5-3 hours', distance: '75 km', highlights: 'Short scenic drive from Kasol to Manali through the Kullu Valley along the Beas River. The road runs via Via Bhuntar & Kullu on NH-3. Bhuntar, Kullu lie on the way.', stops: ['Kasol', 'Bhuntar', 'Kullu', 'Manali'] },
  'kasol-to-shimla': { travelTime: '6-7 hours', distance: '250 km', highlights: 'Mountain drive from Kasol to Shimla via Mandi and Sundernagar through pine-covered Himachal hills.', stops: [] },
  'leh-ladakh-to-agra': { travelTime: '2-3 day drive (with overnight halts)', distance: '1240 km', highlights: 'Leh to Agra by road via Manali and Delhi, two to three days from the high desert to the Taj Mahal.', stops: [] },
  'leh-ladakh-to-delhi': { travelTime: '20-24 hours', distance: '1050 km', highlights: 'Leh to Delhi by road over the Manali highway and the Atal Tunnel, a two-day drive open from roughly June to October.', stops: [] },
  'leh-ladakh-to-jaipur': { travelTime: '2-3 day drive (with overnight halts)', distance: '1285 km', highlights: 'Leh to Jaipur by road via Manali, Chandigarh and Rewari, two to three days from Ladakh to the Pink City.', stops: [] },
  'lucknow-to-chandigarh': { travelTime: '11-14 hours', distance: '650 km', highlights: 'Modern city from Lucknow.', stops: [] },
  'lucknow-to-dehradun': { travelTime: '10-12 hours', distance: '550 km', highlights: 'Uttarakhand capital from Lucknow.', stops: [] },
  'lucknow-to-haridwar': { travelTime: '11-14 hours', distance: '620 km', highlights: 'Holy city from Lucknow.', stops: [] },
  'lucknow-to-jaipur': { travelTime: '12-15 hours', distance: '670 km', highlights: 'Pink City from Lucknow.', stops: [] },
  'lucknow-to-rishikesh': { travelTime: '11-14 hours', distance: '640 km', highlights: 'Yoga Capital from Lucknow.', stops: [] },
  'manali-to-agra': { travelTime: '15-18 hours', distance: '880 km', highlights: 'Taj Mahal visit from Manali.', stops: [] },
  'manali-to-amritsar': { travelTime: '7-9 hours', distance: '420 km', highlights: 'Golden Temple visit from Manali.', stops: [] },
  'manali-to-dehradun': { travelTime: '8-10 hours', distance: '450 km', highlights: 'Uttarakhand capital from Manali.', stops: [] },
  'manali-to-dharamshala': { travelTime: '6-7 hours', distance: '235 km', bestSeason: 'March to June and September to November. Avoid July-August when this stretch is landslide-prone.', highlights: 'Little Tibet visit from Manali. The road runs via NH-154 & NH-3 via Mandi and Kullu. Mandi, Kullu lie on the way.', stops: ['Manali', 'Mandi', 'Kullu', 'Dharamshala'] },
  'manali-to-jaipur': { travelTime: '15-16 hours', distance: '800 km', highlights: 'Pink City from Manali. The road runs via NH-48 & NH-3 via Chandigarh, Bilaspur & Mandi. Chandigarh, Bilaspur, Mandi lie on the way.', stops: ['Manali', 'Chandigarh', 'Bilaspur', 'Mandi', 'Jaipur'] },
  'mathura-to-ayodhya': { travelTime: '8-10 hours', distance: '450 km', highlights: 'Ram Temple from Mathura.', stops: [] },
  'mathura-to-haridwar': { travelTime: '6-7 hours', distance: '340 km', highlights: 'Holy city from Mathura.', stops: [] },
  'mathura-to-jaipur': { travelTime: '5-6 hours', distance: '245 km', highlights: 'Pink City from Mathura.', stops: [] },
  'mathura-to-varanasi': { travelTime: '12-15 hours', distance: '680 km', highlights: 'Holy city from Mathura.', stops: [] },
  'mcleodganj-to-agra': { travelTime: '12-14 hours', distance: '705 km', highlights: 'McLeodganj to Agra, from the Dalai Lama\'s town down through Kangra and the plains, past Delhi to the Taj Mahal.', stops: [] },
  'mcleodganj-to-jaipur': { travelTime: '12-14 hours', distance: '745 km', highlights: 'McLeodganj to Jaipur via Kangra, Chandigarh and Rewari, the Dharamshala-to-Rajasthan run with a halt advised.', stops: [] },
  'meerut-to-agra': { travelTime: '4-5 hours', distance: '290 km', highlights: 'Meerut to Agra for the Taj Mahal, down through Ghaziabad and onto the Yamuna Expressway.', stops: [] },
  'meerut-to-dehradun': { travelTime: '3-4 hours', distance: '190 km', highlights: 'Meerut to Dehradun on NH-58, the straight run up to the Doon valley with no city to cross first.', stops: [] },
  'meerut-to-haridwar': { travelTime: '2-3 hours', distance: '150 km', highlights: 'Meerut is already up the NH-58 corridor, so Haridwar is under three hours — materially shorter than the same trip from Delhi.', stops: [] },
  'meerut-to-jim-corbett': { travelTime: '4-5 hours', distance: '215 km', highlights: 'Meerut to Jim Corbett for a safari weekend, out on the Moradabad road to Ramnagar.', stops: [] },
  'meerut-to-mathura': { travelTime: '4-5 hours', distance: '250 km', highlights: 'Meerut to Mathura and Vrindavan for Krishna darshan, a full-day pilgrimage run.', stops: [] },
  'meerut-to-mussoorie': { travelTime: '4-5 hours', distance: '225 km', highlights: 'Meerut to Mussoorie, up through Dehradun and the ghat road to the Queen of the Hills.', stops: [] },
  'meerut-to-nainital': { travelTime: '5-6 hours', distance: '265 km', highlights: 'Meerut to Nainital and the Kumaon lakes, a shorter run from here than from anywhere in Delhi.', stops: [] },
  'meerut-to-rishikesh': { travelTime: '3-4 hours', distance: '170 km', highlights: 'Meerut to Rishikesh for rafting and the ashrams, close enough from here to be a comfortable day out.', stops: [] },
};
