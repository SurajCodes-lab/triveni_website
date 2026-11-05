# Week 56 phase 9: the thinnest pages on the site

Scope: section 6 of the Week 56 plan, the content differentiation work, taken
to the three group-hire families where the plan said two-thirds of the problem
sat. Deployment details are at the end of this document.

## Why these pages and not others

The plan ranked this work as the highest return available, and the measurement
on the deployed build agreed. Across the 1,069 pages of the tempo traveller,
Force Urbania and Maharaja families, measured by how much of each page's
visible text is not also on the page beside it:

| Family | Pages | Median distinct | Below 10% | Below 15% |
|---|---:|---:|---:|---:|
| Tempo traveller | 372 | 17.4% | 42 | 137 |
| Force Urbania | 350 | 19.4% | 49 | 130 |
| Maharaja | 347 | 20.5% | 31 | 128 |

122 pages sit below 10% distinct and 395 below 15%. The weakest measured 5.8%,
which means that on a page of that size, roughly nineteen words in twenty also
appear on its closest sibling.

Tracing the worst of them pointed at one cause rather than a general thinness.
A corridor page that renders written journey prose measures around 17.5%
distinct. One that renders none measures under 7%, because once the shared
template is discounted there is almost nothing of its own left. Grouping the
weak pages by the journey they describe produced 107 route slugs covering 307
pages, and the forty thinnest were all journeys starting in the NCR satellite
cities: Ghaziabad, Faridabad, Noida and Gurgaon.

## The first attempt was wrong, and the way it was wrong matters

The obvious reading was that these journeys had no notes, so 68 were written
and added to the supplement file that already serves this purpose. Checking
the result before building showed every single one of them was dead. The
resolver consults three sources in order, and the second of them already held
an entry for all 68 routes. Nothing would have rendered and the build would
have measured exactly as before.

What that second source actually contains is the real finding. Its road notes
are written per destination and shared across every origin. The sentence
"NH-44 is excellent dual carriageway to Ambala. Mountain roads begin after
Kalka or Bilaspur" is the road condition on the Noida, Faridabad, Ghaziabad
and Gurgaon pages alike, word for word, across twelve pages. Six more share a
Char Dham and Mussoorie sentence, five share an NH-48 sentence. So these pages
were not missing their prose. They were sharing it, which is the same defect
seen from the other side and precisely what the distinctness measurement was
reporting.

The fix therefore had to merge the specific note over the generic one rather
than sit behind it. The written note now wins on the three prose fields it
defines, and everything else the existing record supplies, the stops, the
overview and the route line, is left in place because those are already
per-route and worth keeping.

## What was written

59 journeys, each with a road condition, a season and a practical note, and
each specific to the city the drive starts from rather than only the place it
ends. Leaving these four cities is genuinely four different drives, and the
notes say so:

- **Noida** reaches the Yamuna Expressway at Pari Chowk, so Mathura, Agra and
  Vrindavan are an access-controlled run with no town traffic until the exit.
- **Faridabad** already sits on NH-19, the old Mathura Road, so the same
  destinations need no expressway at all.
- **Ghaziabad** is on the wrong side of the river for every one of them and
  has to cross Delhi or take the Eastern Peripheral, which is why its southern
  journeys read quite differently from its northern ones.
- **Gurgaon** faces south-west and reaches Jaipur, Neemrana, Ajmer and Pushkar
  more directly than the other three, but reaches Agra across the Western
  Peripheral to Palwal.

The content is the constraint a group of twelve to twenty-six actually meets,
which is what distinguishes these pages from the equivalent car pages. Where a
seventeen-seater cannot follow a car into Vrindavan's temple lanes. Where the
vehicle stops for good, at Sonprayag below Kedarnath and at Katra below Vaishno
Devi. Where parking sits back from the gate, at Har Ki Pauri and at the Ayodhya
temple perimeter. Where a hill road is the wrong road for the vehicle at all,
which is the honest answer for Mukteshwar. Where the season decides the trip
rather than the comfort, with the Kanwar weeks closing the Haridwar corridor
and the monsoon suspending the Rishikesh rafting that is usually the reason for
going.

No toll figures, no plaza names and no distances are stated in any of them.
Those belong to the records that hold measured values, and writing them to fill
a template is the failure this work exists to correct.

Nine further notes were written and then deleted. Checking them against the
resolver showed the journeys already carried good, specific prose from the
earlier batch, so a second version would have been duplicated effort sitting
in the file as dead code.

## What the first batch moved

Rebuilt and measured by the same method on the same cohort, so the figures are
directly comparable:

| | Before | After |
|---|---:|---:|
| Group-hire pages below 10% distinct | 122 | 44 |
| Group-hire pages below 15% distinct | 395 | 340 |
| Force Urbania below 10% | 49 | 7 |
| Maharaja below 10% | 31 | 1 |
| Tempo traveller below 10% | 42 | 36 |

Seventy-eight pages left the worst band on 59 pieces of writing, because each
journey is published across all three vehicles and the note is written once.

## The second batch, and an error it corrected

The same measurement exposed a second tier. Forty-one further journeys did have
prose, and their overview and list of stops were already written per route and
were sound. Their road note was not: it was written per destination and shared
across every origin. Twelve pages carried one sentence about NH-44 and the
Kalka climb word for word, six shared a Char Dham and Mussoorie sentence, five
shared an NH-48 one, and not one of the forty-one carried a practical tip at
all.

Twenty-nine of those, the ones sharing text with at least one other page, were
given an origin-specific road note and a tip, leaving the overview and stops
untouched.

Rewriting them also corrected something that was simply untrue. The shared
sentence said mountain roads begin after Kalka or Bilaspur. That is right for
Shimla and for Manali. It is wrong for Amritsar, which is flat the whole way on
NH-44 through Ludhiana and Jalandhar, and wrong for Dharamshala, which leaves
the highway at Jalandhar for Hoshiarpur. Four pages were telling a group
planning a drive to Amritsar to expect mountain roads. Removing the duplication
removed the error with it, which is the argument for writing per route rather
than per destination stated more plainly than any distinctness score can.

## What is left below 10%, and why it is a different job

Forty-four pages remain in the worst band and they are a single recognisable
set: the short local circuits out of the nine cities added to these families
later. Mathura to Vrindavan and to Govardhan, Nainital to Mukteshwar and to
Bhimtal, Jaisalmer to the Sam and Khuri dunes, Mount Abu to Ambaji, Dharamshala
to McLeodganj and Khajjiar.

These already carry good written notes, several of them added in the preceding
week. They stay thin for a different reason: they are short pages describing
short journeys, so the shared template is a larger proportion of them whatever
the notes say. Fixing them needs per-route itinerary content rather than
corridor prose, which is a separate piece of work and is not attempted here.
Reporting them as still weak is more useful than moving them with filler.

## Measured result and deployment

Both batches together, measured on the released build by the same method and
the same cohort throughout:

| | Before | After |
|---|---:|---:|
| Group-hire pages below 10% distinct | 122 | 44 |
| Group-hire pages below 15% distinct | 395 | 269 |
| Force Urbania below 15% | 130 | 88 |
| Maharaja below 15% | 128 | 77 |
| Tempo traveller below 15% | 137 | 104 |

88 journeys were written in total, 59 for routes whose prose was missing
entirely and 29 for routes whose prose was shared. Because each journey is
published across all three vehicles, that writing reaches roughly 260 pages.

The rest of the site was checked for collateral damage rather than assumed
safe: descriptions over the display budget 0, titles over it 0, all 206
distance fares retained, no duplicate titles or descriptions, no crawl issues,
no orphan pages, no internal links through a redirect, and the existing SEO
check passing with its usual 62 intent-review warnings. 27 mobile routes at
360 px returned 200 with no overflow, no script errors and a visible answer.

Deployed and verified over public HTTPS: 11 endpoints and 17 homepage assets,
and direct fetches confirming the new prose on a Force Urbania, a Maharaja and
a tempo traveller page. Before releasing, the oldest remaining build backup was
removed to make room, which left three rollback points in place.

One tooling fault was fixed on the way. The mobile audit was reusing the
browser cache, so a repeated run returned 304 Not Modified and the status gate
failed a page that was entirely healthy. An audit should measure what the
server sends rather than what the browser kept, so the cache is now disabled
for it.
