#!/usr/bin/env python3
"""Merge ../catalogue_tools/runs/**/*.json into src/data/catalogue.json + public/images/products/*.
Usage: python3 -I scripts/import_catalogue.py /path/to/catalogue_tools"""
import base64, glob, hashlib, json, re, sys
from collections import Counter
from pathlib import Path

src = Path(sys.argv[1]); root = Path(__file__).resolve().parent.parent
img_dir = root / 'public/images/products'; img_dir.mkdir(parents=True, exist_ok=True)
BRAND = {'Schneider Electric': 'Schneider'}
SKIP = {'Unsorted'}

best = {}  # (brand, code) -> product (prefer reviewed-ok + priced + with image)
for f in sorted(glob.glob(str(src / 'runs/**/*.json'), recursive=True)):
    if 'report' in f: continue
    d = json.load(open(f))
    if not (isinstance(d, dict) and 'brands' in d): continue
    for b in d['brands']:
        brand = BRAND.get(b['brand'], b['brand'])
        if brand in SKIP: continue
        for p in b['products']:
            if not p.get('price') or p.get('needsReview'): continue
            p['_img'] = d['images'].get(p['imageId']) if p.get('imageId') else None
            key = (brand, p['code'] or p['id'])
            old = best.get(key)
            if not old or (p['_img'] and not old['_img']):
                p['_brand'] = brand; best[key] = p

def category(p):
    t = f"{p['series']} {p['category']} {p['name']} {p['sourceFile']}".lower()
    if re.search(r'pump|submersible|borewell|agri', t): return 'agriculture'
    if p['_brand'] == 'ABB' or re.search(r'contactor|relay|mccb|\bacb\b|motor|starter|\bdrive|vfd|isolator|disconnector|busbar|switchgear|industrial|transformer|\bplc\b', t): return 'industry'
    if re.search(r'facade|flood|street|high.?bay|conduit|pvc|fitting|cable|wire|gang box|tray|commercial|pipe', t): return 'construction'
    return 'home'

def junk(n):
    return not re.match(r'[A-Za-z0-9]', n)

def title(p):
    n = re.sub(r'\s+', ' ', p['name']).strip()
    if junk(n):
        c = re.sub(r'\s+', ' ', p['category'] or p['series']).strip()
        return c if not junk(c) else f"{p['_brand']} {p['code']}"
    if len(re.findall(r'[A-Za-z]{3,}', n)) < 2:
        c = re.sub(r'\s+', ' ', p['category'] or p['series']).strip()
        n = f'{c} {n}'.strip()
    return n

seen, out = {}, []
for p in best.values():
    image = None
    if p['_img']:
        m = re.match(r'data:image/(\w+);base64,(.*)', p['_img'], re.S)
        if m:
            raw = base64.b64decode(m.group(2)); h = hashlib.sha1(raw).hexdigest()[:12]
            fn = f'{h}.{m.group(1)}'
            if fn not in seen:
                (img_dir / fn).write_bytes(raw); seen[fn] = 1
            image = fn
    specs = [f'{k}: {v}' for k, v in p['specs'].items() if k not in ('hsn', 'priceNote', 'shortCode') and v]
    if p['series'] and not p['series'].lower().startswith('hsn'): specs.insert(0, p['series'].title())
    fin = next((v for k, v in p['specs'].items() if k == 'finish' and v), '')
    out.append({'_ser': '' if p['series'].lower().startswith('hsn') else p['series'].title(), '_fin': fin.title(), '_cat': re.sub(r'\s+', ' ', p['category']).strip(), 'n': title(p), 'b': p['_brand'], 'c': category(p), 'p': int(round(p['price'])), 'code': p['code'], 'i': image, 's': specs[:5]})

def clip(n, k=110):
    return n if len(n) <= k else n[:k].rsplit(' ', 1)[0].rstrip(',;-– ') + '…'
for o in out: o['n'] = clip(o['n'])
# Make identical names distinguishable: add series, finish, then category, then code.
for step in ('_ser', '_fin', '_cat', 'code'):
    cnt = Counter((o['b'], o['n']) for o in out)
    for o in out:
        if cnt[(o['b'], o['n'])] > 1 and o[step] and o[step].lower() not in o['n'].lower():
            o['n'] = clip(f"{o['n']} · {o[step]}", 140) if step != 'code' else f"{o['n']} · {o['code']}"
for o in out:
    for k in ('_ser', '_fin', '_cat'): o.pop(k)
ORDER = ['GM', 'Havells', 'Schneider', 'Lisha', 'ABB']
out.sort(key=lambda x: (x['i'] is None, ORDER.index(x['b']), x['n']))
for i, o in enumerate(out): o['id'] = 100001 + i
(root / 'src/data/catalogue.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(len(out), 'products', len(seen), 'images', Counter(o['b'] for o in out), Counter(o['c'] for o in out))
