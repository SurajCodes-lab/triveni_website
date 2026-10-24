import zipfile, re, sys, json, os
P = r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-18.xlsx'
z = zipfile.ZipFile(P)
shared = []
if 'xl/sharedStrings.xml' in z.namelist():
    ss = z.read('xl/sharedStrings.xml').decode('utf-8','ignore')
    for si in re.findall(r'<si>(.*?)</si>', ss, re.S):
        shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S)))
def unesc(s):
    return (s.replace('&amp;','&').replace('&lt;','<').replace('&gt;','>')
             .replace('&quot;','"').replace('&#39;',"'").replace('&apos;',"'"))
wb = z.read('xl/workbook.xml').decode('utf-8','ignore')
rels = z.read('xl/_rels/workbook.xml.rels').decode('utf-8','ignore')
relmap = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
sheets = []
for m in re.finditer(r'<sheet[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', wb):
    sheets.append((m.group(1), 'xl/' + relmap[m.group(2)].lstrip('/')))
def rows(path):
    xml = z.read(path).decode('utf-8','ignore')
    out = []
    for r in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
        cells = []
        for c in re.findall(r'<c[^>]*?(?:\s t="([^"]+)")?[^>]*>(?:<v>(.*?)</v>|<is>.*?<t[^>]*>(.*?)</t>.*?</is>|)</c>|<c[^>]*/>', r, re.S):
            t, v, inline = c
            if inline: cells.append(unesc(inline))
            elif v == '' or v is None: cells.append('')
            elif t == 's':
                try: cells.append(unesc(shared[int(v)]))
                except: cells.append('')
            else: cells.append(v)
        out.append(cells)
    return out
want = sys.argv[1] if len(sys.argv) > 1 else None
for name, path in sheets:
    if want and name != want: continue
    rs = rows(path)
    print(f'=== {name}: {len(rs)} rows')
    for r in rs[:4]: print('   ', r)
