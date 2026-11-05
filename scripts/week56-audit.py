"""Reproducible Week 56 census of rendered pages, not source conventions.

Reads every SpeakableSpecification's actual selector list. Reports unmatched
selectors separately from missing *answer* passages: an H1 alone is not an answer.
Usage: python scripts/week56-audit.py [output.json]
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path
from lxml import html

ROOT = Path('.next/server/app')
ANSWER = {'direct-answer', 'speakable-answer', 'speakable-lead', 'answer-box'}


def selector_matches(doc, selector):
    # These are the selectors emitted by this site's schema helpers. Unknown
    # selectors are reported, never silently treated as misses.
    if re.fullmatch(r'\.[\w-]+', selector):
        name = selector[1:]
        return bool(doc.xpath('//*[contains(concat(" ",normalize-space(@class)," "),$c)]', c=f' {name} '))
    if re.fullmatch(r'#[\w-]+', selector):
        return bool(doc.xpath('//*[@id=$id]', id=selector[1:]))
    if re.fullmatch(r'\[[\w-]+\]', selector):
        return bool(doc.xpath(f'//*[@{selector[1:-1]}]'))
    if re.fullmatch(r'[a-z][a-z0-9]*', selector):
        return bool(doc.xpath(f'//{selector}'))
    return None


def selectors_in(node):
    if isinstance(node, dict):
        if node.get('@type') == 'SpeakableSpecification':
            values = node.get('cssSelector', [])
            yield from ([values] if isinstance(values, str) else values)
        for value in node.values():
            yield from selectors_in(value)
    elif isinstance(node, list):
        for value in node:
            yield from selectors_in(value)


rows = []
unknown = Counter()
for file in sorted(ROOT.rglob('*.html')):
    url = '/' + file.relative_to(ROOT).as_posix()[:-5]
    if url == '/index':
        url = '/'
    if url.startswith('/_') or url == '/404':
        continue
    raw = file.read_text(encoding='utf-8')
    # Flight payloads and JS are most of the file and are not visible content.
    raw = re.sub(r'<script\b(?![^>]*type="application/ld\+json")[^>]*>.*?</script>', '', raw, flags=re.S)
    doc = html.fromstring(raw)
    if doc.xpath('//meta[translate(@http-equiv,"REFSH","refsh")="refresh"]'):
        continue
    if any('noindex' in x.lower() for x in doc.xpath('//meta[@name="robots"]/@content')):
        continue
    title = ''.join(doc.xpath('//title/text()'))
    description = ''.join(doc.xpath('//meta[@name="description"]/@content'))
    selectors = set()
    for raw in doc.xpath('//script[@type="application/ld+json"]/text()'):
        try:
            selectors.update(selectors_in(json.loads(raw)))
        except json.JSONDecodeError:
            raise ValueError(f'Invalid JSON-LD on {url}')
    matches = []
    for selector in selectors:
        match = selector_matches(doc, selector)
        if match is None:
            unknown[selector] += 1
        elif match:
            matches.append(selector)
    answers = doc.xpath('//*[@data-snippet-type="direct-answer" or @data-speakable]')
    answers += [el for el in doc.xpath('//*[@class]') if ANSWER.intersection(el.get('class').split())]
    answers = [el for el in answers if len(' '.join(el.itertext()).strip()) >= 40]
    family = url.strip('/').split('/')[0] if '/' in url.strip('/') else 'root'
    rows.append(dict(url=url, family=family, title=title, description=description,
                     titleLength=len(title), descriptionLength=len(description),
                     speakableDeclared=bool(selectors), speakableResolves=bool(matches),
                     answerPresent=bool(answers), matchedSelectors=sorted(matches)))

families = {}
for family in sorted({r['family'] for r in rows}):
    group = [r for r in rows if r['family'] == family]
    families[family] = dict(pages=len(group), descriptionsOver155=sum(r['descriptionLength'] > 155 for r in group),
                           titlesOver60=sum(r['titleLength'] > 60 for r in group),
                           noSpeakableMatch=sum(not r['speakableResolves'] for r in group),
                           noAnswer=sum(not r['answerPresent'] for r in group))
summary = dict(pages=len(rows), descriptionsOver155=sum(r['descriptionLength'] > 155 for r in rows),
               descriptionsOver165=sum(r['descriptionLength'] > 165 for r in rows),
               titlesOver60=sum(r['titleLength'] > 60 for r in rows),
               noSpeakableMatch=sum(not r['speakableResolves'] for r in rows),
               noAnswer=sum(not r['answerPresent'] for r in rows),
               distanceFareMissing=[r['url'] for r in rows if r['family'] == 'distance' and
                                    not re.search(r'(?:sedan|cab|fare).*?₹', r['description'], re.I)],
               unknownSelectors=dict(unknown))
result = dict(buildId=Path('.next/BUILD_ID').read_text().strip(), summary=summary, families=families, pages=rows)
dest = Path(sys.argv[1] if len(sys.argv) > 1 else 'docs/week56/audit.json')
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(summary, ensure_ascii=True, indent=2))
print(f'Full census: {dest}')
