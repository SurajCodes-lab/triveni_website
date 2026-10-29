// src/utilis/groupVehicleCityLocal.js
//
// What hiring a 12-to-26 seater is actually like, city by city.
//
// WHY THIS FILE EXISTS
// --------------------
// The tempo traveller, Force Urbania and Maharaja families together build 576
// pages across fifteen cities. Measured against the closest sibling page with
// sitewide furniture excluded, they sit at 21.2% unique — and the reason is not
// that data is being withheld from the page. It is that there was none.
//
// Checked across vehicleTypeData.js: each of the fifteen city names appears
// exactly once in the whole file, in the VEHICLE_TYPE_CITIES list, and nowhere
// else. So a city page was a vehicle record with a place name substituted into
// it, 576 times.
//
// WHAT IS IN HERE, AND WHY THESE FOUR FIELDS
// ------------------------------------------
// The shape follows corporateCityLocal.js, which worked: five city-specific
// fields took that family from 5.1% to roughly 22% distinct in one change.
//
// The fields here are chosen for what actually decides a group booking, which
// is almost never the vehicle:
//
//   groupMix   what groups from this city travel for. A wedding fleet, a
//              pilgrimage departure and a corporate offsite are three different
//              bookings with three different failure modes.
//   boarding   where a vehicle this size can physically collect people. This is
//              the single most common thing that goes wrong, and it is invisible
//              on a booking form: a 17-seater cannot enter large parts of several
//              of these cities, so the pickup point moves and nobody is told.
//   terrain    what the roads out of this city do to a long-wheelbase vehicle,
//              and where the seating choice stops being about comfort.
//   localNote  the operational catch worth knowing before money changes hands.
//
// WHAT IS DELIBERATELY NOT IN HERE
// --------------------------------
// No specific no-entry hours, permit fees, parking charges or regulation
// citations. Those vary by vehicle class, change without notice, and differ
// between a tempo traveller and a 26-seater. Stating one as fact on 576 pages
// would be the toll-plaza mistake in a new place: a figure a reader cannot
// check, presented as though somebody had.
//
// What is stated instead is the operational reality — that a restriction exists
// and what it means for where the group gets on — which is true, useful, and
// what a driver would tell you.

export const groupVehicleCityLocal = {
  delhi: {
    groupMix:
      'The busiest group-hire city on this list and the most mixed. Wedding fleets moving ' +
      'between a farmhouse venue and two hotels, corporate offsites heading to Jaipur or the ' +
      'hills, and pilgrimage parties setting off for Haridwar, Vrindavan or Ayodhya — often the ' +
      'same week, from the same depot.',
    boarding:
      'The constraint is the old city rather than the traffic. A twelve or seventeen seater ' +
      'cannot work the lanes around Chandni Chowk, Chawri Bazar or much of Karol Bagh, so the ' +
      'pickup point moves to the nearest road that will take the length — and that is a detail ' +
      'worth agreeing before the morning, not discovering with twenty people and their luggage ' +
      'on a pavement.',
    terrain:
      'Everything south and east of the city is expressway and straightforward in any seating ' +
      'size. Agra is 230 km on the Yamuna Expressway. The decision only matters northward: once ' +
      'the road starts climbing past Chandigarh or Dehradun, a 26-seater and a 17-seater are no ' +
      'longer interchangeable.',
    localNote:
      'A single Delhi booking routinely crosses into Haryana or Uttar Pradesh within the first ' +
      'hour, and a commercial vehicle crossing a state line needs the right paperwork for that ' +
      'state. It is the operator’s job, not yours, but it is the reason a group gets stopped ' +
      'at a border post — so it is worth asking whoever quotes you whether the permit position ' +
      'is covered rather than assuming.',
  },

  agra: {
    groupMix:
      'Almost entirely day groups and the Golden Triangle leg. Parties arriving from Delhi for ' +
      'the Taj and Agra Fort, school and college trips, and Rajasthan circuits picking up here ' +
      'before Jaipur.',
    boarding:
      'The area immediately around the Taj Mahal is closed to ordinary vehicles, so no group ' +
      'arrives at the gate. The vehicle parks at a distance and the last stretch is on foot or ' +
      'by the electric shuttles that work that zone. For a group with elderly members this is ' +
      'the part of the day to plan around, and it is the thing most itineraries leave out.',
    terrain:
      'Flat and fast in every direction. Fatehpur Sikri is 40 km, Jaipur and Delhi are both ' +
      'comfortable half-days, and seating size is a question of cost and comfort rather than of ' +
      'whether the road allows it.',
    localNote:
      'The monuments here close on different days and the Taj is shut to visitors on Fridays. A ' +
      'group that has travelled from Delhi for a single morning has no second chance at it, so ' +
      'the closed day decides the date rather than the other way round.',
  },

  jaipur: {
    groupMix:
      'Wedding parties, Rajasthan circuit groups running on to Jodhpur, Udaipur or Jaisalmer, ' +
      'and the Golden Triangle arriving from Agra. Wedding season here moves more vehicles than ' +
      'tourism does.',
    boarding:
      'The walled city is the problem. The gates and the lanes inside them — around Hawa Mahal, ' +
      'Johari Bazaar, Tripolia — will not take a long-wheelbase vehicle through, and the ' +
      'approach to Amber Fort is congested enough that the drop point matters. Hotels outside ' +
      'the wall are straightforward; a haveli inside it is not.',
    terrain:
      'Open highway to Ahmedabad at 655 km, Bikaner at 330 and Gurgaon at 250. All of it is ' +
      'plains driving where any seating size works. The Aravalli stretches toward Udaipur and ' +
      'Mount Abu are the only places the length of the vehicle starts to matter.',
    localNote:
      'A Golden Triangle group changes guide at the Rajasthan line even when it keeps the same ' +
      'vehicle and driver, because a guide licence is issued by region. The car continues; the ' +
      'guide does not.',
  },

  chandigarh: {
    groupMix:
      'The easiest city on this list to move a group through, and largely a departure point ' +
      'rather than a destination. Corporate groups heading into Himachal, and families and ' +
      'friends setting off for Shimla, Manali, Dharamshala or Amritsar.',
    boarding:
      'A planned city on a sector grid, with wide roads and real parking. A 26-seater can ' +
      'collect from a sector address without any of the manoeuvring that makes a pickup in ' +
      'Varanasi or Jaipur an exercise in itself. If a group has a choice of where to assemble, ' +
      'this is the easiest of the fifteen.',
    terrain:
      'This is where the hills begin, and the seating decision is real from here on. Shimla, ' +
      'Dalhousie at 310 km, Chail at 110 — all of it is climbing on roads with hairpins that a ' +
      'longer vehicle takes in more than one movement. Amritsar at 230 km is the exception, flat ' +
      'the whole way.',
    localNote:
      'A group leaving Chandigarh for Himachal is crossing a state boundary within the first ' +
      'hour, which means the vehicle needs the right permit for Himachal Pradesh. On the Punjab ' +
      'side the same journey is unremarkable; the paperwork is what differs, and it is what gets ' +
      'checked at the barrier.',
  },

  shimla: {
    groupMix:
      'Arriving groups rather than departing ones — school trips, family parties and corporate ' +
      'offsites that came up from Chandigarh or Delhi — plus onward runs to Kufri, Narkanda and ' +
      'Manali.',
    boarding:
      'The centre of Shimla is not accessible to vehicles at all. The Mall and the Ridge are ' +
      'pedestrian, and everything arrives at the parking areas below and goes up on foot or by ' +
      'the lift. A group with luggage needs to know that before it arrives, because the walk is ' +
      'uphill and it is not short.',
    terrain:
      'Everything from here is mountain road. A 17-seater is already a large vehicle on these ' +
      'bends and a 26-seater is a genuine constraint on the narrower stretches beyond the town. ' +
      'For a group going further into Himachal rather than just to Shimla, two smaller vehicles ' +
      'are often the better answer than one large one.',
    localNote:
      'Winter changes the vehicle question entirely rather than just the comfort of it. Snow on ' +
      'the upper roads is a question of whether the road is open at all, and that is decided on ' +
      'the day by the people clearing it — not by an operator and not in advance.',
  },

  dehradun: {
    groupMix:
      'A staging city. Groups arriving by air or train and transferring onward to Mussoorie, ' +
      'Haridwar, Rishikesh or the Char Dham circuit, plus school groups to the valley schools ' +
      'and corporate parties heading up to Mussoorie.',
    boarding:
      'Straightforward by the standards of this list. The main roads take a large vehicle ' +
      'comfortably and the airport and railway station both have space to collect a group. The ' +
      'older bazaar areas around Paltan Bazaar are the exception.',
    terrain:
      'Mussoorie is 35 km and a continuous climb, which is the shortest distance on this page ' +
      'that genuinely argues for a smaller vehicle. Haridwar at 55 km is flat. Nainital at 290 km ' +
      'is a long day on hill roads for any seating size.',
    localNote:
      'For a group going on to the Char Dham shrines, this is where the trip’s real ' +
      'constraints start — those roads are narrow, the shrines have a season, and a vehicle that ' +
      'is comfortable on the Mussoorie road is not automatically the right one for Kedarnath. ' +
      'That is a conversation to have before booking rather than at Rishikesh.',
  },

  haridwar: {
    groupMix:
      'Pilgrimage, overwhelmingly, and in parties rather than pairs. Char Dham departures, Ganga ' +
      'Aarti groups, and extended families travelling together for a ceremony — which is a ' +
      'different booking from a tour, because the group size is fixed by the family and not by ' +
      'the vehicle.',
    boarding:
      'Har Ki Pauri and the ghats around it cannot be reached by a vehicle of this size, and ' +
      'during the evening aarti the whole area is dense with people on foot. Groups are dropped ' +
      'back from the ghats and walk in. Getting out afterwards is slower than getting in, ' +
      'because several thousand people leave at once.',
    terrain:
      'Rishikesh and Dehradun are both short, flat runs. Mussoorie at 90 km climbs. The Char Dham ' +
      'roads beyond are a different category of driving altogether and the vehicle choice there ' +
      'is an operational decision rather than a comfort one.',
    localNote:
      'Haridwar fills completely at certain points in the Hindu calendar, and on those dates the ' +
      'constraint is not the vehicle but the roads and where it can stop. A group travelling then ' +
      'should expect the drop point to be further out than usual, and should ask rather than ' +
      'assume.',
  },

  rishikesh: {
    groupMix:
      'Two quite separate kinds of group. Adventure parties — rafting, camping, corporate ' +
      'team trips — and pilgrimage groups using the town as the start of the Char Dham route. ' +
      'The first wants to be near the river; the second wants to leave early.',
    boarding:
      'The lanes around Laxman Jhula and Tapovan are narrow and the bridges are foot crossings, ' +
      'so a group staying on that side is collected from the nearest road that takes the vehicle. ' +
      'The rafting put-in points upstream are a drive from town on the gorge road, and that ' +
      'drive is part of the day whether or not anyone mentioned it.',
    terrain:
      'Flat to Haridwar and Dehradun. Everything north is the Himalaya, and on the gorge road ' +
      'toward Devprayag a long vehicle is working harder than a short one. For an adventure group ' +
      'the vehicle only has to reach the camp; for a yatra group it has to keep going for days.',
    localNote:
      'Rafting here stops every monsoon by administrative order, roughly from late June until the ' +
      'river drops in September. A group that has booked a vehicle around a rafting date inside ' +
      'that window has booked a vehicle for something that will not be running, and no operator ' +
      'can change that.',
  },

  lucknow: {
    groupMix:
      'Wedding parties, family gatherings and heritage groups working the Awadhi monuments, plus ' +
      'onward runs to Ayodhya and Varanasi which have grown considerably as pilgrimage routes.',
    boarding:
      'Hazratganj and the newer areas are fine for a large vehicle. The old city around Chowk ' +
      'and the Imambaras is not, and the lanes there are the reason a group ends up walking the ' +
      'last stretch. Hotel pickups are generally straightforward; a pickup inside the old city ' +
      'is not.',
    terrain:
      'Flat in every direction. Agra at 330 km, Varanasi and Ayodhya both comfortable, and ' +
      'nothing on these roads that argues against a larger vehicle beyond the cost of it.',
    localNote:
      'The Bara Imambara and the Residency keep their own visiting hours and closed days, and a ' +
      'group that has one day in the city will lose half of it if the order of the morning does ' +
      'not account for them.',
  },

  varanasi: {
    groupMix:
      'Pilgrimage and heritage in roughly equal measure, with Sarnath as a standard addition and ' +
      'Ayodhya and Prayagraj as common onward legs. Groups here are often multi-generational, ' +
      'which changes what the vehicle has to do.',
    boarding:
      'The old city is the most restrictive on this list. The lanes toward the ghats and the ' +
      'Kashi Vishwanath corridor cannot take a vehicle of any size, and the walk in is long ' +
      'enough to matter for a group with elderly members. Every group is dropped at a distance ' +
      'and goes in on foot, and anyone who has not been told that finds out at five in the ' +
      'morning on the way to a boat.',
    terrain:
      'Flat. Sarnath is a short run, Prayagraj and Ayodhya are straightforward, and the roads ' +
      'place no limit on the seating size.',
    localNote:
      'The thing a group most often wants here — the dawn boat ride — starts before the city is ' +
      'awake, and the pickup time is dictated by sunrise rather than by preference. A vehicle ' +
      'booked for a civilised hour is a vehicle booked too late.',
  },

  ahmedabad: {
    groupMix:
      'Corporate and family groups, with the Statue of Unity now the single most common group ' +
      'destination from the city, and Rajasthan circuits running north through Udaipur and ' +
      'Mount Abu.',
    boarding:
      'Wide roads across most of the newer city, and comfortable for a large vehicle. The pols — ' +
      'the dense old quarters — are the exception, and a heritage walk group there is collected ' +
      'from outside rather than from the door.',
    terrain:
      'Open highway in every direction that matters. Udaipur at 260 km and Mount Abu at 225 are ' +
      'both long but easy days, and the Statue of Unity is a comfortable day return. Seating size ' +
      'is a budget question here rather than a road one.',
    localNote:
      'Gujarat is a dry state, which changes what a corporate group plans around and occasionally ' +
      'surprises organisers arriving from elsewhere. It is better raised at the planning stage ' +
      'than discovered at the venue.',
  },

  jodhpur: {
    groupMix:
      'Rajasthan circuit groups, wedding parties — the city has become a destination wedding ' +
      'market in its own right — and onward runs to Jaisalmer and Udaipur.',
    boarding:
      'The old blue city below Mehrangarh is a maze of narrow lanes that will not take a vehicle ' +
      'this size, and the approach road up to the fort is steep and tight. A group staying in a ' +
      'haveli inside the old city walks to and from a drop point, and the distance is worth ' +
      'checking before the booking rather than after.',
    terrain:
      'Desert highway, flat and fast. Jaisalmer and Udaipur are both long single days. The only ' +
      'constraint on the vehicle is the heat, which is a real consideration from April through ' +
      'June for a full load of people.',
    localNote:
      'Mehrangarh is the one thing every group comes for, and the fort’s own approach and ' +
      'parking arrangement sets the shape of the morning. Arriving early matters more here than ' +
      'in most of these cities, because the climb is exposed and it gets hot quickly.',
  },

  udaipur: {
    groupMix:
      'Destination weddings above everything else, then Rajasthan circuit groups and corporate ' +
      'offsites drawn by the lake hotels. A wedding here routinely needs a fleet rather than a ' +
      'vehicle.',
    boarding:
      'The lanes around the City Palace, Jagdish Temple and the lake-facing hotels are narrow ' +
      'and often one-way, and a 17-seater cannot reach many of the places a group is actually ' +
      'staying. The practical answer is a drop point and a short transfer, and the hotels know ' +
      'the arrangement even when the booking does not mention it.',
    terrain:
      'The Aravalli roads out of Udaipur toward Mount Abu and Kumbhalgarh climb and twist, which ' +
      'is the first place on a Rajasthan circuit where the length of the vehicle costs time. ' +
      'Jodhpur and Ahmedabad are both straightforward.',
    localNote:
      'A wedding fleet here is a logistics problem rather than a transport one — guests arriving ' +
      'across two or three days from different airports, and venues that a large vehicle cannot ' +
      'reach. It is worth briefing an operator on the whole shape of it rather than booking ' +
      'vehicles one at a time.',
  },

  amritsar: {
    groupMix:
      'The Golden Temple accounts for most of it, in parties of every size, with the Wagah ' +
      'border ceremony as the standard afternoon addition and Jallianwala Bagh close by.',
    boarding:
      'The area immediately around the Golden Temple is pedestrian and groups are dropped at the ' +
      'designated approach, walking the last stretch — which is expected and part of the visit ' +
      'rather than an inconvenience. The old city lanes behind it will not take a large vehicle.',
    terrain:
      'Flat and fast. Chandigarh is 230 km of good road, Delhi is a long but easy day, and ' +
      'Dharamshala is where the climbing starts. Nothing here constrains the seating size.',
    localNote:
      'The Wagah ceremony happens once a day in the late afternoon and the approach fills well ' +
      'before it starts. A group that leaves Amritsar on the hour it seems sensible to leave will ' +
      'be parking a long way out. The departure time is set by the crowd rather than by the ' +
      'distance.',
  },

  manali: {
    groupMix:
      'Arriving groups almost entirely — friends, families, corporate offsites and school trips ' +
      'coming up from Delhi or Chandigarh — with onward runs to Solang, Rohtang and, for the ' +
      'properly committed, Spiti and Leh.',
    boarding:
      'The Mall Road area is congested and the hotel lanes off it are narrow, so a large vehicle ' +
      'collects from the main road rather than the door. Old Manali and Vashisht are tighter ' +
      'again. For a group with luggage the distance from the vehicle to the room is a real part ' +
      'of the arrival.',
    terrain:
      'This is the hardest driving on this list and the seating decision matters most here. The ' +
      'roads beyond the town toward Rohtang and Spiti are narrow, high and unforgiving of length, ' +
      'and a 26-seater is the wrong vehicle for a good deal of it. Two smaller vehicles are ' +
      'frequently the better answer.',
    localNote:
      'The high roads out of Manali are seasonal, and whether the Rohtang or Spiti route is open ' +
      'at all is decided by snow rather than by a calendar. A group that has planned a day beyond ' +
      'the tunnel should treat it as conditional, and should ask on the day rather than relying ' +
      'on what was true last year.',
  },
};

/** The local record for a city, matched case-insensitively, or null. */
export function getGroupVehicleCityLocal(city) {
  if (!city) return null;
  const key = String(city).toLowerCase().trim().replace(/\s+/g, '-');
  return groupVehicleCityLocal[key] || null;
}

export default groupVehicleCityLocal;
