"""Read the supplied Search Console workbook without any third-party package.

Does not equate a top-1,000-row export to full property traffic coverage.
"""
import json
import re
import zipfile
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

source = Path(r'C:\Users\suraj\Downloads\trivenicabs.in-Performance-on-Search-2026-10-30.xlsx')
out = Path('docs/week56')
NS = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
REL = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'

with zipfile.ZipFile(source) as z:
    shared = []
    if 'xl/sharedStrings.xml' in z.namelist():
        for item in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si', NS):
            shared.append(''.join(item.itertext()))
    relationships = {r.attrib['Id']: r.attrib['Target'] for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
    sheets = {}
    for sheet in ET.fromstring(z.read('xl/workbook.xml')).findall('s:sheets/s:sheet', NS):
        target = relationships[sheet.attrib[REL]]
        path = target.lstrip('/') if target.startswith('/') else 'xl/' + target
        rows = []
        for row in ET.fromstring(z.read(path)).findall('s:sheetData/s:row', NS):
            values = {}
            for cell in row:
                letters = re.match(r'[A-Z]+', cell.attrib['r'])[0]
                index = 0
                for char in letters:
                    index = index * 26 + ord(char) - 64
                value = cell.find('s:v', NS)
                if cell.attrib.get('t') == 'inlineStr':
                    text = ''.join(cell.find('s:is', NS).itertext())
                elif value is None:
                    text = ''
                elif cell.attrib.get('t') == 's':
                    text = shared[int(value.text)]
                else:
                    text = value.text or ''
                values[index - 1] = text
            rows.append([values.get(i, '') for i in range(max(values, default=-1) + 1)])
        if rows:
            sheets[sheet.attrib['name']] = [dict(zip(rows[0], row)) for row in rows[1:]]

def number(value):
    try:
        return float(str(value).replace(',', '').replace('%', ''))
    except ValueError:
        return 0

def metric(rows):
    clicks = sum(number(r.get('Clicks', 0)) for r in rows)
    impressions = sum(number(r.get('Impressions', 0)) for r in rows)
    return dict(rows=len(rows), clicks=int(clicks), impressions=int(impressions),
                ctrPercent=round(clicks / impressions * 100, 4) if impressions else 0,
                position=round(sum(number(r.get('Position', 0)) * number(r.get('Impressions', 0)) for r in rows) / impressions, 2) if impressions else 0)

def family(url):
    path = urlsplit(url).path.strip('/')
    return path.split('/')[0] if '/' in path else 'root'

chart = sheets.get('Chart', [])
dates = [date.fromisoformat(r['Date'][:10]) for r in chart if r.get('Date')]
end = max(dates)
recent_start = end - timedelta(days=27)
previous_start = recent_start - timedelta(days=28)
current = [r for r in chart if recent_start <= date.fromisoformat(r['Date'][:10]) <= end]
previous = [r for r in chart if previous_start <= date.fromisoformat(r['Date'][:10]) < recent_start]
groups = defaultdict(list)
for row in sheets.get('Pages', []):
    groups[family(next(iter(row.values())))].append(row)
known = json.loads(Path('src/generated/known-routes.json').read_text(encoding='utf-8'))
built = defaultdict(set)
for url in known:
    if '.' not in urlsplit(url).path and not url.startswith('/api/'):
        built[family('https://www.trivenicabs.in' + url)].add(url)
by_family = {name: dict(**metric(rows), builtPages=len(built[name]),
                        observedPages=len(rows), coveragePercent=round(len(rows) / max(len(built[name]), 1) * 100, 2))
             for name, rows in groups.items()}
appearance = sheets.get('Search appearance', sheets.get('Search Appearance', []))
translated = [r for r in appearance if any('translat' in str(value).lower() for value in r.values())]
result = dict(source=source.name, sheetRows={k: len(v) for k, v in sheets.items()},
              period=dict(start=min(dates).isoformat(), end=end.isoformat()), property=metric(chart),
              recent28=dict(start=recent_start.isoformat(), end=end.isoformat(), **metric(current)),
              previous28=dict(start=previous_start.isoformat(), end=(recent_start - timedelta(days=1)).isoformat(), **metric(previous)),
              byFamily=by_family, devices=sheets.get('Devices', []), translatedResults=translated,
              limits=['Pages and queries are capped export rows, not exhaustive cohorts.',
                      'Page-family metrics are available only for pages present in this export.',
                      'This workbook predates these deployments and cannot measure their effect.',
                      'No page-by-appearance or language breakdown exists in the supplied workbook.'])
(out / 'search-baseline.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
lines = ['# Week 56 Search Console measurement', '', f'Source: `{source.name}`. Period: {min(dates)} to {end}.', '',
         'This is a pre-deployment baseline. No improvement is attributed to the changes being implemented.', '',
         '| Period | Clicks | Impressions | CTR | Average position |', '|---|---:|---:|---:|---:|']
for label, record in [('Whole chart', result['property']), ('Recent 28 days', result['recent28']), ('Previous 28 days', result['previous28'])]:
    lines.append(f"| {label} | {record['clicks']:,} | {record['impressions']:,} | {record['ctrPercent']:.2f}% | {record['position']} |")
lines += ['', '## Family metrics from the page export', '',
          'These are the exported rows only. Missing pages have unknown performance, not zero performance.', '',
          '| Family | Observed / built pages | Clicks | Impressions | CTR | Position |', '|---|---:|---:|---:|---:|---:|']
for name, record in sorted(by_family.items(), key=lambda item: -item[1]['clicks']):
    lines.append(f"| {name} | {record['observedPages']} / {record['builtPages']} | {record['clicks']:,} | {record['impressions']:,} | {record['ctrPercent']:.2f}% | {record['position']} |")
lines += ['', '## Translated results and measurement gaps', '',
          'The workbook contains an aggregate translated-result appearance row. It cannot identify the language or pair that appearance with a page. Request/export an appearance-filtered page report and, where available, query and country reports before making language-specific changes.', '',
          'Follow-up measurement should compare equal 28-day periods after recrawl and allow for position, device and query mix. Search Console access is still needed for exhaustive family coverage.', '',
          '## Export scope', '', *[f'- {k}: {len(v)} rows' for k, v in sheets.items()]]
(out / 'search-console-measurement.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(json.dumps({k: result[k] for k in ['period', 'property', 'recent28', 'previous28', 'sheetRows', 'translatedResults']}, ensure_ascii=True, indent=2))
