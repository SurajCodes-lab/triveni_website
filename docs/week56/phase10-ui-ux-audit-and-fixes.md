# Week 56 phase 10: the user interface audit, and what it found

Scope: a design and usability review of the live site across every major page
template, at mobile and desktop, followed by the fixes. Requested on the
grounds that the pages should be right as well as findable.

## How it was audited

Fourteen templates were loaded on the live site in a real browser at 390 by 844
and at 1440 by 900, one page of each kind: the homepage, a distance guide, a
toll guide, a one-way route, a round trip, a city local hire page, an
outstation hub, a group vehicle route, a tour detail, a corporate page, a
wedding page, a blog article, the pilgrimage hub and the contact page. Sixty
five screenshots were captured and read, rather than relying on measurements
alone, because the questions being asked here are visual ones.

Eighty three per cent of this site's visitors are on a phone, so where a
finding differs between mobile and desktop, the mobile reading is the one that
decides its severity.

## What it found, and what was done

### The booking button on every page failed its contrast check

This was the most widespread defect found. The sticky bar pinned to the bottom
of every page on mobile has three segments: call, the booking button, and
WhatsApp. The booking button is the dominant one, at half the bar's width, and
it is the single control the whole site is designed to funnel taps into.

It was white text on an amber to orange gradient. Measured against the two ends
of that gradient, the contrast ratios were 2.15 to 1 and 2.80 to 1, where the
accessibility threshold for text that size is 4.5 to 1. Both ends failed, and
the label is 12px with a 10px price line beneath it. The two segments either
side of it passed comfortably, at 14 to 1 and 6.6 to 1. So the weakest, hardest
to read element in the bar was the one the business most wants pressed, on
every one of roughly 4,400 pages.

The fix keeps the brand amber and reverses the text to near-black, which
measures about 8.9 to 1. That is also what the desktop quote button already
does, so the two now agree rather than contradicting each other. The price line
went from 10px to 11px.

### The outstation hubs had no visible call to action at all on a phone

On the 22 outstation city pages the hero's quote button sat at 793 to 841
pixels down the page, and the fixed bottom bar occupies 782 to 844 at a higher
stacking order. The button was completely covered at the moment the page
loaded. The screenshot shows the mobile fold ending on a block of grey body
text with nothing actionable visible.

The cause was ordering rather than styling: a sixty word lead paragraph sat
between the heading and the buttons and pushed both of them past the fold. The
buttons now come first and the prose follows. Nothing was deleted.

### The seasonal banner's link was off the side of the screen

The banner strip at the top of every page truncates its text. Measured on a
390 pixel wide phone, its content is 603 pixels wide inside a 334 pixel box,
and the campaign link itself renders between x 527 and x 643. It was entirely
outside the viewport, invisible and impossible to tap, while the strip still
took a fixed 40 pixels from the top of every mobile screen to deliver it.

The whole strip is now the link, so a tap anywhere on it reaches the campaign,
with a small arrow replacing the clipped wording on narrow screens and the full
call to action still shown where there is room for it.

### Two primary buttons overlapped on the desktop homepage

The floating quote button sat at 1253 to 1416 across and 760 to 804 down, with
a stacking order of 50. The homepage booking card runs to 1280 across and 823
down, and its own search button to 1255 across and 798 down. The floating
button therefore covered a corner of the card and sat directly against a second
yellow button of equal weight, which is confusing rather than merely untidy. It
has been lowered clear of the card and dropped below the sticky bar in
stacking order.

### The contact page was showing a broken image where the map should be

The response carries a content security policy with no frame rule, so it fell
back to the default and the browser refused to load the Google Maps embed
outright. The console recorded the refusal on every visit. What a visitor saw
was a 356 by 256 light grey panel with a torn page icon, in the middle of a
dark layout, on the one page whose job is to prove the business is a real
business at a real address.

The policy is set at the web server rather than in the application, so it was
corrected there. A frame rule now permits Google Maps and the tag manager and
nothing else. The existing policy was backed up first, the configuration was
tested before being applied, and the server was only reloaded after that test
passed. Verified afterwards in a browser: the refusal messages are gone, the
map frame attaches and renders its content.

That change also quietly repaired a second thing. The tag manager's no-script
fallback frame was being blocked by the same missing rule.

## What was deliberately not changed

The audit was asked to say where the design is already right, and it did. Most
templates place their price above the fold, their phone number is tappable, and
the booking path is clear. The findings above are specific defects, not a case
for redesign, and nothing was altered beyond them.

## The second round of findings

The audit returned further items after the first five. These were fixed in the
same pass.

### The best-converting template had the faintest button on the site

On toll pages the only action in the hero was a translucent outline pill, white
text on a ten per cent white fill over a near-black photograph. In the mobile
screenshot it reads as a dark grey smudge and its label wraps onto two lines
inside the pill. The pilgrimage hub used the identical treatment over a busy
photo mosaic.

Meanwhile the round-trip, outstation and local hire templates all use a solid
amber pill for exactly the same job. So the weakest button on the site sat on
the family that converts best, and the templates disagreed with each other
about what a primary action looks like. Both now use the solid amber pill, and
the label gained a verb: "Get a toll-inclusive quote" rather than
"Toll-Inclusive Quote".

### Call and WhatsApp on the city hire pages were not links

On the 36 local hire city pages, both buttons were script handlers rather than
links. Call set the window location from a click handler and WhatsApp opened a
new window, which mobile Safari's popup blocking can discard.

The consequence is not cosmetic. A visitor got no long-press menu, no option to
copy the number, nothing at all before the page finished hydrating, and nothing
if the script failed. The neighbouring outstation template already did it
correctly with a real telephone link, so two adjacent city templates disagreed
on the most important interaction on the page. Both the hero pair and the
repeated action strip are now ordinary links with the tracking kept on the
click, and the now-unused handler was deleted rather than left behind.

### Every blog post was rendering two breadcrumb trails

The article page renders a breadcrumb, and each of the twelve layout components
renders its own as well. A reader saw "Home, Blog, article title" directly above
"Home, Blog, category", in two visual styles with two different endings, with
the category then repeating a third time as an eyebrow below. 13 duplicated
trails were removed across the layouts, keeping the single one the page itself
renders.

Removing them had the same line-ending trap that caught the heading work
earlier in the week: the first pass silently skipped every file saved with
Windows line endings and removed only seven of the thirteen. Discriminating a
breadcrumb from an ordinary "back to blog" link matters too, so only a
navigation block linking to both the home page and the blog index was treated
as a trail.

### Fixed furniture was taking a fifth of the phone screen

Measured at 390 by 844: a 40 pixel banner, an 80 pixel header and the 62 pixel
action bar, so 182 pixels, 21.6 per cent of the screen, were spent before any
content. The top 120 pixels of that carried a logo, a menu button and the
truncated promo line. The header row is now 64 pixels on phones and keeps its
original height from the small breakpoint upwards.

### Hero text was set at thirty to forty per cent white over bright photographs

Across eight template families the hero eyebrow, tagline and statistic labels
used white at 30 and 40 per cent opacity, and the small capital labels above
prices were 10 pixels at 30 per cent. On the city hire pages that meant the
word introducing the price was effectively invisible against a bright sky
photograph, and the eyebrow carrying the page's subject was in weak grey while
the city name beside it was full white. 112 of those were lifted to 60 and 70
per cent.

### Tables had their horizontal scroll switched on at the wrong breakpoint

Twelve table wrappers across eleven files enabled scrolling only from 640
pixels upwards, so the one width at which a fare table actually overflows was
the case with no scroll container. Nothing is clipped today because the current
tables fit, which is why it had not been noticed, but the guard was inverted
and would have failed the first time a column was added. All twelve now scroll
at every width.

### The sticky bar was truncating its own message

The booking button is 195 pixels wide and was rendering the page title into it,
so live pages showed "Book Agra to Jaipur roun...", "Book Outstation cab
fro..." and "Book Banks & Financial S...". The one element guaranteed to be on
screen was cutting itself off mid-word. A short page label still reads
naturally and is kept; anything longer now falls back to the plain action,
because a complete short phrase beats a truncated specific one.

## Findings recorded but not acted on

Four items were left, with reasons rather than silently dropped.

The same route shows three different drive times. Delhi to Agra reads four to
five hours on the homepage card, three to four in the distance page hero, and
three in that same page's statistics card further down. That is a data
consistency question about which field is authoritative, and picking one
without checking which is correct would just standardise a possibly wrong
number.

The one-way pages advertise a saving equal to the full fare, so a page showing
a sedan at a given price also shows a green chip claiming a saving of exactly
that amount. The logic is defensible, since the return leg is not paid for, but
as rendered it reads as either an error or an inflated claim. Rewording it is
a pricing-presentation decision for the owner.

Heading sizes have no system on desktop, ranging from 96 pixels down to 24
across eight families, and the primary action carries seven different labels
across templates. Both are real, and both are a design-system decision rather
than a defect fix, so they are recorded for a deliberate pass rather than
changed piecemeal here.

## The third round, where the audit stopped being about design

The last findings were not styling problems. They were claims the site makes
that are not true, and the interface audit happened to be the thing that walked
into them.

### The wedding pages contradicted the rest of the site, twice

The fold carried "5000+ Vehicles" and "10000+ Happy Couples" as its trust row.
Everywhere else the site states a 500+ vehicle fleet, so the wedding family was
claiming ten times the fleet the rest of the site claims. The same family's own
description says 500+ weddings, against ten thousand couples in its own hero.
Both figures were also the only numbers above the fold, because unlike every
other template this one showed no price there at all.

The fleet figure now matches what the site says elsewhere, the couples claim is
replaced by the starting price the fold was missing, and the "4.9 from 10,000+
celebrations" line on the hub now reads 354 Google reviews.

### The invented review count was still live in nine places

Weeks 52 and 53 established that 10,000 was never a counted figure, removed it
from the structured markup, and left a comment in the reviews badge explaining
why: the Google Business Profile shows 354.

It survived everywhere it was attached to the rating rather than standing on
its own. The sitewide meta description, on every one of 4,400 pages, read
"4.9★ from 10,000+ riders". The three competitor comparison pages carried a row
headed Google Rating whose value was "4.9★ (10,000+)", set beside a competitor's
real rating, which makes it a false factual comparison rather than loose
marketing. The reasons page claimed "10,000+ genuine reviews" in as many words.

Nine of those now carry the verified 354. The shortened sitewide description
measures 149 characters, inside the display budget.

What was left alone, deliberately: claims about trips, rides and travellers
served rather than reviews. "10,000+ trips" is a volume claim a ten-year-old
operator may well be able to stand behind, and it is not mine to decide. They
are listed for the owner to confirm or correct.

### The corporate intro did not parse on roughly 140 pages

The planning sentence joined the first commute corridor to the entire
multi-sentence industry paragraph, so the Agra page read "Local planning begins
with Sanjay Place, the commercial and office centre. Tourism and hospitality
above all, leather and footwear manufacturing, foundry and engineering work..."
An industry list grafted onto a planning cue, and clipped mid-comma in the hero
card. It was the clearest auto-generated tell on the site, on the family the
file's own comment records at 2.2% unique content. The cue now takes the
corridor only and the wider context stands as its own sentence.

### Smaller corrections

The floating WhatsApp button carried a permanent red unread badge with an
endless ping animation, on a button where no message is ever waiting. It told
the visitor something untrue and kept the compositor busy on every page. It is
gone.

The distance family's most-read line wrapped mid-value, rendering "3-" and then
"4 hours", because the hyphen inside a duration is a legal break point. Each
segment is now unbreakable.

The tour detail page was the slowest template measured, at 5.1 seconds to
largest paint, from a full-width hero at image quality 88 where the rest of the
site uses 75. It now matches.

## What the audit found already working

Worth recording, because it was checked rather than assumed. Layout shift is
effectively zero across all fourteen templates, between 0.000 and 0.018 against
a 0.1 threshold, which the comments in the sticky bar component show was
deliberate engineering. No page overflows horizontally at 390 pixels. No broken
images anywhere. The sticky bar correctly reserves bottom padding so no content
is trapped behind it, which was the failure most expected and not found.

Three templates were judged genuinely well designed and are the right reference
for the rest: the tour detail page, the round trip route page, and the toll
page's short-answer block, which was called the best content module on the site
and is worth porting to the distance and one-way families.

## Server housekeeping for this release

Disk on the application server was at 93% before this release, with four
previous-build backups from the week holding 11.7 GB between them. A release
needs roughly 3.3 GB transiently, which would have left under a gigabyte free
and risked the same resource pressure that produced the morning's gateway
timeouts.

The oldest backup was removed before deploying, on the owner's standing
instruction to clear stale ones. It held build `b7D0r-cZAIrdqLj_ZoCd8`, three
releases behind what was live. Its identifier was read and compared against
the running build before anything was deleted. Three rollback points were
kept, and the uploaded archive was cleared from the temporary directory after
activation.
