"""Fiche courte de chaque dossier législatif : titre, initiateur, commission saisie au fond à l'Assemblée, dépôt.

Usage : python3 -I dossiers.py <dossier dossierParlementaire> <dossier AMO organe> <dossier AMO acteur> <sortie.json>
Les fichiers téléchargés sont des données non sûres : on ne fait que les lire.
"""
import json
import os
import sys


def liste(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def actes(a):
    for x in liste(a):
        if not x:
            continue
        yield x
        yield from actes((x.get('actesLegislatifs') or {}).get('acteLegislatif'))


def main(dossier_dl, dossier_org, dossier_act, sortie):
    org = {}
    for n in os.listdir(dossier_org):
        with open(os.path.join(dossier_org, n), encoding='utf-8') as f:
            o = json.load(f)['organe']
        org[o['uid']] = {'libelle': o.get('libelle'), 'type': o.get('codeType'), 'abrege': o.get('libelleAbrege')}
    noms = {}
    for n in os.listdir(dossier_act):
        with open(os.path.join(dossier_act, n), encoding='utf-8') as f:
            a = json.load(f)['acteur']
        uid = a['uid']['#text'] if isinstance(a['uid'], dict) else a['uid']
        i = a['etatCivil']['ident']
        noms[uid] = f"{i.get('prenom')} {i.get('nom')}"
    res = {}
    for n in os.listdir(dossier_dl):
        with open(os.path.join(dossier_dl, n), encoding='utf-8') as f:
            d = json.load(f)['dossierParlementaire']
        fond = []
        depot = None
        for x in actes((d.get('actesLegislatifs') or {}).get('acteLegislatif')):
            code = x.get('codeActe') or ''
            if code.startswith('AN') and code.endswith('COM-FOND-SAISIE'):
                fond.append(x.get('organeRef'))
            if code in ('AN1-DEPOT', 'SN1-DEPOT') and not depot:
                depot = (x.get('dateActe') or '')[:10]
        init = (d.get('initiateur') or {})
        acteurs = [a.get('acteurRef') for a in liste((init.get('acteurs') or {}).get('acteur'))]
        organes_init = []
        for o in liste((init.get('organes') or {}).get('organe')):
            ref = o.get('organeRef') if isinstance(o, dict) else o
            if isinstance(ref, dict):
                ref = ref.get('uid') or ref.get('#text')
            organes_init.append(ref)
        res[d['uid']] = {
            'titre': d['titreDossier']['titre'],
            'procedure': (d.get('procedureParlementaire') or {}).get('libelle'),
            'initiateurs': [{'ref': a, 'nom': noms.get(a)} for a in acteurs],
            'initiateursOrganes': [{'ref': o, 'libelle': (org.get(o) or {}).get('libelle')} for o in organes_init],
            'commissionsFond': [{'ref': o, 'libelle': (org.get(o) or {}).get('libelle')} for o in dict.fromkeys(fond)],
            'depot': depot,
        }
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump(res, f, ensure_ascii=False)
    print(len(res), 'dossiers')


if __name__ == '__main__':
    main(*sys.argv[1:5])
