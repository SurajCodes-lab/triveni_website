"""The toll family is the best measured opportunity on this site.

57 pages hold 429,998 impressions a quarter at an average position of 5.43 and
a 1.46% click rate. The toll queries that already reach the top three convert
at 5.44%, so the ceiling is measured from this site's own behaviour rather than
estimated from a generic curve.

This finds which toll queries sit just outside the top three, how much each is
worth, and which corridor serves them, so the work goes to named pages instead
of to the family in general.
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
TOLL = re.compile(r'\btoll|fastag\b', re.I)
queries = []
for r in rows:
    if len(r) < 4:
        continue
    q = r[idx.get('top queries', 0)]
    impr = num(r[idx.get('impressions', 2)])
    if not q or impr <= 0 or not TOLL.search(q):
        continue
    ctr = num(r[idx.get('ctr', 3)])
    queries.append(dict(query=q, clicks=num(r[idx.get('clicks', 1)]), impressions=impr,
                        ctrPercent=round(ctr * 100 if ctr <= 1 else ctr, 3), position=num(r[idx.get('position', 4)])))

top3 = [q for q in queries if q['position'] <= 3.5]
rate3 = sum(q['clicks'] for q in top3) / max(1, sum(q['impressions'] for q in top3)) * 100
print(f"{len(queries)} toll queries in the export: {sum(q['clicks'] for q in queries):,.0f} clicks on "
      f"{sum(q['impressions'] for q in queries):,.0f} impressions")
print(f"of those, {len(top3)} already rank top three and convert at {rate3:.2f}%\n")

# Which corridor each query is about, so the work lands on a named page.
known = set(json.loads(Path('src/generated/known-routes.json').read_text(encoding='utf-8')))
cities = sorted({c for u in known if u.startswith('/toll-cost/') for c in u.split('/')[2].split('-to-')}, key=len, reverse=True)


def corridor(q):
    text = q.lower().replace(' to ', '-to-')
    found = [c for c in cities if re.search(r'\b' + re.escape(c.replace('-', '[ -]')) + r'\b', text)]
    if len(found) >= 2:
        for a in found:
            for b in found:
                if a != b and f'/toll-cost/{a}-to-{b}' in known:
                    return f'/toll-cost/{a}-to-{b}'
    return None


near = [q for q in queries if 3.5 < q['position'] <= 12]
for q in near:
    q['page'] = corridor(q['query'])
    q['potentialExtraClicks'] = round(q['impressions'] * max(0, rate3 - q['ctrPercent']) / 100)
near.sort(key=lambda q: -q['potentialExtraClicks'])

print('=== TOLL QUERIES JUST OUTSIDE THE TOP THREE ===')
print(f"{'query':<46}{'impr':>8}{'CTR':>7}{'pos':>6}{'+clicks':>9}  page")
for q in near[:25]:
    print(f"{q['query'][:44]:<46}{q['impressions']:>8,.0f}{q['ctrPercent']:>6.2f}%{q['position']:>6.1f}"
          f"{q['potentialExtraClicks']:>9,.0f}  {q['page'] or '(no matching page)'}")

total = sum(q['potentialExtraClicks'] for q in near)
print(f"\n{len(near)} toll queries at position 3.5-12 are worth {total:,.0f} clicks a quarter "
      f"({total / 91:.0f} a day) at the {rate3:.2f}% rate this site already achieves on toll queries it ranks top three for.")

pages = {}
for q in near:
    if q['page']:
        pages.setdefault(q['page'], {'queries': 0, 'impressions': 0.0, 'gain': 0})
        pages[q['page']]['queries'] += 1
        pages[q['page']]['impressions'] += q['impressions']
        pages[q['page']]['gain'] += q['potentialExtraClicks']
ranked = sorted(pages.items(), key=lambda kv: -kv[1]['gain'])
print('\n=== PAGES TO WORK ON, most valuable first ===')
for url, v in ranked[:20]:
    print(f"  {v['gain']:>5,.0f} clicks/qtr   {v['queries']:>2} queries  {v['impressions']:>9,.0f} impr   https://www.trivenicabs.in{url}")
unmatched = sum(q['potentialExtraClicks'] for q in near if not q['page'])
print(f"\n{unmatched:,.0f} clicks/qtr sit on toll queries with no matching corridor page.")

Path('docs/week56').mkdir(parents=True, exist_ok=True)
Path('docs/week56/toll-opportunity.json').write_text(json.dumps(dict(
    source=source.name, top3Rate=round(rate3, 3), nearMiss=near, pages=[dict(url=u, **v) for u, v in ranked],
), indent=2), encoding='utf-8')
print('Written: docs/week56/toll-opportunity.json')
