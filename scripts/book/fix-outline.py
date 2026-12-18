# Repairs PDF bookmark titles. Edge builds bookmarks from the laid-out headings and drops the space where a heading wraps
# onto a second line ("enterprisecapability"), so each title is matched back to the heading text in the HTML.
# Usage: python scripts/book/fix-outline.py <book.html> <book.pdf>
import sys, re, html
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject

src = open(sys.argv[1], encoding='utf8').read()
heads = [html.unescape(re.sub(r'<[^>]+>', ' ', h)) for h in re.findall(r'<h[1-6][^>]*>([\s\S]*?)</h[1-6]>', src)]
heads = [re.sub(r'\s+', ' ', h).strip() for h in heads]
squash = lambda t: re.sub(r'\s+', '', t)
lookup = {}
for h in heads:
    lookup.setdefault(squash(h), h)

writer = PdfWriter(clone_from=PdfReader(sys.argv[2]))
fixed = 0


def walk(node):
    global fixed
    while node is not None:
        item = node.get_object()
        title = str(item.get('/Title', ''))
        good = lookup.get(squash(title))
        if good and good != title:
            item[NameObject('/Title')] = TextStringObject(good)
            fixed += 1
        if '/First' in item:
            walk(item['/First'])
        node = item.get('/Next')


root = writer._root_object
if '/Outlines' in root and '/First' in root['/Outlines'].get_object():
    walk(root['/Outlines'].get_object()['/First'])
with open(sys.argv[2], 'wb') as f:
    writer.write(f)
print(f'bookmarks fixed: {fixed}')
