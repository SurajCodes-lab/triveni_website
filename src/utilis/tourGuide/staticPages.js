// src/utilis/tourGuide/staticPages.js
//
// The six commercial and trust pages, as content specs read by
// GuideArticleView.
//
//   /tour-guide-charges                  the published rate card
//   /private-tour-with-guide-and-driver  guide + vehicle + driver on one price
//   /licensed-tour-guides-india          what the licence is and how to check it
//   /how-to-hire-a-tour-guide-in-india   the how-to
//   /our-tour-guides                     the roster
//   /tour-guide-reviews                  the reviews page
//
// TWO OF THESE PAGES HAD TO BE WRITTEN AROUND MISSING DATA
// --------------------------------------------------------
// /our-tour-guides is, in the growth plan, "name individual guides with their
// languages, specialisms and credentials, if the business is willing". Nobody
// has supplied names, and inventing a roster of guides with photographs and
// specialisms would be the same act as the templated review layer this
// repository removed in Week 54 — a fabricated trust signal, and the most
// damaging kind because it is the one a customer relies on. So the page
// publishes what is true: the structure of the bench by language and licensing
// region, the credential every guide holds, and a plain statement that
// individual names are given at booking rather than listed here. If the client
// supplies real profiles, that section is where they go.
//
// /tour-guide-reviews is the same problem with a harder edge. The site's own
// /reviews page claims a figure nobody has verified, and 128 invented Review
// nodes were removed from this codebase in Week 54. The only rating this
// business can publish is the one on its Google Business Profile — 4.9 from 354
// reviews, read on 10 October 2026, which is what business-rating.js holds. So
// that is the page: the verified aggregate, where it comes from, how to read it
// yourself, and an explanation of why there are no per-guide testimonials on
// it. A reviews page with no reviews on it is a worse page than one with
// invented reviews only until the invented ones are noticed.

import { rateCardRows, guideRates, HALF_DAY_FACTOR, HALF_DAY_VEHICLE, FULL_DAY_VEHICLE } from './rates';
import { GUIDE_LANGUAGES, GUIDE_LANGUAGE_ORDER, allLanguages, languagesByRate, LICENCE_BASIS } from './languages';
import { GUIDE_CITIES, GUIDE_CITY_ORDER } from './cities';
import { VERIFIED } from '@/lib/seo/business-rating';

const R = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
const cityName = (k) => GUIDE_CITIES[k].name;
const langName = (k) => GUIDE_LANGUAGES[k].name;

/**
 * Photography for the six pages that have no city of their own.
 *
 * These pages are prose-led, which is a reason to be deliberate about imagery
 * rather than a reason to go without it: a rate card with nothing to look at
 * reads as a spreadsheet, and the eight cities the card applies to are the
 * obvious subject. Both helpers pull from the city records, so the pictures on
 * these pages are the same photographs the reader will see when they follow a
 * link, and no image path is written out a second time to go stale.
 */
const cityMosaic = (keys = GUIDE_CITY_ORDER) =>
  keys.slice(0, 6).map((k) => ({
    src: GUIDE_CITIES[k].hero,
    alt: `${cityName(k)}, ${GUIDE_CITIES[k].state} — ${GUIDE_CITIES[k].heroAlt}`,
  }));

/** One named monument photograph per city, for the pages about monuments. */
const monumentMosaic = (pairs) =>
  pairs.slice(0, 6).map(([cityKey, index]) => {
    const g = GUIDE_CITIES[cityKey].gallery[index] || GUIDE_CITIES[cityKey].gallery[0];
    return { src: g.src, alt: g.alt };
  });

/* ------------------------------------------------------------------ *
 * /tour-guide-charges
 * ------------------------------------------------------------------ */

function rateCardSpec() {
  const rows = rateCardRows();
  return {
    path: '/tour-guide-charges',
    layer: 'Commercial',
    hero: '/images/sightseeing/Agra/Taj_mahal.jpg',
    heroAlt: 'The Taj Mahal at sunrise, where most guided days in India begin',
    eyebrow: 'Published rate card',
    title: 'Tour guide charges in India —',
    titleAccent: 'the whole card',
    lead:
      `A licensed guide is ${R(1200)} to ${R(3000)} a day depending on the language, and 60% of that for a ` +
      `four-hour half day. Those are the two numbers on this page and there are no others: no per-monument fee, no ` +
      `peak-season rate, no surcharge after you have confirmed. The two competitors holding page one for this search ` +
      `publish no price at all — one keeps its rates in a downloadable sheet and the other says "below tariff".`,
    chips: [
      { label: 'Cheapest day rate', value: R(1200) },
      { label: 'Dearest day rate', value: R(3000) },
      { label: 'Half day', value: `${Math.round(HALF_DAY_FACTOR * 100)}% of the day rate` },
      { label: 'Languages', value: String(rows.length) },
    ],
    stickyPrice: `from ${R(700)}`,
    stickyLabel: 'Guide rate card',
    ctaLabel: 'Get a written quote',
    waText: 'Hi Triveni Cabs, I would like a written quote for a licensed guide. City: ___. Language: ___. Dates: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'Guide charges' },
    ],
    sections: [
      {
        eyebrow: 'The guide fee',
        title: 'Day and half-day rates, by language',
        intro:
          'The fee is set by the language the guide is examined in, not by the city and not by the monument. A ' +
          'Japanese-speaking guide costs the same in Agra as in Varanasi.',
        blocks: [
          {
            kind: 'table',
            caption: 'Licensed tour guide day and half-day rates by language',
            columns: ['Language', 'Half day · 4 hours', 'Full day · 8 hours', 'Who it serves'],
            rows: rows.map((r) => [
              `${langName(r.langKey)} — ${GUIDE_LANGUAGES[r.langKey].nativeName}`,
              R(r.halfDay),
              R(r.fullDay),
              GUIDE_LANGUAGES[r.langKey].markets,
            ]),
          },
          {
            kind: 'callout',
            title: 'How the half-day figure is worked out',
            paragraphs: [
              `A four-hour engagement is charged at ${Math.round(HALF_DAY_FACTOR * 100)}% of the day rate, rounded up to ` +
                `the nearest ₹50. English at ${R(1500)} a day is therefore ${R(900)} for a half day, and Japanese at ` +
                `${R(3000)} is ${R(1800)}. The rule is printed here rather than left implicit so that you can check the ` +
                `arithmetic on the table above instead of taking the second column on trust.`,
              'A half day is four hours from the pickup time. It is not "a morning" — if a sunrise start means the ' +
                'guide is with you from 05:15 to 09:15, that is the half day, and the clock does not stop while you ' +
                'have breakfast.',
            ],
          },
        ],
      },
      {
        eyebrow: 'With a vehicle',
        title: 'Guide, car and driver on one price',
        intro:
          `The vehicle half of a guided day is the site's published local rental package — ` +
          `${HALF_DAY_VEHICLE.hours} hr / ${HALF_DAY_VEHICLE.kmIncluded} km for a half day and ` +
          `${FULL_DAY_VEHICLE.hours} hr / ${FULL_DAY_VEHICLE.kmIncluded} km for a full one. The totals below are the ` +
          `guide fee plus that package and nothing else.`,
        blocks: [
          { kind: 'rateCard', note: 'English-speaking guide shown. For another language, add the difference from the table above.' },
          {
            kind: 'table',
            caption: 'Vehicle rental packages used for a guided day',
            columns: ['Package', 'Sedan', 'SUV', 'Innova Crysta', 'Beyond the included km'],
            rows: [
              [
                `Half day — ${HALF_DAY_VEHICLE.hours} hr / ${HALF_DAY_VEHICLE.kmIncluded} km`,
                R(HALF_DAY_VEHICLE.sedan),
                R(HALF_DAY_VEHICLE.suv),
                R(HALF_DAY_VEHICLE.innova),
                `${HALF_DAY_VEHICLE.extraKm.sedan} – ${HALF_DAY_VEHICLE.extraKm.innova}`,
              ],
              [
                `Full day — ${FULL_DAY_VEHICLE.hours} hr / ${FULL_DAY_VEHICLE.kmIncluded} km`,
                R(FULL_DAY_VEHICLE.sedan),
                R(FULL_DAY_VEHICLE.suv),
                R(FULL_DAY_VEHICLE.innova),
                `${FULL_DAY_VEHICLE.extraKm.sedan} – ${FULL_DAY_VEHICLE.extraKm.innova}`,
              ],
            ],
          },
        ],
      },
      {
        eyebrow: 'What is not in the fee',
        title: 'Monument tickets, and everything else you will be asked to pay',
        blocks: [
          {
            kind: 'includes',
            includes: [
              'The licensed guide for the hours booked, at the rate confirmed in writing',
              'The guide’s licence card photographed and sent before any money changes hands',
              'An AC vehicle and driver on the published package, if you take the bundled rate',
              'Fuel, tolls and parking within the package distance, and the driver’s allowance',
              'Ticket-counter help — which tier, which gate, which queue',
            ],
            excludes: [
              'Monument entry tickets. These go to the monument, not to us, and each city page lists them by monument',
              'Meals for you and, by convention, a meal for the guide on a full day',
              'Distance beyond the package’s included kilometres, at the published per-km rate',
              'Camera and video charges where a monument levies them',
              'Gratuity. Customary in India, never compulsory, and the day rate is complete without it',
            ],
          },
          {
            kind: 'callout',
            title: 'On tipping',
            paragraphs: [
              '₹300 to ₹500 at the end of a full day is the customary gesture if you were happy, and ₹500 to ₹1,000 ' +
                'on a multi-day tour. Nobody will ask you for it and no guide will behave differently without it. ' +
                'We state a figure only because "tipping is appreciated" is useless to someone who has not travelled ' +
                'in India before and would rather know the convention than guess at it.',
            ],
          },
        ],
      },
      {
        eyebrow: 'By city',
        title: 'The same card, applied in each of the eight cities',
        intro:
          'Each city page carries this rate against that city’s own monuments, entry fees and opening hours, plus a ' +
          'half-day and a full-day itinerary written for it.',
        blocks: [
          {
            kind: 'links',
            items: GUIDE_CITY_ORDER.map((k) => ({
              href: `/${GUIDE_CITIES[k].slug}`,
              label: `Guide hire in ${cityName(k)}`,
              meta: GUIDE_CITIES[k].state,
            })),
          },
          { kind: 'mosaic', items: cityMosaic() },
          { kind: 'marquee', languages: allLanguages() },
        ],
      },
    ],
    faqTitle: 'Guide charges',
    faqs: [
      {
        question: 'How much does a tour guide cost per day in India?',
        answer:
          `Between ${R(1200)} and ${R(3000)} a day, set by language: Hindi ${R(1200)}, English ${R(1500)}, Russian ` +
          `${R(2500)}, French, German, Spanish, Italian and Portuguese ${R(2800)}, Japanese and Mandarin ${R(3000)}. ` +
          `A four-hour half day is 60% of that, rounded up to the nearest ₹50. The rate is fixed when you confirm and ` +
          `does not change afterwards.`,
      },
      {
        question: 'Why do foreign-language guides cost more than English ones?',
        answer:
          'Because the licence is harder to get and there are fewer holders. A Regional Level Guide licence names the ' +
          'languages its holder has been examined in, and the examination in Japanese or Mandarin is passed by far ' +
          'fewer people than the one in English. The rate reflects the size of the bench, not a different standard of ' +
          'service — the licence, the hours and the inclusions are identical.',
      },
      {
        question: 'Is the guide fee per person or per group?',
        answer:
          'Per group, for the whole day. The figures on this page are what the guide costs, whether there are two of ' +
          'you or twelve. That is the main structural difference between hiring a guide here and buying a seat on a ' +
          'marketplace tour, where the price is per person — a family of four on a ₹1,500 English day is paying ₹375 ' +
          'each for a licensed guide to themselves.',
      },
      {
        question: 'Do I pay in advance?',
        answer:
          'No. We confirm the guide, the date and the total in writing and send a photograph of the licence card, and ' +
          'you pay at the end of the day by cash or UPI. There is no deposit on a single-day guide booking. Multi-day ' +
          'tours with hotels in them are quoted separately and do take a token, which is stated in that quote.',
      },
      {
        question: 'Can one guide cover several cities?',
        answer:
          'Within one licensing region, yes. A Northern Region licence covers Delhi, Uttar Pradesh, Uttarakhand, ' +
          'Punjab, Haryana and Himachal — so one guide can do Delhi, Agra, Varanasi, Amritsar and Rishikesh. ' +
          'Rajasthan issues its own, so Jaipur, Jodhpur and Udaipur need a Rajasthan-licensed guide. On a Golden ' +
          'Triangle run we keep one car and driver throughout and change guide at the state line, which is both the ' +
          'licensed way to do it and the better tour.',
      },
      {
        question: 'What happens if I need the guide for longer than booked?',
        answer:
          'Tell the guide during the day and it is adjusted at the end rather than renegotiated on the spot. A half ' +
          'day extended to a full one is charged as a full day, not as a half plus hours. A full day that runs over ' +
          'by an hour or two is usually left alone; beyond that the extra is agreed before it happens, not afterwards.',
      },
    ],
    related: [
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/private-tour-with-guide-and-driver', label: 'Guide, vehicle and driver', meta: 'One price' },
      { href: '/licensed-tour-guides-india', label: 'What the licence is', meta: 'Trust' },
      { href: '/how-to-hire-a-tour-guide-in-india', label: 'How to hire a guide', meta: 'How-to' },
      { href: '/half-day-cab-rental', label: 'Half day cab rental', meta: '4 hr / 40 km' },
      { href: '/full-day-cab-rental', label: 'Full day cab rental', meta: '8 hr / 80 km' },
    ],
    ctaTitle: 'Get it in writing before you pay anything',
    ctaBody:
      'Send the city, the language and the dates. We reply with the guide’s name, a photograph of their licence card, ' +
      'the hours and the total — and none of it changes afterwards.',
  };
}

/* ------------------------------------------------------------------ *
 * /private-tour-with-guide-and-driver
 * ------------------------------------------------------------------ */

function guideAndDriverSpec() {
  const r = guideRates('english');
  return {
    path: '/private-tour-with-guide-and-driver',
    layer: 'Commercial',
    hero: '/images/sightseeing/Golden_Triangle/Golden_triangle_hero_section.jpg',
    heroAlt: 'The Golden Triangle circuit — Delhi, Agra and Jaipur',
    eyebrow: 'Guide, vehicle and driver',
    title: 'A private tour with a',
    titleAccent: 'guide and driver',
    lead:
      `One car, one driver and one licensed guide, on a single price agreed before you travel — ` +
      `${R(r.fullDay.sedan)} for a full day in a sedan with an English-speaking guide, ${R(r.halfDay.sedan)} for a half ` +
      `day. The driver stays with the car and the guide comes inside the monuments with you, which is the one thing a ` +
      `taxi cannot do and a walking guide cannot either.`,
    chips: [
      { label: 'Full day · sedan', value: R(r.fullDay.sedan) },
      { label: 'Full day · SUV', value: R(r.fullDay.suv) },
      { label: 'Half day · sedan', value: R(r.halfDay.sedan) },
      { label: 'Price is', value: 'per group, not per head' },
    ],
    stickyPrice: `from ${R(r.halfDay.sedan)}`,
    stickyLabel: 'Guide + car + driver',
    ctaLabel: 'Price my day',
    waText:
      'Hi Triveni Cabs, I would like a private tour with a guide and driver. City: ___. Dates: ___. Language: ___. Group size: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'Guide and driver' },
    ],
    sections: [
      {
        eyebrow: 'Why the two together',
        title: 'What a guide and a driver each do, and why splitting them costs you the day',
        blocks: [
          {
            kind: 'prose',
            paragraphs: [
              'The two jobs are not interchangeable and most first-time visitors discover that halfway through the ' +
                'first morning. A driver cannot park at a monument gate and walk in with you — the car has to go to a ' +
                'car park several hundred metres away, and at Amber Fort or the Taj that is a different road entirely. ' +
                'A licensed guide, meanwhile, has no vehicle: they meet you at the gate and leave you there.',
              'Booked separately, the gap between them is yours to manage: working out which gate the guide is at, ' +
                'where the driver can wait, and how you get between the two in forty degrees. Booked together, that is ' +
                'somebody else’s problem — the guide tells the driver which gate to collect from, and they have each ' +
                'other’s numbers.',
              'It is also the one proposition in this category that is genuinely ours. The marketplaces sell a guide ' +
                'or a seat on a coach; the two specialists holding page one for guide hire in India sell a guide and ' +
                'leave the transport to you. A transport company that also holds licensed guides can sell the pair on ' +
                'one price, and that is this page.',
            ],
          },
          {
            kind: 'cards',
            columns: 3,
            cards: [
              {
                eyebrow: 'The driver',
                title: 'Stays with the car all day',
                body:
                  'Hotel pickup at the time you choose, waiting at every stop for the whole package, and no re-booking ' +
                  'between sights. Fuel, tolls, parking and the driver’s allowance are in the price.',
                image: '/images/sightseeing/Delhi/India_Gate.jpg',
                imageAlt: 'A car waiting on Kartavya Path, New Delhi',
              },
              {
                eyebrow: 'The guide',
                title: 'Comes inside with you',
                body:
                  'A Ministry-of-Tourism Regional Level Guide, examined in the language you booked, admitted into the ' +
                  'ASI monuments that turn unlicensed guides away at the ticket gate.',
                image: '/images/sightseeing/Agra/agra_fort.jpg',
                imageAlt: 'Agra Fort, an ASI monument where licensed guides are admitted',
              },
              {
                eyebrow: 'The price',
                title: 'One figure, agreed first',
                body:
                  'The guide fee plus the published rental package, added together and sent to you in writing. Per ' +
                  'group rather than per person, so a family of four pays once.',
                image: '/images/sightseeing/Jaipur/amber_fort.jpg',
                imageAlt: 'Amber Fort above Maota Lake, Jaipur',
              },
            ],
          },
        ],
      },
      {
        eyebrow: 'The price',
        title: 'What a guided day with a car costs',
        intro:
          'English-speaking guide shown. Another language adds the difference from the rate card — Japanese and ' +
          'Mandarin are the dearest at ₹3,000 a day.',
        blocks: [
          { kind: 'rateCard', note: 'Monument entry tickets are paid at the gate and are listed by monument on each city page.' },
        ],
      },
      {
        eyebrow: 'Where it runs',
        title: 'Eight cities, and the circuits between them',
        intro:
          'Each city page carries this same bundle against that city’s own monuments and itineraries.',
        blocks: [
          {
            kind: 'links',
            items: GUIDE_CITY_ORDER.map((k) => ({
              href: `/${GUIDE_CITIES[k].slug}`,
              label: `${cityName(k)} — guide and driver`,
              meta: GUIDE_CITIES[k].state,
            })),
          },
          { kind: 'mosaic', items: cityMosaic() },
          {
            kind: 'callout',
            title: 'On a multi-city run, the car stays and the guide changes',
            paragraphs: [
              'Guide licences are issued per tourism region, so a Golden Triangle tour cannot legally use one guide ' +
                'throughout: Delhi and Agra are the Northern Region, Jaipur is Rajasthan. What we keep constant is the ' +
                'car and the driver, for the whole trip, and we change guide at the state line.',
              'That is not a compromise — it is the better tour. Each guide is working on their own monuments, in the ' +
                'city they were examined on, rather than reciting a second-hand script about somewhere else.',
            ],
          },
        ],
      },
    ],
    faqTitle: 'Guide and driver together',
    faqs: [
      {
        question: 'What does a private tour with a guide and driver cost?',
        answer:
          `${R(r.fullDay.sedan)} for a full day of eight hours and eighty kilometres in a sedan with an ` +
          `English-speaking licensed guide, ${R(r.fullDay.suv)} in an SUV and ${R(r.fullDay.innova)} in an Innova ` +
          `Crysta. A half day of four hours and forty kilometres is ${R(r.halfDay.sedan)}, ${R(r.halfDay.suv)} and ` +
          `${R(r.halfDay.innova)}. Per group, not per person. Monument tickets are extra.`,
      },
      {
        question: 'Is this cheaper than a marketplace tour?',
        answer:
          'For two or more people, usually, and the comparison is worth doing properly rather than taking our word ' +
          'for it. Marketplace day tours are priced per person; this is priced per group. Where a marketplace wins is ' +
          'the solo traveller, who is buying one seat rather than a whole car — and we will say so if you ask.',
      },
      {
        question: 'Can I change the itinerary during the day?',
        answer:
          'Yes, within the hours and kilometres you have booked. The guide and driver work to what you want on the ' +
          'day rather than to a fixed route, so dropping a monument because the group is tired, or adding one because ' +
          'the morning went quickly, is normal. What costs money is going well beyond the included distance, and the ' +
          'driver will tell you the figure before you commit to it rather than after.',
      },
      {
        question: 'Does the driver speak my language?',
        answer:
          'Usually Hindi and workable English, and that is all you should assume. The guide is the person who speaks ' +
          'the language you booked — that is what the licence examination is in and what the fee is for. If you need ' +
          'to be understood when the guide is not with you, say so when booking and we will tell you honestly what ' +
          'the driver can manage.',
      },
      {
        question: 'What vehicle should I take?',
        answer:
          'A sedan for two people and a city day. An SUV for three or four, or for any day with a hill road in it — ' +
          'Amber, Nahargarh, Neelkanth. An Innova Crysta for five to seven, or for anyone who wants the extra room on ' +
          'a long day. Above seven, ask and we will quote a tempo traveller rather than two cars, which is cheaper ' +
          'and keeps the group together.',
      },
    ],
    related: [
      { href: '/tour-guide-charges', label: 'The whole rate card', meta: 'Commercial' },
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/licensed-tour-guides-india', label: 'What the licence is', meta: 'Trust' },
      { href: '/full-day-cab-rental', label: 'Full day cab rental', meta: '8 hr / 80 km' },
      { href: '/tours-with-guide', label: 'Ready-made guided tours', meta: 'Tours' },
      { href: '/our-tour-guides', label: 'The guides', meta: 'Trust' },
    ],
    ctaTitle: 'One price for the guide, the car and the driver',
    ctaBody:
      'Send the city, the dates, the language and how many of you there are. We come back with one figure, the ' +
      'guide’s licence card, and the pickup time.',
  };
}

/* ------------------------------------------------------------------ *
 * /licensed-tour-guides-india
 * ------------------------------------------------------------------ */

function licenceSpec() {
  return {
    path: '/licensed-tour-guides-india',
    layer: 'Trust',
    hero: '/images/sightseeing/Delhi/red_fort.jpg',
    heroAlt: 'The Red Fort, an ASI monument where licensed guides are admitted',
    eyebrow: 'Government-approved guides',
    title: 'Licensed tour guides in India —',
    titleAccent: 'what the licence actually is',
    lead:
      'A Regional Level Guide licence is issued by the Ministry of Tourism after a written examination, an interview ' +
      'and a training course, and it names the tourism region and the languages its holder was examined in. The ' +
      'Archaeological Survey of India admits licensed guides into its monuments and stops unlicensed ones at the ' +
      'ticket gate — which is why the men who approach you outside the Taj Mahal never offer to come in with you.',
    chips: [
      { label: 'Issued by', value: 'Ministry of Tourism' },
      { label: 'Licence', value: 'Regional Level Guide' },
      { label: 'Scope', value: 'A region, not the country' },
      { label: 'We send', value: 'The card, before you pay' },
    ],
    stickyPrice: 'Licence sent first',
    stickyLabel: 'Licensed guides',
    ctaLabel: 'Ask to see a licence',
    waText: 'Hi Triveni Cabs, I would like a licensed guide and would like to see the licence card first. City: ___. Dates: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'Licensed guides' },
    ],
    sections: [
      {
        eyebrow: 'The credential',
        title: 'What the licence is, and what it is not',
        blocks: [
          {
            kind: 'licence',
            paragraphs: [
              LICENCE_BASIS.what,
              LICENCE_BASIS.whyItMatters,
              'What it is not is a quality guarantee. A licence says its holder passed an examination in the history ' +
                'and monuments of a region and in a named language. It does not say they are interesting, punctual, or ' +
                'good with children. Those you judge for yourself — which is easier to do when you can see the card ' +
                'and know which region and which language it covers.',
            ],
          },
        ],
      },
      {
        eyebrow: 'Licensed against unlicensed',
        title: 'The practical difference, at the ticket gate',
        blocks: [
          {
            kind: 'table',
            caption: 'Licensed and unlicensed guides compared',
            columns: ['', 'Licensed Regional Level Guide', 'Unlicensed'],
            rows: [
              ['Credential', 'Photo ID card with a licence number, issuing region and examined languages', 'None you can check'],
              ['Inside ASI monuments', 'Admitted', 'Stopped at the ticket gate'],
              ['Examined on', 'History, archaeology and culture of a named region', 'Nothing'],
              ['Language', 'Named on the card and examined', 'Claimed'],
              ['Price', 'Fixed day rate, agreed before the day', 'Negotiated at the gate, often per monument'],
              ['If it goes wrong', 'A booking, a company and a traceable licence', 'No recourse'],
            ],
          },
          {
            kind: 'callout',
            title: 'The approach in the car park',
            paragraphs: [
              'At the Taj Mahal, Amber Fort and Fatehpur Sikri you will be approached, often repeatedly, by men ' +
                'offering to guide you. Some are ASI-approved and taking work at the gate, which is legitimate. Many ' +
                'are not, and the way to tell is to ask for the card and look at the photograph, the number and the ' +
                'region. An unlicensed guide will walk you to the entrance and hand you over, because that is as far ' +
                'as they can go — and you will have paid for a full tour.',
              'The other reason to settle this before you arrive is price. A fee agreed in a car park with a queue ' +
                'behind you is not a negotiation, and it is usually quoted per monument rather than per day.',
            ],
          },
        ],
      },
      {
        eyebrow: 'How to check',
        title: 'Verifying a guide before you pay',
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Ask for the card at booking, not on the day',
                body:
                  'We send a photograph of the licence card on WhatsApp when a booking is confirmed, before any money ' +
                  'changes hands. Any operator can do this and most do not. If a company will not, that is your answer.',
              },
              {
                title: 'Check the photograph against the person who meets you',
                body:
                  'The commonest substitution is not a forged card, it is a real card belonging to somebody else. ' +
                  'Thirty seconds at the hotel lobby settles it.',
              },
              {
                title: 'Check the region covers where you are standing',
                body:
                  'A Northern Region licence does not cover Jaipur. If you are in Rajasthan and the card says ' +
                  'Northern Region, the guide is not licensed for the monument you are about to enter.',
              },
              {
                title: 'Check the language is on the card',
                body:
                  'The card lists the languages its holder was examined in. "I speak Spanish" and "I am examined in ' +
                  'Spanish" are different claims, and only one of them is written down.',
              },
            ],
          },
        ],
      },
      {
        eyebrow: 'By region',
        title: 'Which licence covers which city',
        blocks: [
          {
            kind: 'table',
            caption: 'Licensing region by city',
            columns: ['City', 'State', 'Licensing region', 'Page'],
            rows: GUIDE_CITY_ORDER.map((k) => [
              cityName(k),
              GUIDE_CITIES[k].state,
              GUIDE_CITIES[k].licenceRegion,
              `/${GUIDE_CITIES[k].slug}`,
            ]),
          },
          {
            kind: 'links',
            items: GUIDE_CITY_ORDER.map((k) => ({
              href: `/${GUIDE_CITIES[k].slug}`,
              label: `Licensed guides in ${cityName(k)}`,
              meta: GUIDE_CITIES[k].licenceRegion.split(' ')[0],
            })),
          },
          {
            kind: 'mosaic',
            items: monumentMosaic([
              ['delhi', 0], ['agra', 0], ['jaipur', 0],
              ['amritsar', 0], ['jodhpur', 0], ['udaipur', 0],
            ]),
          },
        ],
      },
    ],
    faqTitle: 'Guide licensing',
    faqs: [
      {
        question: 'Are Triveni’s tour guides government approved?',
        answer:
          'Every guide we book holds a Regional Level Guide licence issued by the Ministry of Tourism, Government of ' +
          'India, for the region they work in and the languages they are examined in. We send a photograph of the card ' +
          '— number, region, languages and photograph — on WhatsApp when the booking is confirmed, before you pay ' +
          'anything, so the claim on this page is one you can check rather than one you have to accept.',
      },
      {
        question: 'What is a Regional Level Guide licence?',
        answer:
          LICENCE_BASIS.what,
      },
      {
        question: 'Can an unlicensed guide take me inside the Taj Mahal?',
        answer:
          'No. The Taj Mahal, Agra Fort, Qutub Minar, the Red Fort, Humayun’s Tomb, Fatehpur Sikri and Amber Fort are ' +
          'Archaeological Survey of India monuments, and the ASI admits licensed guides and turns unlicensed ones away ' +
          'at the ticket gate. An unlicensed guide can walk you to the entrance and no further, which is exactly what ' +
          'happens to travellers who hire one in the car park.',
      },
      {
        question: 'Does one licence cover the whole of India?',
        answer:
          'No, and this is the most useful thing to understand about it. The licence is issued for a tourism region. ' +
          'The Northern Region covers Delhi, Uttar Pradesh, Uttarakhand, Punjab, Haryana and Himachal Pradesh; ' +
          'Rajasthan issues its own. So a Golden Triangle tour legitimately changes guide at the Rajasthan border — ' +
          'and a single guide claiming to cover Delhi, Agra and Jaipur on one licence is telling you something that ' +
          'is not true.',
      },
      {
        question: 'How do I report a guide who is not licensed?',
        answer:
          'At the monument, raise it with the ASI ticket office or the site supervisor, who can and do remove ' +
          'unlicensed guides from the premises. If you booked through an operator, take it up with the operator first ' +
          'and expect a refund. If you booked with us and the guide who arrives does not match the card we sent, call ' +
          'the number on this page and we will replace them that morning.',
      },
    ],
    related: [
      { href: '/our-tour-guides', label: 'The guides, by language and region', meta: 'Trust' },
      { href: '/how-to-hire-a-tour-guide-in-india', label: 'How to hire a guide', meta: 'How-to' },
      { href: '/tour-guide-charges', label: 'The published rate card', meta: 'Commercial' },
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/tour-guide-reviews', label: 'Reviews', meta: 'Trust' },
      { href: '/private-tour-with-guide-and-driver', label: 'Guide, vehicle and driver', meta: 'One price' },
    ],
    ctaTitle: 'Ask to see the licence before you pay',
    ctaBody:
      'Send the city and the dates. We reply with the guide’s name and a photograph of their Regional Level Guide ' +
      'card — the number, the region and the languages — and you decide after you have seen it.',
  };
}

/* ------------------------------------------------------------------ *
 * /how-to-hire-a-tour-guide-in-india
 * ------------------------------------------------------------------ */

function howToSpec() {
  return {
    path: '/how-to-hire-a-tour-guide-in-india',
    layer: 'Trust',
    hero: '/images/sightseeing/Jaipur/city_palace.jpg',
    heroAlt: 'City Palace, Jaipur',
    eyebrow: 'How to hire a guide',
    title: 'How to hire a tour guide in India,',
    titleAccent: 'step by step',
    lead:
      'Six steps, and the whole of the difficulty is in the first and the last: deciding whether you want a guide at ' +
      'all, and checking that the person who arrives is the one you booked. Everything in between is a WhatsApp ' +
      'message. This page includes the parts most operators leave out — what it costs, what to check, and when not ' +
      'to bother.',
    chips: [
      { label: 'Notice needed', value: 'Same day to 72 hours' },
      { label: 'Day rate', value: `${R(1200)} – ${R(3000)}` },
      { label: 'Paid', value: 'At the end, not up front' },
      { label: 'Check first', value: 'The licence card' },
    ],
    stickyPrice: `from ${R(700)}`,
    stickyLabel: 'Hire a guide',
    ctaLabel: 'Start a booking',
    waText: 'Hi Triveni Cabs, I would like to hire a licensed guide. City: ___. Dates: ___. Language: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'How to hire a guide' },
    ],
    sections: [
      {
        eyebrow: 'The steps',
        title: 'From deciding to being met at the lobby',
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Decide whether this monument actually needs one',
                body:
                  'It is not always yes, and anyone who tells you it is wants your money. Fatehpur Sikri and the ' +
                  'Golden Temple are transformed by a guide; Hawa Mahal is a facade you look at for an hour. We have ' +
                  'written an honest verdict for each of the ten biggest monuments, including the three where the ' +
                  'answer is no.',
              },
              {
                title: 'Pick the language, then the city',
                body:
                  'This is the order that matters, because the language decides the rate and the notice period. ' +
                  'English and Hindi are usually available same-day. The seven foreign languages want 24 to 72 hours, ' +
                  'and Japanese, Mandarin and Portuguese are the scarcest.',
              },
              {
                title: 'Decide half day or full day — and whether you want the car',
                body:
                  'A half day is four hours from pickup and a full day is eight. If you are moving between monuments ' +
                  'that are kilometres apart, take the vehicle with it: the guide has no car, and sorting out your own ' +
                  'transport between the gates is the part that ruins the day.',
              },
              {
                title: 'Send the dates and get it in writing',
                body:
                  'City, dates, language, half or full day, and how many of you there are. What should come back is a ' +
                  'name, a total, a pickup time and a photograph of the licence card. If any of those four is missing, ' +
                  'ask again before you agree to anything.',
              },
              {
                title: 'Check the card against the person',
                body:
                  'At the lobby, look at the photograph, the licence number, the region and the languages. The ' +
                  'commonest problem in this trade is not a forged licence, it is a real licence belonging to someone ' +
                  'who is not standing in front of you.',
              },
              {
                title: 'Pay at the end, and tip if you want to',
                body:
                  'No deposit on a single-day guide booking. Cash or UPI at the end of the day. ₹300 to ₹500 is the ' +
                  'customary gratuity on a full day if you were happy, and nobody will ask you for it.',
              },
            ],
          },
        ],
      },
      {
        eyebrow: 'Before you book',
        title: 'The four questions worth asking any operator',
        blocks: [
          {
            kind: 'cards',
            columns: 2,
            cards: [
              {
                eyebrow: 'Question one',
                title: '"Can you send me the licence card?"',
                body:
                  'The single most useful question in this category. It costs an operator nothing to send and most do ' +
                  'not. A refusal, or a vague answer about privacy, tells you what you need to know.',
              },
              {
                eyebrow: 'Question two',
                title: '"Is the guide examined in this language, or do they just speak it?"',
                body:
                  'The card names the examined languages. A guide who "speaks some Spanish" is a different ' +
                  'proposition from one examined in it, and you are entitled to know which you are buying.',
              },
              {
                eyebrow: 'Question three',
                title: '"Does the fee change if the day runs long?"',
                body:
                  'It should not, within reason, and the answer should be a rule rather than a shrug. Ours: a half ' +
                  'day extended becomes a full day; a full day running over by an hour is left alone.',
              },
              {
                eyebrow: 'Question four',
                title: '"Do you take commission from shops?"',
                body:
                  'Ask it directly. In Jaipur and Agra the commission chain around a tourist is long and well ' +
                  'practised. A licensed guide on a fixed day rate has no stake in where you buy, and will say so ' +
                  'plainly.',
              },
            ],
          },
        ],
      },
      {
        eyebrow: 'How much notice',
        title: 'What each language needs',
        blocks: [
          {
            kind: 'table',
            caption: 'Notice period and day rate by language',
            columns: ['Language', 'Notice', 'Full day', 'Half day'],
            rows: languagesByRate().map((l) => [
              `${l.name} — ${l.nativeName}`,
              l.noticeNote,
              R(l.dayRate),
              R(l.halfDayRate),
            ]),
          },
        ],
      },
      {
        eyebrow: 'Where',
        title: 'Start with the city you are in',
        blocks: [
          {
            kind: 'links',
            items: GUIDE_CITY_ORDER.map((k) => ({
              href: `/${GUIDE_CITIES[k].slug}`,
              label: `Hire a guide in ${cityName(k)}`,
              meta: GUIDE_CITIES[k].state,
            })),
          },
          { kind: 'mosaic', items: cityMosaic() },
        ],
      },
    ],
    faqTitle: 'Hiring a guide',
    faqs: [
      {
        question: 'How far in advance should I book a tour guide in India?',
        answer:
          'English and Hindi guides are usually available same-day or next-day. French, German, Spanish, Italian and ' +
          'Russian want 24 to 48 hours. Japanese, Mandarin and Portuguese want 48 to 72, and more between October and ' +
          'March when the season is at its heaviest. If your dates are fixed and the language matters, book before you ' +
          'fly rather than at the hotel desk.',
      },
      {
        question: 'Can I hire a guide for just one monument?',
        answer:
          'You can, but the economics rarely favour it. Guides are hired by the half or full day, so a single ' +
          'monument costs the same as three. The sensible unit is a half day with two or three sights in it, which is ' +
          'what every city itinerary on this site is built around.',
      },
      {
        question: 'Do I need to book a car as well?',
        answer:
          'In Delhi and Jaipur, almost certainly — the monuments are kilometres apart and the guide has no vehicle. ' +
          'In Varanasi and Rishikesh, much less so, because the day is mostly on foot. In Agra it depends on whether ' +
          'Fatehpur Sikri is in the plan. Each city page says which, and we would rather tell you to skip the car ' +
          'than sell you one you will not use.',
      },
      {
        question: 'What if I do not get on with the guide?',
        answer:
          'Call us during the day rather than enduring it. We would far rather replace a guide at lunchtime than ' +
          'read about it afterwards, and on a multi-day booking we will change the guide for the following day ' +
          'without an argument. This is also the practical argument for booking through someone rather than hiring at ' +
          'a gate: there is a number to ring.',
      },
      {
        question: 'Should I tip the guide, and how much?',
        answer:
          '₹300 to ₹500 at the end of a full day is customary in India if you were happy with it, and ₹500 to ₹1,000 ' +
          'on a multi-day tour. It is not compulsory, the day rate is complete without it, and no guide will behave ' +
          'differently if you do not. We name a figure because "tipping is appreciated" is no help to someone who has ' +
          'not travelled here before.',
      },
    ],
    related: [
      { href: '/tour-guide-charges', label: 'The published rate card', meta: 'Commercial' },
      { href: '/licensed-tour-guides-india', label: 'What the licence is', meta: 'Trust' },
      { href: '/our-tour-guides', label: 'The guides', meta: 'Trust' },
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/private-tour-with-guide-and-driver', label: 'Guide, vehicle and driver', meta: 'One price' },
      { href: '/tour-guide-reviews', label: 'Reviews', meta: 'Trust' },
    ],
    ctaTitle: 'Send the dates and see what comes back',
    ctaBody:
      'City, dates, language, half or full day. You should get a name, a total, a pickup time and a licence card — ' +
      'and if you do not, ask any operator why not.',
  };
}

/* ------------------------------------------------------------------ *
 * /our-tour-guides
 * ------------------------------------------------------------------ */

function rosterSpec() {
  const langs = languagesByRate();
  return {
    path: '/our-tour-guides',
    layer: 'Trust',
    hero: '/images/sightseeing/Amritsar/Golden_Temple.jpg',
    heroAlt: 'The Harmandir Sahib, Amritsar',
    eyebrow: 'The guides',
    title: 'Our tour guides —',
    titleAccent: 'languages, regions and credentials',
    lead:
      'Every guide we book holds a Ministry-of-Tourism Regional Level Guide licence for the region they work in and ' +
      'the languages they are examined in. This page sets out the bench by language and region, and what the ' +
      'credential means. It does not list individual guides by name, and the reason for that is on the page rather ' +
      'than left to inference.',
    chips: [
      { label: 'Languages', value: String(langs.length) },
      { label: 'Cities', value: String(GUIDE_CITY_ORDER.length) },
      { label: 'Licence', value: 'Regional Level Guide' },
      { label: 'Card sent', value: 'Before you pay' },
    ],
    stickyPrice: 'Licence sent first',
    stickyLabel: 'Our guides',
    ctaLabel: 'Request a guide',
    waText: 'Hi Triveni Cabs, please send me the details and licence of an available guide. City: ___. Language: ___. Dates: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'Our guides' },
    ],
    sections: [
      {
        eyebrow: 'Why there are no profiles here',
        title: 'What this page does not do, and why',
        blocks: [
          {
            kind: 'callout',
            title: 'No names, no photographs, no invented specialisms',
            paragraphs: [
              'The obvious thing to put on a page called "our tour guides" is a grid of faces with names, years of ' +
                'experience and a line about each one’s speciality. We have not, because we would have had to make it ' +
                'up — and a fabricated roster is the most damaging kind of invention, since it is precisely the thing ' +
                'a customer relies on when deciding whom to trust with their day.',
              'What we can tell you is true and checkable: the licence every guide holds, which regions and languages ' +
                'the bench covers, and the name and licence card of the specific guide assigned to your booking — ' +
                'sent to you on WhatsApp before any money changes hands. That is a better guarantee than a profile ' +
                'page, because it is about the person who will actually meet you.',
              'If and when individual guides agree to be named and photographed here, this is where they will go, ' +
                'with their licence numbers. Until then the page says what it knows.',
            ],
          },
        ],
      },
      {
        eyebrow: 'The credential',
        title: 'What every guide on this bench holds',
        blocks: [
          {
            kind: 'licence',
            paragraphs: [
              LICENCE_BASIS.what,
              LICENCE_BASIS.howToVerify,
              LICENCE_BASIS.whyItMatters,
            ],
          },
        ],
      },
      {
        eyebrow: 'By language',
        title: 'The ten languages, and what each is for',
        intro:
          'The notice column is the honest one. Where a language is thin we say so, and we would rather tell you ' +
          'before you book than substitute an English-speaking guide on the morning.',
        blocks: [
          {
            kind: 'table',
            caption: 'Guide languages, markets, notice periods and rates',
            columns: ['Language', 'Who it serves', 'Notice', 'Full day'],
            rows: langs.map((l) => [
              `${l.name} — ${l.nativeName}`,
              l.markets,
              l.noticeNote,
              R(l.dayRate),
            ]),
          },
          { kind: 'marquee', languages: allLanguages() },
        ],
      },
      {
        eyebrow: 'By region',
        title: 'Which licence covers which city',
        intro:
          'Licences are regional. This is why a Golden Triangle tour changes guide at the Rajasthan line and keeps ' +
          'the same car and driver throughout.',
        blocks: [
          {
            kind: 'cards',
            columns: 2,
            cards: [
              {
                eyebrow: 'Northern Region',
                title: 'Delhi, Agra, Varanasi, Amritsar, Rishikesh',
                body:
                  LICENCE_BASIS.regions.north +
                  '. One guide can legitimately cover all five of these cities, and several of our longer bookings do exactly that.',
                image: '/images/sightseeing/Delhi/Delhi_hero_section.jpg',
                imageAlt: 'The Red Fort, Delhi',
              },
              {
                eyebrow: 'Rajasthan',
                title: 'Jaipur, Jodhpur, Udaipur',
                body:
                  LICENCE_BASIS.regions.rajasthan +
                  '. A Northern Region licence does not cover these cities, and a guide who claims otherwise is telling you something untrue.',
                image: '/images/sightseeing/Jaipur/amber_fort.jpg',
                imageAlt: 'Amber Fort, Jaipur',
              },
            ],
          },
          {
            kind: 'links',
            items: GUIDE_CITY_ORDER.map((k) => ({
              href: `/${GUIDE_CITIES[k].slug}`,
              label: `Guides in ${cityName(k)}`,
              meta: GUIDE_CITIES[k].licenceRegion.split(' ')[0],
            })),
          },
          { kind: 'mosaic', items: cityMosaic() },
        ],
      },
    ],
    faqTitle: 'About the guides',
    faqs: [
      {
        question: 'Why do you not list your guides by name?',
        answer:
          'Because we would have to invent the list. Nobody on this bench has yet agreed to be named and ' +
          'photographed on a public page, and publishing a roster of plausible-sounding guides with specialisms ' +
          'attached would be a fabrication — the same kind this site removed when it deleted 128 invented customer ' +
          'reviews from its own markup. What you get instead is the name and licence card of the actual guide ' +
          'assigned to your booking, before you pay.',
      },
      {
        question: 'Can I request a female guide?',
        answer:
          'Yes, and it is worth asking early. Female guides hold the same Regional Level Guide licence and the bench ' +
          'is smaller, so give us 24 to 48 hours rather than asking on the day. If we cannot field one on your dates ' +
          'we will tell you that rather than confirming and hoping.',
      },
      {
        question: 'Can I speak to the guide before the tour?',
        answer:
          'Yes. Once a booking is confirmed we can put you in touch on WhatsApp, which is the sensible thing to do if ' +
          'you have a specific interest — a particular period, a photography plan, somebody in the group who needs a ' +
          'shorter day. It is also the simplest way to satisfy yourself about the language before you arrive.',
      },
      {
        question: 'Will I get the same guide for a multi-day booking?',
        answer:
          'Within one licensing region, yes — that is the normal arrangement and the better one, because the guide ' +
          'learns what your group is interested in. Across the Rajasthan border the guide changes by law. The vehicle ' +
          'and driver stay with you throughout either way.',
      },
      {
        question: 'What experience do your guides have?',
        answer:
          'The licence is the claim we can make: a Ministry-of-Tourism examination in the history and monuments of a ' +
          'named region, in named languages, plus the training course that precedes it. We are not going to publish ' +
          'an average years-of-experience figure, because we have not measured one. If experience on a particular ' +
          'circuit matters to you, say so when booking and ask the guide directly when we introduce you.',
      },
    ],
    related: [
      { href: '/licensed-tour-guides-india', label: 'What the licence is', meta: 'Trust' },
      { href: '/tour-guide-reviews', label: 'Reviews', meta: 'Trust' },
      { href: '/how-to-hire-a-tour-guide-in-india', label: 'How to hire a guide', meta: 'How-to' },
      { href: '/tour-guide-charges', label: 'The published rate card', meta: 'Commercial' },
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/private-tour-with-guide-and-driver', label: 'Guide, vehicle and driver', meta: 'One price' },
    ],
    ctaTitle: 'Ask for a guide and we will send you theirs',
    ctaBody:
      'City, language and dates. What comes back is a name, a licence card and a total — for the person who will ' +
      'actually meet you, not a profile page.',
  };
}

/* ------------------------------------------------------------------ *
 * /tour-guide-reviews
 * ------------------------------------------------------------------ */

function reviewsSpec() {
  const rating = VERIFIED;
  return {
    path: '/tour-guide-reviews',
    layer: 'Trust',
    hero: '/images/sightseeing/Agra/Agra_Hero_section.jpg',
    heroAlt: 'The Taj Mahal at dawn',
    eyebrow: 'Reviews',
    title: 'Tour guide reviews —',
    titleAccent: 'and what we will not publish',
    lead: rating
      ? `Triveni Cabs holds ${rating.ratingValue} from ${rating.reviewCount.toLocaleString('en-IN')} reviews on its ` +
        `Google Business Profile, read on ${new Date(rating.asOf).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. ` +
        `That is a rating of the transport and tour service as a whole, it is the only rating on this page, and you ` +
        `can read every one of those reviews on Google rather than taking our word for the number.`
      : 'We publish no rating on this page, because there is no verified figure to publish. That is the honest state of it.',
    chips: rating
      ? [
          { label: 'Rating', value: `${rating.ratingValue} / 5` },
          { label: 'Reviews', value: rating.reviewCount.toLocaleString('en-IN') },
          { label: 'Source', value: 'Google Business Profile' },
          { label: 'Per-guide reviews', value: 'None yet' },
        ]
      : [],
    stickyPrice: rating ? `${rating.ratingValue} / 5` : '',
    stickyLabel: 'Reviews',
    ctaLabel: 'Book and tell us how it went',
    waText: 'Hi Triveni Cabs, I would like to book a licensed guide. City: ___. Language: ___. Dates: ___.',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Tour guides', href: '/tour-guide' },
      { label: 'Reviews' },
    ],
    sections: [
      {
        eyebrow: 'The rating',
        title: 'What we can actually verify',
        blocks: [
          {
            kind: 'prose',
            paragraphs: rating
              ? [
                  `${rating.ratingValue} out of 5, from ${rating.reviewCount.toLocaleString('en-IN')} reviews on the ` +
                    `Google Business Profile for Triveni Cabs, as shown on ` +
                    `${new Date(rating.asOf).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. ` +
                    `It covers the whole business — airport transfers, outstation trips, tempo hire and guided tours — ` +
                    `rather than the guide service specifically, and we are not going to present it as though it were ` +
                    `a guide rating.`,
                  'It is also a figure you can check in about ten seconds, which is the entire point of citing a ' +
                    'source rather than a number. Search for the business on Google, open the profile, and read the ' +
                    'reviews yourself — including the ones that are not five stars.',
                ]
              : ['There is no verified rating to publish at present.'],
          },
          {
            kind: 'callout',
            title: 'Why there are no individual guide testimonials on this page',
            paragraphs: [
              'Because we do not have any that are real. In October 2026 this site was carrying 128 invented customer ' +
                'reviews in its structured markup — named authors, written bodies, dates computed on each build so ' +
                'they would not all look like the same day — along with a templated review block that put the same ' +
                'reviewer, the same date and the same words on 180 different route pages. All of it has been removed.',
              'Putting a fresh set of invented testimonials on a page about trust would be worse than leaving it ' +
                'empty. Fabricated reviews are a Google spam-policy violation in their own right, they put every rich ' +
                'result the site earns at risk, and as trust signals they are worth nothing the moment anyone looks ' +
                'closely. So this section stays as it is until there are collected, attributable, dated reviews from ' +
                'guide customers to put in it.',
              'If you have taken a guided day with us, the most useful thing you can do is leave a review on the ' +
                'Google profile, where it is attributable and cannot be written by us.',
            ],
          },
        ],
      },
      {
        eyebrow: 'The competitive point',
        title: 'What the rest of this category shows',
        blocks: [
          {
            kind: 'table',
            caption: 'What competing guide-hire pages publish',
            columns: ['', 'Price published', 'Guides named', 'Reviews shown'],
            rows: [
              ['The two specialists on page one for guide hire in India', 'No — one keeps a separate fee sheet, the other says "below tariff"', 'No', 'None at all'],
              ['The large tour marketplaces', 'Yes, per person', 'Sometimes, with licence', 'Thousands, verified'],
              ['This site', `Yes — ${R(1200)} to ${R(3000)} a day, published`, 'At booking, with the licence card', `${rating ? `${rating.ratingValue} from ${rating.reviewCount} on Google` : 'None verified'}`],
            ],
          },
          {
            kind: 'prose',
            paragraphs: [
              'The marketplaces win this comparison on reviews and will keep winning it, because review volume at ' +
                'that scale cannot be caught by a regional operator in a year. What the two specialists holding page ' +
                'one for guide hire in India show is nothing: no price, no named guide, no review, no answered ' +
                'question. That is the gap this part of the site is built in, and reviews are the one piece of it we ' +
                'cannot write our way into.',
            ],
          },
        ],
      },
      {
        eyebrow: 'Instead of testimonials',
        title: 'Four things you can check before you pay',
        blocks: [
          {
            kind: 'cards',
            columns: 2,
            cards: [
              {
                eyebrow: 'Checkable',
                title: 'The licence card',
                body:
                  'Sent on WhatsApp at confirmation, before money changes hands. Number, issuing region, examined ' +
                  'languages and photograph. Check the photograph against the person who meets you.',
                href: '/licensed-tour-guides-india',
                linkLabel: 'How to read a licence',
              },
              {
                eyebrow: 'Checkable',
                title: 'The published price',
                body:
                  'The whole rate card is on this site, by language, with the half-day rule written out so you can ' +
                  'check the arithmetic. Neither page-one competitor publishes a figure at all.',
                href: '/tour-guide-charges',
                linkLabel: 'The rate card',
              },
              {
                eyebrow: 'Checkable',
                title: 'The monument fees',
                body:
                  'Every city page lists its monuments with entry fees, opening hours and closed days, sourced from ' +
                  'this site’s own monument guides so you can trace each figure.',
                href: '/tour-guide',
                linkLabel: 'Pick a city',
              },
              {
                eyebrow: 'Checkable',
                title: 'The Google profile',
                body: rating
                  ? `${rating.ratingValue} from ${rating.reviewCount.toLocaleString('en-IN')} reviews, read on Google ` +
                    `rather than quoted from us. Including the ones that are not five stars.`
                  : 'No verified rating at present.',
              },
            ],
          },
          { kind: 'mosaic', items: cityMosaic() },
        ],
      },
    ],
    faqTitle: 'Reviews',
    faqs: [
      {
        question: 'What is Triveni Cabs rated?',
        answer: rating
          ? `${rating.ratingValue} out of 5 from ${rating.reviewCount.toLocaleString('en-IN')} reviews on its Google ` +
            `Business Profile, read on ${new Date(rating.asOf).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. ` +
            `That covers the whole business rather than the guide service alone. We publish no other rating, and ` +
            `specifically we do not publish the figure that used to appear on this site’s own reviews page, because ` +
            `nobody verified it.`
          : 'There is no verified rating for us to publish at present.',
      },
      {
        question: 'Why are there no customer testimonials on this page?',
        answer:
          'Because there are none that are genuine. This site previously carried 128 invented reviews in its ' +
          'structured data and a templated review block repeated across 180 pages, and all of it was removed. We are ' +
          'not going to replace invented reviews with different invented reviews on the page whose whole subject is ' +
          'whether we can be trusted. When there are collected, dated, attributable reviews from guide customers, ' +
          'they will appear here.',
      },
      {
        question: 'How do I leave a review?',
        answer:
          'On the Google Business Profile for Triveni Cabs, where it is attributable to you and cannot be edited by ' +
          'us. That is worth considerably more than a quote on our own website, both to the next traveller reading it ' +
          'and to us.',
      },
      {
        question: 'Do you have reviews for individual guides?',
        answer:
          'Not yet, and we will not invent them. Per-guide reviews are the right thing to build and they take time: ' +
          'they need to be collected after the day, tied to the guide who worked it, and published with dates. Until ' +
          'that exists, the honest answer to "is this guide any good" is the licence card, the published price, and ' +
          'the fact that you can speak to them before the tour.',
      },
    ],
    related: [
      { href: '/licensed-tour-guides-india', label: 'What the licence is', meta: 'Trust' },
      { href: '/our-tour-guides', label: 'The guides', meta: 'Trust' },
      { href: '/tour-guide-charges', label: 'The published rate card', meta: 'Commercial' },
      { href: '/how-to-hire-a-tour-guide-in-india', label: 'How to hire a guide', meta: 'How-to' },
      { href: '/tour-guide', label: 'Hire a tour guide in India', meta: 'Hub' },
      { href: '/reviews', label: 'All Triveni Cabs reviews', meta: 'Site' },
    ],
    ctaTitle: 'Judge it on what you can check',
    ctaBody:
      'The licence card, the published rate and a guide you can speak to before the day. Send your dates and see ' +
      'what comes back.',
  };
}

/* ------------------------------------------------------------------ */

export const GUIDE_PAGE_SPECS = {
  'tour-guide-charges': rateCardSpec,
  'private-tour-with-guide-and-driver': guideAndDriverSpec,
  'licensed-tour-guides-india': licenceSpec,
  'how-to-hire-a-tour-guide-in-india': howToSpec,
  'our-tour-guides': rosterSpec,
  'tour-guide-reviews': reviewsSpec,
};

export function getGuidePageSpec(slug) {
  const fn = GUIDE_PAGE_SPECS[slug];
  return fn ? fn() : null;
}

export const GUIDE_PAGE_SLUGS = Object.keys(GUIDE_PAGE_SPECS);
