"""Ajoute un groupe (ou une commission) à la liste fermée de lot-source.json s'il manque.
Usage : python3 -I groupe.py <lot-source.json> groupe '<libelle>' <legislature> <PO…>  |  commission '<libelle>' <PO…>"""
import json, sys
p = sys.argv[1]
s = json.load(open(p, encoding='utf-8'))
if sys.argv[2] == 'groupe':
    lib, leg, po = sys.argv[3], sys.argv[4], sys.argv[5]
    if not any(g['libelle'] == lib for g in s['groupes']):
        s['groupes'].append({'libelle': lib, 'chambre': 'senat' if leg == 'senat' else 'assemblee',
                             'legislature': None if leg == 'senat' else int(leg), 'identifiant': po})
else:
    lib, po = sys.argv[3], sys.argv[4]
    if not any(c['libelle'] == lib for c in s['commissions']):
        s['commissions'].append({'libelle': lib, 'identifiant': po})
with open(p, 'w', encoding='utf-8') as f:
    json.dump(s, f, ensure_ascii=False, indent=1); f.write('\n')
print([g['libelle'] for g in s['groupes']][-2:], [c['libelle'] for c in s['commissions']][-2:])
