/**
 * Corridor notes for the 63 journeys that no existing record covers.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * The three group-vehicle families publish 979 route pages. Measured against
 * the closest sibling page with sitewide furniture excluded:
 *
 *   route pages carrying drive content   810   17.5% unique
 *   route pages carrying none            169    6.8% unique
 *
 * The 169 were the weakest pages on the site. They are 63 journeys, and all 63
 * belong to the nine cities added to these families later — Ayodhya, Jaisalmer,
 * Mathura, Mount Abu, Mussoorie, Nainital, Dharamshala — whose onward routes
 * were never in `distanceData` and are not in the 272 stored route
 * descriptions either. So `getCorridorNotes` had nothing to return, and the
 * only thing those pages gained was the per-vehicle block, which is identical
 * across a family and cost them 1.1 points.
 *
 * 53 of the 63 render on all three vehicles, so these records cover 159 of the
 * 169 pages. The remaining ten are yatra packages, which belong with the Char
 * Dham family.
 *
 * WHAT IS DELIBERATELY NOT IN HERE
 * --------------------------------
 * No distances and no drive times. The repository holds neither for any of
 * these 63 journeys — that absence is the reason the pages were empty — and a
 * kilometre figure a reader cannot check, presented as though somebody had
 * measured it, is the toll-plaza mistake in a new place. The pages already
 * render the per-kilometre rate and the local package allowance from the rate
 * card; nothing here adds a number to that.
 *
 * What is written instead is what a driver would tell you and a reader can
 * verify on the day: what the road is like, when the trip is worth making, and
 * the operational catch that decides the plan. Where a season is governed by
 * something administrative — a shrine's opening calendar, a festival, the
 * monsoon — the note says a calendar governs it rather than inventing dates.
 */

import { getWeek56CorridorNotes } from './week56CorridorNotes';

export const corridorNotesSupplement = {
  // ─── Ayodhya ───────────────────────────────────────────────────────────
  'ayodhya-to-lucknow': {
    roadCondition:
      'Good four-lane national highway the whole way, and the easiest drive in this group. ' +
      'No terrain constraint on vehicle size.',
    bestTime: 'Year-round. The plains are hot through May and June, so an early start helps.',
    localTip:
      'This is the airport run for most Ayodhya groups. The temple precinct has a vehicle ' +
      'perimeter with parking set back from it, so build the walk in and out into the ' +
      'timing rather than the drive.',
  },
  'ayodhya-to-varanasi': {
    roadCondition:
      'National highway throughout, in good condition. The last stretch into Varanasi is ' +
      'the slow part — the city is congested and the ghats are not reachable by a large vehicle.',
    bestTime:
      'October to March is comfortable. Avoid the peak summer weeks if the group includes ' +
      'elderly pilgrims.',
    localTip:
      'A tempo traveller cannot work the lanes of the old city, so the set-down point for ' +
      'the ghats is a walk away. Groups that booked a dawn boat ride should agree where the ' +
      'vehicle waits the night before, not on the morning.',
  },
  'ayodhya-to-prayagraj': {
    roadCondition: 'Good highway, flat and fast, with no climbing or narrow sections.',
    bestTime:
      'October to March. During a Magh Mela or Kumbh year the city and its approaches are ' +
      'managed rather than free-flowing, and that governs the plan more than the road does.',
    localTip:
      'At Sangam the parking is held well back from the water during mela periods and the ' +
      'last stretch is on foot or by a shuttle. Ask what is in force for your dates.',
  },
  'ayodhya-to-gorakhpur': {
    roadCondition: 'Good national highway across the plains, straightforward for any seating size.',
    bestTime: 'October to March. Heavy monsoon weeks can slow the secondary links.',
    localTip:
      'Usually booked as the onward leg to the Nepal border or to Kushinagar rather than as ' +
      'a destination in itself, so confirm whether the vehicle is continuing — a border run ' +
      'needs paperwork a normal outstation trip does not.',
  },
  'ayodhya-to-naimisharanya': {
    roadCondition:
      'Highway for most of it, then narrower district roads for the final approach. ' +
      'Comfortable in a 12 or 17 seater; a 26 seater is slower on the last stretch.',
    bestTime: 'October to March, and it is a single long day rather than an overnight trip.',
    localTip:
      'A smaller pilgrimage town with limited parking near the temple complex, so a large ' +
      'vehicle sets down and waits elsewhere. Plan the midday break — there is less around ' +
      'the site than groups expect.',
  },
  'ayodhya-to-chitrakoot': {
    roadCondition:
      'Mixed. Good highway for the long middle section, then slower regional roads, and the ' +
      'sites themselves are spread out once you arrive.',
    bestTime:
      'October to March. The hills and ravines here are at their best after the monsoon has ' +
      'cleared.',
    localTip:
      'Chitrakoot is a cluster of sites rather than one stop, and the distances between them ' +
      'add up over a day, so a vehicle that stays with the group is worth more here than on a ' +
      'single-temple trip.',
  },
  'ayodhya-to-lucknow-ayodhya': {
    roadCondition:
      'Good four-lane highway in both directions. The easiest circuit in this group and ' +
      'comfortable in any seating size.',
    bestTime: 'Year-round, with an early start through the hot months.',
    localTip:
      'Usually run as a same-day return for a group flying into Lucknow, which makes the ' +
      'airport pickup time the thing that decides everything else. Build in the walk at the ' +
      'temple perimeter before fixing a return flight.',
  },
  'ayodhya-to-ayodhya-varanasi-prayagraj': {
    roadCondition:
      'Good highway between all three cities. The driving is easy; the congestion inside ' +
      'Varanasi and around the Sangam is what costs time.',
    bestTime:
      'October to March. In a mela year the Prayagraj leg is governed by whatever ' +
      'arrangements are in force rather than by the road.',
    localTip:
      'Three pilgrimage cities in one booking, and in all three the vehicle stops short of ' +
      'the place the group came to see. Deciding which city the group sleeps in settles where ' +
      'the vehicle can stand overnight and how early each morning starts.',
  },

  // ─── Mathura ───────────────────────────────────────────────────────────
  'mathura-to-vrindavan': {
    roadCondition: 'A short, flat hop on a good road. No constraint from the route itself.',
    bestTime:
      'October to March is comfortable. Holi and Janmashtami fill the whole area, and those ' +
      'are the dates most groups want.',
    localTip:
      'Vrindavan is the constraint, not the road. The lanes around the main temples take ' +
      'nothing larger than an auto or an e-rickshaw, so a group vehicle stops well short and ' +
      'the party walks or transfers. On a festival date that walk is considerably longer.',
  },
  'mathura-to-govardhan': {
    roadCondition: 'Flat and easy on a decent road, with the usual small-town congestion at the end.',
    bestTime:
      'October to March. Guru Purnima and Govardhan Puja bring very large crowds and the ' +
      'parikrama route is closed to vehicles then.',
    localTip:
      'The parikrama around the hill is done on foot and takes most of a day at walking pace. ' +
      'Groups that planned it as a short stop find the vehicle waiting far longer than the ' +
      'itinerary said.',
  },
  'mathura-to-gokul': {
    roadCondition: 'Short and flat, on ordinary roads that present no difficulty.',
    bestTime: 'October to March, and it combines naturally with Mathura and Vrindavan in one day.',
    localTip:
      'The older parts of Gokul and Mahavan are narrow, so the vehicle waits at the edge. ' +
      'This is a half-day stop rather than a destination, and it is worth confirming it is ' +
      'actually in the itinerary rather than assumed.',
  },
  'mathura-to-barsana-nandgaon': {
    roadCondition:
      'Flat rural roads in reasonable condition, narrowing in the villages themselves where ' +
      'a long-wheelbase vehicle has little room to turn.',
    bestTime:
      'October to March. Lathmar Holi at Barsana and Nandgaon is the draw, and in that week ' +
      'both villages are effectively closed to ordinary vehicle movement.',
    localTip:
      'Both temples sit on hills with stepped approaches. The climb, not the drive, is what ' +
      'decides whether the whole group can take part, and it is the thing most itineraries ' +
      'leave out.',
  },
  'mathura-to-agra': {
    roadCondition:
      'Good highway, fast and flat in both directions. One of the easier short corridors ' +
      'anywhere on this network.',
    bestTime:
      'October to March. The Taj is closed to visitors on Fridays, which decides the date ' +
      'rather than the other way round.',
    localTip:
      'The area immediately around the Taj is closed to ordinary vehicles, so the group is ' +
      'set down at a distance and completes the last stretch on foot or by electric shuttle. ' +
      'For a group with elderly members that is the part of the day to plan around.',
  },
  'mathura-to-agra-fatehpur-sikri': {
    roadCondition:
      'Good highway to Agra and a well-surfaced road onward to Fatehpur Sikri, which sits on ' +
      'a low ridge with a short climb at the end.',
    bestTime:
      'October to March. Fatehpur Sikri is exposed and has very little shade, so it is a poor ' +
      'choice in the middle of a hot day.',
    localTip:
      'Fatehpur Sikri has a vehicle perimeter with a shuttle for the final approach, and the ' +
      'site is larger on foot than it looks. Added to a Taj morning this becomes a long day, ' +
      'and it works better with an early start than a late one.',
  },
  'mathura-to-mathura-vrindavan-govardhan': {
    roadCondition:
      'Flat and short between all three, on good roads. The driving is the easy part of this ' +
      'itinerary.',
    bestTime:
      'October to March. During Holi and Janmashtami all three fill at once and movement ' +
      'between them slows considerably.',
    localTip:
      'Three stops, and at each one the vehicle gets closer to the town than to the temple. ' +
      'Budget the walking rather than the mileage: Vrindavan is lanes, Govardhan is a ' +
      'parikrama on foot, and only Mathura itself takes the vehicle reasonably close.',
  },
  'mathura-to-delhi': {
    roadCondition:
      'Expressway for nearly all of it — a fast, flat, comfortable run with no terrain ' +
      'constraint on seating size.',
    bestTime: 'Year-round. Winter fog can slow early-morning departures to a crawl.',
    localTip:
      'Most groups make this the return leg of a day trip out of Delhi. On a winter morning ' +
      'the fog decides the timing, so a fixed evening flight and a late Vrindavan departure ' +
      'is the combination that goes wrong.',
  },

  // ─── Jaisalmer ─────────────────────────────────────────────────────────
  'jaisalmer-to-jodhpur': {
    roadCondition:
      'Flat, straight highway across the Thar in good condition. One of the easier long ' +
      'desert drives, and it takes any seating size comfortably.',
    bestTime:
      'October to March. The desert is punishing from April to June and a mid-day departure ' +
      'in that window is a mistake.',
    localTip:
      'Both ends have a living fort with lanes no group vehicle enters, so plan the set-down ' +
      'at each. A group staying inside either fort walks up with its luggage.',
  },
  'jaisalmer-to-bikaner': {
    roadCondition:
      'Long, flat desert highway, generally good, with very little between the two cities. ' +
      'No climbing and no narrow sections.',
    bestTime: 'October to March. Outside that window this is a hard drive in the heat.',
    localTip:
      'There is a long stretch with few facilities, so fuel, water and a planned stop matter ' +
      'more here than on a comparable drive elsewhere. Confirm with the driver where the break ' +
      'will be rather than leaving it to the day.',
  },
  'jaisalmer-to-jaipur': {
    roadCondition:
      'Good highway for the full length, flat throughout, passing through desert and then ' +
      'open country. Long but undemanding.',
    bestTime: 'October to March, and it is a full day with a group aboard rather than a half-day.',
    localTip:
      'At the Jaipur end the walled city is the constraint — the gates and the lanes inside ' +
      'them will not take a long-wheelbase vehicle through, so a haveli inside the wall needs ' +
      'the drop point agreed in advance.',
  },
  'jaisalmer-to-sam-sand-dunes': {
    roadCondition:
      'A short run on a good road, then an approach where sand encroaches at the edges. ' +
      'A long vehicle needs a driver who knows where it can turn.',
    bestTime:
      'October to March. Within the day the dunes are a late-afternoon and evening trip, not ' +
      'a midday one.',
    localTip:
      'Everything here is organised around sunset, and the access road is busiest in the hour ' +
      'before it. A schedule copied from a city itinerary will put the group out in the open ' +
      'at the wrong hours.',
  },
  'jaisalmer-to-khuri-dunes': {
    roadCondition:
      'Quieter and narrower than the Sam approach, on a reasonable road with sandy verges ' +
      'near the camps.',
    bestTime: 'October to March, again weighted to late afternoon and evening.',
    localTip:
      'Khuri is the calmer alternative to Sam and the camps are more spread out, so the exact ' +
      'camp decides the final approach. Groups wanting quiet should ask which of the two they ' +
      'have actually been booked into.',
  },
  'jaisalmer-to-tanot-mata-longewala': {
    roadCondition:
      'Good, very empty desert road with long open stretches and almost nothing along the way.',
    bestTime:
      'October to March, as a full-day return. Not a trip to attempt in the hot months.',
    localTip:
      'This is a border area, so access is governed by what the authorities permit on the day ' +
      'and identification is required. Confirm the position before the date is fixed rather ' +
      'than at the checkpoint.',
  },
  'jaisalmer-to-jaisalmer-jodhpur-bikaner': {
    roadCondition:
      'Flat desert highway throughout, in good condition between all three cities. The ' +
      'distances are long and the driving is easy.',
    bestTime: 'October to March. This circuit is not realistic in the summer heat.',
    localTip:
      'Three forts, and at each the vehicle stops below and the group goes up on foot. Which ' +
      'city the group sleeps in on each night decides the whole shape of this itinerary, so ' +
      'settle that before the route.',
  },
  'jaisalmer-to-udaipur-mount-abu': {
    roadCondition:
      'Good highway for the long desert section, then hill roads at the end: the Mount Abu ' +
      'leg finishes with a continuous climb of hairpin bends.',
    bestTime:
      'October to March. The desert end sets the season and the hill end is pleasant for ' +
      'longer.',
    localTip:
      'The ghat up to Mount Abu is well made and slow, and it decides the arrival time rather ' +
      'than the highway before it. Plan that climb for daylight even if it means rearranging ' +
      'an earlier part of the day.',
  },

  // ─── Mount Abu ─────────────────────────────────────────────────────────
  'mount-abu-to-udaipur': {
    roadCondition:
      'A winding descent off the plateau for the first stretch, then good road all the way. ' +
      'The descent is the slow part and it comes first.',
    bestTime: 'October to March is the comfortable window; the hill station stays pleasant longer.',
    localTip:
      'Udaipur\'s old city around the lakes is tight for a large vehicle, so a hotel near Lake ' +
      'Pichola means a set-down and a short walk. Worth asking before booking rather than after.',
  },
  'mount-abu-to-ahmedabad': {
    roadCondition:
      'The ghat down from the plateau, a continuous series of hairpin bends, then fast dual ' +
      'carriageway for the rest. Well maintained and slow at the start.',
    bestTime: 'October to March. Gujarat is hot from April, and the hill end is the pleasant part.',
    localTip:
      'Groups budget for the highway and forget the ghat, then drive it after dark on the ' +
      'return. Timing the descent for daylight is worth an hour of rearranging elsewhere.',
  },
  'mount-abu-to-jodhpur': {
    roadCondition:
      'Winding descent off the plateau, then good open highway across to Jodhpur with no ' +
      'further climbing.',
    bestTime: 'October to March, comfortably a single day.',
    localTip:
      'Jodhpur\'s blue city below the fort is a maze of lanes that will not take a group ' +
      'vehicle, so the pickup and drop move to the edge. A guesthouse in the old city means ' +
      'walking the last part with luggage.',
  },
  'mount-abu-to-ambaji': {
    roadCondition:
      'A short hill run down off the plateau on a good road, with bends for the first part ' +
      'and easy going after.',
    bestTime:
      'October to March. Bhadarvi Poonam brings very large numbers of pilgrims on foot and ' +
      'the approach roads are managed accordingly.',
    localTip:
      'During the main pilgrimage period walking pilgrims line the route and vehicle movement ' +
      'near the temple is restricted. A group arriving then should expect the vehicle to stop ' +
      'much further out than usual.',
  },
  'mount-abu-to-palanpur-ambaji': {
    roadCondition:
      'The ghat descent first, then good roads through Palanpur and on to Ambaji. ' +
      'Straightforward once off the hill.',
    bestTime: 'October to March, and it works as a single day with an early start.',
    localTip:
      'Usually booked as the rail connection — Palanpur is where groups join or leave a train ' +
      '— so the train time, not the sightseeing, is what the day has to be built around.',
  },
  'mount-abu-to-jaisalmer-jodhpur': {
    roadCondition:
      'Hill descent to begin with, then long flat desert highway in good condition for the ' +
      'rest. Easy driving over a long distance.',
    bestTime: 'October to March. The desert section rules out the hot months.',
    localTip:
      'A long multi-day circuit where each night\'s stop decides the next day\'s start. The ' +
      'Jaisalmer end is organised around sunset at the dunes, so work the itinerary backwards ' +
      'from that rather than forwards from Mount Abu.',
  },
  'mount-abu-to-udaipur-mount-abu-chittorgarh': {
    roadCondition:
      'Hill roads at the Mount Abu end and good highway between the other stops. Only the ' +
      'plateau climb and descent place any constraint on seating size.',
    bestTime: 'October to March. Chittorgarh is exposed and hot outside that window.',
    localTip:
      'Chittorgarh fort is very large and is covered by vehicle inside the walls, which is ' +
      'unusual and in this group\'s favour. Allow more time there than the itinerary suggests ' +
      '— it is not a one-hour stop.',
  },

  // ─── Mussoorie ─────────────────────────────────────────────────────────
  'mussoorie-to-dehradun': {
    roadCondition:
      'A short, well-maintained mountain road with sharp hairpin bends throughout the ' +
      'descent. Tight rather than long, and a 26 seater takes it slowly.',
    bestTime: 'Year-round. Winter brings occasional snow at the top end of the road.',
    localTip:
      'Groups treat Mussoorie and Dehradun as one place and the road between them as a ' +
      'transfer. It is an hour of mountain driving, and planning a late arrival into Dehradun ' +
      'with a same-evening run up the hill is the commonest way a first day goes wrong.',
  },
  'mussoorie-to-dhanaulti': {
    roadCondition:
      'A ridge road through deodar forest, narrow in places with a steady drop on one side. ' +
      'Scenic and slow, and two smaller vehicles often work better than one long one.',
    bestTime:
      'March to June and September to November. Snow closes or slows this road in deep winter.',
    localTip:
      'The eco-parks and viewpoints are strung out along the road rather than gathered in one ' +
      'place, so this is a day of short hops with the vehicle waiting repeatedly — worth saying ' +
      'before a group expects a single destination.',
  },
  'mussoorie-to-kanatal-chamba': {
    roadCondition:
      'Continuous hill driving on a narrow ridge road with bends throughout. Among the ' +
      'tighter roads in this group for a long-wheelbase vehicle.',
    bestTime:
      'March to June and September to November. Winter snow and monsoon landslips both affect ' +
      'this stretch.',
    localTip:
      'Camps around Kanatal sit off the main road on steep access tracks that a large vehicle ' +
      'frequently cannot complete. Ask how the last stretch to the specific camp is managed ' +
      'before the group is standing at the turning.',
  },
  'mussoorie-to-haridwar': {
    roadCondition:
      'Mountain road down to the valley, then good highway across the plain. The descent is ' +
      'the demanding part and it is at the start.',
    bestTime:
      'Year-round. Haridwar is very busy during Kanwar Yatra and movement near the ghats is ' +
      'restricted then.',
    localTip:
      'At Haridwar the ghats are closed to vehicles during aarti and the surrounding streets ' +
      'fill, so the set-down point and the pickup point are not the same place. Agree both ' +
      'with the driver beforehand.',
  },
  'mussoorie-to-rishikesh': {
    roadCondition:
      'Hill road down through Dehradun, then an easy run on good road into the valley. ' +
      'No difficulty after the descent.',
    bestTime:
      'September to June. River rafting stops every monsoon by administrative order, so a ' +
      'trip booked around rafting inside that window is booked for something that will not run.',
    localTip:
      'Rishikesh\'s riverside lanes and the footbridges are not vehicle territory, so an ashram ' +
      'stay means a walk at the end. Confirm which bank of the Ganga the accommodation is on — ' +
      'it changes the approach entirely.',
  },
  'mussoorie-to-dehradun-mussoorie-dhanaulti': {
    roadCondition:
      'All of it hill driving apart from Dehradun itself: hairpins up from the valley, then ' +
      'a narrow ridge road out to Dhanaulti. Slow throughout.',
    bestTime: 'March to June and September to November, with snow a factor at the Dhanaulti end.',
    localTip:
      'This circuit covers little ground and takes a full day, because the hours go into bends ' +
      'rather than distance. Groups reading it as three stops close together underestimate it ' +
      'consistently.',
  },
  'mussoorie-to-char-dham-yatra': {
    roadCondition:
      'Sustained high-mountain driving once past Dehradun, on roads that are narrow, exposed ' +
      'and slow, with surface quality varying by season and by recent weather.',
    bestTime:
      'The shrines\' own opening calendar governs this entirely — the route is only worth ' +
      'driving while they are open, and the monsoon weeks in between carry a real landslide risk.',
    localTip:
      'A 26 seater is the wrong vehicle for much of the Garhwal hill road and two smaller ' +
      'vehicles are frequently the right answer. Whether a given day\'s section is open is ' +
      'decided on the day by weather and the authorities, so treat the itinerary as ' +
      'conditional rather than fixed.',
  },

  // ─── Nainital ──────────────────────────────────────────────────────────
  'nainital-to-bhimtal-sattal-naukuchiatal': {
    roadCondition:
      'Short hill roads between the lakes, winding but in reasonable condition, with modest ' +
      'climbs and descents rather than sustained ones.',
    bestTime:
      'March to June and September to November. The lakes are at their best after the monsoon ' +
      'clears.',
    localTip:
      'Parking at each lake is limited and fills on a weekend, so the vehicle often sets down ' +
      'and moves on. This is a day of several short stops, not one destination.',
  },
  'nainital-to-ranikhet': {
    roadCondition:
      'Continuous hill road with long sections of bends through forest. Steady rather than ' +
      'severe, and comfortable in a 12 or 17 seater.',
    bestTime: 'March to June and September to November. Winter is cold and quiet but clear.',
    localTip:
      'Ranikhet is a cantonment town and much of what visitors come for is spread along the ' +
      'approach rather than gathered in a centre, so the vehicle stays with the group through ' +
      'the day rather than parking once.',
  },
  'nainital-to-kausani': {
    roadCondition:
      'A long hill drive with sustained bends and climbing. One of the longer mountain runs ' +
      'in this group and slow for its distance.',
    bestTime:
      'March to June and September to November, with the Himalayan views that are the point ' +
      'of Kausani clearest after the monsoon.',
    localTip:
      'The view is the destination and it depends entirely on the weather, so this is worth ' +
      'treating as a two-night stop rather than a passing one. A single cloudy morning is the ' +
      'whole trip in a day visit.',
  },
  'nainital-to-mukteshwar': {
    roadCondition:
      'Narrow hill road climbing steadily, with tight sections near the top where a long ' +
      'vehicle has little room.',
    bestTime: 'March to June and September to November. Snow is possible at this altitude in winter.',
    localTip:
      'The temple sits above the road with a stepped climb from the parking, and the drop at ' +
      'Chauli Ki Jaali nearby is unfenced in places. Worth knowing in advance for a group with ' +
      'children or anyone unsteady.',
  },
  'nainital-to-almora-jageshwar': {
    roadCondition:
      'Sustained hill driving on roads that narrow further on the Jageshwar approach through ' +
      'deodar forest. Slow for its distance.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Jageshwar is a dense cluster of small stone temples in a narrow valley with little ' +
      'room to park, so the vehicle waits below. Added to Almora this is a full day, and it ' +
      'is often sold as a half-day.',
  },
  'nainital-to-jim-corbett': {
    roadCondition:
      'Hill road down to the plain, then good road to the park gates. The driving is easy ' +
      'after the descent.',
    bestTime:
      'The park\'s own calendar governs this — zones open and close on fixed dates and the ' +
      'core areas are shut through the monsoon. Book the safari before the vehicle.',
    localTip:
      'Group vehicles do not enter the park. Safaris run in authorised vehicles from the gate, ' +
      'with permits issued in advance and in limited numbers, so the tempo traveller is the ' +
      'transfer and not the safari.',
  },
  'nainital-to-nainital-corbett-mukteshwar': {
    roadCondition:
      'Hill roads for the Nainital and Mukteshwar legs, easy road to the Corbett gates. ' +
      'The hill sections are what set the pace.',
    bestTime:
      'March to June and September to November, with the park\'s opening calendar deciding ' +
      'whether the Corbett leg is possible at all.',
    localTip:
      'This circuit combines a hill station, a national park and a high temple, and each wants ' +
      'a different time of day. The safari slot is the fixed point — build the rest around it ' +
      'rather than fitting it in.',
  },

  // ─── Dharamshala ───────────────────────────────────────────────────────
  'dharamshala-to-mcleodganj': {
    roadCondition:
      'A short, steep climb on a narrow road with little room to turn or wait at the top. ' +
      'Bhagsu and Dharamkot above it are narrower again.',
    bestTime: 'March to June and September to November. Winter brings snow and ice on the climb.',
    localTip:
      'Dharamshala and McLeod Ganj are spoken of as one place and are not — a few kilometres ' +
      'and a steep climb separate them. A group staying in the upper village frequently makes ' +
      'the last stretch in something smaller, and that is better arranged in advance than ' +
      'discovered on the bends.',
  },
  'dharamshala-to-dalhousie': {
    roadCondition:
      'Continuous mountain driving through the Kangra valley and up again, narrow and slow ' +
      'in sections, with surface quality varying by stretch.',
    bestTime:
      'March to June and September to November. Winter snow affects the higher parts of this ' +
      'route.',
    localTip:
      'A full day rather than the half-day the map suggests, because the hours go into bends. ' +
      'Dalhousie\'s own roads are a one-way loop in places, which decides where a large vehicle ' +
      'can set down.',
  },
  'dharamshala-to-khajjiar': {
    roadCondition:
      'Sustained hill road with a climb through forest at the end. Narrow in places and slow ' +
      'throughout.',
    bestTime: 'March to June and September to November. The meadow is often under snow in winter.',
    localTip:
      'Khajjiar is a single meadow with limited parking that fills early on a weekend, and ' +
      'there is little else there. It works better as a stop on the way to Dalhousie than as ' +
      'a destination in its own right.',
  },
  'dharamshala-to-chandigarh': {
    roadCondition:
      'Mountain roads down through the Kangra valley first, then good highway once past the ' +
      'foothills. The difficult driving is at the start and the fast driving at the end.',
    bestTime: 'Year-round. Winter fog on the plains can slow the Chandigarh end considerably.',
    localTip:
      'Usually the departure leg for a group flying or training out of Chandigarh, so the ' +
      'connection time governs the day. The descent is slower than the highway figures suggest, ' +
      'so leave more slack than the distance implies.',
  },
  'dharamshala-to-amritsar-golden-temple': {
    roadCondition:
      'Scenic mountain road down through the Kangra valley, then good highway across the ' +
      'Punjab plain from Pathankot onwards.',
    bestTime:
      'Year-round. Winter fog affects the plains section and the hill descent is best in ' +
      'daylight.',
    localTip:
      'The streets immediately around the Golden Temple are pedestrianised, so no group ' +
      'arrives at the entrance — the vehicle parks away and the last stretch is on foot, with ' +
      'shoes left before entering. Build that into the timing.',
  },
  'dharamshala-to-dharamshala-dalhousie-khajjiar': {
    roadCondition:
      'Mountain driving for effectively the whole circuit, with narrow and slow sections on ' +
      'every leg and a climb at each end of the Khajjiar stretch.',
    bestTime:
      'March to June and September to November. Snow affects the Dalhousie and Khajjiar legs ' +
      'in winter.',
    localTip:
      'Three hill stops with sustained driving between them, so the seating decision matters ' +
      'more here than on a plains circuit: a 26 seater will struggle on parts of this and two ' +
      'smaller vehicles are often the better answer.',
  },

  // ─── Delhi ─────────────────────────────────────────────────────────────
  'delhi-to-neemrana': {
    roadCondition:
      'Expressway and good highway for nearly all of it, flat and fast, with a short climb ' +
      'to the fort at the end.',
    bestTime: 'October to March. Winter fog can slow an early-morning departure.',
    localTip:
      'The fort-palace is built up a hillside in tiers and the final approach is steep and ' +
      'cobbled, with the vehicle stopping below. A popular day trip and wedding venue from ' +
      'Delhi, so weekends are busy and the parking fills.',
  },
  'delhi-to-badrinath': {
    roadCondition:
      'Good highway across the plains, then sustained high-mountain driving on narrow and ' +
      'exposed Garhwal roads where surface quality varies by season and with recent weather.',
    bestTime:
      'The shrine\'s own opening calendar governs this entirely, and the monsoon weeks within ' +
      'that window carry a real landslide risk on the upper sections.',
    localTip:
      'This is two or three days each way with a group aboard, not a long single drive. A 26 ' +
      'seater is the wrong vehicle for much of the hill road. Whether a given section is open ' +
      'is decided on the day by weather and the authorities, so the itinerary is conditional ' +
      'and the return date should carry slack.',
  },
};

/** The supplement record for a corridor, or null. Forward slugs only. */
export function getCorridorNotesSupplement(slug) {
  if (!slug) return null;
  // Week 56: a second batch covering the NCR origins and the newer hill and
  // regional journeys, which had no note of any kind and measured under 7%
  // distinct as a result. Same shape, same consumers, resolved here so every
  // family that already reads this getter picks them up unchanged.
  return corridorNotesSupplement[String(slug)] || getWeek56CorridorNotes(slug);
}

export default corridorNotesSupplement;
