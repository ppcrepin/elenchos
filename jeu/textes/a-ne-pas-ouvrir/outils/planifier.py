"""Range les cases prévues derrière les jours déjà rédigés, pour que les contrôles du lot tiennent.

Usage : python3 -I planifier.py <cases-prevues.json> <source.json> <sortie table.json>

Contraintes cherchées (FORMAT.md, partie 7) : jamais la même tension deux jours de suite (C24) ; 10 à 18 rejets dans
chaque fenêtre de 28 jours (C20) ; six textes au plus par commission et par fenêtre de 28 jours, l'entrée comptée
avec la première (C25) ; règle des formes (C21), jugées à l'entrée (D-162, précisée par D-164, comme construire.py et le
serveur avec son registre des entrées) : les formes sont le premier mot du titre (« Supprimer » pour une case
« supprimer »), l'objet du vote (« objet:texte », « objet:amendement »… ; D-073 point 9) et la phrase fixe de
suppression. Une case ne porte que les formes que la table connaît. Les cases prévues entrent à la fin du lot, une par
une, dans l'ordre des jours ; une case est jugée pour chaque forme qu'elle porte, sur la fenêtre de 28 jours complète
qui finit à son jour (D-170 point 2 : pour un texte qui entre à la fin du lot, c'est la seule fenêtre complète qui
contient son jour ; D-164 point 1) ; avec elle moins de trois textes à la forme, rien n'est exigé ; avec elle un tiers
d'adoptés et un tiers de rejetés, elle passe ; sinon, seulement si la part du côté qui manque est plus haute avec elle
que sans elle. Une case sans une forme n'est jamais bloquée par elle. Le calcul est celui d'outils/entrees.py
(`fenetres_refusees`, `entree_passe`), le même que construire.py. Une case prévue porte son objet (« objet », par défaut
« amendement ») et peut porter « jour_min » (jamais avant ce jour). Les rejets de procédure ne comptent pas.
L'équilibre des sens (C23) dépend du choix des cases, pas de leur ordre : il est vérifié par construire.py.
Les fiches écrites en réserve (rôle « reserve » dans la source) ouvrent la réserve de la table ; une case du jour
peut porter « fiche » (l'identifiant d'une fiche en réserve, à promouvoir à ce jour).
Le tirage est déterministe (graine fixe), comme l'ordre « tiré au hasard » de D-028.
"""
import importlib.util
import json
import os
import random
import sys
from collections import Counter

ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('entrees', os.path.join(ICI, 'entrees.py'))
E = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E)

PHRASE = "Cet amendement supprimerait tout l'article qui prévoit ces mesures."
FORME_PHRASE = 'ligne fixe de suppression'


def formes_ecrit(t):
    f = [t['titre'].split()[0], 'objet:' + t['vote']['objet']]
    if PHRASE in t['lignes']:
        f.append(FORME_PHRASE)
    return f


def formes_prevue(c):
    f = ['objet:' + c.get('objet', 'amendement')]
    if c.get('supprimer'):
        f += ['Supprimer', FORME_PHRASE]
    return f


def formes_de(c):
    """Les formes d'une case, écrites comme celles du serveur ; aucune pour un rejet de procédure."""
    return [] if c.get('procedure') else [E.forme_de_case(f, FORME_PHRASE) for f in c.get('formes', [])]


def formes_entrent(jours):
    """D-162 : la case ajoutée à la fin (jours[-1]) entre-t-elle, pour chaque forme qu'elle porte ? Les jours déjà
    placés comptent tous ; aucun jour d'après n'est placé (D-164 point 1) : seule la fenêtre complète qui finit à son
    jour est jugée (D-170 point 2)."""
    c = jours[-1]
    formes = formes_de(c)
    if not formes:
        return True
    p = len(jours) - 1
    debut = max(0, p - E.FENETRE + 1)
    suite = [None] * debut + [{'formes': formes_de(x), 'adopte': x['issue'] == 'adopte'} for x in jours[debut:]]
    return not E.fenetres_refusees(suite, p, formes, lambda q: True, c['issue'] == 'adopte')


def ok_partiel(jours, entree):
    n = len(jours)
    if n >= 2 and jours[-1]['tension'] == jours[-2]['tension']:
        return False
    if jours[-1].get('jour_min') and n < jours[-1]['jour_min']:
        return False
    deb = max(0, n - 28)
    f = jours[deb:n] + (entree if deb == 0 else [])
    if any(m > 6 for m in Counter(c['commission'] or '-' for c in f).values()):
        return False
    rej = sum(1 for c in jours[deb:n] if c['issue'] == 'rejete' and not c.get('procedure'))
    if rej > 18 or (n >= 28 and rej < 10):
        return False
    # C21 : la case entre, pour chacune de ses formes (D-162)
    return formes_entrent(jours)


def main(chemin_prevues, chemin_source, sortie):
    with open(chemin_prevues, encoding='utf-8') as f:
        prev = json.load(f)
    with open(chemin_source, encoding='utf-8') as f:
        src = json.load(f)
    ecrits = []
    for t in src['textes']:
        ecrits.append({'role': t['role'], 'rang': t['rang'], 'id': t['id'], 'tension': t['tension'], 'sens': t['sens'],
                       'issue': t['vote']['issue'], 'procedure': t['vote']['rejetDeProcedure'], 'commission': t['commission'],
                       'objet': t['vote']['objet'], 'formes': formes_ecrit(t),
                       'scrutin': t['scrutin']['numero'], 'etat': 'rédigé (fiche)', 'sujet': t['titre']})
    entree = [c for c in ecrits if c['role'] == 'entree']
    jours0 = sorted([c for c in ecrits if c['role'] == 'jour'], key=lambda c: c['rang'])
    reserve0 = sorted([c for c in ecrits if c['role'] == 'reserve'], key=lambda c: c['rang'])
    par_id = {c['id']: c for c in ecrits}
    a_placer = []
    for c in prev['jours']:
        if c.get('fiche'):
            e = par_id[c['fiche']]
            c = dict(e, **{k: v for k, v in c.items() if k in ('jour_min', 'fiche')},
                     etat=f"rédigé (fiche {e['id']}, en réserve dans le lot : à promouvoir à ce jour)")
        else:
            c = dict(c, formes=formes_prevue(c))
        a_placer.append(c)
    rng = random.Random(20261220)
    meilleur = None
    for essai in range(int(os.environ.get('PLANIFIER_ESSAIS', '6000'))):
        reste = a_placer[:]
        rng.shuffle(reste)
        jours = jours0[:]
        while reste:
            cands = [c for c in reste if ok_partiel(jours + [c], entree)]
            if not cands:
                break
            c = cands[0]
            jours.append(c)
            reste.remove(c)
        if not reste:
            meilleur = jours
            break
    if meilleur is None:
        print('aucun ordre trouvé')
        sys.exit(1)
    cases = list(entree)
    for k, c in enumerate(meilleur, start=1):
        c = dict(c)
        c['role'] = 'jour'
        c['rang'] = k
        cases.append(c)
    for k, c in enumerate(reserve0 + prev['reserve'], start=1):
        c = dict(c, role='reserve', rang=k)
        if 'formes' not in c:
            c['formes'] = formes_prevue(c)
        cases.append(c)
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump({'groupesLegislature': prev['groupesLegislature'], 'cases': cases}, f, ensure_ascii=False, indent=1)
    print(f'ordre trouvé à l\'essai {essai + 1} ; {len(cases)} cases')


if __name__ == '__main__':
    main(*sys.argv[1:4])
