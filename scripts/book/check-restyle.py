# Compares each restyled chapter with its source and reports anything that should have survived unchanged.
# Usage: python scripts/book/check-restyle.py [rel ...]   (rel like guides/overview; default: all restyled files)
import re, sys, glob, os
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RES = os.path.join(ROOT, 'internal', 'marketing', 'restyled')

def read(p):
    return open(p, encoding='utf8').read().replace('\r\n', '\n')

def parts(t):
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', t, re.S)
    return (m.group(1), m.group(2)) if m else ('', t)

def headings(b): return [l.strip() for l in b.split('\n') if re.match(r'^#{1,6} ', l)]
def table_lines(b): return [re.sub(r'\s+', ' ', l.strip()) for l in b.split('\n') if l.strip().startswith('|')]
def list_items(b): return [l for l in b.split('\n') if re.match(r'^\s*([-*]|\d+\.) ', l)]
def urls(b): return Counter(re.findall(r'\]\(([^)\s]+)\)|(https?://[^\s)>\]]+)', b) and [u[0] or u[1] for u in re.findall(r'\]\(([^)\s]+)\)|(https?://[^\s)>\]]+)', b)])
def nums(b): return Counter(re.findall(r'\b\d[\d.,/-]*\d\b|\b\d\b', re.sub(r'\]\([^)]*\)', ']', b)))
def acr(b): return Counter(re.findall(r'\b[A-Z]{2,}[A-Za-z0-9/.-]*\b', re.sub(r'\]\([^)]*\)', ']', b)))
def words(b): return len(re.sub(r'\|.*', '', b).split())

rels = sys.argv[1:] or sorted(os.path.relpath(f, RES).replace('\\', '/')[:-3] for f in glob.glob(RES + '/**/*.md', recursive=True))
bad = 0
for rel in rels:
    src, dst = os.path.join(ROOT, 'content', rel + '.md'), os.path.join(RES, rel + '.md')
    if not os.path.exists(dst):
        print(f'{rel}: MISSING'); bad += 1; continue
    sf, sb = parts(read(src)); df, db = parts(read(dst))
    issues = []
    if sf != df: issues.append('front matter differs')
    if headings(sb) != headings(db): issues.append(f'headings differ ({len(headings(sb))} vs {len(headings(db))})')
    if table_lines(sb) != table_lines(db): issues.append(f'table lines differ ({len(table_lines(sb))} vs {len(table_lines(db))})')
    if len(list_items(sb)) != len(list_items(db)): issues.append(f'list items {len(list_items(sb))} -> {len(list_items(db))}')
    us, ud = urls(sb), urls(db)
    if us != ud: issues.append(f'urls: missing {list((us - ud).elements())[:3]} added {list((ud - us).elements())[:3]}')
    ns, nd = nums(sb), nums(db)
    if ns - nd: issues.append(f'numbers missing {list((ns - nd).elements())[:8]}')
    if nd - ns: issues.append(f'numbers added {list((nd - ns).elements())[:8]}')
    as_, ad = acr(sb), acr(db)
    if as_ - ad: issues.append(f'terms missing {list((as_ - ad).elements())[:8]}')
    if re.search('[–—]', db): issues.append('contains en/em dash')
    if re.search(r'\bwe found\b|\bour clients?\b|\bour research\b', db, re.I) and not re.search(r'\bwe found\b|\bour clients?\b|\bour research\b', sb, re.I): issues.append('invented evidence phrase')
    if 'legal expert' in sb and 'legal expert' not in db: issues.append('legal notice lost')
    ws, wd = words(sb), words(db)
    ratio = wd / max(ws, 1)
    if ratio < 0.5 or ratio > 1.25: issues.append(f'length {ws} -> {wd} words ({ratio:.0%})')
    print(f'{rel}: ' + ('OK' if not issues else '; '.join(issues)))
    bad += bool(issues)
print('files with issues:', bad)
