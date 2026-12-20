"""Les faits d'un scrutin pour la fiche : vote, dossier, commission saisie au fond, auteur et groupe au dépôt.

Usage : python3 -I faits.py <index.json> <dossiers.json> <dossier AMO acteur> <dossier AMO organe> <numéros séparés par des virgules>
"""
import json
import os
import re
import sys


def liste(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def main(chemin_index, chemin_dossiers, dossier_act, dossier_org, numeros):
    nums = [int(n) for n in numeros.split(',')]
    with open(chemin_index, encoding='utf-8') as f:
        index = {s['numero']: s for s in json.load(f)}
    with open(chemin_dossiers, encoding='utf-8') as f:
        dossiers = json.load(f)
    org = {}
    for n in os.listdir(dossier_org):
        with open(os.path.join(dossier_org, n), encoding='utf-8') as f:
            o = json.load(f)['organe']
        org[o['uid']] = o.get('libelle')
    gp, noms, civ = {}, {}, {}
    for n in os.listdir(dossier_act):
        with open(os.path.join(dossier_act, n), encoding='utf-8') as f:
            a = json.load(f)['acteur']
        uid = a['uid']['#text'] if isinstance(a['uid'], dict) else a['uid']
        i = a['etatCivil']['ident']
        noms[uid] = f"{i.get('prenom')} {i.get('nom')}"
        civ[uid] = i.get('civ')
        for m in liste((a.get('mandats') or {}).get('mandat')):
            if m.get('typeOrgane') == 'GP':
                gp.setdefault(uid, []).append((m.get('dateDebut'), m.get('dateFin'), (m.get('organes') or {}).get('organeRef')))

    def groupe(uid, jour):
        for deb, fin, ref in gp.get(uid, []):
            if deb and deb[:10] <= jour and (not fin or fin[:10] >= jour):
                return f"{org.get(ref)} ({ref})"
        return None

    par_nom = {}
    for uid, n in noms.items():
        par_nom.setdefault(n.split(' ', 1)[-1].lower(), []).append(uid)
    for n in nums:
        s = index[n]
        print(f"\n# {n} · {s['date']} · {s['sort']} · {s['pour']}-{s['contre']}-{s['abstention']} · {s['type']}")
        print(' ', s['titre'])
        d = dossiers.get(s['dossier'] or '') or {}
        print('  dossier', s['dossier'], '|', d.get('titre'), '| dépôt', d.get('depot'), '|', d.get('procedure'))
        print('  commission au fond', [c['libelle'] for c in d.get('commissionsFond', [])])
        for i in d.get('initiateurs', [])[:3]:
            print('  initiateur', i['nom'], civ.get(i['ref']), '|', groupe(i['ref'], d.get('depot') or s['date']))
        m = re.search(r"(?:de|du) (M\.|Mme) ([^,()]+?) (?:et |à |après |avant |de |portant |visant |tendant |au |aux |\()", s['titre'] or '')
        if m:
            nom = m.group(2).strip().lower()
            for uid in par_nom.get(nom, []) + [u for k, v in par_nom.items() if k.endswith(' ' + nom) for u in v]:
                print('  auteur amendement', noms[uid], civ.get(uid), '|', groupe(uid, s['date']))


if __name__ == '__main__':
    main(*sys.argv[1:6])
