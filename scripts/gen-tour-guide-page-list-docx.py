# -*- coding: utf-8 -*-
"""
The complete tour-guide page list, as a Word document in tabular form.

Shares the inventory with gen-tour-guide-page-list.py by importing it, so the
document and any other output cannot drift apart.
"""
import importlib.util
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

# Build the inventory by running the list generator's data section only, so the
# two outputs are guaranteed to agree.
src = io.open(os.path.join(HERE, 'gen-tour-guide-page-list.py'), encoding='utf-8').read()
data_src = src[:src.find('# ---- output ---')]
ns = {}
exec(compile(data_src, 'pagelist', 'exec'), ns)
rows = ns['rows']
CITIES = ns['CITIES']
LANGS = ns['LANGS']
TRANSLATE = ns['TRANSLATE']

import w50_report_style as W  # noqa: E402

doc = W.doc
OUT = r'D:\Desktop\triveni_next\2.0\growth-plans'

PHASE_LABEL = {
    1: 'Phase 1 — the pages that can rank fastest',
    2: 'Phase 2 — the city surface and the matrix seed',
    3: 'Phase 3 — complete the city and language matrix',
    4: 'Phase 4 — the translated build',
}
PHASE_NOTE = {
    1: 'Rebuilds of pages that already rank, plus the commercial pages and the '
       'first three city pages. This is the layer with the shortest path to a '
       'result, because most of it is finishing pages Google already shows.',
    2: 'The remaining five cities, the monument guide pages, the consolidated '
       'tour pages, and the first slice of the city-and-language matrix — two '
       'languages across five cities.',
    3: 'The rest of the matrix, plus the named-guide and review pages and the '
       'longer Golden Triangle itineraries.',
    4: 'Genuine translations with hreflang, for the five languages whose English '
       'equivalents perform best. Not machine translated.',
}

by_phase = {}
for r in rows:
    by_phase.setdefault(r['phase'], []).append(r)

counts = {}
status = {}
for r in rows:
    counts[r['layer']] = counts.get(r['layer'], 0) + 1
    status[r['status']] = status.get(r['status'], 0) + 1

# ----------------------------------------------------------------- cover
W.spacer(64)
for label, size, color in [
    ('TRIVENI CABS', 13, W.GOLD),
    ('Tour-guide page list', 30, W.NAVY),
    ('The complete build inventory', 16, W.NAVY),
]:
    p = doc.add_paragraph()
    p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
    W.add_run(p, label, color=color, bold=True, size=size, font=W.FONT_HEAD)

W.spacer(10)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'Every page to build, in build order, with the search it answers',
          color=W.SOFT_INK, size=12)

W.spacer(22)
W.metric_band([
    (str(len(rows)), 'pages in the complete build'),
    (str(status.get('new', 0)), 'new pages'),
    (str(status.get('rebuild', 0) + status.get('exists', 0)), 'existing pages rebuilt or kept'),
])
W.spacer(16)
p = doc.add_paragraph()
p.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
W.add_run(p, 'www.trivenicabs.in', color=W.GOLD_DARK, bold=True, size=11)

# ----------------------------------------------------------------- summary
W.h1('1', 'The build at a glance')

W.lead('%d pages. %d of them new, %d rebuilt from pages that already exist.'
       % (len(rows), status.get('new', 0), status.get('rebuild', 0)))

W.body('Every city in this list already has a city hub page on the site to link from. '
       'Every monument already has an attraction page carrying its timings, entry '
       'tiers and coordinates. So each new page has real data behind it and a real '
       'page pointing at it from day one.')

W.make_table(
    ['Layer', 'Pages', 'What it is'],
    [
        ['City x language', str(counts.get('City x language', 0)),
         'Ten guide languages across eight cities — the axis that matches how a '
         'traveller narrows a search'],
        ['Translated', str(counts.get('Translated', 0)),
         'Five languages, genuinely translated, with hreflang'],
        ['Language hub', str(counts.get('Language hub', 0)),
         'The pages already on page one, rebuilt with published rates'],
        ['Monument guide', str(counts.get('Monument guide', 0)),
         'Guide fee and whether a guide is needed, per major monument'],
        ['City guide-hire', str(counts.get('City guide-hire', 0)),
         'The city pages that do not exist today'],
        ['Tour page', str(counts.get('Tour page', 0)),
         'One page per real tour — the 55 dormant permutations consolidate here'],
        ['Trust', str(counts.get('Trust', 0)),
         'Licence basis, named guides, reviews, how to hire'],
        ['Itinerary', str(counts.get('Itinerary', 0)),
         'The longer multi-day guided itineraries'],
        ['Commercial', str(counts.get('Commercial', 0)),
         'Published rate card, and guide with vehicle and driver'],
        ['Golden Triangle', str(counts.get('Golden Triangle', 0)),
         'One strong page, with the ten language variants folded in as sections'],
        ['Service hub', str(counts.get('Service hub', 0)),
         'The page that should rank for guide hire in India'],
    ],
    widths=[1.5, 0.7, 4.3],
)

W.make_table(
    ['Phase', 'Pages', 'What ships'],
    [[str(ph), str(len(by_phase[ph])), PHASE_NOTE[ph]] for ph in sorted(by_phase)],
    widths=[0.6, 0.7, 5.2],
)

W.callout('Why 80 pages on one axis is right here, when 72 failed',
          'The 72 dormant pages on the site multiply TOUR against LANGUAGE — "Taj '
          'Mahal tour with Japanese-speaking guide". Nobody searches that. This '
          'matrix multiplies CITY against LANGUAGE — "Spanish-speaking guide in '
          'Delhi" — which is how a traveller actually narrows: where they are, and '
          'what language they need. One step more specific than the language pages '
          'that already rank on page one.')

# ----------------------------------------------------------------- phases
for ph in sorted(by_phase):
    W.h1(str(ph + 1), PHASE_LABEL[ph])
    W.body(PHASE_NOTE[ph])
    W.h2('%d pages' % len(by_phase[ph]))
    group = sorted(by_phase[ph], key=lambda x: (x['layer'], x['url']))
    W.make_table(
        ['URL', 'Layer', 'Status', 'Search it answers'],
        [[r['url'], r['layer'], r['status'], r['target']] for r in group],
        widths=[2.15, 1.15, 0.7, 2.5],
        font_size=8.4,
    )

# ----------------------------------------------------------------- standard
W.h1('6', 'The standard every page has to meet')

W.body('80 city-and-language pages will fail exactly as the 72 did if they share '
       'their text. Each page in this list carries, as a minimum:')
for t in [
    'The guide rate for that city, published in rupees for a half day and a full day',
    'The monuments of that city by name, with their entry fees and opening times '
    'taken from the attraction data already on the site',
    'A half-day and a full-day itinerary specific to that city',
    'The languages genuinely available in that city, and the licence basis for them',
    'What the fare includes and what it excludes, stated plainly',
    'An FAQ answering the questions that city actually raises — the Taj Mahal '
    'Friday closure, Amber Fort elephant timings, Golden Temple langar hours',
    'Service and offer markup with the rupee price where the rate is verified',
    'A link to and from that city hub, its sightseeing page and its transfer pages',
]:
    W.bullet(t)

W.body('Two pages in this list that share 95% of their text are two pages that will '
       'not rank. The data to avoid that is already in the repository, which is why '
       'this build is feasible at this size.')

os.makedirs(OUT, exist_ok=True)
path = os.path.join(OUT, 'triveni_tour_guide_page_list.docx')
doc.save(path)
print('pages: %d' % len(rows))
print('written: ' + path)
