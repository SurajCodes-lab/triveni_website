// Darshan cab pages (new-pages list, phase 5, 13 December 2026): /darshan-cab/{place}
// for fifteen pilgrimage places. Each record is the site's own account of the
// place (the sightseeing, religious-tour, same-day and round-trip records, and
// the places-to-visit notes), the hub cities with the distance the site records
// for them, and the fares the engine produces: the local half-day package from
// pricing.js, the one-way fare from each hub from fareFor(), and the same-day
// return on the same-day family's basis (the distance both ways, the daily
// minimum once). Two distances the site did not record (Salasar from Jaipur and
// from Delhi) are the published road figures, consistent across sources (170 km
// and 300 km); every other figure is a site record.
import { PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, fareFor, rupees } from './pricing';
import { routeExists } from '@/lib/seo/route-exists';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { getSpeakableSchema, getHowToSchema, getArticleSchema, getTodayDate, getCityPlaceSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';
import { placeGallery } from './placeImages';

const SITE_URL = 'https://www.trivenicabs.in';
const FLEET_PHOTO = '/images/car/innova_crysta.jpg';

const RECORDS = [
  {
    slug: 'ajmer-pushkar', name: 'Ajmer and Pushkar', short: 'Ajmer-Pushkar', place: 'Ajmer Sharif and Pushkar', state: 'Rajasthan', placeSlug: 'ajmer',
    image: '/images/sightseeing/Ajmer_Pushkar/Ajmer_shariff_hero_section.jpg',
    temples: ['Ajmer Sharif Dargah', 'Brahma Temple, Pushkar', 'Pushkar Lake and its 52 ghats', 'Savitri Temple, by ropeway', 'Ana Sagar Lake, Ajmer'],
    day: 'A Sufi shrine and a Hindu lake on either side of the Nag Pahar hill, taken as one day: Brahma Temple darshan and the Pushkar ghats in the morning, the Savitri ropeway and lunch in the Pushkar bazaar, then the Dargah at Ajmer and Ana Sagar Lake before the drive back.',
    hubs: [{ name: 'Jaipur', slug: 'jaipur', km: 150, time: '3-4 hours', note: 'to Pushkar; Ajmer is 135 km' }, { name: 'Delhi', slug: 'delhi', km: 410, time: '7-9 hours' }],
    bestTime: 'October to March; the Pushkar Camel Fair falls in the month of Kartik.',
    tip: 'Check the day\'s temple timings when booking; the Dargah is busiest on Thursdays and during the Urs.',
    links: ['/same-day-pushkar-ajmer-from-jaipur', '/sightseeing/pushkar-ajmer-same-day', '/round-trip/jaipur-to-pushkar', '/round-trip/delhi-to-pushkar', '/round-trip/delhi-to-ajmer', '/local-taxi/ajmer', '/ajmer', '/pushkar'],
  },
  {
    slug: 'amritsar', name: 'Amritsar', short: 'Amritsar', place: 'the Golden Temple, Amritsar', state: 'Punjab', placeSlug: 'amritsar',
    image: '/images/sightseeing/Amritsar/Amristar_hero_section.jpg',
    temples: ['Golden Temple (Harmandir Sahib) and the langar', 'Akal Takht Sahib', 'Durgiana Temple', 'Jallianwala Bagh', 'Partition Museum', 'Wagah Border, the Beating Retreat'],
    day: 'The Golden Temple and the langar in the morning, Jallianwala Bagh and the Partition Museum after, and the drive out to Wagah for the Beating Retreat at four to five in the afternoon, with the car waiting through each stop.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 450, time: '8-9 hours' }, { name: 'Chandigarh', slug: 'chandigarh', km: 230, time: '4-5 hours' }],
    bestTime: 'October to March; Baisakhi in April and Gurpurab for the celebrations.',
    tip: 'The Wagah ceremony runs every day of the year; check the day\'s timing when booking so the city stops fit before it.',
    links: ['/sightseeing/amritsar-golden-temple-wagah-border-tour', '/sightseeing/amritsar-full-day-city-tour', '/religious-tours/golden-temple-pilgrimage', '/same-day-wagah-border-from-amritsar', '/local-taxi/amritsar', '/amritsar', '/round-trip/delhi-to-amritsar', '/round-trip/chandigarh-to-amritsar'],
  },
  {
    slug: 'ayodhya', name: 'Ayodhya', short: 'Ayodhya', place: 'Ram Janmabhoomi, Ayodhya', state: 'Uttar Pradesh', placeSlug: 'ayodhya',
    image: '/images/sightseeing/Ayodhya/Ayodhya_Hero_section.jpg',
    temples: ['Shri Ram Janmabhoomi Temple', 'Hanuman Garhi', 'Kanak Bhawan', 'Saryu ghats and the evening aarti', 'Dashrath Mahal', 'Nageshwarnath Temple'],
    day: 'Hanuman Garhi first, as the custom has it, then the Ram Janmabhoomi temple, Kanak Bhawan and Dashrath Mahal, a holy dip or the aarti at the Saryu ghats, and Nageshwarnath on the way back to the car.',
    hubs: [{ name: 'Lucknow', slug: 'lucknow', km: 135, time: '3-4 hours' }, { name: 'Delhi', slug: 'delhi', km: 690, time: '12-14 hours' }],
    bestTime: 'October to March; Ram Navami for the celebrations.',
    tip: 'Darshan queues are longest on weekends and festival days; an early start from Lucknow puts you at the temple before the day visitors.',
    links: ['/sightseeing/ayodhya-ram-mandir-darshan-tour', '/sightseeing/ayodhya-local-ram-janmabhoomi-darshan', '/religious-tours/ayodhya-ram-mandir-yatra', '/same-day-ayodhya-from-lucknow', '/local-taxi/ayodhya', '/ayodhya', '/round-trip/lucknow-to-ayodhya', '/round-trip/delhi-to-ayodhya'],
  },
  {
    slug: 'chintpurni', name: 'Chintpurni', short: 'Chintpurni', place: 'Chintpurni, Una', state: 'Himachal Pradesh', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Chintpurni Temple, a Shakti Peetha', 'Jwalamukhi Temple, Kangra, nearby', 'Naina Devi, Bilaspur, on the Nau Devi circuit'],
    day: 'Darshan at Chintpurni, and Jwalamukhi the same day if the morning allows; the two sit on the Nau Devi circuit that runs from Naina Devi through Kangra, and a car makes the circuit a matter of days rather than buses.',
    hubs: [{ name: 'Dharamshala', slug: 'dharamshala', km: 90, time: '2.5 hours' }],
    bestTime: 'March to June and September to November.',
    tip: 'Chintpurni is 120 km from Naina Devi on the Nau Devi circuit; a group doing the nine temples books the car for the circuit rather than the day.',
    links: ['/religious-tours/nau-devi-tour', '/places-to-visit-near-dharamshala', '/dharamshala', '/darshan-cab/naina-devi'],
  },
  {
    slug: 'haridwar', name: 'Haridwar', short: 'Haridwar', place: 'Har Ki Pauri, Haridwar', state: 'Uttarakhand', placeSlug: 'haridwar',
    image: '/images/sightseeing/Haridwar/Haridwar_hero_section.jpg',
    temples: ['Har Ki Pauri and the evening Ganga Aarti', 'Mansa Devi Temple, by cable car', 'Chandi Devi Temple, by ropeway', 'Maya Devi Temple', 'Daksha Mahadev Temple', 'Bharat Mata Mandir'],
    day: 'A dip at Har Ki Pauri in the morning, the cable car to Mansa Devi and the ropeway to Chandi Devi, Maya Devi and Bharat Mata Mandir after lunch, the market, and the Ganga Aarti at Har Ki Pauri at dusk before the drive back.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 230, time: '4-5 hours' }, { name: 'Dehradun', slug: 'dehradun', km: 55, time: '1-2 hours' }, { name: 'Rishikesh', slug: 'rishikesh', km: 25, time: '30-45 minutes' }],
    bestTime: 'September to April; the Kumbh years bring the largest crowds.',
    tip: 'The aarti at Har Ki Pauri is the fixed point of the day; plan the temples around it and keep the car for the walk back in the dark.',
    links: ['/sightseeing/haridwar-spiritual-tour', '/sightseeing/haridwar-full-day-city-tour', '/religious-tours/haridwar-rishikesh-ganga-darshan', '/same-day-haridwar-from-delhi', '/local-taxi/haridwar', '/haridwar', '/round-trip/delhi-to-haridwar', '/darshan-cab/rishikesh'],
  },
  {
    slug: 'kainchi-dham', name: 'Kainchi Dham', short: 'Kainchi Dham', place: 'Kainchi Dham, near Nainital', state: 'Uttarakhand', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Neem Karoli Baba Ashram', 'Hanuman Temple at Kainchi', 'The Kosi river bank beside the ashram'],
    day: 'The ashram and the Hanuman temple at Kainchi, 17 km from Nainital on the Almora road, usually taken as a morning from Nainital with the lakes circuit (Bhimtal, Sattal, Naukuchiatal) in the afternoon, the car waiting at each.',
    hubs: [{ name: 'Nainital', slug: 'nainital', km: 17, time: '45 minutes' }],
    bestTime: 'March to June and September to November.',
    tip: 'The ashram keeps set hours and the road is narrow; a weekday morning is the quiet time, and the car parks below and waits.',
    links: ['/places-to-visit-near-nainital', '/nainital-to-kainchi-dham', '/local-taxi/nainital', '/nainital', '/round-trip/delhi-to-nainital'],
  },
  {
    slug: 'katra', name: 'Katra', short: 'Katra', place: 'Vaishno Devi, Katra', state: 'Jammu & Kashmir', placeSlug: null,
    image: '/images/sightseeing/Vaishno_Devi/Vaishno_Devi_hero_section.jpg',
    temples: ['Vaishno Devi Bhawan, the holy cave', 'Banganga', 'Charan Paduka', 'Ardhkuwari Cave', 'Bhairon Temple, after the main darshan'],
    day: 'The yatra slip at Katra, then the 12 km climb to Bhawan on foot, by pony or palanquin, or the helicopter to Sanjichhat; darshan at the cave, Bhairon Temple above it, and the descent to Katra, where the car waits for the drive on or back.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 630, time: '10-11 hours' }, { name: 'Amritsar', slug: 'amritsar', km: 250, time: '5-6 hours' }, { name: 'Chandigarh', slug: 'chandigarh', km: 400, time: '7-8 hours' }, { name: 'Jammu', slug: null, km: 50, time: '1-1.5 hours' }],
    bestTime: 'March to June and September to November; winters are cold on the track and the upper stretch can see snow.',
    tip: 'Register for the yatra as soon as you reach Katra and carry comfortable shoes; most pilgrims start the climb in the evening or before dawn.',
    links: ['/round-trip/delhi-to-katra', '/round-trip/chandigarh-to-katra', '/round-trip/jaipur-to-katra', '/round-trip/lucknow-to-katra', '/religious-tours/vaishno-devi-yatra', '/taxi-service/jammu-kashmir'],
  },
  {
    slug: 'khatu-shyam', name: 'Khatu Shyam Ji', short: 'Khatu Shyam', place: 'Khatu Shyam Ji, Sikar', state: 'Rajasthan', placeSlug: null,
    image: '/images/sightseeing/Khatu_Shyam/khtau_shyam_hero.jpg',
    temples: ['Khatu Shyam Ji Temple', 'Shyam Kund', 'Shyam Bagh'],
    day: 'The darshan queue before the day\'s crowds build, Shyam Kund and Shyam Bagh after, and the drive back; from Jaipur it fits in a morning, from the NCR it is a long day or a night out with the evening aarti.',
    hubs: [{ name: 'Jaipur', slug: 'jaipur', km: 85, time: '1.5-2 hours' }, { name: 'Delhi', slug: 'delhi', km: 270, time: '5-6 hours' }, { name: 'Gurgaon', slug: 'gurgaon', km: 240, time: '4-5 hours' }, { name: 'Noida', slug: 'noida', km: 300, time: '6-7 hours' }, { name: 'Ghaziabad', slug: 'ghaziabad', km: 295, time: '6-7 hours' }],
    bestTime: 'October to March; the Phalgun Mela in February-March draws the biggest crowds, and Ekadashi days and weekends are the busiest.',
    tip: 'Carry the prasad you want to offer and a nishan flag from the local market for the traditional ritual; Jeen Mata near Reengus fits on the way back from Jaipur.',
    links: ['/round-trip/delhi-to-khatu-shyam', '/round-trip/gurgaon-to-khatu-shyam', '/round-trip/noida-to-khatu-shyam', '/round-trip/ghaziabad-to-khatu-shyam', '/same-day-khatu-shyam-from-jaipur', '/jaipur-airport-to-khatu-shyam-taxi', '/darshan-cab/salasar'],
  },
  {
    slug: 'kurukshetra', name: 'Kurukshetra', short: 'Kurukshetra', place: 'Kurukshetra', state: 'Haryana', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Brahma Sarovar', 'Jyotisar, where the Gita was spoken', 'Bhadrakali Temple, a Shakti Peetha', 'Shri Krishna Museum'],
    day: 'Brahma Sarovar, the Bhadrakali temple, Jyotisar and the Krishna Museum, a day from Delhi with the car moving between the sites and the light-and-sound at Jyotisar in the evening if the return can wait.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 170, time: '3-3.5 hours' }],
    bestTime: 'October to March; the museums are closed on Mondays, and Gita Jayanti in December is the festival.',
    tip: 'Solar-eclipse fairs at Brahma Sarovar draw very large crowds; on an ordinary day the sites are spread out and the car does the moving.',
    links: ['/same-day-kurukshetra-from-delhi', '/places-to-visit-near-delhi', '/taxi-service/haryana'],
  },
  {
    slug: 'mathura-vrindavan', name: 'Mathura and Vrindavan', short: 'Mathura-Vrindavan', place: 'Mathura and Vrindavan', state: 'Uttar Pradesh', placeSlug: 'mathura',
    image: '/images/sightseeing/Mathura_Vrindavan/mathura_vrindvan_hero_image.webp',
    temples: ['Shri Krishna Janmabhoomi, Mathura', 'Dwarkadhish Temple', 'Vishram Ghat', 'Banke Bihari Temple, Vrindavan', 'ISKCON Temple', 'Prem Mandir', 'Nidhivan', 'Govardhan and Barsana, on a second day'],
    day: 'Banke Bihari for the morning darshan, ISKCON and Prem Mandir in Vrindavan, Krishna Janmabhoomi, Dwarkadhish and Vishram Ghat in Mathura in the afternoon; Govardhan parikrama and Barsana are a second day.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 180, time: '3-4 hours' }, { name: 'Noida', slug: 'noida', km: 145, time: '2.5 hours' }, { name: 'Gurgaon', slug: 'gurgaon', km: 175, time: '3-4 hours' }, { name: 'Ghaziabad', slug: 'ghaziabad', km: 180, time: '3-4 hours' }, { name: 'Agra', slug: 'agra', km: 55, time: '1-2 hours' }],
    bestTime: 'October to March; Holi and Janmashtami are the great festivals and the busiest days.',
    tip: 'The temples close for a few hours after midday, so the morning is for Vrindavan and the afternoon for Mathura.',
    links: ['/religious-tours/mathura-vrindavan-barsana-tour', '/religious-tours/braj-84-kos-yatra', '/same-day-mathura-vrindavan-from-delhi', '/same-day-mathura-vrindavan-from-noida', '/same-day-mathura-vrindavan-from-gurgaon', '/same-day-mathura-vrindavan-from-ghaziabad', '/same-day-vrindavan-govardhan-from-delhi', '/local-taxi/mathura', '/mathura', '/round-trip/delhi-to-mathura', '/round-trip/delhi-to-vrindavan'],
  },
  {
    slug: 'naina-devi', name: 'Naina Devi', short: 'Naina Devi', place: 'Shri Naina Devi Ji, Bilaspur', state: 'Himachal Pradesh', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Naina Devi Temple, a Shakti Peetha on the hill above Gobind Sagar lake', 'Chintpurni and Jwalamukhi, next on the Nau Devi circuit'],
    day: 'The climb to the hilltop temple for darshan and the view over Gobind Sagar, the first stop of the Nau Devi circuit; from Delhi it is a long day\'s drive, so most pilgrims stay the night near the temple and go on to Chintpurni, 120 km, the next morning.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 350, time: '7-8 hours' }],
    bestTime: 'March to June and September to November; the heavy monsoon is best avoided on the hill roads.',
    tip: 'A group doing the nine Devi temples books the car for the circuit; the hill roads are winding and a hill-trained driver is the point of the booking.',
    links: ['/religious-tours/nau-devi-tour', '/darshan-cab/chintpurni', '/taxi-service/himachal-pradesh'],
  },
  {
    slug: 'nathdwara', name: 'Nathdwara', short: 'Nathdwara', place: 'Shrinathji, Nathdwara', state: 'Rajasthan', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Shrinathji Temple, Nathdwara'],
    day: 'Shrinathji darshan from Udaipur, 48 km up the road; the temple keeps darshan hours through the day, and the car waits in Nathdwara so the morning can end with lunch in the town and the drive back, or go on to Haldighati.',
    hubs: [{ name: 'Udaipur', slug: 'udaipur', km: 48, time: '1 hour' }],
    bestTime: null,
    tip: 'Shrinathji\'s darshans are at set times through the day; dispatch confirms the one you are booking for when the car is fixed.',
    links: ['/places-to-visit-near-udaipur', '/local-taxi/udaipur', '/udaipur', '/outstation-cabs/udaipur', '/round-trip/delhi-to-udaipur'],
  },
  {
    slug: 'rishikesh', name: 'Rishikesh', short: 'Rishikesh', place: 'Triveni Ghat, Rishikesh', state: 'Uttarakhand', placeSlug: 'rishikesh',
    image: '/images/sightseeing/Rishikesh/Rishikesh_hero_section.jpg',
    temples: ['Triveni Ghat and its evening Ganga Aarti', 'Laxman Jhula and the Tera Manzil Temple', 'Ram Jhula and Parmarth Niketan', 'Neelkanth Mahadev Temple, optional', 'The Beatles Ashram'],
    day: 'Laxman Jhula and the Tera Manzil temple, Ram Jhula and Parmarth Niketan, the Beatles Ashram, Neelkanth Mahadev if the day allows, and the Ganga Aarti at Triveni Ghat before the drive back.',
    hubs: [{ name: 'Delhi', slug: 'delhi', km: 250, time: '5-6 hours' }, { name: 'Haridwar', slug: 'haridwar', km: 25, time: '30-45 minutes' }, { name: 'Dehradun', slug: 'dehradun', km: 40, time: '1 hour' }],
    bestTime: 'September to November and February to May.',
    tip: 'Haridwar and Rishikesh are one day from Delhi for most pilgrims: the Har Ki Pauri aarti or the Triveni Ghat aarti, not both, unless the night is spent on the river.',
    links: ['/sightseeing/rishikesh-full-day-city-tour', '/religious-tours/haridwar-rishikesh-ganga-darshan', '/same-day-haridwar-rishikesh-from-delhi', '/local-taxi/rishikesh', '/rishikesh', '/round-trip/delhi-to-rishikesh', '/round-trip/haridwar-to-rishikesh', '/darshan-cab/haridwar'],
  },
  {
    slug: 'salasar', name: 'Salasar Balaji', short: 'Salasar', place: 'Salasar Balaji, Churu', state: 'Rajasthan', placeSlug: null,
    image: FLEET_PHOTO,
    temples: ['Salasar Balaji Temple'],
    day: 'Darshan at Salasar Balaji, often paired with Khatu Shyam Ji and Jeen Mata on the same road from Jaipur; Khatu alone is a morning from Jaipur, and adding Salasar turns it into a full day, which is what the car is booked for.',
    hubs: [{ name: 'Jaipur', slug: 'jaipur', km: 170, time: '3.5-4 hours', published: true }, { name: 'Delhi', slug: 'delhi', km: 300, time: '6-7 hours', published: true }],
    bestTime: null,
    tip: 'Khatu Shyam Ji is on the way from Jaipur; most groups take the two temples as one day and start early.',
    links: ['/darshan-cab/khatu-shyam', '/same-day-khatu-shyam-from-jaipur', '/jaipur', '/local-taxi/jaipur', '/outstation-cabs/jaipur'],
  },
  {
    slug: 'varanasi', name: 'Varanasi', short: 'Varanasi', place: 'Kashi Vishwanath, Varanasi', state: 'Uttar Pradesh', placeSlug: 'varanasi',
    image: '/images/sightseeing/Varanasi/varanasi_hero_section.jpg',
    temples: ['Kashi Vishwanath Temple, a Jyotirlinga', 'Dashashwamedh Ghat and the Ganga Aarti', 'A sunrise boat ride on the Ganga', 'Sankat Mochan Hanuman Temple', 'Annapurna Temple', 'Sarnath'],
    day: 'The sunrise boat ride and the ghat walk from Assi to Dashashwamedh, Kashi Vishwanath and Sankat Mochan, Sarnath after lunch, and the Ganga Aarti at Dashashwamedh at dusk, the car moving between the ghats, the temple and Sarnath.',
    hubs: [{ name: 'Lucknow', slug: 'lucknow', km: 320, time: '6-8 hours' }, { name: 'Delhi', slug: 'delhi', km: 820, time: '14-17 hours' }],
    bestTime: 'October to March.',
    tip: 'The lanes around the temple are closed to cars; the driver drops you at the nearest point and waits, and the boat ride is arranged at the ghat.',
    links: ['/sightseeing/varanasi-ganga-aarti-tour', '/sightseeing/varanasi-full-day-city-tour', '/religious-tours/kashi-vishwanath-darshan', '/local-taxi/varanasi', '/varanasi', '/round-trip/lucknow-to-varanasi', '/round-trip/delhi-to-varanasi'],
  },
];

export const DARSHAN_SLUGS = RECORDS.map((r) => r.slug);
export const DARSHAN_NAMES = Object.fromEntries(RECORDS.map((r) => [r.slug, r.short]));
export function getDarshanParams() { return DARSHAN_SLUGS.map((slug) => ({ slug })); }

const VEHICLES = [['sedan', 'Sedan'], ['suv', 'SUV'], ['innova', 'Innova Crysta'], ['tempo', 'Tempo Traveller']];

/** The same-day family's basis: the distance both ways, the daily minimum applied once. */
const sameDay = (km, v) => Math.max(km * 2, OUTSTATION_MIN_KM) * PER_KM[v];

export function getDarshanData(slug) {
  const r = RECORDS.find((x) => x.slug === slug);
  if (!r) return null;
  const pageSlug = `darshan-cab/${slug}`;
  const localRows = VEHICLES.map(([key, label]) => ({ key, label, base: LOCAL_PACKAGE.base[key], perKm: PER_KM[key] }));
  const hubs = r.hubs.map((h) => {
    const oneWay = { sedan: fareFor(h.km, 'sedan').amount, suv: fareFor(h.km, 'suv').amount, innova: fareFor(h.km, 'innova').amount };
    const dayTrip = h.km <= 300 ? { sedan: sameDay(h.km, 'sedan'), suv: sameDay(h.km, 'suv'), innova: sameDay(h.km, 'innova') } : null;
    const hubHref = h.slug && routeExists(`/${h.slug}`) ? `/${h.slug}` : null;
    return { ...h, oneWay, dayTrip, hubHref };
  });
  const nearest = hubs.slice().sort((a, b) => a.km - b.km)[0];
  const links = r.links.filter((l) => routeExists(l)).map((l) => ({ href: l, label: l.replace(/^\//, '').split('/').pop().split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') }));
  const others = RECORDS.filter((x) => x.slug !== slug).map((x) => ({ href: `/darshan-cab/${x.slug}`, label: x.short, note: x.state }));
  const sedanLocal = LOCAL_PACKAGE.base.sedan;
  // the place's own photographs where the bank has them; otherwise the nearest hub's, and the page says so
  const own = placeGallery(r.slug, 8).length ? placeGallery(r.slug, 8) : placeGallery(r.short, 8);
  const gallery = own.length ? own : placeGallery(nearest.name, 8);
  const galleryTitle = own.length ? `${r.short}, in pictures` : `${nearest.name}, where the drive to ${r.short} starts`;

  const intro =
    `A darshan cab for ${r.place}: an AC car with a driver who knows the temple town, waiting at every stop. ` +
    `A half-day in and around the town is the published local package, ${rupees(sedanLocal)} for a sedan (4 hours, ${LOCAL_PACKAGE.includedKm} km, extra kilometres at ₹${PER_KM.sedan}); ` +
    `from ${nearest.name}, ${nearest.km} km away, ${nearest.dayTrip ? `a same-day return is ${rupees(nearest.dayTrip.sedan)} in a sedan, the distance both ways at the published rate` : `the one-way fare is ${rupees(nearest.oneWay.sedan)} in a sedan at the published rate`}. ` +
    `Fuel, the driver and AC are in every figure; tolls, parking and state entry taxes are at actual.`;

  const faqs = [
    { question: `How much does a darshan cab cost in ${r.short}?`, answer: `For a half-day in and around ${r.short}, the published local package: ${localRows.map((v) => `${v.label} ${rupees(v.base)}`).join(', ')} for 4 hours and ${LOCAL_PACKAGE.includedKm} km, with extra kilometres at the vehicle's per-km rate. A full day with the car waiting through the darshan is quoted on the same basis. Fuel, the driver and AC are included; tolls and parking at actual.` },
    ...hubs.map((h) => ({
      question: `What does a cab from ${h.name} to ${r.short} cost?`,
      answer: h.dayTrip
        ? `${h.name} to ${r.place} is ${h.km} km (${h.time}). A same-day return, the car waiting through the darshan, is ${rupees(h.dayTrip.sedan)} in a sedan, ${rupees(h.dayTrip.suv)} in an SUV and ${rupees(h.dayTrip.innova)} in an Innova Crysta: the distance both ways at the published per-km rate, with the ${OUTSTATION_MIN_KM} km daily minimum applied once. A one-way drop is ${rupees(h.oneWay.sedan)} in a sedan.${h.published ? ' The distance is the published road figure; the site has no corridor page for this pair yet.' : ''}`
        : `${h.name} to ${r.place} is ${h.km} km (${h.time}), more than a day's drive each way, so it is booked as a round trip over two or more days. The one-way fare is ${rupees(h.oneWay.sedan)} in a sedan, ${rupees(h.oneWay.suv)} in an SUV and ${rupees(h.oneWay.innova)} in an Innova Crysta, the published per-km rate with the ${OUTSTATION_MIN_KM} km minimum; a round trip is two one-way fares, plus the driver's night allowance at actual.`,
    })),
    { question: `What does the darshan day cover?`, answer: `${r.temples.join(', ')}. ${r.day}` },
    ...(r.bestTime ? [{ question: `When is the best time for ${r.short} darshan?`, answer: `${r.bestTime} ${r.tip}` }] : [{ question: `Anything to plan for at ${r.short}?`, answer: r.tip }]),
    { question: 'Does the driver wait during the darshan?', answer: 'Yes. The car and driver stay with you for the booked hours or the day; waiting at the temple is part of the booking, and the pickup point in the town is agreed when you book.' },
    { question: 'What is included and what is at actual?', answer: 'Fuel, the driver and AC are in every fare on this page. Tolls, parking, state entry taxes and, on a trip with a night away, the driver\'s night allowance are at actual and itemised on the quote. Temple offerings, prasad, pony or helicopter tickets and guide fees are yours.' },
  ];

  const title = tightenTitle(`${r.short} Darshan Cab from ₹${rupees(sedanLocal).replace('₹', '')} | Sedan, SUV`);
  const description = tightenDescription(`Darshan cab for ${r.place}: AC car with driver waiting at every temple, ${rupees(sedanLocal)} for a half-day (4 hr / ${LOCAL_PACKAGE.includedKm} km) or from ${nearest.name} (${nearest.km} km) at the published per-km rate. Call 7668570551.`);
  return { ...r, pageSlug, hubs, nearest, localRows, links, others, intro, faqs, sedanLocal, gallery, galleryTitle, meta: { title, description, keywords: `${r.short.toLowerCase()} darshan cab, ${r.short.toLowerCase()} darshan taxi, cab for ${r.short.toLowerCase()} darshan, ${r.short.toLowerCase()} temple taxi, ${r.short.toLowerCase()} local cab, taxi to ${r.short.toLowerCase()} from ${nearest.name.toLowerCase()}` } };
}

export function buildDarshanMetadata(slug) {
  const d = getDarshanData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  const ogTitle = `${d.name} Darshan Cab — AC Car with Driver | Triveni Cabs™`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: ogTitle, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: ogTitle }] },
    twitter: { card: 'summary_large_image', title: ogTitle, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildDarshanJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const howTo = getHowToSchema({
    name: `How to book a darshan cab for ${d.short}`,
    description: 'Four steps from enquiry to the car at the door.',
    totalTime: 'PT5M',
    steps: [
      { name: 'Share the day', text: `Call 7668570551 or WhatsApp the date, where you start (${d.hubs.map((h) => h.name).join(', ')} or in ${d.short} itself), the group size and the darshan you are booking for.` },
      { name: 'Get the quote', text: `A half-day in the town is the published local package from ${rupees(d.sedanLocal)}; a day from ${d.nearest.name} is the published per-km rate on the distance both ways. Tolls and parking are listed separately.` },
      { name: 'Confirm', text: 'Approve the written quote; the car and driver are assigned and the driver\'s details shared before the day.' },
      { name: 'Darshan', text: 'The car waits at every stop; the driver knows the temple town and the parking.' },
    ],
  });
  const article = getArticleSchema({ slug: d.pageSlug, headline: `${d.name} darshan by cab: the temples, the day and the fares`, description: d.meta.description, image: d.image, datePublished: '2026-12-13', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const place = d.placeSlug ? getCityPlaceSchema(d.placeSlug, { idSlug: d.pageSlug }) : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: `${d.name} Darshan Cab`, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Pilgrimage Tours', item: `${SITE_URL}/religious-tours` },
        { '@type': 'ListItem', position: 3, name: `${d.name} Darshan Cab`, item: url },
      ] },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'Darshan cab', name: `${d.name} Darshan Cab — Triveni Cabs™`, description: d.intro, url,
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: [{ '@type': 'Place', name: d.place }, { '@type': 'State', name: d.state }],
        offers: { '@type': 'AggregateOffer', url, priceCurrency: 'INR', lowPrice: String(d.sedanLocal), highPrice: String(LOCAL_PACKAGE.base.tempo), offerCount: d.localRows.length,
          offers: d.localRows.map((v) => ({ '@type': 'Offer', name: `${v.label}, half-day local package`, priceCurrency: 'INR', price: String(v.base), availability: 'https://schema.org/InStock' })) },
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'ItemList', '@id': `${url}#temples`, name: `What the ${d.short} darshan covers`, itemListElement: d.temples.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article, ...(place ? [place] : []),
    ],
  };
}
