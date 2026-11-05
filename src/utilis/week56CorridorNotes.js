// src/utilis/week56CorridorNotes.js
//
// Corridor prose for the journeys that still had none.
//
// WHY THIS EXISTS
// ---------------
// Measured on the deployed build across the three group-hire families
// (tempo traveller, Force Urbania, Maharaja), 1,069 pages: 122 sit below 10%
// distinct visible text and 395 below 15%. Tracing the worst of them showed a
// single cause. A corridor page that renders written notes measures around
// 17.5% distinct; one that renders none measures under 7%, because everything
// left on it is the shared template. 107 corridor slugs covering 307 pages had
// no note of any kind, and the thinnest forty are all NCR origins.
//
// WHY THE ORIGIN MATTERS, AND WHY THESE ARE NOT ONE NOTE REUSED FOUR TIMES
// -----------------------------------------------------------------------
// The obvious shortcut would be one note per destination, repeated for
// Ghaziabad, Faridabad, Noida and Gurgaon. That would defeat the purpose: the
// pages would stay interchangeable, which is the condition being fixed. It
// would also be wrong, because leaving each of those four cities is a genuinely
// different drive:
//
//   Noida      reaches the Yamuna Expressway at Pari Chowk, so Mathura, Agra
//              and Vrindavan are a clean access-controlled run with no city
//              traffic at all once you are on it.
//   Faridabad  already sits on NH-19, the old Mathura Road, so the same
//              destinations are reached without touching an expressway.
//   Ghaziabad  is on the wrong side of the river for all of them and has to
//              either cross Delhi or take the Eastern Peripheral.
//   Gurgaon    faces south-west down NH-48 and reaches Agra and Mathura across
//              the Western Peripheral to Palwal, but reaches Jaipur, Neemrana
//              and Ajmer more directly than any of the other three.
//
// WHAT IS AND IS NOT WRITTEN HERE
// -------------------------------
// Road type, terrain, the season that suits the drive, and the practical
// constraint a group of twelve to twenty-six people actually hits: where a
// large vehicle cannot follow a car, where parking sits back from the gate,
// where a permit or a shuttle takes over. No toll figures, no plaza names and
// no distances are stated here. Those belong to the records that hold measured
// values, and inventing them to fill a template is the failure this file
// exists to avoid.
//
// Shape matches corridorNotesSupplement: roadCondition, bestTime, localTip.

import { getWeek56CorridorNotesBatch2 } from './week56CorridorNotesBatch2';

export const week56CorridorNotes = {
  // ─── Noida: the Yamuna Expressway city ────────────────────────────────
  'noida-to-mathura': {
    roadCondition:
      'Access-controlled the whole way. The Yamuna Expressway is picked up at Pari Chowk in ' +
      'Greater Noida and left at the Mathura interchange, so a full-size tempo traveller never ' +
      'meets a town centre until the last few kilometres.',
    bestTime:
      'Any month. The expressway drains well in monsoon, and the temple calendar matters far ' +
      'more than the weather: Janmashtami and Holi fill Mathura completely.',
    localTip:
      'The expressway is deceptively tiring because there is nothing to break it up, and the ' +
      'service areas are spaced far apart. Agree one stop before leaving rather than hunting ' +
      'for somewhere with a clean washroom for a group of sixteen.',
  },
  'noida-to-vrindavan': {
    roadCondition:
      'The same expressway run as Mathura, then a short link road into Vrindavan that is ' +
      'narrow and crowded for the final stretch.',
    bestTime:
      'October to March for comfort. Holi here is the busiest week of the year and the town ' +
      'closes to through traffic in places.',
    localTip:
      'Vrindavan is the hardest town in the Braj region for a large vehicle. The lanes around ' +
      'the main temples will not take a seventeen-seater, so the driver parks on the outer ' +
      'road and the group walks or takes an e-rickshaw in. Plan the extra half hour.',
  },
  'noida-to-dehradun': {
    roadCondition:
      'Across to the NH-9 corridor first, then the Delhi to Dehradun route through Meerut and ' +
      'Roorkee. Good multi-lane highway for almost all of it, with the Haridwar bypass the ' +
      'slowest section.',
    bestTime:
      'September to April. The stretch beyond Roorkee is the one that suffers in heavy ' +
      'monsoon, so build slack into a July or August departure.',
    localTip:
      'Getting out of Noida northwards is the awkward part of this drive, not the highway. ' +
      'Leaving before the morning peak saves more time than anything you can do later.',
  },
  'noida-to-haridwar': {
    roadCondition:
      'Four-lane highway through Meerut and Muzaffarnagar, then the approach into Haridwar ' +
      'which tightens considerably near the ghats.',
    bestTime:
      'October to March. Kanwar season in Shravan closes and reroutes this corridor for ' +
      'weeks and a group vehicle should not attempt it then.',
    localTip:
      'Har Ki Pauri has a vehicle perimeter and the parking sits well back from it. For a ' +
      'group carrying luggage, set the drop point and the pickup point separately before ' +
      'the aarti crowd forms, because the driver will not be able to wait at the gate.',
  },
  'noida-to-rishikesh': {
    roadCondition:
      'As far as Haridwar on good highway, then a short run north. The last stretch into ' +
      'Rishikesh is busy and the bridges across the Ganga are restricted.',
    bestTime:
      'September to November and February to May. Rafting suspends during the monsoon ' +
      'months, which changes what the trip is for.',
    localTip:
      'Ask where your camp or ashram actually sits before the day of travel. Tapovan and ' +
      'Laxman Jhula are on the far bank from most of the highway hotels, and a large ' +
      'vehicle cannot cross to them.',
  },
  'noida-to-jim-corbett': {
    roadCondition:
      'Through Moradabad and Kashipur to Ramnagar. Mostly four-lane with a slower two-lane ' +
      'section near the end, and no terrain constraint on vehicle size.',
    bestTime:
      'November to June. The park core closes during the monsoon, so confirm which zone is ' +
      'open before committing a group to the dates.',
    localTip:
      'Your tempo traveller gets you to the resort, not into the park. Safaris run in ' +
      'permitted open vehicles booked separately and in advance, and a group of sixteen ' +
      'needs several of them on the same slot.',
  },
  'noida-to-nainital': {
    roadCondition:
      'Plains highway to Haldwani, then a steady climb to the lake. The hill section is in ' +
      'reasonable order but it is continuous bends for the last stretch.',
    bestTime:
      'March to June and September to November. December and January bring cold and ' +
      'occasional snow higher up.',
    localTip:
      'Nainital restricts vehicle movement around the Mall Road and parking by the lake is ' +
      'limited and paid. A seventeen-seater is far better left at the hotel once you arrive ' +
      'than taken round the lake.',
  },
  'noida-to-chandigarh': {
    roadCondition:
      'NH-44 once you are clear of the NCR, which is the best long highway in the region. ' +
      'Flat, fast and entirely suited to a full-size group vehicle.',
    bestTime: 'Year-round. Winter fog between December and January is the only real hazard.',
    localTip:
      'Fog on this corridor is not a minor delay. If the group is travelling in late ' +
      'December or January, a daylight departure is worth more than an early start.',
  },
  'noida-to-jaipur': {
    roadCondition:
      'Across the NCR to NH-48 and then a straightforward run through Behror. Six-lane for ' +
      'the great majority of the drive.',
    bestTime:
      'October to March. April to June is genuinely hot in Rajasthan and matters for a full ' +
      'vehicle sitting in midday sun.',
    localTip:
      'Crossing from Noida to the Gurgaon side is the unpredictable part. The Peripheral ' +
      'route avoids central Delhi and is usually worth it for a vehicle this size.',
  },
  'noida-to-neemrana': {
    roadCondition:
      'NH-48 towards Jaipur, leaving at Neemrana. Fast six-lane highway the whole way with ' +
      'a short climb to the fort at the end.',
    bestTime: 'October to March, and it works well as a single overnight rather than a long trip.',
    localTip:
      'The fort approach is steep and narrow and large vehicles are turned back short of the ' +
      'top. Expect to unload at the foot and go up by the property shuttle.',
  },
  'noida-to-vaishno-devi': {
    roadCondition:
      'A long haul north on NH-44 through Punjab to Jammu, then the hill road to Katra. The ' +
      'highway is good; the distance is the difficulty.',
    bestTime:
      'March to October. Winter brings cold and occasional closures higher on the track.',
    localTip:
      'This is a two-day drive for a group vehicle, not one. The yatra itself begins at ' +
      'Katra on foot or by permitted transport, so the vehicle waits there and the group ' +
      'should plan for a full night before the climb.',
  },
  'noida-to-kedarnath': {
    roadCondition:
      'Good highway to Rishikesh, then mountain road through Devprayag, Rudraprayag and ' +
      'Guptkashi. Beyond Rudraprayag the road is narrow and exposed in places.',
    bestTime:
      'The shrine opens around late April and closes in the first half of November. Check ' +
      'the current year dates with the official portal before fixing anything.',
    localTip:
      'Vehicles stop at Sonprayag. From there the final stage is a shuttle and then a long ' +
      'trek or a helicopter, and no group vehicle of any size goes further. Registration is ' +
      'required, so build the paperwork into the plan rather than the drive.',
  },
  'noida-to-badrinath': {
    roadCondition:
      'Rishikesh, then the Alaknanda valley through Devprayag and Joshimath. The upper ' +
      'section is high mountain road with single-lane stretches and seasonal convoy control.',
    bestTime:
      'May to October, around the official opening dates. Landslide risk in July and August ' +
      'is real on this corridor.',
    localTip:
      'The stretch above Joshimath is the one that decides the day, and it is sometimes run ' +
      'as timed one-way traffic. A large vehicle should start early and the group should ' +
      'accept that an overnight in Joshimath or Pipalkoti is normal rather than a failure.',
  },
  'noida-to-ayodhya': {
    roadCondition:
      'Expressway for most of it, through Lucknow and then on to Ayodhya. Good four-lane ' +
      'running with no terrain constraint on a large vehicle.',
    bestTime:
      'October to March. The plains are severe in May and June and a full vehicle feels it.',
    localTip:
      'The temple precinct has a vehicle perimeter and parking is set back from it. Allow ' +
      'for the walk in and out at both ends of the darshan rather than assuming a drop at ' +
      'the gate.',
  },
  'noida-to-varanasi': {
    roadCondition:
      'Agra-Lucknow and then Purvanchal expressway for the bulk of the distance, which makes ' +
      'this far easier than the distance suggests.',
    bestTime: 'October to March. Avoid peak summer for a long day in a full vehicle.',
    localTip:
      'The old city near the ghats is closed to anything large. Agree a drop point on the ' +
      'outer road and let the group walk in, and settle where the vehicle will be waiting ' +
      'afterwards before everyone separates.',
  },

  // ─── Faridabad: already on the Mathura Road ───────────────────────────
  'faridabad-to-mathura': {
    roadCondition:
      'Straight down NH-19 through Palwal and Kosi. This is the old Mathura Road and ' +
      'Faridabad is already on it, so there is no expressway detour and no city to escape.',
    bestTime:
      'October to March for the weather, though the Braj festival calendar decides crowding ' +
      'far more than the season does.',
    localTip:
      'The highway runs well but the last few kilometres into Mathura are dense. For a ' +
      'group, agreeing the temple order before arrival saves more time than the drive does, ' +
      'because turning a large vehicle around in those streets is slow.',
  },
  'faridabad-to-vrindavan': {
    roadCondition:
      'NH-19 to the Vrindavan turning, then narrow town roads. The highway portion is easy; ' +
      'the final approach is the constraint.',
    bestTime: 'October to March. Holi is extraordinary here and almost impossible by road.',
    localTip:
      'Large vehicles do not reach the main temples. The driver will stop on the outer road ' +
      'and the group goes in on foot or by e-rickshaw, which is worth explaining to the ' +
      'group in advance rather than at the barrier.',
  },
  'faridabad-to-agra': {
    roadCondition:
      'NH-19 the whole way through Palwal and Mathura. A sound four-lane drive that does not ' +
      'require crossing Delhi or paying for the expressway.',
    bestTime:
      'October to March. The monument is punishing in May and June for a group spending the ' +
      'day outdoors.',
    localTip:
      'The Taj has a vehicle exclusion zone and nothing large gets near the gate. Set the ' +
      'drop and the collection point separately, because the exit a group uses is rarely ' +
      'the gate it entered by.',
  },
  'faridabad-to-bharatpur': {
    roadCondition:
      'NH-19 towards Mathura and then across to Bharatpur. Ordinary two and four-lane ' +
      'highway, comfortable for a full-size vehicle.',
    bestTime:
      'November to February, which is both the pleasant season and when the migratory birds ' +
      'are actually at Keoladeo.',
    localTip:
      'Private vehicles do not go into the park. It is cycle-rickshaw and bicycle inside, ' +
      'so a group needs to arrange several rickshaws and should start early, as the birds ' +
      'and the light are both better in the first hours.',
  },
  'faridabad-to-neemrana': {
    roadCondition:
      'Across to NH-48 and then south-west. Good six-lane highway once you are on it; ' +
      'getting across from the Faridabad side is the slower half.',
    bestTime: 'October to March, and it suits a single overnight.',
    localTip:
      'The fort is reached by a steep narrow climb that a seventeen-seater will not make. ' +
      'Plan to unload at the bottom and go up by the property shuttle.',
  },
  'faridabad-to-dehradun': {
    roadCondition:
      'The whole of the NCR sits between Faridabad and the northern corridor, so the ' +
      'Peripheral is usually the sensible way out before joining the Meerut and Roorkee ' +
      'route. Good highway thereafter.',
    bestTime: 'September to April. Monsoon affects the final hill approach rather than the highway.',
    localTip:
      'This drive is decided before it begins. A departure that avoids the NCR morning peak ' +
      'is worth an hour or more, and that matters more on this corridor than on any other ' +
      'from Faridabad.',
  },
  'faridabad-to-haridwar': {
    roadCondition:
      'Out across the Peripheral, then the Meerut and Muzaffarnagar highway north. Four-lane ' +
      'and straightforward once clear of the NCR.',
    bestTime:
      'October to March. Kanwar season makes this corridor unsuitable for a group vehicle ' +
      'for several weeks in Shravan.',
    localTip:
      'The ghats are closed to vehicles and parking is set well back. Decide the meeting ' +
      'point before the evening aarti rather than after it, because the crowd makes ' +
      'finding a vehicle very difficult.',
  },
  'faridabad-to-rishikesh': {
    roadCondition:
      'As for Haridwar and then a short run north. The approach roads into Rishikesh are ' +
      'congested and the river bridges restricted.',
    bestTime:
      'September to November and February to May. Rafting stops in the monsoon, which is ' +
      'usually the reason for the trip.',
    localTip:
      'Confirm which bank of the Ganga your stay is on. A large vehicle cannot cross to the ' +
      'Tapovan and Laxman Jhula side, and discovering that on arrival with luggage is the ' +
      'common mistake.',
  },
  'faridabad-to-jim-corbett': {
    roadCondition:
      'A long crossing of the NCR first, then Moradabad and Kashipur to Ramnagar. The ' +
      'highway portion is easy and the terrain puts no limit on vehicle size.',
    bestTime: 'November to June, with the core zones shut through the monsoon.',
    localTip:
      'The group vehicle reaches the resort and stops there. Park safaris use permitted ' +
      'vehicles booked ahead, and a large group needs several jeeps on one slot, which is ' +
      'the part that sells out first.',
  },
  'faridabad-to-chandigarh': {
    roadCondition:
      'Peripheral out of the NCR and then NH-44, which is fast, flat and well suited to a ' +
      'full vehicle.',
    bestTime: 'Year-round, with winter fog the only genuine hazard.',
    localTip:
      'In late December and January, fog on NH-44 can be severe enough to halt traffic. For ' +
      'a group, leaving in daylight beats leaving early.',
  },
  'faridabad-to-jaipur': {
    roadCondition:
      'Across to NH-48 and then the Behror run to Jaipur. Six-lane highway for nearly all of it.',
    bestTime: 'October to March. Rajasthan in May and June is hard going for a full vehicle.',
    localTip:
      'Jaipur sightseeing is where a large vehicle costs you time, not the highway. Amber ' +
      'and the old city have limited approach and parking, so fix the order of stops before ' +
      'arriving.',
  },
  'faridabad-to-vaishno-devi': {
    roadCondition:
      'NH-44 north through Punjab to Jammu and then the hill road to Katra. Good road ' +
      'throughout; the length is the problem.',
    bestTime: 'March to October, with winter bringing cold and occasional disruption.',
    localTip:
      'Treat this as two days of driving. The vehicle goes no further than Katra, and the ' +
      'group should have a night there before starting the climb rather than arriving and ' +
      'walking the same day.',
  },
  'faridabad-to-ayodhya': {
    roadCondition:
      'Expressway running for most of the distance via Lucknow. Easy four-lane highway with ' +
      'no constraint on a large vehicle.',
    bestTime: 'October to March, avoiding the worst of the plains heat.',
    localTip:
      'Parking sits outside the temple perimeter and the walk in is longer than most groups ' +
      'expect. Build it into the schedule at both ends.',
  },
  'faridabad-to-varanasi': {
    roadCondition:
      'Agra-Lucknow and Purvanchal expressways carry most of this, which makes a very long ' +
      'distance manageable in a day.',
    bestTime: 'October to March.',
    localTip:
      'Nothing large reaches the ghats. Agree where the vehicle waits and where the group ' +
      'comes out, because the lanes between the ghats are easy to get separated in.',
  },

  // ─── Ghaziabad: the wrong side of the river for the Braj routes ───────
  'ghaziabad-to-mathura': {
    roadCondition:
      'Ghaziabad sits north-east of Delhi and Mathura is south of it, so the drive begins by ' +
      'getting round the city. The Eastern Peripheral to Palwal, or a crossing to the Yamuna ' +
      'Expressway, both work and both are longer than the map suggests.',
    bestTime: 'October to March, with the festival calendar mattering more than the weather.',
    localTip:
      'The first hour decides this journey. Groups that leave Ghaziabad late spend the ' +
      'saving in NCR traffic and arrive in Mathura in the afternoon crowd.',
  },
  'ghaziabad-to-vrindavan': {
    roadCondition:
      'The same problem of getting south around the NCR, then the Vrindavan turning and ' +
      'narrow town roads at the end.',
    bestTime: 'October to March. Holi is the busiest week here by a distance.',
    localTip:
      'A seventeen-seater does not reach the main temples in Vrindavan. The stop is on the ' +
      'outer road and the group walks or takes e-rickshaws in, which needs saying before ' +
      'the day rather than at the barrier.',
  },
  'ghaziabad-to-agra': {
    roadCondition:
      'Either across to the Yamuna Expressway at Pari Chowk or down the Eastern Peripheral ' +
      'to NH-19. The expressway is the faster of the two once reached.',
    bestTime: 'October to March, for a day that is largely spent outdoors.',
    localTip:
      'Nothing large approaches the Taj gates. Fix the drop and the pickup separately, and ' +
      'remember the monument is closed on Fridays.',
  },
  'ghaziabad-to-dehradun': {
    roadCondition:
      'The best corridor Ghaziabad has. NH-9 north through Meerut and on to Roorkee, with ' +
      'Ghaziabad already positioned on the right side of the NCR for it.',
    bestTime: 'September to April, with monsoon affecting the hill approach rather than the highway.',
    localTip:
      'Unlike the southern runs from this city, this one starts well. The usable gain is at ' +
      'the far end, so decide whether the group is stopping in Haridwar on the way rather ' +
      'than improvising it.',
  },
  'ghaziabad-to-haridwar': {
    roadCondition:
      'Straight north through Meerut and Muzaffarnagar on four-lane highway. One of the more ' +
      'comfortable long drives from the NCR for a full vehicle.',
    bestTime:
      'October to March. Kanwar season in Shravan reroutes and closes this corridor and a ' +
      'group vehicle should avoid it entirely then.',
    localTip:
      'Har Ki Pauri is a walk from any parking a large vehicle can use. Set the pickup point ' +
      'before the aarti, not after, because afterwards the crowd makes it very hard.',
  },
  'ghaziabad-to-rishikesh': {
    roadCondition:
      'The Haridwar corridor and then north. Good highway until the congested final approach.',
    bestTime: 'September to November and February to May, outside the monsoon rafting suspension.',
    localTip:
      'Check which side of the river the stay is on before travelling. Large vehicles cannot ' +
      'cross to the Tapovan side and the group will be carrying luggage over a footbridge.',
  },
  'ghaziabad-to-mussoorie': {
    roadCondition:
      'Highway to Dehradun, then a continuous climb to Mussoorie. The hill section is in ' +
      'decent order but it is sustained bends and gradient.',
    bestTime:
      'March to June and September to November. Winter can bring snow and the hill road ' +
      'closes to large vehicles when it does.',
    localTip:
      'Mussoorie restricts vehicle movement on the Mall and parking is tight and paid. For ' +
      'a group this is a place to arrive, park once and walk.',
  },
  'ghaziabad-to-nainital': {
    roadCondition:
      'Moradabad and Rampur to Haldwani on the plains, then the climb to the lake. No ' +
      'constraint until the hill section, which is continuous bends.',
    bestTime: 'March to June and September to November.',
    localTip:
      'Movement around the Mall Road and the lake is restricted and parking is limited. ' +
      'Leave the vehicle at the hotel once you are up rather than trying to tour in it.',
  },
  'ghaziabad-to-jim-corbett': {
    roadCondition:
      'Moradabad and Kashipur to Ramnagar, mostly four-lane with a slower end section. ' +
      'Ghaziabad is well placed for this one.',
    bestTime: 'November to June, with core zones closed in the monsoon.',
    localTip:
      'Safaris are in permitted park vehicles, not yours. A group of sixteen needs several ' +
      'jeeps on the same slot and those go first, so book before the stay.',
  },
  'ghaziabad-to-chandigarh': {
    roadCondition:
      'Out to NH-44 and then a fast flat run through Panipat and Ambala. Entirely suited to ' +
      'a full-size group vehicle.',
    bestTime: 'Year-round. Winter fog is the one real hazard.',
    localTip:
      'December and January fog on this highway can stop traffic altogether. Daylight ' +
      'departure is the safer choice for a group.',
  },
  'ghaziabad-to-jaipur': {
    roadCondition:
      'The long way round the NCR to NH-48, then Behror to Jaipur. The highway is excellent; ' +
      'the escape from the NCR is not.',
    bestTime: 'October to March.',
    localTip:
      'Budget properly for the first ninety minutes. Groups routinely underestimate the ' +
      'crossing and then arrive in Jaipur too late to see anything the same day.',
  },
  'ghaziabad-to-neemrana': {
    roadCondition:
      'Across the NCR to NH-48 and then a short fast run. The crossing is the bulk of the ' +
      'effort rather than the highway.',
    bestTime: 'October to March, as a single overnight.',
    localTip:
      'The fort climb defeats large vehicles. Unload at the foot and use the property ' +
      'shuttle for the last stretch.',
  },
  'ghaziabad-to-kedarnath': {
    roadCondition:
      'Highway to Rishikesh, then mountain road through Rudraprayag and Guptkashi. Narrow ' +
      'and exposed above Rudraprayag.',
    bestTime:
      'Between the shrine opening in late April and closing in early November. Confirm the ' +
      'current year dates officially.',
    localTip:
      'The vehicle stops at Sonprayag and goes no further. Beyond that it is a shuttle and ' +
      'then a long trek or a helicopter, and registration is required before travelling.',
  },
  'ghaziabad-to-badrinath': {
    roadCondition:
      'Rishikesh and then the Alaknanda valley to Joshimath and beyond. High mountain road ' +
      'with single-lane sections and seasonal traffic control near the top.',
    bestTime: 'May to October, with real landslide risk in July and August.',
    localTip:
      'The last stage above Joshimath can run as timed one-way traffic. Start early and ' +
      'treat a night at Joshimath or Pipalkoti as part of the plan.',
  },
  'ghaziabad-to-char-dham': {
    roadCondition:
      'A circuit rather than a single drive: Yamunotri and Gangotri on the western side, ' +
      'then Kedarnath and Badrinath. Sustained mountain road throughout, with the approaches ' +
      'to each shrine the hardest sections.',
    bestTime:
      'The yatra season runs from the shrine openings around late April to their closing in ' +
      'the first half of November. Verify the dates for the current year officially.',
    localTip:
      'This is a multi-day commitment with two walk-in shrines. Yamunotri and Kedarnath are ' +
      'both reached on foot or by pony and helicopter beyond the road head, so a group needs ' +
      'to plan fitness and rest days, not just the driving.',
  },

  // ─── Gurgaon: facing south-west, best placed for Rajasthan ────────────
  'gurgaon-to-agra': {
    roadCondition:
      'The Western Peripheral to Palwal and then NH-19, or across to the Yamuna Expressway. ' +
      'The Peripheral keeps a large vehicle out of Delhi entirely, which is its main value.',
    bestTime: 'October to March.',
    localTip:
      'No large vehicle reaches the Taj gates, and the monument is shut on Fridays. Agree ' +
      'the drop and the collection separately before the group goes in.',
  },
  'gurgaon-to-mathura': {
    roadCondition:
      'Peripheral to Palwal and then down NH-19. A clean run that avoids Delhi altogether ' +
      'and holds four lanes nearly throughout.',
    bestTime: 'October to March, with the Braj festival calendar the real variable.',
    localTip:
      'Set the temple order before arriving. Turning a seventeen-seater in central Mathura ' +
      'is slow, and a group that improvises the sequence loses the time the Peripheral saved.',
  },
  'gurgaon-to-bharatpur': {
    roadCondition:
      'Peripheral and NH-19 towards Mathura, then across to Bharatpur on ordinary highway. ' +
      'No terrain constraint on vehicle size.',
    bestTime: 'November to February, when the migratory birds are present at Keoladeo.',
    localTip:
      'Inside the park it is cycle-rickshaw and bicycle only. Arrange several rickshaws for ' +
      'a group and go in early, when both the light and the birds are better.',
  },
  'gurgaon-to-neemrana': {
    roadCondition:
      'The most direct corridor Gurgaon has. Straight down NH-48 with six lanes almost the ' +
      'whole way and a short climb at the end.',
    bestTime: 'October to March. It works well as an overnight rather than a day trip.',
    localTip:
      'Large vehicles are stopped short of the fort. Expect to unload at the base and take ' +
      'the property shuttle up the last section.',
  },
  'gurgaon-to-jaipur': {
    roadCondition:
      'NH-48 through Behror. Six-lane, fast and the easiest long drive from Gurgaon by some ' +
      'margin.',
    bestTime: 'October to March. May and June are severe in a full vehicle.',
    localTip:
      'The drive is the simple part; Jaipur sightseeing is where a group vehicle costs time. ' +
      'Amber and the old city have restricted approach, so fix the stop order in advance.',
  },
  'gurgaon-to-ajmer': {
    roadCondition:
      'NH-48 past Jaipur and on towards Ajmer. Long but consistently good highway with no ' +
      'terrain constraint.',
    bestTime: 'October to March. The Urs at the dargah fills the city completely.',
    localTip:
      'The dargah sits in a dense old quarter that large vehicles do not enter. Park on the ' +
      'outer road and walk in, and agree a meeting point, because the lanes are crowded and ' +
      'easy to lose people in.',
  },
  'gurgaon-to-pushkar': {
    roadCondition:
      'The Ajmer corridor on NH-48 and then the short crossing to Pushkar over the hill. ' +
      'Good highway, with a narrow final approach into the town.',
    bestTime:
      'October to March. The camel fair in Kartik fills every road and every room, which is ' +
      'either the reason to go or the reason not to.',
    localTip:
      'Pushkar is small, strictly vegetarian and closed to alcohol, and the lanes around the ' +
      'lake will not take a large vehicle. Park outside and walk, and tell the group about ' +
      'the town’s rules before arrival rather than after.',
  },
  'gurgaon-to-dehradun': {
    roadCondition:
      'Gurgaon faces the wrong way for this. The Western Peripheral north to Sonipat avoids ' +
      'Delhi before joining the Meerut and Roorkee corridor, and is usually worth it.',
    bestTime: 'September to April.',
    localTip:
      'The route out matters more than anything later. Going through Delhi with a group ' +
      'vehicle in the morning will cost more than the Peripheral ever does.',
  },
  'gurgaon-to-haridwar': {
    roadCondition:
      'Peripheral north, then the Muzaffarnagar highway. Four-lane and straightforward once ' +
      'the NCR is behind you.',
    bestTime: 'October to March, and never during Kanwar season in Shravan.',
    localTip:
      'Parking is well back from the ghats. Agree the pickup point before the evening aarti, ' +
      'because afterwards the crowd makes locating a vehicle genuinely difficult.',
  },
  'gurgaon-to-rishikesh': {
    roadCondition:
      'As for Haridwar, then the short run north into a congested approach with restricted ' +
      'river bridges.',
    bestTime: 'September to November and February to May, outside the monsoon rafting suspension.',
    localTip:
      'Confirm which bank the camp or ashram is on. A large vehicle cannot cross to the ' +
      'Tapovan and Laxman Jhula side.',
  },
  'gurgaon-to-jim-corbett': {
    roadCondition:
      'A long NCR crossing and then Moradabad and Kashipur to Ramnagar. Easy highway, no ' +
      'size constraint from the terrain.',
    bestTime: 'November to June, with the core zones shut in the monsoon.',
    localTip:
      'Your vehicle reaches the resort and stops. Safaris use permitted park jeeps booked ' +
      'ahead, and several are needed for a group on one slot.',
  },
  'gurgaon-to-chandigarh': {
    roadCondition:
      'Peripheral to NH-44 and then a fast flat run. Among the most comfortable long drives ' +
      'available to a full vehicle.',
    bestTime: 'Year-round, with winter fog the only serious hazard.',
    localTip:
      'Fog in late December and January can halt NH-44 completely. For a group, travel in ' +
      'daylight rather than starting before dawn.',
  },
  'gurgaon-to-manali': {
    roadCondition:
      'NH-44 to Chandigarh and then the climb through Mandi and the Kullu valley. The ' +
      'highway portion is excellent and the hill section is sustained mountain driving.',
    bestTime:
      'March to June and September to November. Winter closes the passes above Manali and ' +
      'the valley road itself can be affected.',
    localTip:
      'Rohtang and anything beyond it needs a permit and is seasonal, and the Atal Tunnel ' +
      'changes what is reachable in a day. Confirm what is actually open for your dates ' +
      'before promising the group a snow point.',
  },

  // ─── Hill and regional journeys from the newer cities ─────────────────
  'agra-to-mathura': {
    roadCondition:
      'A short hop on NH-19 or the Yamuna Expressway, and among the easiest drives in the ' +
      'region. No terrain constraint at all.',
    bestTime: 'October to March, with the Braj calendar deciding how crowded it is.',
    localTip:
      'Because the drive is short, groups treat it casually and then lose the afternoon in ' +
      'Mathura and Vrindavan town traffic. The planning that matters is the temple order, ' +
      'not the route.',
  },
  'mussoorie-to-delhi': {
    roadCondition:
      'Down the hill to Dehradun and then the highway south through Roorkee and Meerut. The ' +
      'descent is the slow part and the highway is straightforward.',
    bestTime: 'Year-round, with winter fog in the plains the main hazard on the second half.',
    localTip:
      'Start the descent early. Groups that leave Mussoorie after lunch meet the NCR evening ' +
      'peak at the far end, which adds more time than the hill road ever does.',
  },
};

export function getWeek56CorridorNotes(slug) {
  if (!slug) return null;
  // Batch 2 covers the second tier: journeys that already had prose, but prose
  // shared by destination across every origin. Same merge, same precedence.
  return week56CorridorNotes[String(slug)] || getWeek56CorridorNotesBatch2(slug);
}

export default week56CorridorNotes;
