# Week 56 phase 12: the two thinnest head-term pages

Scope: rebuilding the cab service and taxi fare hubs, which the search audit
named as the single largest remaining on-site item.

## Why these two pages

They target "cab service" and "cab booking", two of the commercial head terms
that currently return no impressions at all. The site ranks around position 30
for the first and around 16 for the second.

Both rendered through the same shared shell: a hero, one intro paragraph, a
grid of link tiles and a closing call to action. Roughly 130 words of prose.
Their page files were 93 lines each, and the structured data they emitted
described the page as a collection, a breadcrumb trail and a list of links.
There was no service description, no offer, no price and no fare table on
either.

The pages that do rank for these terms run 2,500 to 4,000 words and show rupee
figures before a visitor types anything. The audit put it plainly: a fare page
that does not lead with a fare is answering a service question rather than a
price one.

The shape these two needed already existed in this repository. The outstation
and one-way hub files are 664 and 660 lines and both carry a service node, an
aggregate offer and a question-and-answer block. It had simply never been
applied here.

## What was built

A shared sections component now renders, beneath the existing link grid, the
parts that make these pages answer the question they are competing for: a fare
table, what can actually be booked, worked examples, and the questions people
ask before booking.

Every figure in it is read from the family's own data. The per-kilometre rates
come from the pricing module, the service list and starting prices from the 28
cab service city records, and the fares, minimums and surcharges from the 18
taxi fare city records. The component renders nothing where the data is absent,
so a hub with no fare data shows no fare table rather than an invented one.

**The cab service hub** now opens its detail with the rate card: sedan, SUV,
Innova and tempo traveller with seats, per-kilometre rate and what each is
normally used for. Below it, the services common to every city, each carrying
the lowest starting price any city publishes for it. It closes on the
distinction that actually decides what a booking costs, which is whether the
day stays inside one city, because an hourly package prices the driver's time
and the per-kilometre rate prices the distance.

**The taxi fare hub** leads with the per-kilometre spread across all 18 cities
rather than a single national figure, because the records genuinely differ. It
then shows one real journey from each city, with its distance and its fare,
taken from that city's own page and linked back to it. That is the fare table
the audit said was missing, built from fares already published rather than
written for the occasion.

Both now emit a Service node with an AggregateOffer carrying a real price
range, availability and url, alongside the collection and list nodes they
already had, and a question-and-answer block.

## A judgement about the questions

The data files hold stored questions, but keyed by city, so calling the helper
at hub level returns nothing. Rendering an empty section would have been the
easy outcome and a worse page.

The five questions on each hub were written instead, from the figures the page
already states: the rate card, the 300 kilometre daily minimum on outstation
hire, what the fare does and does not include, the range of minimum fares
across the cities, and the fact that a quoted fare does not move with demand.
No number appears in an answer that is not already visible on the page.

## What this does not claim

The two pages are longer and now answer a price question, which is what they
were failing to do. Whether that moves either of them off position 30 and 16
is a question for the following Search Console periods, not for this document.
Nothing here is evidence of a ranking gain.

## A placement fault the measurement caught

The first build of this phase rendered everything correctly and still had the
work in the wrong place. The detail sections were a sibling of the hub
component, so they landed after the closing of the page's main element rather
than inside it.

The symptom was a contradiction between two checks. Searching the built file
found the fare table, the worked examples and the questions, including a real
Delhi journey at 18 km for a stated fare. But a word count taken between the
header and the main element still reported 130 words, the same figure as
before the work.

Both readings were right. The content existed; it sat outside the element that
defines the page's primary content. Anything reading structure rather than raw
text would have discounted it, which defeats the point of the phase, and the
link measurement used earlier in the week would have missed it for the same
reason.

The hub component now accepts the sections as children and renders them inside
the main element, ahead of the closing call to action. Worth recording because
the fault was invisible to the obvious check: searching for the text finds it
whether or not it is in the right place.

## Server housekeeping for this release

As with the preceding releases, the oldest build backup was removed first to
make room: build `yr_JGLuvZX8fevGDDExH9`, superseded by three later ones and
verified against the running build before deletion. Disk went from 94% to
88%, three rollback points remained, and the uploaded archive was cleared
after activation.

Worth stating once for the week: every release this week has been preceded by
removing exactly one stale backup, never the live build and never the two
most recent, with the stored build identifier read and compared each time
before anything was removed.
