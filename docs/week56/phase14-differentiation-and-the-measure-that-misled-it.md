# Week 56 phase 14: the differentiation work, and the measurement that was pointing it the wrong way

Scope: the content-differentiation workstream left open in the plan — Char Dham,
guided tours, trip cost, best-time pages and the individual guides — plus the two
verification items still outstanding, assistant fact consistency and toll
estimate labelling.

The phase did not go the way the plan expected, and the reason is worth setting
out first because it changes what the remaining work is.

## The measurement that was pointing the wrong way

Phase 13 ranked the page families by the share of each page's five-word
sequences that no sibling page carries, and reported this:

| family | pages | median distinct |
|---|---:|---:|
| corridor city-pair | 362 | 5.9% |
| tours with guide | 89 | 6.4% |
| language tour guides | 100 | 10.1% |
| tempo traveller | 372 | 11.4% |
| one-way cab | 180 | 20.6% |
| toll cost | 58 | 20.7% |

On the strength of the first row the corridor booking pages were called the
least distinct family on the site, and that was offered as the best available
explanation of why the commercial keywords do not rank. Four shared passages
were rewritten from each corridor's own record. The number moved from 5.9% to
6.2%.

That result is what prompted a check of the measure itself, and the measure does
not survive it. A five-word sequence counts as shared if **any** sibling carries
it. A family of 402 pages therefore has 402 chances for each sequence to collide
and a family of 89 has 89, for reasons that have nothing to do with how well
either family is written. The families in the table were compared against each
other at wildly different sizes, so the ranking was substantially a ranking by
size.

Cutting every family to the same 85 pages and measuring again:

| family | pages | distinct at full size | distinct at 85 pages |
|---|---:|---:|---:|
| corridor city-pair | 402 | 6.2% | **22.2%** |
| one-way cab | 180 | 20.6% | 25.7% |
| tempo traveller | 372 | 10.6% | 16.1% |

At equal size the corridor pages sit just behind one-way cab, the template phase
13 named as the best on the site, and comfortably ahead of tempo traveller. On a
second measure — the share of each page's sequences that appear on fewer than a
tenth of its siblings, which is what boilerplate actually looks like — the
corridor family scores 45.0%, the best of the four, against 39.8% for one-way
cab and 28.9% for tempo traveller.

So the corridor family was never the least distinct family on the site. The
conclusion in phase 13 was wrong, and the ranking it produced should not be used
to prioritise further work.

What phase 13 did fix on those pages was real: four passages that 322 to 368
pages carried word for word, two of them inside the question-and-answer
structured data. Literal duplication is worth removing wherever it is found. The
error was in the diagnosis built on top of the number, not in the repair.

## What is genuinely shared, measured a way that says what to do

A share-of-sequences figure cannot be acted on, because it does not name a
paragraph. The measurement used in this phase splits each page's content region
into the blocks a reader actually sees — paragraphs, headings, list items, table
cells — counts how many pages in the family carry each block verbatim, and ranks
them by pages multiplied by words, which is the number of duplicated words each
block is responsible for.

That produces a list of things to rewrite rather than a score. Run across the
families the plan had left open:

| family | pages | words measured | words in blocks on half the family |
|---|---:|---:|---:|
| Char Dham | 35 | 41,516 | 47.4% |
| trip cost | 44 | 42,704 | 38.5% |
| tours with guide | 89 | 178,764 | 31.7% |
| language tour guides | 100 | 220,863 | 22.6% |
| corridor city-pair | 402 | 573,841 | 16.2% |
| event transport | 129 | 63,907 | 11.0% |
| best time to visit | 25 | 31,024 | 8.5% |

Reading the actual blocks behind those percentages is what the rest of this
phase is. They fall into three groups, and only one of them is a defect.

## Group one: duplicated text where the page already held the facts to replace it

This is the group worth fixing, and every fix below reads figures the page
already carries. Nothing was invented.

**The corridor pages' last two shared paragraphs.** The group-travel notice —
"Tempo Travellers (12–26 seater) and Buses (22–56 seater) are available on this
route" — and the fare-table footnote were each carried word for word by 322 of
the 402 pages, 51 words between them. Both now read the corridor's own record:
the group vehicles that corridor actually prices by name, its distance and drive
time, and its own sedan and group-vehicle fares, including why a group vehicle
costs the same one way as return on that particular route.

**The guided tours' shared answers.** Five answers in the question bank asserted
the same thing on all 80 pages, 190 words between them. The worst of them was
also wrong: *"The Taj Mahal closes every Friday and most monuments close on some
national holidays"* was served on every guided-tour page in the family,
including tours in cities nowhere near Agra. The Taj sentence is true and now
appears only where the Taj is actually a stop on the tour; every other tour names
its own stops and states only that their closing days are checked against the
booked date. No closing day is asserted for a monument whose closing day is not
recorded — only thirteen monuments carry that field.

The other four now read the tour's own record: the best-time answer names the
monument the question asks about and the tour's own first stop time; the licence
answer names the monument the licence admits the guide into; the waiting answer
names the vehicle and the number of stops; the itinerary answer names the
default start and finish times.

**The guided tours' logistics heading and intro**, 48 words identical on all 80
pages, now name the vehicle and the city — which is the intersection of the grid
the page actually sits at.

**The group-hire families' two section headings**, across 1,069 tempo traveller,
Force Urbania and Maharaja pages. "What a Tempo Traveller is, and who books one"
and "Booked most often for" varied only by vehicle name, and there are three
vehicle names across those 1,069 pages. The component that renders them was
never given the city or route the page is about, although every one of its six
callers had it to hand. It takes one now, so the headings read "What a 17 Seater
Tempo Traveller is, and who hires one in Agra" and "Booked most often in Agra
for". The prop is optional, so a caller without a place still renders.

**A duplicated word in the Maharaja fare table**, on all 347 pages of that
family. Fleet row names are built by joining the seater name to the vehicle type,
and the Maharaja seaters are already called "Maharaja 12 Seater", so the table
row and its image alt read "Maharaja 12 Seater Maharaja Tempo Traveller". The
join now drops a leading word the seater name already carries. Checked against
all three families: the tempo and Urbania names are unchanged.

## What the fixes moved

Re-measured on the phase 14 build, same method:

| family | shared before | shared after | words measured before | after |
|---|---:|---:|---:|---:|
| tours with guide | 31.7% | **23.0%** | 178,764 | 194,012 |
| corridor city-pair | 16.2% | **12.8%** | 573,841 | 597,722 |

Both families got longer rather than shorter. That is the point: the duplicated
text was replaced with each page's own figures, not deleted.

## Group two: shared text that is correct to be shared

This is the larger group, and acting on it would have been churn at best and
harmful at worst.

Char Dham is the most duplicated family on the site at 47.4%, and almost all of
it is mandatory pilgrimage information: the Uttarakhand registration portal and
the free registration requirement, the QR slip, biometric verification at
Haridwar, Rishikesh or Dehradun, the government photo ID that is checked against
the registration, the medical fitness certificate for pilgrims over 75, night
temperatures near freezing at Kedarnath and Badrinath in May and June, altitude
medication, the 16 km Kedarnath and 5 km Yamunotri treks, and unreliable ATMs
and mobile network beyond Guptkashi.

A pilgrim who lands on the Dehradun page needs the same registration requirement
as one who lands on the Delhi page. Rewriting safety and regulatory information
thirty-five different ways to improve a similarity score would make the
information less reliable, not the pages better. It stays as it is.

The 372 tempo traveller pages measure 34.8% by the same method, and reading
their blocks puts almost all of it in this group too. The largest single block of
duplicated text on the whole site is the 87-word description of what a Tempo
Traveller is — the Force Motors platform, the seat range, what the vehicle is
for — carried by all 372 pages. It is a description of one vehicle, and it is the
same vehicle on every page. Behind it come the published per-kilometre rate card,
the definition of what the rate covers and what is billed at actual, the
luggage-against-seats advice, and the booking instructions. None of those should
differ from one city to the next, and a reader comparing two of these pages
wants them not to.

The same judgement applies to the language guide pages, where the shared blocks
explain how a Regional Level Guide licence is issued and what a licence card
carries — one set of facts about Indian guide licensing, identical in Agra and
Amritsar — and to the trip cost pages, whose shared blocks are the definitions of
the driver night allowance, parking at actual and what the headline fare covers.
Those definitions are the same wherever the trip starts, and they are the part of
the page a reader is there for.

## Group three: depth, which is a data question and not a writing one

The event transport pages share almost nothing — 11.0%, and every shared block
is an enquiry-form label or a trust badge. Their problem is the one the plan
named: at 495 median words they are the thinnest commercial family on the site.

The per-city records behind them are richer than the pages show: four named
venues per city with the area each sits in, venue-category highlights, event
types and a description. All of that is already rendered. What would make these
pages substantially deeper is operational detail at each venue — where a coach is
allowed to stand, how far the walk to the entrance is, which gate a guest
shuttle uses — and that is not in the records. It is exactly the class of fact
that was gated on the toll plaza pages for the same reason: it is knowable only
from the operator, and generating it would be invention.

So the event pages are left at their current depth and recorded here as a data
request rather than quietly padded.

## The two verification items

**Assistant fact consistency.** Seat counts were checked across all 712 group
vehicle pages by matching every "N passengers + driver" capacity claim against
the seater names the same page states. No mismatches.

**Toll estimate labelling.** The visible text on all 58 toll pages labels its
figures as estimates, and so does every question-and-answer answer in the
structured data. Two strings did not: the page description and the
plaza-breakdown description stated "Total toll: ₹285 (car)" and "₹285 car, ₹460
SUV" as fact. The machine-readable copy was therefore more confident than the
page it describes. Both now say approximately, on all 58 pages.

## Two findings rejected after checking them

Recorded because the pattern keeps recurring and the rejections are as much a
part of the work as the fixes.

**Twenty-one Char Dham pages appearing to say GST is both included and extra.**
Not real. The page says "vehicle, fuel, driver & tolls included (GST 5% extra)",
which is one coherent clause. Two patterns in the checking script matched
opposite halves of it.

**A Char Dham inclusion line appearing to read "driver tolls included".** Not
real either: the source is "driver &amp; tolls included", and the ampersand had
been flattened to a space by the extraction.

Both are the same failure that produced three rejected findings in phase 13: a
text-level measurement reporting a defect that reading the source disproves.
Every finding in this phase was checked against the source or the built markup
before being accepted.

## What this means for the ranking problem

The honest position after this phase is narrower than the one phase 13 offered.

On the same corridors this site ranks around 2.4 for toll queries, 5.6 for fare
queries and 10.6 for cab queries. Phase 13 attributed that gap to the cab pages
being undifferentiated. At equal family size they are not, so that explanation
does not hold, and the literal duplication that did exist has now been removed
from both families.

What distinguishes a toll query from a cab query on the same corridor is who
else is answering it. Nobody builds a Delhi–Agra toll page; every aggregator and
several dozen local operators build a Delhi–Agra cab page. That is a competition
difference rather than an on-page defect, and no amount of rewriting the same
pages addresses it. It is recorded here as the open question rather than left
implied, because it governs what next week's work should be.

## Server housekeeping, and a correction to how it was being done

Build `W_1pAnfon-NSGyanKDFn7`, backup
`/home/ubuntu/triveni-week56-phase14-20261107T161613Z`, three rollback points
retained, uploaded archive cleared after activation.

One correction to the practice recorded in phase 12. Every release this week
removed "the oldest stale backup", selected with `ls -d ... | head -1`. That
sorts alphabetically, not chronologically, and the directory names embed a phase
number: `phase9` sorts after `phase12`, `phase13` and `phase14`. So the command
was not reliably selecting the oldest backup. It never removed the live build or
either of the two most recent — that was checked by reading the stored build
identifier each time, which is what the practice actually relies on — but the
phase 9 backup survived four releases while newer ones were removed ahead of it.
Selection now sorts on the timestamp in the directory name, and the check against
the running build identifier is unchanged.
