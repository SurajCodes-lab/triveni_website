# Week 56 implementation and deployment record

Updated: 5 November 2026. Source application: `D:\Desktop\triveni_website`.
Handoff folder: `D:\Desktop\triveni_next\2.0\week56`.

## Confirmed work already implemented

| Phase | Implementation | Evidence |
|---|---|---|
| 1 | Description budget reduced to 155; speakable selectors corrected | Commit `db46a40`; `snippet-budget-and-speakable.md` |
| 2 | Assistant directory descriptions and balanced page selection | Commit `053b07d`; `assistant-directory-described.md` |
| 3 | 53 supplemental corridor records; distance-description fare restored | Commit `8e6e661`; `corridor-records-and-fare-regression.md` |

Production and the starting local build shared build ID `-U7rEv6vAPj0Y9y1UZX2Z`.
Production PM2 process `triveni` was online when checked on 4 November.

## Phase 4: remaining metadata and pricing accuracy — deployed

- Next metadata descriptions and long titles now pass through the established
  budget helpers in 252 route/layout files. Full visible text is preserved.
- Trip-cost pages describe fare plus toll as a subtotal rather than an
  all-inclusive price, with parking, state entry and overnight charges separate.
- Toll pages use the data record's estimate flag, including reverse routes,
  instead of recognising only two hardcoded forward slugs.
- Final production build generated 4,411 pages and completed postbuild checks.
  Build ID: `er8VglKrFageylBEjS0cx`.
- Full rendered snippet checks: zero descriptions over 155, zero titles over
  60, all 206 distance fares retained. Regression gates and the existing SEO
  check pass. **Deployed and verified over public HTTPS**: 11 endpoints and
  16 homepage JS/CSS assets. See `phase4-implementation-and-deployment.md`.
- Deployment tooling stages the release, checks SHA-256, preserves existing
  public assets and old hashed JS, backs up the preceding build, and restores it
  automatically if activation or health checks fail.

The initial local baseline audit was interrupted by the build clearing `.next`.
A separate read-only production audit initially ran out of its Node heap; its
string retention was corrected and the production baseline was saved to
`implementation/records/before.json`. Neither failed attempt changed production.

## Phase 5 — deployed

- Corrected the two shared answer components so their real answer paragraphs
  use the selectors already declared in page schema.
- Wrote 88 address-keyed blog answers. Promoted supported existing article
  passages for other records. All 215 source records have an opening answer;
  all 213 built blog pages and 44 trip-cost pages now have identifiable answers.
- Added 35 address-keyed pilgrimage planning notes. Corrected mobile article
  presentation after Chrome checks.
- **Deployed and verified**. Build `b7D0r-cZAIrdqLj_ZoCd8`. See
  `phase5-implementation-and-deployment.md` for results and release evidence.

## Phase 6 — deployed

- Canonical link wrapper and shared helpers resolve 1,332 exact redirects to
  their final destinations while preserving queries, fragments and object hrefs.
- Added relevant incoming links for the 18 pages identified by the crawl audit.
- Wrote 40 guided-tour planning notes and surfaced existing language/city
  commentary records on 40 other guided-tour pages.
- Guided-tour metadata now has 80 distinct descriptions that retain a price.
- Removed generic lead-guide Person claims, unsupported priority-entry wording,
  placeholder itinerary stops and generic FASTag cashback promises.
- Verified 2026 pilgrimage opening dates against the government portal.
- Technical crawl on the final build: 0 redirect link targets, 0 pages without
  incoming links, 0 duplicate descriptions. **Deployed and verified over public
  HTTPS on 5 November** (11 endpoints, 17 homepage assets). Build
  `NGQlXljSzdJiwwr9kRhFo`. See `phase6-implementation-and-deployment.md`.

## Phase 7 — deployed

- Rendered-census review of the ten Group 1 families found heading and title
  defects that pass every length check: local taxi and outstation headings
  were the bare city name (58 pages), the sightseeing strapline sat inside
  the heading (169), stacked headings had no separator, corporate pages named
  the industry rather than the product (140), round-trip and outstation
  titles lost their fare to a Week 54 helper guard (90), event titles did
  not say transport (108), and 103 sightseeing descriptions had no price.
- All corrected at the template layer; the title helper now keeps a cut
  segment that carries the page's only fare. The corridor block on distance,
  toll, one-way and round-trip pages and the driving-guide pills now link to
  the destination's tours and local taxi and the origin's airport taxi and
  outstation hub, existence-checked. Outstation hero tempo rate aligned to
  the ₹23/km rate card.
- **Deployed and verified over public HTTPS.** Build `yr_JGLuvZX8fevGDDExH9`;
  11 endpoints and 17 homepage assets. Carried into phase 8: twelve
  exhibition-transport titles that overflow and lose the price, and 208
  further stacked headings without a separator found by the site-wide scan.
  See `phase7-implementation-and-deployment.md`.

## Phase 8 — deployed

- Classified the 102 pages that still had no identifiable answer: 9 are
  policies, hubs and the quote form and need none; 56 are individually
  written route files; 37 render one of six shared templates.
- Wrote 56 page-specific answers and derived 37 more from the records those
  templates already render. A gate checks all 63 figures in the written
  answers against their own page source; all are supported.
- Pages with no identifiable answer fell from 102 to 9, unmatched answer
  selectors from 109 to 8, and run-together headings from 208 to 0. The 12
  exhibition titles carried over from phase 7 now keep their package price.
- Build `XdcvdKsqxVTECMqUMKuJs`. All audits, gates, the SEO check and 27
  mobile routes pass. **Deployed and verified over public HTTPS** on
  5 November: 11 endpoints and 17 homepage assets. The superseded phase 4
  backup was removed first on the owner's instruction, recovering 2.8 GB.
  See `phase8-implementation-and-deployment.md`.

## Phase 9 — deployed

- Section 6 of the plan, the content differentiation work, taken to the three
  group-hire families where two-thirds of the problem sat.
- Found the real cause: a corridor page rendering written prose measures around
  17.5% distinct and one rendering none measures under 7%. 107 journeys
  covering 307 pages had none, and a further 41 had prose written per
  destination and shared word for word across every origin.
- 88 journeys written, each specific to the city the drive starts from, 59 for
  routes with no prose and 29 for routes that were sharing it. Pages below 10%
  distinct fell from 122 to 44 and below 15% from 395 to 269.
- Rewriting the shared text also removed a factual error: four Amritsar pages
  were telling groups to expect mountain roads on a route that is flat
  throughout.
- Build `zvFnif-P7Hp83Fjq0avlO`, deployed and verified over public HTTPS. See
  `phase9-implementation-and-deployment.md`.

## Phases 10 and 11 — deployed

- Phase 10, the interface audit: 13 fixes across 14 templates, including the
  booking button that failed contrast on all 4,400 pages, call and WhatsApp on
  36 city pages that were script handlers rather than links, duplicate
  breadcrumbs on every blog post, and 112 pieces of hero text at 30 to 40%
  white. It also found nine false review-count claims, including one in the
  sitewide meta description and three in competitor comparison tables; all now
  carry the verified 354. Build `dVtmCzzfeEqQ4fLzM1Z-A`.
- Phase 11, internal linking and entity schema. Counting only links inside page
  content, the commercial hubs were starved: cab service 28, taxi fare 18, fare
  calculator 0, against tempo traveller 1,049 and one-way cab 994. The homepage
  linked none of the starved hubs and two of its cards pointed at the wrong
  page. Pages carrying a contextual link into the cab service family went from
  28 to 1,093 and into taxi fare from 18 to 855. Four files redeclaring the
  business entity under the sitewide identifier were page-scoped. Build
  `4Skrx_DQ4GFsP8AzSh1dq`.
- Both deployed and verified over public HTTPS. See
  `phase10-ui-ux-audit-and-fixes.md` and
  `phase11-internal-linking-and-entity.md`.

## Phase 12 — deployed

- The two thinnest head-term hubs, cab service and taxi fare, rebuilt on the
  shape their siblings already use. Both were 130 words with no service, offer
  or fare markup, targeting terms that return no impressions.
- Content inside the main element went from 130 words to 765 and 898, with 20
  and 36 table rows, every figure read from the family's own records. Both now
  emit Service and AggregateOffer with a real price range, plus FAQPage.
- A placement fault was caught by measurement rather than by inspection: the
  first build rendered the sections outside the main element, where a text
  search found them but a structural one did not.
- Build `5onaNK_2B1YDUWYURcnZY`, deployed and verified. See
  `phase12-head-term-hubs.md`.

## Phase 13 — deployed

Build `QrGHm32r7AsLovwg6SlEP`. The deep on-page audit and its fixes: the four
corridor passages carried verbatim by 322-368 pages, head terms restored to the
H1 on eight templates (182 pages), 270 pages rendering one subheading twice, 176
pages opening with a table above the heading, the decorative arrow in 80 bus
headings, photo alts on 151 pages, and the language guide pages' article and
shared subheadings. Three audit findings were rejected after checking them
against the built markup. Full record in
`phase13-on-page-audit-and-fixes.md`.

## Phase 14 — deployed

Build `W_1pAnfon-NSGyanKDFn7`. The content-differentiation workstream, plus the
assistant fact-consistency and toll-labelling verification items.

The phase opened by disproving the measurement phase 13 had used to prioritise
it. Ranking families by the share of five-word sequences no sibling carries is
confounded by family size, because a sequence counts as shared if any sibling
has it. Held at 85 pages per family, the corridor family measures 22.2% rather
than 6.2% and is not the least distinct family on the site. That conclusion in
phase 13 was wrong and is corrected in `phase14-differentiation-and-the-measure-that-misled-it.md`.

Measured instead by block-level duplication, which names the paragraph to
rewrite: the corridor family's last two shared paragraphs and five guided-tour
answers were rewritten from each page's own record, one of which was also
factually wrong (the Taj Mahal's Friday closure was asserted on all 80
guided-tour pages, including cities nowhere near Agra; it now appears on the 50
tours that actually include it). The group-hire profile headings across 1,069
pages now name the city or route. A duplicated word was removed from the
Maharaja fare table on 347 pages. Shared-block share fell from 31.7% to 23.0%
on the guided tours and 16.2% to 12.8% on the corridors, with both families
gaining words rather than losing them.

Char Dham (47.4%), trip cost (38.5%), the language guides (22.6%) and tempo
traveller (34.8%) were measured and deliberately left alone: their shared text
is mandatory pilgrimage information, fare-component definitions, guide-licensing
facts and one vehicle description, all correct to be identical. Event transport
is thin (495 median words) but shares almost nothing; the depth it needs is
per-venue operational detail that is not in the records, so it is recorded as a
data request rather than padded.

Toll estimate labelling: the visible text and every structured-data answer on
all 58 toll pages were already hedged; two schema description strings were not,
and now are. Seat counts across all 712 group vehicle pages were checked against
each page's own capacity claims with no mismatches. Two further findings were
rejected as extraction artefacts.

## The week's client report

A 64-page report covering the whole week is at
`D:\Desktop	riveni_next.0\week56\Week-56-Report.pdf`, with the editable
source alongside it as `Week-56-Report.docx` and `week56_report.md`. Built with
the established weekly report design via
`plan-builder/render-week56-report.py`, then converted with
`plan-builder/docx-to-pdf.py`.

Twenty-seven chapters, organised by the kind of problem solved rather than by
the order the work happened in, each implementation described through the same
six questions: what was missing, what changed, where it appears, why it is
useful, how far it reaches, and what the change does not claim.

The report carries no build or deployment notes of any kind, no traffic figures
and no growth target, no working dates and no forecasts. A check script verifies
each of those against the rendered document rather than against the source. In
place of traffic figures it opens with the scale of what was examined — every
one of the 4,369 canonical pages read in full for titles, headings and answers,
97,095 content links, 1,255 pages measured block by block, 712 checked for seat
consistency — because effort is what the client should read there. It states the withdrawn distinctness
conclusion at full length, lists all five findings that were investigated and
rejected, and names the two faults in the verification pipeline itself.

## Market-pricing request

The owner additionally requested market research and price updates on
4 November. Comparable operator rate cards are being checked by vehicle,
capacity, minimum billing and inclusions. Existing standard-car rates are within
the observed competitive listings. Premium-model inconsistencies and local
package consistency are being reviewed for a separate pricing release.

## In-depth SEO findings so far

The technical crawl audit found no broken internal links, redirect loops,
invalid JSON-LD or duplicate titles in its checked corpus. It found 18 pages
without incoming links, four duplicate description groups on guided tours, and
796 distinct internal link targets going through redirects. The reported
homepage canonical slash difference is equivalent and has been removed from
the audit's defect classification.

The original answer-gap counts include booking forms. Do not report every
unmatched selector as a page needing editorial copy; classify the actual URL
and visible content first.

## Remaining plan work

| Workstream | Status / next action |
|---|---|
| Remaining individual snippets | Clear: 0 titles over 60 and 0 descriptions over 155 across 4,369 pages on the phase 14 build |
| Answer passages | 102 root pages without a marker classified: 96 individually authored pages need a written answer (phase 8); 6 are policies/hubs |
| Commercial family SEO | Phase 7 deployed; phase 8 carries the 12 exhibition titles and 208 stacked headings |
| Content differentiation | Assessed and closed in phase 14. Guided tours and corridors fixed; Char Dham, trip cost, language guides and tempo traveller measured and deliberately left as-is (shared text is mandatory or definitional); best-time measured clean at 8.5% |
| Assistant fact summaries | Done in phase 14: 712 group vehicle pages checked, no seat-count mismatches |
| Toll accuracy | Done in phase 14: visible text and schema answers were already hedged on all 58 pages; two schema description strings corrected |
| Search measurement | Find available exports/access, report per-family coverage and translated-result limits |
| Outreach | Draft only; send only after the owner reviews and explicitly authorises each email |
| Owner inputs | Fortuner rate, Lonely Planet confirmation and adventure pricing must be supported by supplied evidence; do not invent confirmations |

The original plan's claim of 1,753 unmarked answers was superseded by the
correction in `snippet-budget-and-speakable.md`. Its 307 unmatched pages are a
historical baseline and must be remeasured, not reported as current without a
rendered audit.

Every later phase must have its own build, checks, deployment receipt and live
verification before being marked complete. Implementation does not establish
traffic gains; traffic outcomes need subsequent Search Console data.
