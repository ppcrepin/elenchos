"""Le test 15 côté Contenu : les outils de Contenu (entrees.py) rendent, sur les cas communs du serveur, les mêmes clés de
formes et les mêmes constats de C21, dans le même ordre (Back-end, `textes-formes-a-l-entree-construit.md`).

Usage : python3 -I cas_communs.py <c21-cas-communs.json>   (jeu/tests/socle/c21-cas-communs.json)

Chaque cas donne les textes du jour et de réserve, le registre (le texte du fichier entrees.json, ou null), le premier
jour, le jour de jeu de l'import, les lectures (null : celles par défaut) et ce qu'il attend. Tous les cas sont des lots
de lancement (outils/cas-communs-c21.ts, `base`). Code de sortie 0 si tout concorde, 1 sinon.
"""
import importlib.util
import json
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('entrees', os.path.join(ICI, 'entrees.py'))
E = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E)


def rejouer(cas):
    """Les clés de formes et les constats de C21 d'un cas, calculés ici."""
    registre = E.ABSENT if cas['entrees'] is None else E.lire_entrees(cas['entrees'].encode('utf-8'))
    phrase = registre['phraseFixe'] if isinstance(registre, dict) else None
    jour = sorted((t for t in cas['textes'] if t['role'] == 'jour'), key=lambda t: t['rang'])
    cles = {t['id']: E.cle_de_formes(t, phrase) for t in jour}
    place = E.FENETRE - len(jour) if len(jour) < E.FENETRE else None
    constats = E.c21(jour, registre, cas['premierJour'], cas['jourDeJeuImport'], cas['lectures'], place)
    return cles, [E.ecrit(x) for x in constats]


def main(chemin):
    with open(chemin, encoding='utf-8') as f:
        d = json.load(f)
    if d.get('format') != 'elenchos-cas-c21/1':
        sys.exit(f'{chemin} : format inattendu')
    ecarts = 0
    cles_vues = constats_vus = 0
    for cas in d['cas']:
        cles, constats = rejouer(cas)
        attendu = cas['attendu']
        cles_vues += len(attendu['cles'])
        constats_vus += len(attendu['c21'])
        if cles != attendu['cles']:
            ecarts += 1
            autres = sorted(i for i in set(cles) | set(attendu['cles']) if cles.get(i) != attendu['cles'].get(i))
            print(f"ÉCART {cas['nom']} : clés de formes différentes pour {', '.join(autres)}")
        if constats != attendu['c21']:
            ecarts += 1
            print(f"ÉCART {cas['nom']} : constats de C21\n  attendus : {attendu['c21']}\n  rendus   : {constats}")
    for p in sorted({t['titre'].split(' ')[0] for cas in d['cas'] for t in cas['textes']}):
        if not E.premier_mot_sur(p):
            ecarts += 1
            print(f'ÉCART : premier mot hors des lettres où les minuscules concordent : {p!r}')
    print(f"{len(d['cas'])} cas, {cles_vues} clés de formes, {constats_vus} constats de C21 attendus : "
          + ('tout concorde' if ecarts == 0 else f'{ecarts} écart(s)'))
    return 0 if ecarts == 0 else 1


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
