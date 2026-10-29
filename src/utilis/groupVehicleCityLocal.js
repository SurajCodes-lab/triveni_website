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

  // ── The remaining nine cities, added once the per-vehicle measurement showed
  //    that within-family differentiation is where this family actually loses.
  //    Same four fields, same rule about what is not in them.

  ajmer: {
    groupMix:
      'Pilgrimage above everything else — groups arriving for the Dargah Sharif, very often on a ' +
      'route that takes in Pushkar on the same day — together with Rajasthan circuit parties ' +
      'breaking the Jaipur to Jodhpur run here.',
    boarding:
      'The Dargah sits inside the dense old quarter and the lanes approaching it will not take a ' +
      'long-wheelbase vehicle through. Groups are set down at a distance and walk the last stretch ' +
      'in through the bazaar. That walk is the part of the day to plan around if anyone in the ' +
      'party cannot manage distance on foot, and it is what most itineraries leave out.',
    terrain:
      'Flat and fast on every approach: 135 km of good highway from Jaipur, 390 km from Delhi. The ' +
      'only hill is local — the 14 km across to Pushkar crosses a pass, and while the road is ' +
      'well made it is slow, so a plan that treats Ajmer and Pushkar as the same stop ' +
      'underestimates the gap between them.',
    localNote:
      'Ajmer and Pushkar are usually booked as one trip and they are two stops with two different ' +
      'vehicle problems. Which of the two the group sleeps in decides where the vehicle can wait ' +
      'overnight and how early the morning has to start.',
  },

  pushkar: {
    groupMix:
      'Small-group tourism and pilgrimage, almost always combined with Ajmer, and a noticeably ' +
      'higher share of foreign and independent groups than the rest of Rajasthan sees.',
    boarding:
      'The town is built tight around the lake and its ghats, and the bazaar lane through the ' +
      'middle of it is not a road a group vehicle uses. Vehicles stop at the edge of town and ' +
      'everything past that point is on foot. For a hotel near the ghats the walk with luggage is ' +
      'the thing to ask about before booking rather than after.',
    terrain:
      'Good highway from Jaipur as far as Ajmer — 150 km in total to Pushkar — and then the pass. ' +
      'Nothing here punishes a long vehicle, but the last stretch is slow, and it is why an ' +
      'arrival time worked out from the highway distance alone comes out early.',
    localNote:
      'For the week around Kartik Purnima the town holds the camel fair and becomes a different ' +
      'place: full, with movement around the lake and the fairground managed rather than free. A ' +
      'group arriving then needs its vehicle and its set-down point settled well in advance. A ' +
      'group that came for a quiet Pushkar should avoid that week.',
  },

  mathura: {
    groupMix:
      'Pilgrimage, in large numbers, and a high proportion of it arriving and leaving on the same ' +
      'day. Groups come for Mathura and Vrindavan together, most often from Delhi on the ' +
      'expressway or up from Agra.',
    boarding:
      'Vrindavan is the constraint rather than Mathura. The lanes around the principal temples ' +
      'take nothing larger than an auto or an e-rickshaw, so the group vehicle stops well short ' +
      'and the party transfers or walks. Mathura town is manageable, though the older streets are ' +
      'not, and the two towns sit close enough together that an itinerary treats them as one stop ' +
      'while the vehicle has to treat them as two.',
    terrain:
      'Flat throughout, and fast: 180 km from Delhi on the Yamuna Expressway, 58 km from Agra. ' +
      'Seating size here is a question of cost and comfort, not of what the road will allow.',
    localNote:
      'Holi and Janmashtami fill this whole area, and those are the dates most groups want. On ' +
      'them the question is not whether a vehicle can be booked but where it can stand and how ' +
      'far the group will walk, and the honest answer is further than usual.',
  },

  ayodhya: {
    groupMix:
      'Almost entirely pilgrimage, and much of it in large parties — temple groups, extended ' +
      'families travelling together, and organised tours running Lucknow to Ayodhya to Varanasi.',
    boarding:
      'The temple precinct has a vehicle perimeter and the parking sits away from it, so no group ' +
      'is set down at the entrance. The walk in is part of the visit and it is longer than most ' +
      'groups expect. Given how much of the traffic here is elderly pilgrims, that walk is the ' +
      'one thing worth planning the day around.',
    terrain:
      'Good national highway on every approach — 135 km from Lucknow, 200 km from Varanasi, 630 km ' +
      'from Delhi — and recently upgraded. There is no terrain constraint on vehicle size at all.',
    localNote:
      'This is a destination whose visitor numbers changed very recently and whose arrangements are ' +
      'still settling. Where a vehicle may wait, and for how long, is more variable here than in a ' +
      'long-established pilgrimage town, so a group with a fixed onward departure should leave ' +
      'more slack than the distances suggest.',
  },

  dharamshala: {
    groupMix:
      'Unusually mixed. Monastery and Tibetan-community visitors, trekking and yoga groups heading ' +
      'for McLeod Ganj and the villages above it, school and college parties, and cricket crowds ' +
      'when there is a match at the stadium.',
    boarding:
      'Dharamshala itself is straightforward. McLeod Ganj above it is not: the road up is narrow ' +
      'and climbing, and the village at the top has little room for a large vehicle to turn or ' +
      'wait. Bhagsu and Dharamkot above that are narrower again. A group staying in the upper ' +
      'village frequently makes the last stretch in something smaller, and that is better arranged ' +
      'in advance than discovered on the bends.',
    terrain:
      '240 km from Chandigarh and 475 km from Delhi, good highway for most of it and well-made ' +
      'mountain road after Una, so the difficult driving here is local rather than on the ' +
      'approach. The run across to Manali is a different matter — 235 km of continuous mountain ' +
      'road, narrow and slow through the Baijnath and Mandi stretch, which makes it a full day ' +
      'rather than the half-day the distance implies.',
    localNote:
      'The distinction that matters is between Dharamshala and McLeod Ganj, which are spoken of as ' +
      'one place and are not. A few kilometres and a steep climb separate them, and very nearly ' +
      'every vehicle-size question in this area turns on which of the two the group is staying in.',
  },

  mussoorie: {
    groupMix:
      'Family and friend groups out of Delhi, school trips in volume, and short-break parties ' +
      'coming up from Dehradun. Weekends dominate, and they dominate heavily.',
    boarding:
      'The Mall is closed to through traffic, so vehicles use the parking at either end and the ' +
      'group walks in. That is simply how the town works rather than an inconvenience, but it does ' +
      'mean a hotel\'s distance from a parking area matters more than its address suggests — and ' +
      'on a weekend those parking areas fill.',
    terrain:
      '35 km up from Dehradun on a well-maintained road with sharp hairpin bends, 290 km from ' +
      'Delhi in total. The climb is short and the bends are tight, and a 26-seater will take it ' +
      'slowly. For a large group staying above the Mall, two smaller vehicles are often the ' +
      'better answer.',
    localNote:
      'Mussoorie is close enough to Dehradun that groups treat the pair as one trip, and the 35 km ' +
      'between them is an hour of mountain road rather than a transfer. Planning a late arrival ' +
      'into Dehradun and a same-evening run up the hill is the commonest way a first day here ' +
      'goes wrong.',
  },

  nainital: {
    groupMix:
      'Family groups and school parties out of Delhi and the western plains, plus Kumaon circuit ' +
      'tours using the town as a base for Bhimtal, Mukteshwar or Ranikhet.',
    boarding:
      'The Mall along the lake is restricted and large vehicles park away from the centre rather ' +
      'than at the hotel door. A group with luggage should expect a walk or a short local transfer ' +
      'at the end of the drive, and on a peak weekend the parking is the real constraint on the ' +
      'whole arrival.',
    terrain:
      '300 km from Delhi, good highway as far as Haldwani, then 30 km of winding hill road with ' +
      'hairpin bends up to the lake. That last half-hour is the entire terrain question here: ' +
      'comfortable in a 12- or 17-seater, slow in anything longer.',
    localNote:
      'The approach is easy and the arrival is not, which catches groups out in a particular way. ' +
      'The drive gets planned from the highway distance, and then the last 30 km, the parking and ' +
      'the walk together take far more time than the map allowed for.',
  },

  jaisalmer: {
    groupMix:
      'Desert tourism, and sharply seasonal. Camp groups, wedding parties through the winter, ' +
      'photography and heritage tours, and Rajasthan circuits arriving across from Jodhpur.',
    boarding:
      'The fort is a living fort and its lanes take nothing larger than a two-wheeler or a small ' +
      'auto. A group staying inside it is set down at the parking below and walks up with whatever ' +
      'it is carrying, which is a real consideration rather than a detail. Desert camps outside ' +
      'town are reached by narrower approach roads with sand at the edges, where a long vehicle ' +
      'needs a driver who knows where it can be turned.',
    terrain:
      '285 km from Jodhpur straight across the Thar on flat highway, which makes it one of the ' +
      'easier long drives in Rajasthan for a large vehicle. From Delhi it is 780 km and not a ' +
      'single day with a group aboard. Nothing in the terrain limits seating size here; the ' +
      'distances are what limit the plan.',
    localNote:
      'Everything here is organised around the heat. The usable season is winter, and within a day ' +
      'the desert programme happens early and late rather than in the middle. A vehicle schedule ' +
      'copied from a Delhi or Jaipur itinerary will put the group out in the open at the wrong ' +
      'hours.',
  },

  'mount-abu': {
    groupMix:
      'Family and pilgrimage groups — the Dilwara temples and the Brahma Kumaris campus both draw ' +
      'organised parties — together with Gujarat and Rajasthan holiday traffic, this being the ' +
      'only hill station either state has.',
    boarding:
      'The town is small and built around Nakki Lake, and the central stretch is congested in the ' +
      'evenings when everyone is out. A large vehicle sets the group down and then parks away from ' +
      'the lake rather than waiting beside it. Dilwara is a short drive out and presents no ' +
      'difficulty.',
    terrain:
      'This is the defining fact about Mount Abu: the last 27 km up from Abu Road is a continuous ' +
      'climb of hairpin bends. The ghat is well maintained and it is slow, and it decides the ' +
      'arrival time rather than the 225 km from Ahmedabad or the 165 km from Udaipur that come ' +
      'before it. A 26-seater will make the climb and will take noticeably longer over it than a ' +
      '17-seater.',
    localNote:
      'Arrival time is the thing to get right. Groups budget for the highway and not for the ghat, ' +
      'and then climb it after dark on their first day. Timing that climb for daylight is worth an ' +
      'hour of rearranging elsewhere in the plan.',
  },
};

/** The local record for a city, matched case-insensitively, or null. */
export function getGroupVehicleCityLocal(city) {
  if (!city) return null;
  const key = String(city).toLowerCase().trim().replace(/\s+/g, '-');
  return groupVehicleCityLocal[key] || null;
}

export default groupVehicleCityLocal;
