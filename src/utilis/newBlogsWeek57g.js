// Week 57, batch G — Spiti, Vaishno Devi and Khatu Shyam.
//
// Spiti has nine photographs and three passing mentions; Vaishno Devi and Khatu
// Shyam had none at all. Khatu Shyam in particular is one of the most heavily
// visited pilgrimage sites in Rajasthan and the site said nothing about it.
//
// A note on the planned Punjab group: it is dropped. There is no Punjab imagery
// in the repository beyond Amritsar, which already has five posts, and a
// photo-rich page is the standard here. Topics follow the photographs.
const table = (caption, headings, rows) => `<div style="overflow-x:auto;margin:24px 0"><table style="width:100%;min-width:300px;border-collapse:collapse;border:1px solid #cbd5e1"><caption style="text-align:left;font-weight:700;padding:0 0 12px;color:#0f172a">${caption}</caption><thead><tr>${headings.map(h => `<th scope="col" style="border:1px solid #cbd5e1;background:#f1f5f9;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top;color:#0f172a">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const section = (heading, body) => `<h2>${heading}</h2>${body}`;
const faq = items => section('Questions people ask', items.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join(''));

const posts = [
  {
    slug: 'spiti-valley-guide-key-monastery-kaza-chandratal',
    title: 'Spiti Valley: Key Monastery, Kaza and the Two Ways In',
    metaTitle: 'Spiti Valley Guide: Key Monastery, Kaza & Chandratal',
    excerpt: 'The Shimla route versus the Manali route and why it matters, how long Spiti really needs, and the altitude problem nobody plans for.',
    city: 'Spiti', image: '/images/sightseeing/Spiti_Valley/Spiti_Valley_hero_section.jpg',
    tags: ['Spiti', 'Himachal', 'Key Monastery', 'Chandratal'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Spiti is a high cold desert in Himachal with Kaza as its main town at about 3,800 m. There are two ways in and the choice matters more than anything else in planning: the Shimla route via Kinnaur is open most of the year and climbs gradually, while the Manali route over Kunzum La at 4,590 m is shorter, far more dramatic and open only from roughly June to October. Spiti needs seven to ten days to do properly and the gradual Shimla approach is the one that avoids altitude sickness.</p>
${section('The two routes, and why the choice decides your trip', `<p><strong>The Shimla route</strong> runs Shimla–Narkanda–Rampur–Kinnaur–Nako–Tabo–Kaza. It follows the Sutlej then the Spiti river, climbs steadily over three or four days, and is open for most of the year barring heavy snow. Because the altitude gain is gradual, travellers arrive in Kaza acclimatised.</p><p><strong>The Manali route</strong> crosses Rohtang and then Kunzum La at 4,590 m into the Spiti valley from the west. It is shorter and the landscape is extraordinary, but it takes you from 2,000 m to 4,590 m in a single day, and it is only open roughly June to October once the snow is cleared.</p><p>The arrangement most experienced travellers use is <strong>in via Shimla, out via Manali</strong> — gradual ascent going in, the spectacular crossing on the way out when you are already acclimatised, and no backtracking. If the Manali side is closed, in and out via Shimla is the only option and is entirely fine.</p>`)}
${table('The two approaches compared', ['', 'Shimla route', 'Manali route'], [
  ['Open', 'Most of the year', 'About June to October'],
  ['Days to Kaza', 'Three to four', 'One to two'],
  ['Altitude gain', 'Gradual — the safe option', 'Abrupt — 2,000 m to 4,590 m in a day'],
  ['Highest point', 'Nako and the Kinnaur road', 'Kunzum La, 4,590 m'],
  ['Road', 'Long, exposed in Kinnaur', 'Rougher, river crossings, Rohtang traffic']])}
${section('The altitude problem', `<p>Kaza sits at about 3,800 m and the villages above it are higher — Komic and Langza are near 4,500 m. This is Ladakh territory in terms of altitude, and the same rules apply: ascend gradually where possible, rest on arrival, drink steadily, avoid alcohol for the first days.</p><p>Travellers who ride in from Manali in a day and immediately drive up to Komic are the ones who get ill. Spiti has very limited medical facilities — a small hospital in Kaza and essentially nothing beyond it — and evacuation means a long drive on mountain roads. The margin for error is smaller than in Ladakh, where Leh has a proper hospital and flights.</p>`)}
${section('Key Monastery and the gompas', `<p><strong>Key Gompa</strong> is the image most people have of Spiti: a thousand-year-old monastery stacked up a conical hill above the Spiti river, looking more like a fortress than a temple, which is what repeated raids made it. It is the largest monastery in the valley and still a working teaching centre with monks in residence. Visitors are welcome and the prayer hall, the old murals and the roof view are all open.</p><p><strong>Tabo</strong>, further down the valley, is older — founded in 996 AD — and is architecturally the opposite: low mud-brick structures on the valley floor, unremarkable from outside, with some of the finest early Buddhist wall paintings in the Himalaya inside. It is often called the Ajanta of the Himalayas and photography inside is not permitted.</p><p><strong>Dhankar</strong> is the dramatic one, perched on a crumbling spur between the Spiti and Pin rivers, slowly being abandoned as the rock gives way. A short steep walk above it leads to Dhankar Lake.</p>`)}
${section('The villages, and Chandratal', `<p>Above Kaza sit a cluster of villages that claim various records: <strong>Komic</strong> as among the highest villages with a motorable road, <strong>Hikkim</strong> with the highest post office in the world where you can post a letter, and <strong>Langza</strong> with its large Buddha statue and fields full of marine fossils from when this was the Tethys seabed.</p><p><strong>Chandratal</strong> — moon lake — is a crescent-shaped lake at about 4,300 m near Kunzum La, and is reached only when the Manali side is open. Camping there is restricted and camps sit a short walk from the lake rather than on its shore. It is cold, exposed and one of the more beautiful places in the Himalaya.</p>`)}
${section('When to go', `<p><strong>June to September</strong> is the full season with both routes open. <strong>October</strong> is clear and cold with Kunzum closing. <strong>November to May</strong> the Manali side is shut and Spiti is reachable only via Shimla — the valley becomes extremely cold, many guesthouses close, and winter Spiti is a serious undertaking for well-prepared travellers rather than a holiday.</p><p>Monsoon affects the Kinnaur section of the Shimla route badly, with landslides a regular cause of long delays in July and August.</p>`)}
${section('Getting there', `<p>From <a href="/shimla">Shimla</a> to Kaza is roughly 420 km but three to four days of driving because the road demands it. From <a href="/manali">Manali</a> it is about 200 km but crosses Kunzum La and is a hard full day when open.</p><p>Fuel is the planning constraint: the pump at Kaza is the only reliable one in the valley, and the gap from Rampur on the Shimla side is long. Mobile coverage is BSNL-only in most of the valley. Carry cash — the ATM in Kaza is frequently out of service.</p>`)}
${faq([
  ['Which route into Spiti should I take?', 'In via Shimla, out via Manali if both are open. The Shimla side ascends gradually and prevents altitude sickness; the Manali side is shorter and more dramatic but takes you to 4,590 m in a day.'],
  ['How many days does Spiti need?', 'Seven to ten including the drive in and out. Fewer than that means either rushing the valley or ascending too fast.'],
  ['Is Spiti open in winter?', 'Only via the Shimla route, and it becomes a serious cold-weather expedition rather than a holiday. Kunzum La and the Manali approach are closed from around November to June.'],
  ['Is Spiti harder than Ladakh?', 'In some ways yes. Similar altitudes but far less infrastructure, limited medical facilities and no airport, so the margin for error is smaller.']])}`,
  },
  {
    slug: 'vaishno-devi-yatra-guide-katra-trek-helicopter',
    title: 'Vaishno Devi: the Yatra from Katra, on Foot or by Helicopter',
    metaTitle: 'Vaishno Devi Guide: Katra Trek, Yatra Parchi & Helicopter',
    excerpt: 'The 12 km climb explained honestly, how the yatra slip works, what the helicopter does and does not save you, and when to avoid going.',
    city: 'Katra', image: '/images/sightseeing/Vaishno_Devi/Ardhkuwari_Cave.avif',
    tags: ['Vaishno Devi', 'Katra', 'Pilgrimage', 'Jammu'],
    category: 'Pilgrimage',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">The Vaishno Devi shrine sits at about 1,560 m in the Trikuta hills, reached by a roughly 12 km climb from Katra. Every pilgrim must obtain a free yatra parchi — a registration slip — before starting, and the climb takes four to seven hours on foot. Ponies, palkis and battery cars cover parts of the route, and a helicopter runs from Katra to Sanjichhat, which cuts out about 9.5 km but still leaves a climb of roughly 2.5 km. Katra is about 50 km from Jammu.</p>
${section('The yatra parchi, which is not optional', `<p>Registration is compulsory and free. The slip is issued at the Yatra Registration Counter in Katra, or online in advance, and it is checked at the Banganga gate where the track begins. No slip, no entry — and in peak season the counters issue a limited number per day.</p><p>The slip has a validity window, usually a few hours from issue, within which you must cross Banganga. Collecting it and then having a long lunch can mean it lapses. Registering online before travelling is the simplest route and avoids the counter queue entirely.</p>`)}
${section('The climb, described honestly', `<p>The track from Banganga to the Bhawan is about 12 km, paved throughout, lit at night, and covered in long stretches. It is a well-made path rather than a mountain trail — but it is 12 km of continuous uphill, and the gradient in the first few kilometres is the hardest part.</p><p>Four to seven hours is the normal range on foot. Fit walkers manage it faster; families with children and older pilgrims take longer and should plan for it. Most people walk through the night, starting around ten in the evening, which avoids the heat and puts them at the Bhawan for an early morning darshan.</p><p><strong>Ardhkuwari</strong>, roughly halfway, is where the goddess is held to have sheltered for nine months, and the narrow Garbh Joon cave there has its own queue which can be long. Many pilgrims break the climb here.</p><p>There is a newer alternative route via Tarakote Marg, longer but gentler and less crowded, which many walkers now prefer.</p>`)}
${table('Ways up the hill', ['', 'Covers', 'Note'], [
  ['On foot', 'Full 12 km', 'Four to seven hours; the Tarakote route is gentler'],
  ['Pony', 'Most of the route', 'Booked at fixed counters, not with individuals'],
  ['Palki', 'Full route', 'Carried by four bearers; the costliest option'],
  ['Battery car', 'Sanjichhat to Bhawan', 'Short section only, booked separately'],
  ['Helicopter', 'Katra to Sanjichhat', 'Saves about 9.5 km; roughly 2.5 km still to walk']])}
${section('What the helicopter actually saves', `<p>The helicopter runs from Katra to a helipad at Sanjichhat, a flight of a few minutes, and is the single most misunderstood part of the yatra. It does not deliver you to the shrine. From Sanjichhat there is still roughly 2.5 km of walking or a battery car ride to reach the Bhawan.</p><p>Tickets are booked online and sell out well ahead in peak season. Flights are weather-dependent and cancellations in poor visibility are common, which leaves booked pilgrims walking anyway — so the helicopter should be treated as a convenience rather than a guarantee.</p><p>For elderly pilgrims it transforms the yatra. For a fit person it saves time rather than effort.</p>`)}
${section('At the Bhawan', `<p>The shrine itself is a cave in which the goddess is represented by three natural rock formations — the pindies — rather than an idol. Darshan is brief: the queue moves through the cave continuously and the time in front of the pindies is a matter of seconds.</p><p>Queue times vary enormously, from under an hour in a quiet period to many hours during Navratri. Lockers are available for bags, and phones, cameras, leather goods and prasad bought outside are not permitted inside.</p><p><strong>Bhairavnath temple</strong> sits about 2 km above the Bhawan, a further steep climb, and tradition holds that the yatra is incomplete without visiting it. Many pilgrims take the ropeway that now covers this section.</p>`)}
${section('When to go, and when not to', `<p><strong>March to October</strong> is the general season. <strong>Navratri</strong> in spring and autumn brings enormous crowds — the shrine is among the most visited in India at the best of times and during Navratri the queues and the track become extremely congested.</p><p><strong>Winter</strong> is cold with occasional snow at the Bhawan, and the crowds are at their thinnest; the climb is pleasant in the cold if you are equipped for it. <strong>Monsoon</strong> brings landslide risk on the approach roads to Katra and the track can be slippery.</p><p>If the choice is open, a weekday outside Navratri is a completely different experience from a festival weekend.</p>`)}
${section('Getting to Katra', `<p>Katra is about 50 km from Jammu, roughly an hour and a half by road, and has its own railway station served by direct trains. Jammu airport is the nearest.</p><p>Accommodation in Katra ranges widely and fills during Navratri and holiday weekends. Most pilgrims leave luggage at their Katra hotel and climb with only essentials, which is the sensible arrangement.</p>`)}
${faq([
  ['Is the yatra parchi really compulsory?', 'Yes. It is free, it is checked at the Banganga gate, and it has a validity window from the time of issue. Registering online before you travel avoids the counter queue.'],
  ['Does the helicopter take me to the shrine?', 'No. It flies to Sanjichhat, leaving roughly 2.5 km still to cover on foot or by battery car. Flights are also weather-dependent and cancel often.'],
  ['How long does the climb take?', 'Four to seven hours on foot over about 12 km of paved, lit and partly covered track. Many pilgrims walk overnight to avoid the heat.'],
  ['When is it least crowded?', 'Weekdays outside Navratri, and winter. During Navratri the shrine is among the most congested places in India.']])}`,
  },
  {
    slug: 'khatu-shyam-ji-temple-guide-darshan-falgun-mela',
    title: 'Khatu Shyam Ji: Darshan, the Falgun Mela and Getting There',
    metaTitle: 'Khatu Shyam Ji Guide: Darshan Timings & Falgun Mela',
    excerpt: 'Who Khatu Shyam is, why the temple draws such crowds, what the Falgun Mela involves and how to visit from Jaipur or Delhi.',
    city: 'Khatu', image: '/images/sightseeing/Khatu_Shyam/khtau_shyam_hero.jpg',
    tags: ['Khatu Shyam', 'Rajasthan', 'Pilgrimage', 'Sikar'],
    category: 'Pilgrimage',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">The Khatu Shyam Ji temple is in Khatu village in Sikar district, about 80 km from Jaipur and 270 km from Delhi, and is one of the most visited pilgrimage sites in Rajasthan. The deity is identified with Barbarika, grandson of Bhima, whose head was given as alms before the Mahabharata war and blessed by Krishna to be worshipped in his name. The temple opens in defined morning and evening darshan windows, and the Falgun Mela around February or March draws enormous crowds over roughly ten days.</p>
${section('Who Khatu Shyam is', `<p>The story belongs to the Mahabharata. Barbarika, grandson of Bhima and a warrior of extraordinary skill, vowed to fight on the side of whoever was losing. Krishna, recognising that this would make the war unwinnable for either side, asked for his head as alms before the battle. Barbarika gave it, and Krishna granted that he would be worshipped in the Kali Yuga by Krishna's own name — Shyam.</p><p>The head is held to have been buried and later discovered at Khatu, where the temple now stands. Devotees address the deity as "haare ka sahara" — the support of the defeated — which is the heart of the devotion here and explains a great deal about who comes and why.</p>`)}
${section('The temple and darshan', `<p>The present temple structure dates to the eighteenth century with later expansion, built in marble with the characteristic Rajasthani arches and a silver-worked sanctum. The image is decorated elaborately and changed through the day.</p><p>Darshan runs in defined windows, broadly morning and evening, with timings shifting between summer and winter. The queue system is managed through corridors and can be long on Ekadashi, on Sundays and through the mela.</p><p>Two things are distinctive here. <strong>Nishan</strong> — a decorated triangular flag — is carried by devotees and offered at the temple, and the route into Khatu is often lined with people walking in carrying them. And the offering of <strong>itra</strong>, perfume, along with coconut and sweets is particular to this shrine.</p>`)}
${table('Visiting Khatu Shyam', ['', 'Detail'], [
  ['From Jaipur', 'about 80 km, two hours'],
  ['From Delhi', 'about 270 km, five to six hours'],
  ['From Sikar', 'about 45 km'],
  ['Busiest', 'Falgun Mela (Feb-Mar), Ekadashi, Sundays'],
  ['Nearby', 'Salasar Balaji about 100 km; Shekhawati havelis']])}
${section('The Falgun Mela', `<p>The Falgun Mela, in the Hindu month of Falgun and usually falling in February or March, is the major annual event and runs for roughly ten days around Falgun Ekadashi. It marks the appearance of the deity's head at Khatu.</p><p>The scale is substantial — lakhs of pilgrims, many walking the final stretch from Ringus or further, with the road into Khatu becoming a continuous procession. Temporary arrangements handle accommodation and food, and ordinary logistics in the village break down under the numbers.</p><p>For a devotee this is the time to come. For a visitor wanting to see the temple itself, it is the time to avoid — darshan queues extend to many hours and the village is impassable by vehicle.</p>`)}
${section('Combining it', `<p>Khatu sits in Sikar district on the edge of the Shekhawati region, which makes an obvious pairing. <strong>Salasar Balaji</strong>, a major Hanuman temple, is about 100 km away and the two are very commonly visited together as a circuit from Jaipur or Delhi.</p><p>The painted havelis of <strong>Shekhawati</strong> — Nawalgarh, Mandawa, Fatehpur — are within reach of the same route, which means a trip can combine pilgrimage and the finest fresco architecture in Rajasthan without a long detour.</p>`)}
${section('Practical notes', `<p>Phones and bags are generally not permitted in the sanctum area and cloakroom facilities are available near the temple. Footwear is left outside. Prasad is bought from shops around the temple complex.</p><p>Accommodation in Khatu itself is basic and limited; most visitors stay at Sikar or Jaipur, or treat it as a day trip. During the mela, booking anywhere within reach requires months of notice.</p><p>From <a href="/jaipur">Jaipur</a> it is a comfortable two hours each way and works well as a single day. From <a href="/delhi">Delhi</a> it is five to six hours, which makes an overnight at Jaipur or Sikar more sensible than a same-day return.</p>`)}
${faq([
  ['Who is Khatu Shyam Ji?', 'The deity is identified with Barbarika, grandson of Bhima, who gave his head as alms before the Mahabharata war and was blessed by Krishna to be worshipped in his name.'],
  ['When is the Falgun Mela?', 'In the month of Falgun, usually February or March, running about ten days around Falgun Ekadashi. It draws lakhs of pilgrims and the village becomes impassable by vehicle.'],
  ['How far is Khatu Shyam from Jaipur?', 'About 80 km, roughly two hours, which makes it a comfortable day trip.'],
  ['Can I combine it with Salasar Balaji?', 'Yes — Salasar is about 100 km away and the two are very commonly done as one circuit, often with the Shekhawati haveli towns added.']])}`,
  },
];

const newBlogsWeek57g = posts.map((post, index) => ({
  ...post,
  id: 95821 + index,
  date: '2026-11-09',
  dateModified: '2026-11-09',
  category: post.category || 'Destination Guides',
  attractionType: 'guide',
  metaDescription: post.excerpt,
  keywords: post.tags,
  author: 'Triveni Cabs',
  readTime: `${Math.max(6, Math.round(post.content.split(/\s+/).length / 200))} min read`,
}));

export default newBlogsWeek57g;
