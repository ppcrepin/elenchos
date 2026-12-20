"""Compte les fiches et cases par dossier législatif (règle de l'équipe : deux au plus par dossier dans tout le lot).
Usage : python3 -I dossiers_table.py <table.json> <stock-tout.json> <index.json>"""
import json, sys
from collections import defaultdict
t = json.load(open(sys.argv[1], encoding='utf-8'))
st = {s['numero']: s for s in json.load(open(sys.argv[2], encoding='utf-8'))}
idx = {s['numero']: s for s in json.load(open(sys.argv[3], encoding='utf-8'))}
g = defaultdict(list)
for c in t['cases']:
    n = c.get('scrutin')
    if not n: continue
    s = st.get(n) or idx.get(n)
    d = (s.get('dossier') if s else None) or ('TITRE:' + (idx[n]['titre'] or '')[:80])
    g[d].append(f"{c['role']}{c['rang']}:{n}:{c['issue'][:3]}:{c.get('etat','')[:7]}")
for d, l in sorted(g.items(), key=lambda x: -len(x[1])):
    if len(l) > 1:
        print(len(l), d[:90], l)
