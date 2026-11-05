# In-depth SEO findings and fix queue

This is an implementation audit, not a prediction of ranking gains.
The initial canonical-page crawl checked 4,369 pages in build
`er8VglKrFageylBEjS0cx`. Explicit redirect sources were excluded.

| Check | Measured finding | Action / status |
|---|---|---|
| Broken internal links | 0 | Preserve this gate in later phases |
| Invalid JSON-LD | 0 | Continue checking syntax and visible/schema agreement separately |
| Missing/multiple primary headings | 0 in canonical-page audit | Preserve during edits |
| Duplicate titles | 0 | Phase 4 passed; preserve routes and fares |
| Over-budget snippets | 0 after phase 4 | Deployed and publicly verified |
| Homepage canonical slash | Equivalent URLs | Audit classification corrected; no unnecessary site change |
| Duplicate descriptions | 4 groups on guided-tour pages | Use truthful tour identity and retain the fare |
| Pages without incoming links | 18 | Add links from contextually relevant pages |
| Internal links using redirects | 796 distinct targets | Resolve to final destinations at shared link rendering/helpers |
| Sitemap destination/noindex errors | 0 in the generated sitemap checked | Preserve the gate; also verify the live response |
| Answer selectors | 302 unmatched files in the initial metadata census | Shared component defects fixed in phase 5; counts include booking screens |
| Article answers | 88 needed new short editorial copy; other passages supported by existing content | Written and under phase 5 validation |
| Pilgrimage content | 35 pages weak against closest family sibling | Added 35 address-keyed planning notes; measure before release |
| Mobile blog presentation | Fare article could inherit monument layout and an unsupported heritage badge | Corrected before phase 5 deployment |

## Important distinctions

- The 18 `/tour-package/*/book` pages in the answer-selector gap are booking
  screens. Do not count them as 18 missing destination guides or add generic
  tourism prose to a booking workflow.
- A family-intent competition warning is a review candidate, not proof that a
  page must be merged. City hubs, hourly local hire, outstation departures and
  tariff references serve different tasks. The existing keep-pages policy is
  retained; no blanket noindex or consolidation is introduced.
- The four guided-tour description groups include overlapping published offers.
  New metadata must describe their real identity; it must not invent different
  inclusions to make the strings look unique.

## Additional accuracy issues being reviewed

The guided-tour source contains priority-entry wording and placeholder itinerary
stops such as "monument 1". These need correction against the actual published
tour stops and official visitor arrangements. A nominal lead-guide Person node
also needs review because a role label is not evidence of an identified person.

The toll template presents FASTag cashback percentages as an ongoing benefit.
The official records found describe historical financial-year promotions, so
current generic cashback promises need to be removed or separately evidenced.

The Tempo Traveller pilgrimage component carries approximate 2026 opening
dates. These need correction against official temple/tourism information or a
clear instruction to consult the current official calendar.

Sources under review:
[Taj Mahal visitor FAQ](https://tajmahal.gov.in/faqs.aspx),
[official night-viewing guidance](https://tajmahal.gov.in/night-view.aspx),
[PIB FASTag promotion record](https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=181746),
[Uttarakhand registration and temple information](https://registrationandtouristcare.uk.gov.in/).

## Content measurement

`week56-content-audit.py` uses seed 56, a 600-page sample and a 40% furniture
threshold, then measures directional containment against the closest sibling.
The pre-phase-5 baseline is 237 pages below 10% distinct text and 655 below 15%.
These figures use this script's cohort and estimator; do not subtract them from
the older plan's differently measured 321 and 696.

The first phase 5 build raised the Char Dham median from 14.046% to 17.540%
under this method, with pages below 10% falling from 15 to 10. Guided tours
remain a content priority. Further final-build measurements are required before
closing the content workstream.
