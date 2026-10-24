import io
import re

s = io.open('src/utilis/attractionBlogs.js', encoding='utf-8').read()

starts = [(m.start(), m.group(1)) for m in re.finditer(r"slug:\s*['\"]([a-z0-9-]+)['\"]", s)]
ends = [starts[i + 1][0] for i in range(len(starts) - 1)] + [len(s)]
print('entries in attractionBlogs.js:', len(starts))

FIELD = r"{key}:\s*(['\"])(.*?)\1"

want = [
    'akshardham-temple-delhi-guide-2026',
    'ayodhya-ram-mandir-complete-travel-guide-2026',
    'india-gate-delhi-complete-guide-2026',
    'hawa-mahal-jaipur-complete-guide-2026',
    'city-palace-jaipur-complete-guide-2026',
    'lotus-temple-delhi-complete-guide-2026',
    'qutub-minar-delhi-complete-guide-2026',
    'nahargarh-fort-jaipur-complete-guide-2026',
    'mysore-palace-complete-guide-2026',
    'agra-fort-complete-guide-2026',
]

def field(seg, key):
    m = re.search(FIELD.format(key=key), seg, re.S)
    return m.group(2).strip() if m else None

rows = []
for (st, slug), en in zip(starts, ends):
    if slug not in want:
        continue
    seg = s[st:en]
    rows.append({
        'slug': slug,
        'title': field(seg, 'title'),
        'excerpt': field(seg, 'excerpt'),
        'metaDescription': field(seg, 'metaDescription'),
        'description': field(seg, 'description'),
        'len': len(seg),
    })

for r in rows:
    print()
    print(r['slug'], f"({r['len']:,} chars)")
    print('   title           :', (r['title'] or '(none)')[:110])
    for k in ('metaDescription', 'description', 'excerpt'):
        if r[k]:
            print(f'   {k:<16}: {r[k][:140]}')

# Does the description actually mention the monument it is about?
print('\n\nDOES THE DESCRIPTION NAME ITS OWN SUBJECT?')
bad = 0
for r in rows:
    subject = r['slug'].split('-')[0]
    desc = (r['metaDescription'] or r['description'] or r['excerpt'] or '')
    ok = subject.lower() in desc.lower()
    if not ok:
        bad += 1
    print(f"   {'ok  ' if ok else 'NO  '} {r['slug'][:46]:<46} subject '{subject}' "
          f"{'found' if ok else 'ABSENT'} in description")
print(f'\n   {bad} of {len(rows)} monument guides carry a description that never names the monument.')
