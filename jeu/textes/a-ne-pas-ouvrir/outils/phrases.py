"""Phrases d'argument d'orateurs choisis, dans le passage d'un scrutin (pour choisir les extraits des raisons).

Usage : python3 -I phrases.py <index.json> <debats.json> <dossier des comptes rendus XML> <numéro> <noms séparés par des virgules> [phrases par orateur] [élargir]

Pour chaque orateur nommé : son groupe au jour de la séance, son vote, et ses phrases de 60 à 320 caractères qui
portent une marque d'argument (« parce que », « car », « risque », « coût »…), recopiées telles quelles, avec
l'identifiant du paragraphe. Ce n'est qu'un tri : l'extrait final est relu dans son contexte.
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

NS = '{http://schemas.assemblee-nationale.fr/referentiel}'
MARQUES = re.compile(r"\b(parce que|car|puisque|c’est pourquoi|donc|risque|coût|coûte|prix|protég|permet|empêch|danger|"
                     r"injust|liberté|sécurité|égalit|mérite|travail|solidarit|responsab|précaution|innov|tradition|"
                     r"souverain|ouverture|État|privé|local|national|proximité|efficac|simple|concret|enfants?|"
                     r"nous ne pouvons|il faut|il ne faut|ne doit|doivent|devons)", re.I)


def main(chemin_index, chemin_debats, dossier_cr, numero, qui, par='4', elargir='0'):
    numero, par, elargir = int(numero), int(par), int(elargir)
    cibles = [q.strip().lower() for q in qui.split(',') if q.strip()]
    with open(chemin_index, encoding='utf-8') as f:
        s = next(x for x in json.load(f) if x['numero'] == numero)
    with open(chemin_debats, encoding='utf-8') as f:
        d = json.load(f)['debats'][str(numero)]
    votes = {}
    for g in s['groupes']:
        for pos, cle in (('pour', 'votantsPour'), ('contre', 'votantsContre'), ('abst', 'votantsAbstention')):
            for a in g[cle]:
                votes[a] = (pos, g['libelle'])
    racine = ET.parse(os.path.join(dossier_cr, d['cr'])).getroot()
    paras = list(racine.iter(NS + 'paragraphe'))
    ids = [p.get('id_syceron') for p in paras]
    i0, i1 = max(0, ids.index(d['debut']) - elargir), ids.index(d['fin'])
    print(f"{numero} · {s['date']} · {s['sort']} · {d['cr']}")
    vus = {}
    for p in paras[i0:i1]:
        noms = [n.text for n in p.iter(NS + 'nom')]
        nom = noms[0] if noms else ''
        c = next((c for c in cibles if c in nom.lower()), None)
        if not c or p.get('roledebat') == 'president':
            continue
        t = p.find(NS + 'texte')
        if t is None:
            continue
        txt = re.sub(r'\s+', ' ', ''.join(t.itertext())).strip()
        a = p.get('id_acteur')
        for ph in re.split(r'(?<=[.!?…])\s+', txt):
            if 60 <= len(ph) <= 320 and MARQUES.search(ph) and vus.get(c, 0) < par:
                vus[c] = vus.get(c, 0) + 1
                v, g = votes.get(a, ('-', '-'))
                print(f"[{nom} · {g[:28]} · {v} · {p.get('id_syceron')}] {ph}")


if __name__ == '__main__':
    main(*sys.argv[1:8])
