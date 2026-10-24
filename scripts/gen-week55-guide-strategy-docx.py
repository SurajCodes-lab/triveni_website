# -*- coding: utf-8 -*-
"""
Client document: tour-guide search strategy for Delhi, Agra, Jaipur and the
Golden Triangle.

Uses the established navy/gold house style (w50_report_style) so it matches the
weekly reports. Follows the standing client-document rules: no build ids, no
numbered deployments, no working dates, and no click, traffic or ranking
projections anywhere.

Every figure comes from the Search Console export the client supplied, or from
competitor pages read directly. The internal record with the measurement
caveats is week55/guide-booking-seo-audit.md.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import w50_report_style as W  # noqa: E402

doc = W.doc
OUT = r'D:\Desktop\triveni_next\2.0\week55'

# ----------------------------------------------------------------- cover
W.spacer(70)
for label, size, color in [
    ('TRIVENI CABS', 13, W.GOLD),
    ('Tour-guide search strategy', 28, W.NAVY),
    ('Delhi · Agra · Jaipur · Golden Triangle', 16, W.NAVY),
]:
    p = doc.add_paragraph()
    p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
    W.add_run(p, label, color=color, bold=True, size=size, font=W.FONT_HEAD)

W.spacer(10)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'What the search data shows, how the competitors build these pages, '
             'and a 30/60/90 execution plan', color=W.SOFT_INK, size=12)

W.spacer(22)
W.metric_band([
    ('4.36%', 'click-through on the guide pages that already rank'),
    ('4.3 – 6.5', 'their average Google position'),
    ('0', 'city guide-hire pages on the site today'),
])
W.spacer(16)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'www.trivenicabs.in', color=W.GOLD_DARK, bold=True, size=11)

# ----------------------------------------------------------------- 1
W.h1('1', 'The one number that should shape this plan')

W.lead('Ten guide pages already rank on page one of Google, and they convert at '
       'about ten times the rate of the rest of the site.')

W.body('Measured on the Search Console export: those ten pages drew 3,374 impressions '
       'and 147 clicks — a 4.36% click-through rate. Across the whole site the same '
       'export shows 1,777,929 impressions and 7,859 clicks, which is 0.44%.')

W.body('Every one of the ten sits between position 4.3 and 8.6. They are not pages '
       'that need rescuing. They are the proof that guide demand reaches this site '
       'and converts well when it lands.')

W.make_table(
    ['Page', 'Impressions', 'Clicks', 'CTR', 'Position'],
    [
        ['Russian-speaking tour guide', '520', '24', '4.6%', '5.0'],
        ['Guides by language (hub)', '461', '18', '3.9%', '6.2'],
        ['Spanish-speaking tour guide', '452', '23', '5.1%', '6.5'],
        ['French-speaking tour guide', '450', '13', '2.9%', '6.4'],
        ['Tour guide (main hub)', '369', '10', '2.7%', '8.6'],
        ['German-speaking tour guide', '362', '19', '5.2%', '4.7'],
        ['Japanese-speaking tour guide', '227', '7', '3.1%', '6.2'],
        ['Mandarin-speaking tour guide', '218', '11', '5.0%', '6.3'],
        ['Italian-speaking tour guide', '212', '12', '5.7%', '4.3'],
        ['Portuguese-speaking tour guide', '103', '10', '9.7%', '6.0'],
        ['Total', '3,374', '147', '4.36%', ''],
    ],
    widths=[2.6, 1.15, 0.9, 0.75, 0.95],
)

W.callout('On English and Japanese and Spanish, as asked',
          'Spanish and Japanese both rank — Spanish at position 6.5 with 5.1% '
          'click-through, Japanese at 6.2 with 3.1%. English does not appear in the '
          'export at all, and neither does Hindi, although both pages exist. The '
          'likeliest reason is competition rather than quality: "Spanish-speaking '
          'tour guide India" is a thin search result, "English-speaking tour guide '
          'India" is crowded, and Hindi is not what an arriving tourist searches for.')

# ----------------------------------------------------------------- 2
W.h1('2', 'Audit: the 82 guide pages')

W.body('The site carries 82 pages under tours-with-guide, plus the tour-guide hub. '
       'Ten of them earn search traffic. The other 72 each drew fewer than 36 '
       'impressions in the quarter, which is the floor of the export.')

W.h2('What is dormant')
for t in [
    'All ten Golden Triangle pages built one per guide language',
    'All ten same-day Taj Mahal from Delhi pages built one per guide language',
    'All ten Taj Mahal tour pages built one per guide language',
    'Every city-and-vehicle tour: Delhi, Agra and Jaipur full-day in sedan, tempo and bus',
    'Every themed walk: food, heritage, photography, shopping, moonlight and sunrise',
]:
    W.bullet(t)

W.h2('Why they are dormant — and why it is not what it looks like')

W.body('The obvious explanation is that the language variants are near-copies of each '
       'other. They are: measured against each other, the ten Golden Triangle language '
       'pages share a median 95.2% of their text, and the Taj Mahal sets 95.5%.')

W.body('But that is not the reason, and this matters for what we do next. The ten '
       'language hub pages that DO rank share 94.9% of their text with each other — '
       'they are just as duplicated, and they sit on page one regardless.')

W.make_table(
    ['Page group', 'Pages', 'Shared text', 'Ranks?'],
    [
        ['Language hubs', '10', '94.9%', 'Yes — position 4.3 to 6.5'],
        ['Golden Triangle by language', '10', '95.2%', 'No'],
        ['Same-day Taj by language', '10', '95.5%', 'No'],
        ['Taj Mahal tour by language', '10', '95.5%', 'No'],
    ],
    widths=[2.4, 0.8, 1.1, 2.0],
)

W.callout('The real difference is demand, not content',
          '"Japanese-speaking tour guide" is a phrase people type into Google. '
          '"Taj Mahal tour with Japanese-speaking guide" is not. Thirty pages were '
          'built for permutations of a search that does not happen. They are the '
          'reason the brief is right to say the goal is not more pages — the last '
          'thirty are already published and earning nothing.',
          fill=W.HX_TAN2)

# ----------------------------------------------------------------- 3
W.h1('3', 'The city gap')

W.lead('There is no city guide-hire page on the site, and no city guide query '
       'currently reaches it.')

W.body('Searching the export for any query combining Delhi, Agra or Jaipur with guide '
       'intent — tour guide, private guide, sightseeing guide — returns nothing. The '
       'query list goes down to five impressions, so this is not a rounding problem.')

W.body('Only five searches in the entire export touch guide or sightseeing wording at '
       'all, and all five are people looking for a sightseeing cab rather than a guide:')

W.make_table(
    ['Search', 'Clicks', 'Impressions', 'Position'],
    [
        ['mount abu sightseeing package', '7', '51', '1.7'],
        ['mount abu local sightseeing package by car', '5', '65', '6.6'],
        ['mount abu sightseeing taxi fare', '4', '41', '3.9'],
        ['mussoorie local sightseeing package', '3', '76', '1.8'],
        ['mussoorie sightseeing cab', '3', '48', '6.8'],
    ],
    widths=[3.1, 0.8, 1.2, 0.9],
)

W.body('The city pages that exist — Agra travel guide, Jaipur travel guide, Delhi '
       'shopping guide — are editorial reading, not a guide-booking service. So the '
       'city objective in this brief is a build from nothing rather than a recovery, '
       'and it is worth being plain about that at the start rather than discovering it '
       'in week six.')

# ----------------------------------------------------------------- 4
W.h1('4', 'How the competitors build these pages')

W.body('Each of these was opened and read, not inferred.')

W.h2('tourguidedelhi.in — the dedicated specialist, page one')
for t in [
    'Headline "Tour Guide Delhi, India", opening on guides as cultural ambassadors',
    'No individual guide is named — no photographs, no credentials, no per-guide languages',
    'No prices anywhere on the page: the rates sit in a separate downloadable fee sheet',
    'No reviews or testimonials at all',
    'Languages handled in a single sentence covering English, Spanish, French, German and Japanese',
    'Booking by contact form, phone and email',
]:
    W.bullet(t)

W.h2('rajasthantourplanner.com — also page one')
for t in [
    'Headline "Hire Tour Guide in Delhi"',
    'Says guides are available "at below tariff" and then publishes no rate',
    'No named guides, no FAQ section, no booking form on the page',
    'Credential claim is a state tourism board exam and a Green card',
    'Monument entry fees are not mentioned',
]:
    W.bullet(t)

W.h2('gowithguide.com — the marketplace model')
for t in [
    'Individual guide named with a photograph, an identity-verification badge and '
    'a Ministry of Tourism certification',
    'Languages listed per guide',
    'Four named tours, each with a duration and a price per group — roughly $90 to $250',
    'Request-based booking with a stated average response time',
    'No rating or review count on the profile reviewed, although neighbouring '
    'guides showed 5.00 out of 5 with counts',
]:
    W.bullet(t)

W.h2('GetYourGuide — the scale player')
for t in [
    'Location-and-category URL structure, so every city and tour type has its own page',
    'Products priced per person in US dollars, roughly $8 to $81',
    '"Verified reviews" and "free cancellation" carried in the listing titles themselves',
    'Already sells the exact Triveni proposition: a private Delhi day trip with '
    'guide and driver, from $28 per person',
]:
    W.bullet(t)

W.h2('The gap, in one table')
W.make_table(
    ['', 'Price on page', 'Named guides', 'Reviews', 'FAQ'],
    [
        ['tourguidedelhi.in', 'No — separate sheet', 'No', 'No', 'No'],
        ['rajasthantourplanner.com', 'No — "below tariff"', 'No', 'No', 'No'],
        ['gowithguide.com', 'Yes, per group', 'Yes', 'Not on profile seen', '—'],
        ['GetYourGuide', 'Yes, per person', 'No', 'Yes, at scale', '—'],
    ],
    widths=[1.9, 1.5, 1.1, 1.3, 0.6],
)

W.body('The two specialists holding page one publish no price, name no guide, show no '
       'review and answer no question. That is a content gap, not an authority gap, '
       'which is the kind that can actually be closed.')

# ----------------------------------------------------------------- 5
W.h1('5', 'The strategic call')

W.h2('What we will not do')
W.body('We will not contest general Delhi, Agra or Jaipur tour searches against '
       'GetYourGuide. They own the category structure, per-person pricing, review '
       'volume and free cancellation, and their domain authority is far beyond a '
       'regional transport site. Promising that ground would be selling a plan that '
       'cannot land.')

W.h2('What we will contest')
for t in [
    'Hire-a-guide searches by city, where the pages currently holding page one '
    'publish no price, no guide names, no reviews and no answers',
    'Guide-by-language searches, where Triveni already holds positions 4.3 to 6.5 '
    'and converts at 4.36%',
    'The bundled proposition — a licensed guide with a vehicle and driver at one '
    'published rupee price — which no page-one specialist currently states',
]:
    W.bullet(t)

W.callout('The single biggest differentiator available',
          'Publish the price. Both specialists on page one hide their rates, and '
          'GetYourGuide quotes per person in dollars. Triveni already prices a guide '
          'with a vehicle and driver together, and can state it in rupees for a half '
          'day and a full day. That is the one thing the SERP is missing, and it is '
          'already calculated on the existing pages.')

# ----------------------------------------------------------------- 6
W.h1('6', 'Where the growth actually comes from')

W.body('Three levers, in the order they pay back. Each one is sized by something '
       'already measured rather than assumed.')

W.h2('Lever one — finish the ten pages that already rank')
W.body('These sit at positions 4.3 to 6.5. Moving a page from position 5 to position 2 '
       'on the same search is a larger change in traffic than adding a new page that '
       'starts from nothing, and it is work on pages that have already proved they '
       'convert at 4.36%.')
W.body('What they are missing is the price, a per-city line and a reason to trust the '
       'guide. Their competitors on those searches show none of those three, so this '
       'is on-page work rather than a link-building campaign.')

W.h2('Lever two — open the city surface that does not exist yet')
W.body('Delhi, Agra and Jaipur guide-hire searches currently reach this site zero '
       'times, because there is no page for them to reach. Three pages change that '
       'from impossible to possible. They will take longer to register than lever '
       'one, which is why they run in parallel rather than first.')

W.h2('Lever three — convert the dormant thirty into one strong page each')
W.body('Thirty published pages are earning nothing because they target searches that '
       'are not made. Consolidating them behind the Golden Triangle and Taj Mahal '
       'pages that should rank concentrates the internal links and the crawl budget '
       'on pages that can win, without removing anything from the site.')

W.callout('Why the order matters',
          'The instinct on a brief like this is to build first and optimise later. '
          'The data points the other way here: ten pages are already on page one and '
          'under-finished, and thirty are already built and dormant. Finishing and '
          'consolidating what exists is both faster and lower risk than adding to it, '
          'and the three new city pages are the only genuinely new build the evidence '
          'supports.')

# ----------------------------------------------------------------- 7
W.h1('7', 'Page-by-page priorities')

W.make_table(
    ['Priority', 'Page', 'Status', 'What it needs'],
    [
        ['1', 'Delhi tour guide', 'Does not exist',
         'Day rate for guide and vehicle, languages available, licence basis, '
         'half-day and full-day itinerary, inclusions and exclusions, monument '
         'entry fees, FAQ'],
        ['2', 'Agra tour guide', 'Does not exist',
         'Same shape, built around the Taj Mahal, Agra Fort and Fatehpur Sikri, '
         'including the Friday closure and the entry tiers'],
        ['3', 'Jaipur tour guide', 'Does not exist',
         'Same shape, built around Amber Fort, City Palace and Hawa Mahal'],
        ['4', 'The ten language hubs', 'Ranking, no price',
         'Add the published rate and a per-city line; they already hold page one'],
        ['5', 'Golden Triangle with guide', 'Exists, dormant',
         'Day-by-day itinerary, guide language options as sections, bundled rupee '
         'price, inclusions, FAQ'],
        ['6', 'The 30 language permutations', 'Dormant',
         'Consolidate behind the page that should rank; every page stays live and '
         'indexed'],
    ],
    widths=[0.65, 1.5, 1.15, 3.1],
)

# ----------------------------------------------------------------- 7
W.h1('8', 'Internal linking')

W.body('The aim is that a guide enquiry and a transfer booking are one journey rather '
       'than two unconnected pages.')
for t in [
    'City guide pages link to, and from, the Golden Triangle guide page',
    'City guide pages link to that city sightseeing, airport-transfer and taxi pages',
    'The language hubs link to each city guide page, so language intent reaches a city',
    'Attraction guides — the Taj Mahal, Amber Fort and Qutub Minar pages already '
    'carry timings, entry fees and location data — link through to the city guide page',
    'The Golden Triangle page links to the Delhi, Agra and Jaipur guide pages and to '
    'the inter-city transfer pages that connect them',
]:
    W.bullet(t)

# ----------------------------------------------------------------- 8
W.h1('9', 'The growth plan: thirty, sixty and ninety days')

W.h2('Days 1 to 30 — open the city surface, finish the winners')
for n, t in enumerate([
    'Build the three city guide-hire pages for Delhi, Agra and Jaipur, each with a '
    'published rate, the languages available in that city, the licence basis, '
    'itinerary options, inclusions and exclusions, monument entry fees and an FAQ.',
    'Add the published rate to the ten language hub pages. They already rank and '
    'convert; a price is the one thing their competitors do not show.',
    'Add service and offer markup to the city pages, with a rupee price wherever the '
    'rate is verified.',
    'Confirm guide enquiry rows are reaching the lead sheet, and separate guide '
    'enquiries from taxi enquiries in the weekly report.',
], 1):
    W.numbered(n, t)

W.h2('Days 31 to 60 — the Golden Triangle, and stop the permutations bleeding')
for n, t in enumerate([
    'Build one strong Golden Triangle guide page: day-by-day itinerary, guide '
    'language options handled as sections of that page, bundled rupee price, '
    'inclusions and an FAQ.',
    'Consolidate the thirty dormant language permutations behind the pages that '
    'should rank. Every page stays live and indexed; each gains a canonical pointing '
    'at its primary and a short distinct section in place of the near-identical body.',
    'Connect the internal links set out in section 8, so a guide enquiry and a '
    'transfer booking become one journey.',
], 5):
    W.numbered(n, t)

W.h2('Days 61 to 90 — credibility, then selective expansion')
for n, t in enumerate([
    'Collect genuine guide reviews. Both page-one specialists show none at all, and '
    'even a handful of real, attributable reviews is a visible differentiator on '
    'that search result. These have to be real.',
    'Name individual guides with their languages and licence detail, if the business '
    'is willing to put people on the page. That is the one structural advantage the '
    'marketplaces hold over the specialists.',
    'Extend to a second tier of guide languages only once the first tier has held '
    'position after the on-page work — on the evidence that hub pages rank and '
    'permutations do not.',
], 8):
    W.numbered(n, t)

# ----------------------------------------------------------------- 9
W.h1('10', 'What this plan does not promise')

W.body('There is no click forecast, traffic estimate or ranking guarantee in this '
       'document, and that is deliberate.')

W.body('Two measured facts set expectations better than a forecast would. City guide '
       'searches reach this site zero times today, so that work begins from nothing '
       'and will take time to register. And the language guide pages already sit at '
       'positions 4.3 to 6.5 with a 4.36% click-through, so the gains available there '
       'come from finishing pages that are already close rather than from starting '
       'again.')

W.body('The brief asked that success not be measured in pages published. The thirty '
       'dormant permutations already on the site are the strongest argument for that, '
       'and this plan is built around it.')

os.makedirs(OUT, exist_ok=True)
path = os.path.join(OUT, 'week55_guide_strategy.docx')
doc.save(path)
print('written: ' + path)
