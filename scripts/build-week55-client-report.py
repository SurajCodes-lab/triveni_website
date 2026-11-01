from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from pathlib import Path
import os

OUTPUT = Path(os.environ.get('WEEK55_DOCX_OUTPUT', 'docs/Week-55-Client-Report.docx'))

NAVY = '16324F'
BLUE = '1D70A2'
TEAL = '188B8C'
LIGHT = 'EAF3F8'
PALE = 'F4F8FA'
GREY = '5B6870'
AMBER = 'FFF3D6'

EXPLANATIONS = {
    'The route-planning improvement': [
        'Before this work, a visitor could land on a route page that knew the origin and destination but did not make enough of the journey knowledge already held by the business. The result was a page that could feel like a thin booking entry point rather than a planning answer.',
        'After the change, the page can lead with the practical information the visitor needs before choosing a vehicle: what sort of journey it is, what may be worth noting on the way, and whether there is a maintained planning point. The booking conversation is then better informed because the page has already answered the first travel question.'
    ],
    'What changed on route pages': [
        'The important distinction is between adding information and repeating words. Week 55 did not attach the same road-trip paragraph to every URL. It made a controlled connection between a route page and its own maintained route record, so the displayed detail remains relevant to that journey.',
        'For the client, this creates a more credible content base. When a route record is improved in future, the relevant page can reflect that improvement without a separate manual rewrite across multiple vehicle and journey templates.'
    ],
    'Why the fallback matters': [
        'A fallback is useful only when it is constrained. Here, it prevents existing route knowledge from being wasted while still protecting the most detailed source. It is therefore a coverage improvement, not a shortcut around content review.',
        'In practical terms, a visitor receives a route-specific answer more often, while the business retains the ability to improve the underlying route record over time. The system does not silently turn an incomplete record into a confident-sounding travel claim.'
    ],
    'Where route detail becomes visible': [
        'This shared approach avoids the common problem of similar pages drifting apart. A route note belongs to the route, and compatible page families can use that one maintained source instead of maintaining several copies of the same fact.',
        'The result is consistency without sameness: the rules are common, but the visitor only sees the information that is available for the route they have chosen.'
    ],
    'Vehicle-hire route pages': [
        'The previous gap was particularly relevant for group travel. Someone comparing a 12-seater is not only asking about seats; they are also judging whether the journey itself is suitable for the group, luggage and planned stops.',
        'By bringing the same route context into this template, the page now supports the vehicle decision with journey information. This is a practical improvement to the enquiry path, not a statement that a vehicle is available on a particular date.'
    ],
    'Why the 12-seater change is specific': [
        'The change is deliberately narrow because that is what makes it maintainable. It fixes the template that had been missed, using the same data pathway as the comparable pages, instead of creating a separate set of copy for one vehicle type.',
        'That means future route updates stay joined to the same source. The business does not need to remember that the 12-seater page carries an independent version of route information.'
    ],
    'Corporate transport pages': [
        'The original opening could make a city-specific corporate page sound interchangeable with a page for any other city. That is unhelpful to an operations manager who wants to recognise their local movement pattern quickly.',
        'The revised opening gives the reader a reason to continue: it identifies the local operating context that is relevant to that service subject. It is not a promise of a bespoke contract; it is a clearer explanation of the planning situation the page addresses.'
    ],
    'How corporate context is selected': [
        'This selection logic matters because local details should appear for a reason. An airport-access note belongs on an airport-transfer page; a shift pattern is more useful on employee or shuttle transport; an industry mix is relevant when the page is discussing that industry.',
        'The visitor therefore sees a more coherent opening. The business benefits because the content is traceable to the city record and can be reviewed whenever the local operating context changes.'
    ],
    'Corporate pages: what was not added': [
        'This restraint protects the client. Corporate pages can lose credibility quickly when they imply named customers, exact turnaround times or guaranteed service levels without evidence. The work improves relevance without creating those liabilities.',
        'It also defines the next sensible step: where a page needs deeper local depth, write it as reviewed editorial content for that city and service, not as an automated claim applied everywhere.'
    ],
    'Bus versus cab comparison pages': [
        'Before the new guide, the visitor could see information but still had to convert it into a decision alone. That is a missed opportunity on a comparison page, because the visitor has arrived specifically to understand which option fits their circumstances.',
        'The guide now makes the trade-off explicit. It does not push every reader towards a cab; it explains the conditions in which either option can make sense, which is more useful and more trustworthy for a planning decision.'
    ],
    'How the trip-choice guide works': [
        'The placement after the options table is intentional. The reader first has the factual context, then receives a direct explanation of how to think about the choice. This is easier to follow than separating facts and advice across distant parts of the page.',
        'Because the guide is maintained per route, it can be reviewed as the route information evolves. It is not a generic sales message triggered only by distance or a lowest-price comparison.'
    ],
    'Why this improves comparison pages': [
        'For a family, a group organiser or a traveller carrying luggage, the right choice often turns on circumstances rather than a single price. The added guidance acknowledges those circumstances instead of treating all journeys as interchangeable.',
        'The commercial value is indirect but real: a clearer page should lead to a better-qualified enquiry. The report does not claim that result has happened yet; it identifies the visitor problem the implementation removes.'
    ],
    'Event transport pages': [
        'An event page needs to explain the local planning context, otherwise the city-event combination can feel like a reused shell. The new section gives the visitor a clearer sense of why movement in that city should be planned as part of the event.',
        'It remains appropriately cautious. The page is not a live event noticeboard, and it does not imply that venue access, tickets or event schedules have been confirmed by Triveni Cabs.'
    ],
    'What city-event context adds': [
        'The benefit is relevance at the right moment. A person who selects an event in a particular city sees the city information that supports that decision, rather than an explanation that could have appeared on any event page.',
        'This provides a foundation for future editorial improvement: more city-event detail can be added only after it is verified and assigned to the correct maintained record.'
    ],
    'Religious tour pages': [
        'The earlier layout asked a visitor to read further before learning the basic shape of the trip. For a multi-stop religious journey, that structure is often the first thing a family or organiser needs in order to decide whether to enquire.',
        'The revised layout places the route and first itinerary stages near the main answer. It makes the page more transparent about the journey being proposed without turning the early section into an unreviewed promise about access or timings.'
    ],
    'Why itinerary placement matters': [
        'A route and itinerary are the evidence that a tour page is describing a journey rather than only a destination category. Moving them earlier helps a visitor understand the sequence, pace and planning character of the offer.',
        'This also reduces ambiguity for the sales conversation. A visitor can arrive with a clearer understanding of the maintained plan, while any final operational details can still be confirmed at enquiry stage.'
    ],
    'What religious-tour visitors can understand faster': [
        'The change answers the first three questions a reader usually has: where does the route go, how does it begin, and is this clearly a planned multi-stage trip? It does so with the existing itinerary instead of creating a new generic narrative.',
        'This is useful for the client because it makes the content more transparent while preserving a clear source of maintenance. If an itinerary changes, the record is the place to review it.'
    ],
    'Guided-tour pages': [
        'Before this work, the page held the ingredients of a fit decision in separate fields. A visitor had to connect duration, stops, vehicle and seats themselves. That is avoidable friction on a page intended to help choose a tour.',
        'The fit check brings those ingredients together in plain language. It helps a visitor understand whether the listed arrangement is broadly suited to the group and the sightseeing plan before a booking conversation begins.'
    ],
    'What the guided-tour fit check considers': [
        'The check does not pretend to know live conditions. It uses the stable planning inputs already held by the page. That gives the reader useful guidance while keeping the boundary between a published itinerary and a confirmed operational arrangement clear.',
        'For the client, the value is that guidance is linked to maintained fields. A change to seats, vehicle or itinerary can be reviewed in the source record rather than by hunting through manually written page copy.'
    ],
    'Why the fit check is a better answer': [
        'A page that only lists specifications can be technically complete and still leave the visitor unsure. The fit check turns those specifications into the practical conclusion the visitor is looking for: whether the arrangement appears to suit the trip.',
        'It also creates a responsible escalation path. Where the listed arrangement is not a fit, the page points toward considering a different booking rather than encouraging an unsuitable selection.'
    ],
    'Station-taxi structured-data correction': [
        'This is an accuracy correction rather than a visible copy enhancement. It matters because search systems may use structured data to understand what a page represents. A repeated location field that is plainly wrong weakens that understanding.',
        'Removing the incorrect universal coordinate is the responsible action. It is better to leave an unsupported field absent than to fill it with a value that makes the data look complete but makes the page less truthful.'
    ],
    'Duplicate travel-by-car routes': [
        'The visitor problem with aliases is subtle but important: two addresses can lead to what is effectively the same route, leaving unclear which page should be shared, updated or treated as the main reference.',
        'The redirects establish one clear destination for each corrected alias. This gives users a cleaner experience and gives the website a more disciplined way to maintain the route content over time.'
    ],
    'Why redirects are a hygiene improvement': [
        'A redirect does not create new content, but it removes unnecessary duplication. That is why it belongs in a quality report: it helps ensure the site presents one primary route page instead of multiple competing versions.',
        'The important limitation is timing. Search systems need to revisit the URLs before any external effect can be observed, so the work should be reported as implemented rather than as an achieved ranking outcome.'
    ],
    'Editorial outreach: purpose and boundary': [
        'The outreach was planned as a small quality exercise, not a volume exercise. Each contact has a reader-relevant angle and a clear editorial boundary, which is more likely to protect the brand than sending the same link request to a large list.',
        'For the client, the honest status is simple: five messages were sent. Any stronger statement—such as a placement, link, referral or traffic benefit—must wait for a real publisher response.'
    ],
    'How the outreach list was selected': [
        'The screening criteria are as important as the list itself. A publisher has to be relevant, have an identifiable editorial route and offer a credible reader context for the idea. If those conditions are absent, an email may create noise without building a useful relationship.',
        'This keeps the programme aligned with editorial value. The business is offering a potential resource or contribution, not trying to buy a ranking signal.'
    ],
    'Quality checks completed': [
        'The checks provide evidence that the changed data pathways behave in the prepared codebase. They do not convert implementation evidence into live business results, but they reduce the risk of taking untested changes into a release.',
        'The remaining production-build step is therefore stated plainly. It is the release gate that should be completed before the business treats any of these updates as live.'
    ],
    'What has deliberately not been claimed': [
        'This section is included because restraint is part of credible reporting. Search performance, bookings and editorial placements occur outside the codebase and cannot be responsibly declared complete on the day implementation ends.',
        'The client can therefore use this report as a reliable baseline: it states exactly what is ready to release and exactly which outcomes need later evidence.'
    ],
}


def shade(cell, value):
    props = cell._tc.get_or_add_tcPr()
    shading = props.find(qn('w:shd'))
    if shading is None:
        shading = OxmlElement('w:shd')
        props.append(shading)
    shading.set(qn('w:fill'), value)


def set_cell_text(cell, text, bold=False, color=None, size=9.5):
    cell.text = ''
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run(str(text))
    run.bold = bold
    run.font.size = Pt(size)
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


def add_page_number(paragraph):
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = paragraph.add_run('Page ')
    field = OxmlElement('w:fldSimple')
    field.set(qn('w:instr'), 'PAGE')
    run._r.addnext(field)


def add_header_footer(section):
    header = section.header.paragraphs[0]
    header.text = 'TRIVENI CABS  |  WEEK 55 WEBSITE & SEARCH IMPROVEMENT REPORT'
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    for run in header.runs:
        run.font.name = 'Aptos Display'
        run.font.size = Pt(8)
        run.font.color.rgb = RGBColor.from_string(GREY)
    footer = section.footer.paragraphs[0]
    footer.text = 'Prepared for Triveni Cabs  |  31 October 2026  |  Confidential client report'
    footer.alignment = WD_ALIGN_PARAGRAPH.LEFT
    for run in footer.runs:
        run.font.size = Pt(8)
        run.font.color.rgb = RGBColor.from_string(GREY)
    add_page_number(footer)


def title(doc, text, kicker=None):
    if kicker:
        paragraph = doc.add_paragraph()
        paragraph.paragraph_format.space_after = Pt(6)
        run = paragraph.add_run(kicker.upper())
        run.bold = True
        run.font.size = Pt(9)
        run.font.color.rgb = RGBColor.from_string(TEAL)
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(12)
    run = paragraph.add_run(text)
    run.bold = True
    run.font.name = 'Aptos Display'
    run.font.size = Pt(25)
    run.font.color.rgb = RGBColor.from_string(NAVY)


def subhead(doc, text):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_before = Pt(7)
    paragraph.paragraph_format.space_after = Pt(5)
    run = paragraph.add_run(text)
    run.bold = True
    run.font.name = 'Aptos Display'
    run.font.size = Pt(13)
    run.font.color.rgb = RGBColor.from_string(BLUE)


def body(doc, text):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(7)
    paragraph.paragraph_format.line_spacing = 1.12
    run = paragraph.add_run(text)
    run.font.size = Pt(10.5)
    run.font.color.rgb = RGBColor.from_string('27343B')


def bullets(doc, entries):
    for entry in entries:
        paragraph = doc.add_paragraph(style='List Bullet')
        paragraph.paragraph_format.space_after = Pt(3)
        run = paragraph.add_run(entry)
        run.font.size = Pt(10)


def callout(doc, heading, text, colour=LIGHT):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    cell = table.cell(0, 0)
    shade(cell, colour)
    cell.text = ''
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run(heading + '  ')
    run.bold = True
    run.font.color.rgb = RGBColor.from_string(NAVY)
    run = paragraph.add_run(text)
    run.font.size = Pt(10)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)


def matrix(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = 'Table Grid'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for index, heading in enumerate(headers):
        shade(table.cell(0, index), NAVY)
        set_cell_text(table.cell(0, index), heading, True, 'FFFFFF', 9)
    for row_index, row in enumerate(rows):
        cells = table.add_row().cells
        for index, value in enumerate(row):
            if row_index % 2 == 0:
                shade(cells[index], PALE)
            set_cell_text(cells[index], value, index == 0, None, 9)
    if widths:
        for row in table.rows:
            for index, width in enumerate(widths):
                row.cells[index].width = Inches(width)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)


def page(doc, heading, kicker, paragraphs=(), points=(), callout_data=None, table_data=None):
    title(doc, heading, kicker)
    for text in paragraphs:
        body(doc, text)
    for text in EXPLANATIONS.get(heading, []):
        body(doc, text)
    if points:
        bullets(doc, points)
    if callout_data:
        callout(doc, *callout_data)
    if table_data:
        matrix(doc, *table_data)
    doc.add_page_break()


def main():
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.65)
    section.left_margin = Inches(0.78)
    section.right_margin = Inches(0.78)
    add_header_footer(section)
    normal = doc.styles['Normal']
    normal.font.name = 'Aptos'
    normal.font.size = Pt(10.5)

    # Cover
    for _ in range(4):
        doc.add_paragraph()
    paragraph = doc.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = paragraph.add_run('TRIVENI CABS')
    run.bold = True
    run.font.name = 'Aptos Display'
    run.font.size = Pt(30)
    run.font.color.rgb = RGBColor.from_string(NAVY)
    paragraph = doc.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = paragraph.add_run('Website & Search Improvement Report')
    run.font.name = 'Aptos Display'
    run.font.size = Pt(20)
    run.font.color.rgb = RGBColor.from_string(BLUE)
    paragraph = doc.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = paragraph.add_run('Week 55  |  31 October 2026')
    run.bold = True
    run.font.size = Pt(13)
    run.font.color.rgb = RGBColor.from_string(TEAL)
    for _ in range(9):
        doc.add_paragraph()
    callout(doc, 'What this report is for.', 'A plain-English account of what was implemented, what visitors now see, what was checked, and what still needs evidence after release.')
    doc.add_page_break()

    page(doc, 'How to read this report', 'Client guide', [
        'This is a detailed implementation report, written for decisions rather than for developers. It explains the work in the same order a visitor experiences it: route planning, corporate transport, trip choices, tours, technical hygiene and outreach.',
        'Each implementation is described through six questions: what was missing; what changed; where it appears; why it is useful; how far it reaches; and what the change does not claim. This keeps the report useful without turning implementation into a promise of rankings or bookings.'
    ], [
        'Completed means the website change exists in the prepared codebase.',
        'Checked means the relevant generator and data wiring were tested; it does not mean Google has already recrawled the page.',
        'Sent means an email was sent. It does not mean it was delivered, answered, published or linked.',
        'Planned means a sensible next action remains, not a missing claim about the completed work.'
    ], ('Important boundary.', 'Search Console API access was not used. The supplied workbook was used only as a limited priority signal, and every visitor-facing statement is grounded in existing website records.'))

    page(doc, 'The week in one view', 'Executive summary', [
        'Week 55 concentrated on making existing, useful information visible at the point a visitor needs it. The work did not create a new layer of generic copy. It moved recorded route, city, itinerary and service information into the page families where it can answer a real travel question.',
        'The result is a more practical site: route pages can explain the journey, corporate pages can begin with the local operating context, comparison pages can help a traveller choose, and tour pages can explain the plan rather than simply list it.'
    ], table_data=(['Workstream', 'Completed scope', 'Visitor value'], [
        ('Route planning', '272 fallback route records; 105 vehicle-hire records', 'More journey-specific context where the site already holds it.'),
        ('Corporate transport', '126 city-and-subject combinations', 'Local operating context in the opening answer.'),
        ('Trip comparison', '20 bus-versus-cab routes', 'A clearer choice after the options table.'),
        ('Tours and events', '13 religious tours; 80 guided tours; city-event pages', 'Itineraries, fit and city context placed closer to the booking decision.'),
        ('Technical quality', 'Schema correction and four redirects', 'Fewer inaccurate or duplicate signals.'),
        ('Editorial outreach', 'Five publisher emails sent', 'A measured start to relationship-based visibility work.')
    ]))

    page(doc, 'What this week set out to solve', 'Starting point', [
        'The site already contained a substantial amount of operational information. In several page families, however, that information was stored in records but was not prominent in the first answer a visitor reads. The practical problem was not a lack of facts; it was that the facts were not consistently connected to the relevant page.',
        'The Week 55 plan therefore prioritised page-specific wiring and accuracy. The work was deliberately conservative: reuse the data that exists, preserve more specific records when they are available, and do not invent live availability, road conditions, tolls, ratings or customer claims.'
    ], ('The working principle.', 'Useful detail should be attached to the page that needs it. When the data is missing, the page should remain silent rather than fill the gap with a generic statement.'))

    page(doc, 'Evidence used to set priorities', 'Search visibility context', [
        'The supplied Search Console workbook covered web-search performance from 29 July to 29 October 2026. Its Pages and Queries sheets each contained 1,000 rows. That cap means it is a useful view of visible priorities, not a complete inventory of every page or every query.',
        'The workbook supported a simple conclusion: pages with commercial or planning intent benefit most from useful, precise information. It did not justify a blanket rewrite or any claim that a change would automatically produce a ranking increase.'
    ], table_data=(['Family visible in workbook', 'What the workbook suggested', 'Week 55 response'], [
        ('Corporate service', 'Strong click-through rate within its visible sample', 'Strengthen city-and-subject openings with stored operational context.'),
        ('Tempo traveller', 'Meaningful demand across corridor pages', 'Extend route-specific notes to the previously missed template.'),
        ('Bus routes', 'Low click-through rate and planning intent', 'Add a maintained choice guide rather than generic persuasion.'),
        ('Tours with guide', 'Demand exists but pages needed more trip detail', 'Expose trip fit from stored stops, duration and capacity.'),
        ('Event transport', 'Early-stage visibility', 'Surface city-specific planning context.')
    ]))

    page(doc, 'The route-planning improvement', 'Implementation 1 of 9', [
        'A route page should do more than repeat two place names. A traveller opening it is usually trying to understand the journey: the driving character, useful stops, a sensible season or the reason the route may need planning. Week 55 connected this type of information to route pages where a matching record already exists.',
        'The shared route-content resolver first uses the most specific stored corridor information. If that source does not have a matching record, it can now use the existing route-description record as a safe fallback. This extends coverage without replacing better source information.'
    ], ('What visitors gain.', 'A route can now present recorded road conditions, seasonal guidance, named stops, highlights and a route overview when those facts are already maintained for that journey.'))

    page(doc, 'What changed on route pages', 'Corridor content', [
        'The change is a content connection, not a claim that every route now has the same detail. When a matching record exists, the page can show the route information already held by the website. When no record exists, the page keeps its prior content instead of manufacturing a travel guide.',
        'The fallback covers 272 existing route-description records. It is intentionally direction-sensitive: it does not assume that a record for one direction automatically describes the reverse journey. This matters because stops, approach roads and the reader’s planning needs can differ by direction.'
    ], [
        'Recorded road-condition context can be displayed where available.',
        'Recorded best-season information can be displayed where available.',
        'Recorded highlights and named stops can be displayed where available.',
        'A more specific corridor record continues to take priority over the fallback.'
    ], ('What did not change.', 'The website does not present live closures, live traffic, permit status or real-time road conditions through this work.'))

    page(doc, 'Why the fallback matters', 'Corridor content', [
        'Before this change, useful route descriptions could remain unused whenever the primary corridor source had no matching entry. The visitor experienced the absence as a thinner page even though the business had already recorded suitable information elsewhere.',
        'The fallback turns those existing records into a controlled secondary source. Its job is not to make a page look fuller at any cost. Its job is to offer a relevant answer when the best source is unavailable, while retaining the original record as the source of truth.'
    ], table_data=(['Situation', 'Week 55 behaviour', 'Why it is safer'], [
        ('Specific corridor record exists', 'Use it first', 'The page receives the most targeted maintained information.'),
        ('Specific record absent; description exists', 'Use the description as a fallback', 'Existing route knowledge becomes useful without rewriting it.'),
        ('No matching record', 'Do not add inferred detail', 'The page avoids unsupported travel advice.'),
        ('Reverse direction only', 'Do not automatically reuse it', 'The implementation avoids assuming two journeys are identical.')
    ]))

    page(doc, 'Where route detail becomes visible', 'Corridor content', [
        'The implementation serves the route and vehicle-hire families that use the shared corridor mechanism. It provides one consistent way to expose information while allowing every route record to remain different. This is better than forcing a paragraph template onto every journey.',
        'For a visitor, the outcome is straightforward: the route page is more likely to answer the immediate planning question before the person moves to a vehicle choice or booking enquiry.'
    ], [
        'The logic is shared, so compatible page families can receive the same well-defined route notes.',
        'The text remains tied to the matching route record rather than being generated from a distance number alone.',
        'The source hierarchy prevents fallback information from displacing more specific information.',
        'The page can remain concise where the record itself is concise.'
    ])

    page(doc, 'Vehicle-hire route pages', 'Implementation 2 of 9', [
        'The 12-seater Traveller route template was an important exception: related vehicle-hire templates could receive corridor notes, but this template had not been connected to the same shared information. The gap created an inconsistent visitor experience across otherwise comparable hire pages.',
        'Week 55 passed the same recorded corridor notes into that template. The change covers 105 vehicle-hire records and brings the family into line with its sibling templates without duplicating a separate content system.'
    ], ('Visitor impact.', 'A group considering a 12-seater can now see the route-planning context alongside the vehicle decision, rather than having to infer the journey from a generic hire page.'))

    page(doc, 'Why the 12-seater change is specific', 'Vehicle-hire pages', [
        'The purpose was not to add promotional language to a vehicle page. It was to make the vehicle decision more informed. Larger groups often care about a journey’s stops, character and planning considerations before they decide whether a 12-seater suits the trip.',
        'The implementation shares the existing route-data pathway. That means future maintenance remains in one place: a route note is maintained as route information, not separately copied into several vehicle templates.'
    ], [
        'Coverage: 105 vehicle-hire records.',
        'Content source: existing corridor and route-description records only.',
        'No claim is made about live vehicle stock, current fare, permit availability or road closure status.',
        'The change keeps vehicle choice and journey context connected without treating them as the same fact.'
    ])

    page(doc, 'Corporate transport pages', 'Implementation 3 of 9', [
        'Corporate transport visitors usually arrive with a more specific question than “do you provide a cab?” They may need shift transport, airport transfer, employee movement, an executive journey or a monthly arrangement. The local operating context can determine whether the opening answer feels relevant.',
        'The repository already held city-specific information such as industry mix, shift patterns, airport-access notes and documented staff-commute corridors. Week 55 placed the relevant local context into the opening of 126 city-and-subject combination pages.'
    ], ('The difference.', 'The opening now starts closer to the operating situation a business is likely to recognise, instead of making every city-and-subject combination begin with the same broad statement.'))

    page(doc, 'How corporate context is selected', 'Corporate transport', [
        'The implementation does not give every page every city fact. It selects context according to the page subject. Industry pages can use the stored industry mix or shift pattern. Employee, shuttle, executive and monthly-rental pages can use the local shift pattern. Airport-transfer pages can use the stored airport-access note.',
        'Each opening can also identify a documented staff-commute corridor. This gives the reader a concrete local frame while keeping the text sourced from the established city record.'
    ], table_data=(['Page subject', 'Relevant stored context', 'Reader question it helps answer'], [
        ('Industry transport', 'Industry mix or shift pattern', 'What local work pattern may this service need to support?'),
        ('Employee / shuttle / executive / monthly', 'Local shift pattern', 'Why might scheduled movement be important in this city?'),
        ('Airport transfer', 'Airport-access note', 'What is the local airport connection context?'),
        ('All applicable subjects', 'Documented commute corridor', 'Which movement pattern is the page talking about?')
    ]))

    page(doc, 'Corporate pages: what was not added', 'Corporate transport', [
        'Corporate content can easily become overconfident. A local mention should not become a promise of service availability, a named-client claim, a service-level commitment or an unverified time estimate. The Week 55 change does not do those things.',
        'It uses only the existing city record to make the page opening more grounded. The next level of improvement is reviewed, address-keyed editorial writing where there is enough verified local material—not a second generic template layer.'
    ], [
        'No new client names were added.',
        'No new timings, operational guarantees or service-level promises were added.',
        'No local fact was inferred simply because a similar city has it.',
        'No conversion outcome is claimed before the revised pages are released and measured.'
    ], ('Why this restraint is valuable.', 'A corporate page can be useful and specific without making a promise the business cannot verify.'))

    page(doc, 'Bus versus cab comparison pages', 'Implementation 4 of 9', [
        'A comparison page has a distinct job. It should help someone make a choice, not merely show two lists. Before Week 55, the comparison pages showed bus options and scenario cards, but a visitor had to do more of the decision-making alone.',
        'Each of the 20 maintained comparison routes now includes a choice guide immediately after the bus-options table. The guide explains the route constraint, when bus travel may be suitable and when a cab may be the more practical choice.'
    ], ('Visitor impact.', 'The page gives an answer at the moment of comparison, while leaving the existing scenario cards in place for visitors who need more detail.'))

    page(doc, 'How the trip-choice guide works', 'Bus versus cab', [
        'The guide is not a fare formula and it is not generic sales copy. It uses route-maintained decision information already held for that specific journey. The aim is to present the practical trade-off: a bus can suit one situation, while a cab can suit another.',
        'Putting the guide after the table is intentional. The visitor can first see the available bus context, then read a direct explanation of the decision without having to hunt through the page.'
    ], [
        'It states the route constraint where the maintained record provides one.',
        'It describes the circumstances in which bus travel is appropriate.',
        'It describes the circumstances in which a cab is appropriate.',
        'It preserves the page’s existing scenario cards as supporting information.'
    ])

    page(doc, 'Why this improves comparison pages', 'Bus versus cab', [
        'Visitors frequently compare transport options because their group size, luggage, stop requirement, arrival time or comfort requirement changes the correct answer. A meaningful comparison acknowledges that the “best” choice depends on those circumstances.',
        'The guide makes the page more useful without claiming an exact price advantage or guaranteed journey time. It keeps the choice grounded in the maintained route record rather than an unsupported universal rule.'
    ], table_data=(['Before', 'After', 'Reason'], [
        ('Options table and scenario cards', 'Options table followed by a direct choice guide', 'The primary decision is addressed earlier.'),
        ('Visitor infers the trade-off', 'Route record explains the trade-off', 'The page becomes more useful for planning.'),
        ('Risk of generic advice', 'Maintained route-specific guidance', 'The decision remains tied to the journey.'),
        ('20 routes', '20 routes have a decision record', 'The scope is known and controlled.')
    ]))

    page(doc, 'Event transport pages', 'Implementation 5 of 9', [
        'Event transport pages need to explain why the city-event combination requires planning. They previously held city-specific event descriptions in the underlying records, but that context did not consistently appear in the visitor-facing page.',
        'Week 55 renders the existing city description, venue character and operating context in a dedicated planning section. The change puts the available local context in front of the person considering transport for that event.'
    ], ('What this does not say.', 'It does not assert ticket availability, attraction access, venue permission, live event timings or third-party services that the maintained record does not support.'))

    page(doc, 'What city-event context adds', 'Event transport', [
        'An event transport enquiry is often shaped by the city: where the venue activity is concentrated, what kind of journey the city requires and how the visitor should think about movement. Displaying the stored description makes the page feel tied to the chosen city rather than to a generic event template.',
        'This is a focused change. It makes existing information visible; it does not pretend that the site has created a live event operations feed.'
    ], [
        'Displays the existing city-specific event description.',
        'Displays venue character when it is present in the city record.',
        'Displays stored operating context in a dedicated planning section.',
        'Retains the limitation that real-time event and venue changes require separate verification.'
    ])

    page(doc, 'Religious tour pages', 'Implementation 6 of 9', [
        'A religious tour page should help a visitor see the journey’s shape. Before Week 55, stored route and itinerary information could sit lower in the page than the primary answer. That made the page less helpful to someone trying to decide whether the trip suits their group and timeframe.',
        'The revised template places each stored route and an itinerary snapshot near the primary answer. The snapshot brings the first three itinerary stages into view early, and all 13 current religious-tour records contain itinerary data.'
    ], ('The practical outcome.', 'A traveller receives an early view of how the tour unfolds instead of only seeing a general tour proposition.'))

    page(doc, 'Why itinerary placement matters', 'Religious tours', [
        'An itinerary is not decorative content. It is the planning structure of a multi-stop trip. By showing the route and first stages near the answer block, the page can help a family, group organiser or individual judge the trip’s character before making contact.',
        'The implementation uses the stored itinerary rather than creating a generic “day one, day two” outline. This preserves the difference between records and gives the content a clear maintenance source.'
    ], [
        'Coverage: 13 religious-tour records.',
        'Every current record used for this change has itinerary data.',
        'The visible snapshot shows the first three maintained stages.',
        'The page does not claim current temple access, queue conditions, accommodation availability or third-party booking status.'
    ])

    page(doc, 'What religious-tour visitors can understand faster', 'Religious tours', [
        'The new presentation makes three things easier to understand: the route being proposed, the first stages of the trip and the fact that the plan is based on a maintained itinerary. That gives an early planning answer without overwhelming the reader with a long schedule before they have decided the tour is relevant.',
        'For the business, the important discipline is that itinerary detail remains record-led. Future edits should update the tour record and continue to be reviewed when a route, access pattern or programme changes.'
    ], ('Maintenance note.', 'The value is in keeping the itinerary record accurate. The page will be credible only while its source information remains reviewed.'))

    page(doc, 'Guided-tour pages', 'Implementation 7 of 9', [
        'Guided-tour pages already held important inputs: stops, duration, vehicle and passenger capacity. The visitor did not always receive a simple early explanation of whether that combination was likely to fit the planned trip.',
        'Week 55 added a fit check to 80 guided-tour records. It uses the stored inputs to explain when the selected vehicle and itinerary suit the trip, and when a larger or different booking should be considered.'
    ], ('The reader benefit.', 'The page helps set expectations before an enquiry, which is more helpful than presenting a vehicle choice without explaining its relationship to the itinerary.'))

    page(doc, 'What the guided-tour fit check considers', 'Guided tours', [
        'The fit check is based on four maintained inputs: itinerary stops, tour duration, assigned vehicle and passenger capacity. It turns those inputs into a plain planning explanation. It is not a live inventory check and it does not replace a final booking discussion.',
        'Because the output is driven by the stored record, the page can remain specific to the tour rather than making every guided trip sound identical.'
    ], table_data=(['Input already held', 'How it informs the fit check', 'What it does not prove'], [
        ('Stops', 'The amount and character of sightseeing activity', 'Live access or queue conditions.'),
        ('Duration', 'The planned length of the outing', 'Actual traffic or real-time timing.'),
        ('Vehicle', 'The transport option being presented', 'Current fleet availability.'),
        ('Passenger capacity', 'Whether the listed arrangement fits the party size', 'A confirmed booking allocation.')
    ]))

    page(doc, 'Why the fit check is a better answer', 'Guided tours', [
        'A visitor considering a guided tour usually wants a quick answer to a practical question: will this plan work for my group? The fit check answers that question using the information the page already carries, before the person has to interpret separate fields for duration, seats and stops.',
        'It also makes the right limitation visible. If a party needs a larger arrangement or a different plan, the page can signal that a different booking should be considered instead of implying that one option is appropriate for everybody.'
    ], [
        'Coverage: 80 guided-tour records.',
        'The guidance is based on stored trip information, not on a generic recommendation engine.',
        'It promotes a better-informed enquiry, not a guaranteed booking outcome.',
        'It can be maintained through the existing tour record when the itinerary changes.'
    ])

    page(doc, 'Station-taxi structured-data correction', 'Implementation 8 of 9', [
        'Structured data is information supplied to search systems to help them understand a page. An issue was found in the station-taxi template: it was publishing Agra geo coordinates as the location for every station. That was inaccurate when a page described a station in another city.',
        'Week 55 removed the universal Agra coordinates. The city-specific Place schema remains, but missing coordinates are not guessed. This is a correction of an inaccurate field, not an attempt to add more schema for its own sake.'
    ], ('Why this matters.', 'Search-facing data should be accurate before it is extensive. Removing a false location signal is more valuable than preserving it simply because the field is populated.'))

    page(doc, 'The accuracy principle behind the schema fix', 'Structured data', [
        'A location field is useful only when it accurately describes the page. Using one city’s coordinates across many station pages can create a conflict between what the page says and what the structured data says. The correction removes that conflict.',
        'The implementation retains city-specific Place information where it is supported. It does not fill absent coordinates through assumption. This follows the same evidence standard used across the Week 55 content work.'
    ], table_data=(['Prior condition', 'Week 55 correction', 'Client value'], [
        ('One set of Agra coordinates appeared across station pages', 'The universal coordinates were removed', 'Avoids publishing a clearly inaccurate location signal.'),
        ('City-specific Place information existed', 'That information remains', 'Useful supported context is preserved.'),
        ('Coordinates were unavailable for some pages', 'They are not invented', 'Accuracy takes priority over completeness.')
    ]))

    page(doc, 'Duplicate travel-by-car routes', 'Implementation 9 of 9', [
        'Some travel-by-car URL aliases created duplicate ways to reach the same route. Duplicate routes can split visitor and search-system signals, create maintenance overhead and make it less clear which page should be the main reference.',
        'Four aliases now send a permanent redirect to their canonical route pages: Delhi–Jim Corbett, Jim Corbett–Delhi, Delhi–Kaza and Delhi–Srinagar aliases. A permanent redirect tells the browser and search systems that the primary route address is elsewhere.'
    ], ('Scope.', 'Four duplicate aliases were corrected. This report does not claim that search engines have processed the redirects until the released site has been crawled again.'))

    page(doc, 'Why redirects are a hygiene improvement', 'Duplicate-route cleanup', [
        'A redirect is not a ranking promise. It is a clean technical instruction: use the canonical page rather than a duplicate route alias. The direct visitor benefit is consistency; the operational benefit is that the business has one clearer page to maintain for each corrected route.',
        'The search-quality checker was also updated to recognise the framework’s redirect output as a redirect rather than trying to treat it as ordinary page content. This allows the intended behaviour to be checked correctly during development.'
    ], [
        'Corrected aliases: Delhi–Jim Corbett, Jim Corbett–Delhi, Delhi–Kaza and Delhi–Srinagar.',
        'The target page remains the canonical route page.',
        'The change reduces duplicate rendering; it does not guarantee a search result change.',
        'Post-release crawl and indexing evidence is still required for external measurement.'
    ])

    page(doc, 'Why page-specific work was chosen', 'Content strategy', [
        'The visible search data shows large opportunity pools in distance and blog pages, but low click-through rates alone are not a reason to place a generic paragraph on hundreds of pages. A broad template can make pages look changed while leaving the visitor’s actual question unanswered.',
        'Week 55 chose a narrower and more useful approach: surface existing, page-specific records where they are relevant. This creates a stronger foundation for future editorial work because the site first makes proper use of information it already maintains.'
    ], ('The standard for future work.', 'Add reviewed detail that belongs to a page. Do not add repeated wording simply to make a family appear more substantial.'))

    page(doc, 'Toll-content accuracy remains protected', 'Search strategy boundary', [
        'The workbook showed strong search demand around exact toll and expressway terms. It also showed why accuracy matters: some stored totals are planning estimates. A page should not advertise those stored estimates as live tariffs unless official current plaza schedules have been verified.',
        'No Week 55 change altered toll estimates or metadata to make them sound current. This was a deliberate decision. A precise-looking but outdated toll statement can damage reader trust more than a cautious planning estimate.'
    ], [
        'Official schedules should be verified before any toll-price claim is changed.',
        'Planning estimates should remain clearly identified as estimates where that is what the source supports.',
        'High impressions do not remove the need for source verification.',
        'Future optimisation should be query- and page-specific, not a mass rewrite.'
    ])

    page(doc, 'Editorial outreach: purpose and boundary', 'Off-page work', [
        'Week 55 also started a small editorial outreach batch. The aim is to introduce genuinely relevant route-planning or group-travel resources to publishers whose readers may find them useful. This is relationship-led outreach, not a purchase of links or a request for a particular link attribute.',
        'Five carefully selected messages were sent on 31 October 2026, as confirmed by the business owner. The report records the send only. It does not claim delivery, replies, publication, referral traffic, placements or backlinks.'
    ], ('Campaign rule.', 'Do not pay for placements, request dofollow links, offer reciprocal links solely for ranking, or continue a conversation that requires unsupported promotional claims.'))

    page(doc, 'How the outreach list was selected', 'Off-page work', [
        'The list was kept deliberately small. Each publisher was chosen because its public coverage or contributor route aligns with a reader-first transport, road-trip, heritage or group-travel angle. The relevant Triveni page was selected as supporting material, not as a condition of the pitch.',
        'This is a safer starting point than sending a mass email. It makes each message easier to personalise and makes it possible to stop immediately if the publisher requests payment, a reciprocal arrangement or an unrelated promotional placement.'
    ], table_data=(['Selection test', 'How it was applied'], [
        ('Audience fit', 'Travel, road-trip, heritage or group-travel readers.'),
        ('Public editorial route', 'A public contact, contributor route or named editorial contact was available.'),
        ('Useful angle', 'A route-planning or group-travel reference could help the publication’s reader.'),
        ('Integrity check', 'No paid placement, dofollow condition or unsupported claim was accepted.'),
        ('Follow-up discipline', 'One follow-up after five business days; one final follow-up ten business days later.')
    ]))

    page(doc, 'Publisher 1: eUttaranchal', 'Outreach record', [
        'A route-planning message was sent to eUttaranchal, a publication with Uttarakhand trip-planning and road-trip relevance. The angle was a Delhi–Rishikesh road-planning reference that could be useful to readers where editorially appropriate.',
        'The outreach did not ask for a paid placement or a guaranteed link. It invited the publisher to review a useful resource and left the editorial decision entirely with them.'
    ], table_data=(['Item', 'Recorded detail'], [
        ('Status', 'Sent on 31 October 2026 (business-owner confirmation).'),
        ('Reader angle', 'Practical Delhi–Rishikesh road planning.'),
        ('Why it fits', 'Uttarakhand trip-planning and road-trip relevance.'),
        ('Next action', 'Follow up only under the stated editorial sequence; stop if declined or a fee is required.')
    ]))

    page(doc, 'Publisher 2: IndiTales', 'Outreach record', [
        'A heritage and road-trip planning contribution angle was sent to IndiTales. The suggested supporting resource was a Delhi–Agra journey-planning page, chosen because the publication’s public focus includes Indian heritage and road trips.',
        'The message was structured as a reader-resource or contribution idea, not as a demand for a placement. Any next step should be based on the publisher’s editorial response and should use original, reviewed material if requested.'
    ], table_data=(['Item', 'Recorded detail'], [
        ('Status', 'Sent on 31 October 2026 (business-owner confirmation).'),
        ('Reader angle', 'Heritage journey and road-trip planning.'),
        ('Why it fits', 'Public coverage of Indian heritage, travel and road trips.'),
        ('Next action', 'Provide only approved, original information if the editor requests a contribution.')
    ]))

    page(doc, 'Publisher 3: The Better India', 'Outreach record', [
        'The Better India was approached with an original reader-first story angle rather than a direct link request. This respects the distinction between editorial storytelling and promotional placement. A supporting route resource would be supplied only if the publisher asked for it.',
        'This is the most selective type of outreach in the batch. It should proceed only if there is an original, verifiable contribution that serves the publication’s audience on its own merits.'
    ], table_data=(['Item', 'Recorded detail'], [
        ('Status', 'Sent on 31 October 2026 (business-owner confirmation).'),
        ('Reader angle', 'An original, useful travel story with a planning dimension.'),
        ('Why it fits', 'A reader-first editorial approach is more appropriate than a resource-placement ask.'),
        ('Next action', 'Do not send promotional copy; prepare an original contribution only on editorial request.')
    ]))

    page(doc, 'Publisher 4: Voyager (IMVoyager)', 'Outreach record', [
        'Voyager (IMVoyager) was contacted with a data-led North India road-trip resource or original-contribution angle. The suggested supporting resource was the Delhi–Manali journey-planning page, selected for the publication’s public destination, heritage and road-trip relevance.',
        'The outreach was conditional on an unpaid editorial contribution. If a paid guest post, sponsored link or ranking-based reciprocal condition is requested, the conversation should stop.'
    ], table_data=(['Item', 'Recorded detail'], [
        ('Status', 'Sent on 31 October 2026 (business-owner confirmation).'),
        ('Reader angle', 'North India road-trip planning or original contribution.'),
        ('Why it fits', 'Public destination, heritage and road-trip coverage.'),
        ('Next action', 'Continue only if the opportunity remains unpaid and editorially relevant.')
    ]))

    page(doc, 'Publisher 5: Travel And Tour World', 'Outreach record', [
        'Travel And Tour World received a B2B group-travel operations contribution angle. The suggested supporting resource was a Delhi–Rishikesh bus-versus-cab planning page, selected because the topic can help readers think through group-transport choices.',
        'The message was addressed through a publicly identified editorial route. As with the rest of the batch, any contribution should stand on its own reader value and should not be pursued as a paid or reciprocal link arrangement.'
    ], table_data=(['Item', 'Recorded detail'], [
        ('Status', 'Sent on 31 October 2026 (business-owner confirmation).'),
        ('Reader angle', 'Group-transport planning and operations.'),
        ('Why it fits', 'Travel-industry and group-travel editorial relevance.'),
        ('Next action', 'Follow the same editorial-only approval gate and stop on a fee request.')
    ]))

    page(doc, 'What happens after an outreach send', 'Off-page work', [
        'A sent email is the beginning of an outreach cycle, not the end result. The appropriate sequence is one helpful follow-up after five business days and one final follow-up ten additional business days later. A refusal, unsubscribe request, paid-placement request or lack of relevance ends the sequence.',
        'If an editor expresses interest, the next task is to prepare only the material requested: an original contribution, a factual resource note or supporting information. It should be reviewed for accuracy before it is sent.'
    ], [
        'Record send date, response, follow-up date and outcome for each publisher.',
        'Do not promise a link, placement, traffic result or ranking improvement.',
        'Do not send copied or purely promotional content.',
        'Stop immediately if the publisher’s terms conflict with the campaign rule.'
    ])

    page(doc, 'Quality checks completed', 'Verification', [
        'The implementation was checked through the project’s page-generation smoke test and source-quality checks. The generator test completed 1,882 calls with zero failures. This gives confidence that the changed data wiring can generate the relevant page outputs without the tested failures.',
        'A whitespace and patch-quality check also passed for the Week 55 changes. These checks are evidence of implementation integrity. They are not a substitute for a completed production build or for live-site observation after release.'
    ], table_data=(['Check', 'Result', 'What it proves'], [
        ('Page-generation smoke test', '1,882 calls; 0 failures', 'The tested generators completed successfully with the new wiring.'),
        ('Patch-quality check', 'Passed', 'The changed files did not contain the checked formatting defects.'),
        ('Production build', 'Still required before deployment', 'A target-environment release gate remains open.'),
        ('Live crawl and indexing', 'Not yet measured', 'External search-system outcomes cannot yet be claimed.')
    ]))

    page(doc, 'What has deliberately not been claimed', 'Reporting integrity', [
        'The report separates implementation from outcome. Code and content work can be complete before a search engine recrawls a page, before a visitor encounters the revised answer, or before an editor replies to an email. Treating these stages as the same would exaggerate the work.',
        'For that reason, this report does not claim improved rankings, clicks, enquiries, bookings, indexing, referral traffic or backlinks. Those results require post-release evidence.'
    ], [
        'No live traffic, road-closure, permit, fare or toll claim was introduced.',
        'No ranking or traffic gain is attributed to Week 55 before measurement.',
        'No publisher outcome is claimed beyond the confirmed five sends.',
        'No search-system processing of redirects or schema changes is assumed before recrawling.'
    ], ('Why this is important.', 'A client report is more useful when it states both the completed work and the evidence still needed to judge results.'))

    page(doc, 'Release requirements before deployment', 'Open delivery step', [
        'The final Week 55 batch still requires a successful production build in the target environment before it is deployed. That is a normal release control, not a reason to rewrite the completed work. It ensures that the full application can compile and package with the changes in place.',
        'After release, the first verification should be practical: inspect representative pages from each changed family, confirm the four redirects, and check that structured-data output no longer carries the incorrect universal coordinates.'
    ], table_data=(['Release step', 'Purpose'], [
        ('Run a successful production build', 'Confirm the target application can be packaged for release.'),
        ('Inspect representative pages', 'Confirm the new route, corporate, comparison and tour sections appear as intended.'),
        ('Check redirects', 'Confirm each duplicate alias resolves to the canonical route page.'),
        ('Review structured data', 'Confirm the inaccurate universal geo field is absent.'),
        ('Monitor crawl and performance later', 'Measure outcomes only after adequate post-release time.')
    ]))

    page(doc, 'What remains to be written', 'Next implementation priority', [
        'The next content stage should not add a new generic template layer. The priority is reviewed, address-keyed editorial writing for families where the available data is already visible but the page still needs a stronger, genuinely local explanation.',
        'This includes the high-opportunity families identified through the workbook. The right process is to select a page or a small coherent set, review the query and reader intent, confirm the local evidence, write the content and then measure the released result.'
    ], [
        'Continue page-specific editorial work for priority families.',
        'Verify official toll schedules before touching toll-price statements.',
        'Use future search data to select pages, not to justify mass duplication.',
        'Keep every new claim tied to a checked source or verified business input.'
    ])

    page(doc, 'How Week 55 should be measured', 'Measurement plan', [
        'Measurement should be phased. Immediately after release, check whether the page elements and redirects behave correctly. After crawl and indexing time, compare the affected page families using an appropriately complete source of search data. After outreach time, record only real editorial responses and real referral activity.',
        'The supplied workbook cannot establish a complete baseline for every page because of its 1,000-row cap. A future filtered export or API-based view would allow stronger family-level measurement without over-reading the visible sample.'
    ], table_data=(['When', 'Measure', 'Decision it supports'], [
        ('Immediately after release', 'Page rendering, redirect behaviour and structured-data accuracy', 'Whether the implementation is live and behaving correctly.'),
        ('After recrawl', 'Indexing and search appearance for selected pages', 'Whether search systems have seen the change.'),
        ('After a meaningful period', 'Clicks, impressions, CTR and query-to-page fit', 'Which page-specific improvements should continue.'),
        ('After outreach responses', 'Replies, accepted contribution requests and referral activity', 'Whether editorial relationships merit further effort.')
    ]))

    page(doc, 'Implementation catalogue', 'Complete Week 55 record', [
        'The table below is the concise catalogue of the completed implementation scope. The preceding sections explain each item in detail; this page provides a single accountable view of what changed and where the stated coverage comes from.',
        'Coverage counts refer to records or page combinations in the prepared implementation. They are not a claim of indexed page count, visitor count or search-result count.'
    ], table_data=(['Implementation', 'Coverage', 'Status'], [
        ('Shared corridor fallback', '272 fallback route-description records', 'Completed and generator-checked.'),
        ('12-seater vehicle-hire corridor wiring', '105 vehicle-hire records', 'Completed and generator-checked.'),
        ('Corporate opening context', '126 city-and-subject combinations', 'Completed and generator-checked.'),
        ('Bus-versus-cab decision guide', '20 maintained routes', 'Completed and generator-checked.'),
        ('Event transport context', 'City-event page family', 'Completed and generator-checked.'),
        ('Religious itinerary snapshot', '13 tour records', 'Completed and generator-checked.'),
        ('Guided-tour fit check', '80 tour records', 'Completed and generator-checked.'),
        ('Station schema correction', 'Template-wide', 'Completed and generator-checked.'),
        ('Travel-by-car redirects', '4 aliases', 'Completed; live verification remains after release.')
    ]))

    page(doc, 'Client decisions and next actions', 'What we need now', [
        'There is no urgent content approval required to recognise the completed Week 55 implementation. The immediate priority is a controlled release: complete the production build, deploy, and verify representative pages. This preserves the distinction between completed work and live outcome.',
        'For outreach, only continue when a publisher replies with a relevant editorial route. Any requested contribution should be reviewed for originality, factual support and reader value before it is supplied.'
    ], [
        'Approve the release process after a successful target-environment build.',
        'Review representative live pages from each changed family after deployment.',
        'Approve only original, fact-checked editorial contributions requested by publishers.',
        'Use the next reporting cycle to evaluate released-page and outreach evidence, not assumptions.'
    ], ('Bottom line.', 'Week 55 improves the usefulness and accuracy of the website’s existing information. The next phase is controlled release, measured observation and carefully reviewed editorial follow-through.'))

    page(doc, 'Plain-English terms used in this report', 'Glossary', [
        'These short definitions are included so the report can be read without technical background. They explain the terms that matter to the decisions above, rather than introducing new technical detail.'
    ], table_data=(['Term', 'Meaning in this report'], [
        ('Canonical page', 'The main URL the site treats as the primary version of a page.'),
        ('Redirect', 'An instruction that sends a visitor and search system from an old or duplicate URL to the main URL.'),
        ('Structured data', 'Machine-readable page information that helps search systems understand a page.'),
        ('Fallback', 'A safe second source used only when the preferred source has no matching record.'),
        ('Page-specific', 'Written or selected for a particular route, city, tour or service context rather than repeated everywhere.'),
        ('Crawl / recrawl', 'When a search system visits a page again and can discover its revised content.'),
        ('Editorial outreach', 'A request to a publisher to consider useful, original material for its readers; not a paid link purchase.')
    ]))

    page(doc, 'How content sources are controlled', 'Implementation safeguard', [
        'Every visitor-facing addition in Week 55 uses a source already maintained in the website repository: a route description, corridor record, city record, tour itinerary, vehicle-capacity field or route decision record. The implementation connects those sources to the right template; it does not create a new uncontrolled fact source.',
        'This matters because travel pages can become inaccurate when a general statement is copied across locations. The source-first approach makes it easier to trace a displayed statement back to the record that should be reviewed when the underlying journey, tour or service changes.'
    ], table_data=(['Page family', 'Primary content source', 'Control used'], [
        ('Route and vehicle hire', 'Corridor and route-description records', 'Specific corridor information takes priority; fallback is only used when appropriate.'),
        ('Corporate transport', 'Corporate city records', 'Context is selected by city and page subject.'),
        ('Bus versus cab', 'Route decision records', 'Guidance remains specific to the compared journey.'),
        ('Tours and events', 'Tour, itinerary and city-event records', 'The existing planning fields are surfaced rather than recreated.')
    ]))

    page(doc, 'What was checked in each page family', 'Implementation safeguard', [
        'The Week 55 quality process checked more than whether a new section could appear on a page. It also checked whether the source could be absent, whether a more specific record should take priority, and whether the template could handle the information without breaking page generation.',
        'These checks are especially important for scaled page families. A change that works on one example but fails when a record is incomplete is not a finished implementation. The generator validation described later exercised the prepared data wiring across the tested outputs.'
    ], table_data=(['Family', 'Key check', 'Desired behaviour'], [
        ('Corridor pages', 'Preferred source versus fallback', 'Use specific route notes first; never invent missing detail.'),
        ('Corporate combinations', 'Subject-based context choice', 'Show the local point that belongs to that service subject.'),
        ('Comparison pages', 'Decision-record availability', 'Place a route-maintained choice guide after the options table.'),
        ('Tour pages', 'Itinerary, stop, duration and capacity fields', 'Give an early planning answer while retaining record limits.'),
        ('Technical changes', 'Redirect and schema output', 'Represent the intended canonical route and accurate location fields.')
    ]))

    page(doc, 'Why the implementation avoids generic copy', 'Content safeguard', [
        'Generic content can make a large page family look complete without helping a visitor decide. It also makes future maintenance harder: when a road, city, tour or service condition changes, the business has to search through repeated wording to find where a claim was made.',
        'Week 55 instead makes the page answer depend on its own maintained record. That approach may be slower than a bulk rewrite, but it is more durable. It gives visitors a reason to trust the detail and gives the team a clear place to update when a fact changes.'
    ], [
        'A route note appears because that route has a matching record.',
        'A corporate opening uses the city-and-subject context that belongs to that page.',
        'A tour fit check is based on the tour’s stops, duration, vehicle and capacity.',
        'A missing fact is left missing until it can be verified, rather than replaced with a confident-sounding sentence.'
    ], ('Client value.', 'The website becomes more useful in the implemented areas without building a second layer of claims that must later be corrected.'))

    page(doc, 'Evidence to carry into the next report', 'Reporting safeguard', [
        'The next report can be stronger because Week 55 creates clear checkpoints. It can distinguish release completion from crawl discovery, crawl discovery from search performance, and sent outreach from an actual editorial response. This keeps future reporting comparable and prevents short-term signals from being overstated.',
        'The evidence should be collected at the same level of specificity as the implementation. For example, a bus-versus-cab page should be measured against the queries and visitor actions relevant to that route, not only against an unrelated site-wide average.'
    ], table_data=(['Evidence type', 'When it becomes available', 'How to report it honestly'], [
        ('Release check', 'Immediately after production deployment', 'State that the page is live and describe the verified element.'),
        ('Crawl / index evidence', 'After search systems revisit the page', 'State which pages have been seen; do not infer a ranking effect.'),
        ('Search performance', 'After a meaningful comparison period', 'Compare selected page families and their relevant queries.'),
        ('Outreach outcome', 'Only after an editor responds or publishes', 'Record the real reply, contribution request, placement or referral evidence.')
    ]))

    page(doc, 'Closing statement', 'Week 55', [
        'The defining feature of Week 55 is discipline. Instead of adding volume for its own sake, the work connected existing route, city and tour knowledge to the pages where visitors need it; corrected an inaccurate search-facing location field; removed selected duplicate route aliases; and began a small, controlled editorial outreach cycle.',
        'That produces a more useful base for the next stage. The site now has clearer page-level answers in the implemented families. The correct next step is to release carefully, observe real evidence and continue only with writing and outreach that can be supported.'
    ], ('Report status.', 'Completed implementation report. Prepared 31 October 2026. Live deployment, crawl evidence, search performance and outreach responses remain separately measurable outcomes.'))

    # Remove final blank page created by page helper by deleting its final paragraph.
    last = doc.paragraphs[-1]._element
    last.getparent().remove(last)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUTPUT)
    print(OUTPUT)


if __name__ == '__main__':
    main()
