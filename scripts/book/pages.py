# Prints the PDF page on which each "Chapter N" / "Appendix X" opener and each "Figure N." caption falls, as JSON.
import sys, re, json
from pypdf import PdfReader

r = PdfReader(sys.argv[1])
out = {}
figs = {}
for i, p in enumerate(r.pages):
    for line in (p.extract_text() or '').split('\n'):
        m = re.match(r'^(?:CHAPTER|APPENDIX)(\d{1,2}|[A-Z])$', line.replace(' ', ''), re.I)
        if m:
            out.setdefault(m.group(1).upper(), i + 1)
        f = re.match(r'^Figure (\d+)\. ', line)
        if f:
            figs.setdefault(f.group(1), i + 1)

idx = {}
idxpage = 0
if len(sys.argv) > 3:
    terms = json.load(open(sys.argv[3], encoding='utf8'))
    skip = re.compile(r'^(Chapter \d+|Appendix [A-Z]) \|.*|^Analytics8 \| AI Adoption.*|^\d+$')
    pages_txt = []
    for p in r.pages:
        lines = [l for l in (p.extract_text() or '').split('\n') if not skip.match(l.strip())]
        pages_txt.append(re.sub(r'\s+', ' ', ' '.join(lines)).lower())
    first = out.get('1', 1)
    last = len(pages_txt)
    for i, p in enumerate(r.pages):
        if i + 1 > first and any(l.strip() == 'Index' for l in (p.extract_text() or '').split('\n')):
            idxpage = i + 1
            last = i
            break
    for t in terms:
        counts = []
        for i in range(first - 1, last):
            n = sum(pages_txt[i].count(m) for m in t['m'])
            if n:
                counts.append((i + 1, n))
        if not counts:
            continue
        if len(counts) > 7:
            counts = sorted(sorted(counts, key=lambda c: (-c[1], c[0]))[:7])
        idx[t['t']] = [c[0] for c in counts]
sec = {}
if len(sys.argv) > 2:
    norm = lambda t: re.sub(r'\s+', ' ', t).strip()
    texts = [norm(p.extract_text() or '') for p in r.pages]
    # Section headings are looked for after the contents page, so the contents entries are not matched.
    start = next((i + 1 for i, t in enumerate(texts) if t.startswith('Contents') or ' Contents ' in t[:200]), 0)
    at = start
    for title in json.load(open(sys.argv[2], encoding='utf8')):
        key = norm(title.replace('&amp;', '&').replace('&#39;', "'").replace('&quot;', '"'))
        for i in range(at, len(texts)):
            if key in texts[i]:
                sec[title] = i + 1
                at = i
                break
# Chapters whose last page is nearly empty (a few lines spilled over), so the build can set them a little tighter.
sparse = []
sparse_sec = []
try:
    import pypdfium2 as pdfium
    doc = pdfium.PdfDocument(sys.argv[1])

    def fill(i):
        page = doc[i]
        h = page.get_size()[1]
        tp = page.get_textpage()
        low = 0.0
        for k in range(tp.count_rects()):
            l, b, rr, t = tp.get_rect(k)
            yb, yt = 1 - b / h, 1 - t / h
            if 0.09 < yt and yb < 0.92:
                low = max(low, yb)
        return low

    starts = sorted(out.items(), key=lambda kv: kv[1])
    for (key, first), nxt in zip(starts, starts[1:] + [(None, idxpage or len(r.pages) + 1)]):
        last = nxt[1] - 1
        # Skip back over a part divider that sits between two chapters.
        if last > first and re.search(r'^Part \d$', r.pages[last - 1].extract_text() or '', re.M):
            last -= 1
        if last > first and fill(last - 1) < 0.3:
            sparse.append(key)
    # The practical guide: sections whose last page is nearly empty, found from the section start pages.
    titles = json.load(open(sys.argv[2], encoding='utf8')) if len(sys.argv) > 2 else []
    for t, a, nb in zip(titles, [sec.get(x) for x in titles], [sec.get(x) for x in titles][1:]):
        if not a or not nb:
            continue
        last = nb - 1
        # Skip back over a part divider that sits between two sections.
        while last > a and re.match(r'^Part \d:', (r.pages[last - 1].extract_text() or '').strip()) and len(r.pages[last - 1].extract_text() or '') < 200:
            last -= 1
        if last > a and fill(last - 1) < 0.35:
            sparse_sec.append(t)
except ImportError:
    pass
print(json.dumps({'pages': len(r.pages), 'ch': out, 'figs': figs, 'sec': sec, 'idx': idx, 'idxpage': idxpage, 'sparse': sparse, 'sparse_sec': sparse_sec}))
