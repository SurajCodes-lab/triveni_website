"""
Week 54: where the first-page clicks actually are, from the Search Console export.

WHAT THIS ANSWERS
-----------------
The site averages position 8.5 on 6.53 million impressions at a 0.60% click
rate. Two different problems hide inside those three numbers and they need
different work, so the first job is to separate them:

  * STRIKING DISTANCE — a query ranking 4 to 10 with real impressions. It is
    already on page one. Moving it up two or three places converts directly,
    because the demand is proven and the position is the only thing in the way.

  * ANSWERED IN THE RESULTS PAGE — a query where Google shows the answer, so
    the click never happens whatever position we hold. A distance query is the
    clearest case: somebody who types "delhi to agra distance" reads the
    kilometre figure above the results and stops. We rank seventh on 110,299
    impressions of it and take 125 clicks. Rewording that listing has already
    been tested across a million impressions and made no difference.

Separating them matters because the second group is most of the impressions and
none of the opportunity, and it is what drags the site average down. A plan
built on the site average will aim at the wrong half.

WHAT COUNTS AS AN OPPORTUNITY HERE
----------------------------------
A query is scored on what a realistic position gain is worth, using a published
CTR-by-position curve rather than a guess about our own pages. The gain is
capped at moving to position 3 — not position 1, which would flatter every
number in the output.

Queries matching the answered-in-SERP shapes are reported separately and never
counted as opportunity, however large their impressions.
"""
import json
import re
import sys
from collections import defaultdict

sys.path.insert(0, 'scripts/tmp')

PATH = r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-18.xlsx'

# Organic CTR by position. Mid-range published figures for informational and
# commercial intent mixed; used only to rank opportunities against each other,
# so the absolute values matter far less than their ratios.
CURVE = {1: 0.274, 2: 0.152, 3: 0.110, 4: 0.080, 5: 0.061, 6: 0.048,
         7: 0.039, 8: 0.032, 9: 0.028, 10: 0.025}
def curve(pos):
    p = int(round(pos))
    if p < 1: p = 1
    if p > 10: return 0.025 * (0.72 ** (p - 10))
    return CURVE[p]

# Query shapes Google answers above the results. Not a judgement about intent —
# these are the families already measured at 0.02-0.17% regardless of wording.
ANSWERED = re.compile(
    r'\b(distance|how far|km from|kilometer|kilometre|how many km|'
    r'time from|how long.*(take|drive)|route map)\b', re.I)

# Shapes where the searcher wants a supplier, which is what we are.
COMMERCIAL = re.compile(
    r'\b(cab|taxi|car|hire|rent|rental|book|booking|fare|price|cost|charges|'
    r'tempo|traveller|traveler|bus|coach|package|tour|service|driver|'
    r'chauffeur|one way|oneway|round trip|airport|station)\b', re.I)


def load():
    import zipfile
    z = zipfile.ZipFile(PATH)
    shared = []
    if 'xl/sharedStrings.xml' in z.namelist():
        ss = z.read('xl/sharedStrings.xml').decode('utf-8', 'ignore')
        for si in re.findall(r'<si>(.*?)</si>', ss, re.S):
            shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S)))

    def unesc(s):
        return (s.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')
                 .replace('&quot;', '"').replace('&#39;', "'").replace('&apos;', "'"))

    wb = z.read('xl/workbook.xml').decode('utf-8', 'ignore')
    rels = z.read('xl/_rels/workbook.xml.rels').decode('utf-8', 'ignore')
    relmap = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
    sheets = [(m.group(1), 'xl/' + relmap[m.group(2)].lstrip('/'))
              for m in re.finditer(r'<sheet[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', wb)]
    CELL = re.compile(r'<c\s+r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)', re.S)

    def colnum(letters):
        n = 0
        for ch in letters:
            n = n * 26 + (ord(ch) - 64)
        return n - 1

    out = {}
    for name, path in sheets:
        xml = z.read(path).decode('utf-8', 'ignore')
        rows = []
        for r in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
            row = {}
            for ref, attrs, body in CELL.findall(r):
                body = body or ''
                t = (re.search(r't="([^"]+)"', attrs) or [None, ''])[1] if 't="' in attrs else ''
                v = (re.search(r'<v>(.*?)</v>', body, re.S) or [None, None])[1] if '<v>' in body else None
                if t == 'inlineStr' or '<is>' in body:
                    row[colnum(ref)] = unesc(''.join(re.findall(r'<t[^>]*>(.*?)</t>', body, re.S)))
                elif t == 's' and v is not None:
                    try: row[colnum(ref)] = unesc(shared[int(v)])
                    except Exception: row[colnum(ref)] = ''
                elif v is not None:
                    row[colnum(ref)] = v
            if row:
                rows.append([row.get(i, '') for i in range(max(row) + 1)])
        out[name] = rows
    return out


def num(v, d=0.0):
    try: return float(str(v).replace(',', ''))
    except Exception: return d


data = load()

def table(name):
    rows = data.get(name, [])
    if not rows: return []
    out = []
    for r in rows[1:]:
        if len(r) < 5 or not str(r[0]).strip(): continue
        out.append({'label': str(r[0]).strip(), 'clicks': num(r[1]),
                    'impr': num(r[2]), 'ctr': num(r[3]), 'pos': num(r[4])})
    return out

queries = table('Queries')
pages = table('Pages')
devices = table('Devices')
appearance = table('Search appearance')

tot_c = sum(q['clicks'] for q in queries)
tot_i = sum(q['impr'] for q in queries)
print(f'export: {len(queries)} queries, {len(pages)} pages')
print(f'  in the top-1000 queries: {tot_c:,.0f} clicks on {tot_i:,.0f} impressions '
      f'({100*tot_c/max(tot_i,1):.2f}%)\n')

# ── 1. how the impressions split ───────────────────────────────────────────
ans = [q for q in queries if ANSWERED.search(q['label'])]
rest = [q for q in queries if not ANSWERED.search(q['label'])]
def agg(rows):
    c = sum(r['clicks'] for r in rows); i = sum(r['impr'] for r in rows)
    p = sum(r['pos'] * r['impr'] for r in rows) / max(i, 1)
    return len(rows), c, i, (100 * c / max(i, 1)), p
print('WHERE THE IMPRESSIONS GO')
print(f'  {"queries":>8} {"clicks":>9} {"impressions":>13} {"CTR":>7} {"avg pos":>8}')
for name, rows in (('answered in the SERP', ans), ('everything else', rest)):
    n, c, i, ctr, p = agg(rows)
    print(f'  {n:>8} {c:>9,.0f} {i:>13,.0f} {ctr:>6.2f}% {p:>8.1f}   {name}')
share = 100 * sum(r["impr"] for r in ans) / max(tot_i, 1)
print(f'\n  {share:.0f}% of impressions sit on queries whose answer is in the results page.')
print(f'  They return {100*sum(r["clicks"] for r in ans)/max(sum(r["impr"] for r in ans),1):.2f}% '
      f'and no amount of rewriting moves that — it has been tested.\n')

# ── 2. striking distance ───────────────────────────────────────────────────
STRIKE_MIN, STRIKE_MAX = 3.5, 20.0
strike = []
for q in rest:
    if not (STRIKE_MIN <= q['pos'] <= STRIKE_MAX): continue
    if q['impr'] < 200: continue
    target = max(3.0, q['pos'] - 3)
    gain = (curve(target) - curve(q['pos'])) * q['impr']
    if gain <= 0: continue
    strike.append({**q, 'target': target, 'gain': gain,
                   'commercial': bool(COMMERCIAL.search(q['label']))})
strike.sort(key=lambda x: -x['gain'])

print('STRIKING DISTANCE — on page one or just off it, demand already proven')
print(f'  {len(strike)} queries qualify (position {STRIKE_MIN}-{STRIKE_MAX}, 200+ impressions)')
print(f'  modelled gain if each moves up three places: '
      f'{sum(s["gain"] for s in strike):,.0f} clicks a quarter')
com = [s for s in strike if s['commercial']]
print(f'  of those, {len(com)} are commercial-intent, worth {sum(s["gain"] for s in com):,.0f}\n')
print(f'  {"pos":>5} {"impr":>9} {"clicks":>7} {"CTR":>7} {"gain":>7}  query')
for s in strike[:25]:
    print(f'  {s["pos"]:>5.1f} {s["impr"]:>9,.0f} {s["clicks"]:>7,.0f} '
          f'{100*s["ctr"]:>6.2f}% {s["gain"]:>7,.0f}  {s["label"][:58]}')

# ── 3. page one, bottom half ───────────────────────────────────────────────
p1 = [q for q in rest if 1 <= q['pos'] <= 10]
p1top = [q for q in p1 if q['pos'] <= 3]
p1bot = [q for q in p1 if q['pos'] > 3]
print('\nPAGE ONE, SPLIT')
for name, rows in (('positions 1-3', p1top), ('positions 4-10', p1bot),
                   ('page 2 and beyond', [q for q in rest if q['pos'] > 10])):
    n, c, i, ctr, p = agg(rows)
    print(f'  {n:>8} queries {c:>8,.0f} clicks {i:>12,.0f} impr {ctr:>6.2f}% CTR  {name}')

# ── 4. high impressions, no clicks ─────────────────────────────────────────
zero = [q for q in rest if q['clicks'] == 0 and q['impr'] >= 500]
zero.sort(key=lambda x: -x['impr'])
print(f'\nIMPRESSIONS WITHOUT A SINGLE CLICK ({len(zero)} queries over 500 impressions)')
for q in zero[:12]:
    print(f'  {q["pos"]:>5.1f} {q["impr"]:>9,.0f}  {q["label"][:62]}')

# ── 5. pages: which shapes convert ─────────────────────────────────────────
FAM = [
    (r'/places-to-visit-near-', 'Near-city list'),
    (r'/weekend-getaways-', 'Weekend list'),
    (r'/toll-cost/', 'Toll guide'),
    (r'/trip-cost/', 'Trip cost'),
    (r'/distance/', 'Distance'),
    (r'/travel-by-car/', 'Driving guide'),
    (r'/one-way-cab/', 'One-way cab'),
    (r'/round-trip/', 'Round trip'),
    (r'/tempo-traveller/', 'Tempo traveller'),
    (r'/bus-routes/', 'Bus route'),
    (r'/blog/', 'Guide / blog'),
    (r'/sightseeing/', 'Sightseeing'),
    (r'/airport-service/', 'Airport'),
    (r'station-taxi', 'Station taxi'),
    (r'/cab-service/', 'Cab service city'),
    (r'/wedding', 'Wedding'),
    (r'/corporate', 'Corporate'),
]
def fam(url):
    for pat, name in FAM:
        if re.search(pat, url): return name
    return 'Other / root'

byfam = defaultdict(lambda: {'pages': 0, 'clicks': 0.0, 'impr': 0.0, 'poswt': 0.0})
for p in pages:
    e = byfam[fam(p['label'])]
    e['pages'] += 1; e['clicks'] += p['clicks']; e['impr'] += p['impr']
    e['poswt'] += p['pos'] * p['impr']
print('\nPAGE FAMILIES IN THE TOP 1000 PAGES — ranked by click rate')
print(f'  {"pages":>6} {"clicks":>8} {"impressions":>12} {"CTR":>7} {"pos":>6}  family')
for name, e in sorted(byfam.items(), key=lambda kv: -(kv[1]['clicks'] / max(kv[1]['impr'], 1))):
    ctr = 100 * e['clicks'] / max(e['impr'], 1)
    pos = e['poswt'] / max(e['impr'], 1)
    print(f'  {e["pages"]:>6} {e["clicks"]:>8,.0f} {e["impr"]:>12,.0f} {ctr:>6.2f}% {pos:>6.1f}  {name}')

# ── 6. devices and appearance ──────────────────────────────────────────────
if devices:
    print('\nDEVICES')
    for d in devices:
        print(f'  {d["label"][:12]:<12} {d["clicks"]:>8,.0f} clicks {d["impr"]:>12,.0f} impr '
              f'{100*d["ctr"]:>6.2f}% CTR  pos {d["pos"]:.1f}')
if appearance:
    print('\nSEARCH APPEARANCE')
    for a in appearance:
        print(f'  {a["label"][:26]:<26} {a["clicks"]:>7,.0f} clicks {a["impr"]:>11,.0f} impr '
              f'{100*a["ctr"]:>6.2f}% CTR  pos {a["pos"]:.1f}')

out = 'D:/Desktop/triveni_next/2.0/week54/measurement/gsc-opportunity.json'
import os
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, 'w', encoding='utf-8') as fh:
    json.dump({
        'totals': {'clicks': tot_c, 'impressions': tot_i},
        'answeredShare': share,
        'strikingDistance': strike[:200],
        'zeroClick': zero[:100],
        'byFamily': {k: v for k, v in byfam.items()},
        'devices': devices, 'appearance': appearance,
    }, fh, indent=1)
print(f'\nwritten: {out}')
