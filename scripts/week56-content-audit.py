"""Closest-sibling visible-text trigram census with a fixed reproducible seed.

Furniture: trigrams present on >40% of a seeded 600-page whole-site sample.
This run is comparable only to this script on the same URL cohort, not to a
different historical estimator. Report distinctness; do not invent a rank score.
"""
import json
import random
import re
import statistics
import sys
from collections import Counter, defaultdict
from pathlib import Path
from lxml import html

root = Path('.next/server/app')
manifest = json.loads(Path('.next/routes-manifest.json').read_text(encoding='utf-8'))
redirects = {r['source'] for r in manifest['redirects'] if not r.get('has') and ':' not in r['source']}
files = {}
for file in sorted(root.rglob('*.html')):
    url = '/' + file.relative_to(root).as_posix()[:-5]
    if url == '/index':
        url = '/'
    if url.startswith('/_') or url == '/404' or url in redirects:
        continue
    files[url] = file

vocabulary = {}
def trigrams(file):
    raw = file.read_text(encoding='utf-8')
    raw = re.sub(r'<(?:script|style)\b[^>]*>.*?</(?:script|style)>', '', raw, flags=re.S)
    if re.search(r'<meta\b[^>]*http-equiv="refresh"|<meta name="robots" content="[^"]*noindex', raw, re.I):
        return None
    doc = html.fromstring(raw)
    words = re.findall(r'\w+', ' '.join(doc.itertext()).lower())
    tokens = []
    for word in words:
        if word not in vocabulary:
            vocabulary[word] = len(vocabulary) + 1
        tokens.append(vocabulary[word])
    assert len(vocabulary) < 2**21
    return {(a << 42) | (b << 21) | c for a, b, c in zip(tokens, tokens[1:], tokens[2:])}

sample = random.Random(56).sample(sorted(files), min(600, len(files)))
frequency = Counter()
for url in sample:
    frequency.update(trigrams(files[url]) or set())
furniture = {tri for tri, count in frequency.items() if count > len(sample) * .4}
groups = defaultdict(list)
for url, file in files.items():
    family = url.strip('/').split('/')[0] if '/' in url.strip('/') else 'root'
    groups[family].append((url, file))

pages = []
families = {}
selected = next((arg.split('=', 1)[1].split(',') for arg in sys.argv[2:] if arg.startswith('--families=')), None)
for family, entries in sorted(groups.items()):
    if selected and family not in selected:
        continue
    records = [(url, (trigrams(file) or set()) - furniture) for url, file in entries]
    records = [(url, tris) for url, tris in records if tris]
    local = []
    for url, tris in records:
        closest, overlap = None, 0
        for sibling, other in records:
            if sibling == url:
                continue
            common = len(tris & other)
            if common > overlap:
                closest, overlap = sibling, common
        distinct = round(100 * (1 - overlap / len(tris)), 3)
        local.append(dict(url=url, family=family, distinctPercent=distinct, closestSibling=closest, bodyTrigrams=len(tris)))
    families[family] = dict(pages=len(local), medianDistinctPercent=round(statistics.median(p['distinctPercent'] for p in local), 3) if local else None,
                            below10=sum(p['distinctPercent'] < 10 for p in local), below15=sum(p['distinctPercent'] < 15 for p in local))
    pages.extend(local)
    print(f"{family}: {families[family]}", flush=True)
summary = dict(pages=len(pages), below10=sum(p['distinctPercent'] < 10 for p in pages), below15=sum(p['distinctPercent'] < 15 for p in pages),
               below25=sum(p['distinctPercent'] < 25 for p in pages))
output = Path(sys.argv[1] if len(sys.argv) > 1 else 'docs/week56/content-audit.json')
output.write_text(json.dumps(dict(buildId=Path('.next/BUILD_ID').read_text().strip(), selectedFamilies=selected, method=dict(sampleSeed=56, sampleSize=len(sample),
                              furnitureThreshold=.4, furnitureTrigrams=len(furniture), sample=sample), summary=summary, families=families, pages=pages), indent=2), encoding='utf-8')
print(json.dumps(summary), flush=True)
