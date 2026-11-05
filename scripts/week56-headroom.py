"""Two questions the family-level numbers cannot answer.

One: the site's click rate at positions 1 to 3 is 12.5%, 2.0% and 1.8%. The
second and third of those are roughly a seventh of what those positions
normally earn, so something about the queries we win, or the listings we show
on them, is wrong. This prints what those queries actually are.

Two: the head terms of the Indian cab market. Search Console only reports a
query once the site has been shown for it, so a head term that is absent from
the export is one the site has effectively no presence on. This checks a list
of them and reports presence, position and impressions.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from importlib import import_module
kt = import_module('week56-keyword-targets'.replace('-', '_')) if False else None

import zipfile
import xml.etree.ElementTree as ET

NS = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
source = Path(sys.argv[1] if len(sys.argv) > 1 else r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-30.xlsx')


def sheets(path):
    with zipfile.ZipFile(path) as z:
        strings = []
        if 'xl/sharedStrings.xml' in z.namelist():
            for item in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si', NS):
                strings.append(''.join(t.text or '' for t in item.iter(f'{{{NS["s"]}}}t')))
        rels = {r.attrib['Id']: r.attrib['Target'] for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
        out = {}
        for sheet in ET.fromstring(z.read('xl/workbook.xml')).findall('s:sheets/s:sheet', NS):
            target = rels[sheet.attrib[f'{{http://schemas.openxmlformats.org/officeDocument/2006/relationships}}id']]
            rows = []
            for row in ET.fromstring(z.read('xl/' + target.lstrip('/').replace('xl/', '', 1))).findall('s:sheetData/s:row', NS):
                cells = []
                for c in row.findall('s:c', NS):
                    v = c.find('s:v', NS)
                    text = '' if v is None else v.text
                    if c.attrib.get('t') == 's' and text is not None:
                        text = strings[int(text)]
                    cells.append(text or '')
                rows.append(cells)
            out[sheet.attrib['name']] = rows
        return out


def num(v):
    try:
        return float(str(v).replace('%', '').replace(',', ''))
    except (TypeError, ValueError):
        return 0.0


book = sheets(source)
header, *rows = book['Queries']
idx = {n.strip().lower(): i for i, n in enumerate(header)}
queries = []
for r in rows:
    if len(r) < 4:
        continue
    q = r[idx.get('top queries', 0)]
    impr = num(r[idx.get('impressions', 2)])
    if not q or impr <= 0:
        continue
    ctr = num(r[idx.get('ctr', 3)])
    queries.append(dict(query=q, clicks=num(r[idx.get('clicks', 1)]), impressions=impr,
                        ctrPercent=round(ctr * 100 if ctr <= 1 else ctr, 3), position=num(r[idx.get('position', 4)])))

print('=== WHAT WE ACTUALLY RANK TOP-3 FOR, and what it earns ===')
top3 = sorted([q for q in queries if q['position'] <= 3.5], key=lambda q: -q['impressions'])
print(f"{len(top3)} queries at position 1-3.5, {sum(q['impressions'] for q in top3):,.0f} impressions, "
      f"{sum(q['clicks'] for q in top3):,.0f} clicks, "
      f"{sum(q['clicks'] for q in top3) / max(1, sum(q['impressions'] for q in top3)) * 100:.2f}% CTR")
print(f"{'query':<54}{'impr':>9}{'clicks':>8}{'CTR':>8}{'pos':>6}")
for q in top3[:25]:
    print(f"{q['query'][:52]:<54}{q['impressions']:>9,.0f}{q['clicks']:>8,.0f}{q['ctrPercent']:>7.2f}%{q['position']:>6.1f}")

brand = [q for q in top3 if re.search(r'triveni', q['query'], re.I)]
print(f"\n  of those, {len(brand)} are brand searches: {sum(q['clicks'] for q in brand):,.0f} clicks "
      f"on {sum(q['impressions'] for q in brand):,.0f} impressions")

# National head terms for this market. Presence here is measured, not assumed:
# Search Console lists a query only once the site has been shown for it.
HEAD = [
    'cab booking', 'taxi booking', 'cab service', 'taxi service', 'book a cab', 'online cab booking',
    'outstation cabs', 'outstation taxi', 'one way cab', 'one way taxi', 'round trip cab',
    'car rental', 'car on rent', 'rent a car', 'car hire', 'self drive car',
    'tempo traveller', 'tempo traveller on rent', 'force urbania', 'minibus on rent',
    'airport taxi', 'airport cab', 'railway station taxi', 'local taxi', 'taxi near me', 'cab near me',
    'intercity cab', 'cab fare', 'taxi fare', 'cab price', 'taxi price', 'car rental price',
    'delhi to agra cab', 'delhi to jaipur cab', 'delhi to manali cab', 'delhi to shimla cab',
    'chardham yatra package', 'char dham yatra', 'tour package', 'holiday package',
    'wedding car rental', 'corporate cab service', 'employee transportation',
]
print('\n=== NATIONAL HEAD TERMS: do we appear at all? ===')
present, absent = [], []
for term in HEAD:
    exact = [q for q in queries if q['query'].strip().lower() == term]
    contains = [q for q in queries if term in q['query'].strip().lower()]
    if exact:
        q = exact[0]
        present.append((term, q, 'exact'))
    elif contains:
        best = max(contains, key=lambda q: q['impressions'])
        present.append((term, best, f'variant x{len(contains)}'))
    else:
        absent.append(term)
print(f"{'head term':<30}{'match':<14}{'impr':>9}{'clicks':>8}{'pos':>7}")
for term, q, kind in sorted(present, key=lambda t: -t[1]['impressions']):
    print(f"{term:<30}{kind:<14}{q['impressions']:>9,.0f}{q['clicks']:>8,.0f}{q['position']:>7.1f}")
print(f"\nNo impressions at all ({len(absent)} of {len(HEAD)}): {', '.join(absent)}")

Path('docs/week56').mkdir(parents=True, exist_ok=True)
Path('docs/week56/headroom.json').write_text(json.dumps(dict(
    source=source.name,
    top3=[q for q in top3],
    headTermsPresent=[dict(term=t, match=k, **q) for t, q, k in present],
    headTermsAbsent=absent,
), indent=2), encoding='utf-8')
print('\nWritten: docs/week56/headroom.json')
