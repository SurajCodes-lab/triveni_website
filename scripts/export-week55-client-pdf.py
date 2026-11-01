from pathlib import Path
import os
from textwrap import wrap

import fitz
from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn


SOURCE = Path(os.environ.get('WEEK55_PDF_SOURCE', 'docs/Week-55-Client-Report.docx'))
OUTPUT = Path(os.environ.get('WEEK55_PDF_OUTPUT', 'docs/Week-55-Client-Report.pdf'))
PAGE = fitz.paper_rect('a4')
LEFT, RIGHT, TOP, BOTTOM = 70, 70, 52, 45
NAVY = (0.086, 0.196, 0.310)
BLUE = (0.114, 0.439, 0.635)
TEAL = (0.094, 0.545, 0.549)
GREY = (0.357, 0.408, 0.439)
TEXT = (0.153, 0.204, 0.231)
LIGHT = (0.918, 0.953, 0.973)
PALE = (0.957, 0.973, 0.980)


def rgb(value):
    return value


def has_page_break(element):
    for br in element.xpath('.//w:br'):
        if br.get(qn('w:type')) == 'page':
            return True
    return False


def blocks(document):
    for child in document.element.body.iterchildren():
        if child.tag == qn('w:p'):
            yield 'paragraph', Paragraph(child, document)
        elif child.tag == qn('w:tbl'):
            yield 'table', Table(child, document)


def new_page(pdf, number):
    page = pdf.new_page(width=PAGE.width, height=PAGE.height)
    footer = f'TRIVENI CABS · WEEK 55  |  {number}'
    page.insert_text((PAGE.width - RIGHT - 115, PAGE.height - 22), footer, fontsize=7.3, fontname='helv', color=GREY)
    return page, TOP


def add_wrapped(page, text, x, y, width, size=10, font='helv', color=TEXT, leading=None, max_lines=None):
    if not text:
        return y
    leading = leading or size * 1.35
    approx = max(20, int(width / (size * 0.53)))
    lines = []
    for raw in text.splitlines() or ['']:
        lines.extend(wrap(raw, width=approx, break_long_words=False, break_on_hyphens=False) or [''])
    if max_lines:
        lines = lines[:max_lines]
    for line in lines:
        page.insert_text((x, y + size), line, fontsize=size, fontname=font, color=color)
        y += leading
    return y


def paragraph_style(paragraph):
    text = paragraph.text.strip()
    size = 10.0
    font = 'helv'
    color = TEXT
    if paragraph.runs:
        points = [run.font.size.pt for run in paragraph.runs if run.font.size]
        if points:
            size = max(points)
        if any(run.bold for run in paragraph.runs):
            font = 'hebo'
    if size >= 22:
        return 22, 'hebo', NAVY, 1.18, 12
    if size >= 12.5:
        return 12.5, 'hebo', BLUE, 1.25, 8
    if text.isupper() and len(text) < 70:
        return 8.5, 'hebo', TEAL, 1.25, 6
    if paragraph.style and paragraph.style.name == 'List Bullet':
        return 9.2, 'helv', TEXT, 1.28, 4
    return 9.25, font, color, 1.34, 5


def add_table(page, table, y):
    rows = [[cell.text.strip().replace('\n', ' ') for cell in row.cells] for row in table.rows]
    columns = max(len(row) for row in rows)
    width = (PAGE.width - LEFT - RIGHT) / columns
    for row_index, row in enumerate(rows):
        values = row + [''] * (columns - len(row))
        line_sets = []
        for value in values:
            line_sets.append(wrap(value, width=max(12, int((width - 8) / 4.2)), break_long_words=False) or [''])
        height = max(len(lines) for lines in line_sets) * 8.2 + 10
        if y + height > PAGE.height - BOTTOM:
            return y, False
        for index, lines in enumerate(line_sets):
            x0 = LEFT + index * width
            rect = fitz.Rect(x0, y, x0 + width, y + height)
            fill = NAVY if row_index == 0 else (PALE if row_index % 2 else (1, 1, 1))
            page.draw_rect(rect, color=(0.78, 0.84, 0.87), fill=fill, width=0.4)
            font = 'hebo' if row_index == 0 or index == 0 else 'helv'
            colour = (1, 1, 1) if row_index == 0 else TEXT
            line_y = y + 7
            for line in lines:
                page.insert_text((x0 + 4, line_y + 6.7), line, fontsize=6.7, fontname=font, color=colour)
                line_y += 8.2
        y += height
    return y + 7, True


def render_page(pdf, page_blocks, number):
    if number == 1:
        return render_cover(pdf, number)
    page, y = new_page(pdf, number)
    paragraph_blocks = [value for kind, value in page_blocks if kind == 'paragraph' and value.text.strip()]
    kicker = paragraph_blocks[0].text.strip() if paragraph_blocks else ''
    heading = paragraph_blocks[1].text.strip() if len(paragraph_blocks) > 1 else kicker
    page.insert_text((LEFT, 44), f'TRIVENI CABS · WEEK 55 REPORT', fontsize=7.2, fontname='hebo', color=(0.66, 0.47, 0.02))
    title_lines = wrap(heading, width=42, break_long_words=False) or [heading]
    bar_height = 39 if len(title_lines) == 1 else 57
    page.draw_rect(fitz.Rect(LEFT, 52, PAGE.width - RIGHT, 52 + bar_height), color=NAVY, fill=NAVY, width=0)
    page.draw_rect(fitz.Rect(LEFT, 52, LEFT + 3, 52 + bar_height), color=(0.82, 0.61, 0.06), fill=(0.82, 0.61, 0.06), width=0)
    page.insert_text((LEFT + 12, 52 + 25), str(number - 1), fontsize=14, fontname='tibo', color=(0.94, 0.76, 0.13))
    title_y = 52 + 23
    for line in title_lines:
        page.insert_text((LEFT + 37, title_y), line, fontsize=15, fontname='tibo', color=(1, 1, 1))
        title_y += 17
    y = 52 + bar_height + 12
    skip = {id(paragraph_blocks[0]), id(paragraph_blocks[1])} if len(paragraph_blocks) > 1 else set()
    for kind, value in page_blocks:
        if kind == 'paragraph':
            if id(value) in skip:
                continue
            text = value.text.strip()
            if not text:
                continue
            size, font, colour, spacing, before = paragraph_style(value)
            y += before
            if value.style and value.style.name == 'List Bullet':
                page.insert_text((LEFT + 2, y + size), '•', fontsize=size, fontname='helv', color=TEAL)
                y = add_wrapped(page, text, LEFT + 15, y, PAGE.width - LEFT - RIGHT - 15, size, font, colour, size * spacing)
            else:
                y = add_wrapped(page, text, LEFT, y, PAGE.width - LEFT - RIGHT, size, font, colour, size * spacing)
        else:
            y += 5
            y, complete = add_table(page, value, y)
            if not complete:
                page.insert_text((LEFT, y + 12), 'Table continues in the Word version of this report.', fontsize=8, fontname='helv', color=GREY)
                break
    return page


def render_cover(pdf, number):
    page = pdf.new_page(width=PAGE.width, height=PAGE.height)
    centre = PAGE.width / 2
    page.insert_text((centre - 58, 125), 'TRIVENI CABS', fontsize=14, fontname='tibo', color=(0.77, 0.56, 0.04))
    page.insert_text((centre - 125, 177), 'Week 55 report', fontsize=30, fontname='tibo', color=NAVY)
    page.insert_text((centre - 188, 218), 'Website and search improvement', fontsize=18, fontname='tibo', color=NAVY)
    page.insert_text((centre - 169, 264), 'What the site now explains, and what has been kept accurate', fontsize=10.5, fontname='helv', color=GREY)
    cards = [
        ('272', 'ROUTE RECORDS NOW AVAILABLE AS A SAFE FALLBACK'),
        ('126', 'CORPORATE PAGE COMBINATIONS WITH LOCAL CONTEXT'),
        ('5', 'EDITORIAL OUTREACH EMAILS SENT — OUTCOMES NOT YET CLAIMED'),
    ]
    x = 78
    card_width, card_height = 146, 61
    for metric, label in cards:
        page.draw_rect(fitz.Rect(x, 294, x + card_width, 294 + card_height), color=NAVY, fill=NAVY, width=0)
        page.insert_text((x + 49, 322), metric, fontsize=19, fontname='tibo', color=(0.94, 0.76, 0.13))
        lines = wrap(label, width=27, break_long_words=False)
        line_y = 335
        for line in lines[:2]:
            page.insert_text((x + 9, line_y), line, fontsize=5.8, fontname='helv', color=(1, 1, 1))
            line_y += 7
        x += card_width + 2
    page.insert_text((centre - 45, 396), 'www.trivenicabs.in', fontsize=9.5, fontname='hebo', color=(0.60, 0.43, 0.01))
    page.insert_text((PAGE.width - RIGHT - 115, PAGE.height - 22), 'TRIVENI CABS · WEEK 55  |  1', fontsize=7.3, fontname='helv', color=GREY)
    return page


def main():
    document = Document(SOURCE)
    groups, current = [], []
    for kind, value in blocks(document):
        if kind == 'paragraph' and has_page_break(value._p):
            if current:
                groups.append(current)
                current = []
            continue
        current.append((kind, value))
    if current:
        groups.append(current)

    pdf = fitz.open()
    for number, group in enumerate(groups, 1):
        render_page(pdf, group, number)
    pdf.set_metadata({'title': 'Triveni Cabs Week 55 Website & Search Improvement Report', 'author': 'Triveni Cabs'})
    pdf.save(OUTPUT, garbage=4, deflate=True)
    print(f'{OUTPUT} | {len(groups)} pages')


if __name__ == '__main__':
    main()
