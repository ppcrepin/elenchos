"""Le test 15 côté Contenu : les outils de Contenu (entrees.py) rendent, sur les cas communs du serveur, les mêmes clés de
formes, le même écart maximal par forme et les mêmes constats de C21, dans le même ordre (Back-end,
`textes-formes-a-l-entree-construit.md` ; D-166 point 2 ; D-170).

Usage : python3 -I cas_communs.py <c21-cas-communs.json>   (jeu/tests/socle/c21-cas-communs.json)

Le fichier (format « elenchos-cas-c21/1 », depuis le commit 5770f29b de la branche du serveur) donne le lot de base
(« base », ses textes réduits à ce que C21 lit) et ses clés (« clesDeBase ») ; les textes d'un cas sont ceux du jour de
rang 1 à « jours » et les réserves de rang 1 à « reserves » du lot de base, remplacés, par identifiant, par ceux de
« textes ». Chaque cas donne aussi le registre (le contenu d'entrees.json, en objet JSON, ou null), le premier jour, le
jour de jeu de l'import, les lectures (null : celles par défaut) et ce qu'il attend : « cles » (les textes du jour
récrits), « ecarts » (l'écart maximal de chaque forme, `ecartsMaximaux`) et « c21 ». Tous les cas sont des lots de
lancement. Un cas avec déclarations (« declarations », seconde revue, D2) : ces outils ne rejouent pas la déclaration
(elle se fait avec l'outil du serveur) ; ils lisent « entrees », le registre qu'elle donne, et comptent comme placés les
rangs qu'elle retire (« attendu.declarations.rangsRetires »), comme l'en-tête du fichier le prévoit. Un cas peut donner
« jourDuGel » (AAAA-MM-JJ, facultatif ; D-202, le gel des soirs vides) : il est passé à C21 tel quel ; sans lui, la règle
d'avant. Code de sortie 0 si tout concorde, 1 sinon.
"""
import importlib.util
import json
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('entrees', os.path.join(ICI, 'entrees.py'))
E = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E)

FORMAT_DES_CAS = 'elenchos-cas-c21/1'


def textes_du_cas(base, cas):
    """Les textes d'un cas : ceux du lot de base (jour de rang 1 à « jours », réserves de rang 1 à « reserves »),
    remplacés par identifiant par ceux que le cas récrit."""
    recrits = {t['id']: t for t in cas['textes']}
    depart = [t for t in base if (t['role'] == 'jour' and t['rang'] <= cas['jours'])
              or (t['role'] == 'reserve' and t['rang'] <= cas['reserves'])]
    inconnus = sorted(set(recrits) - {t['id'] for t in depart})
    if inconnus:
        raise ValueError(f"{cas['nom']} : textes récrits hors du lot de base : {', '.join(inconnus)}")
    return [recrits.get(t['id'], t) for t in depart]


def rejouer(base, cas):
    """Les clés de formes des textes du jour récrits, l'écart maximal par forme et les constats de C21, calculés ici."""
    if cas['entrees'] is None:
        registre = E.ABSENT
    else:
        registre = E.lire_entrees(json.dumps(cas['entrees'], ensure_ascii=False).encode('utf-8'))
        # Un cas avec déclarations (seconde revue, D2) : ces outils ne rejouent pas la déclaration (elle se fait avec
        # l'outil du serveur) ; ils lisent le registre qu'elle donne, et comptent comme placés les rangs qu'elle retire.
        retires = (cas['attendu'].get('declarations') or {}).get('rangsRetires') or []
        if isinstance(registre, dict) and retires:
            registre = dict(registre, rangsRetires=set(retires))
    phrase = registre['phraseFixe'] if isinstance(registre, dict) else None
    jour = sorted((t for t in textes_du_cas(base, cas) if t['role'] == 'jour'), key=lambda t: t['rang'])
    recrits = {t['id'] for t in cas['textes']}
    cles = {t['id']: E.cle_de_formes(t, phrase) for t in jour if t['id'] in recrits}
    lignes = registre['entrees'] if isinstance(registre, dict) else {}
    sautes = {t['id'] for t in jour if t['id'] in lignes and lignes[t['id']]['saute'] and lignes[t['id']]['rang'] == t['rang']}
    ecarts = {f: e for f, (e, _) in sorted(E.ecarts_maximaux(jour, phrase, sautes).items())}
    place = E.FENETRE - len(jour) if len(jour) < E.FENETRE else None
    constats = E.c21(jour, registre, cas['premierJour'], cas['jourDeJeuImport'], cas['lectures'], place,
                     cas.get('jourDuGel'))
    return cles, ecarts, [E.ecrit(x) for x in constats]


def main(chemin):
    with open(chemin, encoding='utf-8') as f:
        d = json.load(f)
    if d.get('format') != FORMAT_DES_CAS:
        sys.exit(f'{chemin} : format inattendu')
    ecarts_vus = cles_vues = constats_vus = formes_vues = 0
    base = d['base']
    # Les clés du lot de base (aucun texte de base ne porte la phrase : clé sans phrase).
    for t in base:
        if t['role'] == 'jour' and E.cle_de_formes(t, None) != d['clesDeBase'].get(t['id']):
            ecarts_vus += 1
            print(f"ÉCART lot de base : clé de formes différente pour {t['id']}")
    cles_vues += len(d['clesDeBase'])
    for cas in d['cas']:
        cles, ecarts, constats = rejouer(base, cas)
        attendu = cas['attendu']
        cles_vues += len(attendu['cles'])
        constats_vus += len(attendu['c21'])
        formes_vues += len(attendu['ecarts'])
        if cles != attendu['cles']:
            ecarts_vus += 1
            autres = sorted(i for i in set(cles) | set(attendu['cles']) if cles.get(i) != attendu['cles'].get(i))
            print(f"ÉCART {cas['nom']} : clés de formes différentes pour {', '.join(autres)}")
        if ecarts != attendu['ecarts']:
            ecarts_vus += 1
            print(f"ÉCART {cas['nom']} : écart maximal par forme\n  attendu : {attendu['ecarts']}\n  rendu   : {ecarts}")
        if constats != attendu['c21']:
            ecarts_vus += 1
            print(f"ÉCART {cas['nom']} : constats de C21\n  attendus : {attendu['c21']}\n  rendus   : {constats}")
    titres = {t['titre'].split(' ')[0] for t in base} | {t['titre'].split(' ')[0] for cas in d['cas'] for t in cas['textes']}
    for p in sorted(titres):
        if not E.premier_mot_sur(p):
            ecarts_vus += 1
            print(f'ÉCART : premier mot hors des lettres où les minuscules concordent : {p!r}')
    print(f"{len(d['cas'])} cas, {cles_vues} clés de formes, {formes_vues} écarts par forme, {constats_vus} constats de C21 "
          'attendus : ' + ('tout concorde' if ecarts_vus == 0 else f'{ecarts_vus} écart(s)'))
    return 0 if ecarts_vus == 0 else 1


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
