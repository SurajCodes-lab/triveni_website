# Week 56 phase 7: the commercial families' own pages

Work date: 5 November 2026. Scope: section 3 of the Week 56 plan, the
"converts well, ranks poorly" families. Deployment details are at the end of
this document.

## What this phase set out to do

The plan's central finding was that the families which convert best are the
ones that rank worst: corporate transport at a 4.63% click rate from position
12.9, wedding at 4.27% from 13.0, sightseeing at 1.84% from 12.0, cab service
from 33.3, local taxi from 21.7, airport service from 20.5, one-way cab from
23.6, round trip from 24.4, event transport from 23.4 and outstation hubs
from 47.1. The plan's prescription for these pages was ranking work rather
than persuasion work: a title and heading that match the commercial search
instead of the generic service name, the answer in the opening lines, and
specific links into them from the informational pages that carry the
exposure.

Phases 4 to 6 had already put every page inside the snippet budgets, so the
question for this phase was what the commercial pages actually said in their
title and primary heading once rendered. The rendered census from the phase
6 build (4,369 canonical pages, with the primary heading taken from the
built HTML) was the starting point.

## What the census showed

Reading the ten families page by page rather than as counts turned up a
set of defects that no earlier audit had caught, because every one of them
passes a length check.

**The heading was the city name and nothing else.** On all 36 local taxi
pages and all 22 outstation hubs the words "Local Taxi in" and "Outstation
Cabs from" were set as a small eyebrow paragraph above the heading, so the
page's only primary heading read "Agra". The service the page sells was not
in its heading at all.

**The sightseeing heading carried a strapline.** All 169 tour pages set the
line "a private car, a patient driver, your pace." inside the heading
element, so the heading a crawler reads was "Baby Taj & Mehtab Bagh Sunset
Toura private car, a patient driver, your pace." with the two run together.

**Stacked headings had no separator.** The one-way cab, airport terminal,
event and corporate pages build the heading from two lines, and the markup
put nothing between them. The text content came out as "Agra to DelhiOne-Way
Cab from ₹3,300", "Agra AirportKheria Civil Terminal" and "Concert &
Festival Transportationin Agra". A browser shows these on two lines; a
parser reading the text does not.

**The corporate pages named the industry and not the product.** The 140
city-by-industry pages were titled "Banks & Financial Services Transport in
Agra — Corporate" and headed "Banks & Financial Services transport in Agra".
Nobody types that. The formula had been written at 60 to 70 characters, so
the title helper cut away the "Corporate Cabs ₹11/km" clause on every one of
them before it rendered.

**The round-trip and outstation titles had lost their fare.** All 69
round-trip titles rendered as "Agra to Jaipur Round Trip Cab" and 21 of the
22 outstation hub titles as "Outstation Cabs from Ahmedabad", though both
formulas carry a fare. Tracing it through the helper showed the cause: a
guard added in Week 54 to drop a pipe segment that had been cut mid-word
(so that "Fortuner, Premium" would not survive as a half-named vehicle) was
also dropping the segment that held the page's only fare. The price
protection in the earlier step was being undone by the later one. The local
taxi titles were exposed to the same cut because they wrote the fare as
"Rs 1,499", which the helper does not recognise as a price.

**The event titles did not say transport.** The 108 event combination pages
were titled "Concerts & Festivals in Agra from ₹30,000", which reads as a
listings page for concerts. Five of the twelve event city titles were also
longer than the display budget and lost their qualifier.

**103 of the 169 sightseeing descriptions had no price.** The fare clause
was appended as the final sentence, and whenever the description ran past
155 characters the budget cut removed exactly that sentence.

**The informational pages reached the commercial families only through the
footer.** A census of links from the distance, blog, driving-guide, bus,
toll and fare families into the ten commercial families found the same count
on every page: one link to each family hub, from the sitewide navigation.
The corridor block on the distance and toll pages already links each route
to its own booking page where one exists (108 of the 206 distance pages
link to the same-corridor one-way cab, 119 to the corridor booking page),
but nothing on a Delhi to Agra distance page pointed at the Agra tours, the
Agra local taxi or the Delhi airport pickup.

## What changed

1. The title helper keeps a cut segment when it holds the page's only
   visible fare. This is a one-line guard inside the Week 54 step; the rest
   of the helper is untouched, and the full rendered census below confirms no
   title grew past the budget as a result.
2. Round-trip titles put the fare in the first segment: "Agra to Jaipur
   Round Trip Cab ₹5,940 | Same Driver Both Ways", which the helper shortens
   to the first segment on long city pairs. Local taxi titles, descriptions
   and schema write the fare with the rupee sign.
3. The local taxi and outstation headings now contain the service words,
   as a block inside the heading styled exactly as the old eyebrow was. The
   sightseeing strapline moved out of the heading into a paragraph with the
   same styling. The one-way, terminal, event and corporate headings carry a
   space between their two lines.
4. Corporate combination pages: an industry page is titled "{Industry}
   Corporate Cabs in {City} | ₹11/km" and headed "{Industry} corporate cabs
   in {City}"; a use-case page is titled "{Use case} in {City} | Corporate
   Cabs ₹11/km". Descriptions lead with the fare.
5. Event combination pages are titled "{Event type} Transport in {City}
   from {package price}" and their descriptions carry the price. The five
   over-length city titles were shortened in the data file.
6. Sightseeing descriptions keep the fare: when the description and the
   fare clause fit together the order is unchanged, and when they do not the
   fare clause leads and the description is what gets shortened.
7. A "Book at {Origin} and {Destination}" row was added to the corridor
   block on the distance, toll, one-way and round-trip pages, and as pills on
   the driving-guide pages: sightseeing tours and local taxi at the
   destination, airport taxi and the outstation hub at the origin. Each link
   is checked against the build manifest before it is emitted, the same way
   the corridor links are, so no link points at a page that does not exist.

Nothing in this phase rewrites page copy, changes a rate, retires a URL or
touches the distance and toll families' own titles and descriptions. Those
families' fares are covered by the regression gate below.

## Source checks before the build

The source regression gate (206 distance snippets, 44 trip-cost answers,
the shared factories), the technical gate (1,332 link destinations, 80
guided-tour descriptions) and the content gate (215 blog openings, 35
pilgrimage notes) all passed on the edited source. The new formulas were
run through the title helper directly before building:

```
36 | Agra to Jaipur Round Trip Cab ₹5,940
45 | Amritsar to Dharamshala Round Trip Cab ₹5,940
55 | Outstation Cabs from Ahmedabad | 50+ Routes from ₹3,300
46 | Local Taxi in Dharamshala | Hourly from ₹1,499
55 | Manufacturing & Industrial Corporate Cabs in Chandigarh
45 | IT Companies Corporate Cabs in Noida | ₹11/km
55 | Employee Pick-up & Drop in Agra | Corporate Cabs ₹11/km
57 | Concerts & Festivals Transport in Chandigarh from ₹30,000
38 | Wedding Transport in Agra from ₹15,000
```

The longest distance title after the helper change is unchanged at 58.

## Measured checks on the released build

Production build `yr_JGLuvZX8fevGDDExH9`, 4,411 generated pages, 4,369 in
the canonical census. The first build of this phase was audited and found
one new duplicate description: two full-day hill tours whose descriptions
had collapsed to the identical fare clause because the fare-first path
dropped the description as a whole sentence. That path now keeps a
word-boundary slice of the description instead, and the second build is
the one released.

| Check | Result |
|---|---:|
| Descriptions over 155 / titles over 60 | 0 / 0 |
| Distance descriptions retaining a fare | 206 / 206 |
| Duplicate titles / duplicate descriptions | 0 / 0 |
| Technical crawl issues, orphan pages, redirect link targets | 0 / 0 / 0 |
| Existing SEO check | 0 errors, 62 intent-review warnings |
| Mobile checks (360 px, 18 routes incl. nine Group 1 templates) | HTTP 200, no overflow, no script errors |
| Source, content and technical regression gates | Passed |

What the commercial families look like now, measured on the rendered
output before and after this phase:

| Family | Titles carrying the fare | Descriptions carrying the fare |
|---|---:|---:|
| Local taxi (36) | 0 → 36 | 0 → 36 |
| Outstation hubs (22) | 1 → 22 | 22 → 22 |
| Round trip (69) | 0 → 69 | 69 → 69 |
| One-way cab (169) | 152 → 167 | 169 → 169 |
| Corporate (149) | 9 → 108 | 126 → 126 |
| Sightseeing (169) | 150 → 150 | 66 → 169 |
| Event transport (129) | 108 → 96 | 0 → 108 |

Two of those rows need a note. The 41 corporate titles without a fare are
the nine city hubs, whose hand-written titles were left alone, and 32
use-case pages where even the short fallback did not fit; they still name
the product and the city. The event row went down, not up: twelve
"Exhibitions & Trade Shows" pages overflow the budget with the new word
"Transport" and the helper drops the price clause. That is a regression on
twelve pages and is corrected in phase 8 with a shorter label for that one
event type.

Headings: no local taxi or outstation page now has the bare city name as
its heading, and no sightseeing heading carries the strapline. Separators
were added to the stacked headings on 169 one-way, 9 terminal, 108 event
and 140 corporate pages. A site-wide scan with the same method then found
208 further pages, across the seasonal, same-day tour, trip-cost guide,
places-to-visit, station taxi and comparison templates, whose stacked
headings have the same fault. Those are a scripted change and are
scheduled for phase 8 rather than left.

Links: the "Book at {origin} and {destination}" row renders on 202 of 206
distance pages and all 57 toll pages (the four without are corridors whose
end cities have no bookable page), and the equivalent pills on 257 of 265
driving guides. One-way and round-trip pages carry the same row.

The outstation hero's tempo rate now reads ₹23/km, the rate the pricing
module and every rate table on the site use; it had said ₹24.

## Deployment record

- Archive: `triveni-week56-phase7-20261104201255.tar.gz` (400,613,098 bytes).
- SHA-256: `5f65f2df28752bd4d8928e9aeaf1eb76d10a1c3686d5db0345fe10df8e1ab5d0`.
- Previous-build backup: `/home/ubuntu/triveni-week56-phase7-20261104T201529Z/backup`.
- Activated at 20:16 UTC on 4 November (01:46 IST, 5 November). PM2 process
  `triveni` online; the server's build ID matches the archive; the local
  health loop passed after one connection-refused retry during the restart.
- Live verification over public HTTPS: 11 endpoints and 17 homepage JS/CSS
  assets returned 200 on the new build. A direct fetch of the local taxi,
  round trip, corporate and distance pages confirmed the new heading, the
  restored fare and the new booking row on the live site.
- The release receipt's activation log is empty for this phase: the Windows
  console could not decode the PM2 status table and the tooling discarded
  the output. The deployment itself completed; the release script now pins
  UTF-8 so later receipts keep the log.
- Server housekeeping: the four extracted upload archives in `/tmp`
  (1.5 GB) were removed. The four previous-build backups from this week
  (phase 4 at 5.6 GB, phases 5 to 7 at 2.9 GB each) remain and the disk is
  at 93%. Removing the superseded phase 5 and 6 backups would recover 5.8 GB;
  that is left for the owner to decide.

No traffic or ranking gain is claimed from this release.
