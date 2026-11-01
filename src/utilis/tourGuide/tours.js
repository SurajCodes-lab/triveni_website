// src/utilis/tourGuide/tours.js
//
// The seven guided-tour pages added under /tours-with-guide/: four consolidated
// single-day tours and three multi-day Golden Triangle itineraries.
//
// WHY THE FOUR CONSOLIDATED SLUGS EXIST
// -------------------------------------
// The tours-with-guide family already holds 80 records, and for the Taj Mahal
// and the three city full-day tours it holds them only as vehicle
// permutations — taj-mahal-tour-with-guide-sedan, -tempo and -bus. There is no
// page at the slug a person would actually search for, which is
// /tours-with-guide/taj-mahal-tour-with-guide. These four add it.
//
// The existing permutations are NOT retired. The growth plan describes the 55
// dormant permutations "consolidating" into eight tour pages, and the standing
// instruction on this site is that no real page is de-indexed, pruned, merged or
// redirected. So the canonical slug is added alongside them and the vehicle
// pages keep working; what changes is that there is now one page per real tour
// for a reader who did not arrive asking about a seat count.
//
// WHERE THE MONEY COMES FROM
// --------------------------
// Single-day tours: the published local rental package (4 hr / 40 km and
// 8 hr / 80 km, from rentalPackageData) plus the published guide day rate. Two
// published figures added together, exactly as on the city pages.
//
// Multi-day itineraries: the published Golden Triangle package prices from
// goldenTriangleData — ₹13,999 for three days in a sedan, ₹22,999 for four in an
// Ertiga, ₹32,999 for five to six in an Innova — plus the guide day rate times
// the number of days. Those package prices explicitly exclude guide fees, which
// is why adding the guide rate is the correct arithmetic rather than a
// double-count.
//
// THE RANTHAMBORE PAGE CARRIES NO TOTAL, DELIBERATELY
// ---------------------------------------------------
// There is no published Ranthambore package price anywhere in this repository,
// and the leg adds roughly 400 km plus park permits and safari fees that the
// forest department sets and changes. So that page publishes the Golden Triangle
// base, the guide rate, and the per-km rate the extra distance bills at, and
// says plainly that the safari is quoted separately. A made-up package total on
// a six-day tour is the kind of number a customer plans a budget around.

import { guideDayRate, guideHalfDayRate, HALF_DAY_VEHICLE, FULL_DAY_VEHICLE } from './rates';
import { GUIDE_CITIES } from './cities';

const R = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/** Published Golden Triangle vehicle packages (goldenTriangleData.js). */
export const GT_PACKAGES = {
  sedan3: { label: '3 days, Sedan', days: 3, vehicle: 'Swift Dzire / Etios', price: 13999 },
  ertiga4: { label: '4 days, Ertiga SUV', days: 4, vehicle: 'Maruti Ertiga', price: 22999 },
  innova6: { label: '5–6 days, Innova Crysta', days: 6, vehicle: 'Toyota Innova Crysta', price: 32999 },
};

const GUIDE_CHANGE_NOTE =
  'Guide licences are issued per tourism region, so this itinerary changes guide at the Rajasthan border — a ' +
  'Northern Region guide for Delhi and Agra, a Rajasthan-licensed guide in Jaipur. The car and the driver stay with ' +
  'you for the whole trip. That is both the licensed way to run it and the better tour: each guide is working on ' +
  'their own monuments rather than reciting a script about somewhere else.';

export const GUIDE_TOURS = {
  /* ============================ CONSOLIDATED SINGLE-DAY ============================ */

  'taj-mahal-tour-with-guide': {
    slug: 'taj-mahal-tour-with-guide',
    kind: 'day',
    cityKey: 'agra',
    name: 'Taj Mahal Tour with a Guide',
    duration: 'Half day or full day',
    hero: '/images/sightseeing/Agra/Taj_mahal.jpg',
    heroAlt: 'The Taj Mahal and its reflecting pool at sunrise',
    gallery: [
      { src: '/images/sightseeing/Agra/Agra_Hero_section.jpg', alt: 'The Taj Mahal from the forecourt at dawn' },
      { src: '/images/sightseeing/Agra/agra_fort.jpg', alt: 'Agra Fort, two kilometres upriver from the Taj' },
      { src: '/images/sightseeing/Agra/Mehtab_Bagh.jpg', alt: 'Mehtab Bagh across the Yamuna at sunset' },
      { src: '/images/sightseeing/Agra/Baby_Taj.jpg', alt: "Itimad-ud-Daulah's tomb, the Baby Taj" },
    ],
    intro:
      'The Taj Mahal with a licensed guide, a car and a driver on one price. Most people take this as a half day ' +
      'starting before sunrise, which is both the best light and the only hour the complex is quiet; a full day adds ' +
      'Agra Fort, the Baby Taj and Mehtab Bagh. The guide earns their fee at the ticket counter before the ' +
      'commentary has started — three entry tiers, a separate ₹200 mausoleum ticket, and three gates that are not ' +
      'interchangeable.',
    monuments: ['Taj Mahal', 'Agra Fort', "Itimad-ud-Daulah's Tomb (the Baby Taj)", 'Mehtab Bagh'],
    guideHref: '/taj-mahal-guide',
    cityGuideHref: '/agra-tour-guide',
    closureNote:
      'The Taj Mahal is closed every Friday and tickets are not sold at all. If Friday is your only day in Agra, this ' +
      'tour becomes the Agra Fort and Fatehpur Sikri day — tell us when you book rather than finding out at the gate.',
    days: [
      {
        day: 'Half day — the sunrise version',
        stops: [
          { time: '05:15', place: 'Hotel pickup', detail: 'Tajganj hotels are five minutes from the East Gate, Fatehabad Road about ten.' },
          { time: '05:45', place: 'Taj Mahal, first entry', detail: 'In with the first batch, thirty minutes before sunrise. Two hours: the gateway and its calligraphy, the mausoleum, the mosque and the Mihman Khana.' },
          { time: '08:15', place: 'Agra Fort', detail: 'Opens at six, so there is no queue. The Diwan-i-Khas, the Sheesh Mahal, and the Musamman Burj where Shah Jahan spent his last eight years.' },
          { time: '10:00', place: 'Drop', detail: 'Hotel, Agra Cantt station, or onward to Delhi.' },
        ],
      },
      {
        day: 'Full day — adding the quieter three',
        stops: [
          { time: '05:15', place: 'Hotel pickup and sunrise Taj', detail: 'As above — the first two and a half hours are unchanged, because there is no better way to do them.' },
          { time: '08:30', place: 'Breakfast', detail: 'Back at the hotel or a cafe near the complex. Paid separately.' },
          { time: '10:00', place: 'Agra Fort', detail: 'Two hours, with the dynasty read off the building: Akbar\'s sandstone, Shah Jahan\'s marble, Aurangzeb\'s prison.' },
          { time: '12:30', place: 'Lunch on Fatehabad Road', detail: 'Mughlai if you want the local thing. Paid separately.' },
          { time: '14:00', place: "Itimad-ud-Daulah's Tomb", detail: 'The Baby Taj — where the pietra dura inlay was worked out twenty years before the Taj, and almost empty.' },
          { time: '15:30', place: 'Mehtab Bagh', detail: 'The Mughal garden across the river, which frames the back of the Taj at golden hour.' },
          { time: '17:30', place: 'Drop at hotel or station', detail: 'The 8 hr / 80 km package covers the day as laid out.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a Taj Mahal tour with a guide?',
        answer:
          `The half day is ${R(HALF_DAY_VEHICLE.sedan + guideHalfDayRate('english'))} with a sedan, an English-speaking ` +
          `licensed guide and a driver — ${R(guideHalfDayRate('english'))} for the guide plus the published ` +
          `${HALF_DAY_VEHICLE.hours} hr / ${HALF_DAY_VEHICLE.kmIncluded} km rental package. The full day is ` +
          `${R(FULL_DAY_VEHICLE.sedan + guideDayRate('english'))}. Monument entry is separate: ₹50 for an Indian ` +
          `visitor and ₹1,100 for a foreign one, plus ₹200 each to go inside the mausoleum.`,
      },
      {
        question: 'Is the sunrise slot worth a 5am start?',
        answer:
          'Yes, and it is the single piece of advice worth taking about this monument. The complex is genuinely quiet ' +
          'for the first hour, the marble goes from grey to pink to ivory while you stand there, and the security ' +
          'queue that takes twenty minutes at 05:45 takes thirty or more by nine. If anyone in the group will not ' +
          'manage it, take the late afternoon instead rather than the middle of the day.',
      },
      {
        question: 'Which vehicle should I take?',
        answer:
          `A sedan for two, an SUV at ${R(FULL_DAY_VEHICLE.suv + guideDayRate('english'))} for three or four, or an ` +
          `Innova Crysta at ${R(FULL_DAY_VEHICLE.innova + guideDayRate('english'))} for five to seven on the full day. ` +
          `Agra is flat and the distances are short, so there is no mechanical reason to upgrade here — it is purely ` +
          `about how many of you there are and how much room you want.`,
      },
    ],
  },

  'agra-full-day-tour-with-guide': {
    slug: 'agra-full-day-tour-with-guide',
    kind: 'day',
    cityKey: 'agra',
    name: 'Agra Full-Day Tour with a Guide',
    duration: 'Full day, 8 hours',
    hero: '/images/sightseeing/Agra/Fathepur_shikiri.jpg',
    heroAlt: "Fatehpur Sikri, Akbar's abandoned capital outside Agra",
    gallery: [
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal' },
      { src: '/images/sightseeing/Agra/agra_fort.jpg', alt: 'Agra Fort' },
      { src: '/images/sightseeing/Agra/Diwan_i_kHAS.jpg', alt: 'Diwan-i-Khas, Agra Fort' },
      { src: '/images/sightseeing/Agra/Jama_Masjid.jpg', alt: 'Jama Masjid, Agra' },
    ],
    intro:
      'The whole Mughal sequence in a day, in the order it was built: Akbar’s capital at Fatehpur Sikri, Akbar’s fort ' +
      'in Agra, and Shah Jahan’s tomb for his wife. Taken that way round it is a story rather than three stops, and ' +
      'it also puts the forty-kilometre drive at the start of the day when the road is clear and the heat has not ' +
      'arrived.',
    monuments: ['Fatehpur Sikri', 'Agra Fort', 'Taj Mahal', 'Mehtab Bagh'],
    guideHref: '/agra-tour-guide',
    cityGuideHref: '/agra-tour-guide',
    closureNote:
      'The Taj Mahal closes on Friday. Fatehpur Sikri and Agra Fort are open seven days, so a Friday booking runs the ' +
      'same day without the Taj and we will say so when you book.',
    days: [
      {
        day: 'One full day, chronologically',
        stops: [
          { time: '06:00', place: 'Hotel pickup', detail: 'Guide and car together. The plan below runs against the traffic and ahead of the heat.' },
          { time: '07:15', place: 'Fatehpur Sikri', detail: 'An hour out. The Buland Darwaza, the Panch Mahal, Jodha Bai’s palace, and the Diwan-i-Khas with the single carved pillar where Akbar held his inter-faith debates. One ₹50 or ₹610 ticket covers the complex.' },
          { time: '10:30', place: 'Drive back to Agra', detail: 'An hour. Most itineraries stop at a marble-inlay workshop on this stretch; say if you would rather not.' },
          { time: '12:00', place: 'Lunch on Fatehabad Road', detail: 'Paid separately.' },
          { time: '13:30', place: 'Agra Fort', detail: 'Two hours. Akbar built it, Shah Jahan refaced it in marble, Aurangzeb imprisoned his father in it.' },
          { time: '15:30', place: 'Taj Mahal', detail: 'Afternoon light on the west face and a thinner crowd than the morning. Two hours inside.' },
          { time: '17:45', place: 'Mehtab Bagh, October to March', detail: 'In the winter months the sun sets late enough for the garden across the river. In summer the day ends at the Taj gate.' },
          { time: '18:30', place: 'Drop at hotel or station', detail: 'The 8 hr / 80 km package covers Agra city plus the Fatehpur Sikri run.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a full-day Agra tour with a guide?',
        answer:
          `${R(FULL_DAY_VEHICLE.sedan + guideDayRate('english'))} with a sedan, an English-speaking licensed guide and ` +
          `a driver — ${R(guideDayRate('english'))} for the guide plus the published ${FULL_DAY_VEHICLE.hours} hr / ` +
          `${FULL_DAY_VEHICLE.kmIncluded} km package. ${R(FULL_DAY_VEHICLE.suv + guideDayRate('english'))} in an SUV ` +
          `and ${R(FULL_DAY_VEHICLE.innova + guideDayRate('english'))} in an Innova Crysta. Monument tickets are paid ` +
          `at the gate and come to about ₹140 for an Indian visitor or ₹2,260 for a foreign one across the three sites.`,
      },
      {
        question: 'Does Fatehpur Sikri fit in the 80 km?',
        answer:
          'Just about, and that is deliberate. Fatehpur Sikri is forty kilometres out and forty back, which with the ' +
          'Agra city running leaves the day close to the eighty included kilometres. If the day runs over, the extra ' +
          'bills at the published per-km rate — ₹12 for a sedan — and the driver will tell you the figure before it ' +
          'happens rather than afterwards.',
      },
      {
        question: 'Why visit Fatehpur Sikri first rather than last?',
        answer:
          'Three reasons, and none of them is scenic. The drive is against the morning traffic. The site is open ' +
          'sandstone with almost no shade, so it is far better at nine than at two. And chronologically it comes ' +
          'first — Akbar’s capital, then his fort, then his grandson’s tomb — which makes the day a sequence instead ' +
          'of three disconnected monuments.',
      },
    ],
  },

  'delhi-full-day-tour-with-guide': {
    slug: 'delhi-full-day-tour-with-guide',
    kind: 'day',
    cityKey: 'delhi',
    name: 'Delhi Full-Day Tour with a Guide',
    duration: 'Full day, 8 hours',
    hero: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
    heroAlt: 'The Red Fort ramparts in Old Delhi',
    gallery: [
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'Red Fort, Delhi' },
      { src: "/images/sightseeing/Delhi/Humayun's_Tomb.jpg", alt: "Humayun's Tomb and its charbagh" },
      { src: '/images/sightseeing/Delhi/Outub_Minar.jpg', alt: 'Qutub Minar above the Mehrauli ruins' },
      { src: '/images/sightseeing/Delhi/India_Gate.jpg', alt: 'India Gate on Kartavya Path' },
    ],
    intro:
      'Delhi is three cities that happen to share a name — the Mughal walled city, the Sultanate ruins fifteen ' +
      'kilometres south, and Lutyens’ imperial capital between them. They are forty minutes apart in traffic and ' +
      'belong to different centuries. This day takes all three in the order that keeps the driving to about ' +
      'thirty-five kilometres.',
    monuments: ['Red Fort', "Humayun's Tomb", 'Qutub Minar', 'India Gate'],
    guideHref: '/delhi-tour-guide',
    cityGuideHref: '/delhi-tour-guide',
    closureNote:
      'The Red Fort, the Lotus Temple and Akshardham all close on Monday. Qutub Minar, Humayun’s Tomb and India Gate ' +
      'are open every day, so a Monday booking runs the Sultanate monuments and Humayun’s Tomb instead — a good day, ' +
      'not a compromise.',
    days: [
      {
        day: 'One full day, three centuries',
        stops: [
          { time: '08:00', place: 'Hotel pickup', detail: 'The early start matters here: the Red Fort is calm at 09:30 and full by 11:00.' },
          { time: '09:30', place: 'Red Fort', detail: 'Two hours. Lahori Gate, the Diwan-i-Aam, the marble pavilions — and what is missing, since two-thirds of the palace was demolished after 1857 and replaced with barracks.' },
          { time: '11:30', place: 'Jama Masjid and Chandni Chowk', detail: 'The mosque courtyard, then the lanes by cycle-rickshaw as far as Dariba Kalan. Walking is the only way in and the guide leads.' },
          { time: '13:00', place: 'Lunch in the old city or Connaught Place', detail: 'Paranthe Wali Gali for the street version, Karim’s for Mughlai. Paid separately.' },
          { time: '14:15', place: "Humayun's Tomb", detail: 'The building the Taj Mahal was drawn from, eighty years earlier. One hour, including Isa Khan’s tomb on the same ticket.' },
          { time: '15:45', place: 'Qutub Minar and Mehrauli', detail: 'The Sultanate layer — the minaret in four building campaigns, the Iron Pillar, and a mosque assembled from twenty-seven dismantled temples.' },
          { time: '17:15', place: 'India Gate and the Rajpath drive', detail: 'The imperial axis at the end of the day, when it is lit and the lawns fill.' },
          { time: '18:00', place: 'Drop at hotel', detail: 'The 8 hr / 80 km package covers the day as laid out.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a full-day Delhi tour with a guide?',
        answer:
          `${R(FULL_DAY_VEHICLE.sedan + guideDayRate('english'))} with a sedan, an English-speaking licensed guide and ` +
          `a driver. ${R(FULL_DAY_VEHICLE.suv + guideDayRate('english'))} in an SUV, ` +
          `${R(FULL_DAY_VEHICLE.innova + guideDayRate('english'))} in an Innova Crysta. Entry tickets are about ₹105 ` +
          `for an Indian visitor and ₹1,650 for a foreign one across the Red Fort, Humayun’s Tomb and Qutub Minar.`,
      },
      {
        question: 'Can one guide cover the whole of Delhi?',
        answer:
          'Yes. Delhi is a single licensing region, so one Northern Region guide covers the Red Fort, Qutub Minar and ' +
          'Humayun’s Tomb. The same licence also covers Agra, Varanasi, Amritsar and Rishikesh — which is why a ' +
          'multi-day northern trip can keep the same guide, while a Golden Triangle tour has to change at the ' +
          'Rajasthan line.',
      },
      {
        question: 'How much walking is there?',
        answer:
          'More than most people expect. Chandni Chowk is walking and rickshaw only, the Mehrauli complex is spread ' +
          'over several hundred metres of uneven ground, and the Red Fort is about a kilometre end to end. Tell the ' +
          'guide at the start if someone needs a shorter version — the car can meet you at a different gate from the ' +
          'one you went in by.',
      },
    ],
  },

  'jaipur-full-day-tour-with-guide': {
    slug: 'jaipur-full-day-tour-with-guide',
    kind: 'day',
    cityKey: 'jaipur',
    name: 'Jaipur Full-Day Tour with a Guide',
    duration: 'Full day, 8 hours',
    hero: '/images/sightseeing/Jaipur/amber_fort.jpg',
    heroAlt: 'Amber Fort above Maota Lake, Jaipur',
    gallery: [
      { src: '/images/sightseeing/Jaipur/city_palace.jpg', alt: 'City Palace, Jaipur' },
      { src: '/images/sightseeing/Jaipur/Hawa_Mahal.jpg', alt: 'Hawa Mahal’s latticed screen' },
      { src: '/images/sightseeing/Jaipur/jantar_mantar.jpg', alt: 'Jantar Mantar’s masonry instruments' },
      { src: '/images/sightseeing/Jaipur/Nahargarh_Fort.jpg', alt: 'Nahargarh Fort at sunset' },
    ],
    intro:
      'A Rajput hill fort in the morning and a planned city of 1727 in the afternoon. The whole trick in Jaipur is ' +
      'the start time: Amber opens at eight and is comfortable until about half past ten, while the City Palace and ' +
      'Hawa Mahal are indoors and perfectly tolerable at midday. Reversing that puts you at Amber in the worst two ' +
      'hours of the day.',
    monuments: ['Amber Fort', 'Jaigarh Fort', 'City Palace', 'Jantar Mantar', 'Hawa Mahal', 'Nahargarh Fort'],
    guideHref: '/jaipur-tour-guide',
    cityGuideHref: '/jaipur-tour-guide',
    closureNote:
      'Nothing in Jaipur closes for a weekly rest day. The City Palace shuts on the day of Holi. Elephant rides at ' +
      'Amber run in the morning only and are capped, so be at the gate at eight if that is why you are going.',
    days: [
      {
        day: 'One full day, fort then city',
        stops: [
          { time: '07:30', place: 'Hotel pickup', detail: 'Half an hour up the Amber road, which is clear at this hour and a car park by ten.' },
          { time: '08:00', place: 'Amber Fort, at opening', detail: 'Two and a half hours. Jaleb Chowk, the Ganesh Pol, the Sheesh Mahal with its mirror vault, and the Sukh Niwas water channel.' },
          { time: '10:45', place: 'Jaigarh Fort', detail: 'Two kilometres above Amber and nearly empty. The Jaivana cannon and the water system that supplied both forts.' },
          { time: '12:15', place: 'Lunch in the city', detail: 'Rajasthani thali, or a rooftop on Hawa Mahal Road with the facade in front of you. Paid separately.' },
          { time: '13:30', place: 'City Palace', detail: 'Two hours. The Mubarak Mahal, the armoury, the two silver urns — and Chandra Mahal if you took the add-on ticket.' },
          { time: '15:30', place: 'Jantar Mantar', detail: 'Next door, and an hour well spent: the instruments still work, and a guide who can take a reading turns a courtyard of sculptures into an observatory.' },
          { time: '16:30', place: 'Hawa Mahal and Johari Bazaar', detail: 'The facade from the rooftop cafe opposite, then the bazaar — Johari for gemstones, Bapu for textiles.' },
          { time: '18:00', place: 'Nahargarh for sunset, or drop', detail: 'In peak season Nahargarh stays open to nine and the view over the lit walled city is the best in Jaipur.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a full-day Jaipur tour with a guide?',
        answer:
          `${R(FULL_DAY_VEHICLE.sedan + guideDayRate('english'))} with a sedan, a Rajasthan-licensed English-speaking ` +
          `guide and a driver. ${R(FULL_DAY_VEHICLE.suv + guideDayRate('english'))} in an SUV — worth it here, because ` +
          `the Amber and Nahargarh approaches are hill roads. Entry tickets come to about ₹310 for an Indian visitor ` +
          `and ₹1,685 for a foreign one across Amber, Jaigarh, the City Palace and Hawa Mahal.`,
      },
      {
        question: 'Does my Delhi or Agra guide cover Jaipur?',
        answer:
          'No. Rajasthan issues its own regional guide licences, so a Northern Region licence that covers Delhi, Agra ' +
          'and Uttar Pradesh does not cover Jaipur. On a Golden Triangle run we change guide at the border and keep ' +
          'the same car and driver throughout.',
      },
      {
        question: 'How many forts is too many in one day?',
        answer:
          'Three is the limit and two is usually the better day. Amber and Jaigarh work together because they are two ' +
          'kilometres apart and tell one story. Adding Nahargarh in the same morning means three hill climbs before ' +
          'lunch and a group that stopped listening at the second. Nahargarh belongs at sunset, with nothing after it.',
      },
    ],
  },

  /* ============================ MULTI-DAY ITINERARIES ============================ */

  'golden-triangle-4-day-with-guide': {
    slug: 'golden-triangle-4-day-with-guide',
    kind: 'multi',
    cityKey: 'agra',
    cities: ['Delhi', 'Agra', 'Jaipur'],
    name: '4-Day Golden Triangle with a Guide',
    duration: '4 days, 3 nights',
    pkg: GT_PACKAGES.ertiga4,
    hero: '/images/sightseeing/Golden_Triangle/Golden_triangle_hero_section.jpg',
    heroAlt: 'The Golden Triangle circuit — Delhi, Agra and Jaipur',
    gallery: [
      { src: '/images/sightseeing/Delhi/red_fort.jpg', alt: 'Red Fort, Delhi — day one' },
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal — day two' },
      { src: '/images/sightseeing/Agra/Fathepur_shikiri.jpg', alt: 'Fatehpur Sikri — day three, en route' },
      { src: '/images/sightseeing/Jaipur/amber_fort.jpg', alt: 'Amber Fort, Jaipur — day four' },
    ],
    intro:
      'Four days is the shortest version of the Golden Triangle that does not feel like a forced march. It buys one ' +
      'full day in each city and a half day for Fatehpur Sikri on the Agra–Jaipur leg, which is the stop that gets ' +
      'dropped from every three-day itinerary and is the best-preserved Mughal city in India.',
    monuments: ['Qutub Minar', "Humayun's Tomb", 'Red Fort', 'Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Amber Fort', 'City Palace', 'Hawa Mahal'],
    guideChangeNote: GUIDE_CHANGE_NOTE,
    closureNote:
      'The Taj Mahal closes on Friday and the Red Fort on Monday. We build the day order around your arrival date so ' +
      'neither falls on a closed day, which is the main reason to tell us your dates before anything else.',
    days: [
      {
        day: 'Day 1 — Delhi',
        stops: [
          { time: 'Morning', place: 'Airport or hotel pickup, then south Delhi', detail: 'Qutub Minar and the Mehrauli complex, then Humayun’s Tomb — the Sultanate layer and the Mughal prototype, in that order.' },
          { time: 'Afternoon', place: 'Old Delhi', detail: 'The Red Fort, the Jama Masjid courtyard and Chandni Chowk by cycle-rickshaw.' },
          { time: 'Evening', place: 'India Gate and the imperial axis', detail: 'Lit, and busy with locals. Overnight in Delhi.' },
        ],
      },
      {
        day: 'Day 2 — Delhi to Agra, 230 km',
        stops: [
          { time: '07:00', place: 'Depart on the Yamuna Expressway', detail: 'About three and a half hours. The best road in north India and the reason this leg is comfortable.' },
          { time: 'Midday', place: 'Agra Fort', detail: 'Check in, then the fort: Akbar’s sandstone, Shah Jahan’s marble, and the Musamman Burj.' },
          { time: 'Afternoon', place: 'Taj Mahal', endsWith: true, detail: 'Afternoon light on the west face. A new Agra guide takes over here, licensed on these monuments.' },
          { time: 'Evening', place: 'Mehtab Bagh in winter', detail: 'October to March the sun sets late enough for the garden across the river. Overnight in Agra.' },
        ],
      },
      {
        day: 'Day 3 — Agra to Jaipur via Fatehpur Sikri, 240 km',
        stops: [
          { time: '05:45', place: 'Sunrise at the Taj Mahal', detail: 'Optional, and the single best hour of the trip. Back for breakfast afterwards.' },
          { time: '09:00', place: 'Fatehpur Sikri', detail: 'Forty kilometres out on the Jaipur road. The Buland Darwaza, the Panch Mahal and the debating hall — two hours, on one ticket.' },
          { time: 'Afternoon', place: 'Drive on to Jaipur', detail: 'About four hours. The guide changes at the Rajasthan border; the car and driver do not.' },
          { time: 'Evening', place: 'Jaipur', detail: 'Bazaars, or a Rajasthani village dinner at Chokhi Dhani. Overnight in Jaipur.' },
        ],
      },
      {
        day: 'Day 4 — Jaipur, then back to Delhi',
        stops: [
          { time: '08:00', place: 'Amber Fort at opening', detail: 'Two and a half hours before the crowd. Sheesh Mahal, Ganesh Pol, and the garden in the lake below.' },
          { time: 'Midday', place: 'City Palace and Jantar Mantar', detail: 'The planned city of 1727, and an observatory whose instruments still work.' },
          { time: 'Afternoon', place: 'Hawa Mahal and Johari Bazaar', detail: 'The facade from the rooftop opposite, then the gem and textile bazaars.' },
          { time: 'Evening', place: 'Depart for Delhi, 270 km', detail: 'About five hours, or stay the night and leave in the morning — tell us which when you book.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a 4-day Golden Triangle tour with a guide?',
        answer:
          `${R(GT_PACKAGES.ertiga4.price + 4 * guideDayRate('english'))} in an Ertiga SUV with an English-speaking ` +
          `licensed guide — the published four-day package of ${R(GT_PACKAGES.ertiga4.price)} plus ` +
          `${R(guideDayRate('english'))} a day for the guide across four days. The package covers the vehicle, driver, ` +
          `fuel, tolls, interstate taxes and driver allowance. Hotels, meals and monument tickets are separate, and ` +
          `we can arrange the hotels on request.`,
      },
      {
        question: 'Why does the guide change during the tour?',
        answer: GUIDE_CHANGE_NOTE,
      },
      {
        question: 'Is four days enough for the Golden Triangle?',
        answer:
          'It is the shortest version that works. Three days means one of the three cities gets half a day and ' +
          'Fatehpur Sikri gets dropped. Four gives each city a full day plus the Fatehpur Sikri stop on a leg you are ' +
          'driving anyway. Six lets you take the Taj at sunrise without it being an optional early start, and adds ' +
          'Jaipur’s second day.',
      },
      {
        question: 'Can I fly out of Jaipur instead of returning to Delhi?',
        answer:
          'Yes, and it saves you a five-hour drive on the last day. Jaipur has an international airport with good ' +
          'domestic connections. Tell us when you book and the itinerary ends at the airport instead of back in ' +
          'Delhi — the package price does not change, because the distance is similar.',
      },
    ],
  },

  'golden-triangle-6-day-with-guide': {
    slug: 'golden-triangle-6-day-with-guide',
    kind: 'multi',
    cityKey: 'jaipur',
    cities: ['Delhi', 'Agra', 'Jaipur'],
    name: '6-Day Golden Triangle with a Guide',
    duration: '6 days, 5 nights',
    pkg: GT_PACKAGES.innova6,
    hero: '/images/sightseeing/Jaipur/jaipur_hero_section_image.jpg',
    heroAlt: 'Hawa Mahal, Jaipur — the Pink City leg of the Golden Triangle',
    gallery: [
      { src: '/images/sightseeing/Delhi/Akshardham_Temple.jpg', alt: 'Akshardham, Delhi — a four-hour visit the short itineraries cannot fit' },
      { src: '/images/sightseeing/Agra/Agra_Hero_section.jpg', alt: 'Sunrise at the Taj Mahal' },
      { src: '/images/sightseeing/Agra/Baby_Taj.jpg', alt: "Itimad-ud-Daulah's tomb, the Baby Taj" },
      { src: '/images/sightseeing/Jaipur/Nahargarh_Fort.jpg', alt: 'Nahargarh Fort over the walled city at sunset' },
    ],
    intro:
      'Six days is the Golden Triangle without the compromises. The Taj at sunrise stops being an optional early ' +
      'start and becomes a planned morning. Delhi gets two days, which is what it takes to do the Mughal, Sultanate ' +
      'and imperial cities properly rather than one of each. Jaipur gets a second day for Jaigarh, Nahargarh and the ' +
      'bazaars. And nothing is dropped because the drive ran long.',
    monuments: ['Qutub Minar', "Humayun's Tomb", 'Red Fort', 'Akshardham', 'Taj Mahal', 'Agra Fort', "Itimad-ud-Daulah's Tomb (the Baby Taj)", 'Fatehpur Sikri', 'Amber Fort', 'Jaigarh Fort', 'City Palace', 'Jantar Mantar', 'Hawa Mahal', 'Nahargarh Fort'],
    guideChangeNote: GUIDE_CHANGE_NOTE,
    closureNote:
      'Six days absorbs the closures without losing anything: the Taj is shut on Friday, the Red Fort and Akshardham ' +
      'on Monday, and with two days in Delhi and two in Agra there is always another slot.',
    days: [
      {
        day: 'Day 1 — Delhi, the south',
        stops: [
          { time: 'Morning', place: 'Pickup, then Qutub Minar and Mehrauli', detail: 'The Sultanate layer: the minaret in four campaigns, the Iron Pillar, the Alai Darwaza and the Mehrauli tombs most tours never reach.' },
          { time: 'Afternoon', place: "Humayun's Tomb and Nizamuddin", detail: 'The Taj prototype, Isa Khan’s tomb on the same ticket, and the dargah lanes behind it.' },
          { time: 'Evening', place: 'Lodhi Garden or India Gate', detail: 'Overnight in Delhi.' },
        ],
      },
      {
        day: 'Day 2 — Delhi, the old city',
        stops: [
          { time: 'Morning', place: 'Red Fort at opening', detail: 'Two hours while it is quiet, with what was demolished after 1857 explained alongside what stands.' },
          { time: 'Midday', place: 'Jama Masjid and Chandni Chowk on foot', detail: 'Dariba Kalan, Kinari Bazaar, Khari Baoli, and lunch in Paranthe Wali Gali.' },
          { time: 'Afternoon', place: 'Akshardham', detail: 'Four hours with the exhibitions, which is why no shorter itinerary includes it. Phones and cameras stay in the car. Overnight in Delhi.' },
        ],
      },
      {
        day: 'Day 3 — Delhi to Agra, 230 km',
        stops: [
          { time: '08:00', place: 'Yamuna Expressway to Agra', detail: 'Three and a half hours.' },
          { time: 'Afternoon', place: 'Agra Fort', detail: 'Two hours with the new Agra guide.' },
          { time: 'Late afternoon', place: 'Mehtab Bagh', detail: 'The back view across the Yamuna at golden hour. Overnight in Agra.' },
        ],
      },
      {
        day: 'Day 4 — Agra',
        stops: [
          { time: '05:45', place: 'Sunrise at the Taj Mahal', detail: 'Planned, not optional. Two hours with the first batch, then back for breakfast.' },
          { time: 'Midday', place: "Itimad-ud-Daulah's Tomb", detail: 'The Baby Taj — where the inlay was developed, and almost empty.' },
          { time: 'Afternoon', place: 'Marble inlay workshop and Agra’s lanes', detail: 'The same pietra dura technique, still worked by families. Optional, and the guide will tell you which workshops actually cut stone. Overnight in Agra.' },
        ],
      },
      {
        day: 'Day 5 — Agra to Jaipur via Fatehpur Sikri, 240 km',
        stops: [
          { time: '08:00', place: 'Fatehpur Sikri', detail: 'Two and a half hours at Akbar’s abandoned capital — the Buland Darwaza, the Panch Mahal, the debating hall and the Salim Chishti dargah.' },
          { time: 'Afternoon', place: 'On to Jaipur', detail: 'Four hours. The guide changes at the Rajasthan border.' },
          { time: 'Evening', place: 'Jaipur', detail: 'Chokhi Dhani, or the bazaars. Overnight in Jaipur.' },
        ],
      },
      {
        day: 'Day 6 — Jaipur',
        stops: [
          { time: '08:00', place: 'Amber Fort and Jaigarh', detail: 'Amber at opening, then the fort above it with the Jaivana cannon — two kilometres apart and one story.' },
          { time: 'Midday', place: 'City Palace and Jantar Mantar', detail: 'Including Chandra Mahal if you want the furnished interiors.' },
          { time: 'Afternoon', place: 'Hawa Mahal and the bazaars', detail: 'Johari for gemstones, Bapu for textiles, with a guide who has no commission in either.' },
          { time: 'Evening', place: 'Nahargarh at sunset, then depart', detail: 'The best view in Jaipur, then Delhi or the Jaipur airport.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a 6-day Golden Triangle tour with a guide?',
        answer:
          `${R(GT_PACKAGES.innova6.price + 6 * guideDayRate('english'))} in an Innova Crysta with an English-speaking ` +
          `licensed guide — the published five-to-six-day package of ${R(GT_PACKAGES.innova6.price)} plus ` +
          `${R(guideDayRate('english'))} a day across six days. Vehicle, driver, fuel, tolls, interstate taxes and ` +
          `driver allowance are in the package. Hotels, meals and monument tickets are separate.`,
      },
      {
        question: 'What does six days get me that four does not?',
        answer:
          'A planned sunrise at the Taj rather than an optional early start, a second day in Delhi so the Sultanate ' +
          'and the old city each get a morning instead of sharing one, the Baby Taj and a marble workshop in Agra, ' +
          'Akshardham — which needs four hours and therefore appears in no shorter itinerary — and a Jaipur day long ' +
          'enough for Jaigarh and Nahargarh as well as Amber.',
      },
      {
        question: 'Why does the guide change during the tour?',
        answer: GUIDE_CHANGE_NOTE,
      },
      {
        question: 'Can I add Varanasi or Amritsar to this?',
        answer:
          'Both, and both are a flight rather than a drive — Varanasi is 800 km from Delhi and Amritsar 450. The ' +
          'useful thing is that both are inside the Northern Region licence, so the Delhi guide can travel with you ' +
          'if you want continuity. Tell us and we will quote the extension on the published per-km and per-day basis ' +
          'rather than as a new package.',
      },
    ],
  },

  'golden-triangle-with-ranthambore-guide': {
    slug: 'golden-triangle-with-ranthambore-guide',
    kind: 'multi',
    cityKey: 'jaipur',
    cities: ['Delhi', 'Agra', 'Jaipur', 'Ranthambore'],
    name: 'Golden Triangle with Ranthambore, Guided',
    // Its own heading split: the default accent would read "Golden Triangle with
    // Ranthambore with a licensed guide".
    h1: 'The Golden Triangle and',
    h1Accent: 'Ranthambore, guided',
    duration: '6 to 7 days',
    pkg: GT_PACKAGES.innova6,
    noTotal: true,
    // Researched October 2026 against the Rajasthan forest department's published
    // scale and against what operators actually charge once service charge and
    // GST are added. Published as a range with the basis stated, because the two
    // differ by 20–30% and a single figure would be wrong whichever end we chose.
    // The park revises the entry fee annually (it rose 10% on 1 April 2026), so
    // this carries the date it was read.
    safariCosts: {
      asOf: 'October 2026',
      note:
        'Per person, per drive. The lower figure is the forest department’s published rate; the higher is what a ' +
        'booking costs once the operator’s service charge and GST are on it. Driver and park naturalist are included ' +
        'in both. The park raised its entry fee by 10% on 1 April 2026 and revises it annually.',
      rows: [
        { vehicle: 'Jeep / Gypsy — 6 seats', indian: '₹1,650 – ₹2,000', foreign: '₹3,050 – ₹4,000' },
        { vehicle: 'Canter — 20 seats', indian: '₹1,000 – ₹1,400', foreign: '₹2,450 – ₹3,000' },
        { vehicle: 'Full jeep, booked privately', indian: 'about ₹12,000', foreign: 'about ₹24,000' },
      ],
    },
    hero: '/images/sightseeing/Ranthambore/Ranthambore_hero_section.jpg',
    heroAlt: 'Ranthambore National Park, Rajasthan',
    gallery: [
      { src: '/images/sightseeing/Ranthambore/Rathambore day safari.jpg', alt: 'A morning game drive in Ranthambore National Park' },
      { src: '/images/sightseeing/Ranthambore/Ranthambore Fort.jpg', alt: 'Ranthambore Fort, a UNESCO hill fort inside the reserve' },
      { src: '/images/sightseeing/Agra/Taj_mahal.jpg', alt: 'The Taj Mahal — the Agra leg' },
      { src: '/images/sightseeing/Jaipur/amber_fort.jpg', alt: 'Amber Fort — the Jaipur leg' },
      { src: '/images/sightseeing/Ranthambore/Bird Watching_Over 300 species of birds.jpg', alt: 'Ranthambore holds over 300 recorded bird species' },
    ],
    intro:
      'The Golden Triangle with two nights at Ranthambore on the end — the one add-on to this circuit that is a ' +
      'genuinely different kind of day rather than another fort. Ranthambore is about 180 kilometres from Jaipur, it ' +
      'is one of the better places in India to see a wild tiger, and the park has its own rules: safaris run in fixed ' +
      'morning and afternoon slots in park vehicles with park naturalists, and permits are issued in advance.',
    monuments: ['Qutub Minar', "Humayun's Tomb", 'Red Fort', 'Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Amber Fort', 'City Palace', 'Hawa Mahal'],
    guideChangeNote: GUIDE_CHANGE_NOTE,
    closureNote:
      'Ranthambore’s core zones close for the monsoon, roughly July to September, and the park sets the dates each ' +
      'year. The Taj closes on Friday and the Red Fort on Monday. Give us your dates first and we will tell you ' +
      'honestly whether the safari half of this trip is available at all.',
    days: [
      {
        day: 'Days 1–5 — the Golden Triangle',
        stops: [
          { time: 'Days 1–2', place: 'Delhi', detail: 'Qutub Minar and Mehrauli, Humayun’s Tomb, the Red Fort, Jama Masjid and Chandni Chowk.' },
          { time: 'Days 3–4', place: 'Agra', detail: 'Agra Fort, sunrise at the Taj Mahal, the Baby Taj and Mehtab Bagh. A Northern Region guide covers Delhi and Agra both.' },
          { time: 'Day 5', place: 'Agra to Jaipur via Fatehpur Sikri', detail: 'Akbar’s abandoned capital on the way, then into Jaipur. The guide changes at the Rajasthan border.' },
        ],
      },
      {
        day: 'Day 6 — Jaipur, then on to Ranthambore',
        stops: [
          { time: '08:00', place: 'Amber Fort at opening', detail: 'Two and a half hours, then the City Palace and Jantar Mantar if the afternoon allows.' },
          { time: 'Afternoon', place: 'Drive to Ranthambore, about 180 km', detail: 'Three to four hours to Sawai Madhopur. Overnight at the park.' },
        ],
      },
      {
        day: 'Day 7 — Ranthambore safari, then Jaipur or Delhi',
        stops: [
          { time: '06:00', place: 'Morning safari', detail: 'In a park vehicle with a park naturalist, on a permit booked in advance. Zone allocation is done by the park and cannot be chosen.' },
          { time: 'Midday', place: 'Ranthambore Fort, optional', detail: 'A tenth-century hill fort inside the reserve, and a UNESCO site as one of the Hill Forts of Rajasthan. Your Rajasthan guide can take you up it.' },
          { time: 'Afternoon', place: 'Second safari, or drive on', detail: 'An afternoon slot if you want a second chance at a sighting, or the drive back to Jaipur or Delhi.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is the Golden Triangle with Ranthambore?',
        answer:
          `We quote this one rather than publishing a package total, and the reason is that two parts of it are not ` +
          `ours to price. The Golden Triangle half runs on the published package — ${R(GT_PACKAGES.innova6.price)} for ` +
          `five to six days in an Innova Crysta — plus ${R(guideDayRate('english'))} a day for a licensed ` +
          `English-speaking guide. The Ranthambore leg adds roughly 400 km, which bills at the published per-km rate, ` +
          `and the safari permits, park vehicle and naturalist are set by the forest department and change. Send your ` +
          `dates and you will get one written total with each of those lines shown separately.`,
      },
      {
        question: 'Can my tour guide come on the safari?',
        answer:
          'No, and no operator can offer otherwise. Safaris run in park vehicles with park-assigned naturalists, and ' +
          'zone allocation is done by the forest department rather than chosen. Your guide covers the Golden Triangle ' +
          'monuments and can take you up Ranthambore Fort inside the reserve, which is a UNESCO site and well worth ' +
          'the morning — but the game drive itself belongs to the park.',
      },
      {
        question: 'Will I see a tiger?',
        answer:
          'Possibly, and nobody can promise it — Ranthambore is among the better reserves in India for a sighting and ' +
          'it is still wild animals in 1,300 square kilometres. Two safaris roughly double your chances over one, ' +
          'which is why this itinerary builds in both a morning and an afternoon slot. Anyone guaranteeing a tiger is ' +
          'selling you something they cannot deliver.',
      },
      {
        question: 'When is Ranthambore open?',
        answer:
          'The core zones close for the monsoon, broadly July to September, with the exact dates set by the park each ' +
          'year. October to April is the season, and the hotter end of it — March and April — is often better for ' +
          'sightings because the animals come to water. If your dates fall in the closed window we will tell you ' +
          'before you book rather than after.',
      },
    ],
  },
};

export function getGuideTour(slug) {
  return GUIDE_TOURS[slug] || null;
}

export const GUIDE_TOUR_SLUGS = Object.keys(GUIDE_TOURS);

/** The four single-day consolidated tours. */
export const CONSOLIDATED_TOUR_SLUGS = GUIDE_TOUR_SLUGS.filter((s) => GUIDE_TOURS[s].kind === 'day');

/** The three multi-day itineraries. */
export const ITINERARY_TOUR_SLUGS = GUIDE_TOUR_SLUGS.filter((s) => GUIDE_TOURS[s].kind === 'multi');

/** Full paths, for the sitemap. */
export const GUIDE_TOUR_PATHS = GUIDE_TOUR_SLUGS.map((s) => `/tours-with-guide/${s}`);
