# Week 56 phase 11: where the site sends its own authority

Scope: the search audit's internal link architecture findings, and two schema
defects it turned up on the way.

## The correction this phase rests on

Earlier in the week the conclusion on commercial rankings was that the site's
on-page work was finished and the ceiling was domain authority, because 27 of
43 commercial head terms return no impressions at all and the hub pages
targeting them are correctly written. That conclusion was incomplete, and the
audit is what showed it.

Checking who actually ranks for "outstation cabs delhi", "taxi service jaipur"
and "corporate cab service delhi" turned up none of the large aggregators.
Not Savaari, not Clear Car Rental, not Ola, not Uber, not Zoomcar. The visible
field was small and mid-sized regional operators. Independent operators of
roughly this size do rank for city-level commercial terms in this market, so
authority is not the wall it appeared to be, and the on-site work is worth
doing first.

One caveat belongs with that, because it limits how much weight it carries:
the search tool used is not geo-matched to an Indian searcher, so the ordering
is directional rather than a verified result page. It should be re-checked with
an Indian tool before being treated as settled.

## What the link measurement found

Counting inbound links across all 4,402 built pages is useless on this site,
because the header and footer link every hub from every page, so each one
scores 4,402 and the signal is flat. Search engines discount sitewide
boilerplate. The number worth having counts only links inside page content.

Measured that way, and verified independently afterwards:

| Hub | Links inside content |
|---|---:|
| Tempo traveller | 1,049 |
| One-way cab | 994 |
| Sightseeing | 702 |
| Outstation cabs | 476 |
| Corporate transport | 304 |
| Wedding | 235 |
| Local taxi | 79 |
| Cab service | 28 |
| Taxi fare | 18 |
| Fare calculator | 0 |

The starved entries are precisely the pages targeting the head terms that
return no impressions. Cab service ranks around 30 and taxi fare around 16.
Every one of the 28 links reaching the cab service hub comes from its own city
children, and the same is true of the 18 reaching taxi fare. Neither sits in
the footer either, so neither has even a boilerplate backstop.

The pattern across the whole table is that the site feeds the families that
already rank in the top three and starves the ones at position 30 and below.

## What changed

**The homepage now links the hubs it was skipping.** Its service grid held six
destinations and none of them was the outstation, cab service, local taxi,
taxi fare or fare calculator hub, while a dedicated panel on the same page gave
five links to the toll family, which already ranks top three.

A services section was added listing fourteen hubs plus the fare calculator.
The anchor text is the term each page is trying to rank for rather than a
generic label, because the words in a link are part of what it carries.

**Two cards were pointing at the wrong pages.** The card titled "Outstation
cabs" linked to the one-way hub, and the card titled "Local & hourly" linked to
a single package page rather than the local taxi hub. Both the label and the
destination disagreed, which misleads a reader and sends the signal to a page
that already had nearly a thousand inbound links. They now point where their
titles say.

**Every link is existence-checked rather than trusted.** All fifteen were
confirmed live at the time of writing, but a list verified once is a list that
rots. The section filters through the same build-manifest guard the rest of the
site uses, so a hub that ceases to exist is dropped rather than rendered as a
dead link. That guard is why the site carries no broken internal links across
4,369 pages, and the release gate fails if that changes.

## Two schema defects found on the way

**Four files were redefining the business.** The near-me template emitted a
business node using the same identifier as the sitewide one in the root layout,
but with a different address for the page and a different price range. Search
engines merge by identifier, so those eight pages were contradicting the
canonical definition of the business rather than adding to it. The corporate
hub, the event hub and the corporate quote layout did the same.

All four now use a page-scoped identifier. The references further down those
same files, which name the business as the provider or the seller of a service,
were left alone, because referring to the canonical entity is exactly what they
are for.

**The sitewide offer catalogue advertised a Manali tour from Mumbai**, on all
4,402 pages of a business that operates in North India. Corrected to Delhi.

## Recorded, not acted on

The audit's remaining items need decisions rather than edits, and are listed
here so they are not lost.

The two thinnest head-term hubs, cab service and taxi fare, are around 130
words of prose with no service or offer markup, competing against pages of
2,500 to 4,000 words. The deeper pattern they need already exists in the
repository, in the outstation and one-way page files. Rebuilding them on that
shape is the single largest remaining on-site item.

Price is the one rich result still rendering in this market, and the family
already using it is the family ranking top three. The two thin hubs and the
eight near-me pages carry no offer node at all.

The verified rating is published where search engines will not show it.
Self-serving review snippets on a business node stopped being eligible years
ago, so stars here come from the business profile rather than from markup.
Attaching the business rating to the ninety service and product nodes across
the site was explicitly rejected: the rating describes the business, not a
particular vehicle on a particular route, and that misattribution is the same
error the rating helper was written to prevent.

Of the 62 intent-competition warnings the existing check reports, 27 are real,
23 are real but caused by a mirrored link block rather than by the pages, and
12 are false alarms that should be dismissed. No page needs retiring, merging
or redirecting in any of them.

## Extending the corridor block, because one page is a small lever

Adding the starved hubs to the homepage put exactly one contextual link into
each of them. That link is the most valuable single one on the domain, but the
scale was never going to come from one page.

The corridor block already renders on the distance, toll, one-way, round-trip
and driving-guide templates, roughly 760 pages in all, and already names the
sightseeing tours and local taxi at a journey's destination and the airport
taxi and outstation hub at its origin. The cab service page and the taxi fare
page for the destination city were added to it.

That placement is contextually honest rather than a link drop. Somebody reading
about a drive to a city is a plausible reader of that city's cab rates, which
is the same reasoning that put the tours and the hourly hire there in the first
place.

Every one of these is existence-checked before it is emitted, which the build
immediately demonstrated was necessary rather than ceremonial: the Lucknow to
Ayodhya corridor resolves a cab service page for Ayodhya and correctly drops
the fare page, because that one does not exist. A hardcoded list would have
shipped a dead link there.

## Server housekeeping for this release

The oldest remaining build backup was removed before deploying, under the
same standing instruction. It held build `NGQlXljSzdJiwwr9kRhFo`, superseded
by three later releases, and its identifier was checked against the live
build first. That recovered 2.9 GB and took the disk from 94% to 89%, leaving
three rollback points. The uploaded archive was cleared after activation.
