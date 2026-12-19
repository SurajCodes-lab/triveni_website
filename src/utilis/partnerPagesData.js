// The commercial utility pages (new-pages list, phase 6, 19 December 2026):
// /attach-your-car, /driver-application and /b2b-rates. Each describes the
// arrangement and takes an application or an enquiry through the lead endpoint
// and WhatsApp. The business has not yet supplied a driver or vehicle
// requirements list or a separate agent card, so the pages state only what the
// law asks of any commercial passenger vehicle and its driver, and the public
// card from pricing.js as the reference for partners; nothing else is typed.
import { PER_KM, OUTSTATION_MIN_KM, LOCAL_PACKAGE, rupees } from './pricing';
import { rateFrom } from './groupVehicleRates';
import { routeExists } from '@/lib/seo/route-exists';
import { getSpeakableSchema, getArticleSchema, getTodayDate, getHowToSchema } from '@/lib/seo/speakable-helpers';
import { getContentUpdatedOn } from '@/lib/seo/content-updates';

const SITE_URL = 'https://www.trivenicabs.in';
const PHONE = '7668570551';

const RECORDS = {
  'attach-your-car': {
    slug: 'attach-your-car', formType: 'attach-your-car', badge: 'Vehicle owners',
    kicker: 'For vehicle owners · North India',
    title: 'Attach Your Car with Triveni Cabs',
    lead: 'Sedans, SUVs, Innova Crystas, tempo travellers and coaches · commercial registration · a verified driver · trips in your city as demand comes',
    highlight: 'Trips in your city', highlightNote: 'dispatch offers the bookings; you take the ones that fit',
    image: '/images/bus/fleet.png', imageAlt: 'The Triveni Cabs fleet line-up', inset: { src: '/images/tempo/17_seater.jpg', alt: '17-seater tempo traveller' },
    specs: [{ label: 'Vehicles', value: 'Car to coach' }, { label: 'Region', value: 'North India' }, { label: 'Papers', value: 'Commercial' }],
    stats: [{ value: '5', label: 'vehicle classes dispatch books: sedan, SUV, Innova, tempo, coach' }, { value: 'North', label: 'India: Delhi NCR, UP, Uttarakhand, Rajasthan, Punjab, Himachal' }, { value: '24x7', label: 'dispatch, so trips come at every hour' }, { value: '1', label: 'form, then a call from dispatch' }],
    intro: 'Triveni Cabs runs its bookings on cars and group vehicles attached from owners across North India. If you own a commercial-registered sedan, SUV, Innova Crysta, tempo traveller or coach with a driver, the form below is the first step: dispatch calls back, checks the vehicle\'s papers and the driver\'s licence, and starts offering trips in your city as bookings come. Nothing is promised about volume on this page; what is offered is a place on the roster and the bookings that match the vehicle and the city.',
    sections: [
      { kicker: 'What is needed', title: 'What the vehicle must have', paras: ['The page lists only what the law asks of any vehicle that carries paying passengers; dispatch confirms the rest on the call.'], list: ['Commercial (yellow-plate) registration and the permit for the class of vehicle', 'A valid fitness certificate, insurance and pollution certificate', 'A driver with a valid licence for the class, and the badge or endorsement where the state requires one', 'Air conditioning in working order and a clean, roadworthy vehicle', 'A phone that dispatch can reach, since bookings are confirmed by call and WhatsApp'] },
      { kicker: 'How it works', title: 'From the form to the first trip', steps: [{ title: 'Send the details', text: 'The form below: your name, number, city and the vehicle. Or WhatsApp the same to dispatch.' }, { title: 'Dispatch calls', text: 'A conversation about the vehicle, the city and the hours you can run; the papers are checked.' }, { title: 'On the roster', text: 'Bookings that fit the vehicle and the city are offered to you; you take the ones that suit.' }, { title: 'Each trip in writing', text: 'The fare, the pickup and the customer\'s details come in writing before every trip; settlement for each trip is as agreed in writing.' }] },
      { kicker: 'The fares', title: 'What the customer pays, for reference', paras: [`The public card is the fare the customer sees on every page of this site: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga or SUV, ₹${PER_KM.innova}/km for an Innova Crysta, from ₹${rateFrom('deluxe', 12)}/km for a 12-seater tempo traveller, on a ${OUTSTATION_MIN_KM} km a day minimum; ${rupees(LOCAL_PACKAGE.base.sedan)} for a 4 hour / ${LOCAL_PACKAGE.includedKm} km half day in a sedan. The owner's share for a trip is set out in writing when the vehicle is attached, not on this page.`] },
    ],
    faqs: [
      { question: 'Which vehicles can be attached?', answer: 'Commercial-registered sedans (Dzire, Etios, Amaze and the like), SUVs and MPVs (Ertiga, Innova Crysta), tempo travellers from 12 to 26 seats, and coaches, anywhere in North India where the site takes bookings: Delhi NCR, Uttar Pradesh, Uttarakhand, Rajasthan, Punjab and Himachal Pradesh.' },
      { question: 'Can I attach a private (white-plate) car?', answer: 'No. A vehicle that carries paying passengers has to be commercially registered with the permit for its class, and insured as such; that is the law, not a house rule.' },
      { question: 'Do I have to drive it myself?', answer: 'No. The vehicle can come with your own driver, who must hold a valid licence for the class and the badge where the state requires one. Owners who drive themselves are welcome too.' },
      { question: 'How many trips will I get?', answer: 'That depends on the city, the vehicle and the season, and the page makes no promise about it. Dispatch offers bookings as they come; a vehicle that is available at short notice and keeps its papers current is offered more.' },
      { question: 'How and when am I paid?', answer: 'Per trip, as set out in writing when the vehicle is attached. The fare the customer pays is on the written booking, so what the owner receives for it is never a surprise.' },
      { question: 'How do I apply?', answer: `The form on this page, or WhatsApp your name, city and vehicle to ${PHONE}. Dispatch calls back to take it from there.` },
    ],
    cta: { title: 'Attach your vehicle', lede: 'Send the details; dispatch calls back, checks the papers and puts the vehicle on the roster for your city.' },
    waText: 'Hi, I want to attach my vehicle with Triveni Cabs. Here are the details:',
    links: [{ href: '/driver-application', label: 'Drive with us' }, { href: '/b2b-rates', label: 'Agent and B2B rates' }, { href: '/vehicles', label: 'The fleet' }, { href: '/about', label: 'About Triveni Cabs' }, { href: '/contact', label: 'Contact' }],
    meta: { title: 'Attach Your Car with Triveni Cabs | Sedan to Coach, North India', description: 'Attach a commercial-registered sedan, SUV, Innova Crysta, tempo traveller or coach with Triveni Cabs. What the vehicle must have, how the roster works, every trip in writing. Apply on the page or call 7668570551.', keywords: 'attach car with travel agency, attach taxi with company, attach innova crysta, attach tempo traveller, car attachment delhi ncr, attach vehicle for outstation' },
  },
  'driver-application': {
    slug: 'driver-application', formType: 'driver-application', badge: 'Drivers',
    kicker: 'For drivers · North India',
    title: 'Drive with Triveni Cabs',
    lead: 'A valid commercial licence · highway and hill experience welcome · outstation, local and group trips · the fare and the pickup in writing before every trip',
    highlight: 'Apply in two minutes', highlightNote: 'dispatch calls back',
    image: '/images/car/swift_dzire.jpg', imageAlt: 'A Triveni Cabs sedan with its driver', inset: { src: '/images/tempo/12_seater.jpg', alt: '12-seater tempo traveller' },
    specs: [{ label: 'Licence', value: 'Commercial' }, { label: 'Trips', value: 'Local to hills' }, { label: 'Region', value: 'North India' }],
    stats: [{ value: '3', label: 'kinds of work: local packages, outstation, group vehicles' }, { value: '24x7', label: 'dispatch; trips at every hour' }, { value: '6', label: 'states: Delhi NCR, UP, Uttarakhand, Rajasthan, Punjab, Himachal' }, { value: '1', label: 'form, then a call' }],
    intro: 'Triveni Cabs is looking for drivers in the cities it serves: for the local packages by the hour, the outstation corridors out of Delhi and the other hubs, and the tempo travellers and coaches that carry groups to the hills and the pilgrimage circuits. The form below is the application; dispatch calls back, checks the licence and the documents, and adds you to the roster for your city. The page lists what the law requires of a commercial driver and what the work is; the rest is settled on the call and in writing.',
    sections: [
      { kicker: 'What is needed', title: 'What a driver must have', paras: ['Only what the law asks of anyone who drives paying passengers; dispatch takes the rest on the call.'], list: ['A valid driving licence for the class of vehicle, with the commercial endorsement or badge where the state requires one', 'Proof of identity and address', 'A phone that dispatch can reach, for bookings by call and WhatsApp', 'For hill routes: experience on mountain roads, since the Himachal and Uttarakhand corridors are given to drivers who know them', 'For group vehicles: the licence class for a tempo traveller or a coach'] },
      { kicker: 'The work', title: 'What the trips are', paras: [`Three kinds. Local packages by the hour in the city: a car and its driver kept for a morning or a day, waiting at every stop. Outstation corridors: Delhi to Agra, Jaipur, Haridwar, Chandigarh, Shimla, Manali and the rest, one way or round trip, billed on a ${OUTSTATION_MIN_KM} km a day minimum. Group vehicles: tempo travellers and coaches for weddings, corporate groups, school trips and the pilgrimage circuits. Every trip comes with the fare, the pickup and the customer's details in writing before it starts, and the driver's night allowance on an overnight trip is on the booking.`] },
      { kicker: 'How it works', title: 'From the form to the roster', steps: [{ title: 'Apply', text: 'The form below: your name, number, city, the licence class and the vehicles you drive. Or WhatsApp the same.' }, { title: 'Dispatch calls', text: 'A conversation about the city, the hours and the routes you know; the licence and the documents are checked.' }, { title: 'On the roster', text: 'Trips that match your city and licence are offered; you take the ones that fit.' }, { title: 'Each trip in writing', text: 'Fare, pickup, customer and anything at actual, before the trip; payment for the trip as agreed in writing.' }] },
    ],
    faqs: [
      { question: 'Do I need my own car to apply?', answer: 'No. Drivers without a vehicle are placed on attached vehicles whose owners need a driver, and on the group vehicles. Owners who drive their own vehicle apply on the attach-your-car page instead.' },
      { question: 'Which licence do I need?', answer: 'A valid licence for the class you will drive, with the commercial endorsement or badge where the state requires one: LMV with the transport endorsement for cars, the heavier class for a tempo traveller or a coach.' },
      { question: 'Where are drivers needed?', answer: 'In the cities this site serves: Delhi NCR first, then Agra, Jaipur, Chandigarh, Dehradun, Haridwar, Rishikesh, Shimla, Manali, Amritsar, Lucknow and the other hubs. Say your city on the form.' },
      { question: 'Is the work full-time?', answer: 'It is per trip. Drivers who are available at short notice and at odd hours are offered more; there is no fixed shift and no promise of a fixed number of trips on this page.' },
      { question: 'What about hill routes?', answer: 'The Himachal and Uttarakhand corridors, and the Char Dham circuit, go to drivers who know mountain roads; if that is you, say so on the form, since those trips are the longer ones.' },
      { question: 'How do I apply?', answer: `The form on this page, or WhatsApp your name, city and licence class to ${PHONE}. Dispatch calls back.` },
    ],
    cta: { title: 'Apply to drive', lede: 'Send the form; dispatch calls back, checks the licence and adds you to the roster for your city.' },
    waText: 'Hi, I want to drive with Triveni Cabs. Here are my details:',
    links: [{ href: '/attach-your-car', label: 'Attach your car' }, { href: '/b2b-rates', label: 'Agent and B2B rates' }, { href: '/about', label: 'About Triveni Cabs' }, { href: '/contact', label: 'Contact' }],
    meta: { title: 'Driver Application | Drive with Triveni Cabs, North India', description: 'Apply to drive with Triveni Cabs: local packages, outstation corridors and group vehicles across North India. What a commercial driver needs, how the roster works, every trip in writing. Apply on the page or call 7668570551.', keywords: 'taxi driver job delhi, driver vacancy cab company, commercial driver application, driver job outstation, tempo traveller driver job, driver recruitment noida gurgaon' },
  },
  'b2b-rates': {
    slug: 'b2b-rates', formType: 'b2b-enquiry', badge: 'Agents and corporates',
    kicker: 'For travel agents, hotels and corporates',
    title: 'Agent and B2B Rates',
    lead: `The public card as the reference: ₹${PER_KM.sedan}/km sedan, ₹${PER_KM.innova}/km Innova Crysta, from ₹${rateFrom('deluxe', 12)}/km tempo traveller · a written partner quote for the volume and the routes · one dispatch number`,
    highlight: 'Written partner quote', highlightNote: 'for the routes and the volume you bring',
    image: '/images/tempo/20_seater.jpg', imageAlt: 'A 20-seater luxury tempo traveller', inset: { src: '/images/car/innova_crysta.jpg', alt: 'Innova Crysta' },
    specs: [{ label: 'Sedan', value: `₹${PER_KM.sedan}/km` }, { label: 'Innova', value: `₹${PER_KM.innova}/km` }, { label: 'Tempo', value: `₹${rateFrom('deluxe', 12)}/km` }],
    stats: [{ value: `₹${PER_KM.sedan}`, label: 'per km, sedan, the public card' }, { value: `₹${PER_KM.innova}`, label: 'per km, Innova Crysta' }, { value: `₹${rateFrom('deluxe', 12)}`, label: 'per km, 12-seater tempo traveller' }, { value: `${OUTSTATION_MIN_KM} km`, label: 'a day minimum, outstation' }],
    intro: `Travel agents, hotels and corporates book Triveni Cabs for their guests and their people across North India, and this page is the way in. There is no separate printed agent card: the public card is the reference every partner starts from, and the partner's own terms for the routes and the volume they bring are set out in a written quote. The card: ₹${PER_KM.sedan}/km for a sedan, ₹${PER_KM.ertiga}/km for an Ertiga or SUV, ₹${PER_KM.innova}/km for an Innova Crysta, on a ${OUTSTATION_MIN_KM} km a day minimum; ${rupees(LOCAL_PACKAGE.base.sedan)}, ${rupees(LOCAL_PACKAGE.base.ertiga)} and ${rupees(LOCAL_PACKAGE.base.innova)} for the 4 hour / ${LOCAL_PACKAGE.includedKm} km half day; tempo travellers from ₹${rateFrom('deluxe', 12)}/km for 12 seats to ₹${rateFrom('deluxe', 26)}/km for the 26-seater Maharaja, billed both ways.`,
    sections: [
      { kicker: 'The reference card', title: 'What every partner quote starts from', table: { head: ['Vehicle', 'Outstation', `Half day, 4 hr / ${LOCAL_PACKAGE.includedKm} km`, 'Basis'], rows: [['Sedan (Dzire)', `₹${PER_KM.sedan}/km`, rupees(LOCAL_PACKAGE.base.sedan), `${OUTSTATION_MIN_KM} km a day minimum`], ['Ertiga / SUV', `₹${PER_KM.ertiga}/km`, rupees(LOCAL_PACKAGE.base.ertiga), `${OUTSTATION_MIN_KM} km a day minimum`], ['Innova Crysta', `₹${PER_KM.innova}/km`, rupees(LOCAL_PACKAGE.base.innova), `${OUTSTATION_MIN_KM} km a day minimum`], ['Tempo traveller, 12 seats', `₹${rateFrom('deluxe', 12)}/km`, rupees(LOCAL_PACKAGE.base.tempo), 'both ways, 300 km a day minimum'], ['Tempo traveller, 17 seats', `₹${rateFrom('deluxe', 17)}/km`, '—', 'both ways, 300 km a day minimum'], ['Maharaja, 26 seats', `₹${rateFrom('deluxe', 26)}/km`, '—', 'both ways, 300 km a day minimum']] }, paras: ['Fuel, the driver and AC are in every figure; tolls, parking, state taxes and the driver\'s night allowance are at actual and itemised on every booking. The partner quote states the partner\'s terms against this card; it is not printed here because it depends on the routes and the volume.'] },
      { kicker: 'Who it is for', title: 'Agents, hotels, corporates', list: ['Travel agents and tour operators booking transfers, day tours and multi-day circuits for their clients, under their own itinerary', 'Hotels and guest houses arranging airport pickups, sightseeing days and onward drops for guests', 'Corporates with a monthly flow of airport runs, employee movement and visiting-team days', 'Event managers moving wedding parties and conference groups in tempo travellers and coaches'] },
      { kicker: 'How it works', title: 'From the enquiry to the first booking', steps: [{ title: 'Send the enquiry', text: 'The form below: your company, the city, the routes and the rough monthly volume. Or WhatsApp the same.' }, { title: 'The written quote', text: 'Dispatch replies with the partner terms against the card, the invoicing arrangement and the booking channel.' }, { title: 'One number', text: 'Bookings go to dispatch by call or WhatsApp; the driver\'s details reach you and your guest before every pickup.' }, { title: 'Every trip in writing', text: 'Fare, pickup and what is at actual, on every booking; the statement for the period as agreed in the quote.' }] },
    ],
    faqs: [
      { question: 'Is there a separate agent rate card?', answer: `Not a printed one. The public card is the reference (₹${PER_KM.sedan}/km sedan, ₹${PER_KM.ertiga}/km Ertiga or SUV, ₹${PER_KM.innova}/km Innova Crysta, tempo travellers from ₹${rateFrom('deluxe', 12)}/km) and the partner's terms for its routes and volume are set out in a written quote. Nothing on this page claims a discount that has not been quoted.` },
      { question: 'Can bookings be made under the agency\'s name?', answer: 'Yes. The guest sees the driver and the vehicle; the booking, the written fare and the statement go to the agency. Tell dispatch how the pickup board and the confirmation should read.' },
      { question: 'How is billing handled?', answer: 'As set out in the written quote: per booking, or as a statement for the period, depending on the volume. Every booking carries its fare and the items at actual, so the statement reconciles line by line.' },
      { question: 'Which cities and routes?', answer: 'All of North India that this site covers: Delhi NCR and the corridors out of it, Agra, Jaipur and Rajasthan, Chandigarh and Himachal, Haridwar, Rishikesh, Dehradun and the Char Dham circuit, Amritsar, Lucknow, Varanasi and Ayodhya. A route not on the site is quoted on the same card.' },
      { question: 'Can a corporate get cars by the month?', answer: 'Yes. Monthly and corporate arrangements are quoted in writing for the flow of trips; the corporate and monthly rental pages describe how the arrangement runs, and the figures start from the same card.' },
      { question: 'How do I get the quote?', answer: `The form on this page, or WhatsApp the company, the city and the routes to ${PHONE}. The quote comes in writing.` },
    ],
    cta: { title: 'Ask for the partner quote', lede: 'The company, the city, the routes and the volume; dispatch replies in writing against the public card.' },
    waText: 'Hi, I am enquiring about agent / B2B rates for Triveni Cabs. Here are the details:',
    links: [{ href: '/corporate-transportation-service', label: 'Corporate transportation' }, { href: '/monthly-car-rental-delhi', label: 'Monthly car rental' }, { href: '/attach-your-car', label: 'Attach your car' }, { href: '/driver-application', label: 'Drive with us' }, { href: '/contact', label: 'Contact' }],
    meta: { title: 'Agent and B2B Rates | Partner Quote on the Public Card', description: `B2B and agent rates from Triveni Cabs: the public card as the reference (sedan ₹${PER_KM.sedan}/km, Innova Crysta ₹${PER_KM.innova}/km, tempo traveller from ₹${rateFrom('deluxe', 12)}/km), a written partner quote for your routes and volume, one dispatch number. Call 7668570551.`, keywords: 'b2b taxi rates, travel agent cab rates delhi, agent rate card taxi, corporate cab rates, hotel transfer partner taxi, tempo traveller b2b rates' },
  },
};

export const PARTNER_SLUGS = Object.keys(RECORDS);
export function getPartnerData(slug) {
  const r = RECORDS[slug];
  if (!r) return null;
  return { ...r, pageSlug: slug, links: r.links.filter((l) => routeExists(l.href)), others: PARTNER_SLUGS.filter((s) => s !== slug).map((s) => ({ href: `/${s}`, label: RECORDS[s].title })) };
}

export function buildPartnerMetadata(slug) {
  const d = getPartnerData(slug);
  if (!d) return { title: 'Triveni Cabs™' };
  const url = `${SITE_URL}/${d.pageSlug}`;
  const image = `${SITE_URL}${d.image}`;
  return {
    title: d.meta.title, description: d.meta.description, keywords: d.meta.keywords,
    authors: [{ name: 'Triveni Cabs™' }], creator: 'Triveni Cabs™', publisher: 'Triveni Cabs™',
    metadataBase: new URL(SITE_URL), alternates: { canonical: `/${d.pageSlug}` },
    openGraph: { title: `${d.title} | Triveni Cabs™`, description: d.meta.description, type: 'website', locale: 'en_IN', url, siteName: 'Triveni Cabs™', images: [{ url: image, width: 1200, height: 630, alt: d.title }] },
    twitter: { card: 'summary_large_image', title: `${d.title} | Triveni Cabs™`, description: d.meta.description, site: '@trivenicabs', creator: '@trivenicabs', images: [image] },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export function buildPartnerJsonLd(d) {
  const url = `${SITE_URL}/${d.pageSlug}`;
  const today = getContentUpdatedOn(`/${d.pageSlug}`) || getTodayDate();
  const speakable = getSpeakableSchema(['.speakable-headline', '.speakable-lead', '.speakable-faq-first']);
  const steps = (d.sections.find((s) => s.steps)?.steps || []).map((s) => ({ name: s.title, text: s.text }));
  const howTo = getHowToSchema({ name: `${d.title}: how it works`, description: d.cta.lede, totalTime: 'PT5M', steps });
  const article = getArticleSchema({ slug: d.pageSlug, headline: d.title, description: d.meta.description, image: d.image, datePublished: '2026-12-19', dateModified: today, authorName: 'editorial', speakableSelectors: ['.speakable-headline', '.speakable-lead', '.speakable-faq-first'] });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.title, description: d.meta.description, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', speakable },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: d.title, item: url }] },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      howTo, article,
    ],
  };
}
