"""
Week 55: what the guide-booking pages actually earn in search today.

WHY
---
The brief is to rank for "Delhi tour guide", "Taj Mahal private guide",
"Jaipur sightseeing guide" and the Golden Triangle equivalents. Before planning
anything, two facts have to come off the real export rather than off intuition:

  1. Do any guide-intent QUERIES already reach the site, and at what position?
  2. Do the 82 /tours-with-guide/ PAGES get impressions at all?

The existing week54 extract cannot answer either. Its query pool is the top 200
only, and its page classifier has no pattern for /tours-with-guide/, so those
pages fall into a 411-page "Other / root" bucket and cannot be separated.

This reads the same workbook the user supplied and reports guide rows only.
Reads nothing else; writes a JSON next to the other measurements.
"""
import io
import json
import os
import re
import sys
import zipfile
from collections import defaultdict

SRC = r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-18.xlsx'
OUT = r'D:\Desktop\triveni_next\2.0\week55\measurement\guide-demand.json'


def sheets(path):
    """Minimal xlsx reader: shared strings + each sheet as rows of strings."""
    z = zipfile.ZipFile(path)
    shared = []
    if 'xl/sharedStrings.xml' in z.namelist():
        xml = z.read('xl/sharedStrings.xml').decode('utf-8', 'replace')
        for si in re.findall(r'<si>(.*?)</si>', xml, re.S):
            shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S)))
    wb = z.read('xl/workbook.xml').decode('utf-8', 'replace')
    rels = z.read('xl/_rels/workbook.xml.rels').decode('utf-8', 'replace')
    relmap = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
    out = {}
    for m in re.finditer(r'<sheet[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', wb):
        name, rid = m.group(1), m.group(2)
        target = relmap.get(rid, '')
        path_in = 'xl/' + target.lstrip('/')
        if path_in not in z.namelist():
            continue
        xml = z.read(path_in).decode('utf-8', 'replace')
        rows = []
        # The cell tag's attributes come in arbitrary order (`r="A1" t="s" s="0"`),
        # so the type is read from the captured attribute string rather than
        # from a fixed position. Getting this wrong returns a shared-string
        # INDEX as if it were a number - the first version of this script read
        # the header row as ['97','1','2','3','4'] and then reported zero
        # matching rows, which looked like a finding and was a parser bug.
        for row in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
            cells = []
            for c in re.finditer(r'<c\b([^>]*)>(.*?)</c>', row, re.S):
                attrs, body = c.group(1), c.group(2)
                tm = re.search(r'\bt="([^"]+)"', attrs)
                t = tm.group(1) if tm else None
                inline = re.search(r'<is>.*?<t[^>]*>(.*?)</t>', body, re.S)
                vm = re.search(r'<v>(.*?)</v>', body, re.S)
                if inline:
                    cells.append(inline.group(1))
                elif vm is None:
                    cells.append('')
                elif t == 's':
                    v = vm.group(1)
                    cells.append(shared[int(v)] if v.isdigit() and int(v) < len(shared) else '')
                else:
                    cells.append(vm.group(1))
            rows.append(cells)
        out[name] = rows
    return out


def num(x):
    s = str(x).replace('%', '').replace(',', '').strip()
    try:
        return float(s)
    except ValueError:
        return 0.0


if not os.path.exists(SRC):
    print('export not found: ' + SRC)
    sys.exit(1)

tabs = sheets(SRC)
print('sheets in the workbook: ' + ', '.join(tabs.keys()))
print()

# Guide intent. Deliberately broad on the query side and narrow on the URL side.
Q_GUIDE = re.compile(r'\bguide|\bguid|tour\s*guide|private\s+tour|sightseeing\s+tour', re.I)
LANGS = ['english', 'japanese', 'spanish', 'french', 'german', 'italian',
         'portuguese', 'russian', 'hindi', 'chinese', 'korean', 'arabic']
U_GUIDE = re.compile(r'/tours-with-guide|/tour-guide|with-guide|speaking-guide', re.I)
CITIES = ['delhi', 'agra', 'jaipur']

result = {'queries': [], 'pages': [], 'byCity': {}, 'byLang': {}, 'totals': {}}

# ---- queries -------------------------------------------------------------
qt = None
for name in tabs:
    if re.search(r'quer', name, re.I):
        qt = name
        break
if qt:
    rows = tabs[qt]
    hdr = [h.lower() for h in rows[0]] if rows else []
    print('"%s" tab: %d data rows, header %s' % (qt, max(0, len(rows) - 1), hdr[:5]))
    gi = defaultdict(lambda: {'impr': 0.0, 'clicks': 0.0, 'pos': [], 'n': 0})
    for r in rows[1:]:
        if not r or not r[0]:
            continue
        q = r[0]
        if not Q_GUIDE.search(q):
            continue
        clicks = num(r[1]) if len(r) > 1 else 0
        impr = num(r[2]) if len(r) > 2 else 0
        pos = num(r[4]) if len(r) > 4 else 0
        result['queries'].append({'query': q, 'clicks': clicks, 'impr': impr, 'pos': pos})
        for c in CITIES:
            if c in q.lower():
                e = gi[c]
                e['impr'] += impr
                e['clicks'] += clicks
                e['n'] += 1
                if pos:
                    e['pos'].append(pos)
    result['byCity'] = {
        c: {'queries': v['n'], 'impr': v['impr'], 'clicks': v['clicks'],
            'avgPos': round(sum(v['pos']) / len(v['pos']), 1) if v['pos'] else None}
        for c, v in gi.items()
    }

# ---- pages ---------------------------------------------------------------
pt = None
for name in tabs:
    if re.search(r'page', name, re.I):
        pt = name
        break
if pt:
    rows = tabs[pt]
    print('"%s" tab: %d data rows' % (pt, max(0, len(rows) - 1)))
    for r in rows[1:]:
        if not r or not r[0]:
            continue
        u = r[0]
        if not U_GUIDE.search(u):
            continue
        clicks = num(r[1]) if len(r) > 1 else 0
        impr = num(r[2]) if len(r) > 2 else 0
        pos = num(r[4]) if len(r) > 4 else 0
        result['pages'].append({'url': u, 'clicks': clicks, 'impr': impr, 'pos': pos})
        for lg in LANGS:
            if lg in u.lower():
                e = result['byLang'].setdefault(lg, {'pages': 0, 'impr': 0.0, 'clicks': 0.0})
                e['pages'] += 1
                e['impr'] += impr
                e['clicks'] += clicks

result['queries'].sort(key=lambda x: -x['impr'])
result['pages'].sort(key=lambda x: -x['impr'])
result['totals'] = {
    'guideQueries': len(result['queries']),
    'guideQueryImpr': sum(q['impr'] for q in result['queries']),
    'guideQueryClicks': sum(q['clicks'] for q in result['queries']),
    'guidePagesInExport': len(result['pages']),
    'guidePageImpr': sum(p['impr'] for p in result['pages']),
    'guidePageClicks': sum(p['clicks'] for p in result['pages']),
}

print()
print('GUIDE-INTENT QUERIES')
print('  rows matching: %d' % result['totals']['guideQueries'])
print('  impressions  : %s' % format(int(result['totals']['guideQueryImpr']), ','))
print('  clicks       : %s' % format(int(result['totals']['guideQueryClicks']), ','))
if result['queries']:
    print()
    print('  %-52s %8s %7s %6s' % ('query', 'impr', 'clicks', 'pos'))
    for q in result['queries'][:30]:
        print('  %-52s %8d %7d %6.1f' % (q['query'][:52], q['impr'], q['clicks'], q['pos']))

print()
print('GUIDE PAGES PRESENT IN THE EXPORT')
print('  rows matching: %d  (of 82 built)' % result['totals']['guidePagesInExport'])
print('  impressions  : %s' % format(int(result['totals']['guidePageImpr']), ','))
print('  clicks       : %s' % format(int(result['totals']['guidePageClicks']), ','))
for p in result['pages'][:20]:
    print('  %8d impr %5d clicks  pos %5.1f  %s' % (p['impr'], p['clicks'], p['pos'], p['url'][:76]))

if result['byCity']:
    print()
    print('GUIDE QUERIES BY CITY')
    for c, v in sorted(result['byCity'].items(), key=lambda kv: -kv[1]['impr']):
        print('  %-8s %3d queries  %7d impr  %4d clicks  avg pos %s'
              % (c, v['queries'], v['impr'], v['clicks'], v['avgPos']))

if result['byLang']:
    print()
    print('LANGUAGE PAGES IN THE EXPORT')
    for lg, v in sorted(result['byLang'].items(), key=lambda kv: -kv[1]['impr']):
        print('  %-12s %2d pages  %6d impr  %3d clicks' % (lg, v['pages'], v['impr'], v['clicks']))

os.makedirs(os.path.dirname(OUT), exist_ok=True)
io.open(OUT, 'w', encoding='utf-8').write(json.dumps(result, indent=1))
print()
print('written: ' + OUT)
