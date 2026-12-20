"""Aperçu des candidats du stock brut, pour l'étiquetage à la main (tension, sens, intérêt).

Usage : python3 -I apercu.py <stock.json> <dossiers.json> <dossier des comptes rendus XML> <sortie.txt> [max par dossier] [max pour les gros dossiers]

Pour chaque dossier : ses candidats rangés par richesse du débat (nombre de groupes pour + contre), avec les
premiers mots du premier orateur du passage (souvent l'auteur de l'amendement).
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict

NS = '{http://schemas.assemblee-nationale.fr/referentiel}'
_cache = {}


def paragraphes(dossier_cr, nom):
    if nom not in _cache:
        racine = ET.parse(os.path.join(dossier_cr, nom)).getroot()
        res = []
        for p in racine.iter(NS + 'paragraphe'):
            t = p.find(NS + 'texte')
            res.append((p.get('id_syceron'), p.get('id_acteur'), p.get('roledebat'),
                        re.sub(r'\s+', ' ', ''.join(t.itertext())).strip() if t is not None else ''))
        _cache.clear()
        _cache[nom] = res
    return _cache[nom]


def main(chemin_stock, chemin_dossiers, dossier_cr, sortie, maxi='3', maxi_gros='8'):
    maxi, maxi_gros = int(maxi), int(maxi_gros)
    with open(chemin_stock, encoding='utf-8') as f:
        stock = json.load(f)
    with open(chemin_dossiers, encoding='utf-8') as f:
        dossiers = json.load(f)
    par = defaultdict(list)
    for s in stock:
        par[s['dossier']].append(s)
    lignes = []
    for d, liste in sorted(par.items(), key=lambda kv: (-len(kv[1]), str(kv[0]))):
        info = dossiers.get(d) or {}
        com = (info.get('commissionsFond') or [{}])[0].get('libelle') or '?'
        lignes.append(f"\n## {d} · {(info.get('titre') or d or '?')[:110]} · {com[:45]} · {len(liste)} cand.")
        liste.sort(key=lambda s: (-(len(s['pour']) + len(s['contre'])), s['date']))
        n = maxi_gros if len(liste) >= 15 else maxi
        for s in liste[:n]:
            paras = paragraphes(dossier_cr, s['cr'])
            ids = [p[0] for p in paras]
            try:
                i0 = ids.index(s['debut'])
            except ValueError:
                i0 = 0
            apercu = ''
            for p in paras[i0:i0 + 12]:
                if p[1] and p[2] != 'president' and len(p[3]) > 80:
                    apercu = p[3][:170]
                    break
            titre = re.sub(r'(du projet de loi|de la proposition de loi).*$', '', s['titre'])[:110]
            ab = lambda g: ''.join(w[0] for w in re.findall(r"[\wÉ]+", g) if w[0].isupper())[:4]
            lignes.append(f"- {s['numero']} {s['date'][2:]} {s['forme'][:3]} {s['sort'][:3]} P:{'/'.join(ab(g) for g in s['pour'])} C:{'/'.join(ab(g) for g in s['contre'])} | {titre[:80]} || {apercu}")
    with open(sortie, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lignes))
    print(len(lignes), 'lignes')


if __name__ == '__main__':
    main(*sys.argv[1:7])
