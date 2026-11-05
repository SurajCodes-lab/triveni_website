# Week 55 Search Console refresh — 30 October 2026

## Source and limitation

Source workbook: `trivenicabs.in-Performance-on-Search-2026-10-30.xlsx`,
exported for the last three months (29 July–29 October 2026), Web search.

The `Pages` and `Queries` sheets each contain exactly 1,000 data rows. This is
again the Search Console export cap, not a full per-page report. The workbook
therefore refreshes priorities among visible pages but cannot measure coverage
or performance for pages outside the top 1,000.

## Refreshed priorities

| Family | Pages in export | Clicks | Impressions | CTR | Weighted position | Action |
|---|---:|---:|---:|---:|---:|---|
| Toll guides | 30 | 6,294 | 429,998 | 1.46% | 5.43 | Protect accuracy; improve only from verified official tariffs. |
| Station taxis | 37 | 1,087 | 97,162 | 1.12% | 6.44 | Review pages and query-to-page ownership before copy changes. |
| Tempo traveller | 103 | 1,766 | 90,874 | 1.94% | 9.89 | Continue per-corridor differentiation. |
| Bus routes | 41 | 609 | 75,132 | 0.81% | 14.52 | Monitor the attraction-data release. |
| Corporate service | 22 | 1,132 | 24,427 | 4.63% | 12.91 | Highest conversion rate; write city-and-subject variants next. |
| Tours with guide | 9 | 132 | 2,991 | 4.41% | 5.92 | Write per-tour content; language wiring alone is not sufficient. |
| Vehicle-hire route | 6 | 41 | 2,303 | 1.78% | 5.67 | Write route-specific decision content. |
| Event transport | 2 | 24 | 2,460 | 0.98% | 23.38 | Write city-and-event-specific content. |

Distance pages (307 rows, 3,537,876 impressions) and blog pages (74 rows,
1,467,172 impressions) remain the largest visible opportunity pools, but their
very low click rates indicate that each change must be tied to its query and
SERP intent rather than applied as a blanket template rewrite.

## Query evidence

The toll family has demand for exact expressway terms, including `yamuna
expressway toll price`, `delhi dehradun expressway toll charges`, and `agra
lucknow expressway toll`. The Delhi–Dehradun and Delhi–Haridwar records are
explicitly marked as planning estimates in `tollCostData.js`; their snippets
must not advertise their stored totals as live tariffs until official current
plaza schedules are verified.

## Completed after the original plan

The corridor resolver now falls back to the 272 existing route-description
records when a corridor has no `distanceData` record. It surfaces only the
repository's recorded road conditions, season, highlights and stops; it does
not infer reverse-direction facts. This extends the existing Week 55 route
content work while preserving the more specific `distanceData` record whenever
one exists.

## Still required

1. Obtain a Search Console API export (or filtered exports by family) without
   the 1,000-row limit.
2. Create reviewed, per-page writing for the Group A families; the report does
   not justify bulk-generated copy.
3. Verify official toll schedules before changing planning-estimate metadata.
4. Re-measure each family after a deployed, indexed change rather than claiming
   ranking movement from this export.
