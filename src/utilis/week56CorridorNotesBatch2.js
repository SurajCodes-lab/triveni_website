// src/utilis/week56CorridorNotesBatch2.js
//
// The second tier: journeys that already had prose, but prose written per
// DESTINATION and shared across every origin.
//
// WHAT THIS FIXES
// ---------------
// The records these routes resolve to carry four fields. Two of them, the
// overview and the list of stops, are already written per route and are good.
// The other two are not. The road condition is shared by destination, so
// twelve NCR pages carry the identical sentence "NH-44 is excellent dual
// carriageway to Ambala. Mountain roads begin after Kalka or Bilaspur", six
// share a Char Dham and Mussoorie sentence, and five share an NH-48 one. None
// of the forty-one carries a practical tip at all.
//
// So this file supplies exactly the two fields that were missing or shared,
// and leaves the overview and the stops untouched.
//
// ONE OF THE SHARED SENTENCES WAS ALSO WRONG
// ------------------------------------------
// "Mountain roads begin after Kalka or Bilaspur" is true for Shimla and for
// Manali. It is simply not true for Amritsar, which is flat the entire way on
// NH-44 through Ludhiana and Jalandhar, and it is not the right road for
// Dharamshala either, which leaves the highway at Jalandhar for Hoshiarpur.
// Four pages were telling a group planning a drive to Amritsar to expect
// mountain roads. Writing these per origin and per destination removes that as
// a side effect of removing the duplication.
//
// No toll figures, plaza names or distances are stated here, for the same
// reason as the first batch.

export const week56CorridorNotesBatch2 = {
  // ─── NCR to the Punjab plains: Amritsar, which is not a hill drive ────
  'noida-to-amritsar': {
    roadCondition:
      'Flat the whole way. Out of the NCR to NH-44 and then an uninterrupted dual carriageway ' +
      'through Karnal, Ludhiana and Jalandhar. There is no hill section on this route at all.',
    bestTime:
      'October to March. December and January bring dense fog to this corridor, which is the ' +
      'one genuine hazard on it.',
    localTip:
      'The Golden Temple has a vehicle exclusion around it and the parking is a walk away. ' +
      'For the Wagah ceremony, the road closes well before the start and the group walks the ' +
      'last stretch, so a late arrival means missing it rather than parking closer.',
  },
  'faridabad-to-amritsar': {
    roadCondition:
      'Peripheral out of the NCR to avoid Delhi, then NH-44 north across the Punjab plains. ' +
      'Dual carriageway throughout and no climbing anywhere on the route.',
    bestTime: 'October to March, with winter fog the main risk to the timetable.',
    localTip:
      'Leaving luggage in the vehicle at the Golden Temple is normal practice because the ' +
      'group walks in; agree with the driver where he will wait, since the obvious stopping ' +
      'places fill early in the evening.',
  },
  'ghaziabad-to-amritsar': {
    roadCondition:
      'Across to NH-44 and then a straight northern run through Ambala and Ludhiana. Flat ' +
      'dual carriageway for the entire distance, with no mountain section.',
    bestTime: 'October to March. Fog between late December and January can halt this highway.',
    localTip:
      'If the group wants both the Golden Temple at dawn and the Wagah ceremony at dusk, that ' +
      'is a full day with a long drive either side of it. Staying the night in Amritsar makes ' +
      'the difference between seeing both properly and rushing one.',
  },
  'gurgaon-to-amritsar': {
    roadCondition:
      'Western Peripheral north to Sonipat, joining NH-44 without entering Delhi, then plains ' +
      'highway through Ludhiana and Jalandhar. No hill driving on this corridor.',
    bestTime: 'October to March, avoiding the deep fog weeks if the schedule is tight.',
    localTip:
      'The Peripheral is what makes this drive work from Gurgaon. Groups that route through ' +
      'Delhi instead lose the time before they have properly started.',
  },

  // ─── NCR to the Himachal hills: where the climb actually begins ───────
  'noida-to-shimla': {
    roadCondition:
      'Plains highway to Zirakpur on NH-44, then the climb through Kalka and Solan. The hill ' +
      'section is well surfaced but continuously winding and slow for a long vehicle.',
    bestTime:
      'March to June and September to November. Winter snow can close the upper road to large ' +
      'vehicles at short notice.',
    localTip:
      'Shimla restricts vehicle entry around the Mall and the ridge, and parking is in ' +
      'structured lots below the town. Plan to park once and walk; a seventeen-seater is not ' +
      'a vehicle to sightsee from here.',
  },
  'faridabad-to-shimla': {
    roadCondition:
      'Peripheral out of the NCR, NH-44 to Zirakpur, then the Kalka to Solan climb. Easy ' +
      'until the hills and sustained bends thereafter.',
    bestTime: 'March to June and September to November.',
    localTip:
      'The climb from Kalka is where a loaded group vehicle slows most. Budget noticeably ' +
      'more time for the final stretch than the distance suggests, and do not plan to arrive ' +
      'after dark on a first visit.',
  },
  'ghaziabad-to-shimla': {
    roadCondition:
      'Across the NCR to NH-44, then plains driving to Zirakpur before the hill road begins ' +
      'at Kalka. Good surface throughout, with the gradient the only constraint.',
    bestTime: 'March to June and September to November, with winter snow a real possibility.',
    localTip:
      'Getting clear of the NCR is the unpredictable half of this journey. Once on NH-44 the ' +
      'timing becomes reliable, so the departure hour decides the arrival more than anything ' +
      'on the hill.',
  },
  'gurgaon-to-shimla': {
    roadCondition:
      'Western Peripheral to NH-44, which keeps the vehicle out of Delhi entirely, then the ' +
      'Kalka and Solan climb. The hill portion is winding but maintained.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Vehicle movement is restricted around the Mall and parking sits below the town in ' +
      'lots. For a group, settling where the driver stays overnight on arrival saves an ' +
      'argument the next morning.',
  },
  'noida-to-manali': {
    roadCondition:
      'NH-44 to Chandigarh, then NH-3 through Bilaspur, Mandi and the Kullu valley. The ' +
      'valley road is mountain driving for several hours and is the part that decides the day.',
    bestTime:
      'March to June and September to November. Winter closes the passes beyond Manali and ' +
      'can affect the valley road itself.',
    localTip:
      'Rohtang needs a permit and is seasonal, and the Atal Tunnel changes what is reachable ' +
      'in a day. Confirm what is actually open for your dates before promising the group ' +
      'snow, because this is the most common disappointment on this route.',
  },
  'faridabad-to-manali': {
    roadCondition:
      'Peripheral out of the NCR, NH-44 to Chandigarh, then the long climb up the Kullu ' +
      'valley on NH-3. Excellent highway for the first half and sustained hill road after.',
    bestTime: 'March to June and September to November.',
    localTip:
      'This is long enough that a night stop at Chandigarh or Bilaspur is worth considering ' +
      'rather than driving it straight through with a full vehicle. Arriving in the valley ' +
      'in daylight matters.',
  },
  'ghaziabad-to-manali': {
    roadCondition:
      'Out to NH-44, Chandigarh, then NH-3 through Mandi and Kullu. Good road throughout; ' +
      'the upper valley is slow and the surface varies after heavy weather.',
    bestTime: 'March to June and September to November, outside the monsoon landslide weeks.',
    localTip:
      'Old Manali and the far bank have narrow approaches a large vehicle will not take. ' +
      'Check where the stay actually is before the day, not on arrival with luggage.',
  },
  'ghaziabad-to-dharamshala': {
    roadCondition:
      'NH-44 to Jalandhar and then east through Hoshiarpur, leaving the main highway well ' +
      'before Kalka. The climb to Dharamshala and McLeodganj comes at the end and is narrow ' +
      'in the upper town.',
    bestTime:
      'March to June and September to November. The monsoon here is heavy and the Kangra ' +
      'valley sees some of the highest rainfall in the region.',
    localTip:
      'McLeodganj above Dharamshala has very limited parking and tight streets. Large vehicles ' +
      'are better left at the lower town, with the group going up by taxi for the last stretch.',
  },

  // ─── NCR to Uttarakhand: Mussoorie and the Char Dham approach ─────────
  'noida-to-mussoorie': {
    roadCondition:
      'The northern corridor through Meerut and Roorkee to Dehradun, then a sustained climb ' +
      'to Mussoorie. Highway is good; the final hill road is continuous bends.',
    bestTime:
      'March to June and September to November. Winter snow closes the hill road to large ' +
      'vehicles when it falls.',
    localTip:
      'Mussoorie restricts movement on the Mall and parking is tight and paid. This is a ' +
      'place to arrive, park and walk, which suits a group better than it sounds.',
  },
  'faridabad-to-mussoorie': {
    roadCondition:
      'Peripheral out of the NCR first, then the Meerut and Roorkee highway to Dehradun and ' +
      'the climb beyond. The crossing is the slow part, not the hill.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Kempty Falls and the Mall are at opposite ends of a town with a one-way system. ' +
      'Deciding the order before arriving saves a large vehicle a great deal of manoeuvring.',
  },
  'gurgaon-to-mussoorie': {
    roadCondition:
      'The longest NCR approach to Uttarakhand, crossing on the Peripheral before the Meerut ' +
      'and Roorkee run, then the Dehradun climb. Good road throughout.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Because the crossing is long, an early departure matters more from Gurgaon than from ' +
      'the eastern NCR cities. Groups that leave late arrive on the hill road after dark.',
  },
  'noida-to-char-dham': {
    roadCondition:
      'Highway to Rishikesh, then sustained mountain road for the whole circuit. The ' +
      'approaches to each shrine are the hardest sections and the surface varies with the ' +
      'season.',
    bestTime:
      'The shrines open around late April and close in the first half of November. Confirm ' +
      'the current year dates against the official portal before fixing anything.',
    localTip:
      'Two of the four are walk-in shrines. Yamunotri and Kedarnath are reached on foot, by ' +
      'pony or by helicopter beyond the road head, so a group needs to plan fitness and rest ' +
      'days rather than only driving hours. Registration is required.',
  },
  'faridabad-to-char-dham': {
    roadCondition:
      'Peripheral across the NCR, then the Haridwar and Rishikesh corridor before the hills ' +
      'begin. Multi-day mountain driving once the circuit starts.',
    bestTime:
      'Between the shrine openings in late April and their closing in early November, with ' +
      'July and August carrying real landslide risk.',
    localTip:
      'Build the circuit around the two walk-in shrines rather than the driving. A group that ' +
      'plans Kedarnath as a drive and discovers it is a trek loses a day it cannot recover.',
  },
  'gurgaon-to-char-dham': {
    roadCondition:
      'The longest approach of the four NCR cities, crossing on the Western and Eastern ' +
      'Peripheral before joining the northern highway, then mountain road throughout.',
    bestTime: 'Late April to early November, verified officially for the current year.',
    localTip:
      'Given the extra distance before the hills even start, treat the first day as a transfer ' +
      'to Haridwar or Rishikesh rather than trying to reach a shrine. It makes the rest of ' +
      'the circuit considerably safer.',
  },

  // ─── NCR to Rajasthan beyond Jaipur ───────────────────────────────────
  'noida-to-ranthambore': {
    roadCondition:
      'Across the NCR to NH-48, then past Jaipur and south to Sawai Madhopur. Six-lane for ' +
      'most of it with ordinary highway at the end, and no terrain constraint.',
    bestTime:
      'October to March. The park closes through the monsoon, so the dates decide the trip ' +
      'rather than the weather.',
    localTip:
      'Safaris are in permitted canters and gypsies booked in advance by zone, not in your ' +
      'vehicle. A group of sixteen needs several on the same slot and the better zones go ' +
      'first, so book before the travel rather than on arrival.',
  },
  'faridabad-to-ranthambore': {
    roadCondition:
      'Either across to NH-48 through Gurgaon or down NH-19 for the Bharatpur side, then on ' +
      'to Sawai Madhopur. Both are comfortable for a full-size vehicle.',
    bestTime: 'October to March, with the park shut in the monsoon.',
    localTip:
      'The NH-19 option lets a group add Bharatpur or Mathura on the way without doubling ' +
      'back, which the NH-48 route does not. Worth deciding before departure rather than at ' +
      'the junction.',
  },
  'gurgaon-to-ranthambore': {
    roadCondition:
      'The most direct of the four. Straight down NH-48 past Jaipur and then south, six-lane ' +
      'almost throughout.',
    bestTime: 'October to March.',
    localTip:
      'Because the drive is easy from Gurgaon, groups often attempt an arrival and a safari ' +
      'the same day. The morning slot is the one worth having, so an overnight before it is ' +
      'the better plan.',
  },
  'faridabad-to-pushkar': {
    roadCondition:
      'Across to NH-48 and then the long run past Jaipur to Ajmer, with a short crossing over ' +
      'the hill into Pushkar. Good highway with a narrow final approach.',
    bestTime:
      'October to March. The camel fair in Kartik fills every road and every room in the town.',
    localTip:
      'Pushkar is strictly vegetarian and closed to alcohol, and the lanes by the lake will ' +
      'not take a large vehicle. Tell the group the town rules before arrival, and park ' +
      'outside and walk in.',
  },
  'gurgaon-to-udaipur': {
    roadCondition:
      'NH-48 south-west for a long but consistently good run through Jaipur and Bhilwara. No ' +
      'terrain constraint anywhere, but it is a full day in the vehicle.',
    bestTime:
      'October to March. The lakes are at their best after a good monsoon and can be low ' +
      'before one.',
    localTip:
      'The old city around Pichola is narrow and large vehicles do not reach the lakeside ' +
      'hotels. Confirm where the vehicle can actually drop, because this is the most common ' +
      'surprise for groups arriving in Udaipur.',
  },

  // ─── Remaining shared-text pairs ──────────────────────────────────────
  'ghaziabad-to-vaishno-devi': {
    roadCondition:
      'NH-44 north through Punjab to Jammu, then the hill road to Katra. The highway is ' +
      'excellent and the length is the real difficulty rather than the road.',
    bestTime:
      'March to October. Winter brings cold and occasional disruption higher on the track.',
    localTip:
      'The vehicle goes no further than Katra. Treat this as two days of driving with a night ' +
      'before the climb, rather than arriving and starting the yatra the same evening.',
  },
  'gurgaon-to-vaishno-devi': {
    roadCondition:
      'Western Peripheral to NH-44 to avoid Delhi, then the long northern run to Jammu and ' +
      'the Katra road. Dual carriageway for nearly all of it.',
    bestTime: 'March to October.',
    localTip:
      'Katra is where the road trip ends and the yatra begins, on foot or by permitted ' +
      'transport. Agree with the driver how long the vehicle waits there, because groups ' +
      'routinely take longer on the climb than they expect.',
  },
  'ghaziabad-to-ayodhya': {
    roadCondition:
      'East on NH-9 towards Moradabad and Bareilly, then expressway running to Lucknow and ' +
      'on. Ghaziabad is better placed for this than the other NCR cities.',
    bestTime: 'October to March, avoiding the worst of the plains heat.',
    localTip:
      'Parking sits outside the temple perimeter and the walk in is longer than most groups ' +
      'expect. Allow for it at both ends of the darshan rather than assuming a drop at the gate.',
  },
  'ghaziabad-to-varanasi': {
    roadCondition:
      'NH-9 east and then the Agra-Lucknow and Purvanchal expressways, which carry most of ' +
      'the distance and make this far easier than the distance suggests.',
    bestTime: 'October to March.',
    localTip:
      'Nothing large reaches the ghats. Set the drop point and the collection point on the ' +
      'outer road before the group goes in, because the lanes between the ghats are easy to ' +
      'get separated in and very hard to drive back into.',
  },
  'faridabad-to-nainital': {
    roadCondition:
      'Peripheral across the NCR to NH-9, then Moradabad and Rampur to Haldwani before the ' +
      'climb. Fast four-lane until the hill section.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Movement around the Mall Road and the lake is restricted and parking is limited. Once ' +
      'up, leave the vehicle at the hotel rather than trying to tour the lake in it.',
  },
  'gurgaon-to-nainital': {
    roadCondition:
      'The Peripheral across the NCR to reach NH-9, then the plains run to Haldwani and the ' +
      'climb. The crossing is long and the highway beyond it is straightforward.',
    bestTime: 'March to June and October to February.',
    localTip:
      'From Gurgaon this is a long enough day that leaving before dawn is worth it. Arriving ' +
      'on the hill road in the dark with a full vehicle is the thing to avoid.',
  },
};

export function getWeek56CorridorNotesBatch2(slug) {
  if (!slug) return null;
  return week56CorridorNotesBatch2[String(slug)] || null;
}

export default week56CorridorNotesBatch2;
