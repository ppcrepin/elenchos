"""La vérification de D-171 (l'ordre tiré au hasard reçoit une vérification de plus, fixée avant le tirage) et sa mesure
à chaque lot. Écrite avant tout tirage ; la règle, fixée par un commit daté, est dans l'état de travail (ETAT.md,
26 décembre 2026, suite 14) ; la source, l'avis de Game design et ses confirmations, dans notes/d171/.

Ce fichier ne lit aucun texte : il reçoit une suite de jours, par rang, chacun avec son côté, et dit si elle passe.
Il est chargé par planifier.py (le tirage) et construire.py (la mesure).

Un jour : {'rang': r, 'adopte': vrai ou faux, 'saute': vrai ou faux, 'formes': [formes écrites comme celles du serveur,
« titre:… », « objet:… », « phrase » ; aucune pour un rejet de procédure]}. Les textes de l'entrée ne sont pas des
jours. Un rejet de procédure est un soir rejeté (c'est ce que le joueur voit).

1. Les soirs : les jours qui ne sont pas sautés. Un jour sauté n'est ni compté ni « soir d'avant ».
2. Deux indices, tous types confondus (Game design, condition 1) :
   - A, « le contraire du soir d'avant » : pour un soir qui a un soir avant lui, il tombe juste si son côté est l'opposé
     de celui du dernier soir avant lui ;
   - B, « le minoritaire des trois soirs d'avant » : pour un soir qui a trois soirs avant lui, il tombe juste si son côté
     est le moins nombreux des trois derniers soirs avant lui.
   Les soirs d'avant peuvent être en ligne.
3. La vérification au tirage (D-171 point 2), stricte :
   - le côté (`verifier_le_cote`) : chaque fenêtre de 28 rangs [d, d + 27] entièrement dans la table (d ≥ 1) ; elle compte
     ses soirs pas encore en ligne (rang plus grand que `dernier_en_ligne`) ; moins de 14 : pas jugée ; pour chaque
     indice, n soirs comptés où il s'applique, j où il tombe juste : l'écart ⌈n/3⌉ − min(j, n − j) doit valoir 0 ;
   - la confirmation de D-164 point 4 (`confirmer_d164`), pour celles des trois formes que l'ordre connaît (l'objet du
     vote et la phrase fixe ; le premier mot du titre est mesuré à part, sur les jours écrits, lot par lot) : à chaque
     fin de lot possible L, du dernier jour écrit au dernier jour de la table, les fenêtres de la mesure (D-170 point 3 :
     [d, d + 27], d de 1 à L + 7 − 27), comptées sur les jours jusqu'à L, sans les jours sautés : aucun écart de deux ;
   - un ordre est admis s'il passe les deux (`admis`). Elle passe après toutes les autres règles : elle ne juge qu'un
     ordre complet, déjà admis par elles, et refuse un ordre entier, jamais une case ; elle ne vide jamais un soir.
4. Le tirage (`tirer`) : les graines de la règle, dans l'ordre, une par une ; le premier ordre admis est gardé, les
   graines suivantes ne sont pas lancées ; chaque graine essayée est notée avec son seul résultat (admise ou non) ;
   20 graines sans ordre admis : rien n'est pris, retour à Game design.
5. La mesure de chaque lot (D-171 point 3, `mesurer_le_cote`), tolérante d'un texte : les fenêtres de D-170 point 3
   (les complètes, et celles qui finissent au plus 7 jours après le dernier jour écrit), tous les soirs y comptent, ceux
   déjà en ligne compris, sauf un jour sauté ; l'écart comme pour une forme ; retour à Game design dès un écart de deux,
   pour une fenêtre qui contient au moins un soir pas encore en ligne ; une fenêtre toute en ligne est notée, sans plus.
"""
import importlib.util
import os

ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('entrees', os.path.join(ICI, 'entrees.py'))
E = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E)

FENETRE = E.FENETRE
SOIRS_MIN = 14
GRAINES_AU_PLUS = 20
INDICES = ('A', 'B')


def ecart(j, n):
    """L'écart d'un indice sur une fenêtre, comme pour une forme (`ecart` d'entrees.py, `ecartDeForme` du serveur)."""
    return E.ecart(j, n)


def justes(jours):
    """{rang: {'A': vrai/faux, 'B': vrai/faux}} pour chaque soir où l'indice s'applique (jours rangés par rang)."""
    soirs = [x for x in sorted(jours, key=lambda x: x['rang']) if not x.get('saute')]
    r = {}
    for k, x in enumerate(soirs):
        d = {}
        if k >= 1:
            d['A'] = x['adopte'] != soirs[k - 1]['adopte']
        if k >= 3:
            adoptes = sum(1 for y in soirs[k - 3:k] if y['adopte'])
            d['B'] = x['adopte'] == (adoptes <= 1)
        r[x['rang']] = d
    return r


def _comptes(jours, debut, fin, garde):
    """Pour la fenêtre [debut, fin] : {indice: (n, j)} sur les soirs que `garde(rang)` retient."""
    jt = justes(jours)
    c = {i: [0, 0] for i in INDICES}
    for rang, d in jt.items():
        if debut <= rang <= fin and garde(rang):
            for i, v in d.items():
                c[i][0] += 1
                c[i][1] += v
    return {i: tuple(v) for i, v in c.items()}


def verifier_le_cote(jours, dernier_en_ligne):
    """La partie « côté » de la vérification : [(indice, début, n, j, écart)] pour chaque fenêtre jugée."""
    rangs = [x['rang'] for x in jours]
    if sorted(rangs) != list(range(1, len(rangs) + 1)):
        raise ValueError('la table doit couvrir les rangs 1 à N, sans trou')
    n_max = len(rangs)
    jt = justes(jours)
    sortie = []
    for d in range(1, n_max - FENETRE + 2):
        f = d + FENETRE - 1
        a_venir = [r for r in jt if d <= r <= f and r > dernier_en_ligne]
        if len(a_venir) < SOIRS_MIN:
            continue
        for i, (n, j) in _comptes(jours, d, f, lambda r: r > dernier_en_ligne).items():
            sortie.append((i, d, n, j, ecart(j, n)))
    return sortie


def _ecarts_des_formes(jours, fin_du_lot, garde_forme):
    """Les fenêtres de la mesure (D-170 point 3) du lot qui finit à `fin_du_lot`, comptées sur les jours jusque-là, sans
    les sautés : [(forme, début, écart)], pour les formes que `garde_forme` retient."""
    jusqua = fin_du_lot + E.JOURS_APRES - FENETRE + 1
    comptes = {}
    for x in jours:
        if x.get('saute') or x['rang'] > fin_du_lot:
            continue
        for fo in x['formes']:
            if not garde_forme(fo):
                continue
            for debut in range(max(1, x['rang'] - FENETRE + 1), min(x['rang'], jusqua) + 1):
                c = comptes.setdefault((fo, debut), [0, 0])
                c[0] += x['adopte']
                c[1] += 1
    return [(fo, d, E.ecart(a, n)) for (fo, d), (a, n) in comptes.items()]


def forme_connue(fo):
    """Les formes que l'ordre connaît, pour la confirmation de D-164 point 4 au tirage : l'objet du vote et la phrase."""
    return fo.startswith('objet:') or fo == 'phrase'


def confirmer_d164(jours, dernier_ecrit, garde_forme=forme_connue):
    """La confirmation de D-164 point 4 : [(forme, fin du lot, début, écart)] pour chaque écart de deux ou plus."""
    n_max = max(x['rang'] for x in jours)
    alertes = []
    for fin_du_lot in range(dernier_ecrit, n_max + 1):
        for fo, d, e in _ecarts_des_formes(jours, fin_du_lot, garde_forme):
            if e >= E.ECART_GAME_DESIGN:
                alertes.append((fo, fin_du_lot, d, e))
    return alertes


def admis(jours, dernier_en_ligne, dernier_ecrit):
    """Vrai si l'ordre passe la vérification de D-171 : le côté (aucun écart) et la confirmation de D-164 point 4."""
    return all(e == 0 for _, _, _, _, e in verifier_le_cote(jours, dernier_en_ligne)) \
        and not confirmer_d164(jours, dernier_ecrit)


def graines_de_la_regle(premiere):
    """Les graines de la règle : la première, puis les suivantes, de un en un ; 20 au plus."""
    return list(range(premiere, premiere + GRAINES_AU_PLUS))


def tirer(graines, ordre_de, est_admis):
    """Le tirage de D-171 : pour chaque graine, dans l'ordre, l'ordre qu'elle donne (`ordre_de(graine)`, ou None s'il n'y
    en a pas) ; on garde le premier admis. Rend (graine, ordre, journal) ; journal : [(graine, admise)], seul résultat
    noté ; (None, None, journal) si aucune graine n'est admise (retour à Game design)."""
    journal = []
    for g in graines:
        ordre = ordre_de(g)
        ok = ordre is not None and bool(est_admis(ordre))
        journal.append((g, ok))
        if ok:
            return g, ordre, journal
    return None, None, journal


def mesurer_le_cote(jours, dernier_en_ligne, dernier_ecrit=None):
    """La mesure de chaque lot (D-171 point 3) : fenêtres de D-170 point 3 sur les jours jusqu'au dernier jour écrit
    (par défaut, le dernier rang), tous les soirs comptés (sauf sautés). Rend (pire {indice: (écart, début)},
    alertes [(indice, début, n, j, écart)] pour un écart de deux ou plus dans une fenêtre qui contient au moins un soir
    pas encore en ligne, notes [(indice, début, n, j, écart)] pour un tel écart dans une fenêtre toute en ligne)."""
    dernier = dernier_ecrit if dernier_ecrit is not None else max(x['rang'] for x in jours)
    ecrits = [x for x in jours if x['rang'] <= dernier]
    jt = justes(ecrits)
    pire, alertes, notes = {}, [], []
    for d in range(1, dernier + E.JOURS_APRES - FENETRE + 2):
        f = d + FENETRE - 1
        for i, (n, j) in _comptes(ecrits, d, f, lambda r: True).items():
            e = ecart(j, n)
            if i not in pire or e > pire[i][0]:
                pire[i] = (e, d)
            if e >= E.ECART_GAME_DESIGN:
                a_venir = any(d <= r <= f and r > dernier_en_ligne for r in jt)
                (alertes if a_venir else notes).append((i, d, n, j, e))
    return pire, alertes, notes
