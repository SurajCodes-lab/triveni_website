// Week 57, batch M — the last three of forty.
//
// Jodhpur has four posts against eight photographs; Nainital four against
// eight; Amritsar five against five. As with batch L, each takes an angle the
// existing posts do not hold rather than adding another general city guide:
// Mehrangarh as a fort visit in its own right, the Kumaon lakes BEYOND Naini
// which most Nainital itineraries never reach, and the Wagah ceremony as a
// practical matter of seating, timing and what actually happens.
//
// Filenames here are unusually hostile and were listed, not constructed:
// Amritsar's hero is "Amristar_hero_section.jpg" (the repository spelling is
// wrong) and Jodhpur's is "Jodhpur_Hero_section.jpg" with a capital H.
const table = (caption, headings, rows) => `<div style="overflow-x:auto;margin:24px 0"><table style="width:100%;min-width:300px;border-collapse:collapse;border:1px solid #cbd5e1"><caption style="text-align:left;font-weight:700;padding:0 0 12px;color:#0f172a">${caption}</caption><thead><tr>${headings.map(h => `<th scope="col" style="border:1px solid #cbd5e1;background:#f1f5f9;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top;color:#0f172a">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td style="border:1px solid #cbd5e1;padding:10px 8px;min-width:84px;word-break:normal;overflow-wrap:normal;text-align:left;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const section = (heading, body) => `<h2>${heading}</h2>${body}`;
const faq = items => section('Questions people ask', items.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join(''));

const posts = [
  {
    slug: 'mehrangarh-fort-guide-jodhpur-blue-city',
    title: 'Mehrangarh: the Fort Above the Blue City',
    metaTitle: 'Mehrangarh Fort Guide: Audio Tour, Timings & Blue City',
    excerpt: 'Why Mehrangarh is the best-run fort museum in India, what the audio guide is worth, and where the blue houses actually are.',
    city: 'Jodhpur', image: '/images/sightseeing/Jodhpur/Jodhpur_Hero_section.jpg',
    tags: ['Mehrangarh', 'Jodhpur', 'Rajasthan', 'Fort'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Mehrangarh stands on a 120 m cliff above Jodhpur and is the best-presented fort museum in Rajasthan — professionally curated, with an audio guide that is genuinely worth taking rather than an afterthought. Allow three hours. A lift runs to the upper level for anyone who cannot manage the ramp. The blue houses the city is named for are concentrated in the old quarter of Navchokiya below the fort's north side, not spread across the whole city, and the best view of them is from the ramparts.</p>
${section('Why this fort is different', `<p>Most Rajput forts are magnificent and indifferently explained. Mehrangarh is run by a trust that has invested seriously in presentation, and it shows: labelling is thorough, the collections are properly conserved, and the route through the palaces is coherent rather than a wander.</p><p>The <strong>audio guide</strong> is included with the standard ticket and is one of the few in India worth the time. It is narrated with real detail, keyed to numbered points, and it adds the layer the stones cannot — who lived in which chamber, what the marks on the gates mean, what the collection represents.</p><p>Take it. Visitors who skip it see the same rooms and learn a fraction as much.</p>`)}
${section('The gates, and the handprints', `<p>The approach climbs through seven gates. <strong>Jayapol</strong> was built to mark a victory over Jaipur; <strong>Fattehpol</strong> commemorates a defeat of the Mughals. On the walls near Loha Pol are <strong>cannonball scars</strong> from the Jaipur artillery — left deliberately unrepaired.</p><p>Beside Loha Pol are the handprints of royal widows who committed sati on the pyre of Maharaja Man Singh in 1843. They are small, worn and marked with vermilion, and visitors often walk past without seeing them. The audio guide points them out and does not soften what they are.</p>`)}
${table('Mehrangarh and Jodhpur in two days', ['', 'Morning', 'Afternoon'], [
  ['Day one', 'Mehrangarh with the audio guide, three hours', 'Jaswant Thada; sunset from the ramparts'],
  ['Day two', 'Navchokiya blue lanes on foot', 'Clock Tower and Sardar Market; Umaid Bhawan museum'],
  ['Optional', 'Mandore Gardens, 9 km north', 'Old cenotaphs, quieter than anything in town']])}
${section('Inside', `<p>The palace rooms are the collection's strength. <strong>Phool Mahal</strong>, the flower palace, has a gold-leaf ceiling and was the pleasure chamber. <strong>Sheesh Mahal</strong> is the mirror room. <strong>Moti Mahal</strong>, the pearl palace, was the audience hall and has five alcoves from which the queens could listen unseen.</p><p>The museum collections include palanquins, howdahs, arms, miniature paintings and the <strong>cradle gallery</strong>, which is exactly what it sounds like and more interesting than it sounds.</p><p>From the ramparts the city spreads out below in blue, and this is the best view of it available — better than any rooftop restaurant, and free with the ticket you have already bought.</p>`)}
${section('The blue city, and where it actually is', `<p>Jodhpur is called the blue city and visitors arriving expecting a wholly blue town are mildly disappointed. The blue is concentrated in <strong>Navchokiya</strong>, the old quarter below the fort's north side, where a dense knot of lanes is painted in that particular indigo.</p><p>Explanations for the colour vary — a Brahmin caste marker, an insect repellent in the limewash, simple heat reflection — and all three get repeated confidently. Nobody is certain.</p><p>Walking those lanes is the second-best thing to do in Jodhpur. They are narrow, residential and genuinely lived in, which means ordinary courtesy applies: ask before photographing people or into doorways.</p>`)}
${section('Jaswant Thada and Umaid Bhawan', `<p><strong>Jaswant Thada</strong> is a white marble cenotaph a short walk from the fort, built in 1899, with sheets of marble thin enough to glow when the sun is behind them. It takes twenty minutes, it is almost always quiet, and the view back to Mehrangarh from its garden is the photograph most people actually want.</p><p><strong>Umaid Bhawan Palace</strong> is one of the largest private residences in the world, part royal home, part Taj hotel and part museum. Only the museum section is open to non-residents, and expectations should be set accordingly — it is a modest display in a vast building you mostly cannot enter.</p>`)}
${section('When and how', `<p><strong>October to March</strong>. Jodhpur sits at the edge of the Thar and summer is severe; a fort on an exposed cliff in May is not a sightseeing proposition.</p><p>From <a href="/jaipur">Jaipur</a> it is about 335 km and five to six hours; from <a href="/udaipur">Udaipur</a> around 250 km; from <a href="/jaisalmer">Jaisalmer</a> 285 km. It sits in the middle of every Rajasthan circuit, which is why two nights here works better than one.</p>`)}
${faq([
  ['How long does Mehrangarh take?', 'Three hours with the audio guide, which is included and genuinely worth taking. Visitors who skip it see the same rooms and learn a fraction as much.'],
  ['Is there a lift at Mehrangarh?', 'Yes, to the upper level, for anyone who cannot manage the ramp through the gates.'],
  ['Where are the blue houses?', 'Concentrated in Navchokiya, the old quarter below the fort\'s north side — not across the whole city. The best view of them is from the fort ramparts.'],
  ['Is Umaid Bhawan worth visiting?', 'Only the museum section is open to non-guests and it is modest. Jaswant Thada, twenty minutes from the fort, is the better short stop.']])}`,
  },
  {
    slug: 'kumaon-lakes-guide-bhimtal-sattal-naukuchiatal',
    title: 'Beyond Naini: Bhimtal, Sattal and Naukuchiatal',
    metaTitle: 'Kumaon Lakes Guide: Bhimtal, Sattal & Naukuchiatal',
    excerpt: 'Three lakes within half an hour of Nainital that most itineraries never reach, and why they are the better stay.',
    city: 'Nainital', image: '/images/sightseeing/Nainital/Naukuchiatal_Lake.jpg',
    tags: ['Nainital', 'Bhimtal', 'Sattal', 'Uttarakhand'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">Nainital is one lake in a district of them, and the three worth knowing are all within 25 km: Bhimtal, larger than Naini and far quieter; Sattal, a cluster of interconnected lakes in dense forest that is among the best birding sites in north India; and Naukuchiatal, the nine-cornered lake, the deepest of the group. Travellers who find Nainital's Mall Road crowded — which in season it is — generally find that staying at one of these and visiting Nainital for a day is the better arrangement.</p>
${section('The problem with Nainital in season', `<p>Nainital is a beautiful lake in a bowl of hills, and in May, June and the holiday weekends it is extremely busy. Mall Road becomes a slow-moving crowd, parking is a genuine ordeal, and boat queues are long.</p><p>None of that is a reason to avoid the town — the lake, the Naina Devi temple and the ropeway to Snow View are worth a day. It is a reason to consider sleeping elsewhere, and the elsewhere is twenty minutes down the hill.</p>`)}
${table('The four lakes compared', ['Lake', 'From Nainital', 'What it is for'], [
  ['Naini', '—', 'The town, the Mall, boating, ropeway; busiest'],
  ['Bhimtal', 'about 22 km', 'Largest; island restaurant; quiet, good base'],
  ['Sattal', 'about 23 km', 'Seven linked lakes in forest; birding, kayaking'],
  ['Naukuchiatal', 'about 26 km', 'Deepest; nine corners; paragliding, calm water']])}
${section('Bhimtal', `<p>Bhimtal is larger than Naini and has an island at its centre with a restaurant and a small aquarium reached by boat. The town around it is ordinary — this is not a resort — and that is precisely the appeal: the lake is uncrowded, the boating is unhurried, and there is a dam at one end with a walk along it.</p><p>It makes the best base of the three because it has the most accommodation at the widest range of prices, and because it is the closest to the road back to Nainital.</p>`)}
${section('Sattal, which is the special one', `<p>Sattal is seven small lakes linked together in thick oak and pine forest, and it is the one visitors remember. The water is green, the forest comes down to the edge, and there is very little development.</p><p>It is one of the better <strong>birding</strong> locations in northern India. Serious birders come specifically for it — the forest holds a long list of Himalayan species, and several local guides specialise in finding them. Even without any interest in birds, the walk around the lakes is the best hour in the Kumaon lake district.</p><p>Kayaking and canoeing operate on the main lakes, and because of the forest enclosure the water is usually glassy.</p>`)}
${section('Naukuchiatal', `<p>Naukuchiatal means the lake of nine corners, and local belief holds that anyone who can see all nine at once attains moksha. It is the deepest of the group at around 40 m.</p><p>It is quieter than Bhimtal and better for water activity — paragliding operates from the ridge above it, and the lake is calm enough for comfortable boating most days. There is a handful of good lakeside places to stay.</p>`)}
${section('What still needs the town', `<p>Nainital proper is worth one day from any of these bases. The <strong>Naina Devi temple</strong> on the north shore is a Shakti Peetha and an active, busy shrine. The <strong>ropeway to Snow View</strong> at about 2,270 m gives the Himalayan panorama on a clear day — it queues badly, so go early. <strong>Naina Peak</strong>, the highest point, is a walk or a pony ride and has the better view for anyone willing to earn it.</p><p>The <strong>Mall Road</strong> and the boats on Naini are the thing everybody does, and they are pleasant outside peak hours.</p>`)}
${section('When to come', `<p><strong>March to June</strong> is the main season and also the busiest — this is the Delhi summer escape and the roads up show it. <strong>September to November</strong> is the better window: clear air, the best Himalayan visibility of the year, and far fewer people.</p><p><strong>December to February</strong> is cold with occasional snow and very quiet. <strong>Monsoon</strong> brings landslide risk on the approach roads and is best avoided.</p><p>From <a href="/delhi">Delhi</a> it is about 300 km and six to seven hours; Kathgodam is the railhead, 35 km below Nainital, with the lakes slightly closer. A vehicle is necessary — the lakes are spread out and public transport between them is thin.</p>`)}
${faq([
  ['Which Kumaon lake should I stay at?', 'Bhimtal for the widest choice of accommodation and the easiest access; Sattal if forest and birds appeal; Naukuchiatal for quiet water and paragliding.'],
  ['Is Sattal good for birdwatching?', 'It is one of the better sites in northern India, with local guides who specialise in it. The forest enclosure also makes it the prettiest of the group.'],
  ['How far are the lakes from Nainital?', 'All within 22 to 26 km, roughly half an hour on hill roads. Staying at one and visiting Nainital for a day works well in season.'],
  ['When is Nainital least crowded?', 'September to November — clear air, the best Himalayan views of the year and far fewer people than the May-June peak.']])}`,
  },
  {
    slug: 'wagah-border-ceremony-guide-timing-seating-amritsar',
    title: 'The Wagah Border Ceremony: Timing, Seating and What Happens',
    metaTitle: 'Wagah Border Ceremony Guide: Timings, Seating & Rules',
    excerpt: 'When to leave Amritsar, what you can and cannot carry, where to sit, and an honest account of the ceremony itself.',
    city: 'Amritsar', image: '/images/sightseeing/Amritsar/Wagah_Border.jpg',
    tags: ['Wagah Border', 'Amritsar', 'Punjab', 'Attari'],
    category: 'Destination Guides',
    content: `<p class="blog-lead direct-answer" data-snippet-type="direct-answer">The Beating Retreat ceremony at the Attari–Wagah border is about 28 km from Amritsar, roughly 45 minutes, and happens every evening before sunset — earlier in winter, later in summer, so confirm the day's timing rather than assuming. Leave Amritsar at least two and a half hours before it starts. <strong>Bags are not permitted</strong> in the stadium and the cloakroom arrangements are limited, so carry nothing but a phone, a wallet and identification. Seating is free and unreserved, and the gates close well before the ceremony begins.</p>
${section('What it actually is', `<p>Every evening since 1959, border guards from both countries have performed a synchronised lowering of their flags at the Attari–Wagah crossing. India's Border Security Force and Pakistan's Rangers march, stamp, high-kick and bellow at each other across the gates for about forty-five minutes, before the two flags come down simultaneously and the gates close.</p><p>It is part military drill, part theatre and part competitive crowd event — each side has a stadium, a compere working the crowd, and patriotic music. The energy is considerable and the aggression is choreographed: soldiers from both sides shake hands at the end.</p><p>Whether you find it stirring or faintly absurd tends to depend on the person. Most visitors find it genuinely memorable either way, and the scale of the crowd is a large part of that.</p>`)}
${table('Planning the evening', ['', 'Detail'], [
  ['Distance from Amritsar', 'about 28 km, 45 minutes'],
  ['Leave Amritsar', 'at least 2.5 hours before the ceremony'],
  ['Start time', 'Before sunset — earlier in winter, later in summer; confirm the day\'s time'],
  ['Bags', 'Not permitted in the stadium; carry phone, wallet, ID only'],
  ['Seating', 'Free and unreserved; VIP and foreign-national sections exist'],
  ['Duration', 'About 45 minutes']])}
${section('The timing, and why people miss it', `<p>The start time moves with sunset across the year, and the gates to the stadium close a considerable time before the ceremony begins — not at the start of it.</p><p>The failure mode is predictable: visitors leave Amritsar an hour before the published start, hit the traffic that builds on the Attari road every single evening, park a long way out, walk, and reach a closed gate.</p><p>Leaving two and a half hours ahead sounds excessive and is not. On weekends, national holidays and especially around Independence and Republic Day, make it three.</p>`)}
${section('What you cannot carry', `<p>This is the second thing that catches people out. **Bags of any kind are generally not allowed into the stadium**, and the cloakroom facilities near the entrance are limited and informal. Visitors regularly arrive with a day bag and end up leaving it with a stranger at a shop, or walking back to the car.</p><p>Carry a phone, a wallet and identification, and nothing else. Cameras are permitted; professional equipment may be questioned. Water is sold inside.</p><p>There is a security check and the queue for it is long — another reason the early arrival matters.</p>`)}
${section('Where to sit', `<p>Seating is free, unreserved and taken on arrival, which is simply a function of when you get there. The stands fill from the centre outward and the best general views are high and central.</p><p>There are separate enclosures for <strong>foreign nationals</strong> and for <strong>VIP/defence personnel</strong>, which have shorter queues and better positions. Foreign passport holders should look for that queue rather than joining the general line — it is a legitimate arrangement, not a shortcut.</p><p>If you want to be close to the gates for photographs, you need to be there very early indeed.</p>`)}
${section('Fitting it into an Amritsar day', `<p>The ceremony occupies the whole late afternoon and evening, which shapes the rest of the day. The usual and sensible arrangement:</p><p>Morning at the <strong>Golden Temple</strong>, including the langar — the community kitchen that serves tens of thousands daily and is one of the most affecting things to see in India. Late morning at <strong>Jallianwala Bagh</strong>, the site of the 1919 massacre, which is a short walk away and should not be rushed. Early lunch. Leave for Wagah by mid-afternoon.</p><p>Return to the Golden Temple after the ceremony if you can — it is lit at night and the atmosphere is completely different from the morning. The <strong>Partition Museum</strong> needs its own two hours and belongs on a second day.</p>`)}
${section('Getting there', `<p>A car with a driver is the practical arrangement; shared buses and jeeps run from Amritsar but the return after the ceremony is a scrum. Having a driver waiting is worth a great deal when thirty thousand people leave a car park at once.</p><p>Amritsar is about 450 km from <a href="/delhi">Delhi</a> and 230 km from <a href="/chandigarh">Chandigarh</a>. Triveni Cabs runs the Wagah evening as a standard trip from <a href="/amritsar">Amritsar</a>.</p><p>The ceremony is occasionally suspended or restricted for security or diplomatic reasons, and the public attendance arrangements have changed at times. It is worth confirming it is running before building a day around it.</p>`)}
${faq([
  ['What time is the Wagah ceremony?', 'Before sunset, so earlier in winter and later in summer. Confirm the day\'s timing rather than assuming, and leave Amritsar at least two and a half hours ahead.'],
  ['Can I take a bag to Wagah?', 'Generally no. Bags are not permitted in the stadium and cloakroom facilities are limited. Carry a phone, wallet and ID only.'],
  ['Is seating reserved?', 'No — it is free and unreserved, taken on arrival. There are separate enclosures for foreign nationals and VIPs with shorter queues and better positions.'],
  ['How do I combine it with the Golden Temple?', 'Golden Temple and Jallianwala Bagh in the morning, leave for Wagah mid-afternoon, and return to the temple at night when it is lit — a completely different atmosphere.']])}`,
  },
];

const newBlogsWeek57m = posts.map((post, index) => ({
  ...post,
  id: 95941 + index,
  date: '2026-11-10',
  dateModified: '2026-11-10',
  category: post.category || 'Destination Guides',
  attractionType: 'guide',
  metaDescription: post.excerpt,
  keywords: post.tags,
  author: 'Triveni Cabs',
  readTime: `${Math.max(6, Math.round(post.content.split(/\s+/).length / 200))} min read`,
}));

export default newBlogsWeek57m;
