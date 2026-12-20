"""Range les cases prévues (jours 11 à 56) derrière les jours déjà rédigés, pour que les contrôles du lot tiennent.

Usage : python3 -I planifier.py <cases-prevues.json> <source.json> <sortie table.json>

Contraintes cherchées (FORMAT.md, partie 7) : jamais la même tension deux jours de suite (C24) ; 10 à 18 rejets dans
chaque fenêtre de 28 jours (C20) ; six textes au plus par commission et par fenêtre de 28 jours, l'entrée comptée
avec la première (C25) ; formes « Supprimer » adoptées et rejetées entre un tiers et deux tiers dès trois par
fenêtre (C21). L'équilibre des sens (C23) dépend du choix des cases, pas de leur ordre, sur 56 jours : il est vérifié
par construire.py. Le tirage est déterministe (graine fixe), comme l'ordre « tiré au hasard » de D-028.
"""
import json
import random
import sys
from collections import Counter


def ok_partiel(jours, entree):
    n = len(jours)
    if n >= 2 and jours[-1]['tension'] == jours[-2]['tension']:
        return False
    # C25 sur la dernière fenêtre ouverte
    deb = max(0, n - 28)
    f = jours[deb:n] + (entree if deb == 0 else [])
    if any(m > 6 for m in Counter(c['commission'] or '-' for c in f).values()):
        return False
    # C20 : borne haute dès maintenant, borne basse quand la fenêtre est pleine
    rej = sum(1 for c in jours[deb:n] if c['issue'] == 'rejete')
    if rej > 18 or (n >= 28 and rej < 10):
        return False
    if n < 28 and rej + 0 > 18:
        return False
    return True


PHRASE = "Cet amendement supprimerait tout l'article qui prévoit ces mesures."


def c21(jours):
    for k in range(0, max(1, len(jours) - 27)):
        f = jours[k:k + 28]
        for forme in ('Supprimer', 'ligne fixe de suppression'):
            s = [c for c in f if forme in c.get('formes', [])]
            if len(s) >= 3:
                a = sum(1 for c in s if c['issue'] == 'adopte')
                if not len(s) / 3 <= a <= 2 * len(s) / 3:
                    return False
    return True


def main(chemin_prevues, chemin_source, sortie):
    with open(chemin_prevues, encoding='utf-8') as f:
        prev = json.load(f)
    with open(chemin_source, encoding='utf-8') as f:
        src = json.load(f)
    ecrits = []
    for t in src['textes']:
        ecrits.append({'role': t['role'], 'rang': t['rang'], 'id': t['id'], 'tension': t['tension'], 'sens': t['sens'],
                       'issue': t['vote']['issue'], 'commission': t['commission'],
                       'formes': [t['titre'].split()[0]] + (['ligne fixe de suppression'] if PHRASE in t['lignes'] else []),
                       'scrutin': t['scrutin']['numero'], 'etat': 'rédigé (fiche)', 'sujet': t['titre']})
    entree = [c for c in ecrits if c['role'] == 'entree']
    jours0 = sorted([c for c in ecrits if c['role'] == 'jour'], key=lambda c: c['rang'])
    a_placer = [dict(c, formes=(['Supprimer', 'ligne fixe de suppression'] if c.get('supprimer') else [])) for c in prev['jours']]
    rng = random.Random(20261220)
    meilleur = None
    for essai in range(20000):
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
    cases = []
    for c in entree:
        cases.append(c)
    for k, c in enumerate(meilleur, start=1):
        c = dict(c)
        c['role'] = 'jour'
        c['rang'] = k
        cases.append(c)
    for k, c in enumerate(prev['reserve'], start=1):
        c = dict(c, role='reserve', rang=k, formes=(['Supprimer', 'ligne fixe de suppression'] if c.get('supprimer') else []))
        cases.append(c)
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump({'groupesLegislature': prev['groupesLegislature'], 'cases': cases}, f, ensure_ascii=False, indent=1)
    print(f'ordre trouvé à l\'essai {essai + 1} ; {len(cases)} cases')


if __name__ == '__main__':
    main(*sys.argv[1:4])
