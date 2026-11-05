"""Rank the search queries worth attacking, from the Search Console export.

A query is worth work only when the click is actually available. Three things
decide that: where we rank now, how much the query is shown, and whether
Google already answers it inside the results page. Distance and "how far"
questions are answered in the result, so a better position buys very little;
commercial queries have no answer box, so position is the whole game.

Writes a ranked target list to docs/week56/keyword-targets.json and prints
the headline tables.
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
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
            data = 'xl/' + target.lstrip('/').replace('xl/', '', 1)
            rows = []
            for row in ET.fromstring(z.read(data)).findall('s:sheetData/s:row', NS):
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


# Google answers these inside the result, so rank gains do not convert.
ANSWERED = re.compile(r'\b(distance|how far|km|kilometer|kilometre|time taken|how long|route map)\b', re.I)
# A click is genuinely on offer: the searcher wants a supplier.
COMMERCIAL = re.compile(r'\b(cab|taxi|hire|rent|rental|booking|book|fare|price|charges|cost|service|tempo|urbania|traveller|bus|package|tour operator|near me)\b', re.I)

book = sheets(source)
header, *rows = book['Queries']
idx = {name.strip().lower(): i for i, name in enumerate(header)}
queries = []
for r in rows:
    if len(r) < 4:
        continue
    q = r[idx.get('top queries', 0)]
    clicks, impr = num(r[idx.get('clicks', 1)]), num(r[idx.get('impressions', 2)])
    ctr, pos = num(r[idx.get('ctr', 3)]), num(r[idx.get('position', 4)])
    if not q or impr <= 0:
        continue
    ctr_pct = ctr * 100 if ctr <= 1 else ctr
    answered = bool(ANSWERED.search(q))
    queries.append(dict(query=q, clicks=clicks, impressions=impr, ctrPercent=round(ctr_pct, 3),
                        position=pos, answeredInSerp=answered, commercial=bool(COMMERCIAL.search(q)) and not answered))

# Observed CTR by position band, from this site's own data rather than a generic curve.
bands = {}
for q in queries:
    b = min(int(q['position']), 20)
    bands.setdefault(b, [0.0, 0.0])
    bands[b][0] += q['clicks']
    bands[b][1] += q['impressions']
curve = {b: (c / i * 100 if i else 0) for b, (c, i) in sorted(bands.items())}
top3 = sum(c for b, (c, i) in bands.items() if b <= 3) / max(1, sum(i for b, (c, i) in bands.items() if b <= 3)) * 100

for q in queries:
    # What this query would earn at position 3, using this site's own top-3 rate
    # for its class. Answered queries keep their measured rate; the box stays.
    if q['answeredInSerp']:
        achievable = max(q['ctrPercent'], curve.get(3, top3) * 0.15)
    elif q['commercial']:
        achievable = max(q['ctrPercent'], top3)
    else:
        achievable = max(q['ctrPercent'], top3 * 0.5)
    gain = q['impressions'] * (achievable - q['ctrPercent']) / 100
    q['achievableCtrPercent'] = round(achievable, 2)
    q['potentialExtraClicks'] = round(gain)
    q['winnable'] = 3 < q['position'] <= 20

total_clicks = sum(q['clicks'] for q in queries)
total_impr = sum(q['impressions'] for q in queries)
print(f"{len(queries)} exported queries: {total_clicks:,.0f} clicks, {total_impr:,.0f} impressions, "
      f"CTR {total_clicks / total_impr * 100:.2f}%, over 91 days")
print("\nThis site's own CTR by position (all exported queries):")
for b in sorted(curve):
    if bands[b][1] > 5000:
        print(f"  position {b:>2}: {curve[b]:5.2f}%  on {bands[b][1]:>10,.0f} impressions")

targets = sorted([q for q in queries if q['winnable'] and q['commercial']],
                 key=lambda q: -q['potentialExtraClicks'])
print(f"\n=== COMMERCIAL QUERIES RANKING 4-20: the clicks that are actually available ===")
print(f"{'query':<52}{'impr':>10}{'clicks':>8}{'CTR':>7}{'pos':>6}{'+clicks/qtr':>12}")
for q in targets[:30]:
    print(f"{q['query'][:50]:<52}{q['impressions']:>10,.0f}{q['clicks']:>8,.0f}"
          f"{q['ctrPercent']:>6.2f}%{q['position']:>6.1f}{q['potentialExtraClicks']:>12,.0f}")
print(f"\n{len(targets)} commercial queries at position 4-20 hold "
      f"{sum(q['potentialExtraClicks'] for q in targets):,.0f} extra clicks per quarter "
      f"({sum(q['potentialExtraClicks'] for q in targets) / 91:,.0f} a day) if moved into the top three.")

answered = [q for q in queries if q['answeredInSerp']]
print(f"\nFor contrast: {len(answered)} answered-in-result queries hold "
      f"{sum(q['impressions'] for q in answered):,.0f} impressions and only "
      f"{sum(q['potentialExtraClicks'] for q in answered):,.0f} recoverable clicks.")

near = sorted([q for q in queries if 3 < q['position'] <= 8 and q['commercial']], key=lambda q: -q['impressions'])
print(f"\n=== ALREADY CLOSE: commercial, position 4-8, one or two places from the top three ===")
for q in near[:15]:
    print(f"  {q['query'][:48]:<50}pos {q['position']:>4.1f}  {q['impressions']:>8,.0f} impr  {q['ctrPercent']:>5.2f}%  +{q['potentialExtraClicks']:,.0f}")

Path('docs/week56').mkdir(parents=True, exist_ok=True)
Path('docs/week56/keyword-targets.json').write_text(json.dumps(dict(
    source=source.name, queries=len(queries), ctrByPosition=curve, top3Ctr=round(top3, 3),
    commercialTargets=targets, nearMiss=near[:60], answeredInSerp=len(answered),
), indent=2), encoding='utf-8')
print(f"\nWritten: docs/week56/keyword-targets.json")
