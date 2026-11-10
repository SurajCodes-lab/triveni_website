// Week 57, batch I — Chittorgarh, Fatehpur Sikri and Kufri.
//
// One post each against five or six photographs. Fatehpur Sikri in particular
// sits 40 km from Agra, which has thirteen posts, and had one of its own.
//
// Filename note: the Chittorgarh hero is "chittogarh_hero_section.jpg" — the
// spelling in the repository is missing an 'r' and it is used here exactly as
// it appears on disk. Kufri's is lowercase. Both were listed, not constructed.
const table = (caption, headings, rows) => `<div style="overflow-x:auto;margin:24px 0"><table style="width:100%;min-width:300px;border-collapse:collapse;border:1px solid #cbd5e1"><caption style="text-align:left;font-weight:700;padding:0 0 12px;color:#0f172a">${caption}</caption><thead><tr>${headings.map(h => `<th scope="col" style="border:1px solid #cbd5e1;background:#f1f5f9;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top;color:#0f172a">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const section = (heading, body) => `<h2>${heading}</h2>${body}`;
const faq = items => section('Questions people ask', items.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join(''));

const posts = [
  {
    slug: 'chittorgarh-fort-guide-vijay-stambh-jauhar',
    title: 'Chittorgarh: the Largest Fort in India and What Happened There',
    metaTitle: 'Chittorgarh Fort Guide: Vijay Stambh, Palaces & History',
    excerpt: 'Why Chittorgarh needs a vehicle inside the fort, what the Vijay Stambh actually is, and the three sieges that define the place.',
    city: 'Chittorgarh', image: '/images/sightseeing/Chittorgarh/chittogarh_hero_section.jpg',
    tags: ['Chittorgarh', 'Rajasthan', 'Fort', 'UNESCO'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Chittorgarh is the largest fort in India by area, spread over roughly 280 hectares on a hill above the town, and it is a UNESCO World Heritage site. The single most useful thing to know before going: the fort is too large to walk. A road runs through it and visitors drive or hire an auto between the monuments, which are spread over several kilometres. It sits about 115 km from Udaipur and 310 km from Jaipur, and three to four hours covers it properly.</p>
${section('The scale, and why it changes how you visit', `<p>Most Rajasthani forts are a single dense complex you walk around in ninety minutes. Chittorgarh is not. It is a fortified plateau roughly five kilometres long with monuments scattered across it, connected by a road and seven successive gateways on the climb up.</p><p>Visitors who arrive expecting Amber or Mehrangarh and set off on foot see perhaps a third of it and leave disappointed. The practical arrangement is to keep your vehicle, or hire an auto at the top, and move between the Vijay Stambh, the palaces, the temples and the Padmini complex.</p><p>Allow three to four hours. A guide is more useful here than at most forts because the monuments are separated and the history that connects them is not self-evident from the stones.</p>`)}
${section('Vijay Stambh, the tower of victory', `<p>The Vijay Stambh is the image of Chittorgarh: a nine-storey tower of about 37 metres raised by Rana Kumbha in the 1440s to mark a victory over the Sultan of Malwa. The same ruler built Kumbhalgarh.</p><p>It is covered inside and out in carved figures — the Hindu pantheon in tiers, with inscriptions recording the dynasty. A narrow internal staircase climbs to the top and the view across the plateau is the best orientation you will get of how large the fort actually is. The stair is tight and unlit in places; it is not for everyone.</p><p>The older <strong>Kirti Stambh</strong>, the tower of fame, stands elsewhere on the plateau — twelfth-century, Jain, smaller at 22 metres, and far quieter.</p>`)}
${table('Chittorgarh in half a day', ['Stop', 'What it is', 'Time'], [
  ['Vijay Stambh', '15th-century victory tower, climbable', '45 min'],
  ['Rana Kumbha Palace', 'Oldest structure; the jauhar site', '30 min'],
  ['Padmini Palace', 'Water palace and the mirror legend', '30 min'],
  ['Kirti Stambh', '12th-century Jain tower, quiet', '20 min'],
  ['Meera and Kumbha Shyam temples', 'Meerabai association', '30 min']])}
${section('The three sieges, stated carefully', `<p>Chittorgarh's significance in Rajasthani memory rests on three sieges — by Alauddin Khilji in 1303, Bahadur Shah of Gujarat in 1535, and Akbar in 1568 — and on what the chronicles record happening when the fort could no longer hold: jauhar, the mass self-immolation of the women, followed by saka, the men riding out in saffron to die fighting.</p><p>The Rana Kumbha Palace contains the underground chambers traditionally identified with the jauhar. It is a quiet, unadorned place and visitors generally fall silent in it.</p><p>A note on the history: the 1303 siege and the story of Rani Padmini come to us largely through Malik Muhammad Jayasi's <em>Padmavat</em>, written more than two centuries later, and historians differ sharply on how much is record and how much is poetry. That debate does not diminish the place — it is part of why a guide here is worth taking, because the fort is where legend and chronicle sit on top of each other.</p>`)}
${section('Padmini Palace', `<p>The Padmini Palace is a white water palace set in a pool, and the story attached to it is the one everybody arrives knowing: that Alauddin Khilji was permitted to see Rani Padmini only as a reflection in a mirror, and that the glimpse set off the siege.</p><p>The building itself is modest and much restored. It is visited for the association rather than the architecture, and the setting across the water is genuinely pretty in the late afternoon.</p>`)}
${section('When to come, and getting there', `<p><strong>October to March</strong> is the season. The plateau is open and exposed with very little shade, and summer afternoons here are severe — if you must come in May or June, be at the gate when it opens and be finished by eleven.</p><p>Chittorgarh sits almost exactly between <a href="/udaipur">Udaipur</a> (115 km, two and a half hours) and <a href="/jaipur">Jaipur</a>, which makes it a natural stop on that leg rather than a separate journey. Many travellers take it on the way between the two and never need a night in the town.</p><p>There is a sound-and-light show in the evening at the Rana Kumbha Palace for anyone staying over.</p>`)}
${faq([
  ['Can I walk around Chittorgarh Fort?', 'Not practically. It covers about 280 hectares with monuments kilometres apart. Keep your vehicle or hire an auto at the top — walkers see roughly a third of it.'],
  ['How long does Chittorgarh need?', 'Three to four hours for the main monuments. It works best as a stop between Udaipur and Jaipur rather than a destination with its own night.'],
  ['Is the Padmini story historical?', 'It reaches us mainly through Jayasi\'s Padmavat, written over two centuries after the 1303 siege, and historians differ on how much is record. The fort is worth visiting either way.'],
  ['Can I climb the Vijay Stambh?', 'Yes, by a narrow internal staircase to the top, and the view is the best orientation of the fort you will get. It is tight and unlit in parts.']])}`,
  },
  {
    slug: 'fatehpur-sikri-guide-buland-darwaza-salim-chishti',
    title: 'Fatehpur Sikri: the Capital Akbar Built and Abandoned',
    metaTitle: 'Fatehpur Sikri Guide: Buland Darwaza & Salim Chishti',
    excerpt: 'Why a Mughal emperor abandoned a brand-new capital, what the two halves of the site are, and the guide and shoe pressure nobody warns you about.',
    city: 'Fatehpur Sikri', image: '/images/sightseeing/Fatehpur_Sikri/Fatehpur_Sikri_hero_section.jpg',
    tags: ['Fatehpur Sikri', 'Agra', 'Mughal', 'UNESCO'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Fatehpur Sikri is 40 km from Agra, about an hour by road, and is a UNESCO World Heritage site built by Akbar from 1571 and abandoned within about fifteen years. It has two distinct halves with separate entry arrangements: the <strong>palace complex</strong>, which is ticketed, and the <strong>Jama Masjid with the Salim Chishti dargah</strong>, which is an active place of worship and free. Two to three hours covers both. It pairs naturally with Agra or with a Bharatpur stop on the way to Jaipur.</p>
${section('Why it was abandoned', `<p>Akbar built Fatehpur Sikri as his capital after the Sufi saint Salim Chishti, living at Sikri, foretold the birth of the son Akbar had long wanted. The son — later Jahangir — was born in 1569, and the emperor moved his court to a new city raised on the ridge above the saint's dwelling.</p><p>It was occupied for roughly fifteen years and then left. The usual explanation is water: the lake that supplied the city proved inadequate. Historians also point to Akbar's campaigns in the north-west drawing the court to Lahore, and the two explanations are not exclusive.</p><p>The result is a complete Mughal city, built at once in a single architectural moment and never altered by later occupation — which is exactly what makes it unusual. Most Mughal sites are layered; this one is a snapshot.</p>`)}
${table('The two halves', ['', 'What it is', 'Entry'], [
  ['Palace complex', 'Diwan-i-Khas, Panch Mahal, Jodha Bai\'s palace, Birbal\'s house', 'Ticketed'],
  ['Jama Masjid & dargah', 'Buland Darwaza, Salim Chishti\'s tomb', 'Free, active worship']])}
${section('The palace complex', `<p><strong>Panch Mahal</strong> is the five-storey open pavilion, each level smaller than the one below, with 176 carved columns on the ground floor and no two alike. It was a pleasure pavilion catching the evening breeze and it is the most photographed structure here.</p><p><strong>Diwan-i-Khas</strong> contains the single most remarkable room: a central carved pillar flaring into a great lotus capital, from which four stone bridges run to the corners of the upper gallery. Akbar is said to have sat on the capital while representatives of different faiths debated from the corners — the setting for the religious discussions that produced his Din-i-Ilahi.</p><p><strong>Jodha Bai's Palace</strong> is the largest residential block, and <strong>Birbal's House</strong> the most finely carved. The <strong>Pachisi court</strong>, laid out in stone in a courtyard, is where the game was played with people as pieces.</p>`)}
${section('Buland Darwaza and the dargah', `<p>The <strong>Buland Darwaza</strong> is a 54-metre gateway raised to mark Akbar's Gujarat campaign, and it is among the tallest gateways in the world. The approach up its steps is the most dramatic arrival at any Mughal site, and the inscription on it includes the saying attributed to Jesus: *"The world is a bridge, pass over it, but build no house upon it."*</p><p>Inside the courtyard stands the <strong>tomb of Salim Chishti</strong> in white marble, surrounded by some of the finest jali screens in India — stone carved to a lace-like thinness. Visitors tie threads to the screens as petitions, which is why the marble is covered in them.</p><p>It is an active dargah. Heads are covered, shoes are left, and it should be approached as a working shrine rather than a monument.</p>`)}
${section('The practical warnings nobody gives', `<p>Three things catch visitors out here more than at any comparable site.</p><p><strong>Shoes at the mosque.</strong> The Jama Masjid courtyard is enormous and the stone gets extremely hot from spring onwards. Shoes are left at the gate and the walk across is long. Carry socks — thick ones. This single item makes more difference to the visit than anything else.</p><p><strong>Unofficial guides.</strong> The approach and the gateway attract persistent offers. Official ASI-approved guides exist and carry identification; the rest will quote one figure and ask another at the end. Agree the price and the duration in writing on a phone screen before starting, or decline clearly and keep walking.</p><p><strong>The shuttle.</strong> Private vehicles stop at a car park and a shuttle covers the last stretch. Factor it into the timing.</p>`)}
${section('Fitting it in', `<p>From <a href="/agra">Agra</a> it is 40 km and about an hour. The standard and sensible arrangement is the Taj at sunrise, Agra Fort mid-morning, Fatehpur Sikri in the afternoon.</p><p>It also sits conveniently on the road from Agra to <a href="/jaipur">Jaipur</a>, which makes a three-part day: Fatehpur Sikri in the morning, the Keoladeo bird sanctuary at Bharatpur 35 km on, and Jaipur by evening.</p><p><strong>October to March</strong> is comfortable. The site is open sandstone with almost no shade; May and June afternoons are genuinely punishing and the mosque courtyard becomes unwalkable.</p>`)}
${faq([
  ['How far is Fatehpur Sikri from Agra?', 'About 40 km, an hour by road. Most visitors do it as an afternoon after the Taj and Agra Fort in the morning.'],
  ['Why was Fatehpur Sikri abandoned?', 'Most commonly attributed to an inadequate water supply, with Akbar\'s north-western campaigns drawing the court to Lahore as a contributing reason.'],
  ['Do I need to pay for both parts?', 'The palace complex is ticketed. The Jama Masjid and the Salim Chishti dargah are an active place of worship and free to enter.'],
  ['What should I bring?', 'Thick socks. Shoes come off at the mosque and the courtyard stone is very hot from spring onwards — it is the single most common complaint about the visit.']])}`,
  },
  {
    slug: 'kufri-shimla-guide-what-it-is-really-like',
    title: 'Kufri: What It Is Really Like, and When It Is Worth It',
    metaTitle: 'Kufri Guide: Mahasu Peak, Snow & an Honest Assessment',
    excerpt: 'An honest look at Shimla\'s most-sold day trip — the horse ride, the crowd, the animal welfare question, and when Kufri is actually good.',
    city: 'Kufri', image: '/images/sightseeing/Kufri/kufri_hero_section.jpg',
    tags: ['Kufri', 'Shimla', 'Himachal', 'Travel Guide'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Kufri is 16 km from Shimla at about 2,620 m and is the most heavily sold day trip from it. Being straightforward: in peak season it is crowded and commercial, the walk to Mahasu Peak is a muddy track shared with horses, and the "adventure park" is a small fairground. It is genuinely worth it in two situations — after fresh snow between January and February, and early on a weekday morning out of season. Both are different places from the Kufri most visitors describe.</p>
${section('What Kufri actually is', `<p>Kufri is a small settlement on the Shimla–Chail road with a road head, a cluster of stalls, and a track climbing to Mahasu Peak. It was developed as a ski slope in the 1920s and still gets snow, but it is not a resort and there is no infrastructure in the way that word implies.</p><p>The standard visit is: arrive by car, decline or accept a horse, go up the track to Mahasu Peak, look at the view, come down. That is the whole thing, and it takes about two hours including the queue.</p><p>The gap between that and how Kufri is marketed is the source of nearly every disappointed review.</p>`)}
${section('The horse ride, and the welfare question', `<p>The track to Mahasu Peak is about a kilometre and a half, steep, and in season churned into deep mud by hundreds of horses. Walking it is possible and unpleasant in ordinary shoes; most visitors take a horse.</p><p>Two things should be said plainly. The horses work hard in difficult conditions, and the condition of individual animals varies considerably — some are well kept and some are visibly not. Visitors who care about this should look at the animal before agreeing, and are entitled to decline and walk.</p><p>On the commercial side: agree the price and the destination before mounting, as at any pony stand in the hills. The quoted rate moves with the season and the crowd, and "to the top and back" is a clearer instruction than a duration.</p>`)}
${table('When Kufri is worth it', ['When', 'What it is like'], [
  ['After fresh snow, Jan-Feb', 'Genuinely beautiful; snow activities operate; busy but the point'],
  ['Weekday morning, off-season', 'Quiet, clear views to the Himalaya, no queue'],
  ['Summer weekend', 'Crowded, muddy track, long horse queue'],
  ['Monsoon', 'Mist, no view, deep mud; skip it']])}
${section('Mahasu Peak and the view', `<p>At the top there is a small Mahasu Devi temple, a cluster of stalls selling tea and photographs in Himachali dress, and on a clear day a genuine view north to the greater Himalaya.</p><p>"On a clear day" is carrying weight. In summer haze and in monsoon there is often nothing to see, and visitors who have queued and paid for a horse to reach a white wall of cloud are reasonably annoyed. Checking the morning's visibility from Shimla before setting out saves the trip.</p>`)}
${section('The other things at Kufri', `<p><strong>The Himalayan Nature Park</strong>, a short distance away, holds species native to Himachal including the monal, Himalayan black bear and musk deer. It is a modest zoo and the enclosures are what they are; for children it is a reasonable half hour.</p><p><strong>Green Valley</strong>, on the road between Shimla and Kufri, is a viewpoint over a steep forested valley and is free. It takes ten minutes and is, for many visitors, the better stop of the two.</p><p>The <strong>adventure park</strong> near the road head offers go-karts, a small zip line and similar. It is a fairground and is priced as an attraction.</p>`)}
${section('How to do it well', `<p>Leave Shimla early — by eight in season. The road is 16 km and takes about forty-five minutes, and the queue at the horse stand builds through the morning.</p><p>Combine it with <strong>Chail</strong>, 30 km further, which has the highest cricket ground in the world and a fraction of the visitors. A Kufri-and-Chail day is a much better day than Kufri alone, and most itineraries do not mention Chail at all.</p><p>Triveni Cabs runs the circuit from <a href="/shimla">Shimla</a>; the Kufri road is short but slow in season, and a driver who waits at the road head is the usual arrangement.</p>`)}
${faq([
  ['Is Kufri worth visiting?', 'After fresh snow in January or February, or early on an off-season weekday, yes. On a summer weekend it is a crowded, muddy track with a long horse queue — which is what most disappointed reviews describe.'],
  ['Do I have to take a horse to Mahasu Peak?', 'No. The track is about 1.5 km and walkable, though it is steep and badly churned in season. Walking is a legitimate choice and worth considering if the animal in front of you looks poorly kept.'],
  ['Is there always snow at Kufri?', 'No. Snow is reliable mainly in January and February. Outside that the ground is bare and the "snow point" marketing does not match what is there.'],
  ['What should I combine Kufri with?', 'Chail, 30 km on, which has the highest cricket ground in the world and far fewer visitors. Green Valley viewpoint on the way is free and takes ten minutes.']])}`,
  },
];

const newBlogsWeek57i = posts.map((post, index) => ({
  ...post,
  id: 95861 + index,
  date: '2026-11-10',
  dateModified: '2026-11-10',
  category: post.category || 'Destination Guides',
  attractionType: 'guide',
  metaDescription: post.excerpt,
  keywords: post.tags,
  author: 'Triveni Cabs',
  readTime: `${Math.max(6, Math.round(post.content.split(/\s+/).length / 200))} min read`,
}));

export default newBlogsWeek57i;
