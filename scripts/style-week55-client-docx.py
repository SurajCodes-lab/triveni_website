from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


SOURCE = Path('docs/Week-55-Client-Report-pattern.docx')
OUTPUT = Path('docs/Week-55-Client-Report-Week54-Design.docx')
NAVY = '1E3155'
GOLD = 'C18A08'
TEXT = '21242B'
BLUE = '365F91'


def shade(paragraph, colour):
    props = paragraph._p.get_or_add_pPr()
    shading = OxmlElement('w:shd')
    shading.set(qn('w:fill'), colour)
    props.append(shading)


def left_border(paragraph):
    props = paragraph._p.get_or_add_pPr()
    borders = OxmlElement('w:pBdr')
    border = OxmlElement('w:left')
    border.set(qn('w:val'), 'single')
    border.set(qn('w:sz'), '20')
    border.set(qn('w:space'), '8')
    border.set(qn('w:color'), GOLD)
    borders.append(border)
    props.append(borders)


def set_run(run, name='Calibri', size=None, colour=None, bold=None):
    run.font.name = name
    if size:
        run.font.size = Pt(size)
    if colour:
        run.font.color.rgb = RGBColor.from_string(colour)
    if bold is not None:
        run.bold = bold


def main():
    document = Document(SOURCE)
    normal = document.styles['Normal']
    normal.font.name = 'Calibri'
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = RGBColor.from_string(TEXT)

    section = document.sections[0]
    section.header.paragraphs[0].text = ''
    footer = section.footer.paragraphs[0]
    footer.text = 'TRIVENI CABS · WEEK 55  |  '
    footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    for run in footer.runs:
        set_run(run, size=8, colour='5B6870')

    non_empty = [paragraph for paragraph in document.paragraphs if paragraph.text.strip()]
    for index, paragraph in enumerate(non_empty):
        text = paragraph.text.strip()
        sizes = [run.font.size.pt for run in paragraph.runs if run.font.size]
        max_size = max(sizes) if sizes else 0
        for run in paragraph.runs:
            set_run(run, size=10.5, colour=TEXT)

        if index == 0 and text == 'TRIVENI CABS':
            paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in paragraph.runs:
                set_run(run, name='Cambria', size=14, colour=GOLD, bold=True)
        elif index == 1 and text == 'Website & Search Improvement Report':
            paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in paragraph.runs:
                set_run(run, name='Cambria', size=29, colour=NAVY, bold=True)
        elif index == 2 and text.startswith('Week 55'):
            paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in paragraph.runs:
                set_run(run, name='Cambria', size=17, colour=NAVY, bold=True)
        elif max_size >= 20:
            shade(paragraph, NAVY)
            left_border(paragraph)
            paragraph.paragraph_format.space_before = Pt(4)
            paragraph.paragraph_format.space_after = Pt(12)
            for run in paragraph.runs:
                set_run(run, name='Cambria', size=15, colour='FFFFFF', bold=True)
        elif text.isupper() and len(text) < 75:
            for run in paragraph.runs:
                set_run(run, size=8.5, colour=GOLD, bold=True)
        elif paragraph.style and paragraph.style.name == 'List Bullet':
            for run in paragraph.runs:
                set_run(run, size=10, colour=TEXT)

    for table in document.tables:
        for row_index, row in enumerate(table.rows):
            for cell in row.cells:
                for paragraph in cell.paragraphs:
                    for run in paragraph.runs:
                        set_run(run, size=9 if row_index else 8.5, colour='FFFFFF' if row_index == 0 else TEXT, bold=row_index == 0)

    document.save(OUTPUT)
    print(OUTPUT)


if __name__ == '__main__':
    main()
