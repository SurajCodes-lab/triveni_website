# -*- coding: utf-8 -*-
"""
The complete tour-guide page list.

Emits the full build inventory as CSV (for a team to work from) and as Markdown
(for review). Every city slug is a city hub that already exists on the site and
every monument slug maps to an attraction page that already carries timings,
entry tiers and coordinates - so each new page has real data to be built from
and a real page to link to.

Columns:
  url            the page to build, as it will be served
  layer          which part of the architecture it belongs to
  status         new | exists | rebuild
  target         the search shape it is built to answer
  phase          1-4, the build order
  links_from     the existing page that must link to it
"""
import csv
import io
import os

OUT = r'D:\Desktop\triveni_next\2.0\growth-plans'

# Cities: every one of these already has a city hub page on the site.
CITIES = [
    ('delhi', 'Delhi'),
    ('agra', 'Agra'),
    ('jaipur', 'Jaipur'),
    ('udaipur', 'Udaipur'),
    ('varanasi', 'Varanasi'),
    ('amritsar', 'Amritsar'),
    ('jodhpur', 'Jodhpur'),
    ('rishikesh', 'Rishikesh'),
]

# Languages: the ten the site already publishes guide pages for. The eight that
# rank are marked; English and Hindi do not currently appear in the export.
LANGS = [
    ('spanish', 'Spanish', True),
    ('german', 'German', True),
    ('italian', 'Italian', True),
    ('russian', 'Russian', True),
    ('japanese', 'Japanese', True),
    ('french', 'French', True),
    ('mandarin', 'Mandarin', True),
    ('portuguese', 'Portuguese', True),
    ('english', 'English', False),
    ('hindi', 'Hindi', False),
]

# Monuments: each already has an attraction page carrying timings and entry tiers.
MONUMENTS = [
    ('taj-mahal', 'Taj Mahal', 'Agra', '/blog/taj-mahal-complete-guide-2026'),
    ('amber-fort', 'Amber Fort', 'Jaipur', '/blog/amber-fort-jaipur-complete-guide-2026'),
    ('red-fort', 'Red Fort', 'Delhi', '/blog/red-fort-delhi-complete-guide-2026'),
    ('qutub-minar', 'Qutub Minar', 'Delhi', '/blog/qutub-minar-delhi-complete-guide-2026'),
    ('city-palace-jaipur', 'City Palace Jaipur', 'Jaipur', '/blog/city-palace-jaipur-complete-guide-2026'),
    ('hawa-mahal', 'Hawa Mahal', 'Jaipur', '/blog/hawa-mahal-jaipur-complete-guide-2026'),
    ('agra-fort', 'Agra Fort', 'Agra', '/blog/agra-fort-complete-guide-2026'),
    ('humayuns-tomb', "Humayun's Tomb", 'Delhi', '/blog/humayuns-tomb-delhi-complete-guide-2026'),
    ('fatehpur-sikri', 'Fatehpur Sikri', 'Agra', '/blog/fatehpur-sikri-complete-guide-2026'),
    ('golden-temple', 'Golden Temple', 'Amritsar', '/blog/golden-temple-amritsar-complete-guide-2026'),
]

# Translation set: the languages whose English equivalents already rank best.
TRANSLATE = ['spanish', 'german', 'italian', 'russian', 'japanese']

rows = []


def add(url, layer, status, target, phase, links_from):
    rows.append({
        'url': url, 'layer': layer, 'status': status,
        'target': target, 'phase': phase, 'links_from': links_from,
    })


# ---- Layer 1: the money hub ---------------------------------------------
add('/tour-guide', 'Service hub', 'rebuild',
    'hire a tour guide india / tourist guide india', 1, 'site nav, homepage')

# ---- Layer 2: commercial pages -----------------------------------------
add('/tour-guide-charges', 'Commercial', 'new',
    'tour guide charges india / guide fees per day', 1, '/tour-guide')
add('/private-tour-with-guide-and-driver', 'Commercial', 'new',
    'private tour with guide and driver / car with guide', 1, '/tour-guide')

# ---- Layer 3: city guide-hire ------------------------------------------
for slug, name in CITIES:
    phase = 1 if slug in ('delhi', 'agra', 'jaipur') else 2
    add('/%s-tour-guide' % slug, 'City guide-hire', 'new',
        'tour guide in %s / private guide %s / book a guide %s' % (name, name, name),
        phase, '/%s and /tour-guide' % slug)

# ---- Layer 4: language hubs --------------------------------------------
for slug, name, ranks in LANGS:
    add('/tours-with-guide/%s-speaking-tour-guide' % slug, 'Language hub',
        'rebuild' if ranks else 'rebuild',
        '%s speaking tour guide india' % name, 1,
        '/tours-with-guide/by-guide-language')
add('/tours-with-guide/by-guide-language', 'Language hub', 'exists',
    'tour guide by language / multilingual guide india', 1, '/tour-guide')

# ---- Layer 5: city x language ------------------------------------------
# Phase 2 seeds the matrix with two languages across the first five cities;
# phase 3 completes it. Order within the matrix follows the performance of the
# existing English-language equivalent.
seed_langs = ['spanish', 'german']
seed_cities = ['delhi', 'agra', 'jaipur', 'udaipur', 'amritsar']
for lslug, lname, ranks in LANGS:
    for cslug, cname in CITIES:
        seed = lslug in seed_langs and cslug in seed_cities
        add('/%s-speaking-tour-guide-%s' % (lslug, cslug), 'City x language', 'new',
            '%s speaking guide in %s / %s guide %s' % (lname, cname, lname, cname),
            2 if seed else 3,
            '/%s-tour-guide and /tours-with-guide/%s-speaking-tour-guide' % (cslug, lslug))

# ---- Layer 6: monument guide -------------------------------------------
for mslug, mname, mcity, mpage in MONUMENTS:
    add('/%s-guide' % mslug, 'Monument guide', 'new',
        '%s guide fee / do you need a guide at %s' % (mname, mname), 2,
        '%s and /%s-tour-guide' % (mpage, mcity.lower()))

# ---- Layer 7: Golden Triangle and itineraries --------------------------
add('/tours-with-guide/golden-triangle-tour-with-guide', 'Golden Triangle', 'rebuild',
    'golden triangle tour with guide / delhi agra jaipur guided', 1,
    '/tour-guide and the three city guide pages')
for slug, label in [
    ('golden-triangle-4-day-with-guide', '4 day golden triangle with guide'),
    ('golden-triangle-6-day-with-guide', '6 day golden triangle with guide'),
    ('golden-triangle-with-ranthambore-guide', 'golden triangle with ranthambore guided'),
]:
    add('/tours-with-guide/%s' % slug, 'Itinerary', 'new', label, 3,
        '/tours-with-guide/golden-triangle-tour-with-guide')

# ---- Layer 8: tour pages (the 55 dormant consolidate into these) -------
for slug, label in [
    ('taj-mahal-tour-with-guide', 'taj mahal tour with guide'),
    ('same-day-taj-mahal-tour-from-delhi-with-guide', 'same day taj mahal from delhi with guide'),
    ('sunrise-taj-mahal-tour-with-guide', 'sunrise taj mahal tour with guide'),
    ('delhi-full-day-tour-with-guide', 'delhi full day tour with guide'),
    ('agra-full-day-tour-with-guide', 'agra full day tour with guide'),
    ('jaipur-full-day-tour-with-guide', 'jaipur full day tour with guide'),
    ('old-delhi-heritage-walk-with-guide', 'old delhi heritage walk with guide'),
    ('agra-food-walk-with-guide', 'agra food walk with guide'),
]:
    add('/tours-with-guide/%s' % slug, 'Tour page', 'rebuild', label, 2,
        'the relevant city guide page')

# ---- Layer 9: translated pages, with hreflang --------------------------
for lslug in TRANSLATE:
    lname = dict((s, n) for s, n, _ in LANGS)[lslug]
    add('/%s/tour-guide' % lslug, 'Translated', 'new',
        '%s-language: hire a guide in india' % lname, 4, 'hreflang from /tour-guide')
    for cslug, cname in CITIES[:3]:
        add('/%s/%s-tour-guide' % (lslug, cslug), 'Translated', 'new',
            '%s-language: guide in %s' % (lname, cname), 4,
            'hreflang from /%s-tour-guide' % cslug)
    add('/%s/golden-triangle-tour-with-guide' % lslug, 'Translated', 'new',
        '%s-language: golden triangle with guide' % lname, 4,
        'hreflang from the English Golden Triangle page')

# ---- Layer 10: trust ----------------------------------------------------
for slug, label, phase in [
    ('licensed-tour-guides-india', 'government approved / licensed tour guide india', 1),
    ('our-tour-guides', 'named guides with languages and credentials', 3),
    ('tour-guide-reviews', 'tour guide reviews india', 3),
    ('how-to-hire-a-tour-guide-in-india', 'how to hire a tour guide in india', 2),
]:
    add('/%s' % slug, 'Trust', 'new', label, phase, '/tour-guide')

# ---- output -------------------------------------------------------------
os.makedirs(OUT, exist_ok=True)

csv_path = os.path.join(OUT, 'tour_guide_page_list.csv')
with io.open(csv_path, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.DictWriter(f, fieldnames=['phase', 'layer', 'url', 'status', 'target', 'links_from'])
    w.writeheader()
    for r in sorted(rows, key=lambda x: (x['phase'], x['layer'], x['url'])):
        w.writerow({k: r[k] for k in w.fieldnames})

md = ['# Tour-guide page list', '',
      'Every city slug below is a city hub that already exists on the site. Every',
      'monument slug maps to an attraction page that already carries timings, entry',
      'tiers and coordinates, so each new page has real data behind it and a real page',
      'to link from.', '']

by_phase = {}
for r in rows:
    by_phase.setdefault(r['phase'], []).append(r)

PHASE_LABEL = {
    1: 'Phase 1 — the pages that can rank fastest',
    2: 'Phase 2 — the city surface and the matrix seed',
    3: 'Phase 3 — complete the matrix',
    4: 'Phase 4 — the translated build',
}

total = 0
for ph in sorted(by_phase):
    group = by_phase[ph]
    total += len(group)
    md += ['## %s — %d pages' % (PHASE_LABEL[ph], len(group)), '',
           '| URL | Layer | Status | Target search |', '|---|---|---|---|']
    for r in sorted(group, key=lambda x: (x['layer'], x['url'])):
        md.append('| `%s` | %s | %s | %s |' % (r['url'], r['layer'], r['status'], r['target']))
    md.append('')

counts = {}
for r in rows:
    counts[r['layer']] = counts.get(r['layer'], 0) + 1
md += ['## Totals by layer', '', '| Layer | Pages |', '|---|---|']
for k in sorted(counts, key=lambda x: -counts[x]):
    md.append('| %s | %d |' % (k, counts[k]))
md.append('| **Total** | **%d** |' % len(rows))
md += ['', '## Totals by status', '']
st = {}
for r in rows:
    st[r['status']] = st.get(r['status'], 0) + 1
md += ['| Status | Pages |', '|---|---|']
for k in sorted(st, key=lambda x: -st[x]):
    md.append('| %s | %d |' % (k, st[k]))
md.append('')

md_path = os.path.join(OUT, 'tour_guide_page_list.md')
io.open(md_path, 'w', encoding='utf-8', newline='').write('\n'.join(md))

print('total pages: %d' % len(rows))
for k in sorted(counts, key=lambda x: -counts[x]):
    print('   %-22s %3d' % (k, counts[k]))
print()
for k in sorted(st, key=lambda x: -st[x]):
    print('   %-10s %3d' % (k, st[k]))
print()
for ph in sorted(by_phase):
    print('   phase %d: %3d pages' % (ph, len(by_phase[ph])))
print()
print('written: ' + csv_path)
print('written: ' + md_path)
