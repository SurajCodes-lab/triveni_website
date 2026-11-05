# Week 56 phase 8: answers for the individually written pages, and the stacked headings

Work date: 5 November 2026. Scope: the remainder of section 4 of the plan
(the pages with no up-front answer) and the two items carried over from
phase 7. Deployment details are at the end of this document.

## What this phase set out to do

After phase 5 the rendered census still showed 102 canonical pages with no
answer passage a crawler could identify, and 109 whose schema declared an
answer selector that matched nothing on the page. Phase 5 had deliberately
left them: they are the root pages, each with its own template, and the
note at the time was that they needed classification rather than a blanket
insertion. This phase did that classification and then wrote or derived the
answers.

Phase 7 had also left two items: twelve "Exhibitions & Trade Shows" event
titles that overflowed the display budget once the word "Transport" was
added, and a site-wide scan that found 208 more pages whose two-line
headings ran together when read as text.

## The classification

Of the 102 pages, nine need no answer: the homepage, the blog and routes
indexes, the services and safety hubs, the corporate quote form and the
privacy, terms and cancellation policies. The remaining 93 split cleanly by
how they are built:

- **56 pages render their own heading and body in their route file**: the
  city food tours, shopping guides, "beyond the landmark" guides, the Ayodhya,
  Prayagraj and Taj Mahal tour pages, the Char Dham fare pages, the pilgrimage
  and religious-tour hubs, and a handful of comparison and planning guides.
  These needed a written answer each.
- **37 pages render one of six shared templates** and pass their facts in as
  props or a data record: eight vehicle rate pages (sedan, Ertiga, Innova
  Crysta, Force Urbania, Maharaja, mini bus, luxury car, half-day package),
  ten destination comparisons (Shimla vs Manali and the like), seven special
  transport services (school, college, hospital, senior citizen, women's
  safety, pet-friendly, wheelchair), six seasonal packages (Christmas, Durga
  Puja, Guru Purab, Republic Day, long weekends, summer vacation), three
  two-way comparisons (Urbania vs tempo, Maharaja vs Urbania, self-drive vs
  driver) and the two rental packages (monthly, multi-day). For these the
  answer is derived from the record the template already renders.
The split is exact: 56 written plus 37 derived is the 93 pages that gained
an answer, and 102 minus 93 is the 9 left alone.

## What changed

**56 written answers.** Each is a question as a visitor types it, a lead of
forty to sixty words that answers it with the page's own figures, and two to
four label-and-value facts. Every figure, dish, market and sight in them is
taken from that page: the ₹4,500 Delhi to Agra sedan fare, the 530 km and 9
to 10 hours to Ayodhya, the ₹510 night-viewing ticket, the ₹500 to ₹5,000
Kullu shawl range. Where a page states no price, the answer carries none.
The records live in one data file keyed by slug and are rendered by a small
component placed directly after each page's hero section, in the same
DirectAnswer block the other families use, so one detector finds all of them.

**37 derived answers.** The vehicle rate template now opens its answer with
the first fare row ("Sedan Cab hire starts at ₹11/km with a 300 km/day
minimum") followed by the page's own intro, with the fare rows as the facts.
The special transport template does the same from its vehicle list and
minimum billing. The seasonal template uses its description and the named
routes with their distances. The two-way comparison template uses its
verdict and the first three comparison rows. The rental template already
had an answer slot that two pages never filled; they now pass one built
from their fares, included kilometres and duration. The destination
comparison template already rendered a written quick answer on all ten
pages; it only lacked the marker, which it now carries, so the passage is
addressable by the selector the page schema declares.

**67 heading separators across 41 templates.** The stacked headings found by
the phase 7 scan were given a whitespace text node between their lines, so
"Agra CanttTaxi Service" reads as "Agra Cantt Taxi Service" to anything that
reads the text rather than the layout. The scripted pass over-reached at
first: it also appended separators to eight attribute lines inside multi-line
tags, which would not have compiled, and to four comment lines. Both were
caught in review of the diff and removed before anything was built, and every
changed file was then parsed with Next's own compiler as a gate.

**Twelve exhibition titles.** The one event type whose name does not fit the
budget with "Transport" and a price uses the label "Exhibition" in its title;
the heading and description keep the full "Exhibitions & Trade Shows".

**Local taxi answer text.** The 74 "Rs" fares in the local taxi question and
answer records now use the rupee sign, matching the titles changed in phase
7. A first attempt at that replacement dropped the leading digit of every
figure; it was reverted from the last commit and redone with a lookahead
match before any build.

Nothing in this phase changes a rate, retires a URL, or alters the distance
and toll families.

## Checks before the build

All 102 changed and new source files parsed cleanly. The derivers were run
against the real records before building; the school transport answer, for
instance, comes out as "School Transportation runs on 20-Seater Mini Bus,
35-Seater Bus, 45-Seater Volvo from ₹30/km, billed at a 250 km/day minimum"
with the three vehicles and the minimum as facts, and the monthly rental as
"Monthly Car Rental starts at ₹35,000/month for a sedan, ₹50,000/month for an
SUV and ₹60,000/month for an Innova Crysta, with 2,500 km included over 30
days". The source regression, technical and content gates passed.

## A second pass on the headings

The first scripted pass worked line by line, and that missed every heading
whose parts sit on a single line. Four of them survived into the first phase 8
build: "5-Day Rajasthan Road TripJaipur", "Bachelor TripNorth India
Adventures", "One Way CabPay Single Direction" and "Uttarakhand
SpiritualCircuit Tour by Car". A second pass, scoped the same way to heading
blocks only, handles the two single-line shapes: a visible character pressed
against a line break, and two sibling elements butted together. That added 46
more separators across 27 templates.

The same pass had also been skipping every file saved with Windows line
endings, because a trailing carriage return looked to it like the whitespace
it was about to insert. That was why the bus stand, religious tour and
honeymoon templates came through the first run untouched. Correcting it took
the count from 12 files to 68.

Two components had to be reverted and redone during this work. The separator
script, before it was tightened, inserted into a heading matched inside a
comment in the religious tour template and into a multi-line tag in the
vehicle hire template, and both stopped compiling. Both were restored from
the last commit and the script was given three new guards: it only opens a
block at a line start, it refuses any block longer than twenty lines, and it
never writes inside an opening tag or a comment. Nothing reached a build in
that state, because every changed file is now parsed with Next's own compiler
before anything else runs.

## Measured results on the final build

Build `XdcvdKsqxVTECMqUMKuJs`, 4,411 generated pages, 4,369 in the canonical
census.

| Measure | Before phase 8 | After |
|---|---:|---:|
| Pages with no identifiable answer | 102 | 9 |
| Declared answer selectors matching nothing | 109 | 8 |
| Headings whose words run together | 208 | 0 |
| Exhibition titles carrying the package price | 0 of 12 | 12 of 12 |
| Descriptions over 155 / titles over 60 | 0 / 0 | 0 / 0 |
| Distance descriptions retaining a fare | 206 | 206 |
| Duplicate titles / descriptions | 0 / 0 | 0 / 0 |
| Technical crawl issues, orphans, redirect links | 0 | 0 |

4,360 of the 4,369 canonical pages now carry an answer a search engine can
identify. The nine that do not are the homepage, the blog and routes indexes,
the services and safety hubs, the corporate quote form and the three policy
pages. Those are navigation and legal pages, and inserting a manufactured
answer into them would be the blanket insertion phase 5 warned against.

The written answers were checked against their own pages rather than trusted.
A gate extracts every rupee figure, dollar figure and distance asserted in the
56 records and requires each to appear in that page's source: 63 figures, all
supported. It initially flagged the Haridwar pilgrimage price, where the page
writes "₹4K" and the answer writes "₹4,000"; the gate now accepts that
abbreviation, which the page's own title also expands.

Mobile checks covered 27 routes at 360 px, including nine phase 8 templates.
Every one returned 200, with no horizontal overflow, no script errors, and a
visible answer block. The existing SEO check passes with 0 errors and the same
62 intent-review warnings. Source, technical and content regression gates pass.

## Deployment

Deployed 5 November 2026 and verified over public HTTPS.

- Archive: `triveni-week56-phase8-20261105164330.tar.gz` (400,824,028 bytes).
- SHA-256: `c982eb0703ddf64b381a9b18b775325e6ad27edacd0483a6f93bf22bb96058a2`.
- Previous-build backup: `/home/ubuntu/triveni-week56-phase8-20261105T164609Z/backup`.
- PM2 process `triveni` online after the swap, and the server's build ID
  matches the archive.
- Live verification: 11 public endpoints and 17 homepage JS/CSS assets
  returned 200. Direct fetches confirmed the new answer block renders on the
  food tour, sedan hire, school transport, destination comparison and
  moonlight tour pages, and that headings now read as separate words
  ("One Way Cab Pay Single Direction", not "One Way CabPay Single Direction").

Before releasing, the superseded phase 4 backup was removed on the owner's
instruction. It held build `-U7rEv6vAPj0Y9y1UZX2Z`, the pre-phase-4
production build, which three later releases have replaced. That recovered
2.8 GB and took the disk from 93% to 88%; the rollback points for phases 5,
6 and 7 were kept. The uploaded archive was cleared from `/tmp` after
activation, leaving the disk at 93%.

Two tooling faults were corrected rather than worked around. The release
script printed the PM2 status table to a Windows console that cannot encode
its box-drawing characters, which raised an error after a release had already
completed and left the phase 7 receipt without its activation log. Both the
subprocess capture and the print now handle that encoding, so a completed
release can no longer be reported as a failure.

No traffic or ranking gain is claimed from this release.
