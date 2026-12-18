# Layout checks on a built book PDF, using PDFium (the engine behind the Chrome and Edge PDF viewers).
# Usage: python scripts/book/check-pdf.py <pdf> ...   (needs: pip install pypdfium2)
# Reports: thick dark bars near the top of white pages, white hairlines at the foot of dark pages,
# and content pages with no header logo.
import sys
import pypdfium2 as pdfium


def check(path):
    doc = pdfium.PdfDocument(path)
    bars, hairs, nologo = [], [], []
    for i in range(len(doc)):
        im = doc[i].render(scale=1).to_pil().convert('L')
        w, h = im.size
        px = im.load()
        mean = sum(px[x, y] for x in range(0, w, 9) for y in range(0, h, 9)) / ((w // 9 + 1) * (h // 9 + 1))
        if mean < 120:
            if sum(px[x, h - 1] for x in range(0, w, 5)) / (w // 5) > 200:
                hairs.append(i + 1)
            continue
        run, longest = 0, []
        for y in range(0, int(h * 0.25)):
            dark = sum(1 for x in range(int(w * 0.1), int(w * 0.9), 4) if px[x, y] < 60) / (int(w * 0.8) // 4)
            if dark > 0.93:
                run += 1
            else:
                if run >= 5:
                    longest.append(run)
                run = 0
        if run >= 5:
            longest.append(run)
        # A thin dark band (5 to 20 rows) across the text width is the stray shadow bug; a taller band is a figure's header box.
        if any(5 <= r <= 20 for r in longest):
            bars.append(i + 1)
        logo = sum(1 for y in range(int(h * 0.02), int(h * 0.075)) for x in range(int(w * 0.1), int(w * 0.5)) if px[x, y] < 100)
        # The concise guide uses the marketing template, which has no running header logo.
        if logo < 40 and 'Concise-Guide' not in path:
            nologo.append(i + 1)
    ok = not (bars or hairs or nologo)
    print(f'{path}: {len(doc)} pages; ' + ('OK' if ok else f'dark bars {bars}; hairlines {hairs}; no header logo {nologo}'))
    return ok


if __name__ == '__main__':
    results = [check(p) for p in sys.argv[1:]]
    sys.exit(0 if all(results) else 1)
