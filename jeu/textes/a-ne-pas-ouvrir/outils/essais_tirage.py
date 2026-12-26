"""Petits essais inventés (aucun texte du lot) : D-171 (tirage.py, planifier.py, construire.py) et la borne des textes
qui entrent ensemble (D-170 point 2 précisé ; seconde revue du registre, D1) dans entrees.py.

Usage : python3 -I essais_tirage.py      (code 0 si tout passe)
"""
import importlib.util
import os
import sys

ICI = os.path.dirname(os.path.abspath(__file__))


def charger(nom):
    spec = importlib.util.spec_from_file_location(nom, os.path.join(ICI, nom + '.py'))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


E, T, P, C = charger('entrees'), charger('tirage'), charger('planifier'), charger('construire')
MOTS = ['Robots', 'Ponts', 'Kiosques', 'Jardins', 'Horloges', 'Fontaines', 'Parkings']
ok = True


def verifie(nom, vrai):
    global ok
    ok &= bool(vrai)
    print(('ok    ' if vrai else 'ÉCHEC ') + nom)


def texte(rang, mot=None, issue=None, objet='texte', procedure=False):
    """Le texte inventé du rang : identifiant T(rang + 3) ; rang impair adopté, pair rejeté ; sept mots qui tournent."""
    return {'id': f'T{rang + 3:02d}', 'role': 'jour', 'rang': rang,
            'titre': f"{mot or MOTS[rang % 7]} de l'essai numéro {rang}", 'lignes': ['a', 'b', 'c'],
            'vote': {'objet': objet, 'issue': issue or ('adopte' if rang % 2 else 'rejete'), 'rejetDeProcedure': procedure}}


def lot(n, tramways):
    """n jours ; « Tramways », amendement, aux rangs et issues donnés ({rang: issue})."""
    return [texte(r, 'Tramways', tramways[r], 'amendement') if r in tramways else texte(r) for r in range(1, n + 1)]


def bloquants(constats, ident):
    return [c[2] for c in constats if c[0] == 'bloquant' and c[1] == ident and c[2].startswith('premier mot')]


# --- 1. Les textes qui entrent ensemble : la borne du constructeur ---------------------------------------------------
# « Tramways » : rejetés aux rangs 9, 10 et 37, adoptés aux rangs 20 et 22. Le texte du rang 30 prend « Tramways »,
# adopté : les fenêtres [3..30] à [10..37] comptent deux rejetés (avec lui 3 A pour 2 R : elles passent) ; [11..38] à
# [13..40] n'en comptent qu'un (3 A pour 1 R : refusé).
BASE = {9: 'rejete', 10: 'rejete', 37: 'rejete', 20: 'adopte', 22: 'adopte'}
quarante = lot(40, BASE)
reg = E.registre_du_lot(quarante, None)
a = texte(30, 'Tramways', 'adopte', 'amendement')
seul = [a if x['rang'] == 30 else x for x in quarante]
verifie('un texte du milieu, seul : jugé jusqu\'à [13..40], refusé à [11..38]',
        bloquants(E.juger_les_entrees(seul, reg), 'T33') == ['premier mot du titre:fenetre:11'])
# Deux textes du milieu entrent ensemble : B (rang 38) change de premier mot. La fenêtre [11..38] est jugée pour A,
# sans B (lecture du constructeur) ; l'ancienne lecture de Contenu ne la jugeait pas, et A passait.
b = texte(38, 'Zèbres')
ensemble = [a if x['rang'] == 30 else b if x['rang'] == 38 else x for x in quarante]
verifie('deux textes du milieu ensemble : A jugé sur [11..38] sans B, refusé comme seul',
        bloquants(E.juger_les_entrees(ensemble, reg), 'T33') == ['premier mot du titre:fenetre:11'])
# Un texte placé à la place de B qui n'entre pas (inscrit, sans la forme) ne change pas le verdict de A.
verifie('B remplacé par un texte qui n\'entre pas : même verdict pour A',
        bloquants(E.juger_les_entrees(seul, reg), 'T33') == bloquants(E.juger_les_entrees(ensemble, reg), 'T33'))
# Un texte du milieu avec un groupe de fin : jugé jusqu'au dernier rang des textes qui n'entrent pas, comme en deux
# passes (le texte du milieu seul, puis le groupe de fin). « Tramways » rejetés aux rangs 10, 11 et 38 : avec A au rang
# 30, [3..30] à [11..38] passent, [12..39] et après refusent.
BASE2 = {10: 'rejete', 11: 'rejete', 38: 'rejete', 20: 'adopte', 22: 'adopte'}
trente_huit = lot(38, BASE2)
reg38 = E.registre_du_lot(trente_huit, None)
milieu = [a if x['rang'] == 30 else x for x in trente_huit]
fin = [texte(39), texte(40, 'Tramways', 'rejete', 'amendement')]
deux_passes = bloquants(E.juger_les_entrees(milieu, reg38), 'T33')
une_passe = bloquants(E.juger_les_entrees(milieu + fin, reg38), 'T33')
verifie('milieu et groupe de fin : jugé jusqu\'au rang 38 seulement, comme en deux passes (il passe)',
        deux_passes == une_passe == [])
# Un rejet de procédure du groupe, à un rang plus grand : la borne ne bouge pas pour le texte de rang plus petit.
procedure = texte(39, 'Motions', 'rejete', 'motion', procedure=True)
verifie('un rejet de procédure qui entre au rang 39 : la borne reste 38, A passe',
        bloquants(E.juger_les_entrees(milieu + [procedure], reg38), 'T33') == [])
# Le même texte du rang 39, déjà inscrit (il n'entre pas) : la borne passe à 39, et [12..39] refuse A.
reg39 = E.registre_du_lot(trente_huit + [texte(39)], None)
verifie('le rang 39 déjà inscrit : la borne passe à 39, A refusé à [12..39]',
        bloquants(E.juger_les_entrees(milieu + [texte(39)], reg39), 'T33') == ['premier mot du titre:fenetre:12'])
# D1 (seconde revue) : un rang déjà occupé avant la passe reste placé, même si son texte est rejugé. La sonde : 40
# jours, « Tramways » rejetés aux rangs 12 et 14, adoptés aux rangs 13 et 15 ; le texte du rang 35 prend « Tramways »,
# adopté : refusé à [13..40] ; le même, pendant que le texte du rang 40 change de premier mot : refusé aussi.
SONDE = {12: 'rejete', 14: 'rejete', 13: 'adopte', 15: 'adopte'}
sonde = lot(40, SONDE)
regs = E.registre_du_lot(sonde, None)
x35 = texte(35, 'Tramways', 'adopte', 'amendement')
seul35 = [x35 if x['rang'] == 35 else x for x in sonde]
avec40 = [x35 if x['rang'] == 35 else texte(40, 'Zèbres') if x['rang'] == 40 else x for x in sonde]
verifie('D1 : le texte du rang 35 seul, refusé à [13..40]',
        bloquants(E.juger_les_entrees(seul35, regs), 'T38') == ['premier mot du titre:fenetre:13'])
verifie('D1 : le même, le texte du rang 40 rejugé en même temps : refusé aussi (le rang 40 reste placé)',
        bloquants(E.juger_les_entrees(avec40, regs), 'T38') == ['premier mot du titre:fenetre:13'])
# La note « écart de deux textes ou plus » : quatre « Tramways » adoptés dans 28 jours (écart 2 − 0 = 2).
vingt_huit = lot(28, {3: 'adopte', 5: 'adopte', 7: 'adopte', 9: 'adopte'})
notes = [c for c in E.juger_les_entrees(vingt_huit, E.registre_du_lot(vingt_huit, None)) if c[3] == 'écart de deux textes ou plus']
verifie('la note d\'écart de deux, à la première fenêtre de l\'écart maximal',
        ('note', None, 'premier mot du titre:fenetre:1:ecart:2', 'écart de deux textes ou plus') in notes)
verifie('l\'écart d\'une forme : rien sous trois textes', E.ecart(0, 2) == 0 and E.ecart(0, 3) == 1 and E.ecart(1, 4) == 1)


# --- 2. La vérification de D-171 --------------------------------------------------------------------------------------
def suite(cotes, sautes=(), formes=None):
    return [{'rang': k, 'adopte': c == 'A', 'saute': k in sautes, 'formes': (formes or {}).get(k, [])}
            for k, c in enumerate(cotes, start=1)]


verifie('la borne en entiers : un tiers exact suffit (9 sur 27), 8 sur 27 non ; 10 sur 28, 9 sur 28 non',
        T.ecart(9, 27) == 0 and T.ecart(18, 27) == 0 and T.ecart(8, 27) == 1 and T.ecart(19, 27) == 1
        and T.ecart(10, 28) == 0 and T.ecart(9, 28) == 1)
# 28 soirs à venir, « A A A R R R » qui tourne : l'indice A tombe juste 9 fois sur 27 (un tiers exact) ; l'indice B
# 17 fois sur 25 (écart 1) : refusé.
motif = ('AAARRR' * 5)[:28]
verifie('« AAARRR » : indice A à 9 sur 27 (passe), indice B à 17 sur 25 (écart 1)',
        T.verifier_le_cote(suite(motif), 0) == [('A', 1, 27, 9, 0), ('B', 1, 25, 17, 1)])
verifie('« AAARRR » : pas admis', not T.admis(suite(motif), 0, 28))
alterne = ('AR' * 28)
verifie('une suite qui alterne, 29 soirs à venir sur 56 : refusée (l\'indice A tombe toujours juste)',
        not T.admis(suite(alterne), 27, 31))
verifie('13 soirs à venir au plus par fenêtre : aucune fenêtre jugée', T.verifier_le_cote(suite(('AR' * 20)), 27) == [])
verifie('14 soirs à venir : une fenêtre jugée', {d for _, d, _, _, _ in T.verifier_le_cote(suite(('AR' * 21)[:41]), 27)} == {14})
j = T.justes(suite('ARA', sautes={2}))
verifie('un jour sauté n\'est pas un soir d\'avant (A, sauté, A : l\'indice A tombe faux)', j == {1: {}, 3: {'A': False}})
# La confirmation de D-164 point 4 : 31 jours écrits, objet « texte » ; quatre amendements adoptés de suite après :
# écart de deux. Le même avec un premier mot seulement : pas lu (le premier mot se mesure à part).
f = {k: ['objet:texte'] for k in range(1, 32)}
f.update({k: ['objet:amendement'] for k in range(32, 36)})
cotes = ('AR' * 16)[:31] + 'AAAA'
verifie('confirmation : quatre amendements adoptés de suite, écart de deux', T.confirmer_d164(suite(cotes, formes=f), 31))
g = dict(f)
g.update({k: ['titre:robots'] for k in range(32, 36)})
verifie('confirmation : le premier mot n\'y est pas lu', not T.confirmer_d164(suite(cotes, formes=g), 31))
verifie('confirmation : les objets équilibrés passent', not T.confirmer_d164(suite(('AR' * 18)[:35], formes=f), 31))
# Le tirage : le premier ordre admis est gardé ; les graines suivantes ne sont pas lancées ; seul résultat noté.
lancees = []


def ordre_de(g):
    lancees.append(g)
    return None if g == 11 else [g]


gr, o, journal = T.tirer([10, 11, 12, 13, 14], ordre_de, lambda o: o[0] == 12)
verifie('tirage : graine 12 gardée, 13 et 14 jamais lancées, journal admise / non admise',
        gr == 12 and o == [12] and lancees == [10, 11, 12] and journal == [(10, False), (11, False), (12, True)])
gr, o, journal = T.tirer(T.graines_de_la_regle(500), lambda g: [g], lambda o: False)
verifie('tirage : 20 graines sans ordre admis, rien n\'est pris', gr is None and o is None and len(journal) == 20
        and [g for g, _ in journal] == list(range(500, 520)))
# La mesure de chaque lot : une suite qui alterne sur 31 jours ; en ligne jusqu'au jour 27 : retour à Game design ;
# tout en ligne : noté seulement.
pire, alertes, notes = T.mesurer_le_cote(suite('AR' * 16), 27, 31)
verifie('mesure : un écart de deux avec un soir à venir, retour à Game design', alertes and not notes)
pire, alertes, notes = T.mesurer_le_cote(suite('AR' * 16), 31, 31)
verifie('mesure : fenêtres toutes en ligne, notées sans retour', notes and not alertes)

# --- 3. construire.py : un texte écrit qui prend une case d'une autre issue est signalé -------------------------------
table = [{'role': 'jour', 'rang': 1, 'issue': 'adopte'}, {'role': 'jour', 'rang': 2, 'issue': 'rejete'},
         {'role': 'jour', 'rang': 3, 'issue': 'rejete'}]
ecrits = {('jour', 1): {'issue': 'adopte'}, ('jour', 2): {'issue': 'adopte'}}
verifie('construire : le texte du jour 2 n\'a pas l\'issue de sa case, signalé ; le jour 1, même issue, non',
        C.issues_changees(table, ecrits) == [(2, 'rejete', 'adopte')])

# --- 4. planifier.py : l'ordre d'une graine est le même à chaque fois -------------------------------------------------
cases = [{'tension': x, 'issue': 'adopte' if k % 2 else 'rejete', 'commission': f'c{k % 4}', 'formes': ['objet:amendement']}
         for k, x in enumerate('SSEEPPTT')]
o1, _ = P.ordre_de_la_graine(7, cases, [], [], 50)
o2, _ = P.ordre_de_la_graine(7, cases, [], [], 50)
verifie('planifier : même graine, même ordre ; jamais la même tension deux jours de suite',
        o1 == o2 and o1 is not None and all(o1[k]['tension'] != o1[k + 1]['tension'] for k in range(len(o1) - 1)))
verifie('planifier : la suite lue par la vérification', [x['rang'] for x in P.jours_de_la_verification(o1)] == list(range(1, 9)))

print('tout passe' if ok else 'ÉCHECS')
sys.exit(0 if ok else 1)
