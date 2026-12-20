"""Sous-lot pour les paquets : python3 -I sous_lot.py <lot-test.json> <sortie.json> '<json {id: null | [raisons gardées]}>'"""
import json, sys
lot = json.load(open(sys.argv[1], encoding='utf-8'))
garder = json.loads(sys.argv[3])
textes = []
for t in lot['textes']:
    if t['id'] in garder:
        t = dict(t)
        if garder[t['id']] is not None:
            t['raisons'] = [r for r in t['raisons'] if r['id'] in garder[t['id']]]
        textes.append(t)
lot['textes'] = textes
json.dump(lot, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(textes), 'textes', sum(len(t['raisons']) for t in textes), 'raisons')
