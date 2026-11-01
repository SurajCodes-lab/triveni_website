// src/utilis/tourGuide/cityLanguageNotes.js
//
// Eighty hand-written blocks, one per city-and-language intersection.
//
// WHY THIS FILE IS WRITTEN RATHER THAN GENERATED
// ----------------------------------------------
// The eighty city-and-language pages are the largest single family in this
// build, and the site has already run the experiment of generating a family
// this size from a template: seventy-two guide pages that multiplied tour
// against language, share about 95% of their text, and earn nothing between
// them. The diagnosis in the growth plan is that those pages were built for
// searches nobody makes — but 95% shared text would have capped them even if
// the demand had been there, and the same text on eighty pages would cap these.
//
// So the intersection gets its own content. Each entry carries:
//
//   angle   — why this language at this city specifically, in a sentence or
//             two. Not "we have Spanish guides in Udaipur" but what a Spanish
//             commentary can do at the Mewar palace that it cannot do at the
//             Taj, and what it can do at the Mewar palace that a German
//             commentary would do differently.
//   covers  — two or three things the commentary handles, each tied to a named
//             monument in that city.
//   faq     — one question that only makes sense at this intersection.
//
// The city layer (monuments, fees, hours, itineraries, city FAQs) lives in
// cities.js and varies across eight values. The language layer (register,
// markets, rate, script) lives in languages.js and varies across ten. This file
// is the eighty-value layer, and between the three of them no two of the eighty
// pages share a body.
//
// WHAT IS NOT IN HERE
// -------------------
// No claim about how many guides hold a language in a city, how many travellers
// from a market book one, or how quickly one can be produced beyond the notice
// windows already published in languages.js. Those would be numbers nobody has
// counted. Everything below is either a verifiable fact about history, language
// or a monument, or an editorial judgement about what a commentary should do —
// and the second kind is written as a judgement, not dressed up as data.

export const CITY_LANGUAGE_NOTES = {
  // ============================== DELHI ==============================
  'delhi:english': {
    angle:
      'Delhi is the one city on this circuit where the most recent layer is the one written in English. The transfer of the capital from Calcutta in 1911, Lutyens and Baker’s imperial plan, and the 1945 trials of the Indian National Army inside the Red Fort are all documented in English by the people who did them, which means an English commentary here can quote the record rather than summarise it.',
    covers: [
      'The Red Fort as three buildings in one: Shah Jahan’s palace, the British garrison that replaced half of it after 1857, and the site of the INA trials — the last of which is why the fort matters to modern Indian politics.',
      'Qutub Minar’s Iron Pillar and the Sanskrit inscription on it, which was read and argued over in English scholarship for a century before the metallurgy was settled.',
      'The imperial axis from India Gate to Rashtrapati Bhavan, and what Lutyens was deliberately borrowing from the Mughal buildings a few miles away.',
    ],
    faq: {
      question: 'Will an English-speaking guide in Delhi cover the British period as well as the Mughal one?',
      answer:
        'Ask for it and yes. Most Delhi itineraries treat the colonial city as a drive-past on the way to India Gate, which wastes the one layer of Delhi history that is richest in English-language sources. If the imperial capital interests you, say so when booking: the guide will build the day around Lutyens’ Delhi, the 1857 sites around the Ridge and Kashmere Gate, and the Red Fort’s nineteenth- and twentieth-century use rather than only its seventeenth-century one.',
    },
  },
  'delhi:hindi': {
    angle:
      'A Hindi guide in Delhi can take you into Old Delhi as a place people live rather than a heritage zone. The Urdu poetry of Shahjahanabad — Ghalib, Mir, Zauq — was written in these lanes, and a Hindi-speaking guide can read a couplet off a wall at Ballimaran and tell you what it says before telling you who wrote it.',
    covers: [
      'Chandni Chowk by trade rather than by monument: Dariba Kalan for silver, Kinari Bazaar for wedding trim, Khari Baoli for spice — and the Hindi and Urdu names the traders actually use.',
      'Ghalib’s haveli at Ballimaran and the Urdu literary Delhi that the 1857 reprisals ended.',
      'The Nizamuddin dargah and the qawwali sung there on Thursday evenings, with the verse translated as it is being sung.',
    ],
    faq: {
      question: 'Is a Hindi guide better for Old Delhi than an English one?',
      answer:
        'For the lanes, usually yes — and for a reason that has nothing to do with your own Hindi. A guide working in Hindi negotiates on your behalf in the language of the shop, reads the signage and the wall poetry aloud, and gets a straighter answer from a trader than a guide conducting the same conversation in English in front of you. If your group is mixed, ask for a guide who will work in both: most Delhi guides do.',
    },
  },
  'delhi:french': {
    angle:
      'The two best eyewitness accounts of Mughal Delhi were written by Frenchmen. François Bernier lived at Aurangzeb’s court for twelve years and described Shahjahanabad while it was new; Jean-Baptiste Tavernier, a jeweller, was in and out of the same court on business. A French commentary at the Red Fort can set the building beside the account of a man who walked through it.',
    covers: [
      'The Red Fort described from Bernier’s account of the court he attended in it — the audience hall, the ceremonial, and what he thought of it.',
      'Humayun’s Tomb as the Timurid prototype: the double dome, the charbagh, and the forty-year line that ends at the Taj Mahal.',
      'The French vocabulary for Indo-Islamic architecture, which is settled enough to be precise with — and where it borrows from the Persian rather than translating it.',
    ],
    faq: {
      question: 'Can a French-speaking guide in Delhi work from the French sources on Mughal India?',
      answer:
        'A good one will, if you ask. Bernier’s Voyages and Tavernier’s travels are the two accounts a French-speaking traveller is most likely to have read or heard of, and they describe Delhi and Agra directly. Mention it when you book — it changes the day from a chronology into a comparison between what is standing and what a seventeenth-century French visitor wrote down about it.',
    },
  },
  'delhi:german': {
    angle:
      'The Qutub complex is the best construction lesson in Delhi, and German is a good language to learn it in. The minaret was built in four campaigns over a hundred and fifty years and you can see the joins; the mosque beside it was assembled from the columns of twenty-seven dismantled temples, which are still recognisably temple columns; and the iron pillar in the courtyard has not rusted in sixteen hundred years.',
    covers: [
      'Qutub Minar’s four building campaigns, the change of material and ornament at each stage, and the collapsed fifth storey.',
      'The Quwwat-ul-Islam mosque as spolia — reused temple columns, recut capitals, and what that tells you about how fast the Sultanate was building.',
      'The iron pillar’s phosphorus-rich composition and the passive layer that explains its condition, which is a metallurgical answer rather than a mystical one.',
    ],
    faq: {
      question: 'Is the Qutub complex worth a full hour and a half with a guide?',
      answer:
        'More than the Red Fort is, in our experience with German-speaking groups. The Red Fort is a large site with a lot of empty lawn where the barracks were; the Qutub complex is a dense half-hectare where four centuries of construction are visible side by side and the explanation is physical rather than dynastic. If your interest is in how things were built rather than who ordered them, give Qutub the time and shorten the fort.',
    },
  },
  'delhi:spanish': {
    angle:
      'Humayun’s Tomb is the easiest building in Delhi to explain to a Spanish-speaking traveller, because Spain has the other half of the same tradition. The charbagh garden, the water channels dividing it into quarters, the jali screens filtering the light — a Spanish commentary can put the Generalife and the Alhambra next to it, and the comparison does the explaining rather than decorating it.',
    covers: [
      'Humayun’s Tomb’s charbagh and water channels against the Andalusian gardens, and what both inherit from the same Persian source.',
      'The jali screens at Humayun’s Tomb and Isa Khan’s tomb next door — the same geometric logic as Nasrid stucco, worked in stone.',
      'The Red Fort’s Nahr-i-Bihisht, the water channel that ran through the palace apartments, and why so little of it survives.',
    ],
    faq: {
      question: 'Why does Mughal architecture in Delhi look familiar if I have been to Andalusia?',
      answer:
        'Because they share a source rather than influencing each other. Both descend from Persian and wider Islamic architectural practice — the four-part garden, the axial water channel, the pierced screen, the geometric tile and stucco vocabulary — which travelled west to al-Andalus and east to Central Asia and then India. A Spanish-speaking guide who knows both ends can use that: the Alhambra is not a comparison to be made politely, it is genuinely the most useful thing in the room when you are standing in a Delhi charbagh.',
    },
  },
  'delhi:italian': {
    angle:
      'The Diwan-i-Khas in the Red Fort was once lined with pietra dura panels, and some of them were Florentine — bought, imported and set into Mughal marble by craftsmen who had learned the technique. The Orpheus panel from behind the emperor’s throne is in London now. An Italian commentary at the Red Fort is describing a craft its own language named, at the point where it reached Delhi.',
    covers: [
      'The Diwan-i-Khas inlay: what pietra dura is, how it reached Mughal India in the seventeenth century, and which panels were made in Florence rather than Agra.',
      'The Rang Mahal and Khas Mahal marble work, and how to tell Mughal inlay from the Italian imports it sat beside.',
      'The nineteenth-century removals from the fort, including where the Orpheus panels went and why.',
    ],
    faq: {
      question: 'Is there really Italian work in the Red Fort?',
      answer:
        'There was. The marble dado behind the throne in the Diwan-i-Khas carried pietra dura panels, and the central Orpheus plaque — Orpheus with his lute among animals, a wholly European subject — is now in the Victoria and Albert Museum in London, having been removed in the nineteenth century. Whether it was made in Florence and imported or made in Agra by craftsmen working from European prints is still argued. Either way, an Italian-speaking guide can tell you what you are looking at in the space where it stood, and that is a better conversation than most Red Fort tours get to have.',
    },
  },
  'delhi:japanese': {
    angle:
      'Delhi is where a Japanese commentary most needs its religious vocabulary kept straight, because the city puts four unrelated traditions within half an hour of each other: a Mughal mausoleum, a Sultanate mosque, a Bahá’í house of worship and a modern Hindu temple complex. Rendering all four with the same word is the commonest fault in Japanese tours here and the easiest to avoid.',
    covers: [
      'Humayun’s Tomb as a mausoleum — 霊廟 rather than 寺院 — and why the distinction changes what you are looking at.',
      'The Lotus Temple as a Bahá’í house of worship: no idol, no clergy, no service, open to all faiths, which is a category that has no close Japanese equivalent and needs stating rather than assuming.',
      'Akshardham’s rules — no phones, no cameras, four hours with the exhibitions — and whether it fits the day you have, which for a tightly planned itinerary it usually does not.',
    ],
    faq: {
      question: 'Can a Japanese-speaking guide keep a Delhi day to a fixed schedule?',
      answer:
        'With one honest caveat: Delhi traffic is the variable nobody controls. The monuments themselves run to time and a guide can hold the plan inside them, but the thirty-five kilometres between Old Delhi and Qutub Minar can take forty minutes or ninety depending on the hour. A guide working in Japanese will usually propose the day in the order that minimises that risk — south Delhi first, Old Delhi after the morning peak — and will tell you the slack in the plan at the start rather than apologising for it at four in the afternoon.',
    },
  },
  'delhi:mandarin': {
    angle:
      'Delhi has two Ashokan pillars, moved here in the fourteenth century by a Sultan who had them dragged from Topra and Meerut and re-erected in his new capital. For a Mandarin-speaking visitor interested in the Buddhist layer of India, those pillars and the rock edict in the south of the city are the oldest things in Delhi by a thousand years, and almost no tour mentions them.',
    covers: [
      'The Ashokan pillar at Feroz Shah Kotla — third century BCE, moved and re-erected in 1356, with the Brahmi edict still legible on it.',
      'The Ashokan rock edict at Srinivaspuri, carved on the living rock and overlooked by nearly every itinerary in the city.',
      'The Qutub complex’s reused temple columns, and the Sultanate’s Central Asian connections set against the Chinese dynastic chronology.',
    ],
    faq: {
      question: 'Is there any Buddhist site in Delhi worth a Mandarin-speaking guide’s time?',
      answer:
        'Two, and they are not on the standard circuit. The Ashokan pillar at Feroz Shah Kotla still carries its third-century-BCE edict, and the rock edict at Srinivaspuri is carved into the bedrock. Neither is spectacular to look at, which is why tours skip them, and both are a thousand years older than anything else you will see in Delhi. Ask for them specifically — a guide will not usually offer them unless you say Buddhist history is the reason you came.',
    },
  },
  'delhi:russian': {
    angle:
      'Humayun’s Tomb is a Samarkand building standing in Delhi. The Mughals were Timurids, Babur was born in Fergana and buried in Kabul, and the double dome, the high drum and the symmetrical garden plan come straight out of the Gur-e-Amir. A Russian-speaking traveller who has seen Samarkand or Bukhara is better placed to read this building than most visitors, and a Russian commentary can say so.',
    covers: [
      'Humayun’s Tomb against the Gur-e-Amir in Samarkand: the dome, the drum, the plan, and what changed in the move to India.',
      'Babur’s Fergana and Kabul origins, and the Timurid genealogy the dynasty never stopped claiming.',
      'Afanasy Nikitin, the Tver merchant who reached India in the 1470s and left the first Russian account of it — written a generation before the Mughals arrived, and a useful baseline for what they changed.',
    ],
    faq: {
      question: 'Is Mughal architecture in Delhi related to what I have seen in Uzbekistan?',
      answer:
        'Directly. The Mughals were a Timurid dynasty — Babur was Timur’s descendant and Genghis Khan’s on his mother’s side — and the buildings show it. Humayun’s Tomb has the Samarkand double dome and the high drum under it; the charbagh plan and the axial water channels are the same Persian-Central Asian scheme. A Russian-speaking guide will usually make the Samarkand comparison unprompted, because for travellers from Russia and Central Asia it is the shortest route into the whole subject.',
    },
  },
  'delhi:portuguese': {
    angle:
      'Portuguese is sitting inside Hindi and Urdu in ways that are audible in a Delhi bazaar. Chabi for key, almari for cupboard, balti for bucket, istri for iron, kamra for room, saabun for soap — all Portuguese, carried inland from the coast after 1500 and now ordinary Hindi. A Portuguese-speaking guide can point them out as you hear them, which is a tour nobody else can give you.',
    covers: [
      'The Portuguese loanwords in daily Hindi and Urdu, heard live in Chandni Chowk — and the handful that went the other way.',
      'The Red Fort and the Mughal court’s European contacts: the gun-founders, jewellers and physicians who came up from the coast and what they were hired for.',
      'The old Christian cemeteries of Delhi and Agra, and the European community that the Mughal court employed and buried.',
    ],
    faq: {
      question: 'Why would a Portuguese-speaking guide be useful in Delhi specifically?',
      answer:
        'Beyond the obvious — that you will understand everything said to you — Delhi is a good city for the language history. Portuguese was the first European language spoken across maritime India and a layer of its vocabulary is now permanently inside Hindi and Urdu, which you can hear being used in a market rather than read about afterwards. Portuguese is also the thinnest of the ten languages we arrange, so book it at least seventy-two hours ahead rather than on arrival.',
    },
  },

  // ============================== AGRA ==============================
  'agra:english': {
    angle:
      'Englishmen watched the Taj Mahal being built and wrote it down. Peter Mundy was in Agra in 1632, the year the work began, and recorded the scale of the labour; William Finch had described the city a generation earlier. An English commentary at the Taj can quote people who stood on that site before the dome was closed.',
    covers: [
      'Peter Mundy’s 1632 account of the Taj construction — the workforce, the materials arriving, the cost as it was gossiped about at the time.',
      'The ticket structure in plain terms: what the ₹50 or ₹1,100 ticket admits you to, what the extra ₹200 mausoleum ticket buys, and whether to take it.',
      'The nineteenth-century restoration of the complex, the gardens that were replanted as English lawn, and what the charbagh originally looked like.',
    ],
    faq: {
      question: 'What can an English-speaking guide tell me at the Taj that the audio guide cannot?',
      answer:
        'Three things. Which gate to enter by and which to be collected from, because they are not the same and getting it wrong costs you forty minutes. Whether the ₹200 mausoleum ticket is worth it for you specifically, which depends on what you came to see. And an answer to whatever you actually ask — the audio guide has a script, and the questions people have at the Taj are rarely on it. The commentary itself the audio guide does competently.',
    },
  },
  'agra:hindi': {
    angle:
      'The Taj Mahal is covered in writing, and almost nobody reads it to you. The Quranic inscriptions on the great gateway and around the mausoleum are in Arabic, but the gloss that makes them land — the sense, the register, the choice of which surah goes where — comes most naturally through Urdu and Hindi. A Hindi-speaking guide can read the calligraphy aloud and tell you what it says.',
    covers: [
      'The calligraphy on the Darwaza-i-Rauza and the mausoleum: which surahs were chosen, where they are placed, and the optical trick that keeps the letters the same apparent size as they rise.',
      'The marble-inlay workshops of Agra, where the same pietra dura technique is still worked by families, and the local vocabulary of the trade.',
      'The Braj-speaking country immediately around Agra and Mathura, and how the dialect changes forty kilometres out of the city.',
    ],
    faq: {
      question: 'Does a Hindi guide help with the marble shops in Agra?',
      answer:
        'Yes, and more than at the monuments. Agra’s inlay workshops run on tourist commission, the quality range is enormous, and the difference between a genuinely hand-cut piece and a resin-filled one is not obvious to a visitor. A guide working in Hindi can ask the questions that get a straight answer, and a licensed guide on a fixed day rate has no stake in where you buy. If you intend to buy, say so at the start of the day rather than at the end.',
    },
  },
  'agra:french': {
    angle:
      'Jean-Baptiste Tavernier, a French jeweller who dealt at the Mughal court, claimed to have seen the Taj Mahal’s scaffolding going up and coming down, and recorded the figure he was told it cost. François Bernier saw the finished building and wrote the first serious European description of it. For a French-speaking traveller the Taj is not only a monument but a text their own literature has been arguing about since the 1660s.',
    covers: [
      'Tavernier’s and Bernier’s accounts of the Taj and of Agra, and which of their claims have held up.',
      'The Baby Taj as the draft: Itimad-ud-Daulah’s tomb, twenty years earlier, where the inlay technique was worked out.',
      'The French vocabulary for the inlay and the screen work, and the Persian terms that are better left in Persian.',
    ],
    faq: {
      question: 'Did a Frenchman really record the cost of the Taj Mahal?',
      answer:
        'Tavernier reported a figure he was given at the court, and it has been quoted ever since — which is not the same as it being right. He was a jeweller with commercial reasons to repeat a large number, no building accounts survive to check it against, and the figures that circulate today are mostly modern conversions of his. A French-speaking guide who knows the source can tell you exactly that: here is the number, here is who said it, here is why you should not repeat it as fact. That is a better answer than the number.',
    },
  },
  'agra:german': {
    angle:
      'The Taj Mahal is an engineering problem before it is a love story. The marble came four hundred kilometres from Makrana by ox-cart and elephant, the foundations sit on wells sunk into the riverbank to carry a dome on unstable alluvium, and the minarets lean measurably outward. A German commentary can take the building apart in that order, which is the order it was built in.',
    covers: [
      'The foundation: well-sinking into the Yamuna bank, and why the building has not settled unevenly in four hundred years.',
      'Material logistics — Makrana marble, the inlay stones from as far as Afghanistan and Sri Lanka, and the ramp built to raise them.',
      'The outward lean of the four minarets, the double-shell dome, and Agra Fort’s double curtain wall and bent entrance as a separate piece of military engineering.',
    ],
    faq: {
      question: 'Do the Taj Mahal’s minarets really lean outwards on purpose?',
      answer:
        'They lean outwards, and the question is whether it was intended. The common explanation — that they were tilted so that an earthquake would drop them away from the mausoleum — is widely repeated and not documented in any contemporary source. The alternative is that the lean is a perspective correction, or simply settlement. A guide who tells you confidently which it is has gone beyond the evidence; a good German-speaking guide will give you the measurement, the three explanations and the state of the argument, which is the honest version.',
    },
  },
  'agra:spanish': {
    angle:
      'Akbar invited Jesuits to his court, and the mission that arrived in 1580 came up from Portuguese Goa with Spanish and Italian priests in it. They debated at Fatehpur Sikri, they were painted into Mughal manuscripts, and they left letters describing the emperor. A Spanish commentary in Agra has that episode available to it, and the Andalusian comparison for the architecture besides.',
    covers: [
      'The Jesuit mission to Akbar’s court, the debates at the Diwan-i-Khas in Fatehpur Sikri, and how the Europeans appear in Mughal painting.',
      'The Taj’s charbagh and water channels against the Generalife — the same Persian garden scheme at the two ends of the Islamic world.',
      'The pierced marble screen around the cenotaphs, read as Nasrid geometry worked in stone rather than stucco.',
    ],
    faq: {
      question: 'Were Spanish or Portuguese priests really at Akbar’s court?',
      answer:
        'Yes. Akbar asked Goa to send learned Christians and the first Jesuit mission reached Fatehpur Sikri in 1580 — priests of several nationalities, dispatched from Portuguese India. They took part in the religious debates Akbar held in his Diwan-i-Khas, they failed entirely to convert him, and their letters home are one of the better European sources on his court. Standing in that hall with a Spanish-speaking guide who can tell you what was argued in it is a considerably better visit than being told it is where the emperor met wise men.',
    },
  },
  'agra:italian': {
    angle:
      'Pietra dura is an Italian term for an Italian technique, and the Taj Mahal is its greatest surviving monument. There is also a persistent story that an Italian designed the building — Geronimo Veroneo, a jeweller who died in Lahore — and it is almost certainly false. An Italian commentary in Agra gets to do both: explain the craft properly and dismantle the legend.',
    covers: [
      'Pietra dura as a technique: how the stone is cut, fitted and polished, and how the Mughal version diverged from the Florentine one.',
      'The Baby Taj, where the inlay was developed twenty years before the Taj, and the Diwan-i-Khas in Agra Fort, where it is at its densest.',
      'The Veroneo story — where it comes from, why it survived, and what the evidence actually supports.',
    ],
    faq: {
      question: 'Did an Italian design the Taj Mahal?',
      answer:
        'No. The claim traces to a single second-hand report about Geronimo Veroneo, a Venetian jeweller who died in Lahore in 1640, and it was taken up in the nineteenth century because it suited a particular view of who could have designed such a building. The Mughal sources name Ustad Ahmad Lahauri as the architect, the design sits in a clear line of Timurid and Mughal buildings that runs through Humayun’s Tomb, and there is no contemporary evidence for Veroneo at all. The Italian contribution to the Taj is real and much more interesting than the legend: it is the inlay technique, and you can see it on every surface.',
    },
  },
  'agra:japanese': {
    angle:
      'The Taj Mahal is a tomb, and the single most common error in Japanese-language material about it is to call it a palace or a temple. It is a mausoleum built by a man for his wife, with a mosque on one side and an assembly hall on the other; two people are buried under the floor. Getting that word right at the start changes everything a visitor then looks at.',
    covers: [
      'The Taj as 霊廟 — mausoleum — with the mosque and the Mihman Khana flanking it, and why the building is not symmetrical inside even though it looks it.',
      'The Friday closure and how to plan a fixed itinerary around it, including which Agra day works on a Friday.',
      'Sunrise entry in practice: the first-batch queue, the gate to use, and the forty minutes the schedule actually needs.',
    ],
    faq: {
      question: 'How do I fit the Taj Mahal into a tightly scheduled day?',
      answer:
        'Sunrise, and plan it to the quarter hour. Gates open thirty minutes before sunrise, the first batch is through security in about twenty minutes, and the complex is genuinely quiet for the first hour — which is both the best light and the only hour in which a schedule holds. By nine the security queue alone can take thirty minutes. A Japanese-speaking guide will give you the pickup time working backwards from sunrise on your date rather than a round number, and will tell you where the car waits, which is not the gate you walk in by.',
    },
  },
  'agra:mandarin': {
    angle:
      'The Taj Mahal’s inlay includes jade and crystal brought from China, listed among the stones gathered for it from across Asia. Fatehpur Sikri, forty kilometres away, holds the hall where Akbar debated religion with Muslims, Hindus, Jains, Zoroastrians and Jesuits — a project a Mandarin-speaking visitor can usefully set against the religious policies of the contemporary Ming court.',
    covers: [
      'The inlay stones and where they came from — jade and crystal from China, lapis from Afghanistan, turquoise from Tibet, carnelian from Arabia.',
      'Fatehpur Sikri’s Diwan-i-Khas and Akbar’s religious debates, dated against the Ming dynasty so the chronology lands.',
      'The Mughal–Central Asian trade routes that connected Agra to the Chinese economy, and what moved along them.',
    ],
    faq: {
      question: 'Is there any Chinese connection to the Taj Mahal?',
      answer:
        'A material one. The inlay in the Taj uses stones collected from across Asia, and jade and rock crystal from China are among those recorded. That is not a design influence and a guide who inflates it into one is overselling; what it tells you is the reach of the supply chain Shah Jahan could command in the 1630s — stones from Afghanistan, Tibet, Arabia, Sri Lanka and China set into marble hauled four hundred kilometres across India. A Mandarin-speaking guide can trace that map with you at the screen where the best of the inlay is.',
    },
  },
  'agra:russian': {
    angle:
      'Agra is a Timurid city. Babur crossed from Kabul and made it his capital, his descendants built everything you will see here, and they never stopped describing themselves as Timur’s line. For a Russian-speaking traveller who knows Samarkand, the Taj is the far end of a building tradition that starts at the Gur-e-Amir.',
    covers: [
      'The Timurid line from Samarkand to Agra: Babur, the Fergana origins, and the dynasty’s own account of itself.',
      'Agra Fort’s red sandstone under Akbar and its marble refacing under Shah Jahan — the same shift in material you can trace at Fatehpur Sikri and the Taj.',
      'The double-shell dome and the high drum as Central Asian solutions, and what the Taj does differently with them.',
    ],
    faq: {
      question: 'Are the Mughals the same dynasty as Timur’s?',
      answer:
        'Descended from it, and emphatically so. Babur, who took Agra in 1526, was Timur’s great-great-great-grandson in the male line and a descendant of Genghis Khan through his mother — which is where the European name "Mughal", from Mongol, comes from, though they called themselves Timurids. It is not a detail: the Samarkand buildings are the direct ancestors of what you will stand in front of in Agra, and a Russian-speaking guide can draw that line for you in one sentence instead of forty minutes of dynastic chronology.',
    },
  },
  'agra:portuguese': {
    angle:
      'The Jesuit mission Akbar summoned to Fatehpur Sikri in 1580 was sent from Portuguese Goa, and the European community the Mughal court employed is buried in Agra’s Catholic cemetery — one of the oldest European burial grounds in India, with Portuguese and Armenian tombs in it. A Portuguese commentary in Agra has a thread nobody else is pulling on.',
    covers: [
      'The Goa mission to Akbar: who was sent, what was argued in the Diwan-i-Khas at Fatehpur Sikri, and what came of it.',
      'Agra’s Catholic cemetery and the Portuguese, Armenian and other European names in it — the court’s gunners, jewellers, physicians and traders.',
      'The Portuguese maritime trade that supplied the Mughal court, and the vocabulary that travelled inland with it.',
    ],
    faq: {
      question: 'Is there a Portuguese history in Agra worth seeing?',
      answer:
        'There is, and it is almost entirely unvisited. The Jesuits whom Akbar invited to Fatehpur Sikri came up from Portuguese Goa and debated in a hall you can stand in. Agra has a Catholic cemetery with Portuguese and Armenian graves of the Mughal court’s European employees. None of it is on a standard itinerary and none of it takes long. Ask for it when you book: a Portuguese-speaking guide will usually be glad to build an hour of the day around it, and the language is one to book seventy-two hours ahead regardless.',
    },
  },

  // ============================== JAIPUR ==============================
  'jaipur:english': {
    angle:
      'Jaipur was painted pink in 1876 to receive the Prince of Wales, and it has been pink ever since. The city’s nineteenth-century relationship with the British — the Albert Hall, the Indo-Saracenic public buildings, Samuel Swinton Jacob’s architectural practice — is the layer with the richest English-language record, and it is the layer that gave the city the face it now sells.',
    covers: [
      'Why the city is pink: the 1876 royal visit, the terracotta wash, and the by-law that keeps it.',
      'Jantar Mantar’s instruments explained one by one — the Samrat Yantra, the Jai Prakash, the Ram Yantra — and what each measures.',
      'The Albert Hall and the Indo-Saracenic experiment: a deliberate hybrid style, designed by a British engineer for a Rajput state.',
    ],
    faq: {
      question: 'Is Jantar Mantar worth an hour?',
      answer:
        'With someone who can read the instruments, easily. Without one it is a courtyard of large abstract shapes and most visitors leave in fifteen minutes. The Samrat Yantra is a sundial twenty-seven metres high that tells the time to two seconds; the Jai Prakash is a pair of hemispherical bowls you stand inside to take a reading. They work, today, and seeing one read is the difference between a photograph and an observatory. Ask your guide to take a reading rather than describe one.',
    },
  },
  'jaipur:hindi': {
    angle:
      'Jaipur runs on negotiation, and the negotiation happens in Hindi and Dhundhari. A Hindi-speaking guide in the bazaars is doing something an English-speaking one structurally cannot: getting the price that a local customer would be quoted, and telling you in the moment what has just been said about you.',
    covers: [
      'Johari Bazaar and Bapu Bazaar by trade — gemstones, lac bangles, block-printed cloth, juti — and what each should cost before the tourist markup.',
      'The Rathore and Kachwaha genealogies as the bards recite them, and where the recited version and the documented one part company.',
      'The Dhundhari that Jaipur actually speaks, and how it differs from the Hindi of Delhi two hundred and fifty kilometres away.',
    ],
    faq: {
      question: 'Will a Hindi-speaking guide get me better prices in Jaipur?',
      answer:
        'A licensed one on a fixed day rate has every reason to try and nothing to gain from the shop. What they genuinely give you is information: the local price before the markup, whether the certification on a stone means anything, and what the shopkeeper said to his colleague while you were looking the other way. Ask your guide directly whether they take commission from shops. It is a fair question, a licensed guide will answer it straight, and the answer tells you what the rest of the day is worth.',
    },
  },
  'jaipur:french': {
    angle:
      'Jai Singh II built Jantar Mantar using European astronomical tables, and the ones he relied on most were French. He had Philippe de la Hire’s tables translated into Sanskrit, compared them against his own observations, and found them wanting — which is why he built instruments this large. A French commentary at the observatory is standing inside a conversation between Jaipur and Paris.',
    covers: [
      'Jai Singh’s use of de la Hire’s tables, the Sanskrit translation he commissioned, and the discrepancies he set out to resolve.',
      'The Samrat Yantra and Jai Prakash instruments, and why masonry at that scale beat the brass instruments Europe was using.',
      'The 1727 city plan — a nine-block grid laid out by Vidyadhar Bhattacharya — read as eighteenth-century planning rather than as picturesque old town.',
    ],
    faq: {
      question: 'Did Jaipur’s observatory really use French astronomical data?',
      answer:
        'It did. Jai Singh II collected European astronomical tables and had Philippe de la Hire’s translated into Sanskrit; he also received a Jesuit delegation and sent men to Europe for instruments and texts. When he checked the tables against his own sightings and found errors, he responded by building sundials and quadrants at architectural scale, because stone at that size could be read more finely than the small brass instruments then in use. It is one of the best eighteenth-century stories in India and it is told at that courtyard almost nowhere — ask for it.',
    },
  },
  'jaipur:german': {
    angle:
      'Jaipur is a designed city, laid out in 1727 on a nine-square grid with specified street widths, zoned trades and a module taken from the Shilpa Shastra. It is the one place on this circuit where the subject is urban planning rather than a building, and German is a precise language to discuss it in.',
    covers: [
      'The 1727 plan: nine blocks, the chaupars, the graded street widths, and the trade zoning that Johari and Bapu Bazaar still follow.',
      'Amber Fort’s water system — the Sagar reservoirs, the lift system, and the Sukh Niwas channel that cooled the apartments.',
      'Jaigarh’s Jaivana cannon and the foundry that cast it: the largest wheeled cannon of its period, made on site.',
    ],
    faq: {
      question: 'Is Jaipur really a planned city?',
      answer:
        'Completely, and that is its real distinction rather than the colour. It was founded in 1727 and laid out on a grid of nine rectangular blocks with the royal complex in the centre, street widths fixed by rank of road, and trades assigned to specific bazaars — a scheme drawn from the Shilpa Shastra and executed by Vidyadhar Bhattacharya. The old walled city still works that way. Walking it with a guide who treats it as a plan rather than a maze is a different visit entirely, and if planning is your interest, say so: most Jaipur tours never mention the grid.',
    },
  },
  'jaipur:spanish': {
    angle:
      'The Sheesh Mahal at Amber is the moment a Spanish-speaking traveller recognises something. Mirror and glass set into plaster to multiply a single light source, the whole surface broken into geometric cells, muqarnas-like vaulting above — it is the Nasrid logic of the Alhambra executed with a different material, and the comparison explains both buildings.',
    covers: [
      'Amber’s Sheesh Mahal as geometric surface ornament, set beside Nasrid stucco and tile.',
      'The Ganesh Pol and the jali screens of the zenana, and what the screens were for socially as well as architecturally.',
      'The Mughal-style garden in Maota Lake below the fort, and the hybrid Rajput-Mughal vocabulary the whole fort is built in.',
    ],
    faq: {
      question: 'Which Jaipur monument is the best one to see with a Spanish-speaking guide?',
      answer:
        'Amber Fort, and specifically the Sheesh Mahal and the Ganesh Pol. The surface decoration there works on the same geometric principles as the Alhambra — the subdivision, the mirror and glass multiplying one light source, the pierced screen controlling what can be seen from where — and a guide who can hold both buildings in mind at once gets to explain Amber by comparison instead of by adjective. Go at eight when it opens; by eleven the Sheesh Mahal is a queue and the point is lost.',
    },
  },
  'jaipur:italian': {
    angle:
      'Jaipur cuts and polishes more coloured gemstones than anywhere else on earth, and the lapidary trade is one Italy knows from the other end — Florence was the European centre for hardstone work for three centuries. An Italian commentary here can treat the gem district as a craft quarter rather than a shopping hazard.',
    covers: [
      'The Jaipur gem trade: what is cut here, how the cutting quarters are organised, and what certification does and does not tell you.',
      'The Albert Hall Museum’s collection and its Indo-Saracenic building, read as a nineteenth-century design argument.',
      'Block printing at Sanganer and Bagru — the woodblock, the resist, the madder and indigo — as a craft process rather than a souvenir.',
    ],
    faq: {
      question: 'Can a guide help me buy gemstones in Jaipur without being cheated?',
      answer:
        'A licensed guide on a fixed fee can help you ask the right questions, which is most of it: what the stone is, whether it is treated and how, who issued the certificate and whether that laboratory is independent, and whether the price moves when you ask for the certificate to be checked. What no guide can do is value a stone for you on the spot. If you are spending seriously, buy from a dealer who will let the stone go to an independent laboratory before you pay — and tell your guide at the start of the day that this is the plan, so the day is built around it.',
    },
  },
  'jaipur:japanese': {
    angle:
      'Jaipur is the city on this circuit where a schedule is most at the mercy of one decision: what time you reach Amber Fort. At eight it is a two-and-a-half-hour visit that runs to plan. At eleven it is the same visit with forty minutes of queueing inserted into it at three separate points. A Japanese-speaking guide will build the day backwards from that.',
    covers: [
      'Amber at opening: the jeep up, the route through Jaleb Chowk and Ganesh Pol, and where the queues form later in the morning.',
      'The Hawa Mahal’s purdah screen explained as a social arrangement rather than a curiosity — what the zenana was and who the building was for.',
      'The City Palace’s two ticket tiers and whether the Chandra Mahal add-on fits a half-day plan, which it usually does not.',
    ],
    faq: {
      question: 'What is the right order for a one-day Jaipur itinerary?',
      answer:
        'Amber and Jaigarh in the morning, the walled city after lunch, and Nahargarh at sunset if the day is long enough. The reason is not scenic, it is operational: Amber opens at eight and is comfortable until about half past ten, while the City Palace and Hawa Mahal are indoors and tolerable at midday. Reversing it puts you at Amber in the worst two hours of the day. A Japanese-speaking guide will usually propose exactly that order and give you the pickup time to make it work.',
    },
  },
  'jaipur:mandarin': {
    angle:
      'Jantar Mantar and the Beijing Ancient Observatory are the same idea arrived at independently: pre-telescopic astronomy done with large masonry and metal instruments, built by a court that wanted better numbers than it had. For a Mandarin-speaking visitor the Jaipur observatory is not a curiosity but a direct comparison, and the comparison is worth the hour.',
    covers: [
      'Jantar Mantar’s instruments against the Beijing observatory’s — what each tradition measured, and why both chose scale over optics.',
      'Jai Singh II as a working astronomer with an international correspondence, and the tables he collected from Europe and the Islamic world.',
      'Amber and the Central Asian caravan trade that linked Rajasthan’s markets eastward, and what travelled on it.',
    ],
    faq: {
      question: 'How does Jaipur’s observatory compare to the one in Beijing?',
      answer:
        'They are cousins. Both are pre-telescopic observatories built at architectural scale by courts that wanted more accurate astronomical tables; both chose large fixed masonry and metal instruments over small portable ones, because size buys precision when you are reading a scale by eye. Jaipur’s is the larger and later of the two and its Samrat Yantra sundial is the biggest such instrument anywhere. A Mandarin-speaking guide who knows both can walk you round Jantar Mantar making that comparison instrument by instrument, which is a considerably better hour than being told these are old sundials.',
    },
  },
  'jaipur:russian': {
    angle:
      'Amber Fort is where the Rajputs and the Mughals met on terms. The Kachwaha rulers of Amber married into the Mughal house, commanded its armies, and built a fort that is architecturally half Rajput and half Mughal as a result — the opposite choice from Mewar, which refused and paid for it. For a Russian-speaking traveller coming from the Central Asian side of this story, Amber is where it becomes Indian.',
    covers: [
      'The Kachwaha–Mughal alliance and what it bought: Amber’s Mughal garden, its Mughal decorative vocabulary, and the Rajput plan underneath.',
      'The Sheesh Mahal’s mirror vaulting and its Central Asian and Persian antecedents.',
      'The Rajasthan-to-Bukhara trade in textiles, indigo and horses, and the role of the Marwari and Shekhawati merchant houses in it.',
    ],
    faq: {
      question: 'Why does Amber Fort look different from the Rajput forts further west?',
      answer:
        'Because its rulers chose alliance. The Kachwahas of Amber married into the Mughal dynasty and served it at the highest level, and the fort shows it: a Mughal-style charbagh in the lake below, Mughal decorative schemes in the Ganesh Pol and the Sheesh Mahal, laid over a Rajput hill-fort plan. Mewar, around Udaipur, refused those marriages and its architecture stayed more purely Rajput. Seeing Amber and then Udaipur with that in mind is the best comparison in Rajasthan, and a guide who sets it up in the first ten minutes saves you the whole lecture later.',
    },
  },
  'jaipur:portuguese': {
    angle:
      'The emeralds in Jaipur’s royal collections came from Colombia. Mined in the New World, shipped to Spain, traded east through the Portuguese maritime network and the Indian Ocean, and cut and set in Rajasthan — a supply chain that ran halfway round the world before the eighteenth century. A Portuguese-speaking guide can trace that route in a gem museum better than anyone else.',
    covers: [
      'The Colombian emerald route into Mughal and Rajput India, and the Portuguese and Spanish maritime trade that carried it.',
      'Jaipur’s gem-cutting trade today, and how a four-hundred-year-old import pattern turned into the world’s largest coloured-stone cutting industry.',
      'The Portuguese vocabulary inside Hindi that you will hear in the bazaar, and the trade goods it came attached to.',
    ],
    faq: {
      question: 'Is there a Portuguese connection to Jaipur’s gem trade?',
      answer:
        'A structural one. Much of the emerald in historic Mughal and Rajput jewellery is Colombian — mined in the Americas, carried to Europe, and traded into India through the maritime networks the Portuguese opened and then shared with others. Jaipur became the cutting and setting centre, and still is: it handles more coloured stone than anywhere else. A Portuguese-speaking guide can follow that chain with you through the Albert Hall collections and then into the working gem quarter, which turns a shopping district into economic history.',
    },
  },

  // ============================== UDAIPUR ==============================
  'udaipur:english': {
    angle:
      'Udaipur’s reputation in English was made by one book. James Tod’s Annals and Antiquities of Rajasthan, written in the 1820s by a British political agent who admired Mewar enormously, created the romantic Rajput — and almost every English-language description of this city since has been working from it. A good English commentary tells you that before the lake does its work on you.',
    covers: [
      'Tod’s Annals: what he got right about Mewar, what he romanticised, and how much of today’s tourist narrative is still his.',
      'The 1818 treaty that made Mewar a British protected state, and what it ended.',
      'The City Palace museum galleries read against their own labels — which are good, and where the dynastic account they give is the family’s rather than the historian’s.',
    ],
    faq: {
      question: 'How much of Udaipur’s romantic reputation is actually historical?',
      answer:
        'The core is solid and the gloss is nineteenth-century. Mewar genuinely did refuse the Mughal marriage alliances that Amber and Jodhpur accepted, genuinely lost Chittorgarh for it, and genuinely built this city in the hills afterwards — that is documented. The chivalric framing around it, the heroic tone, the sense that this was the last free Hindu kingdom, is largely James Tod writing in the 1820s for a British readership. A guide who separates the two gives you a better city than one who delivers Tod with a straight face.',
    },
  },
  'udaipur:hindi': {
    angle:
      'Maharana Pratap and the battle of Haldighati are not a footnote in Hindi — they are a central episode in how north India narrates resistance, taught, filmed and recited. A Hindi-speaking guide in the Mewar palace is working inside a living tradition rather than translating one, and can tell you where the bardic version and the archival one differ.',
    covers: [
      'Haldighati and Maharana Pratap in the bardic and popular Hindi tradition, and what the Mughal chronicles say about the same battle.',
      'The Mewar court’s miniature painting as narrative — the Ramayana and Krishna cycles in the Krishna Vilas, read as story rather than style.',
      'Jagdish Temple as a working Vishnu temple, with the aarti and the terminology explained from inside the tradition.',
    ],
    faq: {
      question: 'Is Haldighati worth visiting from Udaipur?',
      answer:
        'It is about forty kilometres out and it is a field with a memorial, so manage your expectations: there is very little to look at. What it has is significance, and whether that is worth half a day depends entirely on how much the Pratap story means to you. For many Indian travellers it means a great deal and the visit is the point of the trip; for most foreign visitors the City Palace galleries tell the same story better. A Hindi-speaking guide will give you that choice honestly rather than selling you the drive.',
    },
  },
  'udaipur:french': {
    angle:
      'Rajput miniature painting entered the European canon largely through French collectors and scholars, and the Mewar school is one of the strongest. The City Palace holds Mewar painting in the rooms it was made for, which is a different experience from seeing it in a vitrine in Paris — and a French commentary can make that point precisely.',
    covers: [
      'The Mewar painting school: pigment, scale, the ragamala and Ramayana cycles, and how it differs from the Mughal workshops.',
      'The City Palace as an accretion rather than a design — four centuries, many rulers, each adding a wing in the taste of their period.',
      'Lake Pichola as a built landscape: the dams, the islands, the palaces placed to be seen from each other.',
    ],
    faq: {
      question: 'Can I see Mewar miniature painting in Udaipur rather than in a museum abroad?',
      answer:
        'Yes, and in the rooms it was painted for, which is the whole advantage. The City Palace’s Krishna Vilas and the Zenana Mahal galleries hold Mewar work in situ, and there are working miniature studios in the old city where you can watch the technique — squirrel-hair brush, mineral pigment, burnishing from behind — being used today. A French-speaking guide with an interest in the school can take you from the gallery to the studio in an afternoon and make the connection explicit.',
    },
  },
  'udaipur:german': {
    angle:
      'The City Palace of Udaipur is not one building but four hundred years of additions by eleven rulers, each extending the last in the material and taste of their own period — and because it was never demolished and rebuilt, you can read the sequence off the walls. For a visitor interested in how buildings grow, it is the most legible palace in Rajasthan.',
    covers: [
      'The palace’s construction sequence: which courtyards are sixteenth-century, which are nineteenth, and how the joins show.',
      'The lake system as hydraulic engineering — Pichola and Fateh Sagar, the dams and the gravity feed that still runs the fountains at Saheliyon ki Bari.',
      'The siting of the city itself: why Mewar’s capital moved into the hills after Chittorgarh, and what the terrain was chosen to do.',
    ],
    faq: {
      question: 'Why was Udaipur built here and not somewhere easier?',
      answer:
        'Defence, and a particular kind of it. Mewar’s old capital at Chittorgarh was a plains fortress on a plateau and it fell three times to besieging armies. After the 1567 siege the court moved into the Aravalli hills, where the approaches are narrow, the water is held in a lake system that can be controlled, and a conventional siege army cannot deploy. The lake that everyone photographs is a defensive and hydraulic work before it is a view, and a German-speaking guide who frames it that way gives you a city with a reason rather than a postcard.',
    },
  },
  'udaipur:spanish': {
    angle:
      'Mewar spent three centuries refusing to submit to a much larger empire and organised its whole identity around that refusal — holding a frontier, losing its capital, rebuilding in the hills, and remembering it all in paint and verse. A Spanish-speaking traveller has a long frontier-kingdom history of their own to think with here, and it makes the Mewar story legible in a way the usual palace tour does not.',
    covers: [
      'Mewar against the Mughals: Chittorgarh, Haldighati, and why the Sisodias refused the marriage alliances that Amber accepted.',
      'The City Palace’s water architecture and courtyards, and the Andalusian comparison that genuinely applies to them.',
      'The Jag Mandir island palace, where Shah Jahan sheltered as a rebel prince before he became emperor.',
    ],
    faq: {
      question: 'What makes Udaipur different from Jaipur and Jodhpur?',
      answer:
        'The politics, and you can see it in the buildings. Jaipur’s rulers married into the Mughal dynasty and served it; Jodhpur’s did much the same; Udaipur’s refused, repeatedly, and lost their capital at Chittorgarh over it. So Amber is full of Mughal decorative schemes and Mughal gardens, while Udaipur’s palace is a more purely Rajput accumulation with far less Mughal in it. Seeing Amber and then Udaipur in the same week, with a guide who sets that up, is the single most useful comparison in Rajasthan.',
    },
  },
  'udaipur:italian': {
    angle:
      'The miniature is the art form of this city, and an Italian commentary has the right vocabulary for it: pigment ground from mineral, bound and laid in thin layers on burnished paper, worked with a brush of a few hairs — a technique closer to tempera than to anything in the modern repertoire. Udaipur still has working studios, which makes the comparison demonstrable rather than theoretical.',
    covers: [
      'Mewar miniature technique, materials and workshop practice, and where to see it being done today.',
      'The Chini Chitrashala in the City Palace — a gallery of Chinese and Dutch tilework collected by the Mewar court, which almost nobody is shown.',
      'The Mor Chowk peacock mosaics: thousands of glass pieces set in three panels, and how that kind of surface work is made and repaired.',
    ],
    faq: {
      question: 'Can I watch miniature painting being made in Udaipur?',
      answer:
        'Yes — the old city around Jagdish Temple has working studios, and the better ones will show you the whole process rather than just selling you the result: the mineral pigments, the squirrel-hair brush, the burnishing of the paper from behind, the order the layers go on in. An Italian-speaking guide can translate the technical conversation, which is where the interest is, and can also tell you honestly which studios are workshops and which are shops with an easel at the front.',
    },
  },
  'udaipur:japanese': {
    angle:
      'Udaipur is the city where Japanese itineraries most often lose time to one misunderstanding: the Lake Palace in the photographs is a hotel, it admits its guests only, and no tour goes inside it. Establishing that at the start — and showing you Jag Mandir, the island palace you can actually walk around — is the single most useful thing a guide does here.',
    covers: [
      'What is visitable and what is not: Jag Mandir yes, the Taj Lake Palace no, the boat ride circling both.',
      'The City Palace’s three hours and how to compress them to two if the day is tight, including which galleries to keep.',
      'The boat timings — last departures around five — and how they constrain an afternoon that also wants the palace.',
    ],
    faq: {
      question: 'Can I visit the palace in the middle of the lake?',
      answer:
        'There are two, and the answer differs. The Taj Lake Palace, the white one in every photograph of Udaipur, is a working hotel and admits only its own guests — no tour enters it. Jag Mandir, the other island, is open: the boat from the City Palace jetty lands there and you can walk the courtyard and the pavilions. A guide who tells you this before you board saves the disappointment; one who lets you assume otherwise has mismanaged the afternoon.',
    },
  },
  'udaipur:mandarin': {
    angle:
      'The City Palace has a gallery of Chinese and Dutch tilework — the Chini Chitrashala — assembled by the Mewar court from imported ceramic, and it is one of the least-visited rooms in the complex. For a Mandarin-speaking traveller it is the unexpected thing in Udaipur: evidence of a Rajput court collecting Chinese material a long way inland.',
    covers: [
      'The Chini Chitrashala: the imported Chinese and Dutch tiles, how they reached a landlocked Rajput court, and what the collection says about eighteenth-century trade.',
      'The City Palace galleries in an order that fits a single visit, with the Mor Chowk and the Amar Vilas terrace kept.',
      'The maritime and overland routes that brought porcelain and tile into Rajasthan, and the ports they came through.',
    ],
    faq: {
      question: 'Is there Chinese material in Udaipur’s palace?',
      answer:
        'Yes — there is a gallery of it. The Chini Chitrashala, the "Chinese art place", holds imported Chinese and Dutch tilework that the Mewar rulers collected and set into the walls. It is a small room, it is well off the main visitor route, and most guides walk straight past it. A Mandarin-speaking guide who knows it is there can show you a Rajput court buying Chinese ceramic five hundred kilometres from the nearest coast, which is a more interesting fact about Udaipur than the lake.',
    },
  },
  'udaipur:russian': {
    angle:
      'Udaipur is the Rajput capital that refused the empire, and the architecture is what refusal looks like: four centuries of accretion with very little of the imperial style in it, built in a defensible valley after the plains fortress fell. For a Russian-speaking traveller used to reading power off buildings, Udaipur is unusually direct about its politics.',
    covers: [
      'Mewar’s long refusal: Chittorgarh’s three sieges, the move into the hills, and how the City Palace avoids the Mughal vocabulary that Amber embraces.',
      'The lake system as defence and as water supply, and the siting logic of the whole city.',
      'The Mewar cavalry and the Rajput military tradition, set against the Central Asian horse trade that supplied both sides.',
    ],
    faq: {
      question: 'Do you have Russian-speaking guides in Udaipur?',
      answer:
        'Yes, on the Rajasthan regional licence — the same basis as Jaipur and Jodhpur. Udaipur is a smaller guide market than Jaipur, so book forty-eight to seventy-two hours ahead rather than on the day, and more than that in the December-to-February peak. If you are travelling Jaipur–Jodhpur–Udaipur, tell us at the outset: the car and driver stay with you throughout and we arrange a Russian-speaking guide in each city rather than leaving the last one to chance.',
    },
  },
  'udaipur:portuguese': {
    angle:
      'Jag Mandir, the island palace in Lake Pichola, sheltered Prince Khurram when he was in rebellion against his own father — the prince who would become Shah Jahan and build the Taj Mahal. It is a small island with a large story on it, and a Portuguese commentary can set it in the wider seventeenth century, when Portuguese Goa was dealing with the same Mughal court from the other side.',
    covers: [
      'Jag Mandir and Prince Khurram’s exile, and what Mewar gained by sheltering a rebel heir.',
      'The Portuguese maritime trade that supplied inland Rajasthan with ceramic, ivory and silver, and the ports it came through.',
      'The City Palace’s imported material — tile, glass, mirror — and the long supply chains behind a landlocked court’s luxury.',
    ],
    faq: {
      question: 'Is Portuguese available as a guide language in Udaipur?',
      answer:
        'Yes, with the most notice of the ten — seventy-two hours, and more in the peak season. Portuguese is the thinnest language on our list everywhere, and Udaipur is a smaller market than Jaipur, so this is the one combination we would always rather you booked before flying than asked for at the hotel desk. If the dates are firm, send them early and we will confirm the guide in writing with the licence card attached.',
    },
  },

  // ============================== VARANASI ==============================
  'varanasi:english': {
    angle:
      'Varanasi has been written about in English for two hundred years, mostly badly — as spectacle, as squalor, as spiritual shorthand. An English commentary here earns its fee by resisting all three: explaining what is actually happening on a ghat at six in the morning, in plain terms, without either exoticising it or apologising for it.',
    covers: [
      'What the ghats are for, ghat by ghat: bathing, washing, wrestling, cremation, and the panchakroshi pilgrimage route that links them.',
      'Sarnath and the archaeology: how the site was lost, how it was found again, and what the Ashokan lion capital in the museum became.',
      'The conduct questions answered before they arise — where photography stops, how to pass a cremation, which of the men approaching you is what he says he is.',
    ],
    faq: {
      question: 'Is Varanasi overwhelming without a guide?',
      answer:
        'For most first-time visitors, yes — and not for the reason people expect. The difficulty is not the crowds, it is that you cannot tell what you are looking at. The lanes behind the ghats are genuinely unnavigable on a first visit, two of the ghats are working cremation grounds with conduct that matters, and a steady stream of people will offer to be your priest, your boatman or your guide. An English-speaking licensed guide resolves all of that in the first ten minutes, which is why this is the city where travellers most often tell us afterwards that the guide made the trip.',
    },
  },
  'varanasi:hindi': {
    angle:
      'Varanasi is a city of texts, and in Hindi they can be read to you rather than described. Tulsidas wrote the Ramcharitmanas here, Kabir was a weaver in this city, and the aarti performed at Dashashwamedh every evening is a sung text with a meaning. A Hindi-speaking guide can tell you what is being sung while it is being sung.',
    covers: [
      'The Ganga aarti as text: what the verses say, what the lamps and the conch are doing, and the order of the ceremony.',
      'Tulsidas and Kabir in the city they worked in — the Awadhi of the Ramcharitmanas, the Hindi of Kabir’s couplets, and where both can still be heard.',
      'Banaras as a weaving city: the silk trade, the zari technique, and the Hindi and Urdu vocabulary of the looms.',
    ],
    faq: {
      question: 'Does a Hindi-speaking guide add much at the aarti?',
      answer:
        'It changes what the aarti is. Watched without the language, it is a well-choreographed ceremony with fire and bells for an hour. Watched with someone translating the verses as they are sung, naming the gestures and telling you which part is addressed to the river and which to the city, it is a text being performed. The same is true at Kashi Vishwanath, where the aarti timings each have a different character. If anyone in your group reads or speaks some Hindi, this is the city where it pays off most.',
    },
  },
  'varanasi:french': {
    angle:
      'French Indology is one of the oldest scholarly traditions on this subject — Sanskrit chairs in Paris from the early nineteenth century, and a long line of French scholars working on exactly the texts and rites Varanasi performs. A French commentary here can be precise about what a rite is for, which is the thing most Varanasi tours substitute atmosphere for.',
    covers: [
      'The rites of the ghats described precisely: what a shraddha is, what the panchakroshi circuit does, what the aarti is addressed to.',
      'Sarnath and the Buddhist archaeology, and the French and European scholarship that helped reconstruct it.',
      'The Sanskrit terms left in Sanskrit and glossed, rather than translated into approximate French equivalents that lose the distinction.',
    ],
    faq: {
      question: 'Will a French-speaking guide in Varanasi explain the religious practices properly?',
      answer:
        'A good one will, and will tell you where the explanations are contested. Varanasi’s practices are specific — a cremation at Manikarnika, a shraddha offering on the steps, the panchakroshi pilgrimage, the evening aarti — and each has a logic that can be stated plainly rather than gestured at. Ask your guide for the structure rather than the atmosphere; the atmosphere arrives on its own and does not need help.',
    },
  },
  'varanasi:german': {
    angle:
      'The German-language scholarship on the Veda is the deepest there is. Max Müller’s Rig Veda edition, the nineteenth-century Sanskrit chairs at Bonn, Tübingen and Berlin, the Petersburg dictionary — a great deal of what is known about the texts this city recites was established in German. A German commentary in Varanasi can work from that rather than around it.',
    covers: [
      'The Vedic and Sanskrit textual tradition and the German scholarship that edited it, set against what is actually chanted on the ghats today.',
      'Sarnath’s excavation and stratigraphy: how the site was identified, what the Dhamek Stupa is built over, and what the museum holds.',
      'The Banarasi silk looms as a production system — the drawloom, the zari, the division of labour in the weaving mohallas.',
    ],
    faq: {
      question: 'Is the Sanskrit heard in Varanasi the same as the Sanskrit in the texts?',
      answer:
        'It is the same language and a different use of it. What is chanted on the ghats and in the temples is largely liturgical — mantras, stotras, the aarti verses — recited within a living ritual rather than read as literature, and the pronunciation follows regional recitation traditions rather than reconstructed Vedic. A German-speaking guide with any grounding in the textual tradition can tell you which text a chant comes from and how old it is, which makes the morning considerably more interesting than being told it is Sanskrit.',
    },
  },
  'varanasi:spanish': {
    angle:
      'Varanasi is the hardest city in India to visit well, and almost nothing about how to do it exists in Spanish. The conduct questions — where a camera must be put away, how to pass a cremation, who is actually a priest — are what a Spanish-speaking traveller most needs answered, and they are precisely the questions that cannot be answered by a sign.',
    covers: [
      'Conduct, in advance: the two cremation ghats, the photography boundary, the donation approaches that are scams, and what to do with your shoes.',
      'The ghats as a working riverfront — seven kilometres of it — rather than a single viewpoint, and how the boat ride makes that legible.',
      'Sarnath for context: the Buddha’s first sermon, and why a Buddhist site sits ten kilometres from the Hindu holy city.',
    ],
    faq: {
      question: 'What should I not do in Varanasi?',
      answer:
        'Four things, and a guide will tell you all of them before you need them. Do not photograph the cremation ghats at Manikarnika or Harishchandra. Do not accept an offer to be taken closer to a cremation for a donation — that approach is a known scam and the money does not reach the families. Do not let anyone tie a thread on your wrist or perform a blessing you did not ask for, because a price follows. And leave your phone in the car before Kashi Vishwanath, where it will not be admitted. None of it is complicated; all of it is easier with someone who says it first.',
    },
  },
  'varanasi:italian': {
    angle:
      'Banaras is a silk city. The brocade woven here — the zari work with metal thread, the drawloom patterning, the weaving mohallas that have done it for generations — is a textile tradition Italy can meet on equal terms, and an Italian commentary can treat the looms as the craft quarter they are rather than a shopping stop.',
    covers: [
      'Banarasi brocade: the drawloom, the zari, the designs and their Persian antecedents, and how to tell handloom from power loom.',
      'The weaving mohallas and who works in them — a largely Muslim weaving community in a Hindu pilgrimage city, which is most of Varanasi’s social history in one fact.',
      'Sarnath’s sculpture and the Gupta-period carving in the museum, read as material and technique.',
    ],
    faq: {
      question: 'Can I see Banarasi silk being woven rather than just sold?',
      answer:
        'Yes, and it is worth doing. The weaving happens in the mohallas away from the ghats, on handlooms and increasingly on power looms, and the difference between the two is visible once someone shows you what to look at — the reverse of the cloth, the float of the zari, the edge. An Italian-speaking guide can translate the technical conversation with a weaver, and will also tell you that the shops on the main lanes mostly do not weave anything. If you intend to buy, see a loom first.',
    },
  },
  'varanasi:japanese': {
    angle:
      'Sarnath is a Japanese Buddhist site as much as an Indian one. The Mulagandha Kuti Vihara there was built in the twentieth century by the Maha Bodhi Society and its interior murals were painted by Kosetsu Nosu, a Japanese artist, over several years. For a Japanese-speaking pilgrim Sarnath is not an excursion from Varanasi — it is often the reason for the journey.',
    covers: [
      'Sarnath: the Dhamek Stupa on the site of the first sermon, the excavated monastery, and the Mulagandha Kuti Vihara with Kosetsu Nosu’s murals.',
      'The Ashokan lion capital in the Sarnath museum — the original of the Indian state emblem — and the pillar it stood on.',
      'The vocabulary kept distinct: stupa, vihara, temple and ghat are four different things, and the day visits all four.',
    ],
    faq: {
      question: 'Is there a Japanese connection at Sarnath?',
      answer:
        'A direct one. The Mulagandha Kuti Vihara, the modern temple beside the Dhamek Stupa, carries interior wall paintings of the Buddha’s life executed by the Japanese artist Kosetsu Nosu in the twentieth century — a commission that took him years. For Japanese-speaking visitors that building usually matters as much as the stupa itself, and a guide who knows it is there will plan the Sarnath visit around both rather than treating the temple as a modern afterthought.',
    },
  },
  'varanasi:mandarin': {
    angle:
      'We know where Sarnath is because a Chinese monk wrote it down. Xuanzang travelled through India in the seventh century, described the site and its monuments in detail, and his account was used centuries later to identify and excavate what archaeologists were looking at. For a Mandarin-speaking visitor, this is the one place in India where the Chinese record is the primary source.',
    covers: [
      'Xuanzang at Sarnath: what he recorded, how his account was used to locate and read the site, and what matches what is standing.',
      'The Dhamek Stupa, the monastery excavations and the Ashokan pillar, walked in the order Xuanzang described them.',
      'Faxian and the earlier Chinese pilgrim record, and the overland route both men took to get here.',
    ],
    faq: {
      question: 'Did Xuanzang really visit Sarnath?',
      answer:
        'He did, in the seventh century, and he described it carefully — the monastery, the stupas, the pillar, the number of monks resident. When the site was excavated in the nineteenth and twentieth centuries, his account was one of the texts used to work out what the mounds were. That makes Sarnath unusual: for a Mandarin-speaking traveller the best early description of the place is in your own language and was written by someone who walked the same ground. A guide who can take you round with that in hand gives you a reading of the site that almost no other visitor gets.',
    },
  },
  'varanasi:russian': {
    angle:
      'Varanasi tends to hold Russian-speaking travellers longer than the European average, and the questions get more specific as a result: not what is happening on the ghats but why this ghat and not that one, what the panchakroshi circuit is, how a cremation is actually conducted. A Russian commentary here can go past the first morning’s worth of explanation.',
    covers: [
      'The seven kilometres of ghats as a system — the pilgrimage circuit, the named ghats and what each is used for.',
      'Cremation at Manikarnika explained properly: the sequence, the wood, who performs it, and the conduct expected of onlookers.',
      'Sanskrit and Hindi terms transliterated into Cyrillic and used consistently, so the vocabulary accumulates across the day instead of resetting.',
    ],
    faq: {
      question: 'Can I spend more than one day in Varanasi with a guide?',
      answer:
        'It is the city on this list where a second day adds the most. The first day is the sunrise boat, the lanes, the temple and the evening aarti — the irreducible core. A second day can take the ghats you did not reach, the weaving mohallas, Ramnagar Fort across the river, and Sarnath at proper length rather than squeezed into an afternoon. Russian-speaking guides are available here on the Northern Region licence; book forty-eight hours ahead, and for two consecutive days tell us at the outset so the same guide covers both.',
    },
  },
  'varanasi:portuguese': {
    angle:
      'Banarasi silk reached Europe through the maritime trade the Portuguese opened, and a surprising amount of the vocabulary of that trade is still in both languages. A Portuguese commentary in Varanasi can connect the loom in a back lane to the ports on the other side of the subcontinent, which is a longer and more interesting line than the ghats alone.',
    covers: [
      'The textile trade out of Banaras and the maritime routes that carried it, through Bengal and the western ports.',
      'Portuguese words still in use in Hindi and Urdu across the bazaar, and the goods they arrived attached to.',
      'Sarnath and the Buddhist layer, for the context that explains why a Buddhist site sits beside the Hindu holy city.',
    ],
    faq: {
      question: 'How far ahead should I book a Portuguese-speaking guide in Varanasi?',
      answer:
        'Seventy-two hours as a minimum, and longer between December and February. Portuguese is the thinnest of the ten languages we arrange anywhere, and Varanasi is a Northern Region licence city with a smaller foreign-language bench than Delhi or Agra. If your dates are fixed, send them as soon as you have them: we confirm in writing with a photograph of the guide’s licence card, so you know who is meeting you before you pay anything.',
    },
  },

  // ============================== AMRITSAR ==============================
  'amritsar:english': {
    angle:
      'The 1919 Jallianwala Bagh massacre is documented in English by the people responsible for it. The Hunter Committee took evidence, General Dyer gave testimony and explained his reasoning in his own words, and the record was published. An English commentary at that garden can quote the man who gave the order, which is considerably more damning than any paraphrase.',
    covers: [
      'Jallianwala Bagh with the Hunter Committee record: the narrow entrance, the duration of the firing, the casualty dispute, and Dyer’s own account of why he did not provide warning.',
      'The Partition Museum’s oral histories and documentary record of 1947, and how the Punjab boundary was drawn.',
      'The Golden Temple complex explained in English with the Punjabi terms kept and glossed rather than translated away.',
    ],
    faq: {
      question: 'Is Jallianwala Bagh difficult to visit?',
      answer:
        'It is a small garden that takes forty-five minutes, and the difficulty is not logistical. The entrance lane is still the narrow one that gave people nowhere to go, the bullet marks are preserved in the walls, and the well that people jumped into is there. A guide who gets the tone right — factual, unhurried, not performing grief — makes it a serious forty-five minutes. If you have children with you, say so beforehand and ask the guide to pitch it accordingly; they will.',
    },
  },
  'amritsar:hindi': {
    angle:
      'The Guru Granth Sahib is in Gurmukhi script and in a language a Hindi speaker can largely follow, which means a Hindi or Punjabi-speaking guide at the Golden Temple can tell you what is being sung rather than that singing is taking place. The kirtan runs almost continuously; without the language it is beautiful background, and with it, it is the point.',
    covers: [
      'The shabad kirtan being sung as you walk the parikrama — what the verse is, which Guru or saint composed it, and what it says.',
      'The langar as an institution with a theology behind it, not a free meal with a nice story attached.',
      'The palki procession at dawn and dusk, with the sequence and the terms explained from inside the tradition.',
    ],
    faq: {
      question: 'Do I need Punjabi, or is Hindi enough at the Golden Temple?',
      answer:
        'Hindi is enough to follow a guide, and a Hindi-speaking guide here will usually also have Punjabi — most Amritsar guides do, because the scripture and the city both require it. The useful distinction is not Hindi against Punjabi but whether your guide can read Gurmukhi and gloss the verse being sung. Ask; it is the single thing that most changes a Golden Temple visit, and the answer is a straightforward yes or no.',
    },
  },
  'amritsar:french': {
    angle:
      'There is very little good French-language material on Sikhism, which makes a French-speaking guide at the Golden Temple unusually valuable: almost everything a French visitor needs to know about what they are looking at has to come from the person standing next to them. The conduct, the theology and the history are all first-time information.',
    covers: [
      'The conduct briefing before the gate: head covering, shoes, the water channel, the sanctum, and where photography stops.',
      'Sikhism’s structure explained in French without borrowing Catholic vocabulary — a Guru is not a saint, a gurdwara is not a church, the Granth is not a catechism.',
      'Jallianwala Bagh and 1919 in the context of the French reader’s own twentieth-century history, which makes the colonial argument land differently.',
    ],
    faq: {
      question: 'Is Sikhism explained anywhere at the Golden Temple in French?',
      answer:
        'Essentially nowhere, which is the reason to book a guide here rather than wing it. The complex provides no commentary in any language, the signage is minimal, and the French-language material available online is thin and often wrong about basic categories. A French-speaking licensed guide gives you the conduct before you need it and the theology while you are looking at it, and will take you into the langar, which is the part most visitors remember.',
    },
  },
  'amritsar:german': {
    angle:
      'The langar at the Golden Temple serves free meals continuously, to anyone, at a scale that is genuinely industrial — a kitchen, a dishwashing line, a flour mill, a volunteer rota and a supply chain, all running twenty-four hours. For a German-speaking visitor interested in how things work, it is the most impressive system in north India, and you are allowed to walk through all of it.',
    covers: [
      'The langar as a system: the kitchen, the roti machines and the hand-rolling lines, the washing, the volunteer organisation, and the scale it runs at.',
      'The Harmandir Sahib’s construction — the sarovar, the causeway, the gold leaf over copper, and the restoration cycles.',
      'The Partition Museum’s documentary record, and the 1947 boundary as an administrative act with consequences you can still see in the city.',
    ],
    faq: {
      question: 'Can I see the Golden Temple kitchen?',
      answer:
        'Yes — you can walk through it, and you can help. The langar kitchen is open to visitors, it runs around the clock, and volunteers roll roti, wash dishes and serve in shifts that anyone may join. Nobody will ask who you are. For a visitor who wants to understand the place rather than photograph it, an hour in the kitchen does more than an hour on the parikrama, and a German-speaking guide can walk you through the logistics of it station by station.',
    },
  },
  'amritsar:spanish': {
    angle:
      'The terminology is the whole problem in Spanish. Templo, santo, sacerdote, misa — the available religious vocabulary is Catholic, and every one of those words is wrong for what you are looking at. A gurdwara is not a temple with a different god in it; there is no priest, no mass and no idol. A Spanish-speaking guide who gets this right at the gate saves the whole visit.',
    covers: [
      'The categories stated plainly: gurdwara, Guru, Granth, kirtan, langar — what each is, and which Spanish word to stop using.',
      'The conduct: covered head, bare feet, the water channel, photography on the parikrama but not in the sanctum.',
      'Jallianwala Bagh and the Partition Museum, and the twentieth-century history that is still within family memory in this city.',
    ],
    faq: {
      question: 'Is the Golden Temple a Hindu temple?',
      answer:
        'No, and the distinction matters more here than almost anywhere else in India. It is the central gurdwara of Sikhism, which is a separate religion with its own scripture, its own history and no image-worship at all — there is no idol in the sanctum, there is a book, and what is happening is the continuous singing of that book. It is also open to everyone without charge and feeds everyone without charge, which follows from the theology rather than from hospitality. A Spanish-speaking guide who establishes that before you walk in changes what you see for the next three hours.',
    },
  },
  'amritsar:italian': {
    angle:
      'The Harmandir Sahib is gold leaf over copper over marble, and its lower walls carry pietra dura and marble inlay in the same tradition as the Mughal work at Agra — commissioned, in the early nineteenth century, by a Sikh court employing the same craft lineages. An Italian commentary can read that surface properly instead of calling it decoration.',
    covers: [
      'The marble inlay and pietra dura on the lower walls of the Harmandir Sahib, and the Mughal craft lineage it comes from.',
      'The gilding: gold leaf over copper sheet, the restoration cycle, and what Ranjit Singh’s early-nineteenth-century patronage paid for.',
      'The Partition Museum and Jallianwala Bagh for the modern history, which in this city is inseparable from the shrine.',
    ],
    faq: {
      question: 'Is there inlay work at the Golden Temple like the Taj Mahal’s?',
      answer:
        'There is, and it is rarely pointed out. The lower marble walls of the Harmandir Sahib carry pietra dura and inlay in the same technique as the Mughal work in Agra — floral panels in semi-precious stone, executed by craftsmen from the same lineages, under the patronage of the Sikh court in the early nineteenth century. Most visitors see gold and water and miss it. An Italian-speaking guide who knows the craft will take you along the parikrama and show you the panels, which is a quiet ten minutes and one of the better ones in Amritsar.',
    },
  },
  'amritsar:japanese': {
    angle:
      'The Golden Temple asks for exactly the conduct that comes most naturally to a Japanese visitor: shoes off, head covered, quiet, unhurried, no photography where it is not welcome. What a Japanese-speaking guide adds is the vocabulary — because the words for shrine, temple and worship in Japanese carry assumptions that do not fit a gurdwara, and using them loosely obscures what is in front of you.',
    covers: [
      'The terms kept distinct: gurdwara, Guru, Granth Sahib, kirtan, langar — and which familiar Japanese religious words to set aside.',
      'The practical sequence: where shoes go, where the scarves are, the water channel, the causeway queue, and how long each takes.',
      'The langar, including eating in it and helping in the kitchen, which most itineraries leave out and should not.',
    ],
    faq: {
      question: 'How long should I allow for the Golden Temple?',
      answer:
        'Three hours is right and two is the minimum. The parikrama around the sarovar takes half an hour at a walk; the causeway queue to the sanctum can be forty minutes or longer; the Central Sikh Museum above the entrance is worth half an hour; the langar, if you eat in it, is another forty minutes. Dawn is both the best hour and the quietest. A Japanese-speaking guide will give you the plan with those timings attached rather than a single figure, which is what a tight itinerary actually needs.',
    },
  },
  'amritsar:mandarin': {
    angle:
      'A good number of Mandarin-speaking visitors arrive at the Golden Temple with a connection already — the Sikh communities of Hong Kong, Singapore and Malaysia are long-established, and their gurdwaras are familiar buildings in those cities. A Mandarin commentary here can start from that rather than from zero.',
    covers: [
      'The Harmandir Sahib as the central gurdwara, set against the diaspora gurdwaras of Hong Kong, Singapore and Malaysia.',
      'The Sikh migration out of Punjab under the colonial economy, and how the communities of South-East and East Asia were formed.',
      'The langar, the conduct and the Gurmukhi scripture, with the terminology kept distinct from Buddhist and Daoist vocabulary.',
    ],
    faq: {
      question: 'Why are there Sikh communities in Hong Kong and Singapore?',
      answer:
        'Colonial recruitment, mostly, and then trade. Sikhs from Punjab were recruited in large numbers into the police and military of the British Asian ports in the nineteenth and early twentieth centuries, and trading and artisan migration followed, which is how the long-established Sikh communities of Hong Kong, Singapore, Malaysia and Shanghai came about. For a Mandarin-speaking visitor that makes Amritsar the origin point of a community you may already know, and a guide who makes that connection gives the visit a thread the standard tour does not have.',
    },
  },
  'amritsar:russian': {
    angle:
      'Punjab was the corridor. Every army and every caravan that entered India overland came through this province — Central Asian, Afghan, Persian — and Amritsar sits on that road. For a Russian-speaking traveller with the Central Asian geography already in mind, Punjab is the hinge rather than the edge.',
    covers: [
      'Punjab as the overland corridor: the invasion and trade routes from Central Asia, and what Ranjit Singh’s Sikh empire did with them.',
      'The Golden Temple’s conduct and theology, with the Sikh vocabulary established in Russian rather than borrowed from Orthodox terms.',
      'Partition in 1947 and what the boundary did to this province, which the Partition Museum documents in detail.',
    ],
    faq: {
      question: 'Is Amritsar worth adding to a Delhi–Agra–Jaipur trip?',
      answer:
        'It is a genuine detour — four hundred and fifty kilometres north-west of Delhi, a long drive or a short flight — and it is the one addition to the Golden Triangle that is a different country rather than more of the same. The Golden Triangle is Mughal and Rajput courts; Amritsar is a living shrine, a colonial massacre site, and the Partition border. If you have the days, take them. A Russian-speaking guide is available here on the Northern Region licence, which is the same licence as Delhi and Agra, so one guide can travel the whole route with you if you prefer.',
    },
  },
  'amritsar:portuguese': {
    angle:
      'Amritsar is the hardest city on this list to find a Portuguese-speaking guide in, and the one where a visitor is least likely to manage without any guide at all — nothing in the complex is explained, the conduct rules are unposted, and the twentieth-century history is not self-evident. If the language matters to you, this is the booking to make first.',
    covers: [
      'The conduct and the categories, established in Portuguese before you reach the gate: gurdwara, Guru, Granth, langar.',
      'Jallianwala Bagh in 1919 and the Partition of 1947, the two pieces of modern history the city is built around.',
      'The langar, and the invitation to eat and help in it, which is the part of Amritsar visitors remember longest.',
    ],
    faq: {
      question: 'Can you arrange a Portuguese-speaking guide in Amritsar?',
      answer:
        'Yes, and with the longest lead time on our list — seventy-two hours as an absolute minimum and a week if your dates are firm. Portuguese is the thinnest of the ten languages everywhere, Amritsar is a smaller market than Delhi or Agra, and we would rather tell you that plainly than confirm and then substitute an English-speaking guide on the morning. Send the dates early; we confirm in writing with the guide’s licence card attached.',
    },
  },

  // ============================== JODHPUR ==============================
  'jodhpur:english': {
    angle:
      'Two English words came out of this city: jodhpurs, the riding breeches, and the Jodhpur polo that popularised them. The twentieth-century end of Jodhpur’s story — Umaid Bhawan, built through the 1930s as famine relief work, Art Deco at the scale of a palace — has a rich English-language record and almost no presence in the standard fort tour.',
    covers: [
      'Umaid Bhawan: commissioned in 1929, built over fifteen years partly as drought relief, and finished in an Art Deco idiom with imported interiors.',
      'Jodhpurs and Jodhpur polo, and the Edwardian sporting connection that carried the city’s name into English.',
      'Mehrangarh’s museum galleries, which are genuinely well labelled, and what a guide should therefore spend the time on instead.',
    ],
    faq: {
      question: 'Is Umaid Bhawan worth visiting if most of it is a hotel?',
      answer:
        'The museum wing is open and it takes about an hour, and whether that hour is worth it depends on your interest. It is not a palace in the Mehrangarh sense — it is a 1930s Art Deco building, one of the last great palaces built anywhere, put up over fifteen years partly to give work during a long drought. If the twentieth century interests you it is the most unusual building in Rajasthan. If you came for forts, skip it and give the time to the blue city instead; an English-speaking guide will tell you that rather than selling you the ticket.',
    },
  },
  'jodhpur:hindi': {
    angle:
      'Jodhpur is a Marwari city, and Marwari is the point. The trading families that went out from this region to Calcutta, Bombay and beyond — and in many cases still run large parts of the Indian economy — came from Marwar, and a Hindi-speaking guide can tell that story in the dialect and the bazaar it happened in.',
    covers: [
      'The Marwari merchant diaspora: who left, when, where they went, and the havelis and trading networks they left behind.',
      'The Rathore genealogy as the bards recite it in Marwari, and where the recited version and the record diverge.',
      'Sardar Market and the clock tower by trade, in the language the trade is conducted in.',
    ],
    faq: {
      question: 'What is Marwari, and will I hear it in Jodhpur?',
      answer:
        'Marwari is the language of this region — related to Hindi and not the same as it, with its own literature and a strong bardic tradition. You will hear it constantly in the market and the old city, and a Hindi-speaking guide from Jodhpur will have it natively. It matters for two reasons: the Rathore court poetry and genealogies are in it, and the trading families that took the name Marwari across India came from here. Ask your guide to recite a few lines of the bardic verse; it is a better five minutes than another fort gate.',
    },
  },
  'jodhpur:french': {
    angle:
      'Umaid Bhawan is an Art Deco palace, and Art Deco is a Paris word — the style takes its name from the 1925 Exposition Internationale des Arts Décoratifs. A French commentary in Jodhpur has the one building in Rajasthan where European twentieth-century design is the subject rather than a footnote.',
    covers: [
      'Umaid Bhawan as Art Deco: the 1925 Paris exposition and the style it named, and how it arrived in Marwar by the 1930s.',
      'The imported interiors and the war-delayed shipments — furnishings ordered from Europe and improvised when they did not arrive.',
      'Mehrangarh and Jaswant Thada for the earlier story, with the marble work and the fort’s gates covered properly.',
    ],
    faq: {
      question: 'Is there really an Art Deco palace in Rajasthan?',
      answer:
        'There is, and it is enormous. Umaid Bhawan was begun in 1929 and finished in the 1940s, designed in an Art Deco idiom with interiors ordered from Europe — and when a wartime shipment of those furnishings was lost at sea, a Polish artist then in India, Stefan Norblin, was commissioned to decorate several rooms instead. The result is one of the last great palaces built anywhere and the only significant Art Deco building in Rajasthan. A French-speaking guide can set it against the Paris origins of the style, which is a far more interesting hour than the usual royal-family tour.',
    },
  },
  'jodhpur:german': {
    angle:
      'Mehrangarh is a fortification before it is a palace, and it is the best-preserved one in Rajasthan: a hundred and twenty metres of rock, seven gates set at angles to break a cavalry charge, and cannonball strikes still visible in the walls from a specific siege. A German commentary can take it apart as a defensive system, which is what it was built as.',
    covers: [
      'The defensive sequence: the rock, the curtain walls, the seven gates and their angles, and the cannonball damage at Jai Pol with the siege that caused it.',
      'The water system — the reservoirs and the supply for a fort garrison on a waterless rock.',
      'The Toorji ka Jhalra stepwell in the town below, recently excavated and restored, as a piece of water engineering in its own right.',
    ],
    faq: {
      question: 'Is Mehrangarh better than the forts at Amber and Jaisalmer?',
      answer:
        'It is the best presented of the three and the most legible as a fortification. Amber is a palace complex on a hill with Mughal decoration; Jaisalmer is a living fort with a town inside it; Mehrangarh is a defensive work on a rock, with the military logic intact and the museum galleries to explain it. If you only see one fort in Rajasthan with an engineering interest, see this one — and take the audio guide inside it, which is excellent, and use a German-speaking guide for the blue city below, which the audio guide does not cover.',
    },
  },
  'jodhpur:spanish': {
    angle:
      'The blue of Jodhpur is indigo, and indigo is a word with a Spanish and Portuguese history — the dye was one of the great colonial trade goods, grown in India and the Americas and fought over in both. A Spanish commentary can walk the blue lanes and explain the pigment rather than just photographing it.',
    covers: [
      'Indigo: what the blue wash actually is, the explanations for why these particular lanes are painted and not others, and the honest state of that argument.',
      'The block-printed and tie-dyed textiles of Marwar, and the dye trade that connected Rajasthan to the Atlantic economy.',
      'Mehrangarh’s gates and galleries, and Jaswant Thada’s translucent marble, for the court history behind the town.',
    ],
    faq: {
      question: 'Why are the houses in Jodhpur blue?',
      answer:
        'Nobody is certain, and that is the honest answer. Three explanations circulate: Brahmin caste marking, a copper-sulphate wash used against termites and insects, and heat reflection — and they are not mutually exclusive, since a practice that lasts centuries gets reinterpreted. What is observable is that the blue concentrates in the Brahmpuri and Navchokiya lanes below the fort rather than across the city. A Spanish-speaking guide who gives you the three explanations and the evidence for each is being straight with you; one who gives you a single confident reason is not.',
    },
  },
  'jodhpur:italian': {
    angle:
      'Jaswant Thada is made of marble cut so thin that the sun comes through it, and Umaid Bhawan’s interiors were built partly from imported Italian stone. Between them, Jodhpur has the two best marble conversations in Rajasthan — one a nineteenth-century Rajput cenotaph, the other a 1930s palace, both working with the material in ways an Italian commentary can be precise about.',
    covers: [
      'Jaswant Thada: Makrana marble worked thin enough to be translucent, and how that is achieved and maintained.',
      'Umaid Bhawan’s interiors, the imported stone, and the Art Deco detailing — including the rooms painted by Stefan Norblin when the ordered furnishings were lost at sea.',
      'Mehrangarh’s Phool Mahal and Moti Mahal surface work, and the craft lineages behind it.',
    ],
    faq: {
      question: 'Is the marble at Jaswant Thada really translucent?',
      answer:
        'Yes, and it is worth timing the visit for. The cenotaph is built of Makrana marble — the same quarry as the Taj Mahal — cut into sheets thin enough that direct sun passing through them lights the interior with a warm glow. Mid-morning or late afternoon, with the sun at an angle to the walls, is when you see it; at noon you will not. It is a thirty-minute visit and a quiet one after the fort, and an Italian-speaking guide will tell you which hour to come rather than letting you arrive at the wrong one.',
    },
  },
  'jodhpur:japanese': {
    angle:
      'Mehrangarh has the best audio guide in Rajasthan — well written, available in several languages, ₹400 for the non-English versions — which changes what a guide is for in Jodhpur. The efficient arrangement here is the audio guide inside the fort and a licensed guide for the blue city, the stepwell and the market below it, where there is no commentary at all.',
    covers: [
      'The fort in two and a half hours with the audio guide, and the gallery order that fits a fixed schedule.',
      'The blue city on foot: the lanes, the Toorji ka Jhalra stepwell, and what the indigo is and is not.',
      'Sardar Market and the clock tower, with the pricing and the commission chain explained before you are in it.',
    ],
    faq: {
      question: 'Should I take the audio guide at Mehrangarh or book a guide?',
      answer:
        'Both, and for different parts of the day. The Mehrangarh audio guide is genuinely good and is available in languages beyond Hindi and English for ₹400 — inside the fort it will serve you well. What it cannot do is walk you down into the blue city, explain the indigo, show you the restored stepwell or get you through Sardar Market without being steered into three shops. Several travellers book a half-day guide for below the fort and take the audio guide above it, and we will quote it that way if you ask.',
    },
  },
  'jodhpur:mandarin': {
    angle:
      'Marwar was a caravan state. Its merchant families moved opium, indigo, spice and textile along the overland routes that ran north-west into Central Asia and ultimately east, and the wealth that built the havelis of this region came from that trade rather than from the court. For a Mandarin-speaking traveller, Jodhpur is a node on the land route rather than a fort on a rock.',
    covers: [
      'Marwar’s caravan trade: the goods, the routes north-west into Central Asia, and the merchant families that ran them.',
      'The Marwari diaspora and how a desert trading region ended up financing much of modern Indian industry.',
      'Mehrangarh’s galleries and the blue city below, with the practical plan for a single day.',
    ],
    faq: {
      question: 'What was Jodhpur’s trade, if it is in a desert?',
      answer:
        'The desert was the business. Marwar sat on the overland caravan routes between the Indian plains and Central Asia, and its merchant families — the Marwaris — made their money moving opium, indigo, spices, textiles and finance along them, then reinvested it across India as the sea trade displaced the land routes. That is why a dry region has such large merchant houses and such elaborate havelis, and why Marwari families are still prominent in Indian industry. A Mandarin-speaking guide who starts from the trade route gives you a more coherent city than one who starts from the fort.',
    },
  },
  'jodhpur:russian': {
    angle:
      'The caravans out of Marwar went to Bukhara and Samarkand. Horses, textiles, indigo and dried fruit moved both ways along routes that a Russian-speaking traveller is likely to know from the other end, and the merchant wealth of this region was built on them. Jodhpur makes more sense as the Indian terminus of a Central Asian road than as an isolated desert capital.',
    covers: [
      'The Marwar–Central Asia caravan trade: the goods, the route, and the Bukhara and Samarkand connections.',
      'The Central Asian horse trade that supplied Rajput cavalry, and what it cost the courts that depended on it.',
      'Mehrangarh as a fortification — the gates, the angles, the siege damage — and the blue city below it.',
    ],
    faq: {
      question: 'Did Rajasthan trade with Central Asia?',
      answer:
        'Extensively, by land. The caravan routes from the Indian plains ran north-west through Marwar and on towards Multan, Kandahar, Bukhara and Samarkand, carrying textiles, indigo, opium and finance out and horses, dried fruit and silver in — and the Rajput courts depended on that horse trade for their cavalry. The merchant families of this region ran the Indian end of it. For a Russian-speaking visitor who knows the Central Asian cities, that is the most useful frame for Jodhpur, and a guide can set it up in five minutes at the first fort gate.',
    },
  },
  'jodhpur:portuguese': {
    angle:
      'Indigo and opium, the two commodities that made Marwar’s merchants rich, were also two of the great goods of the maritime trade the Portuguese opened — moved out of the Indian west coast to Europe, Africa and China. A Portuguese commentary can connect the dye in the lanes of the blue city to the ports it left from.',
    covers: [
      'Indigo and opium out of Marwar: the land route to the western ports, and the maritime trade that carried them onward.',
      'The blue lanes and the honest state of the argument about why they are blue.',
      'Mehrangarh and Jaswant Thada for the court history, with the fort’s gates and the marble covered properly.',
    ],
    faq: {
      question: 'How much notice do you need for a Portuguese-speaking guide in Jodhpur?',
      answer:
        'Seventy-two hours as a minimum, and a week in the December-to-February peak. Jodhpur is on the Rajasthan regional licence and the foreign-language bench here is smaller than Jaipur’s; Portuguese is the thinnest of the ten languages anywhere. If you are doing Jaipur, Jodhpur and Udaipur in one trip, send all three sets of dates together — we arrange a Portuguese-speaking guide in each city and keep the same car and driver throughout, which is both easier to confirm and a better trip.',
    },
  },

  // ============================== RISHIKESH ==============================
  'rishikesh:english': {
    angle:
      'Rishikesh’s most famous week happened in English. The Beatles arrived at Maharishi Mahesh Yogi’s ashram in February 1968, stayed a matter of weeks, wrote a great deal of the White Album there, and left in disarray — and the compound where it happened is now a ticketed ruin inside a forest reserve. An English commentary can separate what is documented from what has been built on top of it.',
    covers: [
      'Chaurasi Kutia: what the 1968 visit actually was, who stayed how long, what was written there, and which of the popular stories are not supported.',
      'The Transcendental Meditation movement’s rise and the ashram’s abandonment, and how the site ended up inside the Rajaji reserve.',
      'The two aartis, the ashram timetables, and what is open to visitors and what is not.',
    ],
    faq: {
      question: 'Is the Beatles Ashram worth the entry ticket?',
      answer:
        'If the 1968 visit means something to you, yes — it is an abandoned compound of meditation cells and a painted lecture hall inside a forest reserve, atmospheric and genuinely strange, and ninety minutes passes easily. If it does not, it is a ruin with murals and you would be better off on the far bank. What a guide adds is the separation of record from legend: a great deal of what is said about that week is embellishment, and knowing which part is which makes the walk considerably more interesting.',
    },
  },
  'rishikesh:hindi': {
    angle:
      'Rishikesh is a working pilgrimage town and the aarti is a text, not a show. A Hindi-speaking guide can translate the verses as they are sung at Triveni Ghat or Parmarth Niketan, name what is being done and why, and tell you which ashram gate is open at which hour — which in a town with no ticketed monuments is most of what a guide is for.',
    covers: [
      'The aarti at Triveni Ghat and Parmarth Niketan: the verses, the sequence, and the difference in character between the town’s ceremony and the ashram’s.',
      'The Char Dham yatra that starts from here — the four shrines, the season, the route — which is why half the people in town are in town.',
      'The ashram timetables and etiquette, in the language the gatekeepers use.',
    ],
    faq: {
      question: 'Which aarti should I go to in Rishikesh?',
      answer:
        'Triveni Ghat is the town’s own, in the main bazaar, busier with pilgrims and less arranged for visitors. Parmarth Niketan’s, on the ashram steps upstream, is more orderly, led from the front, and easier to follow. Both are at sunset, so on a single evening you are choosing. With a Hindi-speaking guide translating, Triveni is the richer of the two because you are inside a crowd doing something rather than watching a presentation; without the language, Parmarth is easier. Say which you would rather have and the guide will plan the evening around it.',
    },
  },
  'rishikesh:french': {
    angle:
      'Rishikesh is a town of ashrams rather than monuments, and what a French-speaking visitor most needs is not history but the working distinctions: ashram, temple, ghat and akhara are four different institutions with four different sets of rules, and none of them is signposted. A French commentary can map the town rather than describe it.',
    covers: [
      'The four institutions — ashram, mandir, ghat, akhara — what each is for, who may enter, and when.',
      'Sivananda and the Divine Life Society, whose writings reached French readers in translation and shaped a good deal of European yoga.',
      'The two aartis, the bridges, and the walking route that links both banks in an afternoon.',
    ],
    faq: {
      question: 'Can I go inside the ashrams in Rishikesh?',
      answer:
        'Some of them, at some hours, under their own rules — and that is exactly why a guide helps here. Several close their gates in the middle of the day; most expect modest dress and bare feet in the prayer halls; some do not admit visitors to the halls during practice at all; and photography inside is usually unwelcome even where nobody stops you. There is no central information desk and no signage worth reading. A French-speaking guide knows which gate is open when, which saves an afternoon of walking to closed doors.',
    },
  },
  'rishikesh:german': {
    angle:
      'The thing to understand about Rishikesh is that it runs on timetables. The ashrams open and close their halls at fixed hours, the aartis are at sunset, the Beatles Ashram shuts at four, the rafting operates in a season, and the Char Dham pilgrimage has a window. Almost none of it is posted anywhere. A German commentary can treat the town as the schedule it is.',
    covers: [
      'The town’s working day: ashram hall hours, aarti times, the Chaurasi Kutia gate, and how a half or full day fits around them.',
      'Yoga and Ayurveda in Rishikesh as institutions rather than a market — which establishments are long-standing, and what a teacher-training course actually involves.',
      'The geography: where the Ganges leaves the Himalaya, the Char Dham road north, and why the town is where it is.',
    ],
    faq: {
      question: 'Is Rishikesh worth a full day if there are no monuments?',
      answer:
        'A full day works best as Rishikesh plus Haridwar — the two towns are twenty-five kilometres apart and are the same river doing two different things, one where it leaves the mountains and one where it is received onto the plain. A half day in Rishikesh alone, taken in the late afternoon so it ends at the aarti, covers the bridges, the ashram bank and the Beatles Ashram comfortably. A German-speaking guide will put the plan to you as those two options with the timings attached, which is the honest way to present a town with no ticket queues.',
    },
  },
  'rishikesh:spanish': {
    angle:
      'A great many Spanish-speaking visitors come to Rishikesh for yoga rather than for sightseeing, and that makes the useful commentary practical rather than historical: which institutions are long-established, what a teacher-training registration actually commits you to, what the town’s rules are, and how the ashram day is structured.',
    covers: [
      'Yoga in Rishikesh as it actually operates: the long-standing institutions, the course market, and what to check before enrolling in anything.',
      'The town’s rules — vegetarian, no alcohol anywhere, modest dress at the ghats and in the halls — which are rules rather than preferences.',
      'The two aartis and the walk between the bridges, which is the sightseeing half of the day.',
    ],
    faq: {
      question: 'Is Rishikesh a good place to do a yoga course?',
      answer:
        'It is the most established place in India for it, and that cuts both ways: the long-standing institutions are serious, and the market around them is large and uneven. The things worth checking before you pay are who is teaching and for how long they have, whether the registration the school advertises means anything, what the daily schedule actually is, and whether accommodation and food are included. A Spanish-speaking guide can go with you to look at two or three places and ask those questions in Hindi, which is a far better first day than enrolling from a website.',
    },
  },
  'rishikesh:italian': {
    angle:
      'Rishikesh is two kilometres of riverfront and ashram architecture with almost nothing ticketed on it, which makes the visit a walk rather than a tour — and a good Italian commentary here is about looking: the bridges, the ghat steps, the tiered ashram buildings on the far bank, and the painted domes of the abandoned compound above Ram Jhula.',
    covers: [
      'The Chaurasi Kutia meditation cells and lecture hall — the painted interiors, the egg-shaped kutias, and the compound as it is now.',
      'The ashram riverfront as architecture: the terraced ghats, the tiered halls, and how a pilgrimage town organises itself along a river.',
      'The two aartis, with the practical difference between the town’s and the ashram’s.',
    ],
    faq: {
      question: 'What is there actually to see in Rishikesh?',
      answer:
        'Two suspension footbridges, a riverfront of ghats and ashrams on both banks, an abandoned 1960s ashram with painted meditation cells, and two sunset ceremonies. That is the honest list — there is no fort and no palace. What makes it a worthwhile half day is that all of it is in use rather than preserved, and the walk between the two bridges takes you past a town working. An Italian-speaking guide will tell you that before you arrive rather than after, so you come for the right thing.',
    },
  },
  'rishikesh:japanese': {
    angle:
      'Rishikesh asks for very little and gives a lot to a visitor who arrives with the right expectations: no ticket queues, no monuments, a town organised around a river and a timetable. For a Japanese-speaking traveller the useful things are the schedule, the conduct and the vocabulary — because ashram, akhara, mandir and ghat are four distinct institutions and the Japanese religious vocabulary does not map onto any of them.',
    covers: [
      'The day’s timetable: the ashram hall hours, the Chaurasi Kutia gate at ten and four, and the aarti at sunset.',
      'The four institutions kept distinct, with the vocabulary established rather than approximated.',
      'The Himalayan geography — where the Ganges leaves the mountains, and the Char Dham road north from here.',
    ],
    faq: {
      question: 'Is a half day enough for Rishikesh?',
      answer:
        'For most visitors, yes, and the right half is the second one. Pick up at three, the Beatles Ashram until half past four, across Ram Jhula to the ashram bank, and the aarti at sunset — that is a complete and well-paced afternoon that ends on the best thing in town. A full day only adds value if you take Haridwar with it, twenty-five kilometres away. A Japanese-speaking guide will give you the afternoon with the times attached, and will tell you that the mornings here have less in them than the evenings.',
    },
  },
  'rishikesh:mandarin': {
    angle:
      'Rishikesh is a Hindu pilgrimage town, not a Buddhist one, and for a Mandarin-speaking visitor that distinction is the first useful thing a guide establishes — the ashrams, the aarti and the sadhus belong to a tradition that is related to but not the same as the Buddhist sites at Sarnath or Bodh Gaya. From there the town becomes legible.',
    covers: [
      'The Hindu pilgrimage context: the Char Dham yatra that starts here, the four shrines, and the season that governs it.',
      'The distinctions kept clear — ashram, mandir, ghat, sadhu — and how they differ from the Buddhist institutions a visitor may be comparing them to.',
      'The two aartis, the bridges, and the walk that covers both banks in an afternoon.',
    ],
    faq: {
      question: 'Is Rishikesh connected to Buddhism?',
      answer:
        'Not meaningfully — it is a Hindu pilgrimage town and the gateway to the Char Dham shrines in the Himalaya. The confusion is understandable, because the vocabulary of Indian religion gets flattened in translation and a sadhu, a monk and a priest end up sharing a word. If Buddhist India is what you came for, the sites are Sarnath near Varanasi and Bodh Gaya in Bihar. A Mandarin-speaking guide will tell you that plainly, and will then give you Rishikesh for what it is, which is worth an afternoon on its own terms.',
    },
  },
  'rishikesh:russian': {
    angle:
      'Russian-speaking travellers tend to stay in Rishikesh rather than pass through it — longer visits, yoga courses, repeat trips — and that changes what the commentary is for. A first afternoon with a Russian-speaking guide is less a tour than an orientation: how the town is laid out, which institutions are which, what the rules are, and where to go back to on your own.',
    covers: [
      'Orientation: the two bridges, the four banks of activity, the bazaar and the ashram side, and how to move between them.',
      'The Himalayan geography and the Char Dham road north, which is the reason the town exists.',
      'The rules and the timetables — vegetarian, no alcohol, ashram hall hours, aarti at sunset — stated once, clearly.',
    ],
    faq: {
      question: 'Do I need a guide in Rishikesh if I am staying for several weeks?',
      answer:
        'Not for the whole stay — but a guided half day at the start is the best-value day you will have here. The town has no information centre, no signage worth reading, and a set of institutional distinctions that take most people a fortnight to work out by trial and error. Four hours with a Russian-speaking guide at the beginning tells you which ashram gate opens when, which aarti to go to, what the rules are, and where everything is. After that you will not need one again, which is the point.',
    },
  },
  'rishikesh:portuguese': {
    angle:
      'Brazil sends a substantial yoga readership and a steady stream of practitioners to Rishikesh, and almost nothing about the town exists in Portuguese. What a Portuguese-speaking visitor most needs is the practical orientation — the institutions, the rules, the timetables, and how to assess a course before paying for it.',
    covers: [
      'Yoga in Rishikesh in practical terms: the established institutions, the course market, and what to verify before enrolling.',
      'The town’s rules and rhythms — vegetarian, no alcohol, ashram hours, aarti at sunset — and the etiquette at the ghats.',
      'The walk between the bridges and the Chaurasi Kutia compound, which is the sightseeing half of a visit.',
    ],
    faq: {
      question: 'Can you arrange a Portuguese-speaking guide in Rishikesh?',
      answer:
        'Yes, with seventy-two hours’ notice as a minimum and more in the March-to-June and September-to-November seasons. Portuguese is the thinnest of the ten languages we arrange and Rishikesh is a smaller market than Delhi, so this is a booking to make before you fly rather than on arrival. Send your dates and we confirm in writing with a photograph of the guide’s licence card, so you know who is meeting you and in what language before anything is paid.',
    },
  },

  // ============================== HARIDWAR ==============================
  'haridwar:english': {
    angle:
      'Haridwar has almost nothing ticketed and almost nothing labelled, which makes it the city on this list where an English commentary carries the entire visit. There is no audio guide, no interpretive board at Har Ki Pauri, and no sign explaining what the thousand people on the steps in front of you are doing.',
    covers: [
      'The aarti at Har Ki Pauri explained as a sequence rather than a spectacle — what the lamps are for, what is being addressed, and why this ghat and not another.',
      'Bathing at Brahma Kund: where it is appropriate for a visitor to enter the water, where it is not, and what the chains in the current are for.',
      'The donation approaches on the steps — which of the men offering a ritual is a pandit with a hereditary right to that spot, and which is not.',
    ],
    faq: {
      question: 'Is Haridwar worth a guide if everything is free to enter?',
      answer:
        'More than several ticketed cities, in our experience. In Agra a guide saves you forty minutes at a ticket counter; in Haridwar a guide is the only source of information about what you are looking at. Nothing here is labelled, the customs at the ghat are not written down anywhere, and the difference between a legitimate ritual and a shakedown is invisible to a first-time visitor. The guide fee is also most of what the day costs, since there are no entry tickets to add.',
    },
  },
  'haridwar:hindi': {
    angle:
      'Haridwar is a Hindi- and Garhwali-speaking pilgrimage town, and a Hindi-speaking guide here is inside the thing rather than describing it. The aarti is a sung text, the pandits at the ghat are working in Hindi and Sanskrit, and the whole transaction of a pilgrimage — the sankalp, the offering, the fee — happens in a language most visitors do not have.',
    covers: [
      'The aarti verses translated as they are sung, and the Sanskrit left in Sanskrit and glossed rather than approximated.',
      'The Char Dham yatra that starts from here: the four shrines, the season, the registration, and why half the people in town are in transit rather than on holiday.',
      'The ghat economy in plain terms — what a pandit may legitimately ask for a ritual you requested, and what to say to one you did not.',
    ],
    faq: {
      question: 'Can a Hindi-speaking guide help me arrange a puja at Har Ki Pauri?',
      answer:
        'Yes, and it is the main practical reason to have one here. A requested ritual at the ghat — a sankalp, an offering for a relative, an ancestral rite — is arranged with a pandit, in Hindi, at a price that is negotiated rather than posted. A guide who speaks the language gets you a straight figure before it starts instead of a demand afterwards, and will also tell you honestly if what you are being offered is not a thing that exists.',
    },
  },
  'haridwar:french': {
    angle:
      'There is very little in French about Haridwar that is not either a travel-blog impression or a line in a Rishikesh yoga brochure. A French-speaking visitor arriving here needs the structure of the place — what a tirtha is, why a river crossing becomes a city, what the aarti is addressed to — and essentially all of it has to come from the person standing next to them.',
    covers: [
      'Haridwar as a tirtha: the idea of a crossing-place, why this particular point on the Ganges, and what that has meant for two thousand years of traffic through it.',
      'The aarti described precisely rather than atmospherically — the order of the ceremony, the objects used, and what each part is for.',
      'The conduct briefing before the ghat: footwear, photography, where to stand, and the donation approaches to decline.',
    ],
    faq: {
      question: 'What is the difference between Haridwar and Varanasi?',
      answer:
        'Both are Ganges pilgrimage cities and they do different things. Varanasi is a city of death and cremation, seven kilometres of ghats, and a labyrinth of lanes — it needs two days and it is overwhelming. Haridwar is a crossing-place and a gateway: one ghat, one ceremony, three hill temples, and the road north to the Char Dham shrines. It is far more manageable as a first encounter with pilgrimage India, and a French-speaking guide will tell you that rather than selling you both.',
    },
  },
  'haridwar:german': {
    angle:
      'What is actually hard about Haridwar is the timetable, and almost none of it is posted. The aarti is at sunset, which moves by ninety minutes across the year. The two cable cars have their own hours and their own queues. The temples close in the middle of the day. A German commentary can treat the town as the schedule it is, which is the most useful thing anyone can do with it.',
    covers: [
      'The working day: cable car hours, temple closures, the aarti time on your actual date, and how a half or full day fits around them.',
      'The Ganges canal and the headworks — Haridwar is where the river was engineered onto the plain in the nineteenth century, and the canal the ghat sits on is a built structure, not the river.',
      'The Char Dham road north, the season it is open, and what the registration system requires.',
    ],
    faq: {
      question: 'Is the ghat at Har Ki Pauri on the Ganges itself?',
      answer:
        'Not quite, and almost nobody mentions it. The main bathing area at Har Ki Pauri sits on a channel of the Upper Ganges Canal, built in the 1840s and 50s, with the main river running to the east. The water is Ganges water, diverted — which is why the flow is controlled and why there are chains to hold on to. It is a piece of nineteenth-century hydraulic engineering that a few million people a year stand in, and a German-speaking guide who explains it gives you something no brochure will.',
    },
  },
  'haridwar:spanish': {
    angle:
      'Haridwar is the most crowded place most Spanish-speaking travellers will stand in, and the useful commentary is practical before it is cultural: where to be during the aarti, what to do with your shoes and your phone, how to decline a ritual you did not ask for, and how to find your guide again if the crowd separates you.',
    covers: [
      'Conduct and logistics in advance: footwear, photography on the steps, where a visitor may enter the water, and the arrangement for regrouping if you are separated.',
      'The aarti and what it is for, explained without reaching for Catholic vocabulary that does not fit — this is not a mass and the pandits are not priests in that sense.',
      'The hill temples by cable car, and an honest view of whether the queue is worth it on your date.',
    ],
    faq: {
      question: 'Is Haridwar safe in the crowds at the aarti?',
      answer:
        'It is crowded rather than dangerous, and the practical risks are pickpocketing and being separated from your group. A guide handles both: they put you somewhere with a wall behind you rather than in the middle of the steps, they tell you to leave anything valuable in the car, and they agree a regrouping point before you go down. On a major festival date the crowds are an order of magnitude larger and we will tell you that before you book rather than after.',
    },
  },
  'haridwar:italian': {
    angle:
      'Haridwar has no architecture to speak of — the temples are modest and much rebuilt, and the ghat is a nineteenth-century canal embankment. What it has is ritual at scale, performed continuously, in front of you. An Italian commentary here is better spent on the practice than on the buildings, and a guide who understands that gives you a far better evening.',
    covers: [
      'The aarti as performance and as rite: the choreography, the objects, the sound, and what is actually being done as against what it looks like.',
      'The brass and ritual-goods bazaar between the cable car and the ghat — what the objects are for, which is more interesting than what they cost.',
      'An honest account of the buildings: modest, rebuilt, and not the reason to come.',
    ],
    faq: {
      question: 'Is there much to see architecturally in Haridwar?',
      answer:
        'Honestly, no — and we would rather say so. The temples are modest and have been rebuilt repeatedly, and the famous ghat is a canal embankment from the 1850s. If architecture is what you came to India for, Haridwar is a half day at most and Jaipur, Agra and Jaisalmer are where to spend your time. What Haridwar has is living ritual at a scale that is genuinely hard to find anywhere, and that is worth an evening on its own terms.',
    },
  },
  'haridwar:japanese': {
    angle:
      'Haridwar asks for the one thing a Japanese-speaking visitor most often finds missing in India: a clear answer about timing. The aarti is at sunset and sunset moves; the cable cars queue; the temples close at midday. A Japanese commentary that states the schedule at the start and holds to it is doing the thing most asked for here.',
    covers: [
      'The afternoon stated to the quarter hour, worked backwards from the actual sunset time on your date rather than a round number.',
      'The vocabulary kept distinct: ghat, tirtha, aarti, mandir and akhara are five different things and the Japanese religious lexicon maps onto none of them.',
      'Conduct at the ghat: footwear, photography, and where a visitor may and may not enter the water.',
    ],
    faq: {
      question: 'How long should I allow for Haridwar?',
      answer:
        'A half day, taken in the afternoon so that it ends at the aarti — that is the complete and correct visit. A full day only makes sense combined with Rishikesh twenty-five kilometres upstream, which is a genuinely different town and the better use of the extra hours. A Japanese-speaking guide will give you the afternoon with the times attached and tell you plainly that the mornings here have less in them than the evenings.',
    },
  },
  'haridwar:mandarin': {
    angle:
      'Haridwar is a Hindu pilgrimage city with no Buddhist connection, and establishing that early saves a Mandarin-speaking visitor a good deal of confusion — the sadhus, the ghats and the aarti belong to a tradition related to but distinct from the Buddhist sites at Sarnath and Bodh Gaya. From there the town becomes legible.',
    covers: [
      'The Hindu pilgrimage frame: what a tirtha is, why the Ganges, and how the Char Dham circuit that starts here works.',
      'The distinctions held clear — sadhu, pandit, akhara, ashram — against the Buddhist institutions a visitor may be comparing them to.',
      'The aarti, the hill temples and the practical shape of an afternoon.',
    ],
    faq: {
      question: 'Is there a Buddhist site near Haridwar?',
      answer:
        'Not meaningfully. Haridwar and Rishikesh are Hindu pilgrimage towns and the gateway to the Himalayan shrines. If Buddhist India is the reason for your trip, the sites are Sarnath near Varanasi — where the Buddha gave his first sermon, and which the Chinese pilgrim Xuanzang described in the seventh century — and Bodh Gaya in Bihar. A Mandarin-speaking guide should tell you that plainly rather than stretching Haridwar into something it is not.',
    },
  },
  'haridwar:russian': {
    angle:
      'Haridwar and Rishikesh together are among the most-visited places in India for Russian-speaking travellers, and the ones they most often return to. That changes the brief: a first afternoon here is less a tour than an orientation, so that the rest of a long stay can be done alone.',
    covers: [
      'Orientation: the ghat, the old town, the two cable cars, the Kankhal temples, and how to move between them without a guide afterwards.',
      'The rules stated once and clearly — vegetarian town, no alcohol, footwear, photography at the ghat.',
      'The Char Dham road north and what a yatra from here actually involves, which is the question most long-stay visitors eventually ask.',
    ],
    faq: {
      question: 'Do I need a guide if I am staying in Haridwar for several weeks?',
      answer:
        'Not for the whole stay, but a guided half day at the start is the best-value time you will spend here. There is no information centre, nothing is labelled, and the customs at the ghat take most people a fortnight to work out by watching. Four hours with a Russian-speaking guide at the beginning tells you the aarti time, the cable car hours, what the rituals are, and what to decline. After that you will not need one again, which is rather the point.',
    },
  },
  'haridwar:portuguese': {
    angle:
      'Portuguese is the thinnest language on our list anywhere, and Haridwar is a small market a long way from Delhi, so this is the single hardest combination on this site to arrange. It is also the one where a visitor is least likely to manage without a guide, because nothing here is explained in any language at all.',
    covers: [
      'Conduct and meaning at the ghat, established in Portuguese before you go down the steps.',
      'The aarti sequence and what it is addressed to, with the Sanskrit terms glossed rather than translated away.',
      'The practical afternoon: cable car hours, the aarti time on your date, and where the car waits.',
    ],
    faq: {
      question: 'Can you really arrange a Portuguese-speaking guide in Haridwar?',
      answer:
        'With a week’s notice, usually — and we would rather give you that answer than a confident yes. Portuguese is the scarcest of the ten languages we arrange, Haridwar is a smaller market than Delhi or Agra, and the honest position is that this needs planning rather than a phone call on the day. Send your dates as early as you have them and we will confirm in writing with the guide’s licence card, or tell you we cannot.',
    },
  },

  // ============================== JAISALMER ==============================
  'jaisalmer:english': {
    angle:
      'Jaisalmer Fort is a living fort, and the single most useful thing an English commentary does here is explain what that means before you walk in: about a quarter of the town lives inside the walls, there is no ticket gate, and the lanes you are walking are somebody’s street rather than a monument circuit.',
    covers: [
      'The fort as an inhabited place: who lives there, what is residential and what is not, and how to walk through it without treating a doorway as an exhibit.',
      'The drainage problem — the fort was built for a few hundred people and now carries a town with modern plumbing, and the seepage is undermining the foundations. A live argument in Jaisalmer, and the most interesting thing about the place.',
      'The merchant havelis below — Patwon ki, Salim Singh ki, Nathmal ki — and the Thar caravan trade that paid for them.',
    ],
    faq: {
      question: 'Do I need a guide at Jaisalmer Fort if entry is free?',
      answer:
        'Entry being free is precisely why you do. There is no ticket gate, no circuit and no interpretation, so an unguided visit is a pleasant wander through lanes with no idea what any of it is. A guide tells you which doorways are homes, what the Jain temples inside are, where the palace museum is worth the separate ticket, and why the fort is slowly sinking. It is the least-explained major monument in Rajasthan and the one that most rewards having someone with you.',
    },
  },
  'jaisalmer:hindi': {
    angle:
      'Jaisalmer is Marwari-speaking, and the fort is full of people who will talk to a Hindi-speaking guide and not to you. That is the whole advantage here: a guide who can knock on a door and ask, rather than point at it, turns a walk through a living fort into a conversation with the people living in it.',
    covers: [
      'The fort’s residents and their trades, in the language they are spoken in — and the etiquette of asking before photographing a doorway.',
      'The Bhati Rajput genealogy as the bards recite it, and the Marwari merchant families whose havelis stand below the fort.',
      'The bazaar inside and below the walls: what the embroidery, the mirror-work and the sandstone carving should cost before the tourist markup.',
    ],
    faq: {
      question: 'Will a Hindi-speaking guide help in the fort bazaar?',
      answer:
        'Yes, and more than at the monuments. Jaisalmer’s fort lanes are full of shops selling embroidery, mirror-work and carved sandstone, and the price range for apparently identical pieces is enormous. A guide working in Hindi or Marwari gets the local figure, can tell hand-worked from machine-made, and has no commission in the sale if they are on a fixed day rate. Ask them directly about commission — it is a fair question here.',
    },
  },
  'jaisalmer:french': {
    angle:
      'Jaisalmer sends more French-speaking travellers into the desert than any other Rajasthan city, and the useful French commentary separates the two things on offer: the fort and havelis, which are history, and the dunes, which are an evening excursion run by operators at the dunes. Conflating them is how people end up disappointed by both.',
    covers: [
      'The fort and the havelis as the historical half of the visit, with the caravan economy that built them.',
      'An honest account of the Sam dunes: forty kilometres out, run by dune operators, priced by them, and best at sunset on a quieter stretch than the main arena.',
      'The desert itself — the Thar as a place with water politics and a border, not a backdrop.',
    ],
    faq: {
      question: 'Is the desert safari at Jaisalmer worth doing?',
      answer:
        'The sunset on the dunes is genuinely worth the drive. The camel ride is a twenty-minute novelty and the "cultural evening" at the main arena is a packaged show — and your guide should tell you that rather than selling it. The better version is a quieter stretch of dune away from the arena, which costs the same and is the thing you came for. We provide the car, the driver and the guide; the camel and jeep operators at the dunes set their own prices.',
    },
  },
  'jaisalmer:german': {
    angle:
      'Jaisalmer is a water problem with a fort on top of it, and that is the most interesting German-language tour available here. A city of this size existed in the Thar because of engineered rainwater capture — Gadisar Lake, the step-wells, the catchment — and the fort is now being damaged because modern plumbing was added to a drainage system built for a few hundred people.',
    covers: [
      'Gadisar Lake and the rainwater catchment that made a desert city possible, as a piece of fourteenth-century water engineering.',
      'The fort’s structural problem: original drainage, modern water use, seepage into the foundations, and the conservation argument about what to do.',
      'Yellow sandstone as a material — why it carves the way it does, and why the havelis below the fort could be worked that finely.',
    ],
    faq: {
      question: 'Why is Jaisalmer Fort considered at risk?',
      answer:
        'Because of water. The fort was built with a drainage system sized for a few hundred residents, and it now holds a town with modern plumbing — piped supply, flush sanitation, hotels. The surplus water seeps into the sandstone and the clay beneath it, and sections of bastion and wall have collapsed over the past few decades. It is a well-documented conservation problem and an unresolved political one, since the residents are not going to leave. A German-speaking guide can walk you to where it is visible.',
    },
  },
  'jaisalmer:spanish': {
    angle:
      'The havelis of Jaisalmer are carved sandstone screens — jali work at a density that is hard to credit until you stand under it — and a Spanish-speaking traveller has the Andalusian equivalent to think with. The comparison is not decorative: both traditions are solving the same problem of light, air and privacy in a hot climate with pierced stone.',
    covers: [
      'Patwon ki Haveli’s jali screens set against Nasrid pierced work — the same problem, the same geometric logic, a different stone.',
      'The living fort and what it means to walk through an inhabited monument, with the etiquette that follows.',
      'The dunes at sunset, and an honest account of what the operators there do and do not provide.',
    ],
    faq: {
      question: 'Why does the stone carving in Jaisalmer look familiar if I know Andalusia?',
      answer:
        'Because both are answering the same question. Pierced stone screens — jali here, celosía there — exist to admit light and air while blocking sight and sun, in climates where all four matter. The geometric vocabulary descends from a shared Islamic tradition that travelled west to al-Andalus and east into India, so the patterns are cousins rather than copies. Jaisalmer’s is worked in soft yellow sandstone, which is why it can be cut as fine as it is.',
    },
  },
  'jaisalmer:italian': {
    angle:
      'The havelis are the reason an Italian-speaking visitor should come to Jaisalmer. Patwon ki Haveli is five adjoining merchant mansions built over fifty years, and the facades carry carved sandstone at a density and fineness that is a craft achievement before it is a tourist sight — and it is a craft, with a workshop tradition, still practised in the town.',
    covers: [
      'Patwon ki Haveli as workshop practice: how soft yellow sandstone is worked, why it permits that fineness, and how the five facades differ across fifty years.',
      'The stone carvers working in Jaisalmer today, and how to tell hand-cut from machine-cut in the bazaar.',
      'The living fort, the Jain temples inside it, and the marble and sandstone work in them.',
    ],
    faq: {
      question: 'Can I see stone carvers working in Jaisalmer?',
      answer:
        'Yes — it is still a working trade in the town, and the better workshops will show you the process rather than just the finished pieces: the stone, the chisels, how a screen is laid out and cut. An Italian-speaking guide can translate the technical conversation, which is where the interest is, and will also tell you honestly which places are workshops and which are shops with a man chipping at a block by the door.',
    },
  },
  'jaisalmer:japanese': {
    angle:
      'Jaisalmer is the hardest city on this list to schedule, and a Japanese-speaking commentary earns its fee on exactly that. The fort is pleasant before eleven and punishing after it; the dunes only work at sunset; the two are at opposite ends of the day with a dead desert afternoon between them. A plan that ignores this produces a miserable day.',
    covers: [
      'The day stated to the quarter hour: fort in the morning, a real break, dunes worked backwards from sunset on your date.',
      'The living fort and the conduct that follows from it — these are homes, and photographing a doorway needs asking.',
      'What the dune operators provide and what they do not, so the evening holds no surprises.',
    ],
    faq: {
      question: 'What is the right order for a day in Jaisalmer?',
      answer:
        'Fort and havelis in the morning, a genuine break through the middle of the day, Gadisar Lake late afternoon, and the dunes for sunset. The desert afternoon between one and four has nothing to offer and the fort is hard work in it. The dune run is eighty kilometres return, which goes beyond the eight-hour package distance — a Japanese-speaking guide will tell you the extra per-kilometre figure before you set off, not afterwards.',
    },
  },
  'jaisalmer:mandarin': {
    angle:
      'Jaisalmer was a customs post on an overland trade route, and that is the frame that makes it make sense. The merchant families whose havelis stand below the fort grew rich levying duty on caravans moving between India and Central Asia, and the city declined when the sea trade and then the Pakistan border took that traffic away.',
    covers: [
      'The caravan route through Jaisalmer, the goods that moved on it, and the customs revenue that built the havelis.',
      'What happened when the trade stopped: the sea routes, then Partition and a closed border eighty kilometres west.',
      'The living fort, the Jain temples inside it, and the practical shape of a day.',
    ],
    faq: {
      question: 'Why is there a wealthy-looking city in the middle of a desert?',
      answer:
        'Because the desert was a road. Jaisalmer sat on the overland caravan route between India and Central Asia, and its merchant families made their money levying duty on the traffic — which is what paid for havelis like Patwon ki. The city declined when maritime trade displaced the land routes, and then collapsed as a trading centre when Partition closed the border eighty kilometres to the west. A Mandarin-speaking guide who starts from the trade route gives you a coherent city rather than a photogenic one.',
    },
  },
  'jaisalmer:russian': {
    angle:
      'For a Russian-speaking traveller who knows the Central Asian cities, Jaisalmer is the Indian end of a road they have seen the other end of. The caravans from here went north-west toward Multan, Kandahar, Bukhara and Samarkand, carrying textiles, indigo and opium out and horses, dried fruit and silver in.',
    covers: [
      'The Jaisalmer–Central Asia caravan trade: the route, the goods, and the customs economy that built the merchant houses.',
      'The fort as a desert fortification — the rock, the bastions, and why it never needed the scale of Mehrangarh.',
      'The border eighty kilometres west, what Partition did to this city, and why it is a garrison town now.',
    ],
    faq: {
      question: 'How does Jaisalmer compare to the Silk Road cities in Central Asia?',
      answer:
        'It is a smaller node on a southern branch of the same network. Jaisalmer was a customs post rather than a great market like Bukhara or Samarkand, and it is built in sandstone rather than glazed brick and tile, so it looks nothing like them. What it shares is the economy: a desert city that existed because a trade route passed through it, and declined when the route did. A Russian-speaking guide can draw that comparison, and it is the most useful frame available for the place.',
    },
  },
  'jaisalmer:portuguese': {
    angle:
      'The indigo and opium that moved out of Marwar and Jaisalmer on the caravan routes also went to sea from the western ports, into the maritime network the Portuguese opened. A Portuguese commentary can connect the merchant havelis of a desert town to the ships that carried what paid for them.',
    covers: [
      'The overland and maritime halves of the same trade: indigo, opium and textiles out of the Thar, through the western ports, onward to Europe, Africa and China.',
      'The havelis and the customs revenue behind them, and what happened when the sea displaced the land route.',
      'The living fort, and the conduct that comes with walking through an inhabited monument.',
    ],
    faq: {
      question: 'How much notice do you need for a Portuguese-speaking guide in Jaisalmer?',
      answer:
        'A week, honestly, and more in the October-to-February season. This is the most difficult combination on the site: Portuguese is the scarcest of the ten languages, and Jaisalmer is a small Rajasthan-licensed market a long way from Jaipur. If you are travelling Jaipur–Jodhpur–Jaisalmer, send all three sets of dates together and we will arrange a Portuguese-speaking guide in each city with one car and driver throughout — or tell you plainly which leg we cannot cover.',
    },
  },
};

/** The note for one intersection, or null. */
export function getCityLanguageNote(cityKey, langKey) {
  return CITY_LANGUAGE_NOTES[`${cityKey}:${langKey}`] || null;
}

export default CITY_LANGUAGE_NOTES;
