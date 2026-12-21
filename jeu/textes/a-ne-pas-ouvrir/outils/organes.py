"""Copie réduite des organes pour le contrôle du serveur (FORMAT.md, partie 7, option --organes ; C15 et C22).

Usage : python3 -I organes.py <dossier AMO organe> <lot.json> <sortie organes.json>

Écrit { "format": "elenchos-organes/1", "groupes": [...] } avec :
- les groupes politiques (codeType GP) de la 17e législature encore en fonction (sans date de fin), hors « Non inscrit »
  (les non-inscrits sont hors du compte de C22) : ce sont les groupes que C22 compte, un groupe absent du lot y compte zéro ;
- chaque autre groupe nommé dans le lot (Sénat, autre législature), tel que l'organe le libelle, pour la fidélité de C15.
Le libellé est celui de l'organe ; legislature vaut null pour le Sénat.
"""
import json
import os
import sys


def organe(dossier, uid):
    with open(os.path.join(dossier, uid + '.json'), encoding='utf-8') as f:
        return json.load(f)['organe']


def ligne(o):
    chambre = 'senat' if o.get('codeType') in ('GROUPESENAT',) else 'assemblee'
    leg = o.get('legislature')
    return {'identifiant': o['uid'], 'libelle': o['libelle'], 'chambre': chambre,
            'legislature': None if chambre == 'senat' else (int(leg) if leg not in (None, '') else None)}


def main(dossier, chemin_lot, sortie):
    groupes = {}
    for f in sorted(os.listdir(dossier)):
        with open(os.path.join(dossier, f), encoding='utf-8') as h:
            o = json.load(h)['organe']
        if o.get('codeType') == 'GP' and str(o.get('legislature')) == '17' and o.get('libelleAbrev') != 'NI' \
                and not (o.get('viMoDe') or {}).get('dateFin'):
            groupes[o['uid']] = ligne(o)
    with open(chemin_lot, encoding='utf-8') as f:
        lot = json.load(f)
    for g in lot['groupes']:
        if g['identifiant'] not in groupes:
            o = organe(dossier, g['identifiant'])
            x = ligne(o)
            if g['chambre'] == 'senat':
                x['chambre'], x['legislature'] = 'senat', None
            groupes[g['identifiant']] = x
    out = {'format': 'elenchos-organes/1', 'groupes': list(groupes.values())}
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write('\n')
    for g in out['groupes']:
        print(g)


if __name__ == '__main__':
    main(*sys.argv[1:4])
