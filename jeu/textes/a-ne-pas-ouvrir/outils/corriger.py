"""Applique des corrections à des fiches déjà écrites dans source/lot-source.json, extraits recopiés par le programme.

Usage : python3 -I corriger.py <corrections.json> <lot-source.json> <index.json> <debats.json> <dossier des comptes rendus XML>

corrections.json : une liste ; chaque élément vise une fiche par son « id » et peut porter :
- "titre", "lignes" ({"1": "...", "3": "..."} : lignes remplacées, de 1 à 3), "tension", "sens", "commission" ;
- "auteur" et "vote" : champs remplacés un à un (par exemple {"depot": "2026-04-02"}) ;
- "raisons" : {"r2": {...}} ; chaque champ donné remplace le champ de la raison ; une "source" donnée sous la forme
  {para, debut, fin[, cr]} est recopiée du compte rendu et vérifiée comme dans ajouter.py (orateur, vote, groupe) ;
- "notes" : {"clé": "texte"} ajoute ou remplace une note ; {"clé": null} la retire.
Rien n'est écrit si un écart est trouvé.
Les extraits sont recopiés par ajouter.resoudre, qui rend chaque saut de ligne du compte rendu par une espace
(ajouter.plat, corrigé le 20 décembre 2026 : cinq extraits avaient perdu cette espace).
"""
import importlib.util
import json
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('ajouter', os.path.join(ICI, 'ajouter.py'))
ajouter = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ajouter)


def main(chemin_corr, chemin_source, chemin_index, chemin_debats, dossier_cr):
    with open(chemin_corr, encoding='utf-8') as f:
        corrections = json.load(f)
    with open(chemin_source, encoding='utf-8') as f:
        src = json.load(f)
    par_id = {t['id']: t for t in src['textes']}
    erreurs = []
    for c in corrections:
        t = par_id[c['id']]
        for k in ('titre', 'tension', 'sens', 'commission'):
            if k in c:
                t[k] = c[k]
        for k, v in (c.get('lignes') or {}).items():
            t['lignes'][int(k) - 1] = v
        for k in ('auteur', 'vote'):
            if k in c:
                t[k] = {**t[k], **c[k]} if not c.get(k + '_remplace') else c[k]
        nouvelles = []
        for rid, champs in (c.get('raisons') or {}).items():
            r = next(x for x in t['raisons'] if x['id'] == rid)
            for k, v in champs.items():
                r[k] = v
            if 'para' in r['source']:
                nouvelles.append(r)
        if nouvelles:
            erreurs += [f"{t['id']} {e}" for e in ajouter.resoudre(nouvelles, t['scrutin']['numero'], chemin_index, chemin_debats, dossier_cr)]
        for k, v in (c.get('notes') or {}).items():
            if v is None:
                t['_notes'].pop(k, None)
            else:
                t['_notes'][k] = v
    if erreurs:
        print('RIEN N\'EST ÉCRIT')
        for e in erreurs:
            print(' ', e)
        sys.exit(1)
    with open(chemin_source, 'w', encoding='utf-8') as f:
        json.dump(src, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print(len(corrections), 'fiches corrigées :', ', '.join(c['id'] for c in corrections))


if __name__ == '__main__':
    main(*sys.argv[1:6])
