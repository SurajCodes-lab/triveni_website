// Route-specific decision notes for /bus-vs-cab pages.
//
// These are deliberately keyed by corridor. A generic "cab is flexible" block
// does not answer whether a traveller needs an early Taj entry, a hill-road
// stop, or an onward connection from Chandigarh.

export const busVsCabDecisionGuides = {
  'delhi-to-manali': {
    constraint: 'This is a long hill journey after Chandigarh. A private car can stop before the climb and adjust breaks on the mountain section; an overnight Volvo is the simpler choice when the destination is only Manali and the traveller is comfortable with its fixed schedule.',
    busFit: 'Choose the bus if you are travelling alone, want to save a hotel night, and do not need stops before Manali.',
    cabFit: 'Choose a cab for a family, luggage-heavy group, children, or a plan that includes Chandigarh, Kullu or a hotel outside the bus stand area.',
  },
  'delhi-to-shimla': {
    constraint: 'The route changes from the plains to the Kalka–Shimla hill road. The useful advantage of a cab is not speed alone: it can stop at Kalka, Solan or Barog and take breaks before the final climb.',
    busFit: 'Choose the bus for one budget traveller going directly to Shimla with light luggage.',
    cabFit: 'Choose a cab for families, older travellers, or anyone staying away from the main bus stand or planning stops on the hill approach.',
  },
  'delhi-to-jaipur': {
    constraint: 'This is an expressway journey, so the decision is primarily about party size and pickup convenience rather than difficult driving. A private car can include a planned Neemrana or Behror break without working around a departure time.',
    busFit: 'Choose the bus for a solo traveller whose hotel is convenient to both bus stands and who wants the lowest upfront fare.',
    cabFit: 'Choose a cab for two or more people, airport or hotel pickup, or a day that needs a specific departure and stop plan.',
  },
  'delhi-to-agra': {
    constraint: 'The timing that matters is the Taj Mahal entry, not merely the Delhi–Agra drive. A cab can leave before dawn for a sunrise visit and still leave room for Agra Fort or a same-day return.',
    busFit: 'Choose the bus for a solo traveller who is staying overnight in Agra and is not planning the sunrise Taj slot.',
    cabFit: 'Choose a cab for a Taj day trip, an early entry, family travel, or a plan that combines Agra with Mathura or Fatehpur Sikri.',
  },
  'delhi-to-haridwar': {
    constraint: 'An evening Ganga Aarti creates a real arrival deadline. A private vehicle lets the group set its Delhi departure around that timing and can continue to a hotel or onward to Rishikesh.',
    busFit: 'Choose the bus for a solo pilgrim with flexible arrival time and accommodation near the stand.',
    cabFit: 'Choose a cab for a family, older pilgrims, an aarti-timed arrival, or a Haridwar–Rishikesh combination.',
  },
  'delhi-to-chandigarh': {
    constraint: 'The road is straightforward NH-44, but Chandigarh is often a connection rather than the final trip. A car avoids changing vehicle at the city when the group continues to Shimla, Manali or another hill destination.',
    busFit: 'Choose the bus for a solo point-to-point trip into Chandigarh with no onward road plan.',
    cabFit: 'Choose a cab for two or more people, meetings with a fixed start time, Murthal stops, or an onward hill itinerary.',
  },
  'delhi-to-rishikesh': {
    constraint: 'The final destination is usually an ashram, camp or riverside hotel rather than the bus stand. A cab makes the last-mile transfer and rafting or yoga reporting time part of the same plan.',
    busFit: 'Choose the bus for a solo backpacker staying near the bus stand with flexible check-in and little gear.',
    cabFit: 'Choose a cab for a retreat, rafting group, family, or accommodation around Tapovan and Laxman Jhula that needs a direct arrival.',
  },
  'delhi-to-amritsar': {
    constraint: 'The distance makes arrival planning important: Golden Temple, Wagah and a hotel are separate stops. A cab is useful when the trip is short and the group wants to use the first or only day efficiently.',
    busFit: 'Choose the bus for a solo traveller taking an overnight service and staying long enough to separate the sights over multiple days.',
    cabFit: 'Choose a cab for a family, a Golden Temple plus Wagah plan, or luggage-heavy travel with a direct hotel arrival.',
  },
  'jaipur-to-udaipur': {
    constraint: 'The direct journey is manageable, but Chittorgarh changes it from a transfer into a heritage day. A bus works for the direct city-to-city trip; a cab is the option when the road itself is part of the itinerary.',
    busFit: 'Choose the bus for one traveller going straight to Udaipur and keeping the fare low.',
    cabFit: 'Choose a cab for couples or families who want Chittorgarh, Nathdwara or flexible stops before checking in at Udaipur.',
  },
  'jaipur-to-jodhpur': {
    constraint: 'This is a long Rajasthan highway day where a planned break can make the journey more useful. The cab choice is strongest for travellers treating the transfer as part of a wider circuit rather than a simple seat between two cities.',
    busFit: 'Choose the bus for a solo direct trip with flexible arrival time.',
    cabFit: 'Choose a cab for a family, a private circuit, or a group carrying luggage for a Rajasthan multi-city itinerary.',
  },
  'chandigarh-to-manali': {
    constraint: 'This is where the mountain road begins in earnest. A group vehicle can stop before the climb and work around children, motion sickness or a Kullu stop; the bus is reasonable for a direct solo trip.',
    busFit: 'Choose the bus for one traveller heading directly to Manali with light luggage and no planned stop.',
    cabFit: 'Choose a cab for families, groups, hotel drop outside central Manali, or a Kullu and Manali itinerary.',
  },
  'chandigarh-to-shimla': {
    constraint: 'The route is short, but the final hill approach and your hotel location matter more than kilometres. A cab avoids a stand transfer and can stop at Pinjore or Solan when those are part of the day.',
    busFit: 'Choose the bus for a solo traveller going directly to Shimla town with flexible timing.',
    cabFit: 'Choose a cab for families, older travellers, an airport pickup, or a hotel and sightseeing plan beyond the bus stand.',
  },
  'lucknow-to-varanasi': {
    constraint: 'The useful distinction is the destination arrival: Varanasi’s old-city ghats are not a bus-stand visit. A private car can set down at the practical approach point and work around an early boat ride or a Sarnath stop.',
    busFit: 'Choose the bus for a solo budget trip with a flexible check-in and no same-day ghat or Sarnath plan.',
    cabFit: 'Choose a cab for families, elderly pilgrims, a dawn boat plan, or a trip combining Varanasi with Sarnath.',
  },
  'delhi-to-nainital': {
    constraint: 'The hill road after Kathgodam is the part that sets the pace. A cab is useful when a group needs breaks or is staying away from the main town; the bus is the lower-cost direct option for one traveller.',
    busFit: 'Choose the bus for a solo traveller with light luggage and a central Nainital stay.',
    cabFit: 'Choose a cab for families, older travellers, a Bhimtal or Mukteshwar extension, or a hotel with a difficult last-mile transfer.',
  },
  'delhi-to-mussoorie': {
    constraint: 'The Dehradun–Mussoorie climb is short but winding, and the destination’s hotel lanes are often the practical issue. A private car makes it possible to take breaks and continue directly from Dehradun or the airport.',
    busFit: 'Choose the bus for a solo traveller going to central Mussoorie with flexible arrival time.',
    cabFit: 'Choose a cab for families, senior travellers, airport arrivals, or a plan that includes Dehradun and Mussoorie together.',
  },
  'delhi-to-dehradun': {
    constraint: 'Dehradun works either as a destination or as a staging city for Mussoorie, Rishikesh and the hills. The cab advantage is strongest when the trip continues beyond the city or has a fixed reporting time.',
    busFit: 'Choose the bus for a solo direct trip into Dehradun with no onward vehicle requirement.',
    cabFit: 'Choose a cab for a family, station or airport pickup, an onward hill connection, or multiple Dehradun stops.',
  },
  'delhi-to-varanasi': {
    constraint: 'At this distance, the decision is about comfort and how the first day in Varanasi is used. A private trip is more suitable for a family or a multi-stop pilgrimage; a bus is the economical option when the journey itself is simply overnight transport.',
    busFit: 'Choose the bus for a solo budget traveller who can arrive, rest and begin sightseeing the following day.',
    cabFit: 'Choose a cab for families, elderly pilgrims, a Prayagraj or Ayodhya extension, or luggage that makes transfers difficult.',
  },
  'delhi-to-dharamshala': {
    constraint: 'The last part of the journey is mountain road, and Dharamshala and McLeod Ganj are not the same drop-off. A cab gives the group control over the climb, breaks and the final hotel approach.',
    busFit: 'Choose the bus for one traveller staying near the main town with flexible arrival time.',
    cabFit: 'Choose a cab for families, a McLeod Ganj stay, senior travellers, or a trip that continues to Palampur or Dalhousie.',
  },
  'delhi-to-kasol': {
    constraint: 'Kasol is a mountain-valley destination, not a bus terminal. A cab can carry the group and its luggage to the practical roadhead and adapt to a Manikaran or Tosh plan, while the bus requires a final transfer.',
    busFit: 'Choose the bus for a solo backpacker with a flexible arrival and a small bag.',
    cabFit: 'Choose a cab for a family, camping or trekking gear, a Manikaran stop, or an itinerary that continues beyond Kasol.',
  },
  'delhi-to-udaipur': {
    constraint: 'This is a long intercity run, so a direct bus is sensible for one traveller. A cab becomes useful when the group wants to split the road with a planned stop or is travelling as part of a Rajasthan circuit.',
    busFit: 'Choose the bus for a solo direct trip and an overnight or flexible travel plan.',
    cabFit: 'Choose a cab for families, groups, a stop at Jaipur or Chittorgarh, or a multi-city Rajasthan itinerary.',
  },
};

export function getBusVsCabDecisionGuide(slug) {
  return busVsCabDecisionGuides[String(slug || '').toLowerCase()] || null;
}

export default busVsCabDecisionGuides;
