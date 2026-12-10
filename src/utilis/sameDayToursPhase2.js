// src/utilis/sameDayToursPhase2.js
//
// The 25 same-day tours from the competitor page-type list (new pages, phase 2,
// December 2026). Same shape as sameDayTourData.js, merged into it there.
//
// Nothing here is a typed fare. A same-day tour is a car held for the day: it is
// billed on the kilometres driven both ways with the published daily minimum, at
// the rate card's per-kilometre rates, and tolls, parking and entry tickets are
// at actual. The three figures on each page come from sameDayFares() below.
// Distances and drive times are the site's own corridor records, or where the
// site holds none, figures on which independent sources agree; the source of
// each is in plan-builder/phase2-facts.json beside the plan.
import { PER_KM, OUTSTATION_MIN_KM, groupDigits } from './pricing';

const fmt = (n) => Math.round(n).toLocaleString('en-IN');
export function sameDayFares(oneWayKm) {
  const billable = Math.max(oneWayKm * 2, OUTSTATION_MIN_KM);
  return { sedan: fmt(billable * PER_KM.sedan), suv: fmt(billable * PER_KM.suv), tempo: fmt(billable * PER_KM.tempo) };
}
function fareFaq(title, oneWayKm) {
  const f = sameDayFares(oneWayKm);
  const billable = Math.max(oneWayKm * 2, OUTSTATION_MIN_KM);
  return {
    question: `How much does the ${title.replace(/^Same Day /, '').replace(/ Tour /, ' tour ')} cost?`,
    answer: `₹${groupDigits(f.sedan)} for an AC sedan, ₹${groupDigits(f.suv)} for an SUV (Innova or Ertiga) and ₹${groupDigits(f.tempo)} for a 12-seater tempo traveller. The car is yours for the day: the fare is ${billable} km billed at the published per-kilometre rate (${oneWayKm} km each way, with the ${OUTSTATION_MIN_KM} km daily minimum), with the driver and fuel in it. Tolls, parking and entry tickets are paid at actual.`,
  };
}

export const sameDayToursPhase2 = {
  "same-day-agra-from-ghaziabad": {
    slug: "same-day-agra-from-ghaziabad",
    heroImage: "/images/sightseeing/Agra/Agra_Hero_section.jpg",
    title: "Same Day Agra Tour from Ghaziabad",
    h1: "Same Day Agra Tour from Ghaziabad",
    origin: "Ghaziabad",
    destination: "Agra",
    distance: "210 km one way",
    totalDuration: "14-15 hours",
    driveTime: "3-4 hours one way",
    route: "Yamuna Expressway via Greater Noida",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:30-8:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(210),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Ghaziabad",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Agra on the Yamuna Expressway",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "8:45 AM",
        "activity": "Taj Mahal, entering by the eastern gate",
        "duration": "2.5 hours",
        "icon": "camera"
      },
      {
        "time": "11:30 AM",
        "activity": "Agra Fort",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "1:00 PM",
        "activity": "Lunch in Agra",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:00 PM",
        "activity": "Itimad-ud-Daulah (Baby Taj)",
        "duration": "45 min",
        "icon": "camera"
      },
      {
        "time": "3:00 PM",
        "activity": "Mehtab Bagh, across the Yamuna from the Taj",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Return drive to Ghaziabad",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "7:30 PM",
        "activity": "Drop at your home or hotel in Ghaziabad",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Taj Mahal",
        "desc": "Shah Jahan's white marble mausoleum for Mumtaz Mahal, set at the end of a charbagh garden on the Yamuna. A UNESCO World Heritage Site, closed on Fridays.",
        "img": "/images/sightseeing/Agra/Taj_mahal.jpg"
      },
      {
        "name": "Agra Fort",
        "desc": "Akbar's red sandstone fort with the marble palaces Shah Jahan added inside: Diwan-i-Am, Diwan-i-Khas, Sheesh Mahal and the Musamman Burj with its view of the Taj.",
        "img": "/images/sightseeing/Agra/agra_fort.jpg"
      },
      {
        "name": "Itimad-ud-Daulah (Baby Taj)",
        "desc": "The tomb Nur Jahan built for her father, with inlay work finer and closer to hand than at the Taj itself, and far fewer visitors.",
        "img": "/images/sightseeing/Agra/Baby_Taj.jpg"
      },
      {
        "name": "Mehtab Bagh",
        "desc": "The Moonlight Garden directly opposite the Taj Mahal on the far bank, giving the classic afternoon view of the monument with the river in front.",
        "img": "/images/sightseeing/Agra/Mehtab_Bagh.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Ghaziabad to Agra and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Ghaziabad",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "The Taj Mahal is closed on Fridays, so choose another day of the week",
      "Carry a government photo ID; it is checked with the monument tickets",
      "Buy Taj Mahal tickets online before the trip to avoid the counter queue",
      "Large bags, food and tripods are not allowed inside the Taj Mahal; leave them in the cab",
      "Keep to the early start; the monument is at its best in the first light and the expressway is clear"
    ],
    closedDay: "Friday (Taj Mahal)",
    description: "Agra is the simplest big day out from Ghaziabad. The run is 210 km one way and the drive takes 3-4 hours on the Yamuna Expressway, so a pickup soon after first light has you at the Taj Mahal while the morning is still cool and the queues are short. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, so the cab starts from your side of the river and does not have to cross Delhi to reach you.\n\nFrom Ghaziabad the driver heads south through Noida to Greater Noida and joins the Yamuna Expressway. It is a straight, fenced, well-surfaced road with service plazas for a tea stop, and it is quiet at that hour. At the Agra end the expressway brings you in by Fatehabad Road, close to the eastern side of the Taj Mahal, where the monument's car parks are.\n\nThe Taj Mahal is the first stop and the one that sets the pace of the day. Cabs park at the Shilpgram car park and the last stretch to the eastern gate is by battery shuttle or on foot. Inside, allow a full two and a half hours: the great gateway, the long reflecting pool and the charbagh garden, the mausoleum Shah Jahan built for Mumtaz Mahal, and the pietra dura inlay that only shows itself when you are close to the marble. Tickets are easiest bought online before the trip, and you need a photo ID to use them.\n\nAgra Fort comes next, a short hop along the river. Akbar's red sandstone walls enclose the palaces that Jahangir and Shah Jahan added in white marble: the Diwan-i-Am and Diwan-i-Khas, the Sheesh Mahal, and the Musamman Burj, the tower from which Shah Jahan is said to have spent his last years looking out at the Taj Mahal. The view of the Taj from the fort's river-facing terraces is one of the best in the city.\n\nAfter lunch the plan crosses the Yamuna. Itimad-ud-Daulah, usually called the Baby Taj, is the tomb Nur Jahan built for her father, and its inlay work is finer and closer to hand than anything at the Taj itself; it is also far less crowded. Mehtab Bagh, the Moonlight Garden, sits directly opposite the Taj Mahal on the far bank and gives the classic afternoon view of the monument with the river in front of it.\n\nThe cab leaves Agra in the late afternoon and you are back in Ghaziabad in the evening. The driver waits at every stop and the day is planned around opening hours, so the sequence can shift if a monument is busy. The Taj Mahal is closed on Fridays, so the tour runs on the other days of the week.\n\nThis is a day booking: the cab, driver and fuel are with you from pickup to drop, and toll and parking are paid at actual. Monument tickets, meals and any guide you hire are your own. Fatehpur Sikri can be added with an earlier start, and Mathura and Vrindavan are on the way back if you would rather spend the afternoon there; say so when booking and the plan is adjusted.",
    faqs: [
      fareFaq("Same Day Agra Tour from Ghaziabad", 210),
      ...[
      {
        "question": "How far is Agra from Ghaziabad and how long does the drive take?",
        "answer": "Agra is 210 km from Ghaziabad one way and the drive takes 3-4 hours on the Yamuna Expressway. The variable is how quickly the cab clears Noida in the morning, which is why the day starts early."
      },
      {
        "question": "What time should the same day Agra tour leave Ghaziabad?",
        "answer": "Between 5:00 and 6:00 AM. That puts you at the Taj Mahal in the cooler, quieter part of the morning and leaves the afternoon for Agra Fort, Itimad-ud-Daulah and Mehtab Bagh."
      },
      {
        "question": "Is Agra possible in one day from Ghaziabad?",
        "answer": "Yes. With 3-4 hours of driving each way there is time for the four main monuments and a proper lunch, and you are back in Ghaziabad the same evening."
      },
      {
        "question": "Which route does the cab take from Ghaziabad to Agra?",
        "answer": "The Yamuna Expressway via Greater Noida. It is the quickest and most predictable road between the two cities and brings you into Agra close to the Taj Mahal's eastern gate."
      },
      {
        "question": "Can the itinerary be changed, and which day is the Taj Mahal closed?",
        "answer": "The Taj Mahal is closed on Fridays, so the tour runs on the other days. You can drop a monument, stay longer at the Taj, or add Fatehpur Sikri with an earlier start; tell us when booking and the driver plans the day around it."
      }
    ],
    ],
  },
  "same-day-agra-from-gurgaon": {
    slug: "same-day-agra-from-gurgaon",
    heroImage: "/images/sightseeing/Agra/Agra_Hero_section.jpg",
    title: "Same Day Agra Tour from Gurgaon",
    h1: "Same Day Agra Tour from Gurgaon",
    origin: "Gurgaon",
    destination: "Agra",
    distance: "240 km one way",
    totalDuration: "14-15 hours",
    driveTime: "3h 30m one way",
    route: "NH19 via Faridabad and Palwal",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:30-8:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(240),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Gurgaon",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Agra on NH19 through Faridabad and Palwal",
        "duration": "3h 30m",
        "icon": "route"
      },
      {
        "time": "8:45 AM",
        "activity": "Taj Mahal, entering by the eastern gate",
        "duration": "2.5 hours",
        "icon": "camera"
      },
      {
        "time": "11:30 AM",
        "activity": "Agra Fort",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "1:00 PM",
        "activity": "Lunch in Agra",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:00 PM",
        "activity": "Itimad-ud-Daulah (Baby Taj)",
        "duration": "45 min",
        "icon": "camera"
      },
      {
        "time": "3:00 PM",
        "activity": "Mehtab Bagh, across the Yamuna from the Taj",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Return drive to Gurgaon",
        "duration": "3h 30m",
        "icon": "car"
      },
      {
        "time": "7:30 PM",
        "activity": "Drop at your home or hotel in Gurgaon",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Taj Mahal",
        "desc": "Shah Jahan's white marble mausoleum for Mumtaz Mahal, set at the end of a charbagh garden on the Yamuna. A UNESCO World Heritage Site, closed on Fridays.",
        "img": "/images/sightseeing/Agra/Taj_mahal.jpg"
      },
      {
        "name": "Agra Fort",
        "desc": "Akbar's red sandstone fort with the marble palaces Shah Jahan added inside: Diwan-i-Am, Diwan-i-Khas, Sheesh Mahal and the Musamman Burj with its view of the Taj.",
        "img": "/images/sightseeing/Agra/agra_fort.jpg"
      },
      {
        "name": "Itimad-ud-Daulah (Baby Taj)",
        "desc": "The tomb Nur Jahan built for her father, with inlay work finer and closer to hand than at the Taj itself, and far fewer visitors.",
        "img": "/images/sightseeing/Agra/Baby_Taj.jpg"
      },
      {
        "name": "Mehtab Bagh",
        "desc": "The Moonlight Garden directly opposite the Taj Mahal on the far bank, giving the classic afternoon view of the monument with the river in front.",
        "img": "/images/sightseeing/Agra/Mehtab_Bagh.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Gurgaon to Agra and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Gurgaon",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "The Taj Mahal is closed on Fridays, so choose another day of the week",
      "Carry a government photo ID; it is checked with the monument tickets",
      "Buy Taj Mahal tickets online before the trip to avoid the counter queue",
      "Large bags, food and tripods are not allowed inside the Taj Mahal; leave them in the cab",
      "Leave Gurgaon before the morning traffic builds on the Faridabad road"
    ],
    closedDay: "Friday (Taj Mahal)",
    description: "Agra in a day from Gurgaon is a long but straightforward run. The distance is 240 km one way and the drive takes about 3h 30m, so a pickup between 5:00 and 6:00 AM puts you at the Taj Mahal in the quiet part of the morning, with the afternoon free for the fort and the monuments across the river. Triveni Cabs\u2122 picks up anywhere in Gurgaon, from DLF and Golf Course Road to Sohna Road and Manesar.\n\nThe driver takes NH19 out through Faridabad and Palwal, the old Delhi to Agra highway, which runs past Hodal and Kosi Kalan and skirts Mathura before entering Agra from the north. If NH19 is slow on the day, the alternative is to cross to the Yamuna Expressway through Noida; the driver chooses on the morning. Either way there is a highway stop for tea on the way down.\n\nThe Taj Mahal is the first stop and the one that sets the pace of the day. Cabs park at the Shilpgram car park and the last stretch to the eastern gate is by battery shuttle or on foot. Inside, allow a full two and a half hours: the great gateway, the long reflecting pool and the charbagh garden, the mausoleum Shah Jahan built for Mumtaz Mahal, and the pietra dura inlay that only shows itself close up. Tickets are easiest bought online before the trip, and you need a photo ID to use them.\n\nAgra Fort comes next, a short hop along the river. Akbar's red sandstone walls enclose the palaces that Jahangir and Shah Jahan added in white marble: the Diwan-i-Am and Diwan-i-Khas, the Sheesh Mahal, and the Musamman Burj, the tower from which Shah Jahan is said to have spent his last years looking out at the Taj Mahal. The river-facing terraces give one of the best views of the Taj in the city.\n\nAfter lunch the plan crosses the Yamuna. Itimad-ud-Daulah, the Baby Taj, is the tomb Nur Jahan built for her father, and its inlay is finer and closer to hand than anything at the Taj itself; it is also far less crowded. Mehtab Bagh, the Moonlight Garden, sits directly opposite the Taj Mahal on the far bank and gives the classic afternoon view of the monument with the river in front of it.\n\nThe cab leaves Agra in the late afternoon and you are back in Gurgaon in the evening. The driver waits at every stop and the day is planned around opening hours, so the order can change if a monument is busy. The Taj Mahal is closed on Fridays, so the tour runs on the other days of the week.\n\nThis is a day booking: the cab, driver and fuel are with you from pickup to drop, and toll and parking are paid at actual. Monument tickets, meals and any guide you hire are your own. Because NH19 passes close to Mathura and Vrindavan, either can be added on the way back, and Fatehpur Sikri can be added with an earlier start; say so when booking.",
    faqs: [
      fareFaq("Same Day Agra Tour from Gurgaon", 240),
      ...[
      {
        "question": "How far is Agra from Gurgaon and how long does the drive take?",
        "answer": "Agra is 240 km from Gurgaon one way and the drive takes about 3h 30m on NH19 through Faridabad and Palwal, a little more if the Faridabad stretch is busy."
      },
      {
        "question": "What time should the same day Agra tour leave Gurgaon?",
        "answer": "Between 5:00 and 6:00 AM. That clears Faridabad before the traffic builds and puts you at the Taj Mahal in the cooler, quieter part of the morning."
      },
      {
        "question": "Is Agra possible in one day from Gurgaon?",
        "answer": "Yes. With about 3h 30m of driving each way there is time for the Taj Mahal, Agra Fort, Itimad-ud-Daulah and Mehtab Bagh with a proper lunch, and you are back in Gurgaon the same evening."
      },
      {
        "question": "Which route does the cab take from Gurgaon to Agra?",
        "answer": "NH19 via Faridabad and Palwal, the old Delhi to Agra highway. If it is slow on the day the driver can cross to the Yamuna Expressway through Noida instead."
      },
      {
        "question": "Can the itinerary be changed, and which day is the Taj Mahal closed?",
        "answer": "The Taj Mahal is closed on Fridays, so the tour runs on the other days. You can drop a monument, stay longer at the Taj, add Mathura and Vrindavan on the way back, or add Fatehpur Sikri with an earlier start; tell us when booking."
      }
    ],
    ],
  },
  "same-day-alwar-sariska-from-delhi": {
    slug: "same-day-alwar-sariska-from-delhi",
    heroImage: "/images/sightseeing/Alwar_Sariska/Alwar_Sariska_Hero_Section.jpg",
    title: "Same Day Alwar and Sariska Tour from Delhi",
    h1: "Same Day Alwar and Sariska Tour from Delhi",
    origin: "Delhi",
    destination: "Alwar and Sariska",
    distance: "200 km one way",
    totalDuration: "16-17 hours",
    driveTime: "3.5-4.5 hours one way",
    route: "NH48 to Dharuhera, then via Bhiwadi and Tijara to Alwar",
    departureTime: "4:30-5:30 AM",
    returnTime: "9:00-10:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(200),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Delhi",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Alwar on NH48, turning off at Dharuhera",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "9:00 AM",
        "activity": "Bala Quila and the City Palace, Alwar",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "10:45 AM",
        "activity": "Moosi Maharani ki Chhatri and the Sagar tank",
        "duration": "30 min",
        "icon": "camera"
      },
      {
        "time": "11:30 AM",
        "activity": "Siliserh Lake",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in Alwar",
        "duration": "45 min",
        "icon": "coffee"
      },
      {
        "time": "1:30 PM",
        "activity": "Drive to the Sariska gate",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "2:15 PM",
        "activity": "Afternoon safari in Sariska Tiger Reserve",
        "duration": "3 hours",
        "icon": "camera"
      },
      {
        "time": "5:30 PM",
        "activity": "Return drive to Delhi",
        "duration": "3.5-4.5 hours",
        "icon": "car"
      },
      {
        "time": "9:30 PM",
        "activity": "Drop at your home or hotel in Delhi",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Sariska Tiger Reserve",
        "desc": "Dry Aravalli forest of dhok trees, rocky ridges and grassy valleys, with sambar, nilgai, chital and wild boar easy to see and tiger, leopard and hyena possible. Safaris run in open jeeps or canters in a morning and an afternoon slot.",
        "img": "/images/sightseeing/Alwar_Sariska/Alwar_Sariska_Tiger_Reserve.jpg"
      },
      {
        "name": "Bala Quila",
        "desc": "Alwar's hill fort, whose long ramparts and gateways run along the ridge above the town and give the widest view of the Aravalli country around it.",
        "img": "/images/sightseeing/Alwar_Sariska/Alwar_Sariska_Bala_Quila.jpg"
      },
      {
        "name": "Siliserh Lake",
        "desc": "A reservoir in the hills outside Alwar with a lakeside palace on its bank, the quietest stop of the day and a good place for the first tea.",
        "img": "/images/sightseeing/Alwar_Sariska/Alwar_Sariska_Siliserh_Lake.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Delhi to Alwar and Sariska and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Delhi",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to June; the reserve closes to safaris in the monsoon",
    tips: [
      "Book the Sariska safari in advance on the Rajasthan forest department's online portal; permits are issued for a named slot and vehicle",
      "Carry the ID used for the safari booking; it is checked at the gate",
      "Wear neutral colours and carry a hat, sunglasses and water for the open jeep",
      "The morning safari slot cannot be reached from Delhi on the same day; this plan uses the afternoon slot",
      "Pandupol, the Hanuman temple inside the reserve, is open to pilgrims only on set days; ask if you want it included"
    ],
    closedDay: "None weekly; Sariska safaris are suspended in the monsoon months",
    description: "Alwar and Sariska make a single long day from Delhi: a fort town in the morning and a tiger reserve in the afternoon. Sariska is 200 km from Delhi via Alwar and the drive takes 3.5-4.5 hours, with Alwar itself at 160 km on the way. The plan is built around the afternoon safari slot, because the morning slot opens at first light and cannot be reached from Delhi on the same day.\n\nThe cab leaves Delhi on NH48 past Gurgaon and Manesar, turns off at Dharuhera and crosses into Rajasthan through Bhiwadi and Tijara. Alwar sits under the Aravalli ridge and the first sight of the town is the Bala Quila, the hill fort, strung along the skyline above it.\n\nThe morning belongs to Alwar. The City Palace, the Vinay Vilas Mahal, houses the government museum of manuscripts, arms and miniature paintings; behind it, by the Sagar tank, stands Moosi Maharani ki Chhatri, the double-storeyed cenotaph in sandstone and marble. The road up to the Bala Quila is narrow and the driver will confirm the day's access, but the ramparts give the widest view of the country you will cross in the afternoon. Siliserh Lake, a reservoir in the hills outside town with a lakeside palace on its bank, is the quietest stop of the day.\n\nAfter lunch the cab heads south to the Sariska gate. Sariska Tiger Reserve is dry deciduous Aravalli country: dhok forest, rocky ridges and grassy valleys where sambar, nilgai, chital and wild boar are easy to see, and tiger, leopard and striped hyena are possible. Safaris run in open jeeps or in the larger canters, in a morning and an afternoon slot, and the permits are booked in advance on the Rajasthan forest department's online portal for a named slot and vehicle. Book your own slot or send us the details so the day fits around it.\n\nInside the reserve the drive takes in the forest tracks, the waterholes and watchtowers where the guides look for pugmarks, and, depending on the route allotted, the gorge that leads to Pandupol and the hill below Kankwari Fort. The safari lasts about three hours and ends towards dusk. Sightings are never guaranteed, and a good guide makes the difference between a drive through the forest and a safari.\n\nThe return to Delhi is the same 3.5-4.5 hours, so expect to be home between 9:00 and 10:00 PM. The reserve closes to safaris in the monsoon months; the Alwar half of the day runs all year, and in that season the plan can be reshaped around Alwar's forts, lakes and the Neemrana fort on the way back.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. The safari permit, jeep and guide fees, museum tickets and meals are your own. Carry the ID you used for the safari booking, and tell us when booking if you want Pandupol included, because it is open to pilgrims only on set days.",
    faqs: [
      fareFaq("Same Day Alwar and Sariska Tour from Delhi", 200),
      ...[
      {
        "question": "How far are Alwar and Sariska from Delhi?",
        "answer": "Alwar is 160 km from Delhi and Sariska is 200 km, reached via Alwar. The drive to Sariska takes 3.5-4.5 hours, with Alwar's sights seen on the way."
      },
      {
        "question": "Can we do the morning safari at Sariska from Delhi?",
        "answer": "Not on a same-day trip. The morning slot opens at first light, so the plan uses the afternoon slot and fills the morning with Alwar. For a morning safari, stay overnight near the reserve and we arrange the cab for both days."
      },
      {
        "question": "How do we book the Sariska safari?",
        "answer": "Permits are booked on the Rajasthan forest department's online portal for a named slot and vehicle, jeep or canter. Book your own or send us the details, carry the ID used for booking, and we plan the day around the slot."
      },
      {
        "question": "Which route does the cab take to Alwar?",
        "answer": "NH48 past Gurgaon and Manesar to Dharuhera, then via Bhiwadi and Tijara into Alwar. From Alwar the road continues south to the Sariska gate."
      },
      {
        "question": "Is Sariska open all year?",
        "answer": "Safaris are suspended in the monsoon months. Alwar's forts and lakes are open all year, and in that season the day can be reshaped around Alwar alone or with a stop at Neemrana on the way back."
      }
    ],
    ],
  },
  "same-day-bharatpur-from-delhi": {
    slug: "same-day-bharatpur-from-delhi",
    heroImage: "/images/sightseeing/Bharatpur/Bird_Sanctuary.jpg",
    title: "Same Day Bharatpur Tour from Delhi",
    h1: "Same Day Bharatpur Tour from Delhi",
    origin: "Delhi",
    destination: "Bharatpur",
    distance: "220 km one way",
    totalDuration: "16-17 hours",
    driveTime: "4-5 hours one way",
    route: "Yamuna Expressway to Mathura, then the Mathura-Bharatpur road",
    departureTime: "4:30-5:30 AM",
    returnTime: "9:00-10:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(220),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Delhi",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Bharatpur via the Yamuna Expressway and Mathura",
        "duration": "4-5 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Keoladeo National Park by cycle rickshaw",
        "duration": "3.5 hours",
        "icon": "walk"
      },
      {
        "time": "1:15 PM",
        "activity": "Lunch in Bharatpur",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:15 PM",
        "activity": "Lohagarh Fort and the Government Museum",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "3:45 PM",
        "activity": "Ganga Mandir, Bharatpur",
        "duration": "30 min",
        "icon": "temple"
      },
      {
        "time": "4:30 PM",
        "activity": "Return drive to Delhi",
        "duration": "4-5 hours",
        "icon": "car"
      },
      {
        "time": "9:00 PM",
        "activity": "Drop at your home or hotel in Delhi",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Keoladeo National Park",
        "desc": "The former Bharatpur Bird Sanctuary, a UNESCO World Heritage Site of flooded woodland and open water explored by cycle rickshaw, bicycle or on foot along raised bund roads.",
        "img": "/images/sightseeing/Bharatpur/Bird_Sanctuary.jpg"
      },
      {
        "name": "Keoladeo Temple and the heronries",
        "desc": "The Shiva temple in the heart of the park gives Keoladeo its name; around it the trees hold the nesting colonies of storks, herons, spoonbills and cormorants, and in winter the marshes fill with ducks, geese and cranes.",
        "img": "/images/sightseeing/Bharatpur/Migratory_Birds.jpg"
      },
      {
        "name": "Lohagarh Fort",
        "desc": "The Iron Fort of the Jat rulers of Bharatpur, with mud-backed walls that held out against repeated sieges, the Jawahar Burj and Fateh Burj towers and the Government Museum in the old palace.",
        "img": "/images/sightseeing/Bharatpur/Lohagarh_Fort.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Delhi to Bharatpur and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Delhi",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "November to February for the migratory birds",
    tips: [
      "Carry binoculars; the park's rickshaw pullers are trained bird guides but the birds are often across the water",
      "Birds are most active early and before dusk, so keep to the early start",
      "Cycle rickshaws and bicycles are hired at the park gate; private cars do not go inside",
      "Boats run on the lakes only when the water level allows; ask at the gate",
      "Wear covered shoes and carry water; the bund roads are long and shade is patchy"
    ],
    closedDay: "None; check the museum's day when booking",
    description: "Bharatpur is the bird sanctuary day out from Delhi. Keoladeo National Park is 220 km from the city and the drive takes 4-5 hours, so a pickup around 5:00 AM has you on a cycle rickshaw inside the park by mid-morning, with Lohagarh Fort and the old town for the afternoon.\n\nThe quickest road is the Yamuna Expressway through Greater Noida to the Mathura exit, then the Mathura-Bharatpur road west across the border into Rajasthan. From south and west Delhi the driver may use NH19 through Faridabad and Palwal instead and turn off at Mathura. There is a tea stop at a service plaza either way.\n\nKeoladeo, once the Maharajas' duck-shooting marsh and later the Bharatpur Bird Sanctuary, is a UNESCO World Heritage Site of flooded woodland, reed beds and open water. Private cars stop at the gate; inside you move by cycle rickshaw, whose pullers double as trained bird guides, by hired bicycle, or on foot along the raised bund roads. Painted storks, herons, spoonbills, ibis and cormorants nest in the heronries, and from November the marshes fill with ducks, geese and cranes from the north. Boats run on the lakes when the water level allows.\n\nThe Shiva temple in the heart of the park gives Keoladeo its name and marks the usual turning point of a morning's ride. Allow the better part of the morning, binoculars in hand; birds are most active early and again before dusk, which is why the day starts when it does.\n\nAfter lunch in town the cab takes you to Lohagarh, the Iron Fort of the Jat rulers, which earned its name by holding out against repeated sieges. Its mud-backed walls, the Jawahar Burj and Fateh Burj towers and the Government Museum in the old palace fill an hour and a half, and the Ganga Mandir on the way out, a large temple in pale sandstone, is a short stop before the road home.\n\nThe return is the same 4-5 hours, so plan on reaching Delhi between 9:00 and 10:00 PM. For serious birders a night in Bharatpur with a dawn session in the park is better than a day trip; tell us and the same cab stays over.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Park entry, the rickshaw or bicycle, any boat ride, museum tickets and meals are your own. Deeg Palace, the Jat water palace north of Bharatpur, can replace the fort if you have seen it before; say so when booking.",
    faqs: [
      fareFaq("Same Day Bharatpur Tour from Delhi", 220),
      ...[
      {
        "question": "How far is Bharatpur from Delhi and how long is the drive?",
        "answer": "Bharatpur is 220 km from Delhi and the drive takes 4-5 hours, via the Yamuna Expressway to Mathura and then the Mathura-Bharatpur road."
      },
      {
        "question": "When is the best time for Keoladeo National Park?",
        "answer": "November to February, when the migratory ducks, geese and cranes are on the marshes. The resident storks, herons and spoonbills nest earlier, after the monsoon, so the park is worth a visit from October onwards."
      },
      {
        "question": "How do we get around inside the park?",
        "answer": "Private cars stop at the gate. Inside, you hire a cycle rickshaw whose puller acts as a bird guide, hire a bicycle, or walk the bund roads. Boats run on the lakes when the water level allows."
      },
      {
        "question": "What time should we leave Delhi?",
        "answer": "Between 4:30 and 5:30 AM. Birds are most active in the early hours, and an early start also gets the cab through Noida before the morning traffic."
      },
      {
        "question": "Can we stay overnight instead of returning the same day?",
        "answer": "Yes. Many birders prefer a night in Bharatpur and a dawn session in the park. The same cab stays over and brings you back the next day; ask when booking."
      }
    ],
    ],
  },
  "same-day-bharatpur-from-jaipur": {
    slug: "same-day-bharatpur-from-jaipur",
    heroImage: "/images/sightseeing/Bharatpur/Bird_Sanctuary.jpg",
    title: "Same Day Bharatpur Tour from Jaipur",
    h1: "Same Day Bharatpur Tour from Jaipur",
    origin: "Jaipur",
    destination: "Bharatpur",
    distance: "185 km one way",
    totalDuration: "14-15 hours",
    driveTime: "3-4 hours one way",
    route: "NH21 via Dausa and Mahwa",
    departureTime: "5:30-6:30 AM",
    returnTime: "8:00-9:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(185),
    itinerary: [
      {
        "time": "6:00 AM",
        "activity": "Pickup from your hotel or home in Jaipur",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:15 AM",
        "activity": "Drive to Bharatpur on NH21 through Dausa and Mahwa",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Keoladeo National Park by cycle rickshaw",
        "duration": "3.5 hours",
        "icon": "walk"
      },
      {
        "time": "1:15 PM",
        "activity": "Lunch in Bharatpur",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:15 PM",
        "activity": "Lohagarh Fort and the Government Museum",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "3:45 PM",
        "activity": "Ganga Mandir, Bharatpur",
        "duration": "30 min",
        "icon": "temple"
      },
      {
        "time": "4:30 PM",
        "activity": "Return drive to Jaipur",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:00 PM",
        "activity": "Drop at your hotel or home in Jaipur",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Keoladeo National Park",
        "desc": "The former Bharatpur Bird Sanctuary, a UNESCO World Heritage Site of flooded woodland and open water explored by cycle rickshaw, bicycle or on foot along raised bund roads.",
        "img": "/images/sightseeing/Bharatpur/Bird_Sanctuary.jpg"
      },
      {
        "name": "Keoladeo Temple and the heronries",
        "desc": "The Shiva temple in the heart of the park gives Keoladeo its name; around it the trees hold the nesting colonies of storks, herons, spoonbills and cormorants, and in winter the marshes fill with ducks, geese and cranes.",
        "img": "/images/sightseeing/Bharatpur/Migratory_Birds.jpg"
      },
      {
        "name": "Lohagarh Fort",
        "desc": "The Iron Fort of the Jat rulers of Bharatpur, with mud-backed walls that held out against repeated sieges, the Jawahar Burj and Fateh Burj towers and the Government Museum in the old palace.",
        "img": "/images/sightseeing/Bharatpur/Lohagarh_Fort.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Jaipur to Bharatpur and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Jaipur",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "November to February for the migratory birds",
    tips: [
      "Carry binoculars; the park's rickshaw pullers are trained bird guides but the birds are often across the water",
      "Birds are most active early and before dusk, so keep to the early start",
      "Cycle rickshaws and bicycles are hired at the park gate; private cars do not go inside",
      "Boats run on the lakes only when the water level allows; ask at the gate",
      "Wear covered shoes and carry water; the bund roads are long and shade is patchy"
    ],
    closedDay: "None; check the museum's day when booking",
    description: "Bharatpur sits on the Jaipur to Agra highway, which makes Keoladeo National Park an easy day from Jaipur. The distance is 185 km one way and the drive takes 3-4 hours on NH21, so a pickup around 6:00 AM has you inside the park by mid-morning with the afternoon for Lohagarh Fort and the old town.\n\nNH21 leaves Jaipur eastwards past Dausa and Mahwa, a fast divided highway with dhabas for a tea stop, and reaches Bharatpur just inside the Rajasthan border with Uttar Pradesh. The park gate is on the Agra road at the edge of town, so the cab goes almost straight to it.\n\nKeoladeo, once the Maharajas' duck-shooting marsh and later the Bharatpur Bird Sanctuary, is a UNESCO World Heritage Site of flooded woodland, reed beds and open water. Private cars stop at the gate; inside you move by cycle rickshaw, whose pullers double as trained bird guides, by hired bicycle, or on foot along the raised bund roads. Painted storks, herons, spoonbills, ibis and cormorants nest in the heronries, and from November the marshes fill with ducks, geese and cranes from the north. Boats run on the lakes when the water level allows.\n\nThe Shiva temple in the heart of the park gives Keoladeo its name and marks the usual turning point of a morning's ride. Allow the better part of the morning, binoculars in hand; birds are most active early and again before dusk, which is why the day starts when it does.\n\nAfter lunch in town the cab takes you to Lohagarh, the Iron Fort of the Jat rulers, which earned its name by holding out against repeated sieges. Its mud-backed walls, the Jawahar Burj and Fateh Burj towers and the Government Museum in the old palace fill an hour and a half, and the Ganga Mandir on the way out, a large temple in pale sandstone, is a short stop before the road home.\n\nThe return is the same 3-4 hours, so plan on reaching Jaipur between 8:00 and 9:00 PM. Because Bharatpur is halfway to Agra, the day can also become the first half of a two-day Jaipur to Agra trip with a night in Bharatpur; tell us and the same cab continues.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Park entry, the rickshaw or bicycle, any boat ride, museum tickets and meals are your own.",
    faqs: [
      fareFaq("Same Day Bharatpur Tour from Jaipur", 185),
      ...[
      {
        "question": "How far is Bharatpur from Jaipur and how long is the drive?",
        "answer": "Bharatpur is 185 km from Jaipur and the drive takes 3-4 hours on NH21 through Dausa and Mahwa, the Jaipur to Agra highway."
      },
      {
        "question": "When is the best time for Keoladeo National Park?",
        "answer": "November to February, when the migratory ducks, geese and cranes are on the marshes. The resident storks and herons nest after the monsoon, so the park is worth a visit from October onwards."
      },
      {
        "question": "How do we get around inside the park?",
        "answer": "Private cars stop at the gate. Inside, you hire a cycle rickshaw whose puller acts as a bird guide, hire a bicycle, or walk the bund roads. Boats run on the lakes when the water level allows."
      },
      {
        "question": "What time should we leave Jaipur?",
        "answer": "Between 5:30 and 6:30 AM. Birds are most active in the early hours, and the highway is clear at that time."
      },
      {
        "question": "Can the trip continue to Agra?",
        "answer": "Yes. Bharatpur is on the Jaipur to Agra highway, so the day can become the first half of a two-day trip with a night in Bharatpur and Agra the next morning. The same cab continues; ask when booking."
      }
    ],
    ],
  },
  "same-day-chandigarh-from-delhi": {
    slug: "same-day-chandigarh-from-delhi",
    heroImage: "/images/sightseeing/Chandigarh/Chandigarh_hero_section.jpg",
    title: "Same Day Chandigarh Tour from Delhi",
    h1: "Same Day Chandigarh Tour from Delhi",
    origin: "Delhi",
    destination: "Chandigarh",
    distance: "250 km one way",
    totalDuration: "16-17 hours",
    driveTime: "4-5 hours one way",
    route: "NH44 via Panipat, Karnal and Ambala",
    departureTime: "4:30-5:30 AM",
    returnTime: "9:00-10:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(250),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Delhi",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Chandigarh on NH44, breakfast at a highway dhaba",
        "duration": "4-5 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Rock Garden",
        "duration": "1.5 hours",
        "icon": "walk"
      },
      {
        "time": "11:30 AM",
        "activity": "Sukhna Lake promenade",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in the city centre",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:45 PM",
        "activity": "Capitol Complex guided tour",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "3:30 PM",
        "activity": "Zakir Hussain Rose Garden",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:30 PM",
        "activity": "Return drive to Delhi",
        "duration": "4-5 hours",
        "icon": "car"
      },
      {
        "time": "9:00 PM",
        "activity": "Drop at your home or hotel in Delhi",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Rock Garden",
        "desc": "Nek Chand's sculpture garden built from the city's waste: broken crockery, bangles, tiles and scrap set into walls, waterfalls and courtyards of figures.",
        "img": "/images/sightseeing/Chandigarh/Rock_Garden.jpg"
      },
      {
        "name": "Sukhna Lake",
        "desc": "The reservoir at the city's edge below the Shivalik hills, with a promenade, boating and the view back towards the Capitol Complex.",
        "img": "/images/sightseeing/Chandigarh/sukhana_lake.jpg"
      },
      {
        "name": "Capitol Complex",
        "desc": "Le Corbusier's High Court, Secretariat, Legislative Assembly and Open Hand Monument, a UNESCO World Heritage Site seen by guided tour from the tourist information centre.",
        "img": "/images/sightseeing/Chandigarh/capitol_complex.jpeg"
      },
      {
        "name": "Zakir Hussain Rose Garden",
        "desc": "The city's rose garden, lawns and beds laid out in one of the central sectors, at its best in the cool months.",
        "img": "/images/sightseeing/Chandigarh/Zakir_hUSSAIN_ROSE_Garden.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Delhi to Chandigarh and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Delhi",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "Capitol Complex tours start from the tourist information centre at fixed times; check the day's timings when booking and carry a photo ID",
      "Wear walking shoes; the Rock Garden is a long, uneven walk through narrow passages",
      "Breakfast is best at a highway dhaba near Murthal or Karnal, before the city",
      "The rose garden is at its best in winter and early spring; in summer the roses are past",
      "If the day feels long, the same cab can stay overnight and continue to Kasauli or Shimla"
    ],
    closedDay: "None; Capitol Complex tours run at fixed times, check when booking",
    description: "Chandigarh is a long day from Delhi: 250 km each way on NH44 and 4-5 hours of driving in each direction. It is a day for Le Corbusier's planned city, Nek Chand's Rock Garden and the lakefront, and it works best with a pickup around 5:00 AM and a return after dark.\n\nNH44 runs north through Sonipat, Panipat, Karnal and Ambala, a fast divided highway lined with dhabas, and swings into Chandigarh past Zirakpur. The driver stops for breakfast at one of the highway dhabas around Murthal or Karnal, so you arrive in the city fed and ready to walk.\n\nThe Rock Garden is the first stop. Nek Chand built it in secret from the city's own waste: broken crockery, bangles, tiles and industrial scrap set into walls, waterfalls and courtyards full of figures. It is a long walk through narrow passages and open courts and takes about an hour and a half at a comfortable pace.\n\nSukhna Lake is next door, the reservoir Le Corbusier set at the city's edge below the Shivalik hills. There is a promenade, boating when the water is up, and the view back towards the Capitol Complex. Lunch follows in the city centre, whose central plaza of cafes and shops is the social heart of Chandigarh.\n\nThe Capitol Complex, a UNESCO World Heritage Site, holds Le Corbusier's High Court, Secretariat and Legislative Assembly and the Open Hand Monument. Entry is by guided tour from the tourist information centre at the complex at fixed times; check the day's timings when booking and carry a photo ID. The Zakir Hussain Rose Garden across the city is the last stop before the drive home, at its best in the cool months.\n\nThe return is 4-5 hours, so plan on being back in Delhi between 9:00 and 10:00 PM. If that is more road than you want in a day, the same cab can stay overnight so you see Chandigarh across two easy days, or go on to Kasauli or Shimla; ask when booking.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Garden and museum tickets, the Capitol Complex tour, boating and meals are your own.",
    faqs: [
      fareFaq("Same Day Chandigarh Tour from Delhi", 250),
      ...[
      {
        "question": "How far is Chandigarh from Delhi and how long is the drive?",
        "answer": "Chandigarh is 250 km from Delhi and the drive takes 4-5 hours on NH44 through Panipat, Karnal and Ambala."
      },
      {
        "question": "Is Chandigarh possible as a day trip from Delhi?",
        "answer": "Yes, with an early start. Leaving around 5:00 AM gives a full day for the Rock Garden, Sukhna Lake, the Capitol Complex and the rose garden, with a return to Delhi between 9:00 and 10:00 PM."
      },
      {
        "question": "How do we see the Capitol Complex?",
        "answer": "By guided tour from the tourist information centre at the complex, which runs at fixed times. Check the day's timings when booking and carry a photo ID."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH44, the Delhi to Chandigarh highway, through Sonipat, Panipat, Karnal and Ambala, entering the city past Zirakpur. Breakfast is at a highway dhaba on the way."
      },
      {
        "question": "Can we stay overnight or go on to the hills?",
        "answer": "Yes. The same cab can stay in Chandigarh overnight, or continue to Kasauli or Shimla the next morning. Tell us when booking and the trip is planned as a whole."
      }
    ],
    ],
  },
  "same-day-dehradun-mussoorie-from-haridwar": {
    slug: "same-day-dehradun-mussoorie-from-haridwar",
    heroImage: "/images/sightseeing/Dehradun/Dehradun_hero_section.jpg",
    title: "Same Day Dehradun and Mussoorie Tour from Haridwar",
    h1: "Same Day Dehradun and Mussoorie Tour from Haridwar",
    origin: "Haridwar",
    destination: "Dehradun and Mussoorie",
    distance: "85 km one way",
    totalDuration: "13-14 hours",
    driveTime: "2-3 hours one way",
    route: "NH7 via Doiwala to Dehradun, then the Mussoorie road via Rajpur",
    departureTime: "5:30-6:30 AM",
    returnTime: "7:00-8:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(85),
    itinerary: [
      {
        "time": "6:00 AM",
        "activity": "Pickup from your hotel or home in Haridwar",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:15 AM",
        "activity": "Drive to Dehradun on NH7 through Raiwala and Doiwala",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "8:00 AM",
        "activity": "Robber's Cave (Guchhupani)",
        "duration": "1 hour",
        "icon": "walk"
      },
      {
        "time": "9:15 AM",
        "activity": "Forest Research Institute",
        "duration": "1 hour",
        "icon": "landmark"
      },
      {
        "time": "10:30 AM",
        "activity": "Climb to Mussoorie via Rajpur and on to Kempty Falls",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "12:30 PM",
        "activity": "Kempty Falls",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "1:45 PM",
        "activity": "Mall Road and lunch",
        "duration": "1.5 hours",
        "icon": "coffee"
      },
      {
        "time": "3:30 PM",
        "activity": "Gun Hill by ropeway",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "4:45 PM",
        "activity": "Return drive to Haridwar",
        "duration": "2-3 hours",
        "icon": "car"
      },
      {
        "time": "7:15 PM",
        "activity": "Drop at your hotel or home in Haridwar",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Robber's Cave",
        "desc": "Guchhupani, a narrow gorge on the edge of Dehradun where a stream runs through a cave and visitors wade along it; best early before the crowds.",
        "img": "/images/sightseeing/Dehradun/Robbers_Cave.jpg"
      },
      {
        "name": "Forest Research Institute",
        "desc": "The colonial forestry campus with its long colonnaded main building, lawns and the forestry museums inside.",
        "img": "/images/sightseeing/Dehradun/Forest_Research_Institute.jpg"
      },
      {
        "name": "Kempty Falls",
        "desc": "The waterfall beyond Mussoorie on the Yamunotri road, with pools at its foot where you can swim.",
        "img": "/images/sightseeing/Mussoorie/Kempty_Falls.jpg"
      },
      {
        "name": "Mall Road and Gun Hill",
        "desc": "Mussoorie's ridge-top promenade of shops and cafes, and the ropeway up Gun Hill for the view over the Doon valley and, in clear weather, the snow peaks.",
        "img": "/images/sightseeing/Mussoorie/Gun_Hill.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Haridwar to Dehradun and Mussoorie and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Haridwar",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "March to June and September to November",
    tips: [
      "Carry a light jacket; Mussoorie is markedly cooler than Haridwar even in summer",
      "Kempty Falls is busiest at midday; swim early or skip the pools and take the view",
      "The Mussoorie road is steep and winding; sit in front if you are prone to car sickness",
      "The Forest Research Institute museums have their own timings; check the day when booking",
      "Landour and Lal Tibba can replace Kempty Falls if you prefer a quiet walk to a crowded waterfall"
    ],
    closedDay: "None; check the Forest Research Institute's museum timings when booking",
    description: "From Haridwar, Dehradun and Mussoorie make a natural day out: the Doon valley in the morning and the hill station in the afternoon. Mussoorie is 85 km from Haridwar and the drive takes 2-3 hours, with Dehradun at 55 km on the way, so the day is more sightseeing than road.\n\nThe cab takes NH7 north through Raiwala and Doiwala into Dehradun, then climbs out of the city on the Mussoorie road through Rajpur, a steep winding hill road with the valley opening out behind you at every bend.\n\nDehradun's two stops come first. Robber's Cave, called Guchhupani locally, is a narrow gorge where a stream runs through a cave and you wade along it in cold, shallow water; it is at its best early, before the day visitors arrive. The Forest Research Institute is the other stop: a colonial campus with a long colonnaded main building, broad lawns and the forestry museums inside, which keep their own timings.\n\nThe road up to Mussoorie continues past the town to Kempty Falls, the waterfall on the Yamunotri road with pools at its foot where you can swim. Then it is back to the Mall Road, the ridge-top promenade, for lunch and a walk, and the ropeway up Gun Hill for the view of the Doon valley on one side and, weather permitting, the snow peaks on the other.\n\nIf you would rather walk than ride, Camel's Back Road is a quiet loop round the hill with the same views, and Company Garden is a family stop with flower beds and a small lake. Landour and Lal Tibba, the highest point above Mussoorie, can replace Kempty Falls if you prefer a quiet walk to a crowded waterfall; tell the driver on the day.\n\nThe return to Haridwar is 2-3 hours down the hill and along NH7, so you are back for the evening Ganga Aarti at Har Ki Pauri if you leave Mussoorie by late afternoon. In the monsoon the hill road can close briefly after heavy rain; the driver checks before setting out.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Entry tickets at Robber's Cave and the Forest Research Institute, the Gun Hill ropeway and meals are your own.",
    faqs: [
      fareFaq("Same Day Dehradun and Mussoorie Tour from Haridwar", 85),
      ...[
      {
        "question": "How far are Dehradun and Mussoorie from Haridwar?",
        "answer": "Dehradun is 55 km from Haridwar and Mussoorie is 85 km. The drive to Mussoorie takes 2-3 hours including the climb, with Dehradun's stops on the way."
      },
      {
        "question": "Can both Dehradun and Mussoorie be covered in one day from Haridwar?",
        "answer": "Yes. The plan gives Dehradun the morning, with Robber's Cave and the Forest Research Institute, and Mussoorie the afternoon with Kempty Falls, the Mall Road and Gun Hill, and you are back in Haridwar in the evening."
      },
      {
        "question": "What time should we leave Haridwar?",
        "answer": "Between 5:30 and 6:30 AM. Robber's Cave is best early, and an early start leaves time for Kempty Falls before the Mall Road fills up."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH7 through Raiwala and Doiwala into Dehradun, then the Mussoorie road through Rajpur. Kempty Falls is a little beyond Mussoorie on the Yamunotri road."
      },
      {
        "question": "Can we skip Kempty Falls for something quieter?",
        "answer": "Yes. Landour and Lal Tibba, Camel's Back Road or Company Garden can replace it. Tell the driver on the day and the afternoon is reshaped."
      }
    ],
    ],
  },
  "same-day-haridwar-rishikesh-from-dehradun": {
    slug: "same-day-haridwar-rishikesh-from-dehradun",
    heroImage: "/images/sightseeing/Haridwar/Haridwar_hero_section.jpg",
    title: "Same Day Haridwar and Rishikesh Tour from Dehradun",
    h1: "Same Day Haridwar and Rishikesh Tour from Dehradun",
    origin: "Dehradun",
    destination: "Haridwar and Rishikesh",
    distance: "55 km one way",
    totalDuration: "13-14 hours",
    driveTime: "1-2 hours one way",
    route: "NH7 via Doiwala and Nepali Farm",
    departureTime: "6:30-7:30 AM",
    returnTime: "8:30-9:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(55),
    itinerary: [
      {
        "time": "7:00 AM",
        "activity": "Pickup from your hotel or home in Dehradun",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "7:15 AM",
        "activity": "Drive to Rishikesh on NH7 through Doiwala and Nepali Farm",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "8:30 AM",
        "activity": "Triveni Ghat, Ram Jhula and Parmarth Niketan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "10:15 AM",
        "activity": "Laxman Jhula, Tapovan and the Beatles Ashram",
        "duration": "2 hours",
        "icon": "walk"
      },
      {
        "time": "12:30 PM",
        "activity": "Lunch in Rishikesh",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:30 PM",
        "activity": "Drive down the river to Haridwar",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "2:15 PM",
        "activity": "Mansa Devi Temple by ropeway",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "4:00 PM",
        "activity": "Har Ki Pauri, the bazaar and the evening Ganga Aarti",
        "duration": "3 hours",
        "icon": "temple"
      },
      {
        "time": "7:15 PM",
        "activity": "Return drive to Dehradun",
        "duration": "1-2 hours",
        "icon": "car"
      },
      {
        "time": "8:45 PM",
        "activity": "Drop at your hotel or home in Dehradun",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Triveni Ghat",
        "desc": "Rishikesh's main bathing ghat on the Ganga, where the morning is quiet and the evening aarti draws the town.",
        "img": "/images/sightseeing/Rishikesh/Triveni_Ghat.jpg"
      },
      {
        "name": "Beatles Ashram",
        "desc": "Chaurasi Kutia, the abandoned ashram inside Rajaji Tiger Reserve where the Beatles stayed, now a ticketed site of meditation cells and murals.",
        "img": "/images/sightseeing/Rishikesh/Beatles_Ashram.jpg"
      },
      {
        "name": "Mansa Devi Temple",
        "desc": "The hilltop temple above Haridwar reached by ropeway, with a view over the town and the Ganga canal.",
        "img": "/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg"
      },
      {
        "name": "Har Ki Pauri and the Ganga Aarti",
        "desc": "Haridwar's principal ghat and the Brahma Kund, where the lamps are floated at dusk in the evening Ganga Aarti.",
        "img": "/images/sightseeing/Haridwar/Ganga_Aarti.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Dehradun to Haridwar and Rishikesh and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Dehradun",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March, avoiding the Kanwar weeks of Shravan",
    tips: [
      "The Ganga Aarti at Har Ki Pauri is at sunset and the time moves through the year; the driver confirms it on the day",
      "Shoes come off at the ghats and temples; carry a bag for them and a cloth to cover your head",
      "The Beatles Ashram is ticketed and inside the tiger reserve; carry water and wear covered shoes",
      "River rafting runs outside the monsoon from Shivpuri and can be added, but it needs an extra half day",
      "Keep valuables in the cab at Har Ki Pauri; the ghat is crowded at aarti time"
    ],
    closedDay: "None",
    description: "Rishikesh and Haridwar are the two riverside towns below Dehradun, and both fit in a day with time to spare. Haridwar is 55 km from Dehradun and the drive takes 1-2 hours; Rishikesh is 40 km, on the way. The plan does Rishikesh in the morning and Haridwar in the afternoon so that the day ends with the Ganga Aarti at Har Ki Pauri.\n\nThe cab takes NH7 out of Dehradun through Doiwala and Nepali Farm to Rishikesh, then follows the river down to Haridwar past Raiwala and the edge of Rajaji Tiger Reserve. Both are short runs, so the day is spent at the ghats rather than on the road.\n\nRishikesh begins at Triveni Ghat, the town's main bathing ghat, quiet in the morning. From there the cab drops you at Ram Jhula, the suspension bridge that crosses to Swarg Ashram and Parmarth Niketan, whose riverside steps are the setting for the evening aarti on that side of the river. Upstream is Laxman Jhula and the Tapovan side with its cafes, and a short walk into Rajaji Tiger Reserve brings you to the Beatles Ashram, Chaurasi Kutia, where the meditation cells and the painted halls are open as a ticketed site.\n\nAfter lunch in Rishikesh the cab runs down to Haridwar. The ropeway up to Mansa Devi Temple on the Bilwa Parvat gives the view over the town, the canal and the plain, and the temple is the first of the day's two big darshans. Then Har Ki Pauri: the Brahma Kund, the bathing steps, the clock tower, and the bazaar lanes behind it for rudraksha, brass and the town's sweets.\n\nThe day ends with the Ganga Aarti at Har Ki Pauri, when the priests lift the great lamps and devotees float leaf boats of marigolds and flame down the river. It begins at sunset, so the exact time moves through the year; the driver checks it on the day and gets you a place on the steps in good time.\n\nThe return to Dehradun is 1-2 hours, so you are home between 8:30 and 9:30 PM. Chandi Devi, the second hilltop temple of Haridwar with its own ropeway, or a rafting run from Shivpuri in season, can be added if you want a fuller day; say so when booking.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Ropeway tickets, the Beatles Ashram entry and meals are your own.",
    faqs: [
      fareFaq("Same Day Haridwar and Rishikesh Tour from Dehradun", 55),
      ...[
      {
        "question": "How far are Haridwar and Rishikesh from Dehradun?",
        "answer": "Rishikesh is 40 km from Dehradun and Haridwar is 55 km. The drive to Haridwar takes 1-2 hours, with Rishikesh on the way."
      },
      {
        "question": "Why does the plan visit Rishikesh first?",
        "answer": "So that the day ends at Har Ki Pauri for the Ganga Aarti, which begins at sunset. Rishikesh's ghats and the Beatles Ashram are at their best in the morning."
      },
      {
        "question": "What time should we leave Dehradun?",
        "answer": "Between 6:30 and 7:30 AM. The distances are short, so there is no need for a pre-dawn start, and you still have the whole morning in Rishikesh."
      },
      {
        "question": "Can we add river rafting?",
        "answer": "Yes, outside the monsoon. Rafting runs from Shivpuri above Rishikesh and needs an extra half day, so the Haridwar half of the plan is shortened or dropped; tell us when booking."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH7 through Doiwala and Nepali Farm to Rishikesh, then down the river past Raiwala to Haridwar, and back to Dehradun on the same highway."
      }
    ],
    ],
  },
  "same-day-haridwar-rishikesh-from-ghaziabad": {
    slug: "same-day-haridwar-rishikesh-from-ghaziabad",
    heroImage: "/images/sightseeing/Haridwar/Haridwar_hero_section.jpg",
    title: "Same Day Haridwar and Rishikesh Tour from Ghaziabad",
    h1: "Same Day Haridwar and Rishikesh Tour from Ghaziabad",
    origin: "Ghaziabad",
    destination: "Haridwar and Rishikesh",
    distance: "235 km one way",
    totalDuration: "16-17 hours",
    driveTime: "4-5 hours one way",
    route: "Delhi-Meerut Expressway, then NH334 via Muzaffarnagar and Roorkee",
    departureTime: "4:30-5:30 AM",
    returnTime: "9:00-10:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(235),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Ghaziabad",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Haridwar by the Delhi-Meerut Expressway and NH334",
        "duration": "4-5 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Har Ki Pauri and the Brahma Kund",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "11:00 AM",
        "activity": "Mansa Devi Temple by ropeway",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in Haridwar",
        "duration": "45 min",
        "icon": "coffee"
      },
      {
        "time": "1:30 PM",
        "activity": "Drive up the river to Rishikesh",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "2:30 PM",
        "activity": "Triveni Ghat, Ram Jhula and Parmarth Niketan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "4:00 PM",
        "activity": "Laxman Jhula and the Tapovan bank",
        "duration": "1 hour",
        "icon": "walk"
      },
      {
        "time": "5:00 PM",
        "activity": "Return drive to Ghaziabad",
        "duration": "4-5 hours",
        "icon": "car"
      },
      {
        "time": "9:30 PM",
        "activity": "Drop at your home or hotel in Ghaziabad",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Har Ki Pauri",
        "desc": "Haridwar's principal ghat and the Brahma Kund, the bathing steps where the Ganga leaves the hills and where the evening aarti is held at dusk.",
        "img": "/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg"
      },
      {
        "name": "Mansa Devi Temple",
        "desc": "The hilltop temple above Haridwar reached by ropeway, with a view over the town, the canal and the plain.",
        "img": "/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg"
      },
      {
        "name": "Ram Jhula and Parmarth Niketan",
        "desc": "The suspension bridge across the Ganga at Rishikesh to Swarg Ashram and the riverside steps of Parmarth Niketan.",
        "img": "/images/sightseeing/Rishikesh/Ram_Jhula.jpg"
      },
      {
        "name": "Laxman Jhula",
        "desc": "The upstream bridge and the Tapovan bank with its cafes and ghats, the busiest and best-known corner of Rishikesh.",
        "img": "/images/sightseeing/Rishikesh/Laxman_Jhula.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Ghaziabad to Haridwar and Rishikesh and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Ghaziabad",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March, avoiding the Kanwar weeks of Shravan",
    tips: [
      "The Ganga Aarti at Har Ki Pauri is at sunset; staying for it moves the return to Ghaziabad close to midnight, so tell us when booking if you want it",
      "Shoes come off at the ghats and temples; carry a bag for them",
      "In the Kanwar weeks of Shravan the highway is given over to pilgrims on foot and the trip is best avoided",
      "The Mansa Devi ropeway queue is shortest before noon; the plan puts it in the morning",
      "Carry water and a hat; the ghats have little shade in the middle of the day"
    ],
    closedDay: "None",
    description: "Haridwar and Rishikesh together make the classic pilgrimage day from Ghaziabad. Rishikesh is 235 km from Ghaziabad and Haridwar 220 km, and the drive takes 4-5 hours each way, so it is a long day that starts before dawn and ends after dark. It is also one of the most asked-for same-day runs we do.\n\nThe cab takes the Delhi-Meerut Expressway out of Ghaziabad to Meerut, then NH334 through Muzaffarnagar and Roorkee to Haridwar, with a tea stop at a highway dhaba on the way. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, so the pickup is local and the cab is on the expressway within minutes of collecting you.\n\nHaridwar comes first. Har Ki Pauri is the town's principal ghat, the Brahma Kund the bathing steps where the Ganga leaves the hills; in the morning it is calm enough to sit on the steps. The ropeway up to Mansa Devi Temple on the Bilwa Parvat follows, with the view over the town and the canal, and the queue is shortest before noon.\n\nAfter lunch the cab runs up the river to Rishikesh. Triveni Ghat is the town's main ghat; Ram Jhula, the suspension bridge, crosses to Swarg Ashram and the riverside steps of Parmarth Niketan; and upstream, Laxman Jhula and the Tapovan bank hold the cafes and ghats that most visitors picture when they think of Rishikesh. The Beatles Ashram, Chaurasi Kutia, is a short walk from Ram Jhula if you would rather see it than the bridges.\n\nThe return is the same 4-5 hours, so plan on being back in Ghaziabad between 9:00 and 10:00 PM. The Ganga Aarti at Har Ki Pauri begins at sunset, and staying for it moves the return close to midnight; many do, and if you want it the day is rearranged so that Rishikesh comes first and Haridwar last. Say so when booking.\n\nThe Kanwar weeks of Shravan are the exception to everything above: the highway is given over to pilgrims on foot and traffic is diverted, so the trip is best avoided then. In the rest of the year the road is good and the day is a long but easy one.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Ropeway tickets, any entry at the Beatles Ashram and meals are your own.",
    faqs: [
      fareFaq("Same Day Haridwar and Rishikesh Tour from Ghaziabad", 235),
      ...[
      {
        "question": "How far are Haridwar and Rishikesh from Ghaziabad?",
        "answer": "Haridwar is 220 km from Ghaziabad and Rishikesh 235 km. The drive takes 4-5 hours each way by the Delhi-Meerut Expressway and NH334."
      },
      {
        "question": "Is Haridwar and Rishikesh possible in one day from Ghaziabad?",
        "answer": "Yes, with a start around 5:00 AM. The plan gives Haridwar the morning and Rishikesh the afternoon, and brings you back between 9:00 and 10:00 PM."
      },
      {
        "question": "Can we stay for the Ganga Aarti at Har Ki Pauri?",
        "answer": "Yes. It begins at sunset, so the return to Ghaziabad moves close to midnight. The day is then rearranged with Rishikesh first and Haridwar last; tell us when booking."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "The Delhi-Meerut Expressway out of Ghaziabad to Meerut, then NH334 through Muzaffarnagar and Roorkee to Haridwar, and up the river to Rishikesh."
      },
      {
        "question": "When should we avoid this trip?",
        "answer": "In the Kanwar weeks of Shravan, when the highway is given over to pilgrims on foot and traffic is diverted. The rest of the year the road is good."
      }
    ],
    ],
  },
  "same-day-haridwar-rishikesh-from-noida": {
    slug: "same-day-haridwar-rishikesh-from-noida",
    heroImage: "/images/sightseeing/Haridwar/Haridwar_hero_section.jpg",
    title: "Same Day Haridwar and Rishikesh Tour from Noida",
    h1: "Same Day Haridwar and Rishikesh Tour from Noida",
    origin: "Noida",
    destination: "Haridwar and Rishikesh",
    distance: "240 km one way",
    totalDuration: "17-18 hours",
    driveTime: "5h one way",
    route: "NH9 to the Delhi-Meerut Expressway, then NH334 via Muzaffarnagar and Roorkee",
    departureTime: "4:00-5:00 AM",
    returnTime: "9:30-10:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(240),
    itinerary: [
      {
        "time": "4:30 AM",
        "activity": "Pickup from your home or hotel in Noida",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "4:45 AM",
        "activity": "Drive to Haridwar by the Delhi-Meerut Expressway and NH334",
        "duration": "5 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Har Ki Pauri and the Brahma Kund",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "11:00 AM",
        "activity": "Mansa Devi Temple by ropeway",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in Haridwar",
        "duration": "45 min",
        "icon": "coffee"
      },
      {
        "time": "1:30 PM",
        "activity": "Drive up the river to Rishikesh",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "2:30 PM",
        "activity": "Triveni Ghat, Ram Jhula and Parmarth Niketan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "4:00 PM",
        "activity": "Laxman Jhula and the Tapovan bank",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:45 PM",
        "activity": "Return drive to Noida",
        "duration": "5 hours",
        "icon": "car"
      },
      {
        "time": "9:45 PM",
        "activity": "Drop at your home or hotel in Noida",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Har Ki Pauri",
        "desc": "Haridwar's principal ghat and the Brahma Kund, the bathing steps where the Ganga leaves the hills and where the evening aarti is held at dusk.",
        "img": "/images/sightseeing/Haridwar/Har_Ki_Pauri.jpg"
      },
      {
        "name": "Mansa Devi Temple",
        "desc": "The hilltop temple above Haridwar reached by ropeway, with a view over the town, the canal and the plain.",
        "img": "/images/sightseeing/Haridwar/Mansa_Devi_Temple.jpg"
      },
      {
        "name": "Ram Jhula and Parmarth Niketan",
        "desc": "The suspension bridge across the Ganga at Rishikesh to Swarg Ashram and the riverside steps of Parmarth Niketan.",
        "img": "/images/sightseeing/Rishikesh/Ram_Jhula.jpg"
      },
      {
        "name": "Laxman Jhula",
        "desc": "The upstream bridge and the Tapovan bank with its cafes and ghats, the busiest and best-known corner of Rishikesh.",
        "img": "/images/sightseeing/Rishikesh/Laxman_Jhula.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Noida to Haridwar and Rishikesh and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Noida",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March, avoiding the Kanwar weeks of Shravan",
    tips: [
      "The Ganga Aarti at Har Ki Pauri is at sunset; staying for it moves the return to Noida past midnight, so tell us when booking if you want it",
      "Shoes come off at the ghats and temples; carry a bag for them",
      "In the Kanwar weeks of Shravan the highway is given over to pilgrims on foot and the trip is best avoided",
      "The Mansa Devi ropeway queue is shortest before noon; the plan puts it in the morning",
      "This is the longest of our same-day runs; an overnight in Rishikesh is the easier version"
    ],
    closedDay: "None",
    description: "Haridwar and Rishikesh in a day from Noida is the longest same-day run we offer. Rishikesh is 240 km from Noida and Haridwar 225 km, and the drive takes about 5 hours each way, so the day starts well before dawn and ends late. It is done often, and it is worth knowing what you are signing up for.\n\nThe cab leaves Noida on NH9 and joins the Delhi-Meerut Expressway at Ghaziabad, then takes NH334 through Muzaffarnagar and Roorkee to Haridwar, with a tea stop at a highway dhaba on the way. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, a short run from Noida, so the pickup is on time even at that hour.\n\nHaridwar comes first. Har Ki Pauri is the town's principal ghat, the Brahma Kund the bathing steps where the Ganga leaves the hills; in the morning it is calm enough to sit on the steps. The ropeway up to Mansa Devi Temple on the Bilwa Parvat follows, with the view over the town and the canal, and the queue is shortest before noon.\n\nAfter lunch the cab runs up the river to Rishikesh. Triveni Ghat is the town's main ghat; Ram Jhula, the suspension bridge, crosses to Swarg Ashram and the riverside steps of Parmarth Niketan; and upstream, Laxman Jhula and the Tapovan bank hold the cafes and ghats that most visitors picture when they think of Rishikesh. The Beatles Ashram, Chaurasi Kutia, is a short walk from Ram Jhula if you would rather see it than the bridges.\n\nThe return is the same 5 hours, so plan on being back in Noida between 9:30 and 10:30 PM. The Ganga Aarti at Har Ki Pauri begins at sunset, and staying for it moves the return past midnight; if you want it the day is rearranged so that Rishikesh comes first and Haridwar last. Say so when booking.\n\nThe Kanwar weeks of Shravan are the exception to everything above: the highway is given over to pilgrims on foot and traffic is diverted, so the trip is best avoided then. If the day looks too long, the same cab stays overnight in Rishikesh and brings you back the next afternoon, which is the easier version of this trip.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Ropeway tickets, any entry at the Beatles Ashram and meals are your own.",
    faqs: [
      fareFaq("Same Day Haridwar and Rishikesh Tour from Noida", 240),
      ...[
      {
        "question": "How far are Haridwar and Rishikesh from Noida?",
        "answer": "Haridwar is 225 km from Noida and Rishikesh 240 km. The drive takes about 5 hours each way by the Delhi-Meerut Expressway and NH334."
      },
      {
        "question": "Is Haridwar and Rishikesh possible in one day from Noida?",
        "answer": "Yes, with a start around 4:30 AM. The plan gives Haridwar the morning and Rishikesh the afternoon, and brings you back between 9:30 and 10:30 PM. An overnight in Rishikesh is the easier version."
      },
      {
        "question": "Can we stay for the Ganga Aarti at Har Ki Pauri?",
        "answer": "Yes. It begins at sunset, so the return to Noida moves past midnight. The day is then rearranged with Rishikesh first and Haridwar last; tell us when booking."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH9 to the Delhi-Meerut Expressway at Ghaziabad, then NH334 through Muzaffarnagar and Roorkee to Haridwar, and up the river to Rishikesh."
      },
      {
        "question": "When should we avoid this trip?",
        "answer": "In the Kanwar weeks of Shravan, when the highway is given over to pilgrims on foot and traffic is diverted. The rest of the year the road is good."
      }
    ],
    ],
  },
  "same-day-jaipur-from-gurgaon": {
    slug: "same-day-jaipur-from-gurgaon",
    heroImage: "/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg",
    title: "Same Day Jaipur Tour from Gurgaon",
    h1: "Same Day Jaipur Tour from Gurgaon",
    origin: "Gurgaon",
    destination: "Jaipur",
    distance: "265 km one way",
    totalDuration: "15-16 hours",
    driveTime: "4h 30m one way",
    route: "NH48 via Manesar, Behror and Shahpura",
    departureTime: "4:30-5:30 AM",
    returnTime: "8:30-9:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(265),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Gurgaon",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Jaipur on NH48 through Behror and Shahpura",
        "duration": "4h 30m",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Amber Fort",
        "duration": "2 hours",
        "icon": "landmark"
      },
      {
        "time": "11:45 AM",
        "activity": "Jal Mahal photo stop on Man Sagar lake",
        "duration": "20 min",
        "icon": "camera"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in the old city",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "City Palace and Jantar Mantar",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "2:45 PM",
        "activity": "Hawa Mahal",
        "duration": "45 min",
        "icon": "camera"
      },
      {
        "time": "3:30 PM",
        "activity": "Johari Bazaar",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:15 PM",
        "activity": "Return drive to Gurgaon",
        "duration": "4h 30m",
        "icon": "car"
      },
      {
        "time": "8:45 PM",
        "activity": "Drop at your home or hotel in Gurgaon",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Amber Fort",
        "desc": "The hill fort of the Kachwaha rulers above Maota lake: Jaleb Chowk, the Diwan-i-Aam, Ganesh Pol and the mirror-work of the Sheesh Mahal.",
        "img": "/images/sightseeing/Jaipur/amber_fort.jpg"
      },
      {
        "name": "Jal Mahal",
        "desc": "The palace that stands in Man Sagar lake on the road back from Amer, seen from the lakeside promenade.",
        "img": "/images/sightseeing/Jaipur/Jal_Mahal.jpg"
      },
      {
        "name": "City Palace and Jantar Mantar",
        "desc": "The royal palace with the Mubarak Mahal, the painted gates of Pritam Niwas Chowk and Chandra Mahal, beside Jai Singh's observatory of giant stone instruments.",
        "img": "/images/sightseeing/Jaipur/city_palace.jpg"
      },
      {
        "name": "Hawa Mahal",
        "desc": "The screen of latticed windows on the main street of the old city, built for the women of the court to watch the processions below.",
        "img": "/images/sightseeing/Jaipur/Hawa_Mahal.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Gurgaon to Jaipur and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Gurgaon",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "Amber Fort is first because it is on the way in from Delhi and quietest early; the jeeps up the hill save the climb",
      "Hawa Mahal is best photographed from the cafes across the street; the entrance is round the back",
      "A composite ticket covers several of the government monuments; ask at the first counter",
      "Agree a price before you buy in Johari Bazaar; the lanes are known for gems and jewellery, and for bargaining",
      "Nahargarh Fort at sunset can be added, but it pushes the return later"
    ],
    closedDay: "None; check the day's timings when booking",
    description: "Jaipur in a day from Gurgaon is a long run with a lot to show for it. The distance is 265 km one way and the drive takes about 4h 30m on NH48, the Delhi to Jaipur highway, which starts practically at Gurgaon's door. A pickup around 5:00 AM puts you at Amber Fort as it opens and leaves the afternoon for the old city.\n\nNH48 runs south-west through Manesar, Dharuhera and Behror, past Kotputli and Shahpura, and drops into Jaipur from the north past Amer. That is why Amber Fort is the first stop: the cab reaches it before it reaches the city. There is a tea stop at one of the highway restaurants on the way.\n\nAmber Fort is the hill fort of the Kachwaha rulers above Maota lake. Jeeps run up from the car park to Suraj Pol and the great courtyard of Jaleb Chowk; inside are the Diwan-i-Aam, the painted Ganesh Pol gateway and the mirror-work of the Sheesh Mahal, with the Jaigarh walls on the ridge above. On the way back into the city the cab stops on the lakeside for Jal Mahal, the palace that stands in Man Sagar lake.\n\nAfter lunch the plan turns to the old city. The City Palace holds the Mubarak Mahal, the painted gates of Pritam Niwas Chowk and the Chandra Mahal, and Jantar Mantar next door is Jai Singh's observatory of giant stone instruments, a UNESCO World Heritage Site. Hawa Mahal is a few minutes' walk away, the screen of latticed windows over the main street; the entrance is round the back, and the best photograph is from the cafes opposite.\n\nJohari Bazaar runs south from Hawa Mahal and is the place for gems, jewellery, block prints and the city's sweets. Albert Hall Museum at the end of the old city, or Nahargarh Fort for the sunset view, can be added if you are willing to return later.\n\nThe return is the same 4h 30m, so plan on being back in Gurgaon between 8:30 and 9:30 PM. The day is planned around opening hours and the driver waits at every stop; if a monument is busy the order can change.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Monument tickets, the jeep up to Amber, any guide and meals are your own. If you would rather see Jaipur properly, the same cab stays overnight and returns the next evening.",
    faqs: [
      fareFaq("Same Day Jaipur Tour from Gurgaon", 265),
      ...[
      {
        "question": "How far is Jaipur from Gurgaon and how long is the drive?",
        "answer": "Jaipur is 265 km from Gurgaon and the drive takes about 4h 30m on NH48 through Manesar, Behror and Shahpura."
      },
      {
        "question": "Is Jaipur possible in one day from Gurgaon?",
        "answer": "Yes, with a pickup around 5:00 AM. There is time for Amber Fort, Jal Mahal, the City Palace, Jantar Mantar, Hawa Mahal and Johari Bazaar, with a return between 8:30 and 9:30 PM."
      },
      {
        "question": "Why is Amber Fort the first stop?",
        "answer": "Because NH48 enters Jaipur from the north past Amer, so the cab reaches the fort before the city, and the fort is quietest when it opens."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH48, the Delhi to Jaipur highway, through Manesar, Dharuhera, Behror, Kotputli and Shahpura."
      },
      {
        "question": "Can we change the plan or stay overnight?",
        "answer": "Yes. You can drop a monument, add Albert Hall or Nahargarh at sunset, or have the same cab stay overnight and return the next evening. Tell us when booking."
      }
    ],
    ],
  },
  "same-day-jaipur-from-noida": {
    slug: "same-day-jaipur-from-noida",
    heroImage: "/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg",
    title: "Same Day Jaipur Tour from Noida",
    h1: "Same Day Jaipur Tour from Noida",
    origin: "Noida",
    destination: "Jaipur",
    distance: "290 km one way",
    totalDuration: "16-17 hours",
    driveTime: "5h one way",
    route: "NH48 via Gurgaon, Behror and Shahpura",
    departureTime: "4:00-5:00 AM",
    returnTime: "9:00-10:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(290),
    itinerary: [
      {
        "time": "4:30 AM",
        "activity": "Pickup from your home or hotel in Noida",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "4:45 AM",
        "activity": "Drive to Jaipur on NH48 through Gurgaon, Behror and Shahpura",
        "duration": "5 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Amber Fort",
        "duration": "2 hours",
        "icon": "landmark"
      },
      {
        "time": "11:45 AM",
        "activity": "Jal Mahal photo stop on Man Sagar lake",
        "duration": "20 min",
        "icon": "camera"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in the old city",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "City Palace and Jantar Mantar",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "2:45 PM",
        "activity": "Hawa Mahal",
        "duration": "45 min",
        "icon": "camera"
      },
      {
        "time": "3:30 PM",
        "activity": "Johari Bazaar",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:15 PM",
        "activity": "Return drive to Noida",
        "duration": "5 hours",
        "icon": "car"
      },
      {
        "time": "9:15 PM",
        "activity": "Drop at your home or hotel in Noida",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Amber Fort",
        "desc": "The hill fort of the Kachwaha rulers above Maota lake: Jaleb Chowk, the Diwan-i-Aam, Ganesh Pol and the mirror-work of the Sheesh Mahal.",
        "img": "/images/sightseeing/Jaipur/amber_fort.jpg"
      },
      {
        "name": "Jal Mahal",
        "desc": "The palace that stands in Man Sagar lake on the road back from Amer, seen from the lakeside promenade.",
        "img": "/images/sightseeing/Jaipur/Jal_Mahal.jpg"
      },
      {
        "name": "City Palace and Jantar Mantar",
        "desc": "The royal palace with the Mubarak Mahal, the painted gates of Pritam Niwas Chowk and Chandra Mahal, beside Jai Singh's observatory of giant stone instruments.",
        "img": "/images/sightseeing/Jaipur/jantar_mantar.jpg"
      },
      {
        "name": "Hawa Mahal",
        "desc": "The screen of latticed windows on the main street of the old city, built for the women of the court to watch the processions below.",
        "img": "/images/sightseeing/Jaipur/Hawa_Mahal.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Noida to Jaipur and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Noida",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "Amber Fort is first because it is on the way in from Delhi and quietest early; the jeeps up the hill save the climb",
      "Hawa Mahal is best photographed from the cafes across the street; the entrance is round the back",
      "A composite ticket covers several of the government monuments; ask at the first counter",
      "Agree a price before you buy in Johari Bazaar; the lanes are known for gems and jewellery, and for bargaining",
      "Crossing Delhi before dawn is what makes the day work; a later start adds an hour of city traffic"
    ],
    closedDay: "None; check the day's timings when booking",
    description: "Jaipur in a day from Noida is a long run and a full one. The distance is 290 km one way and the drive takes about 5 hours on NH48, so the day starts around 4:30 AM, before Delhi's traffic, and ends after dark. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, a short run from Noida, so the pickup is on time even at that hour.\n\nThe cab crosses Delhi while it is empty and joins NH48 at Gurgaon, then runs south-west through Manesar, Dharuhera and Behror, past Kotputli and Shahpura, and drops into Jaipur from the north past Amer. That is why Amber Fort is the first stop: the cab reaches it before it reaches the city. There is a tea stop at one of the highway restaurants on the way.\n\nAmber Fort is the hill fort of the Kachwaha rulers above Maota lake. Jeeps run up from the car park to Suraj Pol and the great courtyard of Jaleb Chowk; inside are the Diwan-i-Aam, the painted Ganesh Pol gateway and the mirror-work of the Sheesh Mahal, with the Jaigarh walls on the ridge above. On the way back into the city the cab stops on the lakeside for Jal Mahal, the palace that stands in Man Sagar lake.\n\nAfter lunch the plan turns to the old city. The City Palace holds the Mubarak Mahal, the painted gates of Pritam Niwas Chowk and the Chandra Mahal, and Jantar Mantar next door is Jai Singh's observatory of giant stone instruments, a UNESCO World Heritage Site. Hawa Mahal is a few minutes' walk away, the screen of latticed windows over the main street; the entrance is round the back, and the best photograph is from the cafes opposite.\n\nJohari Bazaar runs south from Hawa Mahal and is the place for gems, jewellery, block prints and the city's sweets. Albert Hall Museum or Nahargarh Fort at sunset can be added if you are willing to return later.\n\nThe return is the same 5 hours, so plan on being back in Noida between 9:00 and 10:00 PM. The day is planned around opening hours and the driver waits at every stop; if a monument is busy the order can change.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Monument tickets, the jeep up to Amber, any guide and meals are your own. If the day looks too long, the same cab stays overnight in Jaipur and returns the next evening.",
    faqs: [
      fareFaq("Same Day Jaipur Tour from Noida", 290),
      ...[
      {
        "question": "How far is Jaipur from Noida and how long is the drive?",
        "answer": "Jaipur is 290 km from Noida and the drive takes about 5 hours on NH48 through Gurgaon, Behror and Shahpura."
      },
      {
        "question": "Is Jaipur possible in one day from Noida?",
        "answer": "Yes, with a pickup around 4:30 AM so that the cab crosses Delhi before the traffic. There is time for Amber Fort, Jal Mahal, the City Palace, Jantar Mantar, Hawa Mahal and Johari Bazaar, with a return between 9:00 and 10:00 PM."
      },
      {
        "question": "Why is Amber Fort the first stop?",
        "answer": "Because NH48 enters Jaipur from the north past Amer, so the cab reaches the fort before the city, and the fort is quietest when it opens."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "Across Delhi to Gurgaon, then NH48 through Manesar, Dharuhera, Behror, Kotputli and Shahpura into Jaipur."
      },
      {
        "question": "Can we change the plan or stay overnight?",
        "answer": "Yes. You can drop a monument, add Albert Hall or Nahargarh at sunset, or have the same cab stay overnight and return the next evening. Tell us when booking."
      }
    ],
    ],
  },
  "same-day-khatu-shyam-from-jaipur": {
    slug: "same-day-khatu-shyam-from-jaipur",
    heroImage: "/images/sightseeing/Khatu_Shyam/khtau_shyam_hero.jpg",
    title: "Same Day Khatu Shyam Tour from Jaipur",
    h1: "Same Day Khatu Shyam Tour from Jaipur",
    origin: "Jaipur",
    destination: "Khatu Shyam",
    distance: "85 km one way",
    totalDuration: "8-9 hours",
    driveTime: "1.5-2 hours one way",
    route: "NH52 via Chomu and Reengus, then the Khatu road",
    departureTime: "5:30-6:30 AM",
    returnTime: "2:30-3:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(85),
    itinerary: [
      {
        "time": "6:00 AM",
        "activity": "Pickup from your hotel or home in Jaipur",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:15 AM",
        "activity": "Drive to Khatu on NH52 through Chomu and Reengus",
        "duration": "1.5-2 hours",
        "icon": "route"
      },
      {
        "time": "8:00 AM",
        "activity": "Darshan at Khatu Shyam Ji Temple",
        "duration": "2 hours",
        "icon": "temple"
      },
      {
        "time": "10:00 AM",
        "activity": "Shyam Kund",
        "duration": "30 min",
        "icon": "temple"
      },
      {
        "time": "10:45 AM",
        "activity": "Shyam Bagh and the prasad bazaar",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "11:45 AM",
        "activity": "Lunch in Khatu",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "12:45 PM",
        "activity": "Return drive to Jaipur",
        "duration": "1.5-2 hours",
        "icon": "car"
      },
      {
        "time": "2:30 PM",
        "activity": "Drop at your hotel or home in Jaipur",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Khatu Shyam Ji Temple",
        "desc": "The temple of Shyam Baba, the deified Barbarika of the Mahabharata, whose head is worshipped here; darshan runs through the day with the aarti at set hours.",
        "img": "/images/sightseeing/Khatu_Shyam/Temple_Aarti.jpg"
      },
      {
        "name": "Shyam Kund",
        "desc": "The sacred tank where the head of Barbarika is said to have been found, where pilgrims bathe before darshan.",
        "img": "/images/sightseeing/Khatu_Shyam/Shyam_Kund.jpg"
      },
      {
        "name": "Shyam Bagh",
        "desc": "The garden beside the temple with the samadhi of Aloo Singh, the devotee who built the shrine, and the lanes of prasad and offering stalls around it.",
        "img": "/images/sightseeing/Khatu_Shyam/khtau_shyam_hero.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Jaipur to Khatu Shyam and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Jaipur",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; the Phalgun fair draws the largest crowds",
    tips: [
      "Ekadashi days and the Phalgun fair bring very long queues; on those days allow the whole morning for darshan",
      "The temple's aarti schedule is fixed; if you want a particular aarti, tell us and the pickup is set for it",
      "Shoes, bags and phones are left outside the darshan queue; carry only what you need",
      "The cab parks at the edge of the village and the last stretch to the temple is on foot through the bazaar",
      "Jeen Mata temple near Reengus or Salasar Balaji can be added, but Salasar turns this into a full-day run"
    ],
    closedDay: "None; Ekadashi days are very crowded",
    description: "Khatu Shyam Ji is the pilgrimage from Jaipur that fits in a morning and still leaves the afternoon free. The temple is 85 km from Jaipur and the drive takes 1.5-2 hours, so a pickup around 6:00 AM has you in the darshan queue before the day's crowds build, and back in the city by mid-afternoon.\n\nThe cab takes NH52, the Jaipur to Sikar highway, north through Chomu to Reengus, then turns west on the Khatu road into the village. The road is good and the run is short enough that there is no need for a dhaba stop; breakfast is better in Khatu after darshan.\n\nKhatu Shyam Ji is Barbarika of the Mahabharata, grandson of Bhima, who gave his head to Krishna before the war and was granted that he would be worshipped by Krishna's own name in the Kali Yuga. The head is said to have been found in the tank that is now Shyam Kund and enshrined in the temple that Aloo Singh built. Darshan runs through the day, with the aarti at set hours, and the queue is shortest in the early morning on ordinary days.\n\nThe cab parks at the edge of the village and the last stretch is on foot through the bazaar lanes, past the stalls of churma, flags and offerings. Shoes, bags and phones are left outside the queue. After darshan the walk continues to Shyam Kund, where pilgrims bathe, and to Shyam Bagh, the garden with Aloo Singh's samadhi, before breakfast or an early lunch in the village.\n\nEkadashi days and the Phalgun fair draw very large crowds, and on those days darshan can take the whole morning; the plan allows for it, and the driver will tell you what the day looks like. If you want a particular aarti, the pickup is set for it.\n\nThe return is the same 1.5-2 hours, so you are back in Jaipur between 2:30 and 3:30 PM. Jeen Mata temple near Reengus can be added on the way back, and Salasar Balaji can be added too, though that turns the morning into a full-day run; say so when booking.\n\nThe booking covers the cab, driver and fuel with waiting at every stop, and toll and parking are paid at actual. Offerings, prasad and meals are your own.",
    faqs: [
      fareFaq("Same Day Khatu Shyam Tour from Jaipur", 85),
      ...[
      {
        "question": "How far is Khatu Shyam from Jaipur and how long is the drive?",
        "answer": "Khatu is 85 km from Jaipur and the drive takes 1.5-2 hours on NH52 through Chomu and Reengus."
      },
      {
        "question": "What time should we leave Jaipur for Khatu Shyam?",
        "answer": "Between 5:30 and 6:30 AM on ordinary days, so that you are in the darshan queue before the crowds. If you want a particular aarti, tell us and the pickup is set for it."
      },
      {
        "question": "Which days are busiest at Khatu Shyam?",
        "answer": "Ekadashi days and the Phalgun fair. On those days darshan can take the whole morning; the plan allows for it, but an earlier start helps."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH52, the Jaipur to Sikar highway, through Chomu to Reengus, then the Khatu road west into the village."
      },
      {
        "question": "Can we add Jeen Mata or Salasar Balaji?",
        "answer": "Yes. Jeen Mata temple near Reengus fits on the way back. Salasar Balaji can be added too, but it turns the morning into a full-day run; say so when booking."
      }
    ],
    ],
  },
  "same-day-mathura-vrindavan-from-ghaziabad": {
    slug: "same-day-mathura-vrindavan-from-ghaziabad",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Mathura and Vrindavan Tour from Ghaziabad",
    h1: "Same Day Mathura and Vrindavan Tour from Ghaziabad",
    origin: "Ghaziabad",
    destination: "Mathura and Vrindavan",
    distance: "180 km one way",
    totalDuration: "15-16 hours",
    driveTime: "3-4 hours one way",
    route: "Yamuna Expressway via Greater Noida to the Mathura exit",
    departureTime: "4:30-5:30 AM",
    returnTime: "8:30-9:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(180),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Ghaziabad",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Vrindavan on the Yamuna Expressway",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "8:45 AM",
        "activity": "Banke Bihari Temple, morning darshan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "10:30 AM",
        "activity": "Prem Mandir and ISKCON's Krishna Balaram Mandir",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in Vrindavan",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "Drive to Mathura",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "1:45 PM",
        "activity": "Vishram Ghat, the Yamuna ghats and the old city",
        "duration": "2 hours",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Shri Krishna Janmabhoomi, afternoon opening",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "5:15 PM",
        "activity": "Return drive to Ghaziabad",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:45 PM",
        "activity": "Drop at your home or hotel in Ghaziabad",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Banke Bihari Temple",
        "desc": "Vrindavan's most visited temple, in the lanes of the old town, where the curtain before the deity is drawn and opened through the darshan.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg"
      },
      {
        "name": "Prem Mandir",
        "desc": "The white marble temple on the Vrindavan bypass, carved with scenes from Krishna's life and lit in changing colours after dark.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg"
      },
      {
        "name": "Shri Krishna Janmabhoomi",
        "desc": "The temple complex in Mathura at the site held to be Krishna's birthplace, with the prison-cell shrine at its heart and strict security at the gate.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Krishna_Janmabhoomi.jpg"
      },
      {
        "name": "Vishram Ghat",
        "desc": "Mathura's main ghat on the Yamuna, where Krishna is said to have rested after defeating Kans, and where the evening aarti is held.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Vishram_Ghat.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Ghaziabad to Mathura and Vrindavan and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Ghaziabad",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; Holi and Janmashtami are the great festivals, and the busiest days",
    tips: [
      "Most Mathura and Vrindavan temples close for a few hours after midday; the plan is built around the morning darshan in Vrindavan and the late-afternoon opening in Mathura",
      "Phones, cameras and bags are not allowed inside Shri Krishna Janmabhoomi; leave them in the cab",
      "Vrindavan's old lanes are too narrow for cars; the cab parks at the edge and the last stretch is on foot or by e-rickshaw",
      "Watch your belongings and glasses around the monkeys of Vrindavan",
      "Shoes come off at every temple; carry a bag for them"
    ],
    closedDay: "None; temples close for a few hours after midday",
    description: "Mathura and Vrindavan are the nearest great pilgrimage to Ghaziabad. Vrindavan is 180 km away and Mathura 170 km, and the drive takes 3-4 hours on the Yamuna Expressway, so a pickup around 5:00 AM has you at Banke Bihari for the morning darshan and leaves the afternoon for Mathura. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, so the pickup is local.\n\nThe cab heads south through Noida to Greater Noida and joins the Yamuna Expressway, a straight, quiet road at that hour, leaving it at the Mathura exit for Vrindavan. The temples of both towns close for a few hours after midday, which is why the day is arranged as it is: Vrindavan's morning darshan, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon.\n\nVrindavan begins at Banke Bihari, the most visited temple in the town, deep in the old lanes where the cab cannot go; the driver parks at the edge and you walk or take an e-rickshaw. The darshan is unlike any other: the curtain before the deity is drawn and opened again and again, so that no one looks for too long. Nidhivan and Radha Vallabh are in the same lanes if you have time.\n\nPrem Mandir on the bypass road is the white marble temple carved with scenes from Krishna's life, with gardens of sculpted tableaux around it, and ISKCON's Krishna Balaram Mandir nearby holds the samadhi of its founder and keeps up a constant kirtan. Both are open through the morning, and lunch follows in Vrindavan.\n\nMathura in the afternoon starts at Vishram Ghat, where Krishna is said to have rested after defeating Kans and where boats wait on the Yamuna; the Dwarkadhish temple and Holi Gate are in the lanes behind. Shri Krishna Janmabhoomi, the temple complex at the site held to be Krishna's birthplace, reopens in the late afternoon; security is strict and phones, cameras and bags stay in the cab.\n\nThe return is the same 3-4 hours, so plan on being back in Ghaziabad between 8:30 and 9:30 PM. If you would rather see Prem Mandir lit up after dark, or the Yamuna aarti at Vishram Ghat, the day shifts later; say so when booking. Govardhan can be added for a longer day.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Offerings, e-rickshaws in the lanes, boats and meals are your own.",
    faqs: [
      fareFaq("Same Day Mathura and Vrindavan Tour from Ghaziabad", 180),
      ...[
      {
        "question": "How far are Mathura and Vrindavan from Ghaziabad?",
        "answer": "Mathura is 170 km from Ghaziabad and Vrindavan 180 km. The drive takes 3-4 hours on the Yamuna Expressway via Greater Noida."
      },
      {
        "question": "Why does the plan visit Vrindavan before Mathura?",
        "answer": "Because most temples in both towns close for a few hours after midday. The morning darshan at Banke Bihari and Prem Mandir, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon uses the day without waiting at closed doors."
      },
      {
        "question": "What time should we leave Ghaziabad?",
        "answer": "Between 4:30 and 5:30 AM. That gets the cab through Noida before the traffic and puts you at Banke Bihari in the morning darshan window."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "South through Noida to Greater Noida, then the Yamuna Expressway to the Mathura exit for Vrindavan, and back the same way."
      },
      {
        "question": "Can we add Govardhan or stay for the evening aarti?",
        "answer": "Yes. Govardhan makes a longer day, and staying for Prem Mandir's lights or the Vishram Ghat aarti moves the return later. Tell us when booking and the plan is adjusted."
      }
    ],
    ],
  },
  "same-day-mathura-vrindavan-from-gurgaon": {
    slug: "same-day-mathura-vrindavan-from-gurgaon",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Mathura and Vrindavan Tour from Gurgaon",
    h1: "Same Day Mathura and Vrindavan Tour from Gurgaon",
    origin: "Gurgaon",
    destination: "Mathura and Vrindavan",
    distance: "175 km one way",
    totalDuration: "15-16 hours",
    driveTime: "3-4 hours one way",
    route: "NH19 via Faridabad, Palwal and Kosi Kalan",
    departureTime: "4:30-5:30 AM",
    returnTime: "8:30-9:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(175),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Gurgaon",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Vrindavan on NH19 through Faridabad and Palwal",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "8:45 AM",
        "activity": "Banke Bihari Temple, morning darshan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "10:30 AM",
        "activity": "Prem Mandir and ISKCON's Krishna Balaram Mandir",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in Vrindavan",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "Drive to Mathura",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "1:45 PM",
        "activity": "Vishram Ghat, the Yamuna ghats and the old city",
        "duration": "2 hours",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Shri Krishna Janmabhoomi, afternoon opening",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "5:15 PM",
        "activity": "Return drive to Gurgaon",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:45 PM",
        "activity": "Drop at your home or hotel in Gurgaon",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Banke Bihari Temple",
        "desc": "Vrindavan's most visited temple, in the lanes of the old town, where the curtain before the deity is drawn and opened through the darshan.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg"
      },
      {
        "name": "Prem Mandir",
        "desc": "The white marble temple on the Vrindavan bypass, carved with scenes from Krishna's life and lit in changing colours after dark.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg"
      },
      {
        "name": "Shri Krishna Janmabhoomi",
        "desc": "The temple complex in Mathura at the site held to be Krishna's birthplace, with the prison-cell shrine at its heart and strict security at the gate.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Krishna_Janmabhoomi.jpg"
      },
      {
        "name": "Vishram Ghat",
        "desc": "Mathura's main ghat on the Yamuna, where Krishna is said to have rested after defeating Kans, and where the evening aarti is held.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Vishram_Ghat.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Gurgaon to Mathura and Vrindavan and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Gurgaon",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; Holi and Janmashtami are the great festivals, and the busiest days",
    tips: [
      "Most Mathura and Vrindavan temples close for a few hours after midday; the plan is built around the morning darshan in Vrindavan and the late-afternoon opening in Mathura",
      "Phones, cameras and bags are not allowed inside Shri Krishna Janmabhoomi; leave them in the cab",
      "Vrindavan's old lanes are too narrow for cars; the cab parks at the edge and the last stretch is on foot or by e-rickshaw",
      "Watch your belongings and glasses around the monkeys of Vrindavan",
      "Shoes come off at every temple; carry a bag for them"
    ],
    closedDay: "None; temples close for a few hours after midday",
    description: "Mathura and Vrindavan are a long morning's drive from Gurgaon and a full day's pilgrimage. Mathura is 175 km from Gurgaon and the drive takes 3-4 hours on NH19, so a pickup around 5:00 AM has you at Banke Bihari for the morning darshan and leaves the afternoon for Mathura's ghats and Janmabhoomi.\n\nThe cab takes NH19 out through Faridabad and Palwal, past Hodal and Kosi Kalan, and turns off at Chhatikara for Vrindavan. The temples of both towns close for a few hours after midday, which is why the day is arranged as it is: Vrindavan's morning darshan, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon.\n\nVrindavan begins at Banke Bihari, the most visited temple in the town, deep in the old lanes where the cab cannot go; the driver parks at the edge and you walk or take an e-rickshaw. The darshan is unlike any other: the curtain before the deity is drawn and opened again and again, so that no one looks for too long. Nidhivan and Radha Vallabh are in the same lanes if you have time.\n\nPrem Mandir on the bypass road is the white marble temple carved with scenes from Krishna's life, with gardens of sculpted tableaux around it, and ISKCON's Krishna Balaram Mandir nearby holds the samadhi of its founder and keeps up a constant kirtan. Both are open through the morning, and lunch follows in Vrindavan.\n\nMathura in the afternoon starts at Vishram Ghat, where Krishna is said to have rested after defeating Kans and where boats wait on the Yamuna; the Dwarkadhish temple and Holi Gate are in the lanes behind. Shri Krishna Janmabhoomi, the temple complex at the site held to be Krishna's birthplace, reopens in the late afternoon; security is strict and phones, cameras and bags stay in the cab.\n\nThe return is the same 3-4 hours, so plan on being back in Gurgaon between 8:30 and 9:30 PM. If you would rather see Prem Mandir lit up after dark, or the Yamuna aarti at Vishram Ghat, the day shifts later; say so when booking. Govardhan can be added for a longer day.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Offerings, e-rickshaws in the lanes, boats and meals are your own.",
    faqs: [
      fareFaq("Same Day Mathura and Vrindavan Tour from Gurgaon", 175),
      ...[
      {
        "question": "How far are Mathura and Vrindavan from Gurgaon?",
        "answer": "Mathura is 175 km from Gurgaon, with Vrindavan a short way before it off NH19. The drive takes 3-4 hours through Faridabad, Palwal and Kosi Kalan."
      },
      {
        "question": "Why does the plan visit Vrindavan before Mathura?",
        "answer": "Because most temples in both towns close for a few hours after midday. The morning darshan at Banke Bihari and Prem Mandir, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon uses the day without waiting at closed doors."
      },
      {
        "question": "What time should we leave Gurgaon?",
        "answer": "Between 4:30 and 5:30 AM. That clears Faridabad before the traffic and puts you at Banke Bihari in the morning darshan window."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH19 through Faridabad, Palwal, Hodal and Kosi Kalan, turning off at Chhatikara for Vrindavan, and back the same way."
      },
      {
        "question": "Can we add Govardhan or stay for the evening aarti?",
        "answer": "Yes. Govardhan makes a longer day, and staying for Prem Mandir's lights or the Vishram Ghat aarti moves the return later. Tell us when booking and the plan is adjusted."
      }
    ],
    ],
  },
  "same-day-mathura-vrindavan-from-noida": {
    slug: "same-day-mathura-vrindavan-from-noida",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Mathura and Vrindavan Tour from Noida",
    h1: "Same Day Mathura and Vrindavan Tour from Noida",
    origin: "Noida",
    destination: "Mathura and Vrindavan",
    distance: "145 km one way",
    totalDuration: "14-15 hours",
    driveTime: "2h 30m one way",
    route: "Yamuna Expressway from Greater Noida to the Mathura exit",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:30-8:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(145),
    itinerary: [
      {
        "time": "5:30 AM",
        "activity": "Pickup from your home or hotel in Noida",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:45 AM",
        "activity": "Drive to Vrindavan on the Yamuna Expressway",
        "duration": "2h 30m",
        "icon": "route"
      },
      {
        "time": "8:15 AM",
        "activity": "Banke Bihari Temple, morning darshan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "10:00 AM",
        "activity": "Prem Mandir and ISKCON's Krishna Balaram Mandir",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "11:45 AM",
        "activity": "Lunch in Vrindavan",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "12:45 PM",
        "activity": "Drive to Mathura",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "1:15 PM",
        "activity": "Vishram Ghat, the Yamuna ghats and the old city",
        "duration": "2.5 hours",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Shri Krishna Janmabhoomi, afternoon opening",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "5:15 PM",
        "activity": "Return drive to Noida",
        "duration": "2h 30m",
        "icon": "car"
      },
      {
        "time": "7:45 PM",
        "activity": "Drop at your home or hotel in Noida",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Banke Bihari Temple",
        "desc": "Vrindavan's most visited temple, in the lanes of the old town, where the curtain before the deity is drawn and opened through the darshan.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg"
      },
      {
        "name": "Prem Mandir",
        "desc": "The white marble temple on the Vrindavan bypass, carved with scenes from Krishna's life and lit in changing colours after dark.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg"
      },
      {
        "name": "Shri Krishna Janmabhoomi",
        "desc": "The temple complex in Mathura at the site held to be Krishna's birthplace, with the prison-cell shrine at its heart and strict security at the gate.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Krishna_Janmabhoomi.jpg"
      },
      {
        "name": "Vishram Ghat",
        "desc": "Mathura's main ghat on the Yamuna, where Krishna is said to have rested after defeating Kans, and where the evening aarti is held.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Vishram_Ghat.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Noida to Mathura and Vrindavan and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Noida",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; Holi and Janmashtami are the great festivals, and the busiest days",
    tips: [
      "Most Mathura and Vrindavan temples close for a few hours after midday; the plan is built around the morning darshan in Vrindavan and the late-afternoon opening in Mathura",
      "Phones, cameras and bags are not allowed inside Shri Krishna Janmabhoomi; leave them in the cab",
      "Vrindavan's old lanes are too narrow for cars; the cab parks at the edge and the last stretch is on foot or by e-rickshaw",
      "Watch your belongings and glasses around the monkeys of Vrindavan",
      "Shoes come off at every temple; carry a bag for them"
    ],
    closedDay: "None; temples close for a few hours after midday",
    description: "Mathura and Vrindavan are the easiest pilgrimage day from Noida, because the Yamuna Expressway starts on Noida's doorstep. Mathura is 145 km away and the drive takes about 2h 30m, so a pickup around 5:30 AM has you at Banke Bihari for the morning darshan and still leaves a full afternoon for Mathura. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, a short run from Noida.\n\nThe cab runs down to Greater Noida and onto the Yamuna Expressway, a straight, quiet road at that hour, leaving it at the Mathura exit for Vrindavan. The temples of both towns close for a few hours after midday, which is why the day is arranged as it is: Vrindavan's morning darshan, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon.\n\nVrindavan begins at Banke Bihari, the most visited temple in the town, deep in the old lanes where the cab cannot go; the driver parks at the edge and you walk or take an e-rickshaw. The darshan is unlike any other: the curtain before the deity is drawn and opened again and again, so that no one looks for too long. Nidhivan and Radha Vallabh are in the same lanes if you have time.\n\nPrem Mandir on the bypass road is the white marble temple carved with scenes from Krishna's life, with gardens of sculpted tableaux around it, and ISKCON's Krishna Balaram Mandir nearby holds the samadhi of its founder and keeps up a constant kirtan. Both are open through the morning, and lunch follows in Vrindavan.\n\nMathura in the afternoon starts at Vishram Ghat, where Krishna is said to have rested after defeating Kans and where boats wait on the Yamuna; the Dwarkadhish temple and Holi Gate are in the lanes behind, and the shorter drive from Noida leaves time to walk them. Shri Krishna Janmabhoomi, the temple complex at the site held to be Krishna's birthplace, reopens in the late afternoon; security is strict and phones, cameras and bags stay in the cab.\n\nThe return is the same 2h 30m, so plan on being back in Noida between 7:30 and 8:30 PM. Because the drive is short, this is the one Mathura day where staying for Prem Mandir lit up after dark, or the Yamuna aarti at Vishram Ghat, still gets you home at a reasonable hour; say so when booking. Govardhan can be added as well.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Offerings, e-rickshaws in the lanes, boats and meals are your own.",
    faqs: [
      fareFaq("Same Day Mathura and Vrindavan Tour from Noida", 145),
      ...[
      {
        "question": "How far are Mathura and Vrindavan from Noida?",
        "answer": "Mathura is 145 km from Noida, with Vrindavan just before it off the expressway. The drive takes about 2h 30m on the Yamuna Expressway from Greater Noida."
      },
      {
        "question": "Why does the plan visit Vrindavan before Mathura?",
        "answer": "Because most temples in both towns close for a few hours after midday. The morning darshan at Banke Bihari and Prem Mandir, then Mathura's ghats, then Janmabhoomi when it reopens in the late afternoon uses the day without waiting at closed doors."
      },
      {
        "question": "What time should we leave Noida?",
        "answer": "Between 5:00 and 6:00 AM. The expressway is empty at that hour and you reach Banke Bihari in the morning darshan window."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "Down to Greater Noida and onto the Yamuna Expressway to the Mathura exit, and back the same way."
      },
      {
        "question": "Can we stay for the evening aarti or Prem Mandir's lights?",
        "answer": "Yes, and from Noida it still gets you home at a reasonable hour because the drive is short. Govardhan can be added as well. Tell us when booking and the plan is adjusted."
      }
    ],
    ],
  },
  "same-day-naimisharanya-from-lucknow": {
    slug: "same-day-naimisharanya-from-lucknow",
    heroImage: "/images/car/innova_crysta.jpg",
    title: "Same Day Naimisharanya Tour from Lucknow",
    h1: "Same Day Naimisharanya Tour from Lucknow",
    origin: "Lucknow",
    destination: "Naimisharanya",
    distance: "90 km one way",
    totalDuration: "10-11 hours",
    driveTime: "1.5-2 hours one way",
    route: "Sitapur Road (NH30) via Sidhauli",
    departureTime: "6:00-7:00 AM",
    returnTime: "4:30-5:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(90),
    itinerary: [
      {
        "time": "6:30 AM",
        "activity": "Pickup from your home or hotel in Lucknow",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:45 AM",
        "activity": "Drive to Naimisharanya on the Sitapur Road through Sidhauli",
        "duration": "1.5-2 hours",
        "icon": "route"
      },
      {
        "time": "8:30 AM",
        "activity": "Chakra Tirth",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "9:45 AM",
        "activity": "Lalita Devi Temple",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "11:00 AM",
        "activity": "Vyas Gaddi and Suta Gaddi",
        "duration": "45 min",
        "icon": "temple"
      },
      {
        "time": "12:00 PM",
        "activity": "Hanuman Garhi",
        "duration": "30 min",
        "icon": "temple"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in Naimisharanya",
        "duration": "45 min",
        "icon": "coffee"
      },
      {
        "time": "1:45 PM",
        "activity": "Dadhichi Kund at Misrikh",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "3:00 PM",
        "activity": "Return drive to Lucknow",
        "duration": "1.5-2 hours",
        "icon": "car"
      },
      {
        "time": "4:45 PM",
        "activity": "Drop at your home or hotel in Lucknow",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Chakra Tirth",
        "desc": "The circular tank at the heart of Naimisharanya, held to mark the spot where Brahma's chakra came to rest, where pilgrims bathe before the rest of the circuit.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Lalita Devi Temple",
        "desc": "The Shakti Peeth of Naimisharanya and its principal temple, a short walk from Chakra Tirth.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Vyas Gaddi",
        "desc": "The seat beneath an ancient banyan where Ved Vyas is held to have composed and taught the Puranas, with Suta Gaddi beside it where they were recited to the assembled sages.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Dadhichi Kund, Misrikh",
        "desc": "The tank in the nearby town of Misrikh associated with the sage Dadhichi, who gave his bones for Indra's weapon.",
        "img": "/images/car/innova_crysta.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Lucknow to Naimisharanya and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Lucknow",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; the Phalgun parikrama month fills the town",
    tips: [
      "Shoes come off at every shrine; the circuit is mostly on foot, so wear sandals that slip on and off",
      "The temples here keep simple village hours; the driver confirms the day's timings when you set out",
      "In the Phalgun parikrama month the town fills with pilgrims walking the circuit; expect crowds and start earlier",
      "Carry water and a hat; the walk between the shrines is in the open",
      "Misrikh is a separate town a short drive from Naimisharanya; the plan includes it, but it can be dropped to return earlier"
    ],
    closedDay: "None",
    description: "Naimisharanya, the forest of the sages, is the oldest pilgrimage within easy reach of Lucknow and still a quiet one. The town, also called Neemsar, is 90 km from Lucknow and the drive takes 1.5-2 hours on the Sitapur Road, so a pickup around 6:30 AM gives a full morning at the shrines and a return by late afternoon.\n\nThe cab takes the Sitapur Road, NH30, north out of Lucknow past Itaunja to Sidhauli, then turns west for Naimisharanya. It is a plain country road through sugarcane and mango country, and the run is short enough that there is no need for a stop before the town.\n\nChakra Tirth is the heart of the place: a circular tank fed by springs, held to mark the spot where Brahma's chakra came to rest and so to fix the centre of the forest where the sages gathered to hear the Puranas. Pilgrims bathe here first. The Lalita Devi Temple, the town's Shakti Peeth, is a short walk away and is the principal darshan of the day.\n\nVyas Gaddi is the seat beneath an ancient banyan where Ved Vyas is held to have composed and taught the Puranas, and Suta Gaddi beside it is where they were recited to the assembled sages; both are simple, shaded places rather than grand temples. Hanuman Garhi, with its large seated Hanuman, completes the circuit of the town before lunch.\n\nAfter lunch the cab makes the short run to Misrikh, the neighbouring town, for Dadhichi Kund, the tank associated with the sage Dadhichi who gave his bones for Indra's weapon. It is a quiet place, and it rounds off a day that is as much about the countryside and the stillness as about any single building.\n\nIn the Phalgun month pilgrims walk the great parikrama circuit around the forest and the town fills; at that time expect crowds at every shrine and start earlier. In the rest of the year Naimisharanya is one of the least hurried pilgrimages in Uttar Pradesh.\n\nThe return is the same 1.5-2 hours, so you are back in Lucknow between 4:30 and 5:30 PM. The booking covers the cab, driver and fuel for the day with waiting at every stop, and toll and parking are paid at actual. Offerings and meals are your own. Misrikh can be dropped to return earlier; say so when booking.",
    faqs: [
      fareFaq("Same Day Naimisharanya Tour from Lucknow", 90),
      ...[
      {
        "question": "How far is Naimisharanya from Lucknow and how long is the drive?",
        "answer": "Naimisharanya is 90 km from Lucknow and the drive takes 1.5-2 hours on the Sitapur Road through Sidhauli."
      },
      {
        "question": "What is there to see at Naimisharanya?",
        "answer": "Chakra Tirth, the circular tank at the centre of the town; the Lalita Devi Temple, its Shakti Peeth; Vyas Gaddi and Suta Gaddi, where the Puranas are held to have been composed and recited; Hanuman Garhi; and Dadhichi Kund in the neighbouring town of Misrikh."
      },
      {
        "question": "What time should we leave Lucknow?",
        "answer": "Between 6:00 and 7:00 AM. The run is short, and an early start puts you at Chakra Tirth before the day's pilgrims arrive."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "The Sitapur Road, NH30, north out of Lucknow past Itaunja to Sidhauli, then west to Naimisharanya, and back the same way."
      },
      {
        "question": "Is Misrikh included, and can it be dropped?",
        "answer": "Yes, Dadhichi Kund at Misrikh is in the plan after lunch, and it can be dropped if you would rather be back in Lucknow earlier. Tell us when booking."
      }
    ],
    ],
  },
  "same-day-neemrana-from-gurgaon": {
    slug: "same-day-neemrana-from-gurgaon",
    heroImage: "/images/sightseeing/Neemrana/Neemrana_hero_section.jpg",
    title: "Same Day Neemrana Tour from Gurgaon",
    h1: "Same Day Neemrana Tour from Gurgaon",
    origin: "Gurgaon",
    destination: "Neemrana",
    distance: "115 km one way",
    totalDuration: "10-11 hours",
    driveTime: "2h one way",
    route: "NH48 via Manesar and Dharuhera",
    departureTime: "6:30-7:30 AM",
    returnTime: "5:00-6:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(115),
    itinerary: [
      {
        "time": "7:00 AM",
        "activity": "Pickup from your home or hotel in Gurgaon",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "7:15 AM",
        "activity": "Drive to Neemrana on NH48 through Manesar and Dharuhera",
        "duration": "2h",
        "icon": "route"
      },
      {
        "time": "9:15 AM",
        "activity": "Neemrana Baori",
        "duration": "45 min",
        "icon": "landmark"
      },
      {
        "time": "10:15 AM",
        "activity": "Neemrana Fort Palace, day visit",
        "duration": "2 hours",
        "icon": "landmark"
      },
      {
        "time": "12:30 PM",
        "activity": "Lunch at the fort or in the village",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:30 PM",
        "activity": "Zip line session over the fort and the ridge",
        "duration": "1.5 hours",
        "icon": "camera"
      },
      {
        "time": "3:15 PM",
        "activity": "Return drive to Gurgaon",
        "duration": "2h",
        "icon": "car"
      },
      {
        "time": "5:15 PM",
        "activity": "Drop at your home or hotel in Gurgaon",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Neemrana Fort Palace",
        "desc": "The hill fort of the Chauhan line above the village, restored as a heritage hotel and open to day visitors at set hours, with tiered terraces, hanging gardens and views over the Aravalli.",
        "img": "/images/sightseeing/Neemrana/Neemrana_Fort_Palace.jpg"
      },
      {
        "name": "Neemrana Baori",
        "desc": "The deep step well at the edge of the village, a flight of stone steps descending through tiers of arched galleries to the water.",
        "img": "/images/sightseeing/Neemrana/Baori_Step_Well.jpg"
      },
      {
        "name": "Zip line over the fort",
        "desc": "A course of zip lines run from the fort's ramparts across the ridge and back, in sessions at fixed times booked ahead.",
        "img": "/images/sightseeing/Neemrana/Neemrana_Zip_Line.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Gurgaon to Neemrana and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Gurgaon",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "The fort palace is a working hotel; day visitors are admitted at set hours and lunch there is by reservation, so book ahead",
      "Zip line sessions run at fixed times and have age and weight limits; book before the day and arrive early",
      "Wear flat shoes with grip; the fort is all steps and ramps and the baori's steps are worn",
      "The fort is at its best for photographs in the late afternoon light, so the plan keeps it for after the baori",
      "Alwar and Sariska lie beyond Neemrana if you want a longer day; ask when booking"
    ],
    closedDay: "None; the fort admits day visitors at set hours, check when booking",
    description: "Neemrana is the short heritage day out from Gurgaon: a hill fort turned hotel, a step well and a zip line, all just off the Jaipur highway. The fort is 115 km from Gurgaon and the drive takes about 2h on NH48, so there is no need for a dawn start and you are home for dinner.\n\nThe cab leaves Gurgaon on NH48 through Manesar and Dharuhera and crosses into Rajasthan; the fort is visible on its hill from the highway before the turn-off into the village. It is a fast, well-surfaced road, and the only stop is for tea if you want it.\n\nThe Neemrana Baori is the first stop, a deep step well at the edge of the village with flights of stone steps descending through tiers of arched galleries to the water. It is unrestored in parts, home to pigeons and bats, and all the more atmospheric for it; take care on the worn steps.\n\nThe Fort Palace is the reason most people come. The hill fort of the Chauhan line above the village was a ruin for much of the last century and is now a heritage hotel, open to day visitors at set hours. It climbs the hill in tiers of terraces, courtyards, hanging gardens and a pool, and the views from the upper ramparts take in the Aravalli ridge and the plain towards the highway. Lunch is at the fort by reservation, or in the village.\n\nThe zip line is run from the fort's ramparts: a course of several lines across the ridge and back, taking about an hour and a half in a session with a briefing first. Sessions run at fixed times and have age and weight limits, so book before the day and arrive early.\n\nThe return is the same 2h, so you are back in Gurgaon between 5:00 and 6:00 PM. Alwar and Sariska lie beyond Neemrana on the same side of the state, and the day can be stretched to include Alwar's forts and lakes if you prefer more road and less fort; ask when booking.\n\nThe booking covers the cab, driver and fuel for the day with waiting at every stop, and toll and parking are paid at actual. The fort's day-visitor entry, lunch, the zip line and the baori's caretaker are your own.",
    faqs: [
      fareFaq("Same Day Neemrana Tour from Gurgaon", 115),
      ...[
      {
        "question": "How far is Neemrana from Gurgaon and how long is the drive?",
        "answer": "Neemrana is 115 km from Gurgaon and the drive takes about 2h on NH48 through Manesar and Dharuhera."
      },
      {
        "question": "Can we go inside Neemrana Fort Palace without staying there?",
        "answer": "Yes. The fort is a heritage hotel that admits day visitors at set hours for a charge, and lunch there is by reservation. The driver confirms the day's timings and we advise booking lunch ahead."
      },
      {
        "question": "How do we book the zip line?",
        "answer": "Sessions run at fixed times from the fort's ramparts and are booked ahead with the operator. They have age and weight limits, so check these before the day."
      },
      {
        "question": "What time should we leave Gurgaon?",
        "answer": "Between 6:30 and 7:30 AM. The drive is short, and arriving around mid-morning puts the baori and the fort before lunch and the zip line after it."
      },
      {
        "question": "Can the day be extended to Alwar or Sariska?",
        "answer": "Yes. Alwar's forts and lakes lie beyond Neemrana and can replace the zip line for a longer day; Sariska needs a safari booking and a much earlier start. Ask when booking."
      }
    ],
    ],
  },
  "same-day-neemrana-from-noida": {
    slug: "same-day-neemrana-from-noida",
    heroImage: "/images/sightseeing/Neemrana/Neemrana_hero_section.jpg",
    title: "Same Day Neemrana Tour from Noida",
    h1: "Same Day Neemrana Tour from Noida",
    origin: "Noida",
    destination: "Neemrana",
    distance: "165 km one way",
    totalDuration: "12-13 hours",
    driveTime: "3 hours one way",
    route: "NH48 via Gurgaon, Manesar and Dharuhera",
    departureTime: "6:00-7:00 AM",
    returnTime: "6:00-7:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(165),
    itinerary: [
      {
        "time": "6:30 AM",
        "activity": "Pickup from your home or hotel in Noida",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:45 AM",
        "activity": "Drive to Neemrana via Gurgaon and NH48",
        "duration": "3 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Neemrana Baori",
        "duration": "45 min",
        "icon": "landmark"
      },
      {
        "time": "10:45 AM",
        "activity": "Neemrana Fort Palace, day visit",
        "duration": "2 hours",
        "icon": "landmark"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch at the fort or in the village",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:45 PM",
        "activity": "Zip line session over the fort and the ridge",
        "duration": "1.5 hours",
        "icon": "camera"
      },
      {
        "time": "3:30 PM",
        "activity": "Return drive to Noida",
        "duration": "3 hours",
        "icon": "car"
      },
      {
        "time": "6:30 PM",
        "activity": "Drop at your home or hotel in Noida",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Neemrana Fort Palace",
        "desc": "The hill fort of the Chauhan line above the village, restored as a heritage hotel and open to day visitors at set hours, with tiered terraces, hanging gardens and views over the Aravalli.",
        "img": "/images/sightseeing/Neemrana/Neemrana_Fort_Palace.jpg"
      },
      {
        "name": "Neemrana Baori",
        "desc": "The deep step well at the edge of the village, a flight of stone steps descending through tiers of arched galleries to the water.",
        "img": "/images/sightseeing/Neemrana/Baori_Step_Well.jpg"
      },
      {
        "name": "Zip line over the fort",
        "desc": "A course of zip lines run from the fort's ramparts across the ridge and back, in sessions at fixed times booked ahead.",
        "img": "/images/sightseeing/Neemrana/Neemrana_Zip_Line.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Noida to Neemrana and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Noida",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March",
    tips: [
      "The fort palace is a working hotel; day visitors are admitted at set hours and lunch there is by reservation, so book ahead",
      "Zip line sessions run at fixed times and have age and weight limits; book before the day and arrive early",
      "Wear flat shoes with grip; the fort is all steps and ramps and the baori's steps are worn",
      "The fort is at its best for photographs in the late afternoon light, so the plan keeps it for after the baori",
      "Alwar and Sariska lie beyond Neemrana if you want a longer day; ask when booking"
    ],
    closedDay: "None; the fort admits day visitors at set hours, check when booking",
    description: "Neemrana from Noida is a heritage day out with more road than from Gurgaon but still an easy one: a hill fort turned hotel, a step well and a zip line, just off the Jaipur highway. The fort is 165 km from Noida and the drive takes about 3 hours, so a pickup around 6:30 AM gets the cab across Delhi before the traffic and has you at the fort by mid-morning. Triveni Cabs\u2122 is based at Mohan Nagar in Sahibabad, a short run from Noida.\n\nThe cab crosses Delhi to Gurgaon and takes NH48 through Manesar and Dharuhera into Rajasthan; the fort is visible on its hill from the highway before the turn-off into the village. The road beyond Gurgaon is fast and well surfaced, and there is a tea stop on the way if you want one.\n\nThe Neemrana Baori is the first stop, a deep step well at the edge of the village with flights of stone steps descending through tiers of arched galleries to the water. It is unrestored in parts, home to pigeons and bats, and all the more atmospheric for it; take care on the worn steps.\n\nThe Fort Palace is the reason most people come. The hill fort of the Chauhan line above the village was a ruin for much of the last century and is now a heritage hotel, open to day visitors at set hours. It climbs the hill in tiers of terraces, courtyards, hanging gardens and a pool, and the views from the upper ramparts take in the Aravalli ridge and the plain towards the highway. Lunch is at the fort by reservation, or in the village.\n\nThe zip line is run from the fort's ramparts: a course of several lines across the ridge and back, taking about an hour and a half in a session with a briefing first. Sessions run at fixed times and have age and weight limits, so book before the day and arrive early.\n\nThe return is the same 3 hours, so you are back in Noida between 6:00 and 7:00 PM, after the worst of the evening traffic on the Delhi side has thinned. Alwar's forts and lakes can replace the zip line for a longer day; ask when booking.\n\nThe booking covers the cab, driver and fuel for the day with waiting at every stop, and toll and parking are paid at actual. The fort's day-visitor entry, lunch, the zip line and the baori's caretaker are your own.",
    faqs: [
      fareFaq("Same Day Neemrana Tour from Noida", 165),
      ...[
      {
        "question": "How far is Neemrana from Noida and how long is the drive?",
        "answer": "Neemrana is 165 km from Noida and the drive takes about 3 hours, across Delhi to Gurgaon and then NH48 through Manesar and Dharuhera."
      },
      {
        "question": "Can we go inside Neemrana Fort Palace without staying there?",
        "answer": "Yes. The fort is a heritage hotel that admits day visitors at set hours for a charge, and lunch there is by reservation. The driver confirms the day's timings and we advise booking lunch ahead."
      },
      {
        "question": "How do we book the zip line?",
        "answer": "Sessions run at fixed times from the fort's ramparts and are booked ahead with the operator. They have age and weight limits, so check these before the day."
      },
      {
        "question": "What time should we leave Noida?",
        "answer": "Between 6:00 and 7:00 AM, so that the cab crosses Delhi before the morning traffic and reaches Neemrana by mid-morning."
      },
      {
        "question": "Can the day be extended to Alwar?",
        "answer": "Yes. Alwar's forts and lakes lie beyond Neemrana and can replace the zip line for a longer day. Ask when booking."
      }
    ],
    ],
  },
  "same-day-pinjore-morni-from-chandigarh": {
    slug: "same-day-pinjore-morni-from-chandigarh",
    heroImage: "/images/car/innova_crysta.jpg",
    title: "Same Day Pinjore and Morni Hills Tour from Chandigarh",
    h1: "Same Day Pinjore and Morni Hills Tour from Chandigarh",
    origin: "Chandigarh",
    destination: "Pinjore and Morni Hills",
    distance: "45 km one way",
    totalDuration: "9-10 hours",
    driveTime: "45-60 min one way",
    route: "NH5 via Panchkula to Pinjore, then the Panchkula-Morni road",
    departureTime: "7:30-8:30 AM",
    returnTime: "5:30-6:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(45),
    itinerary: [
      {
        "time": "8:00 AM",
        "activity": "Pickup from your home or hotel in Chandigarh",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "8:15 AM",
        "activity": "Drive to Pinjore through Panchkula on NH5",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "9:00 AM",
        "activity": "Yadavindra (Pinjore) Gardens",
        "duration": "1.5 hours",
        "icon": "walk"
      },
      {
        "time": "10:45 AM",
        "activity": "Bhima Devi Temple Site Museum",
        "duration": "45 min",
        "icon": "landmark"
      },
      {
        "time": "11:45 AM",
        "activity": "Drive up to Morni Hills",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "1:00 PM",
        "activity": "Lunch at Morni",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:00 PM",
        "activity": "Tikkar Taal lakes and the adventure park",
        "duration": "1.5 hours",
        "icon": "camera"
      },
      {
        "time": "3:45 PM",
        "activity": "Morni Fort and the ridge viewpoints",
        "duration": "1 hour",
        "icon": "landmark"
      },
      {
        "time": "5:00 PM",
        "activity": "Return drive to Chandigarh",
        "duration": "45-60 min",
        "icon": "car"
      },
      {
        "time": "6:00 PM",
        "activity": "Drop at your home or hotel in Chandigarh",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Yadavindra Gardens, Pinjore",
        "desc": "The Mughal terraced garden laid out by Fidai Khan, with water channels, fountains and the Sheesh Mahal, Rang Mahal and Jal Mahal pavilions stepping down the slope.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Bhima Devi Temple Site Museum",
        "desc": "The open-air museum beside the gardens that holds the carved fragments of a ruined temple complex excavated on the site.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Tikkar Taal",
        "desc": "The twin lakes below Morni, Bada and Chhota Tikkar, with boating, a lakeside walk and the adventure park run by Haryana Tourism.",
        "img": "/images/car/innova_crysta.jpg"
      },
      {
        "name": "Morni Fort",
        "desc": "The restored fort on the ridge above the village, with a small museum and the widest views over the Shivalik hills.",
        "img": "/images/car/innova_crysta.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Chandigarh to Pinjore and Morni Hills and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Chandigarh",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March, and the weeks after the monsoon when the hills are green",
    tips: [
      "Pinjore Gardens are lit in the evenings; if you would rather see them after dark the day can be run in reverse",
      "The Morni road is narrow and winding; sit in front if you are prone to car sickness",
      "Carry water and sun protection; the gardens and the lakeside have long open stretches",
      "The Bhima Devi museum keeps its own day and hours; check when booking",
      "Boating at Tikkar Taal depends on the water level; the driver checks on the day"
    ],
    closedDay: "None for the gardens and the hills; check the Bhima Devi museum when booking",
    description: "Pinjore and Morni make the easy hills-and-gardens day from Chandigarh, with almost no highway in it. Morni Hills are 45 km from the city and the drive takes 45-60 min, with Pinjore at 22 km on the Shimla road, so the day starts after breakfast and is back before dark.\n\nThe cab takes NH5, the Shimla road, out through Panchkula to Pinjore, then returns towards Panchkula and climbs the Morni road into the Shivalik hills, a narrow winding road with the plain opening out below as it rises. Both legs are short, and the day is spent at the stops rather than on the road.\n\nPinjore comes first. The Yadavindra Gardens are the Mughal terraced garden laid out by Fidai Khan, Aurangzeb's foster brother, and later kept up by the rulers of Patiala: water channels and fountains run down the slope between the Sheesh Mahal, the Rang Mahal and the Jal Mahal pavilions, with lawns and orchards on either side. The gardens are lit in the evenings, and the day can be run in reverse if you would rather see them after dark.\n\nBeside the gardens, the Bhima Devi Temple Site Museum holds the carved fragments of a ruined temple complex excavated on the spot, laid out in the open around the foundations. It keeps its own day and hours, and the driver checks them before you set out.\n\nMorni is Haryana's only hill station, a village on a ridge above the twin lakes of Tikkar Taal, Bada and Chhota Tikkar. Lunch is at Morni, then the lakes: boating when the water level allows, a lakeside walk, and the adventure park run by Haryana Tourism beside the water. Morni Fort on the ridge above the village has been restored and holds a small museum, and the viewpoints around it give the widest views over the Shivalik.\n\nThe return is 45-60 min down to Chandigarh, so you are home between 5:30 and 6:30 PM. The hills are at their greenest in the weeks after the monsoon and clearest in winter; in the hottest months the day is better started earlier.\n\nThe booking covers the cab, driver and fuel for the day with waiting at every stop, and toll and parking are paid at actual. Garden and museum tickets, boating, the adventure park and meals are your own.",
    faqs: [
      fareFaq("Same Day Pinjore and Morni Hills Tour from Chandigarh", 45),
      ...[
      {
        "question": "How far are Pinjore and Morni from Chandigarh?",
        "answer": "Pinjore is 22 km from Chandigarh on the Shimla road and Morni Hills are 45 km. The drive to Morni takes 45-60 min."
      },
      {
        "question": "What time should we leave Chandigarh?",
        "answer": "Between 7:30 and 8:30 AM. The distances are short, so there is no need for an early start, and the gardens are quiet in the first hour after they open."
      },
      {
        "question": "Can we see Pinjore Gardens lit up in the evening?",
        "answer": "Yes. The gardens are lit after dark, and the day can be run in reverse with Morni in the morning and Pinjore last. Tell us when booking."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH5 through Panchkula to Pinjore, then back towards Panchkula and up the Morni road into the Shivalik hills, returning to Chandigarh the same way."
      },
      {
        "question": "Is there boating at Tikkar Taal?",
        "answer": "When the water level allows. The driver checks on the day; the lakeside walk and the adventure park are open regardless."
      }
    ],
    ],
  },
  "same-day-prayagraj-from-lucknow": {
    slug: "same-day-prayagraj-from-lucknow",
    heroImage: "/images/sightseeing/Prayagraj/Prayagraj_hero_section.jpg",
    title: "Same Day Prayagraj Tour from Lucknow",
    h1: "Same Day Prayagraj Tour from Lucknow",
    origin: "Lucknow",
    destination: "Prayagraj",
    distance: "200 km one way",
    totalDuration: "14-15 hours",
    driveTime: "3h 30m one way",
    route: "NH30 via Raebareli",
    departureTime: "5:00-6:00 AM",
    returnTime: "7:30-8:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(200),
    itinerary: [
      {
        "time": "5:30 AM",
        "activity": "Pickup from your home or hotel in Lucknow",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:45 AM",
        "activity": "Drive to Prayagraj on NH30 through Raebareli",
        "duration": "3h 30m",
        "icon": "route"
      },
      {
        "time": "9:15 AM",
        "activity": "Triveni Sangam by boat",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "11:00 AM",
        "activity": "Bade Hanuman Mandir and Allahabad Fort",
        "duration": "1 hour",
        "icon": "landmark"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in Civil Lines",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "Anand Bhawan and Swaraj Bhawan",
        "duration": "1.5 hours",
        "icon": "landmark"
      },
      {
        "time": "3:00 PM",
        "activity": "Khusro Bagh",
        "duration": "45 min",
        "icon": "walk"
      },
      {
        "time": "4:00 PM",
        "activity": "Return drive to Lucknow",
        "duration": "3h 30m",
        "icon": "car"
      },
      {
        "time": "7:30 PM",
        "activity": "Drop at your home or hotel in Lucknow",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Triveni Sangam",
        "desc": "The meeting of the Ganga and the Yamuna below the fort, reached by boat from the ghat, where the two rivers' colours meet and pilgrims bathe.",
        "img": "/images/sightseeing/Prayagraj/Triveni_Sangam.jpg"
      },
      {
        "name": "Allahabad Fort",
        "desc": "Akbar's fort on the point above the Sangam, largely in army hands, with the Patalpuri temple and the Akshayavat tree open to visitors through the permitted entrance.",
        "img": "/images/sightseeing/Prayagraj/Allahabad_Fort.jpg"
      },
      {
        "name": "Anand Bhawan",
        "desc": "The Nehru family home, now a museum of the household and the freedom movement, with Swaraj Bhawan next door.",
        "img": "/images/sightseeing/Prayagraj/Anand_Bhawan.jpg"
      },
      {
        "name": "Khusro Bagh",
        "desc": "The walled Mughal garden with the tombs of Khusrau Mirza, his mother Shah Begum and his sister Nithar Begum.",
        "img": "/images/sightseeing/Prayagraj/Khusro_Bagh.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Lucknow to Prayagraj and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Lucknow",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; the Magh Mela weeks are the busiest at the Sangam",
    tips: [
      "Agree the boat charge and the time before you set out from the ghat; the boatmen also offer to take you to the exact confluence",
      "Shoes come off at the Sangam and in the temples; carry a bag for them",
      "In the Magh Mela weeks the Sangam area is a tent city with traffic diversions; allow extra time or avoid",
      "Carry a photo ID; it may be asked for at the fort entrance",
      "Confirm the museum and monument timings for your date when booking; some close one day a week."
    ],
    closedDay: "Check the day's timings when booking",
    description: "Prayagraj in a day from Lucknow is a river and a history lesson in one run. The city is 200 km from Lucknow and the drive takes about 3h 30m on NH30 through Raebareli, so a pickup around 5:30 AM has you on a boat at the Sangam by mid-morning and leaves the afternoon for the Nehru house and the Mughal garden.\n\nNH30 runs south-east out of Lucknow through Bachhrawan and Raebareli, a divided highway for most of its length, and enters Prayagraj from the north. There is a tea stop at a highway dhaba on the way, and the driver takes you straight to the ghat below the fort.\n\nThe Triveni Sangam is the meeting of the Ganga and the Yamuna, with the Saraswati held to join them unseen. Boats take you out from the ghat to the point where the two rivers' colours meet, and pilgrims bathe from platforms moored there; agree the charge and the time before you set out. Back on the bank, the Bade Hanuman Mandir with its reclining image stands below the walls of Allahabad Fort.\n\nThe fort is Akbar's, built on the point above the confluence, and most of it is in army hands; the Patalpuri temple and the Akshayavat, the undying banyan, are open to visitors through the permitted entrance, and a photo ID may be asked for. Lunch is in Civil Lines, the broad-avenued centre of the city.\n\nAnand Bhawan is the Nehru family home, now a museum of the household and of the freedom movement that was planned in its rooms, with Swaraj Bhawan next door and a planetarium in the grounds.Khusro Bagh, the last stop, is a walled Mughal garden near the railway station with the sandstone tombs of Khusrau Mirza, his mother Shah Begum and his sister Nithar Begum, a quiet place at the end of a busy day.\n\nThe return is the same 3h 30m, so you are back in Lucknow between 7:30 and 8:30 PM. In the Magh Mela weeks the Sangam area becomes a tent city with traffic diversions; allow extra time then or choose another month.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. The boat, museum tickets and meals are your own. All Saints Cathedral in Civil Lines can be added on the way to lunch; say so when booking.",
    faqs: [
      fareFaq("Same Day Prayagraj Tour from Lucknow", 200),
      ...[
      {
        "question": "How far is Prayagraj from Lucknow and how long is the drive?",
        "answer": "Prayagraj is 200 km from Lucknow and the drive takes about 3h 30m on NH30 through Raebareli."
      },
      {
        "question": "Is Prayagraj possible in one day from Lucknow?",
        "answer": "Yes, with a pickup around 5:30 AM. There is time for the Sangam by boat, the fort and Bade Hanuman Mandir, Anand Bhawan and Khusro Bagh, with a return between 7:30 and 8:30 PM."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH30 south-east out of Lucknow through Bachhrawan and Raebareli, entering Prayagraj from the north, and back the same way."
      },
      {
        "question": "How do we reach the exact confluence?",
        "answer": "By boat from the ghat below the fort. The boatmen take you out to the point where the rivers meet and to the bathing platforms moored there; agree the charge and the time before you set out."
      }
    ],
    ],
  },
  "same-day-pushkar-ajmer-from-jaipur": {
    slug: "same-day-pushkar-ajmer-from-jaipur",
    heroImage: "/images/sightseeing/Ajmer_Pushkar/Pushkar_Lake_Ghats.jpg",
    title: "Same Day Pushkar and Ajmer Tour from Jaipur",
    h1: "Same Day Pushkar and Ajmer Tour from Jaipur",
    origin: "Jaipur",
    destination: "Pushkar and Ajmer",
    distance: "150 km one way",
    totalDuration: "14-15 hours",
    driveTime: "3-4 hours one way",
    route: "NH48 via Dudu and Kishangarh to Ajmer, then the Ajmer-Pushkar road",
    departureTime: "5:00-6:00 AM",
    returnTime: "8:00-9:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(150),
    itinerary: [
      {
        "time": "5:30 AM",
        "activity": "Pickup from your hotel or home in Jaipur",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:45 AM",
        "activity": "Drive to Ajmer on NH48 through Dudu and Kishangarh",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "9:15 AM",
        "activity": "Ajmer Sharif Dargah and Adhai Din Ka Jhonpra",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "11:00 AM",
        "activity": "Ana Sagar Lake and the Baradari pavilions",
        "duration": "45 min",
        "icon": "camera"
      },
      {
        "time": "12:00 PM",
        "activity": "Drive over the Nag Pahar pass to Pushkar",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "12:45 PM",
        "activity": "Lunch in Pushkar",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:45 PM",
        "activity": "Pushkar Lake ghats and Sadar Bazaar",
        "duration": "1.5 hours",
        "icon": "walk"
      },
      {
        "time": "3:30 PM",
        "activity": "Brahma Temple",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "4:45 PM",
        "activity": "Return drive to Jaipur",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:15 PM",
        "activity": "Drop at your hotel or home in Jaipur",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Ajmer Sharif Dargah",
        "desc": "The shrine of Khwaja Moinuddin Chishti, entered through the Nizam Gate and the Buland Darwaza, with the great cooking cauldrons in the courtyard.",
        "img": "/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg"
      },
      {
        "name": "Ana Sagar Lake",
        "desc": "The lake at the heart of Ajmer with Shah Jahan's marble Baradari pavilions and the Daulat Bagh garden on its bank.",
        "img": "/images/sightseeing/Ajmer_Pushkar/Ana_Sagar_Lake_Ajmer.jpg"
      },
      {
        "name": "Pushkar Lake",
        "desc": "The sacred lake ringed by ghats and temples, where pilgrims bathe and the evening aarti is held.",
        "img": "/images/sightseeing/Ajmer_Pushkar/Pushkar_Lake_Ghats.jpg"
      },
      {
        "name": "Brahma Temple",
        "desc": "The red-spired temple to Brahma above the lake, the principal shrine of Pushkar.",
        "img": "/images/sightseeing/Ajmer_Pushkar/Brahma_Temple_Pushkar.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Jaipur to Pushkar and Ajmer and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Jaipur",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; the Pushkar Camel Fair falls in the month of Kartik",
    tips: [
      "Cover your head and leave shoes at the Dargah; bags are best left in the cab",
      "At the Pushkar ghats, agree any puja contribution before it begins and do not feel obliged",
      "Shoes come off at the ghats and in the Brahma Temple; carry a bag for them",
      "The Brahma Temple closes for a few hours after midday; the plan puts it after the ghats",
      "Camel Fair week fills Pushkar completely; book early and expect to walk from the edge of town"
    ],
    closedDay: "None; check the day's temple timings when booking",
    description: "Pushkar and Ajmer are a pair, a Sufi shrine and a Hindu lake on either side of the Nag Pahar hill, and together they make one of the best days out from Jaipur. Pushkar is 150 km from Jaipur and Ajmer 135 km, and the drive takes 3-4 hours on NH48, so a pickup around 5:30 AM has you at the Dargah before the midday crowds.\n\nNH48 runs south-west from Jaipur through Dudu and Kishangarh, the marble town, to Ajmer, a fast divided highway with highway restaurants for a tea stop. From Ajmer the road climbs over the Nag Pahar pass and drops into Pushkar on the far side.\n\nAjmer begins at the Dargah Sharif, the shrine of Khwaja Moinuddin Chishti, entered through the Nizam Gate and the Buland Darwaza into a courtyard with the great cooking cauldrons, the degs, and on to the domed tomb. Heads are covered and shoes left outside, and bags are best left in the cab. Adhai Din Ka Jhonpra, the ruined mosque with its carved screen, is a short walk away up the lane.\n\nAna Sagar Lake is the open heart of Ajmer, with Shah Jahan's marble Baradari pavilions on its bank and the Daulat Bagh garden behind them, a short stop before the drive over the hill. Pushkar is on the other side: lunch first, then the lake.\n\nPushkar Lake is ringed by ghats and temples, and pilgrims bathe from the Brahma, Varaha and Gau ghats; priests offer a puja at the water's edge, and it is sensible to agree any contribution before it begins. Sadar Bazaar runs along the lake with its silver, leather and embroidered cloth, and the Brahma Temple, the red-spired principal shrine of Pushkar, reopens in the afternoon after its midday closing. The Savitri temple on the hill above, reached by ropeway, can be added if time allows.\n\nThe return is the same 3-4 hours, so you are back in Jaipur between 8:00 and 9:00 PM. The Pushkar Camel Fair in the month of Kartik fills the town completely, and in that week the day needs an earlier start and a walk from the edge of town.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Offerings, the ropeway and meals are your own.",
    faqs: [
      fareFaq("Same Day Pushkar and Ajmer Tour from Jaipur", 150),
      ...[
      {
        "question": "How far are Pushkar and Ajmer from Jaipur?",
        "answer": "Ajmer is 135 km from Jaipur and Pushkar 150 km, over the hill beyond it. The drive takes 3-4 hours on NH48 through Dudu and Kishangarh."
      },
      {
        "question": "Why does the plan visit Ajmer before Pushkar?",
        "answer": "Because the Dargah is quietest in the morning and the Brahma Temple at Pushkar closes for a few hours after midday. Ajmer first and Pushkar after lunch fits both."
      },
      {
        "question": "What time should we leave Jaipur?",
        "answer": "Between 5:00 and 6:00 AM, so that you reach the Dargah before the midday crowds and still have the afternoon in Pushkar."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "NH48 through Dudu and Kishangarh to Ajmer, then the Ajmer-Pushkar road over the Nag Pahar pass, and back the same way."
      },
      {
        "question": "Is the trip possible during the Pushkar Camel Fair?",
        "answer": "Yes, but the town is full and the cab stops at the edge; expect a walk and start earlier. Book well ahead for that week."
      }
    ],
    ],
  },
  "same-day-ranthambore-from-jaipur": {
    slug: "same-day-ranthambore-from-jaipur",
    heroImage: "/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg",
    title: "Same Day Ranthambore Tour from Jaipur",
    h1: "Same Day Ranthambore Tour from Jaipur",
    origin: "Jaipur",
    destination: "Ranthambore",
    distance: "180 km one way",
    totalDuration: "14-16 hours",
    driveTime: "3-4 hours one way",
    route: "NH52 via Tonk, then the Uniara-Sawai Madhopur road",
    departureTime: "5:30-6:30 AM",
    returnTime: "8:30-9:30 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(180),
    itinerary: [
      {
        "time": "6:00 AM",
        "activity": "Pickup from your hotel or home in Jaipur",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "6:15 AM",
        "activity": "Drive to Sawai Madhopur on NH52 through Tonk and Uniara",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "9:45 AM",
        "activity": "Ranthambore Fort and Trinetra Ganesh Temple",
        "duration": "2 hours",
        "icon": "landmark"
      },
      {
        "time": "12:00 PM",
        "activity": "Lunch in Sawai Madhopur",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:00 PM",
        "activity": "Report at the safari gate with the permit",
        "duration": "30 min",
        "icon": "check"
      },
      {
        "time": "1:30 PM",
        "activity": "Afternoon safari, jeep or canter",
        "duration": "3 hours",
        "icon": "camera"
      },
      {
        "time": "4:45 PM",
        "activity": "Tea at the gate",
        "duration": "30 min",
        "icon": "coffee"
      },
      {
        "time": "5:15 PM",
        "activity": "Return drive to Jaipur",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:45 PM",
        "activity": "Drop at your hotel or home in Jaipur",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Ranthambore National Park",
        "desc": "Dry deciduous forest, lakes and ravines below the fort, among the best places in India to see a tiger in the wild, with leopard, sloth bear, sambar and marsh crocodile besides.",
        "img": "/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg"
      },
      {
        "name": "Ranthambore Fort",
        "desc": "The hill fort inside the park, one of the UNESCO-listed Hill Forts of Rajasthan, reached by a stepped climb with the lakes and Jogi Mahal spread out below.",
        "img": "/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg"
      },
      {
        "name": "Trinetra Ganesh Temple",
        "desc": "The temple inside the fort to which pilgrims walk up through the park gate, open without a safari permit.",
        "img": "/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Jaipur to Ranthambore and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Jaipur",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to June; the core zones close for the monsoon",
    tips: [
      "Book the safari in advance on the Rajasthan forest department's online portal; permits are issued for a named slot, vehicle and zone",
      "Carry the ID used for the safari booking; it is checked at the gate",
      "Wear neutral colours and carry a hat, sunglasses and water for the open vehicle",
      "The morning safari cannot be reached from Jaipur on the same day; this plan uses the afternoon slot, or stay overnight for both",
      "Sightings are never guaranteed; the fort and the lakes make the day worthwhile on their own"
    ],
    closedDay: "None weekly; the core zones close for the monsoon",
    description: "Ranthambore is the tiger day from Jaipur. The park gate at Sawai Madhopur is 180 km from the city and the drive takes 3-4 hours, so a pickup around 6:00 AM has you climbing to the fort by mid-morning and in a safari vehicle for the afternoon slot. The morning slot opens at first light and cannot be reached from Jaipur on the same day.\n\nThe cab takes NH52 south from Jaipur to Tonk, then the Uniara road east to Sawai Madhopur, a plain country highway with a tea stop at a dhaba on the way. The park gate is on the far side of the town, below the fort.\n\nRanthambore Fort is the first stop and needs no permit: the road through the park gate leads to the foot of the hill, and a stepped climb brings you up through the gateways to the fort, one of the UNESCO-listed Hill Forts of Rajasthan. Inside is the Trinetra Ganesh Temple, to which pilgrims walk up all year, and from the ramparts the lakes of Padam Talao and Rajbagh and the pavilion of Jogi Mahal are spread out below. Allow two hours for the climb and the walk round.\n\nAfter lunch in Sawai Madhopur the cab takes you to the safari gate with your permit. Ranthambore's safaris run in open jeeps or in the larger canters, in a morning and an afternoon slot, and permits are booked in advance on the Rajasthan forest department's online portal for a named slot, vehicle and zone. Book your own or send us the details so the day fits around it, and carry the ID used for the booking.\n\nThe afternoon safari lasts about three hours and ends towards dusk. Ranthambore is dry deciduous forest, lakes and ravines, and among the best places in India to see a tiger in the wild; leopard, sloth bear, sambar, chital, nilgai and the marsh crocodiles of Padam Talao are the other regulars. Sightings are never guaranteed, and the drivers and guides earn their keep reading the pugmarks and the alarm calls.\n\nThe return is the same 3-4 hours, so you are back in Jaipur between 8:30 and 9:30 PM. The core zones close for the monsoon; some outer zones stay open, so check when booking. For a morning safari as well, the same cab stays overnight at Sawai Madhopur and returns the next day.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. The safari permit, vehicle and guide fees and meals are your own.",
    faqs: [
      fareFaq("Same Day Ranthambore Tour from Jaipur", 180),
      ...[
      {
        "question": "How far is Ranthambore from Jaipur and how long is the drive?",
        "answer": "The park gate at Sawai Madhopur is 180 km from Jaipur and the drive takes 3-4 hours on NH52 through Tonk and then the Uniara road."
      },
      {
        "question": "Can we do a safari on a same-day trip from Jaipur?",
        "answer": "Yes, the afternoon slot. The morning slot opens at first light and cannot be reached from Jaipur the same day; for both slots the same cab stays overnight at Sawai Madhopur."
      },
      {
        "question": "How do we book the safari?",
        "answer": "On the Rajasthan forest department's online portal, for a named slot, vehicle and zone, jeep or canter. Book your own or send us the details, and carry the ID used for the booking."
      },
      {
        "question": "Can we see Ranthambore Fort without a safari permit?",
        "answer": "Yes. The road through the park gate leads to the foot of the fort and pilgrims climb to the Trinetra Ganesh Temple all year; the plan puts the fort in the morning before the safari."
      },
      {
        "question": "Is the park open all year?",
        "answer": "The core zones close for the monsoon; some outer zones stay open in those months. Check when booking."
      }
    ],
    ],
  },
  "same-day-vrindavan-govardhan-from-delhi": {
    slug: "same-day-vrindavan-govardhan-from-delhi",
    heroImage: "/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp",
    title: "Same Day Vrindavan and Govardhan Tour from Delhi",
    h1: "Same Day Vrindavan and Govardhan Tour from Delhi",
    origin: "Delhi",
    destination: "Vrindavan and Govardhan",
    distance: "185 km one way",
    totalDuration: "15-16 hours",
    driveTime: "3-4 hours one way",
    route: "Yamuna Expressway via Greater Noida, or NH19 via Faridabad and Kosi Kalan",
    departureTime: "4:30-5:30 AM",
    returnTime: "8:00-9:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(185),
    itinerary: [
      {
        "time": "5:00 AM",
        "activity": "Pickup from your home or hotel in Delhi",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "5:15 AM",
        "activity": "Drive to Vrindavan by the Yamuna Expressway or NH19",
        "duration": "3-4 hours",
        "icon": "route"
      },
      {
        "time": "8:45 AM",
        "activity": "Banke Bihari Temple, morning darshan",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "10:30 AM",
        "activity": "Prem Mandir and ISKCON's Krishna Balaram Mandir",
        "duration": "1.5 hours",
        "icon": "temple"
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch in Vrindavan",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "1:15 PM",
        "activity": "Drive to Govardhan",
        "duration": "",
        "icon": "route"
      },
      {
        "time": "2:00 PM",
        "activity": "Daan Ghati Temple and Mansi Ganga",
        "duration": "1 hour",
        "icon": "temple"
      },
      {
        "time": "3:15 PM",
        "activity": "Kusum Sarovar and Radha Kund",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "4:30 PM",
        "activity": "Return drive to Delhi",
        "duration": "3-4 hours",
        "icon": "car"
      },
      {
        "time": "8:00 PM",
        "activity": "Drop at your home or hotel in Delhi",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Banke Bihari Temple",
        "desc": "Vrindavan's most visited temple, in the lanes of the old town, where the curtain before the deity is drawn and opened through the darshan.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Banke_Bihari_Temple.jpg"
      },
      {
        "name": "Prem Mandir",
        "desc": "The white marble temple on the Vrindavan bypass, carved with scenes from Krishna's life and lit in changing colours after dark.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Prem_Mandir.jpg"
      },
      {
        "name": "ISKCON Krishna Balaram Mandir",
        "desc": "The ISKCON temple of Vrindavan with the samadhi of its founder and a kirtan that rarely stops.",
        "img": "/images/sightseeing/Mathura_Vrindavan/ISKCON_Vrindavan.jpg"
      },
      {
        "name": "Govardhan Hill",
        "desc": "The low hill Krishna is said to have lifted, circled barefoot by pilgrims on the parikrama path, with the Daan Ghati temple, Mansi Ganga tank and Kusum Sarovar along the way.",
        "img": "/images/sightseeing/Mathura_Vrindavan/Govardhan_Hill.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Delhi to Vrindavan and Govardhan and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Delhi",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; Guru Purnima and the Govardhan Puja day after Diwali are the busiest at the hill",
    tips: [
      "Most Vrindavan temples close for a few hours after midday; the plan uses the morning darshan window",
      "The full Govardhan parikrama is a long barefoot walk; the plan drives between its main shrines instead, and the driver can set you down for a stretch of it",
      "Vrindavan's old lanes are too narrow for cars; the cab parks at the edge and the last stretch is on foot or by e-rickshaw",
      "Watch your belongings and glasses around the monkeys of Vrindavan",
      "Shoes come off at every temple and at the kunds; carry a bag for them"
    ],
    closedDay: "None; temples close for a few hours after midday",
    description: "Vrindavan and Govardhan together make a Braj pilgrimage in a day from Delhi: the town of Krishna's childhood in the morning and the hill he is said to have lifted in the afternoon. Vrindavan is 185 km from Delhi and the drive takes 3-4 hours, and Govardhan is 15 km from Mathura, so the whole circuit fits between a pre-dawn pickup and an evening return.\n\nFrom east and south Delhi the cab takes the Yamuna Expressway through Greater Noida to the Mathura exit; from west and south-west Delhi it may use NH19 through Faridabad and Kosi Kalan, turning off at Chhatikara for Vrindavan. Either road is quiet at that hour, and the driver chooses on the morning.\n\nVrindavan begins at Banke Bihari, the most visited temple in the town, deep in the old lanes where the cab cannot go; the driver parks at the edge and you walk or take an e-rickshaw. The darshan is unlike any other: the curtain before the deity is drawn and opened again and again, so that no one looks for too long. Prem Mandir on the bypass road, the white marble temple carved with scenes from Krishna's life, and ISKCON's Krishna Balaram Mandir with its constant kirtan follow, and lunch is in Vrindavan.\n\nGovardhan in the afternoon is a different kind of place: a low wooded ridge rather than a town, circled by the parikrama path that pilgrims walk barefoot, many of them through the night. The plan drives between its main shrines. Daan Ghati Temple stands where the road crosses the hill, and Mansi Ganga, the tank in the village said to have sprung from Krishna's mind, is a short walk away with its ghats and temples.\n\nKusum Sarovar is the most photographed spot on the hill: a wide stone tank with the sandstone cenotaphs of the Jat rulers of Bharatpur along one side, at its best in the afternoon light. Radha Kund and Shyam Kund, the paired tanks at the far end of the parikrama, are the holiest of Braj to Vaishnavas and the last stop before the road home.\n\nThe return is the same 3-4 hours, so plan on being back in Delhi between 8:00 and 9:00 PM. Guru Purnima and the Govardhan Puja day after Diwali bring enormous crowds to the parikrama; on other days the hill is quiet in the afternoon. Mathura's Janmabhoomi can replace Govardhan if you have not seen it; say so when booking.\n\nThe booking covers the cab, driver and fuel for the whole day with waiting at every stop, and toll and parking are paid at actual. Offerings, e-rickshaws in the lanes and meals are your own.",
    faqs: [
      fareFaq("Same Day Vrindavan and Govardhan Tour from Delhi", 185),
      ...[
      {
        "question": "How far are Vrindavan and Govardhan from Delhi?",
        "answer": "Vrindavan is 185 km from Delhi and the drive takes 3-4 hours. Govardhan is 15 km from Mathura, a short run on from Vrindavan."
      },
      {
        "question": "Do we walk the Govardhan parikrama?",
        "answer": "Not the whole of it; the full circuit is a long barefoot walk. The plan drives between the main shrines, Daan Ghati, Mansi Ganga, Kusum Sarovar and Radha Kund, and the driver can set you down for a stretch of the path."
      },
      {
        "question": "What time should we leave Delhi?",
        "answer": "Between 4:30 and 5:30 AM, so that you reach Banke Bihari in the morning darshan window before the temples close for the afternoon."
      },
      {
        "question": "Which route does the cab take?",
        "answer": "The Yamuna Expressway through Greater Noida to the Mathura exit, or NH19 through Faridabad and Kosi Kalan, depending on where in Delhi you start. The driver chooses on the morning."
      },
      {
        "question": "Can we swap Govardhan for Mathura?",
        "answer": "Yes. Mathura's Janmabhoomi and Vishram Ghat can take the afternoon instead of Govardhan, or Govardhan can be shortened to Kusum Sarovar alone. Tell us when booking."
      }
    ],
    ],
  },
  "same-day-wagah-border-from-amritsar": {
    slug: "same-day-wagah-border-from-amritsar",
    heroImage: "/images/sightseeing/Amritsar/Wagah_Border.jpg",
    title: "Same Day Wagah Border Tour from Amritsar",
    h1: "Same Day Wagah Border Tour from Amritsar",
    origin: "Amritsar",
    destination: "Wagah Border",
    distance: "30 km one way",
    totalDuration: "9-10 hours",
    driveTime: "45m one way",
    route: "Grand Trunk Road (NH3) west via Khasa to Attari",
    departureTime: "10:00-11:00 AM",
    returnTime: "7:00-8:00 PM",
    // Billed on the day's kilometres, both ways, with the published daily minimum; from the rate card.
    fares: sameDayFares(30),
    itinerary: [
      {
        "time": "10:00 AM",
        "activity": "Pickup from your hotel or home in Amritsar",
        "duration": "15 min",
        "icon": "car"
      },
      {
        "time": "10:15 AM",
        "activity": "Golden Temple, Harmandir Sahib",
        "duration": "2 hours",
        "icon": "temple"
      },
      {
        "time": "12:15 PM",
        "activity": "Jallianwala Bagh",
        "duration": "45 min",
        "icon": "landmark"
      },
      {
        "time": "1:00 PM",
        "activity": "Lunch in the old city",
        "duration": "1 hour",
        "icon": "coffee"
      },
      {
        "time": "2:00 PM",
        "activity": "Partition Museum, Town Hall",
        "duration": "1 hour",
        "icon": "landmark"
      },
      {
        "time": "3:15 PM",
        "activity": "Drive to Attari on the Grand Trunk Road",
        "duration": "45 min",
        "icon": "route"
      },
      {
        "time": "4:00 PM",
        "activity": "Walk from the car park to the gallery and take your seats",
        "duration": "1 hour",
        "icon": "walk"
      },
      {
        "time": "5:00 PM",
        "activity": "Beating Retreat ceremony at the Attari-Wagah gate",
        "duration": "1 hour",
        "icon": "camera"
      },
      {
        "time": "6:15 PM",
        "activity": "Return drive to Amritsar",
        "duration": "45 min",
        "icon": "car"
      },
      {
        "time": "7:00 PM",
        "activity": "Drop at your hotel, or at the Golden Temple to see it lit up",
        "duration": "",
        "icon": "check"
      }
    ],
    placesToVisit: [
      {
        "name": "Wagah Border",
        "desc": "The Attari-Wagah crossing on the Grand Trunk Road, where the Border Security Force and the Pakistan Rangers lower the flags together at sunset in the Beating Retreat ceremony.",
        "img": "/images/sightseeing/Amritsar/Wagah_Border.jpg"
      },
      {
        "name": "Golden Temple",
        "desc": "Harmandir Sahib, the holiest shrine of the Sikhs, with the gilded sanctum in the middle of the sarovar and the langar that feeds every visitor.",
        "img": "/images/sightseeing/Amritsar/Golden_Temple.jpg"
      },
      {
        "name": "Jallianwala Bagh",
        "desc": "The walled garden a short walk from the Golden Temple, now a memorial to the massacre of a peaceful gathering there, with the well and the bullet-marked wall preserved.",
        "img": "/images/sightseeing/Amritsar/Jallianwala_Bagh.jpg"
      },
      {
        "name": "Partition Museum",
        "desc": "The museum in the Town Hall that tells the story of the division of Punjab through oral histories, documents and objects carried across the border.",
        "img": "/images/sightseeing/Amritsar/Partition_Museum.jpg"
      }
    ],
    inclusions: [
      "AC cab for the day, Amritsar to Wagah Border and back",
      "Driver and fuel",
      "Pickup from your hotel or home in Amritsar",
      "Waiting at every stop",
      "The day planned around opening hours"
    ],
    exclusions: [
      "Toll and parking, paid at actual",
      "Monument and safari entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    bestTime: "October to March; the ceremony runs every day of the year",
    tips: [
      "The ceremony begins before sunset and the time moves with the season; the gates close before it starts, so the plan leaves Amritsar with a margin",
      "Carry a photo ID; foreign nationals bring their passport and have a separate enclosure",
      "Travel light; large bags are not allowed near the gallery, and there is a walk from the car park",
      "Cover your head and leave shoes at the Golden Temple; scarves are provided at the entrance",
      "Confirm the museum and monument timings for your date when booking; some close one day a week."
    ],
    closedDay: "Check the day's timings when booking",
    description: "The Beating Retreat at Wagah is the one fixed appointment of an Amritsar day, and this plan builds the rest of the city around it. The Attari-Wagah crossing is 30 km from Amritsar and the drive takes about 45 min on the Grand Trunk Road, so the morning is free for the Golden Temple and the old city before the cab heads west for the ceremony.\n\nThe day starts late by the standards of our other same-day tours, with a pickup around 10:00 AM. The Golden Temple, Harmandir Sahib, comes first: shoes off and head covered, the walk round the sarovar, the queue across the causeway to the gilded sanctum, and the langar hall where every visitor is fed. Jallianwala Bagh is a short walk away, the walled garden that is now a memorial to the massacre of a peaceful gathering there, with the well and the bullet-marked wall preserved.\n\nAfter lunch in the old city the Partition Museum in the Town Hall tells the story of the division of Punjab through oral histories, documents and the objects people carried across the border.\nIn the middle of the afternoon the cab heads west on the Grand Trunk Road, NH3, through Khasa to Attari. Cars stop at the car park and there is a walk to the galleries, with a security check on the way; carry a photo ID, travel light, and if you are a foreign national bring your passport, because there is a separate enclosure.\n\nThe Beating Retreat is a joint ceremony of the Border Security Force and the Pakistan Rangers: the high-stepping march to the gate, the opening of the gates, the lowering of the flags together at sunset and the closing of the gates for the night, all to a crowd that sings and chants from the galleries on both sides. It begins before sunset and the time moves with the season; the gates close before it starts, which is why the plan leaves Amritsar with a margin and gets you into your seat early.\n\nThe return is the same 45 min, so you are back in Amritsar between 7:00 and 8:00 PM, in time to see the Golden Temple lit up if you ask the driver to drop you there instead of at your hotel.\n\nThe booking covers the cab, driver and fuel for the day with waiting at every stop, and toll and parking are paid at actual. Museum tickets and meals are your own; the ceremony itself is free to watch.",
    faqs: [
      fareFaq("Same Day Wagah Border Tour from Amritsar", 30),
      ...[
      {
        "question": "How far is the Wagah Border from Amritsar?",
        "answer": "The Attari-Wagah crossing is 30 km from Amritsar and the drive takes about 45 min on the Grand Trunk Road through Khasa."
      },
      {
        "question": "What time does the Beating Retreat ceremony start?",
        "answer": "It begins before sunset, so the time moves with the season. The gates close before it starts, and the plan leaves Amritsar in the middle of the afternoon so that you are seated in good time; the driver confirms the day's time."
      },
      {
        "question": "What do we need to carry to the border?",
        "answer": "A photo ID for everyone, and a passport for foreign nationals, who have a separate enclosure. Travel light; large bags are not allowed near the gallery, and there is a walk from the car park."
      },
      {
        "question": "Why does the day start so late?",
        "answer": "Because the ceremony is in the evening and the Golden Temple, Jallianwala Bagh and the Partition Museum fill the morning and early afternoon comfortably. An earlier pickup is available if you want the Golden Temple at dawn."
      }
    ],
    ],
  },
};
