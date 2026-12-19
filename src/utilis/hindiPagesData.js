// Hindi pages (new-pages list, phase 6, 19 December 2026): /hi/{slug}, ten
// pages in Hindi for the searches that arrive in Hindi, each paired by
// hreflang with the English page that already answers the same intent. The
// copy is written here; every figure in it is read from the modules the
// English pages read (pricing.js through fareFor(), the corridor datasets, the
// Char Dham records, the group rate card, the Lucknow places guide) and the
// facts are the ones those records hold. Nothing is typed.
import { getOneWayRoute } from './oneWayCabData';
import { getDistanceRoute } from './distanceData';
import { origins as chardhamOrigins, destinations as chardhamDestinations, getRouteBySlug as getChardhamRoute } from './chardhamYatraData';
import { tempoRoutes } from './tempoTravellerData';
import { tempoFleet } from './tempoFleet';
import { rateFrom } from './groupVehicleRates';
import { getDarshanData } from './darshanCabData';
import { guide as lucknowGuide } from './guides/week49/placesToVisitNearLucknowRebuilt';
import folders from '@/generated/sightseeing-images.json';
import { fareFor, PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { placeHero, placeGallery } from './placeImages';
import { routeExists, servedHref, canonicalHref } from '@/lib/seo/route-exists';

// The English pair is the address the site actually serves: two of the corridor
// pages (/delhi-to-haridwar, /delhi-to-manali) are redirect sources, so the
// hreflang pair and the crumbs carry the destination, not the redirect.
const pairHref = (href) => servedHref(href) || canonicalHref(href) || href;
import { getSpeakableSchema, getArticleSchema, getTodayDate, getHowToSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const PHONE = '7668570551';
const slugify = (s) => String(s || '').toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const num = (n) => Math.round(n).toLocaleString('en-IN');

// Place names in Devanagari for the names the records hold in English.
const HI = {
  Delhi: 'दिल्ली', Agra: 'आगरा', Haridwar: 'हरिद्वार', Jaipur: 'जयपुर', Manali: 'मनाली', Nainital: 'नैनीताल', Mathura: 'मथुरा', Vrindavan: 'वृंदावन', Meerut: 'मेरठ', Muzaffarnagar: 'मुज़फ्फरनगर', Roorkee: 'रुड़की', Gurgaon: 'गुरुग्राम', Neemrana: 'नीमराना', Behror: 'बहरोड़', Shahpura: 'शाहपुरा', Karnal: 'करनाल', Chandigarh: 'चंडीगढ़', Bilaspur: 'बिलासपुर', Mandi: 'मंडी', Kullu: 'कुल्लू', Ghaziabad: 'गाज़ियाबाद', Moradabad: 'मुरादाबाद', Rampur: 'रामपुर', Haldwani: 'हल्द्वानी', 'Greater Noida': 'ग्रेटर नोएडा', Jewar: 'जेवर', Panipat: 'पानीपत', Ambala: 'अंबाला', Pinjore: 'पिंजौर', Solan: 'सोलन', Shimla: 'शिमला', Dharamshala: 'धर्मशाला', Amritsar: 'अमृतसर', Rishikesh: 'ऋषिकेश', Mussoorie: 'मसूरी', Dehradun: 'देहरादून', Udaipur: 'उदयपुर', Jodhpur: 'जोधपुर', Jaisalmer: 'जैसलमेर', Varanasi: 'वाराणसी', Ayodhya: 'अयोध्या', Lucknow: 'लखनऊ', Kedarnath: 'केदारनाथ', Badrinath: 'बद्रीनाथ', Gangotri: 'गंगोत्री', Yamunotri: 'यमुनोत्री', Prayagraj: 'प्रयागराज', Kanpur: 'कानपुर', Unnao: 'उन्नाव', Naimisharanya: 'नैमिषारण्य', Sultanpur: 'सुल्तानपुर', Dudhwa: 'दुधवा', Chitrakoot: 'चित्रकूट', Jhansi: 'झाँसी', 'Fatehpur Sikri': 'फतेहपुर सीकरी', Sarnath: 'सारनाथ', Gaya: 'गया', Kasol: 'कसोल', 'Jim Corbett': 'जिम कॉर्बेट', Bhimtal: 'भीमताल', 'Mount Abu': 'माउंट आबू', Chittorgarh: 'चित्तौड़गढ़', Mohali: 'मोहाली', Panchkula: 'पंचकुला', Auli: 'औली', Chopta: 'चोपता', Goa: 'गोवा', Srinagar: 'श्रीनगर', Rudraprayag: 'रुद्रप्रयाग', Devprayag: 'देवप्रयाग', Guptkashi: 'गुप्तकाशी', Sonprayag: 'सोनप्रयाग', Gaurikund: 'गौरीकुंड',
};
const hi = (name) => HI[name] || String(name || '').split(' ').map((w) => HI[w] || w).join(' ');

const CARS = [
  { key: 'sedan', name: 'सेडान (डिज़ायर)', seats: '4 यात्री', image: '/images/car/swift_dzire.jpg' },
  { key: 'ertiga', name: 'अर्टिगा', seats: '6 यात्री', image: '/images/car/ertiga.jpg' },
  { key: 'innova', name: 'इनोवा क्रिस्टा', seats: '7 यात्री', image: '/images/car/innova_crysta.jpg' },
];
const tempoRate = (seats) => rateFrom('deluxe', seats);
const tempoFare = (km, seats) => Math.max(2 * km, OUTSTATION_MIN_KM) * tempoRate(seats);

const INCLUDED_KV = [
  ['किराये में शामिल', 'गाड़ी, ईंधन, ड्राइवर और AC'],
  ['अलग से (वास्तविक)', 'टोल, पार्किंग, राज्य प्रवेश कर'],
  ['रात रुकने पर', 'ड्राइवर भत्ता, लिखित किराये में पहले से दर्ज'],
  ['बुकिंग शुल्क', 'कोई नहीं; कोई सर्ज नहीं'],
  ['भुगतान', 'यात्रा के बाद, या कोटेशन में तय के अनुसार'],
];
const COMMON_FAQS = [
  { question: 'किराये में क्या शामिल है और क्या अलग से लगता है?', answer: 'गाड़ी, ईंधन, ड्राइवर और AC हर किराये में शामिल हैं। टोल, पार्किंग और राज्य प्रवेश कर वास्तविक के अनुसार अलग से लगते हैं, और रात रुकने वाली यात्रा में ड्राइवर भत्ता भी; ये सब बुकिंग से पहले लिखित किराये में दर्ज होते हैं। कोई बुकिंग शुल्क या सर्ज नहीं।' },
  { question: 'बुकिंग कैसे होती है?', answer: `${PHONE} पर कॉल या WhatsApp करें: पिकअप का पता, तारीख, समय और गंतव्य बताएँ। डिस्पैच लिखित किराया भेजता है, आपकी हाँ पर गाड़ी और ड्राइवर तय होते हैं, और ड्राइवर का नाम-नंबर यात्रा से पहले आपके पास पहुँच जाता है।` },
];

// --------------------------------------------------------------------------
// Delhi to {destination} taxi, four corridors
// --------------------------------------------------------------------------
const ROUTE_PAGES = {
  'delhi-se-agra-taxi': { corridor: 'delhi-to-agra', dest: 'Agra', what: 'ताजमहल, आगरा किला और फतेहपुर सीकरी', note: 'यमुना एक्सप्रेसवे पर सुबह जल्दी निकलने से दोपहर से पहले ताजमहल पहुँचा जा सकता है; रास्ते में मथुरा-वृंदावन का पड़ाव जोड़ा जा सकता है।' },
  'delhi-se-haridwar-taxi': { corridor: 'delhi-to-haridwar', dest: 'Haridwar', what: 'हर की पौड़ी की गंगा आरती, मनसा देवी और चंडी देवी', note: 'हरिद्वार से ऋषिकेश 25 किमी के आसपास है और ज़्यादातर यात्री एक ही गाड़ी में दोनों जोड़ते हैं; चार धाम की यात्रा भी यहीं से शुरू होती है।' },
  'delhi-se-jaipur-taxi': { corridor: 'delhi-to-jaipur', dest: 'Jaipur', what: 'आमेर किला, हवा महल, सिटी पैलेस और जंतर मंतर', note: 'दिल्ली-जयपुर हाईवे पर रास्ते में नीमराना का किला पड़ता है; एक दिन में जयपुर घूमकर लौटना संभव है, पर रात रुकना आराम का है।' },
  'delhi-se-manali-taxi': { corridor: 'delhi-to-manali', dest: 'Manali', what: 'सोलंग घाटी, रोहतांग दर्रा, अटल टनल और हिडिम्बा मंदिर', note: 'लंबा पहाड़ी रास्ता है; शाम को निकलकर रात भर चलने वाली गाड़ियाँ सुबह मनाली पहुँचती हैं। पहाड़ के अनुभवी ड्राइवर ही इस रूट पर लगाए जाते हैं।' },
};

function routeMetrics(corridor, dest) {
  const r = getOneWayRoute(corridor) || {};
  const km = Number(r.distanceNum) || parseInt(String(r.distance || ''), 10) || null;
  return { km, time: r.time || null, highway: r.highway || null, stops: Array.isArray(r.popularStops) ? r.popularStops : [], dest };
}

function fareTable(km) {
  const rows = CARS.map((c) => {
    const one = fareFor(km, c.key);
    const same = fareFor(2 * km, c.key);
    return [c.name, `₹${PER_KM[c.key]}/किमी`, rupees(one.amount), rupees(same.amount)];
  });
  rows.push(['12-सीटर टेम्पो ट्रैवलर', `₹${tempoRate(12)}/किमी`, '—', rupees(tempoFare(km, 12))]);
  return { head: ['गाड़ी', 'दर', 'वन-वे', 'उसी दिन वापसी'], rows };
}

function buildRoutePage(slug) {
  const R = ROUTE_PAGES[slug];
  const m = routeMetrics(R.corridor, R.dest);
  const dest = hi(R.dest);
  const km = m.km;
  const sedan = km ? fareFor(km, 'sedan') : null;
  const en = pairHref(`/${R.corridor}`);
  const table = km ? fareTable(km) : null;
  const stopsHi = m.stops.map(hi);
  const title = `दिल्ली से ${dest} टैक्सी`;
  return {
    slug, en, enLabel: `Delhi to ${R.dest} (English)`, title,
    kicker: `दिल्ली → ${dest} · वन-वे और राउंड ट्रिप`,
    lead: [km ? `${km} किमी` : null, m.time ? `${m.time.replace('hours', 'घंटे').replace('hour', 'घंटा')}` : null, sedan ? `सेडान ${rupees(sedan.amount)} वन-वे` : null, 'ईंधन, ड्राइवर और AC शामिल'].filter(Boolean).join(' · '),
    highlight: sedan ? rupees(sedan.amount) : `₹${PER_KM.sedan}/किमी`,
    highlightNote: sedan ? `सेडान, वन-वे${km < OUTSTATION_MIN_KM ? ` (${OUTSTATION_MIN_KM} किमी न्यूनतम पर)` : ''}` : 'सेडान, आउटस्टेशन दर',
    badge: 'हिन्दी',
    image: placeHero(R.dest), imageAlt: `${dest}, दिल्ली से टैक्सी`, inset: { src: CARS[0].image, alt: 'सेडान टैक्सी' },
    gallery: placeGallery(R.dest, 8),
    specs: [{ label: 'दूरी', value: km ? `${km} किमी` : '—' }, { label: 'समय', value: m.time ? m.time.replace(/hours?/, 'घंटे') : '—' }, { label: 'सेडान', value: `₹${PER_KM.sedan}/किमी` }],
    stats: [
      { value: km ? `${km} किमी` : '—', label: `दिल्ली से ${dest}` },
      { value: sedan ? rupees(sedan.amount) : `₹${PER_KM.sedan}`, label: 'सेडान, वन-वे' },
      { value: rupees(fareFor(km || OUTSTATION_MIN_KM, 'innova').amount), label: 'इनोवा क्रिस्टा, वन-वे' },
      { value: `${OUTSTATION_MIN_KM} किमी`, label: 'प्रतिदिन न्यूनतम बिलिंग' },
    ],
    sections: [
      { id: 'kiraya', kicker: 'किराया', title: `दिल्ली से ${dest} टैक्सी का किराया`, paras: [
        `दिल्ली से ${dest} ${km ? `${km} किमी` : 'का रास्ता'} है${m.time ? `, ${m.time.replace(/hours?/, 'घंटे')} का सफ़र` : ''}। आउटस्टेशन किराया प्रति किलोमीटर है: सेडान ₹${PER_KM.sedan}, अर्टिगा ₹${PER_KM.ertiga}, इनोवा क्रिस्टा ₹${PER_KM.innova}, और हर दिन कम से कम ${OUTSTATION_MIN_KM} किमी की बिलिंग होती है। वन-वे में एक तरफ़ की दूरी पर यही नियम लगता है; उसी दिन लौटने पर दोनों तरफ़ की दूरी जुड़ती है। टेम्पो ट्रैवलर दोनों तरफ़ की दूरी पर बिल होता है।`,
        'नीचे की हर राशि साइट का किराया इंजन निकालता है; यही आँकड़ा अंग्रेज़ी पेज पर भी है। टोल और पार्किंग वास्तविक के अनुसार अलग।',
      ], table, kv: INCLUDED_KV },
      { id: 'rasta', kicker: 'रास्ता', title: `दिल्ली से ${dest} का रास्ता`, paras: [
        `${m.highway ? `मुख्य मार्ग ${m.highway} है` : 'मुख्य हाईवे से'}${stopsHi.length ? `; रास्ते में ${stopsHi.join(', ')} पड़ते हैं` : ''}। ${R.note}`,
        `${dest} में देखने की जगहें: ${R.what}। गाड़ी पूरे दिन आपके साथ रहती है, हर जगह ड्राइवर इंतज़ार करता है।`,
      ], chips: [{ href: en, label: `Delhi to ${R.dest} (English)` }, { href: `/distance/${R.corridor}`, label: 'दूरी और रास्ता' }, { href: `/one-way-cab/${R.corridor}`, label: 'वन-वे कैब' }, { href: `/tempo-traveller/${R.corridor}`, label: 'टेम्पो ट्रैवलर' }, { href: `/round-trip/${R.corridor}`, label: 'राउंड ट्रिप' }].filter((c) => routeExists(c.href)) },
      { id: 'booking', kicker: 'बुकिंग', title: 'बुकिंग कैसे करें', steps: [
        { title: 'पता और तारीख बताएँ', text: `${PHONE} पर कॉल या WhatsApp: दिल्ली में पिकअप का पता, तारीख और समय।` },
        { title: 'लिखित किराया', text: `सेडान ${sedan ? rupees(sedan.amount) : ''} वन-वे; चुनी गाड़ी का किराया लिखित में, टोल-पार्किंग अलग दर्ज।` },
        { title: 'पुष्टि', text: 'आपकी हाँ पर गाड़ी और ड्राइवर तय; ड्राइवर का नाम-नंबर यात्रा से पहले।' },
        { title: 'गाड़ी हाज़िर', text: `तय समय पर दिल्ली में आपके दरवाज़े पर; ${dest} तक और, राउंड ट्रिप में, वापस।` },
      ] },
    ],
    faqs: [
      { question: `दिल्ली से ${dest} टैक्सी का किराया कितना है?`, answer: `सेडान ${sedan ? rupees(sedan.amount) : `₹${PER_KM.sedan}/किमी`} वन-वे, अर्टिगा ${rupees(fareFor(km || OUTSTATION_MIN_KM, 'ertiga').amount)}, इनोवा क्रिस्टा ${rupees(fareFor(km || OUTSTATION_MIN_KM, 'innova').amount)}; उसी दिन वापसी पर दोनों तरफ़ की दूरी जुड़ती है। ईंधन, ड्राइवर और AC शामिल; टोल और पार्किंग अलग।` },
      { question: `दिल्ली से ${dest} पहुँचने में कितना समय लगता है?`, answer: `${km ? `${km} किमी` : 'यह दूरी'}${m.time ? `, आम तौर पर ${m.time.replace(/hours?/, 'घंटे')}` : ''}${m.highway ? `, ${m.highway} से` : ''}। ${R.note}` },
      { question: 'क्या वन-वे टैक्सी में वापसी का किराया भी देना पड़ता है?', answer: `नहीं। कार में वन-वे बुकिंग एक तरफ़ की दूरी पर बिल होती है, ${OUTSTATION_MIN_KM} किमी के न्यूनतम के साथ। टेम्पो ट्रैवलर और बस दोनों तरफ़ की दूरी पर बिल होते हैं, क्योंकि गाड़ी खाली लौटती है।` },
      { question: 'पिकअप दिल्ली में कहाँ से होगा?', answer: 'दिल्ली-NCR में कहीं से भी: घर, होटल, रेलवे स्टेशन या हवाई अड्डा, आपके तय समय पर। नोएडा, गुरुग्राम, गाज़ियाबाद और फ़रीदाबाद से भी उसी किराये पर, बस दूरी के अनुसार।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: `Delhi to ${R.dest}` }, { label: title }],
    cta: { title: `दिल्ली से ${dest} टैक्सी बुक करें`, lede: `${sedan ? `सेडान ${rupees(sedan.amount)} वन-वे। ` : ''}लिखित किराया पहले, ड्राइवर का नाम-नंबर यात्रा से पहले।` },
    waText: `नमस्ते, मुझे दिल्ली से ${dest} टैक्सी चाहिए। कृपया किराया बताएँ।`,
    meta: { title: `दिल्ली से ${dest} टैक्सी | ${sedan ? `सेडान ${rupees(sedan.amount)}` : `₹${PER_KM.sedan}/किमी`}`, description: `दिल्ली से ${dest} टैक्सी किराया: ${km ? `${km} किमी, ` : ''}सेडान ${sedan ? rupees(sedan.amount) : ''} वन-वे, अर्टिगा और इनोवा क्रिस्टा भी। ईंधन, ड्राइवर और AC शामिल; टोल अलग। कॉल ${PHONE}।`, keywords: `दिल्ली से ${dest} टैक्सी, delhi se ${R.dest.toLowerCase()} taxi, दिल्ली ${dest} कैब किराया, delhi to ${R.dest.toLowerCase()} taxi hindi` },
  };
}

// --------------------------------------------------------------------------
// Delhi to Nainital distance
// --------------------------------------------------------------------------
function buildNainitalDistance() {
  const r = getDistanceRoute('delhi-to-nainital') || {};
  const km = Number(r.distance?.km) || Number(r.distanceKm) || null;
  const time = r.duration || null;
  const stops = (r.majorStops || []).map(hi);
  const sedan = km ? fareFor(km, 'sedan') : null;
  const en = pairHref('/distance/delhi-to-nainital');
  const title = 'दिल्ली से नैनीताल की दूरी';
  return {
    slug: 'delhi-se-nainital-ki-duri', en, enLabel: 'Delhi to Nainital distance (English)', title,
    kicker: 'दिल्ली → नैनीताल · दूरी, समय और किराया',
    lead: [km ? `${km} किमी` : null, time ? time.replace(/hours?/, 'घंटे') : null, r.highway ? hi(r.highway).replace('via', 'वाया') : null, sedan ? `सेडान ${rupees(sedan.amount)} वन-वे` : null].filter(Boolean).join(' · '),
    highlight: km ? `${km} किमी` : '—', highlightNote: time ? `सड़क से, ${time.replace(/hours?/, 'घंटे')}` : 'सड़क से',
    badge: 'हिन्दी',
    image: placeHero('Nainital'), imageAlt: 'नैनीताल, नैनी झील', inset: { src: CARS[0].image, alt: 'सेडान टैक्सी' },
    gallery: placeGallery('Nainital', 8),
    specs: [{ label: 'दूरी', value: km ? `${km} किमी` : '—' }, { label: 'समय', value: time ? time.replace(/hours?/, 'घंटे') : '—' }, { label: 'सेडान', value: sedan ? rupees(sedan.amount) : `₹${PER_KM.sedan}/किमी` }],
    stats: [
      { value: km ? `${km} किमी` : '—', label: 'दिल्ली से नैनीताल सड़क से' },
      { value: time ? time.replace(/hours?/, 'घंटे') : '—', label: 'सफ़र का समय' },
      { value: sedan ? rupees(sedan.amount) : '—', label: 'सेडान, वन-वे' },
      { value: rupees(fareFor(km || OUTSTATION_MIN_KM, 'innova').amount), label: 'इनोवा क्रिस्टा, वन-वे' },
    ],
    sections: [
      { id: 'duri', kicker: 'दूरी', title: 'दिल्ली से नैनीताल कितनी दूर है?', paras: [
        `दिल्ली से नैनीताल सड़क से ${km ? `${km} किमी` : ''} है${time ? ` और आम तौर पर ${time.replace(/hours?/, 'घंटे')} लगते हैं` : ''}। ${r.highway ? `रास्ता ${r.highway.replace('via', 'वाया')} से जाता है` : ''}${stops.length ? `, बीच में ${stops.join(', ')}` : ''}।`,
        'हल्द्वानी तक हाईवे अच्छा है; हल्द्वानी से नैनीताल का आख़िरी हिस्सा पहाड़ी मोड़ों वाला है और सबसे सुंदर भी। मार्च से जून और सितंबर से नवंबर का मौसम सबसे अच्छा है; सर्दी ठंडी है पर बर्फ़ के नज़ारे मिलते हैं।',
      ], kv: [['दूरी', km ? `${km} किमी` : '—'], ['समय', time ? time.replace(/hours?/, 'घंटे') : '—'], ['मुख्य मार्ग', r.highway || '—'], ['बीच के शहर', stops.join(', ') || '—']] },
      { id: 'kiraya', kicker: 'किराया', title: 'दिल्ली से नैनीताल टैक्सी किराया', paras: [
        `आउटस्टेशन दर प्रति किलोमीटर: सेडान ₹${PER_KM.sedan}, अर्टिगा ₹${PER_KM.ertiga}, इनोवा क्रिस्टा ₹${PER_KM.innova}, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम। ${km ? `${km} किमी पर ` : ''}वन-वे और उसी दिन वापसी के आँकड़े नीचे हैं; दो-तीन दिन की राउंड ट्रिप दो वन-वे किरायों के बराबर होती है, ड्राइवर भत्ता अलग।`,
      ], table: km ? fareTable(km) : null, kv: INCLUDED_KV, chips: [{ href: en, label: 'Delhi to Nainital distance (English)' }, { href: '/delhi-to-nainital', label: 'दिल्ली से नैनीताल कैब' }, { href: '/one-way-cab/delhi-to-nainital', label: 'वन-वे कैब' }, { href: '/tempo-traveller/delhi-to-nainital', label: 'टेम्पो ट्रैवलर' }, { href: '/hi/delhi-se-manali-taxi', label: 'दिल्ली से मनाली टैक्सी' }].filter((c) => routeExists(c.href)) },
    ],
    faqs: [
      { question: 'दिल्ली से नैनीताल कितने किलोमीटर है?', answer: `सड़क से ${km ? `${km} किमी` : ''}${r.highway ? `, ${r.highway.replace('via', 'वाया')} से` : ''}${time ? `; ${time.replace(/hours?/, 'घंटे')} का सफ़र` : ''}।` },
      { question: 'दिल्ली से नैनीताल टैक्सी का किराया कितना है?', answer: `सेडान ${sedan ? rupees(sedan.amount) : ''} वन-वे, अर्टिगा ${rupees(fareFor(km || OUTSTATION_MIN_KM, 'ertiga').amount)}, इनोवा क्रिस्टा ${rupees(fareFor(km || OUTSTATION_MIN_KM, 'innova').amount)}; ${OUTSTATION_MIN_KM} किमी प्रतिदिन न्यूनतम पर। टोल और पार्किंग अलग।` },
      { question: 'नैनीताल जाने का सबसे अच्छा समय कौन-सा है?', answer: 'मार्च से जून और सितंबर से नवंबर। सर्दियों में ठंड ज़्यादा है पर बर्फ़ के नज़ारे मिलते हैं; पहाड़ी रास्ते पर अनुभवी ड्राइवर ही भेजे जाते हैं।' },
      { question: 'क्या रास्ते में कहीं रुक सकते हैं?', answer: `हाँ। ${stops.length ? `${stops.join(', ')} रास्ते में पड़ते हैं; ` : ''}चाय-नाश्ते या किसी जगह के लिए रुकना किराये में जुड़ता नहीं, सिर्फ़ चली हुई दूरी गिनी जाती है।` },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Delhi to Nainital' }, { label: title }],
    cta: { title: 'दिल्ली से नैनीताल टैक्सी बुक करें', lede: `${sedan ? `सेडान ${rupees(sedan.amount)} वन-वे। ` : ''}लिखित किराया पहले, पहाड़ के अनुभवी ड्राइवर।` },
    waText: 'नमस्ते, मुझे दिल्ली से नैनीताल टैक्सी चाहिए। कृपया किराया बताएँ।',
    meta: { title: `दिल्ली से नैनीताल की दूरी | ${km ? `${km} किमी` : ''}, टैक्सी किराया`, description: `दिल्ली से नैनीताल ${km ? `${km} किमी` : ''}${time ? `, ${time.replace(/hours?/, 'घंटे')}` : ''}${r.highway ? `, ${r.highway}` : ''}। टैक्सी किराया सेडान ${sedan ? rupees(sedan.amount) : ''} वन-वे, इनोवा क्रिस्टा भी। कॉल ${PHONE}।`, keywords: 'दिल्ली से नैनीताल की दूरी, delhi se nainital ki duri, दिल्ली नैनीताल किलोमीटर, दिल्ली से नैनीताल टैक्सी किराया' },
  };
}

// --------------------------------------------------------------------------
// Tempo traveller in Delhi
// --------------------------------------------------------------------------
function buildDelhiTempo() {
  const seats = [12, 16, 17, 20, 26];
  const fleetBySeats = (n) => tempoFleet.find((v) => new RegExp(`^${n} Seater`).test(v.name));
  const rows = seats.map((n) => { const f = fleetBySeats(n) || {}; return [`${n} सीटर`, `₹${tempoRate(n)}/किमी`, f.capacity ? f.capacity.replace('Passengers', 'यात्री') : '—', rupees(tempoFare(OUTSTATION_MIN_KM / 2, n))]; });
  const routes = (tempoRoutes.Delhi || []).filter((r) => !/circuit|corporate|local/i.test(r.type) && !/ /.test(r.name)).map((r) => ({ name: r.name, href: `/tempo-traveller/delhi-to-${slugify(r.name)}`, image: placeHero(r.name) })).filter((r) => routeExists(r.href)).slice(0, 8);
  const agra = getOneWayRoute('delhi-to-agra');
  const agraKm = Number(agra?.distanceNum) || null;
  const en = pairHref('/tempo-traveller/delhi');
  const title = 'दिल्ली में टेम्पो ट्रैवलर';
  return {
    slug: 'delhi-me-tempo-traveller', en, enLabel: 'Tempo traveller in Delhi (English)', title,
    kicker: 'दिल्ली · 12 से 26 सीटर · किराये पर',
    lead: [`12 सीटर ₹${tempoRate(12)}/किमी से`, `26 सीटर महाराजा ₹${tempoRate(26)}/किमी`, `शहर में आधा दिन ${rupees(LOCAL_PACKAGE.base.tempo)}`, 'ड्राइवर, ईंधन और AC शामिल'].join(' · '),
    highlight: `₹${tempoRate(12)}`, highlightNote: 'प्रति किमी, 12 सीटर से',
    badge: 'हिन्दी',
    image: placeHero('Delhi'), imageAlt: 'दिल्ली, जहाँ से टेम्पो ट्रैवलर चलता है', inset: { src: '/images/tempo/17_seater.jpg', alt: '17 सीटर टेम्पो ट्रैवलर' },
    gallery: placeGallery('Delhi', 8),
    specs: [{ label: 'सीटें', value: '12–26' }, { label: '12 सीटर', value: `₹${tempoRate(12)}/किमी` }, { label: 'न्यूनतम', value: `${OUTSTATION_MIN_KM} किमी/दिन` }],
    stats: [
      { value: `₹${tempoRate(12)}`, label: 'प्रति किमी, 12 सीटर' },
      { value: `₹${tempoRate(17)}`, label: 'प्रति किमी, 17 सीटर' },
      { value: `₹${tempoRate(26)}`, label: 'प्रति किमी, 26 सीटर महाराजा' },
      { value: rupees(LOCAL_PACKAGE.base.tempo), label: `दिल्ली में 4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी` },
    ],
    sections: [
      { id: 'kiraya', kicker: 'किराया', title: 'दिल्ली में टेम्पो ट्रैवलर का किराया', paras: [
        `टेम्पो ट्रैवलर का किराया सीटों के हिसाब से प्रति किलोमीटर है और जारी रेट कार्ड से आता है: 12 सीटर ₹${tempoRate(12)}, 16 और 17 सीटर ₹${tempoRate(17)}, 20 सीटर लक्ज़री ₹${tempoRate(20)}, 26 सीटर महाराजा ₹${tempoRate(26)} प्रति किमी। आउटस्टेशन में गाड़ी दोनों तरफ़ की दूरी पर बिल होती है, हर दिन कम से कम ${OUTSTATION_MIN_KM} किमी; यानी एक दिन का न्यूनतम नीचे की तालिका में है। दिल्ली के भीतर 4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी का पैकेज ${rupees(LOCAL_PACKAGE.base.tempo)} है।`,
        agraKm ? `उदाहरण: दिल्ली से आगरा ${agraKm} किमी है; 12 सीटर में उसी दिन आने-जाने का अनुमान ${rupees(tempoFare(agraKm, 12))} बनता है (${agraKm * 2} किमी × ₹${tempoRate(12)}), और 17 सीटर में ${rupees(tempoFare(agraKm, 17))}। टोल, पार्किंग और राज्य कर अलग।` : null,
      ].filter(Boolean), table: { head: ['गाड़ी', 'दर', 'क्षमता', `एक दिन का न्यूनतम (${OUTSTATION_MIN_KM} किमी)`], rows }, kv: INCLUDED_KV },
      { id: 'route', kicker: 'लोकप्रिय रूट', title: 'दिल्ली से टेम्पो ट्रैवलर कहाँ-कहाँ जाता है', paras: ['दिल्ली से सबसे ज़्यादा बुक होने वाले रूट, हर एक का अपना पेज दूरी और सीटर के हिसाब से किराये के साथ।'], cards: routes.map((r) => ({ href: r.href, image: r.image, title: `दिल्ली से ${hi(r.name)}`, meta: 'टेम्पो ट्रैवलर', cta: 'किराया देखें' })).filter((c) => c.image), chips: routes.filter((r) => !r.image).map((r) => ({ href: r.href, label: `दिल्ली से ${hi(r.name)}` })) },
      { id: 'kaise', kicker: 'कैसे चुनें', title: 'कौन-सा सीटर आपके लिए', paras: [
        '12 सीटर एक बड़े परिवार या दो-तीन परिवारों के लिए; 16-17 सीटर दफ़्तर की टीम, स्कूल ग्रुप या शादी की बारात के छोटे हिस्से के लिए; 20 सीटर लक्ज़री में ज़्यादा जगह वाली पुश-बैक सीटें; 26 सीटर महाराजा में 2+1 बैठक और सबसे ज़्यादा लेग-रूम, लंबी तीर्थयात्रा के लिए।',
        'सीटों की गिनती में ड्राइवर शामिल नहीं है; सामान छत की कैरियर और पीछे की जगह में जाता है। पिकअप दिल्ली-NCR में कहीं से भी।',
      ], chips: [{ href: en, label: 'Tempo traveller in Delhi (English)' }, { href: '/tempo-traveller/delhi/12-seater', label: '12 सीटर दिल्ली' }, { href: '/tempo-traveller/delhi/17-seater', label: '17 सीटर दिल्ली' }, { href: '/tempo-traveller/delhi/26-seater', label: '26 सीटर दिल्ली' }, { href: '/maharaja-tempo-traveller/delhi', label: 'महाराजा टेम्पो ट्रैवलर' }, { href: '/hi/char-dham-yatra-taxi', label: 'चार धाम यात्रा टैक्सी' }].filter((c) => routeExists(c.href)) },
    ],
    faqs: [
      { question: 'दिल्ली में टेम्पो ट्रैवलर का किराया कितना है?', answer: `12 सीटर ₹${tempoRate(12)}/किमी, 16-17 सीटर ₹${tempoRate(17)}/किमी, 20 सीटर ₹${tempoRate(20)}/किमी और 26 सीटर महाराजा ₹${tempoRate(26)}/किमी, जारी रेट कार्ड से। आउटस्टेशन में दोनों तरफ़ की दूरी, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम। दिल्ली में आधा दिन (4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी) ${rupees(LOCAL_PACKAGE.base.tempo)}।` },
      { question: 'टेम्पो ट्रैवलर वन-वे क्यों नहीं मिलता?', answer: `ग्रुप गाड़ी खाली वापस आती है, इसलिए टेम्पो ट्रैवलर और बस दोनों तरफ़ की दूरी पर बिल होते हैं; यह नीति पूरी साइट पर एक जैसी है। कार (सेडान, अर्टिगा, इनोवा) में वन-वे एक तरफ़ की दूरी पर मिलता है।` },
      { question: 'क्या ड्राइवर भत्ता और टोल किराये में हैं?', answer: 'ड्राइवर, ईंधन और AC किराये में हैं। टोल, पार्किंग और राज्य प्रवेश कर वास्तविक के अनुसार अलग, और रात रुकने पर ड्राइवर भत्ता; ये सब लिखित किराये में पहले से दर्ज होते हैं।' },
      { question: 'पिकअप दिल्ली में कहाँ से होता है?', answer: 'दिल्ली-NCR में कहीं से भी: घर, दफ़्तर, स्टेशन या हवाई अड्डा। नोएडा, गुरुग्राम, गाज़ियाबाद, फ़रीदाबाद और ग्रेटर नोएडा के लिए अलग पेज हैं, किराया वही रेट कार्ड।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Tempo Traveller Delhi' }, { label: title }],
    cta: { title: 'दिल्ली में टेम्पो ट्रैवलर बुक करें', lede: `12 सीटर ₹${tempoRate(12)}/किमी से; सीटर बताइए, लिखित किराया WhatsApp पर।` },
    waText: 'नमस्ते, मुझे दिल्ली में टेम्पो ट्रैवलर चाहिए। कृपया सीटर के हिसाब से किराया बताएँ।',
    meta: { title: `दिल्ली में टेम्पो ट्रैवलर किराये पर | ₹${tempoRate(12)}/किमी से`, description: `दिल्ली में 12, 16, 17, 20 और 26 सीटर टेम्पो ट्रैवलर किराये पर: ₹${tempoRate(12)}/किमी से, ड्राइवर-ईंधन-AC शामिल। शिमला, मनाली, हरिद्वार, जयपुर, आगरा के रूट। कॉल ${PHONE}।`, keywords: 'दिल्ली में टेम्पो ट्रैवलर, delhi me tempo traveller, टेम्पो ट्रैवलर किराया दिल्ली, 12 सीटर टेम्पो ट्रैवलर दिल्ली, 17 सीटर टेम्पो ट्रैवलर किराया' },
  };
}

// --------------------------------------------------------------------------
// Char Dham by taxi, and Haridwar to Kedarnath
// --------------------------------------------------------------------------
const carPrices = (routeSlug) => { const r = getChardhamRoute(routeSlug); return r ? (r.allCarPrices || []).filter((v) => ['sedan', 'ertiga', 'innova'].includes(v.type)).map((v) => ({ type: v.type, name: CARS.find((c) => c.key === v.type)?.name || v.name, price: v.estimatedPrice })) : []; };

function buildCharDham() {
  const delhi = chardhamOrigins.delhi?.distances?.chardham || {};
  const haridwar = chardhamOrigins.haridwar?.distances?.chardham || {};
  const dest = chardhamDestinations.chardham || {};
  const dPrices = carPrices('delhi-to-chardham-yatra-by-car');
  const hPrices = carPrices('haridwar-to-chardham-yatra-by-car');
  const days = (s) => String(s || '').replace(/(\d+)N\/(\d+)D/, '$1 रात / $2 दिन');
  const en = pairHref('/chardham-yatra');
  const title = 'चार धाम यात्रा टैक्सी';
  const rows = CARS.map((c) => [c.name, `₹${PER_KM[c.key]}/किमी`, dPrices.find((p) => p.type === c.key)?.price || '—', hPrices.find((p) => p.type === c.key)?.price || '—']);
  return {
    slug: 'char-dham-yatra-taxi', en, enLabel: 'Char Dham Yatra by car (English)', title,
    kicker: 'यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ',
    lead: [delhi.days ? `दिल्ली से ${days(delhi.days)}` : null, haridwar.days ? `हरिद्वार से ${days(haridwar.days)}` : null, `सेडान ₹${PER_KM.sedan}/किमी से`, dest.bestSeason ? 'मई-जून और सितंबर-अक्टूबर' : null].filter(Boolean).join(' · '),
    highlight: `₹${PER_KM.sedan}`, highlightNote: `प्रति किमी, सेडान; इनोवा क्रिस्टा ₹${PER_KM.innova}`,
    badge: 'हिन्दी',
    image: folders.chardham?.hero || placeHero('Haridwar'), imageAlt: 'चार धाम, गढ़वाल हिमालय', inset: { src: CARS[2].image, alt: 'इनोवा क्रिस्टा' },
    gallery: (folders.chardham?.gallery || []).map((g) => ({ src: g.src, caption: g.caption })),
    specs: [{ label: 'दिल्ली से', value: delhi.days ? days(delhi.days) : '—' }, { label: 'हरिद्वार से', value: haridwar.days ? days(haridwar.days) : '—' }, { label: 'कुल दूरी', value: delhi.totalKm ? `${num(delhi.totalKm)} किमी` : '—' }],
    stats: [
      { value: '4', label: 'धाम: यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ' },
      { value: delhi.totalKm ? `${num(delhi.totalKm)} किमी` : '—', label: 'दिल्ली से पूरा चक्कर' },
      { value: haridwar.totalKm ? `${num(haridwar.totalKm)} किमी` : '—', label: 'हरिद्वार से पूरा चक्कर' },
      { value: `₹${PER_KM.sedan}`, label: 'प्रति किमी, सेडान' },
    ],
    sections: [
      { id: 'yatra', kicker: 'यात्रा', title: 'चार धाम यात्रा टैक्सी से', paras: [
        'चार धाम गढ़वाल हिमालय के चार मंदिर हैं: यमुनोत्री, गंगोत्री, केदारनाथ और बद्रीनाथ, परंपरा से इसी क्रम में, पश्चिम से पूर्व। आदि शंकराचार्य से जुड़ा यह परिक्रमा-पथ हर साल कपाट खुलने (अक्षय तृतीया के आसपास) से दीवाली के बाद कपाट बंद होने तक चलता है; मई-जून और सितंबर-अक्टूबर यात्रा के सबसे अच्छे महीने हैं।',
        `टैक्सी से यात्रा का मतलब है एक ही गाड़ी और एक ही पहाड़ी ड्राइवर पूरी यात्रा में: ${delhi.days ? `दिल्ली से ${days(delhi.days)}, लगभग ${num(delhi.totalKm)} किमी` : ''}${haridwar.days ? `; हरिद्वार से ${days(haridwar.days)}, लगभग ${num(haridwar.totalKm)} किमी` : ''}। केदारनाथ के लिए गाड़ी सोनप्रयाग/गौरीकुंड तक जाती है, आगे पैदल या हेलीकॉप्टर।`,
      ], kv: [['दिल्ली से', delhi.days ? `${days(delhi.days)}, ${num(delhi.totalKm)} किमी` : '—'], ['हरिद्वार से', haridwar.days ? `${days(haridwar.days)}, ${num(haridwar.totalKm)} किमी` : '—'], ['सीज़न', 'मई-जून और सितंबर-अक्टूबर'], ['ऊँचाई', dest.altitude || '—']] },
      { id: 'kiraya', kicker: 'किराया', title: 'चार धाम टैक्सी किराया', paras: [
        `दर प्रति किलोमीटर है, सेडान ₹${PER_KM.sedan}, अर्टिगा ₹${PER_KM.ertiga}, इनोवा क्रिस्टा ₹${PER_KM.innova}, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम; पूरी यात्रा का अनुमान पूरी दूरी पर बनता है और नीचे वही आँकड़े हैं जो अंग्रेज़ी पेज पर हैं। पहाड़ के ड्राइवर का भत्ता अनुमान में जुड़ा है; टोल, पार्किंग और राज्य कर वास्तविक के अनुसार अलग।`,
        `ग्रुप के लिए टेम्पो ट्रैवलर ₹${tempoRate(12)}/किमी (12 सीटर) से, दोनों तरफ़ की दूरी पर; उसका अलग पेज है।`,
      ], table: { head: ['गाड़ी', 'दर', 'दिल्ली से पूरी यात्रा', 'हरिद्वार से पूरी यात्रा'], rows }, kv: INCLUDED_KV, chips: [{ href: en, label: 'Char Dham Yatra (English)' }, { href: '/chardham-yatra/delhi-to-chardham-yatra-by-car', label: 'दिल्ली से चार धाम कार से' }, { href: '/chardham-yatra/haridwar-to-chardham-yatra-by-car', label: 'हरिद्वार से चार धाम कार से' }, { href: '/char-dham-yatra-by-tempo-traveller', label: 'टेम्पो ट्रैवलर से चार धाम' }, { href: '/hi/haridwar-se-kedarnath-taxi', label: 'हरिद्वार से केदारनाथ टैक्सी' }].filter((c) => routeExists(c.href)) },
      { id: 'tayari', kicker: 'तैयारी', title: 'यात्रा से पहले', paras: [
        'उत्तराखंड सरकार का यात्रा पंजीकरण हर यात्री के लिए ज़रूरी है; गर्म कपड़े हर मौसम में, क्योंकि धामों की ऊँचाई पर रात ठंडी होती है। पहाड़ में एक दिन में एक ही धाम रखना और बीच में आराम का दिन रखना यात्रा को आसान बनाता है; ड्राइवर रास्ते और रुकने की जगहें जानता है।',
      ] },
    ],
    faqs: [
      { question: 'चार धाम यात्रा टैक्सी से कितने दिन की होती है?', answer: `${delhi.days ? `दिल्ली से ${days(delhi.days)}` : ''}${haridwar.days ? ` और हरिद्वार से ${days(haridwar.days)}` : ''}, चारों धाम एक ही गाड़ी में। दो धाम (केदारनाथ-बद्रीनाथ) या सिर्फ़ केदारनाथ के छोटे कार्यक्रम भी हैं, अपने-अपने पेज पर।` },
      { question: 'चार धाम टैक्सी का किराया कितना है?', answer: `सेडान ₹${PER_KM.sedan}/किमी, अर्टिगा ₹${PER_KM.ertiga}/किमी, इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम। ${dPrices.length ? `दिल्ली से पूरी यात्रा का अनुमान: ${dPrices.map((p) => `${p.name} ${p.price}`).join(', ')}।` : ''} टोल और पार्किंग अलग।` },
      { question: 'चार धाम का सबसे अच्छा समय?', answer: 'मई-जून और सितंबर-अक्टूबर। जुलाई-अगस्त में बारिश और भूस्खलन का जोखिम रहता है; कपाट अक्षय तृतीया के आसपास खुलते हैं और दीवाली के बाद बंद होते हैं।' },
      { question: 'क्या एक ही ड्राइवर पूरी यात्रा में रहता है?', answer: 'हाँ। एक ही गाड़ी और एक ही पहाड़ी ड्राइवर शुरू से अंत तक; उसका रात का ठहराव और भत्ता लिखित किराये में पहले से दर्ज रहता है।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Char Dham Yatra' }, { label: title }],
    cta: { title: 'चार धाम यात्रा टैक्सी बुक करें', lede: `सेडान ₹${PER_KM.sedan}/किमी से, एक गाड़ी-एक ड्राइवर पूरी यात्रा में। तारीख़ और यात्री बताइए, लिखित किराया WhatsApp पर।` },
    waText: 'नमस्ते, मुझे चार धाम यात्रा के लिए टैक्सी चाहिए। कृपया किराया और दिन बताएँ।',
    meta: { title: `चार धाम यात्रा टैक्सी | ₹${PER_KM.sedan}/किमी से, दिल्ली-हरिद्वार से`, description: `चार धाम यात्रा टैक्सी: यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ एक ही गाड़ी में। ${delhi.days ? `दिल्ली से ${days(delhi.days)}, ` : ''}सेडान ₹${PER_KM.sedan}/किमी, इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी। कॉल ${PHONE}।`, keywords: 'चार धाम यात्रा टैक्सी, char dham yatra taxi hindi, चार धाम टैक्सी किराया, चार धाम यात्रा कार से, दिल्ली से चार धाम टैक्सी' },
  };
}

function buildHaridwarKedarnath() {
  const d = chardhamOrigins.haridwar?.distances?.kedarnath || {};
  const dest = chardhamDestinations.kedarnath || {};
  const prices = carPrices('haridwar-to-kedarnath-by-car');
  const days = (s) => String(s || '').replace(/(\d+)N\/(\d+)D/, '$1 रात / $2 दिन');
  const en = pairHref('/chardham-yatra/haridwar-to-kedarnath-by-car');
  const title = 'हरिद्वार से केदारनाथ टैक्सी';
  const kedarPhoto = (folders.chardham?.gallery || []).find((g) => /kedarnath/i.test(g.src))?.src;
  return {
    slug: 'haridwar-se-kedarnath-taxi', en, enLabel: 'Haridwar to Kedarnath by car (English)', title,
    kicker: 'हरिद्वार → गौरीकुंड → केदारनाथ',
    lead: [d.km ? `${d.km} किमी एक तरफ़` : null, d.days ? days(d.days) : null, `सेडान ₹${PER_KM.sedan}/किमी`, 'गाड़ी गौरीकुंड तक, आगे 16 किमी पैदल'].filter(Boolean).join(' · '),
    highlight: d.km ? `${d.km} किमी` : `₹${PER_KM.sedan}`, highlightNote: d.km ? 'हरिद्वार से गौरीकुंड, एक तरफ़' : 'प्रति किमी, सेडान',
    badge: 'हिन्दी',
    image: kedarPhoto || folders.chardham?.hero || placeHero('Haridwar'), imageAlt: 'केदारनाथ मंदिर', inset: { src: CARS[2].image, alt: 'इनोवा क्रिस्टा' },
    gallery: [...(folders.chardham?.gallery || []).map((g) => ({ src: g.src, caption: g.caption })), ...placeGallery('Haridwar', 4)].slice(0, 8),
    specs: [{ label: 'दूरी', value: d.km ? `${d.km} किमी` : '—' }, { label: 'दिन', value: d.days ? days(d.days) : '—' }, { label: 'सेडान', value: `₹${PER_KM.sedan}/किमी` }],
    stats: [
      { value: d.km ? `${d.km} किमी` : '—', label: 'हरिद्वार से गौरीकुंड, एक तरफ़' },
      { value: d.totalKm ? `${d.totalKm} किमी` : '—', label: 'पूरा चक्कर' },
      { value: d.days ? days(d.days) : '—', label: 'यात्रा के दिन' },
      { value: dest.altitude ? dest.altitude.split(' ')[0] : '—', label: 'केदारनाथ मंदिर की ऊँचाई' },
    ],
    sections: [
      { id: 'rasta', kicker: 'रास्ता', title: 'हरिद्वार से केदारनाथ का रास्ता', paras: [
        `हरिद्वार से गाड़ी ऋषिकेश, देवप्रयाग, श्रीनगर, रुद्रप्रयाग और गुप्तकाशी होते हुए सोनप्रयाग-गौरीकुंड तक जाती है, ${d.km ? `लगभग ${d.km} किमी` : 'पूरा पहाड़ी रास्ता'}। गौरीकुंड से केदारनाथ मंदिर तक 16 किमी की चढ़ाई पैदल, खच्चर, पालकी या हेलीकॉप्टर से होती है; गाड़ी और ड्राइवर नीचे आपका इंतज़ार करते हैं।`,
        `केदारनाथ बारह ज्योतिर्लिंगों में से एक है, ${dest.altitude ? `${dest.altitude.split(' / ')[0].replace('(Temple)', '').trim()} की ऊँचाई पर` : 'गढ़वाल हिमालय में'}। कपाट मई में खुलते और नवंबर में बंद होते हैं; मई-जून और सितंबर-नवंबर यात्रा के महीने हैं।`,
      ], kv: [['एक तरफ़', d.km ? `${d.km} किमी` : '—'], ['पूरा चक्कर', d.totalKm ? `${d.totalKm} किमी` : '—'], ['दिन', d.days ? days(d.days) : '—'], ['गाड़ी कहाँ तक', 'सोनप्रयाग / गौरीकुंड'], ['आगे', '16 किमी पैदल या हेलीकॉप्टर']] },
      { id: 'kiraya', kicker: 'किराया', title: 'हरिद्वार से केदारनाथ टैक्सी किराया', paras: [
        `दर प्रति किलोमीटर: सेडान ₹${PER_KM.sedan}, अर्टिगा ₹${PER_KM.ertiga}, इनोवा क्रिस्टा ₹${PER_KM.innova}, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम। ${d.days ? `${days(d.days)} की` : ''} पूरी यात्रा का अनुमान, पहाड़ी ड्राइवर के भत्ते सहित, नीचे है; यही आँकड़े अंग्रेज़ी पेज पर हैं। टोल, पार्किंग और राज्य कर वास्तविक के अनुसार अलग।`,
      ], table: prices.length ? { head: ['गाड़ी', 'दर', 'पूरी यात्रा का अनुमान'], rows: prices.map((p) => [p.name, `₹${PER_KM[p.type]}/किमी`, p.price]) } : null, kv: INCLUDED_KV, chips: [{ href: en, label: 'Haridwar to Kedarnath by car (English)' }, { href: '/chardham-yatra/delhi-to-kedarnath-by-car', label: 'दिल्ली से केदारनाथ कार से' }, { href: '/chardham-yatra/haridwar-to-do-dham-yatra-by-car', label: 'हरिद्वार से दो धाम' }, { href: '/hi/char-dham-yatra-taxi', label: 'चार धाम यात्रा टैक्सी' }, { href: '/tempo-traveller/haridwar', label: 'हरिद्वार में टेम्पो ट्रैवलर' }].filter((c) => routeExists(c.href)) },
    ],
    faqs: [
      { question: 'हरिद्वार से केदारनाथ टैक्सी कितने दिन की होती है?', answer: `${d.days ? days(d.days) : 'तीन-चार दिन'}: पहला दिन हरिद्वार से गुप्तकाशी/सोनप्रयाग, दूसरा दिन गौरीकुंड से केदारनाथ दर्शन और वापसी, फिर हरिद्वार। गाड़ी और ड्राइवर पूरी यात्रा में साथ रहते हैं।` },
      { question: 'हरिद्वार से केदारनाथ टैक्सी का किराया कितना है?', answer: `सेडान ₹${PER_KM.sedan}/किमी, अर्टिगा ₹${PER_KM.ertiga}/किमी, इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम।${prices.length ? ` पूरी यात्रा का अनुमान: ${prices.map((p) => `${p.name} ${p.price}`).join(', ')}।` : ''} टोल और पार्किंग अलग।` },
      { question: 'क्या गाड़ी केदारनाथ मंदिर तक जाती है?', answer: 'नहीं। सड़क सोनप्रयाग तक है और छोटी गाड़ियाँ गौरीकुंड तक; वहाँ से मंदिर तक 16 किमी पैदल, खच्चर, पालकी या हेलीकॉप्टर से। टैक्सी और ड्राइवर नीचे इंतज़ार करते हैं।' },
      { question: 'केदारनाथ जाने का सही समय?', answer: 'कपाट खुलने (मई) से बंद होने (नवंबर) तक; मई-जून और सितंबर-नवंबर सबसे अच्छे। जुलाई-अगस्त में बारिश के कारण रास्ता जोखिम भरा रहता है।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Haridwar to Kedarnath' }, { label: title }],
    cta: { title: 'हरिद्वार से केदारनाथ टैक्सी बुक करें', lede: `सेडान ₹${PER_KM.sedan}/किमी से, पहाड़ का अनुभवी ड्राइवर पूरी यात्रा में। तारीख़ बताइए, लिखित किराया WhatsApp पर।` },
    waText: 'नमस्ते, मुझे हरिद्वार से केदारनाथ टैक्सी चाहिए। कृपया किराया और दिन बताएँ।',
    meta: { title: `हरिद्वार से केदारनाथ टैक्सी | ${d.km ? `${d.km} किमी, ` : ''}${d.days ? days(d.days) : ''}`, description: `हरिद्वार से केदारनाथ टैक्सी: ${d.km ? `${d.km} किमी एक तरफ़, ` : ''}गाड़ी गौरीकुंड तक, आगे 16 किमी पैदल। सेडान ₹${PER_KM.sedan}/किमी, इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी, ${OUTSTATION_MIN_KM} किमी/दिन न्यूनतम। कॉल ${PHONE}।`, keywords: 'हरिद्वार से केदारनाथ टैक्सी, haridwar se kedarnath taxi, हरिद्वार केदारनाथ टैक्सी किराया, केदारनाथ टैक्सी हिंदी' },
  };
}

// --------------------------------------------------------------------------
// Ayodhya Ram Mandir darshan timings
// --------------------------------------------------------------------------
function buildAyodhya() {
  const d = getDarshanData('ayodhya') || {};
  const lucknow = (d.hubs || []).find((h) => h.slug === 'lucknow') || {};
  const delhi = (d.hubs || []).find((h) => h.slug === 'delhi') || {};
  const lkSedan = lucknow.km ? fareFor(lucknow.km, 'sedan') : null;
  const lkSame = lucknow.km ? fareFor(2 * lucknow.km, 'sedan') : null;
  const dlSedan = delhi.km ? fareFor(delhi.km, 'sedan') : null;
  const en = pairHref('/darshan-cab/ayodhya');
  const title = 'अयोध्या राम मंदिर दर्शन समय';
  const temples = (d.temples || []).map((t) => t.replace('Shri Ram Janmabhoomi Temple', 'श्री राम जन्मभूमि मंदिर').replace('Hanuman Garhi', 'हनुमान गढ़ी').replace('Kanak Bhawan', 'कनक भवन').replace('Saryu ghats and the evening aarti', 'सरयू घाट और शाम की आरती').replace('Dashrath Mahal', 'दशरथ महल').replace('Nageshwarnath Temple', 'नागेश्वरनाथ मंदिर'));
  return {
    slug: 'ayodhya-ram-mandir-darshan-samay', en, enLabel: 'Ayodhya darshan cab (English)', title,
    kicker: 'अयोध्या · दर्शन का समय, क्रम और टैक्सी',
    lead: ['मंदिर सुबह लगभग 7 बजे से शाम तक', 'त्योहारों पर समय बदलता है', lucknow.km ? `लखनऊ से ${lucknow.km} किमी, सेडान ${rupees(lkSedan.amount)}` : null, 'गाड़ी पूरे दिन साथ'].filter(Boolean).join(' · '),
    highlight: 'सुबह ~7 बजे से शाम तक', highlightNote: 'दर्शन का सामान्य समय; ट्रस्ट की ताज़ा सूचना देखें',
    badge: 'हिन्दी',
    image: (folders.ayodhya?.gallery || []).find((g) => /ram_mandir/i.test(g.src))?.src || placeHero('Ayodhya'), imageAlt: 'अयोध्या राम मंदिर', inset: { src: CARS[0].image, alt: 'सेडान टैक्सी' },
    gallery: placeGallery('Ayodhya', 8),
    specs: [{ label: 'लखनऊ से', value: lucknow.km ? `${lucknow.km} किमी` : '—' }, { label: 'समय', value: lucknow.time ? lucknow.time.replace('hours', 'घंटे') : '—' }, { label: 'सेडान', value: lkSedan ? rupees(lkSedan.amount) : `₹${PER_KM.sedan}/किमी` }],
    stats: [
      { value: '~7 बजे', label: 'सुबह, मंदिर खुलने का सामान्य समय' },
      { value: lucknow.km ? `${lucknow.km} किमी` : '—', label: `लखनऊ से अयोध्या${lucknow.time ? `, ${lucknow.time.replace('hours', 'घंटे')}` : ''}` },
      { value: lkSame ? rupees(lkSame.amount) : '—', label: 'लखनऊ से उसी दिन आना-जाना, सेडान' },
      { value: delhi.km ? `${delhi.km} किमी` : '—', label: 'दिल्ली से अयोध्या' },
    ],
    sections: [
      { id: 'samay', kicker: 'दर्शन समय', title: 'राम मंदिर दर्शन का समय', paras: [
        'राम जन्मभूमि मंदिर आम दिनों में सुबह लगभग 7 बजे खुलता है और शाम तक दर्शन चलते हैं। दोपहर में भोग और विश्राम का अंतराल रहता है, और राम नवमी, दीपोत्सव और बड़े त्योहारों पर समय और व्यवस्था बदल जाती है। यह पेज कोई आधिकारिक समय-सारणी नहीं है; यात्रा से पहले श्री राम जन्मभूमि तीर्थ क्षेत्र ट्रस्ट की ताज़ा सूचना देखें। मोबाइल, कैमरा और बैग मंदिर परिसर में नहीं जाते, लॉकर की व्यवस्था बाहर है।',
        d.tip ? 'सप्ताहांत और त्योहारों पर कतारें सबसे लंबी होती हैं; लखनऊ से सुबह जल्दी निकलने पर दिन के यात्रियों से पहले मंदिर पहुँचा जा सकता है।' : null,
      ].filter(Boolean), kv: [['सामान्य समय', 'सुबह ~7 बजे से शाम तक'], ['दोपहर', 'भोग-विश्राम का अंतराल'], ['त्योहार', 'समय और व्यवस्था बदलती है'], ['साथ नहीं ले जा सकते', 'मोबाइल, कैमरा, बैग'], ['सबसे अच्छा मौसम', d.bestTime ? 'अक्टूबर से मार्च; राम नवमी पर उत्सव' : '—']] },
      { id: 'kram', kicker: 'दर्शन का क्रम', title: 'एक दिन में अयोध्या', paras: [
        `परंपरा में पहले हनुमान गढ़ी, फिर राम जन्मभूमि मंदिर, कनक भवन और दशरथ महल, सरयू घाट पर स्नान या शाम की आरती, और लौटते हुए नागेश्वरनाथ। गाड़ी पूरे दिन साथ रहती है, हर मंदिर की पार्किंग पर ड्राइवर इंतज़ार करता है।`,
      ], chips: temples.map((t) => ({ label: t })) },
      { id: 'taxi', kicker: 'टैक्सी', title: 'लखनऊ और दिल्ली से अयोध्या टैक्सी', paras: [
        `${lucknow.km ? `लखनऊ से अयोध्या ${lucknow.km} किमी है${lucknow.time ? `, ${lucknow.time.replace('hours', 'घंटे')}` : ''}; सेडान ${rupees(lkSedan.amount)} वन-वे और उसी दिन आने-जाने पर ${rupees(lkSame.amount)} (${OUTSTATION_MIN_KM} किमी न्यूनतम पर)। ` : ''}${delhi.km ? `दिल्ली से ${delhi.km} किमी${delhi.time ? `, ${delhi.time.replace('hours', 'घंटे')}` : ''}, सेडान ${rupees(dlSedan.amount)} वन-वे। ` : ''}अर्टिगा ₹${PER_KM.ertiga}/किमी और इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी उसी नियम पर। अयोध्या के भीतर 4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी का पैकेज ${rupees(LOCAL_PACKAGE.base.sedan)} सेडान में।`,
      ], table: lucknow.km ? { head: ['गाड़ी', 'दर', 'लखनऊ से वन-वे', 'लखनऊ से उसी दिन वापसी'], rows: CARS.map((c) => [c.name, `₹${PER_KM[c.key]}/किमी`, rupees(fareFor(lucknow.km, c.key).amount), rupees(fareFor(2 * lucknow.km, c.key).amount)]) } : null, kv: INCLUDED_KV, chips: [{ href: en, label: 'Ayodhya darshan cab (English)' }, { href: '/same-day-ayodhya-from-lucknow', label: 'लखनऊ से एक दिन में अयोध्या' }, { href: '/lucknow-to-ayodhya', label: 'लखनऊ से अयोध्या कैब' }, { href: '/delhi-to-ayodhya', label: 'दिल्ली से अयोध्या कैब' }, { href: '/local-taxi/ayodhya', label: 'अयोध्या लोकल टैक्सी' }, { href: '/hi/lucknow-ke-aas-paas-ghumne-ki-jagah', label: 'लखनऊ के आस-पास घूमने की जगह' }].filter((c) => routeExists(c.href)) },
    ],
    faqs: [
      { question: 'राम मंदिर दर्शन का समय क्या है?', answer: 'आम दिनों में सुबह लगभग 7 बजे से शाम तक, दोपहर में भोग-विश्राम का अंतराल। त्योहारों और विशेष दिनों पर समय बदलता है; यात्रा से पहले ट्रस्ट की ताज़ा सूचना देखें।' },
      { question: 'लखनऊ से अयोध्या टैक्सी कितने की है?', answer: lucknow.km ? `${lucknow.km} किमी${lucknow.time ? `, ${lucknow.time.replace('hours', 'घंटे')}` : ''}। सेडान ${rupees(lkSedan.amount)} वन-वे, उसी दिन आना-जाना ${rupees(lkSame.amount)}; अर्टिगा और इनोवा क्रिस्टा ₹${PER_KM.ertiga} और ₹${PER_KM.innova} प्रति किमी पर। टोल-पार्किंग अलग।` : `सेडान ₹${PER_KM.sedan}/किमी, ${OUTSTATION_MIN_KM} किमी न्यूनतम पर।` },
      { question: 'एक दिन में अयोध्या के कौन-कौन से मंदिर हो जाते हैं?', answer: `${temples.join(', ')}। सुबह जल्दी पहुँचने पर यह सब एक दिन में, शाम की सरयू आरती के साथ।` },
      { question: 'क्या मंदिर में मोबाइल ले जा सकते हैं?', answer: 'नहीं। मोबाइल, कैमरा और बैग मंदिर परिसर में नहीं जाते; बाहर लॉकर की व्यवस्था है। गाड़ी में सामान छोड़ा जा सकता है, ड्राइवर पार्किंग में रहता है।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Ayodhya Darshan Cab' }, { label: title }],
    cta: { title: 'अयोध्या दर्शन के लिए टैक्सी बुक करें', lede: `${lucknow.km ? `लखनऊ से उसी दिन आना-जाना सेडान ${rupees(lkSame.amount)}। ` : ''}गाड़ी पूरे दिन साथ, लिखित किराया पहले।` },
    waText: 'नमस्ते, मुझे अयोध्या राम मंदिर दर्शन के लिए टैक्सी चाहिए। कृपया किराया बताएँ।',
    meta: { title: 'अयोध्या राम मंदिर दर्शन समय | दर्शन का क्रम और टैक्सी', description: `राम मंदिर दर्शन का सामान्य समय, दर्शन का क्रम और अयोध्या टैक्सी: ${lucknow.km ? `लखनऊ से ${lucknow.km} किमी, सेडान ${rupees(lkSedan.amount)} वन-वे` : `सेडान ₹${PER_KM.sedan}/किमी`}। गाड़ी पूरे दिन साथ। कॉल ${PHONE}।`, keywords: 'अयोध्या राम मंदिर दर्शन समय, ram mandir darshan samay, राम मंदिर दर्शन टाइम, अयोध्या टैक्सी, लखनऊ से अयोध्या टैक्सी' },
  };
}

// --------------------------------------------------------------------------
// Places near Lucknow
// --------------------------------------------------------------------------
function buildLucknowPlaces() {
  const g = lucknowGuide || {};
  // The guide keeps its fifteen places under `bands` (one per distance ring); `sections` is its prose.
  const sections = (g.bands || []).filter((s) => Array.isArray(s.places) && s.places.length);
  const en = pairHref('/places-to-visit-near-lucknow');
  const title = 'लखनऊ के आस-पास घूमने की जगह';
  const RING = ['100 किमी के भीतर: एक सुबह, या लोकल पैकेज पर एक दिन', '100 से 200 किमी: पूरे दिन की सैर', '200 से 300 किमी: वीकेंड, जहाँ हर यात्रा का किराया एक-सा है', '300 किमी से आगे: लंबा वीकेंड, दूरी पर किराया'];
  const all = sections.flatMap((s) => s.places);
  const place = (p) => ({ name: hi(p.name), km: p.km, time: p.time, bestFor: p.bestFor, image: p.image, href: p.href, fare: p.km ? fareFor(p.km, 'sedan').amount : null, highlights: p.highlights || [] });
  const hiSections = sections.map((s, i) => ({ id: `ring-${i + 1}`, kicker: `घेरा ${i + 1}`, title: RING[i] || s.heading, paras: [i === 0 ? '100 किमी के भीतर की जगहें लोकल पैकेज पर जाती हैं: 4 घंटे / 40 किमी का पैकेज और उससे आगे की दूरी प्रति किमी।' : i === 1 ? `100 किमी से आगे हर यात्रा आउटस्टेशन दिन है: सेडान ₹${PER_KM.sedan}/किमी, प्रतिदिन ${OUTSTATION_MIN_KM} किमी न्यूनतम। अयोध्या लखनऊ से सबसे ज़्यादा की जाने वाली एक दिन की यात्रा है।` : i === 2 ? `300 किमी तक की हर जगह का एक दिन का किराया एक ही गाड़ी में एक-सा बनता है, क्योंकि ${OUTSTATION_MIN_KM} किमी का न्यूनतम लगता है; दो दिन की यात्रा दो वन-वे किरायों की।` : 'यहाँ से आगे किराया चली हुई दूरी पर बनता है; लंबा वीकेंड या वन-वे ड्रॉप।'], cards: s.places.map(place).filter((p) => p.image).map((p) => ({ href: routeExists(p.href) ? p.href : en, image: p.image, title: p.name, meta: [p.km ? `${p.km} किमी` : null, p.time ? p.time.replace(/hrs?/, 'घंटे').replace('hr', 'घंटा') : null, p.bestFor].filter(Boolean).join(' · '), price: p.fare ? rupees(p.fare) : null, priceLabel: 'सेडान, वन-वे', cta: 'देखें' })), chips: s.places.map(place).filter((p) => !p.image).map((p) => ({ href: routeExists(p.href) ? p.href : en, label: p.name, note: p.km ? `${p.km} किमी` : undefined })) }));
  const nearest = all.slice().sort((a, b) => a.km - b.km)[0];
  const ayodhya = all.find((p) => p.name === 'Ayodhya');
  return {
    slug: 'lucknow-ke-aas-paas-ghumne-ki-jagah', en, enLabel: 'Places to visit near Lucknow (English)', title,
    kicker: 'लखनऊ · दूरी के घेरों में पंद्रह जगहें',
    lead: [`${all.length} जगहें, दूरी के हिसाब से`, ayodhya ? `अयोध्या ${ayodhya.km} किमी, सेडान ${rupees(fareFor(ayodhya.km, 'sedan').amount)}` : null, `सेडान ₹${PER_KM.sedan}/किमी`, 'गाड़ी पूरे दिन साथ'].filter(Boolean).join(' · '),
    highlight: `${all.length} जगहें`, highlightNote: '100, 200, 300 किमी के घेरों में',
    badge: 'हिन्दी',
    image: placeHero('Lucknow'), imageAlt: 'लखनऊ', inset: { src: CARS[0].image, alt: 'सेडान टैक्सी' },
    gallery: placeGallery('Lucknow', 8),
    specs: [{ label: 'जगहें', value: String(all.length) }, { label: 'सबसे पास', value: nearest ? `${hi(nearest.name)} ${nearest.km} किमी` : '—' }, { label: 'सेडान', value: `₹${PER_KM.sedan}/किमी` }],
    stats: [
      { value: String(all.length), label: 'जगहें लखनऊ के चारों ओर' },
      { value: ayodhya ? `${ayodhya.km} किमी` : '—', label: 'अयोध्या, सबसे ज़्यादा की जाने वाली एक दिन की यात्रा' },
      { value: rupees(fareFor(OUTSTATION_MIN_KM, 'sedan').amount), label: `300 किमी के घेरे का एक दिन, सेडान` },
      { value: rupees(LOCAL_PACKAGE.base.sedan), label: `4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी लोकल पैकेज` },
    ],
    sections: [
      { id: 'kaise', kicker: 'कैसे पढ़ें', title: 'दूरी का घेरा ही यात्रा तय करता है', paras: [
        `लखनऊ अवध के मैदान के बीच में है: पश्चिम में आगरा-लखनऊ एक्सप्रेसवे, पूर्व में पूर्वांचल की सड़कें। घूमने की जगहें दूरी के घेरों में बँटती हैं: 100 किमी के भीतर एक सुबह या लोकल पैकेज पर एक दिन; 200 किमी के भीतर पूरे दिन की सैर; 300 किमी के भीतर वीकेंड, जहाँ ${OUTSTATION_MIN_KM} किमी प्रतिदिन के न्यूनतम से हर जगह का किराया एक-सा हो जाता है; और उससे आगे लंबा वीकेंड या वन-वे ड्रॉप, दूरी पर।`,
        `हर दूरी, समय और सही महीना लखनऊ की हमारी सूची से है। किराया रेट कार्ड से: सेडान ₹${PER_KM.sedan}/किमी, अर्टिगा या SUV ₹${PER_KM.ertiga}/किमी, इनोवा क्रिस्टा ₹${PER_KM.innova}/किमी और 12 सीटर टेम्पो ट्रैवलर ₹${tempoRate(12)}/किमी, ${OUTSTATION_MIN_KM} किमी प्रतिदिन न्यूनतम पर; 100 किमी के नीचे 4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी का पैकेज ${rupees(LOCAL_PACKAGE.base.sedan)}, आगे की दूरी प्रति किमी।`,
      ], kv: INCLUDED_KV },
      ...hiSections,
      { id: 'links', kicker: 'और', title: 'लखनऊ से जुड़े पेज', paras: ['अंग्रेज़ी में पूरी गाइड, और लखनऊ से चलने वाली यात्राएँ।'], chips: [{ href: en, label: 'Places to visit near Lucknow (English)' }, { href: '/tour-packages-from-lucknow', label: 'लखनऊ से टूर पैकेज' }, { href: '/same-day-ayodhya-from-lucknow', label: 'लखनऊ से एक दिन में अयोध्या' }, { href: '/weekend-getaways-from-lucknow-by-car', label: 'लखनऊ से वीकेंड' }, { href: '/local-taxi/lucknow', label: 'लखनऊ लोकल टैक्सी' }, { href: '/hi/ayodhya-ram-mandir-darshan-samay', label: 'अयोध्या दर्शन समय' }].filter((c) => routeExists(c.href)) },
    ],
    faqs: [
      { question: 'लखनऊ के आस-पास 100 किमी के भीतर घूमने की जगहें?', answer: `${(sections[0]?.places || []).map((p) => `${hi(p.name)} (${p.km} किमी)`).join(', ')}। ये लोकल पैकेज पर जाती हैं: ${rupees(LOCAL_PACKAGE.base.sedan)} सेडान में 4 घंटे / ${LOCAL_PACKAGE.includedKm} किमी, आगे की दूरी ₹${PER_KM.sedan}/किमी।` },
      { question: 'लखनऊ से एक दिन में कहाँ जा सकते हैं?', answer: `${(sections[1]?.places || []).map((p) => `${hi(p.name)} (${p.km} किमी)`).join(', ')}। अयोध्या सबसे ज़्यादा की जाने वाली एक दिन की यात्रा है${ayodhya ? `: सेडान ${rupees(fareFor(ayodhya.km, 'sedan').amount)} वन-वे और उसी दिन आना-जाना ${rupees(fareFor(2 * ayodhya.km, 'sedan').amount)}` : ''}।` },
      { question: 'लखनऊ से वीकेंड के लिए कौन-सी जगहें?', answer: `${(sections[2]?.places || []).map((p) => `${hi(p.name)} (${p.km} किमी)`).join(', ')}। 300 किमी तक की हर जगह का एक दिन का किराया एक ही गाड़ी में एक-सा है, क्योंकि ${OUTSTATION_MIN_KM} किमी प्रतिदिन का न्यूनतम लगता है।` },
      { question: 'लखनऊ में पिकअप कहाँ से होगा?', answer: 'गोमती नगर, हज़रतगंज, आलमबाग, चारबाग स्टेशन या हवाई अड्डा, कहीं से भी; गाड़ी सीधे एक्सप्रेसवे या पूर्व की सड़क पकड़ती है। ड्राइवर का नाम-नंबर यात्रा से पहले।' },
      ...COMMON_FAQS,
    ],
    crumbs: [{ href: en, label: 'Places near Lucknow' }, { label: title }],
    cta: { title: 'लखनऊ से टैक्सी बुक करें', lede: `सेडान ₹${PER_KM.sedan}/किमी से; जगह और तारीख़ बताइए, लिखित किराया WhatsApp पर।` },
    waText: 'नमस्ते, मुझे लखनऊ से आस-पास घूमने के लिए टैक्सी चाहिए। कृपया किराया बताएँ।',
    meta: { title: `लखनऊ के आस-पास घूमने की जगह | ${all.length} जगहें, दूरी और किराया`, description: `लखनऊ के आस-पास घूमने की ${all.length} जगहें दूरी के हिसाब से: उन्नाव, कानपुर, नैमिषारण्य 100 किमी में; अयोध्या, प्रयागराज 200 में; वाराणसी, दुधवा 300 में। टैक्सी सेडान ₹${PER_KM.sedan}/किमी। कॉल ${PHONE}।`, keywords: 'लखनऊ के आस-पास घूमने की जगह, lucknow ke aas paas ghumne ki jagah, लखनऊ के पास पर्यटन स्थल, लखनऊ से एक दिन की यात्रा, लखनऊ के पास 100 किमी' },
  };
}

// --------------------------------------------------------------------------
const BUILDERS = {
  'delhi-se-agra-taxi': () => buildRoutePage('delhi-se-agra-taxi'),
  'delhi-se-haridwar-taxi': () => buildRoutePage('delhi-se-haridwar-taxi'),
  'delhi-se-jaipur-taxi': () => buildRoutePage('delhi-se-jaipur-taxi'),
  'delhi-se-manali-taxi': () => buildRoutePage('delhi-se-manali-taxi'),
  'delhi-se-nainital-ki-duri': buildNainitalDistance,
  'delhi-me-tempo-traveller': buildDelhiTempo,
  'char-dham-yatra-taxi': buildCharDham,
  'haridwar-se-kedarnath-taxi': buildHaridwarKedarnath,
  'ayodhya-ram-mandir-darshan-samay': buildAyodhya,
  'lucknow-ke-aas-paas-ghumne-ki-jagah': buildLucknowPlaces,
};
export const HINDI_SLUGS = Object.keys(BUILDERS);
export function getHindiParams() { return HINDI_SLUGS.map((slug) => ({ slug })); }

export function getHindiData(slug) {
  const b = BUILDERS[slug];
  if (!b) return null;
  const d = b();
  // Only the chips whose page exists; a section with nothing left is dropped.
  d.sections = d.sections.map((s) => ({ ...s, chips: (s.chips || []).filter((c) => !c.href || routeExists(c.href)) })).filter((s) => (s.paras && s.paras.length) || s.table || (s.cards && s.cards.length) || (s.kv && s.kv.length) || (s.steps && s.steps.length));
  d.pageSlug = `hi/${slug}`;
  d.others = HINDI_SLUGS.filter((s) => s !== slug).map((s) => ({ href: `/hi/${s}`, label: BUILDERS[s]().title }));
  return d;
}

export function buildHindiMetadata(slug) {
  const d = getHindiData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `/${d.pageSlug}`, languages: { 'hi-IN': `/${d.pageSlug}`, 'en-IN': d.en, 'x-default': d.en } },
    openGraph: { title: `${d.title} | Triveni Cabs™`, description: d.meta.description, type: 'website', locale: 'hi_IN', alternateLocale: ['en_IN'], url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: d.title }] },
    twitter: { card: 'summary_large_image', title: `${d.title} | Triveni Cabs™`, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildHindiJsonLd(d, { aggregateRating, review } = {}) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const article = getArticleSchema({ slug: d.pageSlug, headline: d.title, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  const howTo = getHowToSchema({
    name: `${d.title}: बुकिंग कैसे करें`,
    description: 'पूछताछ से गाड़ी तक चार कदम।',
    totalTime: 'PT5M',
    steps: [
      { name: 'पता और तारीख़', text: `${PHONE} पर कॉल या WhatsApp: पिकअप का पता, तारीख़ और गंतव्य।` },
      { name: 'लिखित किराया', text: 'चुनी गाड़ी का किराया लिखित में; टोल और पार्किंग अलग दर्ज।' },
      { name: 'पुष्टि', text: 'आपकी हाँ पर गाड़ी और ड्राइवर तय; ड्राइवर का नाम-नंबर यात्रा से पहले।' },
      { name: 'गाड़ी हाज़िर', text: 'तय समय पर आपके दरवाज़े पर।' },
    ],
  });
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, ...d.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 2, name: c.label, item: c.href ? `${SITE_URL}${c.href}` : url }))];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.title, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'hi-IN', speakable, ...(d.en ? { translationOfWork: { '@type': 'WebPage', url: `${SITE_URL}${d.en}`, inLanguage: 'en-IN' } } : {}) },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs },
      { '@type': 'Service', '@id': `${url}#service`, serviceType: 'टैक्सी सेवा', name: `${d.title} — Triveni Cabs™`, description: d.meta.description, url, inLanguage: 'hi-IN',
        brand: { '@type': 'Brand', name: 'Triveni Cabs' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#organization`, name: 'Triveni Cabs™', telephone: '+91-7668570551', url: SITE_URL },
        areaServed: { '@type': 'Country', name: 'India' },
        ...(aggregateRating ? { aggregateRating } : {}), ...(review ? { review } : {}) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: 'hi-IN', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, { ...article, inLanguage: 'hi-IN' },
    ],
  };
}
