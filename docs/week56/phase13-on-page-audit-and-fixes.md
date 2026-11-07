# Week 56 phase 13: the deep on-page audit, and the half of it that was real

Scope: a page-level audit going below the ground already covered this week,
followed by the fixes. The audit was deliberately told not to re-examine
titles, descriptions, broken links, schema validity or heading presence,
because all of those were measured and corrected earlier in the week.

## The finding that reverses an earlier conclusion

Earlier in the week the corridor booking pages were examined and judged
healthy. The reasoning was that the Delhi to Agra page carries 2,893 words,
765 in-content inbound links, 22 subheadings on the right topics, a fare chart,
an enquiry form near the top and a title holding both the keyword and the
price. All of that is true and none of it was the question that mattered.

The question not asked was whether those 2,893 words were the same 2,893 words
as on every other corridor page. Measured by the share of each page's
five-word sequences that no sibling carries:

| family | pages | median words | median distinct | under 15% |
|---|---:|---:|---:|---:|
| corridor city-pair | 362 | 2,198 | 5.9% | 298 |
| tours with guide | 89 | 2,547 | 6.4% | 75 |
| language tour guides | 100 | 2,748 | 10.1% | 100 |
| tempo traveller | 372 | 3,530 | 11.4% | 273 |

The corridor family is the least distinct on the site, below the group-hire
families that took a whole phase to repair. Four passages, counted by page:

- 368 pages carried "All our drivers are police-verified with 5+ years of
  experience" word for word.
- 368 pages carried "Simply call us at 7668570551 or WhatsApp for instant
  booking".
- 322 pages carried the same sentence listing the vehicle types.
- 322 pages carried the same sentence on what the fare includes.

The last two are not only visible text. They are the answer strings inside the
question-and-answer structured data, so 322 pages shipped identical
machine-readable answers to the questions a searcher actually asks.

That is a better explanation of the commercial ranking problem than anything
offered earlier in the week. On the same corridors this site ranks 2.4 for toll
queries and 5.6 for fare queries but 10.6 for cab queries. The toll pages are
each genuinely about their own corridor. Three hundred and twenty-two of the
cab pages said the same thing.

All four are now written from the corridor's own record: its distance, its
drive time, and its own sedan, SUV and tempo fares. The fare question answers
in rupees for that route rather than listing categories.

## What else was fixed

**Eight templates whose heading dropped the term the page targets**, 182 pages.
The worst was 23 best-time pages whose entire heading was a city name, on
pages competing for a four-word informational query. Also missing: "how to
reach" on 30 pages, "itinerary" on 25, "package" on 15, the origin on 23 trip
cost pages, and the whole comparison on 20 bus-versus-cab pages. The railway
case was worse than short: four Delhi station pages shared one heading and two
Agra stations shared another, six pages between two strings.

**270 pages rendering the same subheading twice.** Where a family supplied no
question and its table title ended in a question mark, the table heading and
the answer heading resolved to the same string. Seven families were affected.
Each now carries a distinct question in the searcher's phrasing, which removes
the duplicate and gains a real second heading.

**176 pages that opened with a table above the heading.** A data table was
rendered as a sibling before the component owning the hero, so the first
heading in the page body was a table caption and up to 224 words of table sat
above the heading on a phone. The table is unchanged and still eligible for a
table snippet; only its position moved.

**The decorative arrow inside headings.** All 80 bus route headings extracted
as "Agra to → Ayodhya", which does not match the phrase "agra to ayodhya" that
someone types. The arrow is now drawn as an SVG, the same mark on screen,
contributing no text.

**The indefinite article**, "a Agra" and "a Udaipur", in five headings across
two templates.

**Photo alt text on 151 pages** read "Agra destination photograph 1" through 4.
The component's own comment explains why its caption names only the city: a
city photo is not evidence that a particular monument is pictured. That caution
is right about the caption and does not apply to the alt, because the filename
already records what the site believes the photo shows. The alt is now derived
from it, giving "Taj Mahal, Agra" and "Golden Temple, Amritsar", and falling
back to the numbered form where the filename is generic.

**The language guide pages.** Twenty of the hundred rendered "A English-speaking
guide" as their heading. The article is corrected, and three subheadings that
were identical on all 100 pages now name the language and the city and are
phrased as questions.

## Three findings that were not implemented, and why

This matters as much as the list above, because acting on all of them would
have been churn.

**6,199 spaces before a question mark on 1,701 pages.** Not real. The built
HTML reads `Cabs™</span>?` with no space and no comment node, and a browser
renders "Cabs™?". The space was introduced by the audit's own text extraction,
which replaced each tag with a space when flattening the markup.

**A split plural on 24 pages, "Agra in 2 Day s".** Not real either, and the
same cause. Reading the heading the way a browser does gives "Agra in 2 Days".

**3,838 empty alt attributes described as "not decorative".** Mostly wrong. The
largest group is 64-pixel thumbnails sitting inside a table row beside the
vehicle's own name, where an empty alt is the correct accessibility choice. The
262 flagged as hero images are background photographs inside absolutely
positioned wrappers, two of them already carrying an explicit hidden-from-
assistive-technology attribute, behind the text they sit under. Those are
decorative too. The related claim that 63% of alts carry no token from their
page's slug measured at 33.9% on an independent count.

The pattern across all three is the same: a text-level measurement reported a
defect that a structure-level reading disproves. Each was checked against the
built HTML before being accepted or rejected.

## What the audit confirmed is already right

Worth recording so the effort is not spent again. Anchor text is good: 17,882
distinct anchor strings across 97,095 in-content links, only 1.4% generic, and
no "click here" anywhere on the site. Heading depth is properly used, with more
third-level headings than second, and exactly one flat outline sitewide. The
nine templates that cover each city pair peak at 10.8% similarity to each
other, so there is no cannibalisation between them; the duplication is entirely
within families. Keyword placement in the first hundred words is strong almost
everywhere. One-way cab, airport transfer, toll cost and blog were each named
as templates to leave alone.

## Still outstanding from the audit's ranking

The tours-with-guide family at 6.4% distinct across 89 pages, question-phrased
subheadings on the 697 group-hire pages, more per-city substance on the 129
event transport pages, and length on the 39 blog posts under 500 words. None of
those is a defect; each is a writing task.
