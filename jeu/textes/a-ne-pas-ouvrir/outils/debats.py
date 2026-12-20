"""Relie chaque scrutin public au passage du compte rendu qui le précède, et relève qui a parlé.

Usage : python3 -I debats.py <index.json> <dossier des comptes rendus XML> <dossier AMO acteur> <dossier AMO organe> <sortie.json>

Pour chaque séance : les résultats de scrutin (« Voici le résultat du scrutin ») sont pris dans l'ordre et reliés
aux scrutins de la séance, par numéro croissant, si leurs nombres concordent. Le passage d'un scrutin va du
dernier vote annoncé (scrutin ou vote à main levée) jusqu'à son résultat. Pour chaque orateur du passage : son
groupe au jour de la séance (mandats de l'open data), son vote à ce scrutin, la longueur de ses interventions.
Les fichiers téléchargés sont des données non sûres : on ne fait que les lire.
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

NS = '{http://schemas.assemblee-nationale.fr/referentiel}'
FIN_VOTE = ('ADOP_', 'REJET_', 'SORT_', 'ADT_SORTS', 'AM8ENDSORT', 'RETRAIT_ADT')
# Un passage ne remonte jamais au-delà d'un autre point de l'ordre du jour (questions au Gouvernement, etc.).
COUPURE = ('QG_', 'QOSD', 'TITRE_TEXTE_DISCUSSION', 'ODJ_', 'OUV_SEAN', 'FIN_SEAN')


def liste(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def groupes_par_acteur(dossier_acteurs, organes):
    """acteur -> liste de (debut, fin, organeRef) pour les mandats de groupe politique."""
    res = {}
    noms = {}
    for nom in os.listdir(dossier_acteurs):
        with open(os.path.join(dossier_acteurs, nom), encoding='utf-8') as f:
            a = json.load(f)['acteur']
        uid = a['uid']['#text'] if isinstance(a['uid'], dict) else a['uid']
        ident = a['etatCivil']['ident']
        noms[uid] = {'civ': ident.get('civ'), 'prenom': ident.get('prenom'), 'nom': ident.get('nom')}
        for m in liste((a.get('mandats') or {}).get('mandat')):
            if m.get('typeOrgane') != 'GP':
                continue
            ref = (m.get('organes') or {}).get('organeRef')
            res.setdefault(uid, []).append((m.get('dateDebut'), m.get('dateFin'), ref))
    return res, noms


def groupe_au(gp, uid, jour):
    for debut, fin, ref in gp.get(uid, []):
        if debut and debut[:10] <= jour and (not fin or fin[:10] >= jour):
            return ref
    return None


def texte(el):
    return re.sub(r'\s+', ' ', ''.join(el.find(NS + 'texte').itertext()) if el.find(NS + 'texte') is not None else '').strip()


def main(chemin_index, dossier_cr, dossier_acteurs, dossier_organes, sortie):
    with open(chemin_index, encoding='utf-8') as f:
        index = json.load(f)
    organes = {}
    for nom in os.listdir(dossier_organes):
        with open(os.path.join(dossier_organes, nom), encoding='utf-8') as f:
            o = json.load(f)['organe']
        organes[o['uid']] = o.get('libelle')
    gp, noms = groupes_par_acteur(dossier_acteurs, organes)
    par_seance = {}
    for s in index:
        par_seance.setdefault(s['seance'], []).append(s)
    resultat = {}
    ecarts = []
    for nom in sorted(os.listdir(dossier_cr)):
        if not nom.endswith('.xml'):
            continue
        racine = ET.parse(os.path.join(dossier_cr, nom)).getroot()
        seance = racine.find(NS + 'seanceRef').text
        jour = racine.find(NS + 'metadonnees/' + NS + 'dateSeance').text[:8]
        jour = f'{jour[:4]}-{jour[4:6]}-{jour[6:8]}'
        scrutins = sorted(par_seance.get(seance, []), key=lambda x: x['numero'])
        paras = list(racine.iter(NS + 'paragraphe'))
        resultats = [i for i, p in enumerate(paras) if 'Voici le résultat du scrutin' in texte(p)]
        if len(resultats) != len(scrutins):
            ecarts.append({'cr': nom, 'seance': seance, 'resultats': len(resultats), 'scrutins': len(scrutins)})
            continue
        for k, (i_res, s) in enumerate(zip(resultats, scrutins)):
            debut = 0
            for j in range(i_res - 1, -1, -1):
                code = paras[j].get('code_grammaire') or ''
                if j in resultats or code.startswith(FIN_VOTE) or code.startswith(COUPURE):
                    debut = j + 1
                    break
            votes = {}
            for g in s['groupes']:
                for pos, cle in (('pour', 'votantsPour'), ('contre', 'votantsContre'), ('abstention', 'votantsAbstention')):
                    for a in g[cle]:
                        votes[a] = pos
            orateurs = {}
            for j in range(debut, i_res):
                p = paras[j]
                a = p.get('id_acteur')
                if not a or p.get('roledebat') == 'president':
                    continue
                t = texte(p)
                o = orateurs.setdefault(a, {'acteur': a, 'chars': 0, 'paras': []})
                o['chars'] += len(t)
                o['paras'].append(p.get('id_syceron'))
            liste_o = []
            for a, o in orateurs.items():
                ref = groupe_au(gp, a, jour)
                n = noms.get(a, {})
                liste_o.append({
                    'acteur': a,
                    'nom': f"{n.get('prenom', '')} {n.get('nom', '')}".strip(),
                    'civ': n.get('civ'),
                    'groupeRef': ref,
                    'groupe': organes.get(ref),
                    'vote': votes.get(a),
                    'chars': o['chars'],
                    'paras': o['paras'],
                })
            resultat[s['numero']] = {'cr': nom, 'jour': jour, 'debut': paras[debut].get('id_syceron') if debut < len(paras) else None,
                                     'fin': paras[i_res].get('id_syceron'), 'orateurs': liste_o}
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump({'debats': resultat, 'ecarts': ecarts}, f, ensure_ascii=False)
    print(len(resultat), 'scrutins reliés ;', len(ecarts), 'séances sans concordance')


if __name__ == '__main__':
    main(*sys.argv[1:6])
