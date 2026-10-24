import zipfile, re, sys, json
P = r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-18.xlsx'
z = zipfile.ZipFile(P)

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

def sheet_rows(path):
    xml = z.read(path).decode('utf-8', 'ignore')
    out = []
    for r in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
        row = {}
        for ref, attrs, body in CELL.findall(r):
            body = body or ''
            t = (re.search(r't="([^"]+)"', attrs) or [None, ''])[1] if 't="' in attrs else ''
            v = (re.search(r'<v>(.*?)</v>', body, re.S) or [None, None])[1] if '<v>' in body else None
            if t == 'inlineStr' or '<is>' in body:
                txt = ''.join(re.findall(r'<t[^>]*>(.*?)</t>', body, re.S))
                row[colnum(ref)] = unesc(txt)
            elif t == 's' and v is not None:
                try:
                    row[colnum(ref)] = unesc(shared[int(v)])
                except Exception:
                    row[colnum(ref)] = ''
            elif v is not None:
                row[colnum(ref)] = v
        if row:
            width = max(row) + 1
            out.append([row.get(i, '') for i in range(width)])
    return out

want = sys.argv[1] if len(sys.argv) > 1 else None
dump = '--json' in sys.argv
data = {}
for name, path in sheets:
    if want and name != want:
        continue
    rs = sheet_rows(path)
    data[name] = rs
    if not dump:
        print(f'=== {name}: {len(rs)} rows')
        for r in rs[:5]:
            print('   ', r)

if dump:
    out = sys.argv[sys.argv.index('--json') + 1]
    with open(out, 'w', encoding='utf-8') as fh:
        json.dump(data, fh)
    print('written', out, {k: len(v) for k, v in data.items()})
