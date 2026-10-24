"""
Week 54: is the line going up? Daily data from the export the user supplied.

WHY THE DAILY SHEET AND NOT TWO EXPORTS
---------------------------------------
A "last 3 months" export carries a Chart sheet with one row per day, so a
before-and-after comparison can be made inside the single file the user pointed
at. That is better than comparing two exports for this question anyway: two
exports cover overlapping windows, so a naive difference counts most of the
same days twice and reads as growth that is really just a shifted window.

WHAT IT CANNOT SHOW
-------------------
Nothing in this file reflects this week's work. The 265 driving guides, the
zero-figure fix, the answer-markup fix and the policy corrections were not
deployed when this export was taken. The value of running it now is that it
fixes the baseline precisely, so the next export can be compared against a
number rather than an impression.
"""
import re
import zipfile
import json
import os
from datetime import date, timedelta

PATH = r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-18.xlsx'

z = zipfile.ZipFile(PATH)
shared = []
if 'xl/sharedStrings.xml' in z.namelist():
    ss = z.read('xl/sharedStrings.xml').decode('utf-8', 'ignore')
    for si in re.findall(r'<si>(.*?)</si>', ss, re.S):
        shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S)))

wb = z.read('xl/workbook.xml').decode('utf-8', 'ignore')
rels = z.read('xl/_rels/workbook.xml.rels').decode('utf-8', 'ignore')
relmap = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
sheets = {m.group(1): 'xl/' + relmap[m.group(2)].lstrip('/')
          for m in re.finditer(r'<sheet[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', wb)}

CELL = re.compile(r'<c\s+r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)', re.S)
def colnum(letters):
    n = 0
    for ch in letters:
        n = n * 26 + (ord(ch) - 64)
    return n - 1

def rows(path):
    xml = z.read(path).decode('utf-8', 'ignore')
    out = []
    for r in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
        row = {}
        for ref, attrs, body in CELL.findall(r):
            body = body or ''
            t = (re.search(r't="([^"]+)"', attrs) or [None, ''])[1] if 't="' in attrs else ''
            v = (re.search(r'<v>(.*?)</v>', body, re.S) or [None, None])[1] if '<v>' in body else None
            if t == 'inlineStr' or '<is>' in body:
                row[colnum(ref)] = ''.join(re.findall(r'<t[^>]*>(.*?)</t>', body, re.S))
            elif t == 's' and v is not None:
                try: row[colnum(ref)] = shared[int(v)]
                except Exception: row[colnum(ref)] = ''
            elif v is not None:
                row[colnum(ref)] = v
        if row:
            out.append([row.get(i, '') for i in range(max(row) + 1)])
    return out

chart = rows(sheets['Chart'])
hdr = chart[0]
body = chart[1:]

def num(v, d=None):
    try: return float(str(v).replace(',', ''))
    except Exception: return d

# Excel serial date -> calendar date, or an already-formatted string
EPOCH = date(1899, 12, 30)
def parse_day(v):
    s = str(v).strip()
    m = re.match(r'^(\d{4})-(\d{2})-(\d{2})', s)
    if m:
        return date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    n = num(v)
    if n and 30000 < n < 80000:
        return EPOCH + timedelta(days=int(n))
    return None

days = []
for r in body:
    if len(r) < 5: continue
    d = parse_day(r[0])
    c, i, ctr, pos = num(r[1], 0), num(r[2], 0), num(r[3], 0), num(r[4], 0)
    if d is None or i is None: continue
    days.append({'date': d, 'clicks': c or 0, 'impr': i or 0, 'ctr': ctr or 0, 'pos': pos or 0})

days.sort(key=lambda x: x['date'])
print(f'daily rows: {len(days)}   {days[0]["date"]} to {days[-1]["date"]}')

def agg(rs, label):
    c = sum(r['clicks'] for r in rs)
    i = sum(r['impr'] for r in rs)
    ctr = 100 * c / max(i, 1)
    pos = sum(r['pos'] * r['impr'] for r in rs) / max(i, 1)
    n = max(len(rs), 1)
    return {'label': label, 'days': len(rs), 'clicks': c, 'impr': i, 'ctr': ctr,
            'pos': pos, 'cpd': c / n, 'ipd': i / n}

def show(a):
    print(f'  {a["label"]:<22} {a["days"]:>3}d  {a["clicks"]:>7,.0f} clicks  '
          f'{a["impr"]:>10,.0f} impr  {a["ctr"]:>5.2f}%  pos {a["pos"]:>4.1f}  '
          f'{a["cpd"]:>6.1f} clicks/day  {a["ipd"]:>8,.0f} impr/day')

n = len(days)
third = n // 3
first, mid, last = days[:third], days[third:2 * third], days[2 * third:]

print('\nTHE QUARTER IN THREE')
for part, name in ((first, 'first third'), (mid, 'middle third'), (last, 'last third')):
    show(agg(part, name))

print('\nFIRST 28 DAYS vs LAST 28 DAYS')
a, b = agg(days[:28], 'first 28 days'), agg(days[-28:], 'last 28 days')
show(a); show(b)
def delta(x, y, unit='', pct=True):
    d = y - x
    rel = (100 * d / x) if x else 0
    arrow = '+' if d >= 0 else ''
    return f'{arrow}{d:,.1f}{unit}' + (f'  ({arrow}{rel:.1f}%)' if pct and x else '')
print(f'\n  clicks per day   {a["cpd"]:>8.1f} -> {b["cpd"]:>8.1f}   {delta(a["cpd"], b["cpd"])}')
print(f'  impr per day     {a["ipd"]:>8,.0f} -> {b["ipd"]:>8,.0f}   {delta(a["ipd"], b["ipd"])}')
print(f'  click rate       {a["ctr"]:>8.2f}% -> {b["ctr"]:>8.2f}%   {delta(a["ctr"], b["ctr"], "pts", False)}')
print(f'  average position {a["pos"]:>8.1f}  -> {b["pos"]:>8.1f}    '
      f'{"better" if b["pos"] < a["pos"] else "worse"} by {abs(b["pos"]-a["pos"]):.1f}')

print('\nWEEK BY WEEK')
print(f'  {"week ending":<13} {"clicks":>7} {"impressions":>12} {"CTR":>7} {"pos":>6}')
weeks = [days[i:i + 7] for i in range(0, n - (n % 7), 7)]
for w in weeks:
    a = agg(w, '')
    print(f'  {w[-1]["date"].isoformat():<13} {a["clicks"]:>7,.0f} {a["impr"]:>12,.0f} '
          f'{a["ctr"]:>6.2f}% {a["pos"]:>6.1f}')

best = max(days, key=lambda d: d['clicks'])
worst = min(days, key=lambda d: d['clicks'])
print(f'\n  best day  {best["date"]}  {best["clicks"]:,.0f} clicks, {best["impr"]:,.0f} impr')
print(f'  worst day {worst["date"]}  {worst["clicks"]:,.0f} clicks, {worst["impr"]:,.0f} impr')

out = 'D:/Desktop/triveni_next/2.0/week54/measurement/gsc-trend.json'
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, 'w', encoding='utf-8') as fh:
    json.dump({
        'window': [days[0]['date'].isoformat(), days[-1]['date'].isoformat()],
        'thirds': [agg(first, 'first'), agg(mid, 'middle'), agg(last, 'last')],
        'first28': agg(days[:28], 'first28'),
        'last28': agg(days[-28:], 'last28'),
        'weeks': [{'ending': w[-1]['date'].isoformat(), **{k: v for k, v in agg(w, '').items() if k != 'label'}} for w in weeks],
        'daily': [{**d, 'date': d['date'].isoformat()} for d in days],
    }, fh, indent=1)
print(f'\nwritten: {out}')
