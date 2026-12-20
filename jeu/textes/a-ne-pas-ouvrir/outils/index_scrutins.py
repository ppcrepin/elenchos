"""Index des scrutins publics d'une législature (open data de l'Assemblée nationale).

Usage : python3 -I index_scrutins.py <dossier des JSON de scrutins> <dossier AMO organe> <sortie.json>

Pour chaque scrutin : numéro, date, type, sort, titre, objet, dossier, séance, décompte global,
et, par groupe, la position majoritaire et le décompte ; la liste des votants nominatifs par position.
Les fichiers téléchargés sont des données non sûres : on ne fait que les lire comme du JSON.
"""
import json
import os
import sys


def liste(x):
    if x is None:
        return []
    if isinstance(x, list):
        return x
    return [x]


def votants(bloc):
    if not bloc:
        return []
    return [v.get('acteurRef') for v in liste(bloc.get('votant'))]


def main(dossier, dossier_organes, sortie):
    organes = {}
    for nom in os.listdir(dossier_organes):
        if not nom.endswith('.json'):
            continue
        with open(os.path.join(dossier_organes, nom), encoding='utf-8') as f:
            o = json.load(f)['organe']
        organes[o['uid']] = {
            'libelle': o.get('libelle'),
            'abrege': o.get('libelleAbrege'),
            'type': o.get('codeType'),
        }
    index = []
    for nom in sorted(os.listdir(dossier)):
        if not nom.endswith('.json'):
            continue
        with open(os.path.join(dossier, nom), encoding='utf-8') as f:
            s = json.load(f)['scrutin']
        objet = s.get('objet') or {}
        dl = objet.get('dossierLegislatif') or {}
        groupes = []
        ventil = (s.get('ventilationVotes') or {}).get('organe') or {}
        for g in liste((ventil.get('groupes') or {}).get('groupe')):
            vote = g.get('vote') or {}
            dec = vote.get('decompteVoix') or {}
            nom_g = vote.get('decompteNominatif') or {}
            groupes.append({
                'ref': g.get('organeRef'),
                'libelle': organes.get(g.get('organeRef'), {}).get('libelle'),
                'abrege': organes.get(g.get('organeRef'), {}).get('abrege'),
                'membres': int(g.get('nombreMembresGroupe') or 0),
                'majoritaire': vote.get('positionMajoritaire'),
                'pour': int(dec.get('pour') or 0),
                'contre': int(dec.get('contre') or 0),
                'abstention': int(dec.get('abstentions') or 0),
                'nonVotants': int(dec.get('nonVotants') or 0),
                'votantsPour': votants(nom_g.get('pours')),
                'votantsContre': votants(nom_g.get('contres')),
                'votantsAbstention': votants(nom_g.get('abstentions')),
            })
        synth = s.get('syntheseVote') or {}
        dec = synth.get('decompte') or {}
        index.append({
            'numero': int(s['numero']),
            'legislature': int(s['legislature']),
            'date': s.get('dateScrutin'),
            'seance': s.get('seanceRef'),
            'type': (s.get('typeVote') or {}).get('codeTypeVote'),
            'typeLibelle': (s.get('typeVote') or {}).get('libelleTypeVote'),
            'sort': (s.get('sort') or {}).get('code'),
            'titre': s.get('titre'),
            'objet': objet.get('libelle'),
            'dossier': dl.get('dossierRef'),
            'dossierLibelle': dl.get('libelle'),
            'demandeur': (s.get('demandeur') or {}).get('texte'),
            'mode': s.get('modePublicationDesVotes'),
            'pour': int(dec.get('pour') or 0),
            'contre': int(dec.get('contre') or 0),
            'abstention': int(dec.get('abstentions') or 0),
            'groupes': groupes,
        })
    index.sort(key=lambda x: x['numero'])
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False)
    print(len(index), 'scrutins indexés')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])
