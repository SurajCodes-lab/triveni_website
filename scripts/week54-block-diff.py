"""
Week 54: compare two sibling pages block by block, with the shared nouns removed.

WHY THIS EXISTS ALONGSIDE week54-block-overlap.mjs
--------------------------------------------------
That script keys sections by stripping the slug's words out of each heading, and
it only groups pairs whose slugs contain "-to-". It therefore reports "0
comparable h2 sections" for every family whose URLs are not corridors —
taxi-fare (single city), tours-with-guide (city + tour type + vehicle),
cab-service (single city). Those are exactly the families at the top of the
uniqueness audit, so the tool was blind where it was most needed.

This takes two page paths and a list of words to neutralise, and prints each h2
section with how much of it is identical once those words are gone. It is
deliberately dumb and direct: no heading normalisation, no sampling, no
grouping. Two pages, side by side, in document order.

Usage:
  python scripts/week54-block-diff.py <pageA.html> <pageB.html> [word ...]

Example:
  python scripts/week54-block-diff.py \
    .next/server/app/taxi-fare/agra.html \
    .next/server/app/taxi-fare/amritsar.html \
    Agra Amritsar
"""
import re
import sys


def sections(path, neutralise):
    html = open(path, encoding="utf-8", errors="ignore").read()
    marks = [
        (m.start(), re.sub(r"<[^>]+>", "", m.group(1)).strip())
        for m in re.finditer(r"<h2[^>]*>([\s\S]{0,160}?)</h2>", html)
    ]
    out = []
    for i, (at, title) in enumerate(marks):
        end = marks[i + 1][0] if i + 1 < len(marks) else len(html)
        seg = re.sub(r"<script[\s\S]*?</script>", " ", html[at:end])
        seg = re.sub(r"<style[\s\S]*?</style>", " ", seg)
        text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", seg)).strip()
        for w in neutralise:
            if not w:
                continue
            title = re.sub(re.escape(w), "<X>", title, flags=re.I)
            text = re.sub(re.escape(w), "<X>", text, flags=re.I)
        out.append((title, text))
    return out


def trigrams(text):
    words = re.sub(r"[^a-z0-9 ]", " ", text.lower()).split()
    return {" ".join(words[i:i + 3]) for i in range(max(0, len(words) - 2))}


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    a_path, b_path = sys.argv[1], sys.argv[2]
    neutralise = sys.argv[3:]

    A = sections(a_path, neutralise)
    B = sections(b_path, neutralise)
    print(f"{a_path}\n{b_path}")
    if neutralise:
        print(f"neutralised: {', '.join(neutralise)}")
    print(f"\n{len(A)} vs {len(B)} h2 sections\n")

    # Match sections by neutralised heading where possible, else by position.
    b_by_title = {}
    for t, x in B:
        b_by_title.setdefault(t, []).append(x)

    rows = []
    for i, (ta, xa) in enumerate(A):
        xb = None
        if ta in b_by_title and b_by_title[ta]:
            xb = b_by_title[ta].pop(0)
        elif i < len(B):
            xb = B[i][1]
        if xb is None:
            rows.append((ta, len(xa), None))
            continue
        sa, sb = trigrams(xa), trigrams(xb)
        if not sa or not sb:
            rows.append((ta, len(xa), None))
            continue
        shared = len(sa & sb) / max(1, min(len(sa), len(sb)))
        rows.append((ta, len(xa), shared))

    rows_sorted = sorted(
        [r for r in rows if r[2] is not None],
        key=lambda r: -(r[2] * r[1]),
    )
    total_chars = sum(r[1] for r in rows if r[2] is not None) or 1

    print(f"  {'shared':>7} {'chars':>7} {'% of page':>10}  section")
    for title, chars, shared in rows_sorted:
        print(f"  {100 * shared:>6.0f}% {chars:>7} {100 * chars / total_chars:>9.1f}%  {title[:58]}")

    unmatched = [r for r in rows if r[2] is None]
    if unmatched:
        print(f"\n  {len(unmatched)} section(s) with no counterpart or no text:")
        for title, chars, _ in unmatched:
            print(f"    {chars:>6} chars  {title[:58]}")

    weighted = sum(r[2] * r[1] for r in rows_sorted) / total_chars
    print(f"\n  weighted shared share across matched sections: {100 * weighted:.1f}%")
    return 0


if __name__ == "__main__":
    sys.exit(main())
