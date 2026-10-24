"""
Remove the dead getDeterministicReviewCount imports.

Scope deliberately narrow. Three categories were found by
scripts/week54-dead-review-count.cjs across 33 files:

  31 files  import the function and never call it          -> removed here
   1 file   vehicleRouteHireData.js writes it onto a record -> field removed
   1 file   sightseeingEnrichment.js wraps it in getReviewCount(), which is
            referenced only inside a comment                -> left alone

The two wrapper functions (sightseeingEnrichment and toursWithGuideEnrichment)
are left in place. The tours page does compute a count and pass it as a prop,
and although the built HTML shows it reaches neither the markup nor any visible
text, changing a function's return value is a behavioural change and this pass
is meant to be a zero-risk removal of imports that do nothing at all.
"""
import io
import os
import re

ROOT = os.path.join('src')
FN = 'getDeterministicReviewCount'

SKIP = {
    os.path.join('src', 'lib', 'seo', 'review-helpers.js'),
    os.path.join('src', 'utilis', 'sightseeingEnrichment.js'),
}

removed = []
skipped = []


def walk(d):
    for root, _, files in os.walk(d):
        for f in files:
            if f.endswith(('.js', '.jsx', '.mjs')):
                yield os.path.join(root, f)


for path in walk(ROOT):
    if path in SKIP:
        continue
    src = io.open(path, encoding='utf-8').read()
    if FN not in src:
        continue

    calls = len(re.findall(re.escape(FN), src))
    # One occurrence means the import line only.
    if calls != 1:
        skipped.append((path, f'{calls} occurrences — needs reading'))
        continue

    out = src

    # Named import on its own: drop the whole statement.
    out = re.sub(
        r'^import\s*\{\s*' + re.escape(FN) + r'\s*\}\s*from\s*[\'"][^\'"]+[\'"];\s*\n',
        '',
        out,
        flags=re.M,
    )

    # Part of a larger named import: drop just this specifier.
    if FN in out:
        def trim(m):
            names = [n.strip() for n in m.group(1).split(',')]
            names = [n for n in names if n and n.split(' as ')[0].strip() != FN]
            return 'import { ' + ', '.join(names) + ' } from ' + m.group(2) + ';'

        out = re.sub(
            r'import\s*\{([^}]*)\}\s*from\s*([\'"][^\'"]+[\'"]);',
            lambda m: trim(m) if FN in m.group(1) else m.group(0),
            out,
        )

    if FN in out:
        skipped.append((path, 'import shape not recognised'))
        continue

    io.open(path, 'w', encoding='utf-8', newline='').write(out)
    removed.append(path)

# The one record field that actually wrote a hashed count onto data.
VRH = os.path.join('src', 'utilis', 'vehicleRouteHireData.js')
if os.path.exists(VRH):
    src = io.open(VRH, encoding='utf-8').read()
    field = re.search(r'\n\s*reviewCount: ' + re.escape(FN) + r'\([^)]*\),?', src)
    if field:
        note = (
            '\n      // reviewCount removed Week 54. It was '
            'getDeterministicReviewCount(`${vehicleType}-${routeSlug}`), which\n'
            '      // returns min + (hash(slug) % range) — a review count invented from the\n'
            '      // page address, 74 distinct values across 105 entries. Verified in the\n'
            '      // built HTML before removing: it reached neither the markup nor any\n'
            '      // visible text, so this was dead data shipped in the RSC payload rather\n'
            '      // than a published claim. The only reviewCount on any of the 4,266 pages\n'
            '      // is the verified 354 from business-rating.js.'
        )
        src = src[:field.start()] + note + src[field.end():]
        # the import is now unused here too
        src = re.sub(
            r'^import\s*\{\s*' + re.escape(FN) + r'\s*\}\s*from\s*[\'"][^\'"]+[\'"];\s*\n',
            '',
            src,
            flags=re.M,
        )
        io.open(VRH, 'w', encoding='utf-8', newline='').write(src)
        removed.append(VRH + ' (record field + import)')

print(f'removed from {len(removed)} file(s)')
for p in removed[:6]:
    print('   ', p)
if len(removed) > 6:
    print(f'    … and {len(removed) - 6} more')
if skipped:
    print(f'\nleft alone ({len(skipped)}):')
    for p, why in skipped:
        print(f'    {p}  — {why}')
