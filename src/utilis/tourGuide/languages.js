// src/utilis/tourGuide/languages.js
//
// The ten guide languages, as a page needs them.
//
// Each entry carries the things that genuinely differ between one language and
// the next on a guide-hire page: how the language names itself, the script a
// traveller reads it in, the hreflang code, which markets send travellers who
// need it, and — the part that matters most for the city-and-language pages —
// the register problem. A guide working in Japanese at the Taj Mahal is not
// doing the same job as a guide working in Japanese at the Golden Temple, and
// a guide working in Japanese at the Taj is not doing the same job as one
// working in Spanish there. The `register` line names what that language's
// commentary has to solve; the city pages combine it with the monument.
//
// `demand` and `markets` are descriptive, not measured: they say who the
// language serves, which is a statement about the world, not a claim about this
// business's booking volume. No invented counts appear anywhere in this file.

import { GUIDE_DAY_RATE, guideHalfDayRate } from './rates';

export const GUIDE_LANGUAGE_ORDER = [
  'english', 'hindi', 'french', 'german', 'spanish',
  'italian', 'japanese', 'mandarin', 'russian', 'portuguese',
];

export const GUIDE_LANGUAGES = {
  english: {
    key: 'english',
    name: 'English',
    adjective: 'English-speaking',
    nativeName: 'English',
    script: 'Latin',
    bcp47: 'en',
    hubPath: '/tours-with-guide/english-speaking-tour-guide',
    markets: 'United Kingdom, United States, Australia, Canada, Ireland, Singapore, South Africa',
    travellerNote:
      'The working language of most of India’s tourism trade, which means an English-speaking guide is also the easiest to verify: you can ask your own questions and judge the answers.',
    register:
      'Mughal and Rajput history reaches English through a settled vocabulary — jali, chhatri, pietra dura, charbagh — and the job is to use those words and then explain them, rather than flattening everything to "carving" and "garden".',
    pronunciation:
      'Place names are read as English speakers expect to hear them, with the Hindi or Urdu original offered once so you can use it with shopkeepers and drivers.',
    noticeNote: 'Usually available at short notice, including same day.',
  },

  hindi: {
    key: 'hindi',
    name: 'Hindi',
    adjective: 'Hindi-speaking',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    bcp47: 'hi',
    hubPath: '/tours-with-guide/hindi-speaking-tour-guide',
    markets: 'Domestic travellers from across India, and NRI families returning with relatives',
    travellerNote:
      'For a family travelling with grandparents, a Hindi guide changes the day: the commentary reaches everyone in the group at once instead of being translated at each stop.',
    register:
      'Hindi commentary can quote the Persian and Sanskrit sources directly — a couplet on the Taj gateway, a Gurmukhi line at a gurdwara, a shloka at a temple — and then gloss it, which is a register no translation reproduces.',
    pronunciation:
      'Monument and street names are used in their local form throughout, which is also how you will hear them from ticket staff and shopkeepers.',
    noticeNote: 'Usually available at short notice, including same day.',
  },

  french: {
    key: 'french',
    name: 'French',
    adjective: 'French-speaking',
    nativeName: 'Français',
    script: 'Latin',
    bcp47: 'fr',
    hubPath: '/tours-with-guide/french-speaking-tour-guide',
    markets: 'France, Belgium, Switzerland, Québec, Morocco, Tunisia',
    travellerNote:
      'French visitors tend to arrive having read a good deal of history already, and the questions that follow are about chronology and attribution rather than "when was it built".',
    register:
      'French has its own long tradition of writing about Mughal India — the seventeenth-century travellers Bernier and Tavernier were French, and they described Shah Jahan’s court first-hand — so a French commentary can set a monument against the account of someone who stood in it.',
    pronunciation:
      'Dynastic names follow French convention, with the Indian pronunciation given alongside so you can read signage and ticket counters.',
    noticeNote: 'Book 24–48 hours ahead in the October–March season.',
  },

  german: {
    key: 'german',
    name: 'German',
    adjective: 'German-speaking',
    nativeName: 'Deutsch',
    script: 'Latin',
    bcp47: 'de',
    hubPath: '/tours-with-guide/german-speaking-tour-guide',
    markets: 'Germany, Austria, German-speaking Switzerland, South Tyrol',
    travellerNote:
      'German-speaking travellers usually want the structure of a site before its anecdotes — the plan, the dates, the building sequence — and a guide who leads with that is working with the grain rather than against it.',
    register:
      'German commentary handles construction and material readily, which suits the forts: curtain walls, bastions, water systems and the sandstone-to-marble shift are all easier to explain precisely in German than to gesture at.',
    pronunciation:
      'Names are given once in German transcription and once as locally spoken, which matters for the long compound names of the Rajput forts.',
    noticeNote: 'Book 24–48 hours ahead in the October–March season.',
  },

  spanish: {
    key: 'spanish',
    name: 'Spanish',
    adjective: 'Spanish-speaking',
    nativeName: 'Español',
    script: 'Latin',
    bcp47: 'es',
    hubPath: '/tours-with-guide/spanish-speaking-tour-guide',
    markets: 'Spain, Mexico, Argentina, Colombia, Chile, Peru, United States (Hispanic travellers)',
    travellerNote:
      'The largest single group of travellers who reach this site looking for a guide in their own language, and the one with the fewest options once they land: Spanish guides are thin on the ground outside the Golden Triangle.',
    register:
      'Spanish carries Islamic architecture naturally because Spain has its own — a Spanish-speaking guide can set a Mughal courtyard beside the Alhambra and the comparison does real explanatory work instead of being a flourish.',
    pronunciation:
      'Indian names are given with Spanish stress marked, which prevents the common mis-stressing of Jaipur, Udaipur and Jodhpur.',
    noticeNote: 'Book 24–48 hours ahead in the October–March season.',
  },

  italian: {
    key: 'italian',
    name: 'Italian',
    adjective: 'Italian-speaking',
    nativeName: 'Italiano',
    script: 'Latin',
    bcp47: 'it',
    hubPath: '/tours-with-guide/italian-speaking-tour-guide',
    markets: 'Italy, Italian-speaking Switzerland, San Marino',
    travellerNote:
      'Italian groups are usually art-led: the interest is in craft, surface and workshop practice, which is a different tour from the dynastic-history one even at the same monument.',
    register:
      'Italian is the working language of stone inlay — pietra dura is an Italian term, and the Florentine technique reached Agra in the seventeenth century — so an Italian commentary at a Mughal tomb is describing a craft its own language named.',
    pronunciation:
      'Names are rendered with Italian vowel values, and the Persian-derived terms are glossed rather than left standing.',
    noticeNote: 'Book 48 hours ahead; fewer guides hold this language.',
  },

  japanese: {
    key: 'japanese',
    name: 'Japanese',
    adjective: 'Japanese-speaking',
    nativeName: '日本語',
    script: 'Japanese (kanji, hiragana, katakana)',
    bcp47: 'ja',
    hubPath: '/tours-with-guide/japanese-speaking-tour-guide',
    markets: 'Japan — independent travellers and organised group tours',
    travellerNote:
      'Japanese travellers plan tightly and value a day that runs to time. A guide who states the schedule at the start, and keeps to it, is doing the thing most asked for.',
    register:
      'Japanese needs the religious vocabulary handled with care: the words for shrine, temple, tomb and mosque are not interchangeable, and a commentary that uses them loosely at a Mughal mausoleum or a Sikh gurdwara reads as carelessness.',
    pronunciation:
      'Names are given in katakana as well as spoken form, which is what makes signage and tickets legible on the ground.',
    noticeNote: 'Book 48–72 hours ahead; this is the scarcest of the ten.',
  },

  mandarin: {
    key: 'mandarin',
    name: 'Mandarin',
    adjective: 'Mandarin-speaking',
    nativeName: '中文',
    script: 'Chinese (simplified and traditional)',
    bcp47: 'zh',
    hubPath: '/tours-with-guide/mandarin-speaking-tour-guide',
    markets: 'Mainland China, Taiwan, Hong Kong, Singapore, Malaysia',
    travellerNote:
      'Buddhist sites are often the reason for the trip rather than a stop on it, and that reorders the itinerary: Sarnath before the ghats, Fatehpur Sikri’s debating hall before the palaces.',
    register:
      'Mandarin commentary benefits from the Chinese record of India — Xuanzang travelled here in the seventh century and wrote it down — so a Buddhist site can be described through a source the traveller may already know.',
    pronunciation:
      'Names are given in pinyin alongside the spoken form, and dynastic dates are set against Chinese dynasties so the chronology lands.',
    noticeNote: 'Book 48–72 hours ahead in the October–March season.',
  },

  russian: {
    key: 'russian',
    name: 'Russian',
    adjective: 'Russian-speaking',
    nativeName: 'Русский',
    script: 'Cyrillic',
    bcp47: 'ru',
    hubPath: '/tours-with-guide/russian-speaking-tour-guide',
    markets: 'Russia, Belarus, Kazakhstan, Uzbekistan, Ukraine, Armenia',
    travellerNote:
      'Often longer stays than the European average, and more interest in the spiritual sites of the north — Rishikesh and Varanasi — than in the Golden Triangle alone.',
    register:
      'Russian has a direct line into the Central Asian side of this history: the Mughals came from Samarkand and Fergana, Timur is a familiar name, and the architecture reads as a continuation of something a Russian-speaking traveller has likely already seen.',
    pronunciation:
      'Names are transliterated into Cyrillic and spoken both ways, which removes most of the friction at ticket counters.',
    noticeNote: 'Book 24–48 hours ahead in the October–March season.',
  },

  portuguese: {
    key: 'portuguese',
    name: 'Portuguese',
    adjective: 'Portuguese-speaking',
    nativeName: 'Português',
    script: 'Latin',
    bcp47: 'pt',
    hubPath: '/tours-with-guide/portuguese-speaking-tour-guide',
    markets: 'Brazil, Portugal, Angola, Mozambique',
    travellerNote:
      'The smallest of the ten by volume and the hardest to arrange on arrival, which is exactly why it is worth booking before you fly rather than at the hotel desk.',
    register:
      'Portuguese was the first European language spoken across maritime India, and a good deal of the vocabulary travelled both ways — the Jesuit mission that Akbar invited to Fatehpur Sikri came from Portuguese Goa, and that episode is better told in Portuguese than in translation.',
    pronunciation:
      'Names are given with Brazilian and European Portuguese pronunciation where they differ, and the Persian terms glossed.',
    noticeNote: 'Book 72 hours ahead; the thinnest bench of the ten.',
  },
};

/** Licence basis. The same for every language — it is the authority that differs by region, not by tongue. */
export const LICENCE_BASIS = {
  authority: 'Ministry of Tourism, Government of India',
  licence: 'Regional Level Guide (RLG)',
  what:
    'A Regional Level Guide licence is issued by the Ministry of Tourism after a written examination, an interview and a training course run through the Indian Institute of Tourism and Travel Management. It is issued for a tourism region, not for the whole country, and it names the foreign languages the holder is examined in.',
  whyItMatters:
    'Archaeological Survey of India monuments admit licensed guides and turn away unlicensed ones at the ticket gate. An unlicensed "guide" who approaches you outside the Taj Mahal or Amber Fort cannot accompany you inside, which is why the pitch is always made in the car park.',
  howToVerify:
    'Every licence card carries a photograph, a licence number, the issuing region and the languages the holder is examined in. We send a photograph of the card on WhatsApp when a booking is confirmed, before you pay anything, so you can check the number, the region and the language against the guide who meets you.',
  regions: {
    north: 'Northern Region — Delhi, Uttar Pradesh, Uttarakhand, Punjab, Haryana, Himachal Pradesh',
    rajasthan: 'Rajasthan — the state issues its own regional guide licences',
  },
};

export function getLanguage(key) {
  return GUIDE_LANGUAGES[key] || null;
}

export function allLanguages() {
  return GUIDE_LANGUAGE_ORDER.map((k) => GUIDE_LANGUAGES[k]);
}

/**
 * The ten languages with both published rates attached, cheapest first.
 *
 * The rates live in rates.js and are read here rather than restated, so a page
 * that renders this list and a page that renders the rate card cannot disagree.
 */
export function languagesByRate() {
  return allLanguages()
    .slice()
    .sort((a, b) => GUIDE_DAY_RATE[a.key] - GUIDE_DAY_RATE[b.key] || a.name.localeCompare(b.name))
    .map((l) => ({
      ...l,
      dayRate: GUIDE_DAY_RATE[l.key],
      halfDayRate: guideHalfDayRate(l.key),
    }));
}

export default GUIDE_LANGUAGES;
