"""Affiche le passage du compte rendu qui précède un scrutin : orateurs, groupe au jour de la séance, vote, propos.

Usage : python3 -I passage.py <index.json> <debats.json> <dossier des comptes rendus XML> <numéro> [max caractères par orateur] [élargir: nombre de paragraphes avant le passage]

Sert à choisir les raisons (projet §8 : vrais arguments de députés). Les propos sont recopiés tels quels.
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

NS = '{http://schemas.assemblee-nationale.fr/referentiel}'


def main(chemin_index, chemin_debats, dossier_cr, numero, maxi='900', elargir='0', qui=''):
    """qui vide : liste des orateurs qui ont voté (nom, groupe, vote, longueur) ; sinon, noms séparés par des
    virgules (ou « tous ») : leurs propos, jusqu'à maxi caractères par paragraphe."""
    numero, maxi, elargir = int(numero), int(maxi), int(elargir)
    cibles = [q.strip().lower() for q in qui.split(',') if q.strip()]
    with open(chemin_index, encoding='utf-8') as f:
        s = next(x for x in json.load(f) if x['numero'] == numero)
    with open(chemin_debats, encoding='utf-8') as f:
        d = json.load(f)['debats'][str(numero)]
    votes, groupes = {}, {}
    for g in s['groupes']:
        for pos, cle in (('pour', 'votantsPour'), ('contre', 'votantsContre'), ('abst', 'votantsAbstention')):
            for a in g[cle]:
                votes[a] = pos
                groupes[a] = g['libelle']
    gp = {o['acteur']: o['groupe'] for o in d['orateurs']}
    racine = ET.parse(os.path.join(dossier_cr, d['cr'])).getroot()
    paras = list(racine.iter(NS + 'paragraphe'))
    ids = [p.get('id_syceron') for p in paras]
    i0, i1 = ids.index(d['debut']), ids.index(d['fin'])
    i0 = max(0, i0 - elargir)
    print(f"Scrutin {numero} du {s['date']} · {s['sort']} · {s['pour']} pour, {s['contre']} contre, {s['abstention']} abst.")
    print(s['titre'])
    print('Dossier :', s['dossier'], s['dossierLibelle'])
    print('Compte rendu :', d['cr'], '· séance du', d['jour'])
    resume = {}
    for p in paras[i0:i1 + 1]:
        t = p.find(NS + 'texte')
        txt = re.sub(r'\s+', ' ', ''.join(t.itertext())).strip() if t is not None else ''
        a = p.get('id_acteur')
        noms = [n.text for n in p.iter(NS + 'nom')]
        if p.get('roledebat') == 'president':
            if len(txt) < 200:
                print(f"  [président] {txt}")
            continue
        if not txt or txt.startswith('('):
            continue
        nom = noms[0] if noms else '?'
        if not cibles:
            r = resume.setdefault(nom, [gp.get(a) or groupes.get(a) or '-', votes.get(a, '-'), 0])
            r[2] += len(txt)
            continue
        if 'tous' not in cibles and not any(c in nom.lower() for c in cibles):
            continue
        print(f"\n> {p.get('id_syceron')} · {noms[0] if noms else '?'} · {gp.get(a) or groupes.get(a) or '-'} · vote: {votes.get(a, '-')}")
        print('  ' + txt[:maxi] + (' […]' if len(txt) > maxi else ''))


    for nom, (g, v, n) in resume.items():
        if n >= 200 and v in ('pour', 'contre'):
            print(f"  {v:6} {n:6} {nom} · {g}")


if __name__ == '__main__':
    main(*sys.argv[1:8])
