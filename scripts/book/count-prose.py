# Counts prose words (paragraphs only: no headings, tables, lists, quotes) in the original and restyled chapter.
# Usage: python scripts/book/count-prose.py guides/overview [more rels]   -> "rel orig now target"
import re, sys, os, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
def prose(t):
    t = re.sub(r'^---\n.*?\n---\n', '', t.replace('\r\n', '\n'), flags=re.S)
    return sum(len(p.split()) for p in (x.strip() for x in t.split('\n\n')) if p and not re.match(r'^(#|\||[-*] |\d+\. |>|---|!\[)', p))
def rd(p): return open(p, encoding='utf8').read()
targets = json.load(open(os.path.join(ROOT, 'scripts', 'book', 'tighten-targets.json')))
for rel in sys.argv[1:]:
    o = prose(rd(f'{ROOT}/content/{rel}.md')); n = prose(rd(f'{ROOT}/internal/marketing/restyled/{rel}.md'))
    print(f'{rel}: original {o}, now {n}, target {targets.get(rel, o)}', 'OK' if n <= targets.get(rel, o) else 'OVER')
