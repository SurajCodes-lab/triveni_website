"""
Week 54: did traffic actually drop, and is the line going up?

WHY THIS EXISTS SEPARATELY FROM week54-gsc-trend.py
---------------------------------------------------
That script fixed a baseline from the 18 October export. This one answers a
different and narrower question the user asked directly: "traffic dropped over
the last 2 days, why?"

The only honest way to answer it is the daily series, read day by day, with the
incomplete tail marked as incomplete. Search Console backfills for roughly
72 hours, so the last three rows of any export are provisional and routinely
read as a cliff that is not there. Comparing "last 7 days" against the previous
7 therefore compares three provisional days against seven settled ones.

So this prints the raw daily tail rather than a summary, and compares equal
windows that both END BEFORE the provisional zone.
"""
import re
import zipfile
import sys
from datetime import date, timedelta

PATH = sys.argv[1] if len(sys.argv) > 1 else (
    r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-23.xlsx'
)

z = zipfile.ZipFile(PATH)

shared = []
if 'xl/sharedStrings.xml' in z.namelist():
    raw = z.read('xl/sharedStrings.xml').decode('utf-8', errors='replace')
    for si in re.findall(r'<si>(.*?)</si>', raw, re.S):
        shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S)))


def sheet_rows(name):
    """Rows of one sheet as lists of plain values.

    Written against the shape Search Console actually exports: the Chart sheet's
    dates are SHARED STRINGS ("2026-07-22"), not Excel serials, so the cell walk
    has to resolve t="s" against sharedStrings before anything else.
    """
    wb = z.read('xl/workbook.xml').decode('utf-8', errors='replace')
    names = re.findall(r'<sheet[^>]*name="([^"]+)"', wb)
    if name not in names:
        return []
    path = 'xl/worksheets/sheet%d.xml' % (names.index(name) + 1)
    if path not in z.namelist():
        return []
    xml = z.read(path).decode('utf-8', errors='replace')
    out = []
    for row in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
        cells = []
        for m in re.finditer(r'<c([^>]*)>(.*?)</c>|<c([^>]*)/>', row, re.S):
            attrs = m.group(1) or m.group(3) or ''
            body = m.group(2) or ''
            v = re.search(r'<v>(.*?)</v>', body, re.S)
            t = re.search(r'<t[^>]*>(.*?)</t>', body, re.S)
            if 't="s"' in attrs and v:
                i = int(v.group(1))
                cells.append(shared[i] if i < len(shared) else '')
            elif t:
                cells.append(t.group(1))
            elif v:
                cells.append(v.group(1))
            else:
                cells.append(None)
        out.append(cells)
    return out


def excel_date(serial):
    try:
        n = float(serial)
    except (TypeError, ValueError):
        return None
    return date(1899, 12, 30) + timedelta(days=int(n))


rows = sheet_rows('Chart')
if not rows:
    print('No Chart sheet found — this export has no daily series.')
    sys.exit(1)

series = []
for r in rows[1:]:
    if len(r) < 3:
        continue
    d = r[0]
    dt = None
    if d and re.fullmatch(r'\d+(\.\d+)?', str(d)):
        dt = excel_date(d)
    elif d and re.match(r'\d{4}-\d{2}-\d{2}', str(d)):
        y, mo, da = str(d)[:10].split('-')
        dt = date(int(y), int(mo), int(da))
    if not dt:
        continue
    try:
        clicks = int(float(r[1] or 0))
        impr = int(float(r[2] or 0))
    except (TypeError, ValueError):
        continue
    series.append((dt, clicks, impr))

series.sort()
print('%s' % PATH.split('\\')[-1])
print('%d days, %s to %s\n' % (len(series), series[0][0], series[-1][0]))

print('the last 21 days, raw:')
print('  date         clicks  impressions   CTR')
for dt, c, i in series[-21:]:
    tail = ''
    if dt >= series[-1][0] - timedelta(days=2):
        tail = '   <- provisional (GSC backfills ~72h)'
    print('  %s %7d %12d  %5.2f%%%s' % (dt, c, i, (100.0 * c / i) if i else 0, tail))

# Equal windows, both ending before the provisional zone.
settled = [s for s in series if s[0] <= series[-1][0] - timedelta(days=3)]
W = 16
if len(settled) >= 2 * W:
    recent = settled[-W:]
    prior = settled[-2 * W:-W]
    def agg(block):
        c = sum(x[1] for x in block)
        i = sum(x[2] for x in block)
        return c, i, (100.0 * c / i if i else 0)
    rc, ri, rr = agg(recent)
    pc, pi, pr = agg(prior)
    print('\nequal %d-day windows, both ending before the provisional tail:' % W)
    print('  %s to %s   clicks %6d   impressions %8d   CTR %5.2f%%' % (prior[0][0], prior[-1][0], pc, pi, pr))
    print('  %s to %s   clicks %6d   impressions %8d   CTR %5.2f%%' % (recent[0][0], recent[-1][0], rc, ri, rr))
    dc = (100.0 * (rc - pc) / pc) if pc else 0
    di = (100.0 * (ri - pi) / pi) if pi else 0
    print('  change                        clicks %+6.1f%%   impressions %+7.1f%%   CTR %+5.2f pt'
          % (dc, di, rr - pr))
else:
    print('\nNot enough settled days for two %d-day windows.' % W)
