"""Range les cases prévues derrière les jours déjà rédigés, pour que les contrôles du lot tiennent.

Usage : python3 -I planifier.py <cases-prevues.json> <source.json> <sortie table.json>

Contraintes cherchées (FORMAT.md, partie 7) : jamais la même tension deux jours de suite (C24) ; 10 à 18 rejets dans
chaque fenêtre de 28 jours (C20) ; six textes au plus par commission et par fenêtre de 28 jours, l'entrée comptée
avec la première (C25) ; règle de forme (C21) comme le serveur (jeu/src/serveur/controles-textes.ts) : pour chaque
forme, dès trois occurrences dans une fenêtre de 28 jours, adoptés et rejetés chacun entre un tiers et deux tiers.
Les formes sont le premier mot du titre (« Supprimer » pour une case « supprimer ») et l'objet du vote
(« objet:texte », « objet:amendement »… ; arbitrage de l'équipe, D-073 point 9, 20 décembre 2026 : une suite de textes
entiers tous adoptés annoncerait le vote). La phrase fixe de suppression reste une forme, mais elle ne juge que la case
qui la porte, à son entrée (D-155 point 1, comme construire.py) : les cases prévues entrent à la fin du lot, dans
l'ordre des jours ; elle est jugée sur chaque fenêtre de 28 jours qui contient son jour, y compris celles qui finissent
après elle, comptées sur les seuls jours déjà placés (D-159 point 2) ; dans chacune, avec elle moins de trois textes à
phrase, rien n'est exigé ; avec elle un tiers d'adoptés et un tiers de rejetés, elle passe ; sinon, seulement si la
part du côté qui manque est plus haute avec elle que sans elle (ce qui revient à être de ce côté). Une case sans la phrase n'est jamais bloquée par elle. Une case prévue porte son objet (« objet », par défaut
« amendement ») et peut porter « jour_min » (jamais avant ce jour). Les rejets de procédure ne comptent pas.
L'équilibre des sens (C23) dépend du choix des cases, pas de leur ordre : il est vérifié par construire.py.
Les fiches écrites en réserve (rôle « reserve » dans la source) ouvrent la réserve de la table ; une case du jour
peut porter « fiche » (l'identifiant d'une fiche en réserve, à promouvoir à ce jour).
Le tirage est déterministe (graine fixe), comme l'ordre « tiré au hasard » de D-028.
"""
import json
import os
import random
import sys
from collections import Counter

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


def fenetre_c21_ok(f):
    """C21 sur une fenêtre, pour les formes jugées sur toute fenêtre (la phrase fixe à part : phrase_entre)."""
    cpt, ado = Counter(), Counter()
    for c in f:
        if c.get('procedure'):
            continue
        for fo in c.get('formes', []):
            if fo == FORME_PHRASE:
                continue
            cpt[fo] += 1
            ado[fo] += c['issue'] == 'adopte'
    return all(n < 3 or n <= 3 * ado[fo] <= 2 * n for fo, n in cpt.items())


def fenetre_c21_possible(f, m):
    """Une fenêtre commencée (f), avec m jours encore à y placer, peut-elle encore tenir C21 ?"""
    cpt, ado = Counter(), Counter()
    for c in f:
        if c.get('procedure'):
            continue
        for fo in c.get('formes', []):
            if fo == FORME_PHRASE:
                continue
            cpt[fo] += 1
            ado[fo] += c['issue'] == 'adopte'
    for fo, n in cpt.items():
        a, r = ado[fo], n - ado[fo]
        if n + m < 3:
            continue
        if 2 * a + 2 * m < r or a > 2 * r + 2 * m:
            return False
    return True


def phrase_entre(jours):
    """D-155 point 1 : la case ajoutée à la fin (jours[-1]) entre-t-elle, au regard de la phrase fixe ?"""
    c = jours[-1]
    if FORME_PHRASE not in c.get('formes', []) or c.get('procedure'):
        return True
    # Les fenêtres qui contiennent son jour et finissent après lui ne comptent que les jours déjà placés : ce sont
    # les suffixes des 28 derniers jours (D-159 point 2).
    for longueur in range(min(28, len(jours)), 0, -1):
        f = [x for x in jours[-longueur:] if FORME_PHRASE in x.get('formes', []) and not x.get('procedure')]
        n1, a1 = len(f), sum(x['issue'] == 'adopte' for x in f)
        if n1 < 3 or (3 * a1 >= n1 and 3 * (n1 - a1) >= n1):
            continue
        n0, a0 = n1 - 1, a1 - (c['issue'] == 'adopte')
        x1, x0 = (a1, a0) if 3 * a1 < n1 else (n1 - a1, n0 - a0)
        if not x1 * n0 > x0 * n1:
            return False
    return True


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
    # C21 dès qu'une fenêtre de 28 jours est pleine (élague tôt les ordres perdus) ; avant, une borne : la première
    # fenêtre doit pouvoir encore tenir avec les jours qui restent à y placer
    if n >= 28 and not fenetre_c21_ok(jours[n - 28:n]):
        return False
    if n < 28 and not fenetre_c21_possible(jours, 28 - n):
        return False
    if not phrase_entre(jours):
        return False
    # C21, borne haute des textes entiers : sans texte entier rejeté prévu, deux adoptés au plus par fenêtre
    if sum(1 for c in jours[deb:n] if 'objet:texte' in c.get('formes', []) and c['issue'] == 'adopte') > 2 \
            and not any('objet:texte' in c.get('formes', []) and c['issue'] == 'rejete' for c in jours):
        return False
    return True


def c21(jours):
    """Comme le serveur : fenêtres glissantes de 28 jours ; le lot entier s'il est plus court (la phrase fixe à part,
    jugée case par case à son entrée : phrase_entre)."""
    fen = [jours[k:k + 28] for k in range(0, len(jours) - 27)] if len(jours) >= 28 else [jours]
    return all(fenetre_c21_ok(f) for f in fen)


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
        if not reste and c21(jours):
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
