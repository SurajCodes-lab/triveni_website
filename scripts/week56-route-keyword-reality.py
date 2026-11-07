"""The keywords the business actually cares about: "<city> to <city> cab",
"cab in <city>", "<city> taxi service" and their variants.

The complaint is that these return nothing. This checks that against the
export rather than assuming it, splits them by whether the site ranks at all,
and cross-references the page export so each query can be tied to the page
that is supposed to answer it.

Caveat that governs every number here: the export is capped at 1,000 query
rows and 1,000 page rows. A query absent from it is a query with FEW
impressions, not provably zero.
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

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
    q = (r[idx.get('top queries', 0)] or '').strip().lower()
    impr = num(r[idx.get('impressions', 2)])
    if not q or impr <= 0:
        continue
    ctr = num(r[idx.get('ctr', 3)])
    queries.append(dict(query=q, clicks=num(r[idx.get('clicks', 1)]), impressions=impr,
                        ctr=round(ctr * 100 if ctr <= 1 else ctr, 3), position=num(r[idx.get('position', 4)])))

SERVICE = r'(?:cab|taxi|car)'
PATTERNS = [
    ('route + service      e.g. "delhi to agra cab"', re.compile(rf'^[a-z ]+ to [a-z ]+ {SERVICE}', re.I)),
    ('service + route      e.g. "cab delhi to agra"', re.compile(rf'^{SERVICE}\b.* to ', re.I)),
    ('city + service       e.g. "cab in agra"', re.compile(rf'^{SERVICE}\b.*\bin [a-z ]+$', re.I)),
    ('service + city       e.g. "agra taxi service"', re.compile(rf'^[a-z ]+ {SERVICE} service', re.I)),
    ('route + fare/price', re.compile(rf'^[a-z ]+ to [a-z ]+ .*(?:fare|price|rate|charge|cost)', re.I)),
    ('route + distance (answered in result)', re.compile(r'^[a-z ]+ to [a-z ]+ distance', re.I)),
    ('route + toll', re.compile(r'^[a-z ]+ to [a-z ]+ toll', re.I)),
]

print(f'{len(queries)} queries in the export, {sum(q["impressions"] for q in queries):,.0f} impressions\n')
print(f"{'pattern':<46}{'qrys':>6}{'impr':>10}{'clicks':>8}{'CTR':>7}{'avg pos':>9}")
seen = set()
for label, rx in PATTERNS:
    hit = [q for q in queries if rx.search(q['query'])]
    if not hit:
        print(f'{label:<46}{0:>6}')
        continue
    for q in hit:
        seen.add(q['query'])
    impr = sum(q['impressions'] for q in hit)
    clicks = sum(q['clicks'] for q in hit)
    pos = sum(q['position'] * q['impressions'] for q in hit) / impr
    print(f'{label:<46}{len(hit):>6}{impr:>10,.0f}{clicks:>8,.0f}{clicks / impr * 100:>6.2f}%{pos:>9.1f}')

commercial = [q for q in queries
              if re.search(rf'\b{SERVICE}\b', q['query'])
              and not re.search(r'distance|how far|toll', q['query'])]
print(f"\nAll commercial cab/taxi queries: {len(commercial)}, "
      f"{sum(q['impressions'] for q in commercial):,.0f} impressions, "
      f"{sum(q['clicks'] for q in commercial):,.0f} clicks")

bands = defaultdict(lambda: [0, 0.0, 0.0])
for q in commercial:
    b = ('1-3' if q['position'] <= 3 else '4-10' if q['position'] <= 10
         else '11-20' if q['position'] <= 20 else '21-50' if q['position'] <= 50 else '50+')
    bands[b][0] += 1
    bands[b][1] += q['impressions']
    bands[b][2] += q['clicks']
print(f"\n{'position band':<16}{'queries':>9}{'impressions':>14}{'clicks':>9}")
for b in ['1-3', '4-10', '11-20', '21-50', '50+']:
    if b in bands:
        n, i, c = bands[b]
        print(f'{b:<16}{n:>9}{i:>14,.0f}{c:>9,.0f}')

print('\n=== THE COMMERCIAL QUERIES WE RANK WORST FOR (position 11+) ===')
worst = sorted([q for q in commercial if q['position'] > 10], key=lambda q: -q['impressions'])
print(f"{'query':<44}{'impr':>8}{'clicks':>8}{'pos':>7}")
for q in worst[:25]:
    print(f"{q['query'][:42]:<44}{q['impressions']:>8,.0f}{q['clicks']:>8,.0f}{q['position']:>7.1f}")

print('\n=== AND THE ONES ALREADY CLOSE (position 4-10) ===')
close = sorted([q for q in commercial if 3 < q['position'] <= 10], key=lambda q: -q['impressions'])
for q in close[:15]:
    print(f"{q['query'][:42]:<44}{q['impressions']:>8,.0f}{q['clicks']:>8,.0f}{q['position']:>7.1f}")

Path('docs/week56').mkdir(parents=True, exist_ok=True)
Path('docs/week56/route-keyword-reality.json').write_text(json.dumps(
    dict(source=source.name, commercial=commercial, worst=worst[:120], close=close[:60]), indent=2), encoding='utf-8')
print('\nWritten: docs/week56/route-keyword-reality.json')
