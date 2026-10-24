# -*- coding: utf-8 -*-
"""
Tour-guide business line: long-term growth plan.

Not a weekly report. A 12-to-18-month plan for the guide-booking line, built on
the Search Console export the client supplied and on competitor pages read
directly.

House rules honoured: no build ids, no numbered deployments, no working dates,
and no click, traffic or ranking projections.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import w50_report_style as W  # noqa: E402

doc = W.doc
OUT = r'D:\Desktop\triveni_next\2.0\growth-plans'

# ----------------------------------------------------------------- cover
W.spacer(64)
for label, size, color in [
    ('TRIVENI CABS', 13, W.GOLD),
    ('Tour-guide growth plan', 30, W.NAVY),
    ('A 12 to 18 month build', 16, W.NAVY),
]:
    p = doc.add_paragraph()
    p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
    W.add_run(p, label, color=color, bold=True, size=size, font=W.FONT_HEAD)

W.spacer(10)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'Delhi · Agra · Jaipur · Golden Triangle · guide languages',
          color=W.SOFT_INK, size=12)

W.spacer(22)
W.metric_band([
    ('10', 'guide pages already on page one of Google'),
    ('4.36%', 'their click-through — about ten times the site average'),
    ('72', 'guide pages published and earning nothing'),
])
W.spacer(16)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'www.trivenicabs.in', color=W.GOLD_DARK, bold=True, size=11)

# ----------------------------------------------------------------- 1
W.h1('1', 'Where the guide line stands today')

W.lead('Triveni already has a working tour-guide business in search. It is small, it '
       'converts unusually well, and it is built on one axis only.')

W.body('Ten pages earn search traffic: 3,374 impressions and 147 clicks, a 4.36% '
       'click-through rate. The site as a whole runs at 0.44% on the same export. '
       'Every one of the ten sits between position 4.3 and 8.6 — page one.')

W.body('All ten are language pages. Russian, Spanish, French, German, Japanese, '
       'Mandarin, Italian and Portuguese, plus the two hubs. Not one is a city page, '
       'because no city guide page exists.')

W.make_table(
    ['What exists', 'Count', 'Search performance'],
    [
        ['Guide pages by language', '10', 'Page one, 4.36% click-through'],
        ['Guide pages by tour and language', '30', 'Dormant — all below the measurement floor'],
        ['City-and-vehicle guided tours', '~18', 'Dormant'],
        ['Themed walks', '~6', 'Dormant'],
        ['Golden Triangle with guide', '11', 'Dormant'],
        ['City guide-hire pages', '0', 'Do not exist'],
    ],
    widths=[2.7, 0.8, 2.3],
)

W.callout('The shape of the problem',
          'Eighty-two guide pages are published. Ten carry the entire result. The '
          'other seventy-two were built by multiplying tours against languages, and '
          'that multiplication is what failed — not the guide proposition, which '
          'works better than anything else on the site.')

# ----------------------------------------------------------------- 2
W.h1('2', 'Three findings that set the strategy')

W.h2('One — guide demand arrives as hundreds of tiny searches, not a few big ones')
W.body('The export lists every search down to five impressions. Not one search in it '
       'contains the word guide alongside a city, and none contains "Spanish", '
       '"Japanese", "private tour" or "Golden Triangle" either.')
W.body('Yet the Spanish page drew 452 impressions and the Japanese page 227. Those '
       'impressions are therefore spread across hundreds of distinct searches, each '
       'too small to appear individually.')
W.body('This changes how the line should be built and judged. Chasing a handful of '
       'head terms will not work, because the head terms are not where the volume is. '
       'Pages that answer a whole topic thoroughly will collect the long tail; pages '
       'built for one exact phrase will not.')

W.h2('Two — duplication is not what kills the dormant pages. Absent demand is')
W.body('The thirty tour-and-language pages share about 95% of their text with each '
       'other. That looks like the explanation until you measure the ten pages that '
       'do rank: they share 94.9% with each other and sit on page one anyway.')
W.body('The difference is that "Japanese-speaking tour guide" is a phrase people type '
       'and "Taj Mahal tour with Japanese-speaking guide" is not. The pages were built '
       'for searches that are not made.')

W.h2('Three — the pages that rank are in the wrong language')
W.body('The Spanish guide page is written in English. So is the Japanese one. Both '
       'declare English as their language and neither carries any hreflang markup.')
W.body('So a Spanish tourist searching in Spanish, or a Japanese tourist searching in '
       'Japanese, cannot find these pages at all. What ranks today is the English '
       'phrase "Spanish-speaking tour guide in India" — searched by English-speaking '
       'planners, not by the traveller who needs the guide.')

W.callout('The largest untapped opportunity in this line',
          'The English-language versions already prove the intent converts, at 5.1% '
          'for Spanish and 3.1% for Japanese. The travellers who actually need a '
          'Spanish or Japanese speaking guide are searching in their own language and '
          'reaching competitors or marketplaces instead. That audience has never been '
          'addressed.')

# ----------------------------------------------------------------- 3
W.h1('3', 'What the competition looks like')

W.body('Four competitor pages were opened and read rather than assumed.')

W.make_table(
    ['', 'Price shown', 'Guides named', 'Reviews', 'FAQ'],
    [
        ['tourguidedelhi.in (page one)', 'No — separate fee sheet', 'No', 'No', 'No'],
        ['rajasthantourplanner.com (page one)', 'No — "below tariff"', 'No', 'No', 'No'],
        ['gowithguide.com (marketplace)', 'Yes, per group', 'Yes, with licence', 'Mixed', '—'],
        ['GetYourGuide (marketplace)', 'Yes, per person USD', 'No', 'Yes, at scale', '—'],
    ],
    widths=[2.3, 1.6, 1.2, 0.9, 0.6],
)

W.h2('Two different fights, and only one is winnable')

W.body('GetYourGuide owns the transactional tour category. Location-and-category URLs '
       'for every city, per-person pricing from about $8 to $81, verified reviews at '
       'volume, free cancellation stated in the listing title, and domain authority '
       'far beyond a regional transport company. They already sell a private Delhi '
       'day trip with guide and driver from $28 per person — the exact Triveni '
       'proposition. That ground cannot be taken organically, and a plan that '
       'promises it would be dishonest.')

W.body('The guide-hire searches are a different matter. The two specialists holding '
       'page one there publish no price, name no guide, show no review and answer no '
       'question. One keeps its rates in a downloadable sheet; the other says guides '
       'are available "at below tariff" and never states a figure. That is a content '
       'gap, and content gaps close.')

# ----------------------------------------------------------------- 4
W.h1('4', 'The growth model')

W.body('Four things compound in this line. They are listed in the order they start '
       'paying back, not in the order of effort.')

W.h2('First — finish the pages that already rank')
W.body('Positions 4.3 to 6.5 on page one. Moving a page from fifth to second on a '
       'search it already appears for changes more than adding a page that starts at '
       'nothing. What they lack is a published price, a per-city line and a reason to '
       'trust the guide — three things their competitors also lack, which is why this '
       'is on-page work rather than a link campaign.')

W.h2('Second — open the surfaces that do not exist')
W.body('City guide-hire, a published rate card, and the guide-with-driver bundle. '
       'These cannot earn anything today because there is no page to earn it. They '
       'take longer to register than the first lever, so they run alongside it.')

W.h2('Third — speak the traveller\'s language')
W.body('Translated pages with correct hreflang, for the languages whose English '
       'equivalents already rank. This is the compounding move: it opens audiences '
       'that no competitor in this set addresses and that the marketplaces serve only '
       'through generic interface translation.')

W.h2('Fourth — build the trust layer')
W.body('Real reviews and named, credentialed guides. This is the one structural '
       'advantage the marketplaces hold, and the one thing the page-one specialists '
       'have none of. It is slow, it cannot be bought, and it is what makes the other '
       'three levers durable.')

W.callout('What does not compound',
          'Publishing more combinations of city, language, vehicle and tour. That '
          'experiment has already been run on this site: it produced seventy-two '
          'pages, and seventy-two of them earn nothing. The page count is not the '
          'constraint and never was.')

# ----------------------------------------------------------------- 5
W.h1('5', 'How many pages, and which')

W.lead('The guide line should reach roughly 165 pages. That is a large build, and it '
       'is the right size — provided the pages are multiplied along a different axis '
       'from the seventy-two that failed.')

W.h2('The distinction that decides whether a page ranks')
W.body('The seventy-two dormant pages multiply TOUR against LANGUAGE: "Taj Mahal tour '
       'with Japanese-speaking guide", "Golden Triangle tour with Italian-speaking '
       'guide". Nobody types those phrases, so no amount of content rescues them.')
W.body('The axis that does work is CITY against LANGUAGE: "Spanish-speaking tour guide '
       'in Delhi", "Japanese guide in Agra". That is how a traveller actually narrows '
       'a search — by where they are and what language they need — and it is one step '
       'more specific than the language pages that already rank on page one.')
W.body('Same multiplication, different axis, opposite outcome. The number of pages was '
       'never the problem.')

W.h2('The target architecture')
W.make_table(
    ['Layer', 'Pages', 'Status', 'Query shape it serves'],
    [
        ['Service hub', '1', 'Exists, position 8.6',
         'Hire a tour guide in India'],
        ['Guide languages', '10', 'Exist, page one',
         '"{Language}-speaking tour guide India"'],
        ['City guide-hire', '8', 'None exist',
         '"Tour guide in {city}", "private guide {city}", "book a guide {city}"'],
        ['City x language', '80', 'None exist',
         '"{Language}-speaking guide in {city}" — ten languages across eight cities'],
        ['Monument guide', '10', 'None exist',
         '"{Monument} guide fee", "do you need a guide at {monument}"'],
        ['Commercial', '2', 'None exist',
         'Published rate card; guide with vehicle and driver'],
        ['Golden Triangle and itineraries', '4', '11 exist, dormant',
         'Golden Triangle with guide, plus the genuine multi-day itineraries'],
        ['Tour pages', '8', '~55 exist, dormant',
         'One page per real tour, not one per language of each tour'],
        ['Translated', '~40', 'None exist',
         'Five languages across the hub, the eight city pages and the Golden '
         'Triangle page, with hreflang'],
        ['Trust', '4', 'None exist',
         'Licence explainer, guide profiles, reviews, verification'],
    ],
    widths=[1.55, 0.75, 1.2, 3.0],
)

W.body('That is about 167 pages. Of those, roughly 145 are new or rebuilt and the '
       'seventy-two dormant pages consolidate into the eight tour pages and the four '
       'itinerary pages.')

W.h2('The eight cities')
W.body('Delhi, Agra and Jaipur first, because the brief names them and the Golden '
       'Triangle depends on them. Then Udaipur, Varanasi, Amritsar, Jodhpur and '
       'Rishikesh, each of which already has attraction and transfer pages on the '
       'site to link from and a genuine inbound tourist audience.')

W.callout('The condition this depends on',
          'Eighty city-and-language pages will fail exactly as the seventy-two did if '
          'they share 95% of their text. Each one has to carry the monuments of that '
          "city, that city's guide rate, a half-day and full-day itinerary for that "
          'city, the entry fees for its own attractions, and the languages genuinely '
          'available there. The site already holds the monument timings, entry tiers '
          'and coordinates needed to do that — which is why this is feasible rather '
          'than aspirational.')

W.h2('Build order, with a gate')
W.body('The eighty city-and-language pages are not built in one pass. Ten are built '
       'first — two languages across five cities — and measured. If those ten enter '
       'the export and hold position, the remaining seventy follow. If they do not, '
       'the money stops there instead of after eighty.')
W.body('That gate is the single most important line in this plan. It is what separates '
       'a 167-page build from a repeat of the seventy-two.')

# ----------------------------------------------------------------- 6
W.h1('6', 'The multilingual build')

W.body('This is the part of the plan with the longest lead time and the largest '
       'ceiling, so it is set out separately.')

W.h2('Why it is credible rather than speculative')
for t in [
    'The English pages about Spanish, Japanese, French, German, Italian, Russian, '
    'Mandarin and Portuguese guides already rank on page one — the intent is proven',
    'Those pages convert at 2.9% to 9.7%, well above the site average',
    'No competitor in the set reviewed publishes guide pages in the traveller\'s '
    'own language',
    'The traveller who needs a Japanese-speaking guide is searching in Japanese, '
    'and cannot currently reach any Triveni page',
]:
    W.bullet(t)

W.h2('Which languages, in which order')
W.body('Ordered by the performance of the existing English equivalent, which is the '
       'only evidence available:')
W.make_table(
    ['Language', 'English page CTR', 'Position', 'Priority'],
    [
        ['Spanish', '5.1%', '6.5', 'First'],
        ['German', '5.2%', '4.7', 'First'],
        ['Italian', '5.7%', '4.3', 'Second'],
        ['Russian', '4.6%', '5.0', 'Second'],
        ['Japanese', '3.1%', '6.2', 'Third — high value, harder to produce'],
        ['French', '2.9%', '6.4', 'Third'],
    ],
    widths=[1.3, 1.5, 1.0, 2.8],
)

W.h2('What a translated page is, and is not')
for t in [
    'A genuine translation written by someone fluent, not machine output — a '
    'badly translated page damages trust in the service it is selling',
    'Correct hreflang markup pairing each translation with its English original, '
    'in both directions',
    'Prices in rupees with the traveller\'s currency as a secondary reference',
    'The same published rate, inclusions and licence basis as the English page — '
    'not a thinner version',
]:
    W.bullet(t)

W.callout('The honest caveat on this lever',
          'Translation is the one part of this plan that needs people rather than '
          'pages. If genuine fluent translation is not available, this lever should '
          'not be pulled at all — a machine-translated guide page competing for a '
          'traveller\'s trust in their own language will read exactly as what it is.')

# ----------------------------------------------------------------- 7
W.h1('7', 'Trust: the part that cannot be shortcut')

W.body('Both specialists on page one show no reviews whatsoever. GetYourGuide shows '
       'thousands. That is the whole difference between the two competitive tiers, and '
       'it is the most durable advantage in the category.')

W.h2('What to build, in order')
for n, t in enumerate([
    'Collect genuine reviews from guide customers, attributable and dated. Even a '
    'small number is visible on a search result where the incumbents show none.',
    'Publish the licence basis properly — which authority, what the certification '
    'means, and how a customer can verify it. Both competitors gesture at this; '
    'neither explains it.',
    'Name individual guides with their languages, specialisms and credentials, if '
    'the business is willing. This is precisely what the marketplace model does, '
    'and the specialists cannot copy it without real guides.',
    'Show the vehicle and driver alongside the guide, with one published price. '
    'This is the only proposition in the set that is genuinely Triveni\'s.',
], 1):
    W.numbered(n, t)

W.callout('Reviews have to be real',
          'A templated review layer was found on this site and removed: the same '
          'named reviewer, the same date and the same wording across 180 route pages. '
          'Invented testimonials are a search-policy violation in their own right and '
          'they are worthless as trust. Everything in this section depends on the '
          'reviews being genuine.',
          fill=W.HX_TAN2)

# ----------------------------------------------------------------- 8
W.h1('8', 'Phasing')

W.h2('Months 1 to 3 — finish the winners, open the city surface')
for t in [
    'Add the published rate, a per-city line and the licence basis to the ten '
    'language pages that already rank',
    'Build the three city guide-hire pages: Delhi, Agra, Jaipur',
    'Build the rate card page and the guide-with-driver bundle page',
    'Rebuild the Golden Triangle guide page as one strong page',
    'Begin collecting genuine guide reviews',
]:
    W.bullet(t)

W.h2('Months 4 to 6 — consolidate, and connect')
for t in [
    'Consolidate the seventy-two dormant pages behind the pages that should rank. '
    'Every page stays live and indexed; each gains a canonical pointing at its '
    'primary and a short distinct section in place of the near-identical body',
    'Connect city guide pages to the Golden Triangle page, to city sightseeing, '
    'airport transfer and taxi pages, and to the attraction guides that already '
    'carry timings and entry fees',
    'Publish the licence and credential explainer',
    'Judge the three city pages. Extend to Udaipur, Varanasi and Amritsar only if '
    'they have established position',
]:
    W.bullet(t)

W.h2('Months 7 to 12 — the multilingual build')
for t in [
    'Translate the hub, the three city pages and the Golden Triangle page into '
    'Spanish and German first, with hreflang in both directions',
    'Add Italian and Russian once the first pair is indexed and holding',
    'Add Japanese and French last — highest value, hardest to produce well',
    'Publish guide profiles if the business will name individuals',
]:
    W.bullet(t)

W.h2('Months 12 to 18 — depth and defence')
for t in [
    'Guide-booking sections added to the existing attraction pages, which already '
    'draw a large share of the site\'s impressions, rather than new pages that '
    'would compete with them',
    'Review volume built to the point where it appears in search results',
    'Second-tier languages only on evidence from the first tier',
    'Link acquisition from travel, tourism and embassy-adjacent sources, which is '
    'the slowest lever and the one that protects everything above it',
]:
    W.bullet(t)

# ----------------------------------------------------------------- 9
W.h1('9', 'Measurement, and why the usual report will not work here')

W.body('Guide demand arrives as hundreds of searches too small to appear in a standard '
       'export. A weekly keyword report will show almost nothing and will look like '
       'failure even when the line is growing.')

W.h2('What to measure instead')
for t in [
    'Impressions and clicks at page level for the guide pages as a group, not at '
    'keyword level',
    'Average position of the ten language pages, which is the leading indicator '
    'that on-page work is landing',
    'Whether the three city pages appear in the export at all — the first milestone '
    'is presence, not position',
    'Guide enquiries counted separately from taxi enquiries, which the lead '
    'pipeline already distinguishes',
    'Reviews collected, as a count — the only trust metric that moves slowly '
    'enough to be worth reporting monthly rather than weekly',
]:
    W.bullet(t)

# ----------------------------------------------------------------- 10
W.h1('10', 'What this plan refuses to do')

for t in [
    'Promise rankings, clicks or traffic figures. City guide searches reach this '
    'site zero times today; the language pages already sit at 4.3 to 6.5. Those two '
    'facts describe the starting position more honestly than a forecast would.',
    'Compete with GetYourGuide on general city tour searches. They own that '
    'category and a regional transport site does not take it organically.',
    'Publish more city, language, vehicle and tour combinations. Seventy-two such '
    'pages already exist and earn nothing.',
    'Machine-translate the multilingual pages. If fluent translation is not '
    'available, that lever stays unpulled.',
    'Use invented reviews or testimonials of any kind.',
]:
    W.bullet(t)

W.spacer(8)
W.body('The brief said success should not be measured in pages published. The '
       'seventy-two dormant pages already on this site are the strongest argument for '
       'that, and this plan is built around it.')

os.makedirs(OUT, exist_ok=True)
path = os.path.join(OUT, 'triveni_tour_guide_growth_plan.docx')
doc.save(path)
print('written: ' + path)
