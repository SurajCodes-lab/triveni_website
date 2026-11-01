"""Render the Week 55 client report with the exact Week 54 design library."""
from pathlib import Path
import sys

from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn
from docx.oxml import OxmlElement


WEEK54_BUILDER = Path(r'D:\Desktop\triveni_next\2.0\week54\report-builder')
SOURCE = Path('docs/Week-55-Client-Report-pattern.docx')
OUTPUT = Path('docs/Week-55-Client-Report-Actual-Week54-Generator.docx')

sys.path.insert(0, str(WEEK54_BUILDER))
import w54_report_style as W


def has_page_break(element):
    return any(br.get(qn('w:type')) == 'page' for br in element.xpath('.//w:br'))


def groups(document):
    current = []
    for child in document.element.body.iterchildren():
        if child.tag == qn('w:p'):
            paragraph = Paragraph(child, document)
            if has_page_break(paragraph._p):
                if current:
                    yield current
                    current = []
                continue
            current.append(('paragraph', paragraph))
        elif child.tag == qn('w:tbl'):
            current.append(('table', Table(child, document)))
    if current:
        yield current


def group_title(group):
    paragraphs = [value.text.strip() for kind, value in group if kind == 'paragraph' and value.text.strip()]
    return paragraphs[1] if len(paragraphs) > 1 else paragraphs[0]


def add_table(table):
    rows = [[cell.text.strip().replace('\n', ' ') for cell in row.cells] for row in table.rows]
    if not rows:
        return
    widths = [6.5 / len(rows[0])] * len(rows[0])
    if len(rows[0]) == 2:
        widths = [2.25, 4.25]
    W.make_table(rows[0], rows[1:], widths=widths, font_size=8.7)


def add_group(group, number):
    paragraphs = [value for kind, value in group if kind == 'paragraph' and value.text.strip()]
    if not paragraphs:
        return
    title_paragraph = paragraphs[1] if len(paragraphs) > 1 else paragraphs[0]
    W.h1(str(number), title_paragraph.text.strip())
    skipped = {id(paragraphs[0]), id(title_paragraph)}
    for kind, value in group:
        if kind == 'table':
            add_table(value)
            continue
        if id(value) in skipped:
            continue
        text = value.text.strip()
        if not text:
            continue
        if value.style and value.style.name == 'List Bullet':
            W.bullet(text)
        elif text.endswith('.') is False and len(text) < 80 and text in {
            'What changed', 'Reporting boundary', 'The practical outcome.', 'Visitor impact.',
            'The difference.', 'What this does not say.', 'Maintenance note.', 'The reader benefit.',
            'Why this matters.', 'Scope.', 'Campaign rule.', 'The working principle.',
            'Important boundary.', 'The standard for future work.', 'The accuracy principle behind the schema fix',
        }:
            W.h2(text)
        else:
            W.body(text)


def main():
    source = Document(SOURCE)
    report_groups = list(groups(source))[1:]  # the renderer owns the cover
    titles = [group_title(group) for group in report_groups]

    W.BANNER_LABEL = 'TRIVENI CABS · WEEK 55 REPORT'
    W.spacer(70)
    for label, size, colour in [
        ('TRIVENI CABS', 13, W.GOLD),
        ('Week 55 report', 30, W.NAVY),
        ('Website and search improvement', 15, W.NAVY),
    ]:
        paragraph = W.doc.add_paragraph()
        paragraph.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
        W.add_run(paragraph, label, color=colour, bold=True, size=size, font=W.FONT_HEAD)
    W.spacer(10)
    paragraph = W.doc.add_paragraph()
    paragraph.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
    W.add_run(paragraph, 'What the site now explains, and what has been kept accurate', color=W.SOFT_INK, size=12)
    W.spacer(24)
    W.metric_band([
        ('272', 'route records now available as a safe fallback'),
        ('126', 'corporate page combinations with local context'),
        ('5', 'editorial outreach emails sent — outcomes not yet claimed'),
    ])
    W.spacer(18)
    paragraph = W.doc.add_paragraph()
    paragraph.alignment = W.WD_ALIGN_PARAGRAPH.CENTER
    W.add_run(paragraph, 'www.trivenicabs.in', color=W.GOLD_DARK, bold=True, size=11)

    for number, group in enumerate(report_groups, 1):
        add_group(group, number)
        if number == 1:
            W.h1('', 'What this report covers')
            for toc_number, title in enumerate(titles, 1):
                line = W.toc_line(str(toc_number), title)
                line.paragraph_format.space_after = W.Pt(2)
                line.paragraph_format.line_spacing = 1.15

    W.doc.core_properties.title = 'Triveni Cabs — Week 55 Website and Search Improvement Report'
    W.doc.core_properties.author = 'Triveni Cabs'
    W.doc.core_properties.subject = 'Week 55 client report'
    for section in W.doc.sections:
        footer = section.footer.paragraphs[0]
        footer.alignment = W.WD_ALIGN_PARAGRAPH.RIGHT
        W.add_run(footer, 'TRIVENI CABS · WEEK 55  |  ', color=W.SOFT_INK, size=8)
        field = OxmlElement('w:fldSimple')
        field.set(qn('w:instr'), 'PAGE')
        footer._p.append(field)
    W.doc.save(OUTPUT)
    print(f'Rendered {OUTPUT}: {len(report_groups)} chapters using {WEEK54_BUILDER / "w54_report_style.py"}')


if __name__ == '__main__':
    main()
