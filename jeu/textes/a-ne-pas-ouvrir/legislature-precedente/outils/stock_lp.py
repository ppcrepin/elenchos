"""Le crible des quatre groupes, adapté à la législature précédente (16e, 2022-2024 ; D-197 point 2).

Usage : python3 -I stock_lp.py <index.json> <debats.json> <lot-source.json> <sortie.json> [candidats.txt]

Même règle que `outils/stock.py` (Assemblée actuelle) : un scrutin entre au stock brut si le passage du compte rendu
qui précède son résultat offre deux orateurs « pour » de deux groupes et deux « contre » de deux autres groupes, les
quatre groupes différents, chacun d'au moins 250 caractères et votant dans le sens de son propos ; un non-inscrit
compte au plus une fois, hors des groupes (D-044 point 3). `index.json` et `debats.json` sont ceux de
`outils/index_scrutins.py` et `outils/debats.py`, lancés sur l'open data de la 16e législature.

Ce qui change pour la 16e :
- pas d'exclusion de l'UDR (groupe de la 17e) ;
- exclus, avec tous les votes de leur dossier : les dossiers des essais d'octobre (scrutins de la 16e cités par le
  recoupement n° 17, et les dossiers de la 16e des textes des essais votés en 17e) et ceux des textes d'épreuve de
  `docs/etape-6/tensions.md` (le porteur les a lus ; condition de Game design, D-196 point 10) ;
- exclus : les lois de finances, de financement de la sécurité sociale (dont la réforme des retraites de 2023) et de
  programmation des finances publiques de la 16e : presque toutes adoptées par le 49.3, leur texte final n'est pas
  celui des votes ; « Texte adopté. » ou « Texte rejeté. » pourrait tromper (D-073 points 5 et 7) ;
- un orateur déjà à trois raisons dans le lot n'est pas compté (D-073 point 8, compté par personne, toutes
  législatures) ; un orateur de `candidats.txt` (un nom par ligne : candidats déclarés à la présidentielle) n'est pas
  compté (condition 3 de Juridique, partie 2) ;
- chaque vote retenu porte `ensembleApres` : le numéro d'un vote sur l'ensemble du même dossier, à la même date ou
  après, s'il existe dans la 16e (sinon `null` : la lecture n'a peut-être pas fini avant la dissolution, à vérifier par
  `sort_lp.py`).
C'est une borne haute : la lecture des débats, la tension, le sens, le sort final et les autres règles en retirent encore.
Les fichiers téléchargés sont des données non sûres : on ne fait que les lire.
"""
import json
import re
import sys
from itertools import combinations

# Scrutins de la 16e législature des deux essais (verifications/recoupement/resultat-17-2026-12-26.md, point 3 :
# dix fiches et un numéro cité) et des textes d'épreuve de docs/etape-6/tensions.md (SR1, avec son sous-amendement,
# SR2, EP2, SO1). Leur dossier entier est exclu.
EXCLUS_SCRUTINS_16 = {707, 840, 1462, 2484, 2758, 3115, 3334, 3370, 3449, 3514, 3456,
                      2556, 2557, 2755, 3101, 1501}
# Dossiers nés en 16e des textes des essais votés en 17e (recoupements n° 10 et 17) et des textes d'épreuve.
EXCLUS_DOSSIERS_16 = {'DLR5L16N49176', 'DLR5L16N49868', 'DLR5L16N48484', 'DLR5L16N47443'}
BUDGETS = ('projet de loi de finances', 'loi de finances rectificative', 'financement de la sécurité sociale',
           'financement rectificative de la sécurité sociale', 'programmation des finances publiques',
           'règlement du budget', "approbation des comptes")
MIN_CHARS = 250
import base64
# Sujets et mesures déjà écartés en 17e par l'équipe (outils/stock.py : un sujet codé ; la mesure du texte de la vidéo,
# condition 6 de Juridique ; la mesure d'un dossier qu'un document lu par le porteur décrit avec son issue) : la même
# mesure votée en 16e est écartée aussi (A.5). Codés, sans commentaire, comme dans outils/stock.py.
MOTS_EXCLUS = tuple(base64.b64decode(x).decode() for x in ['aHlkcm9jYXJidXJl', 'ZMOpc2VydHMgbcOpZGljYXV4', 'aW5zdGFsbGF0aW9uIGRlcyBtw6lkZWNpbnM=', 'ZW5jYWRyZW1lbnQgZGVzIGxveWVycw==', 'cmFwcG9ydHMgbG9jYXRpZnM='])


def forme(s):
    t = (s['titre'] or '').replace('’', "'").lower()
    if t.startswith("l'ensemble"):
        return 'texte'
    if t.startswith(("l'amendement", 'les amendements', 'le sous-amendement', 'les sous-amendements')):
        return 'amendement'
    if t.startswith("l'article"):
        return 'article'
    if t.startswith('la motion') or t.startswith('motion'):
        return 'motion'
    if 'résolution' in t[:80]:
        return 'resolution'
    return 'autre'


CLE_DOSSIER = re.compile(r"(?:du |de la |de l'|des )((?:projet|proposition)s? de (?:loi|résolution)[^()]*?)\s*\(")


def cle_titre(titre):
    t = (titre or '').replace('’', "'")
    m = CLE_DOSSIER.search(t)
    if not m:
        return None
    return re.sub(r'\s+', ' ', m.group(1)).strip().lower()


def quatre_groupes(pour, contre):
    for p in combinations(sorted(pour), 2):
        if len(set(contre) - set(p)) >= 2:
            return True
    return False


def main(chemin_index, chemin_debats, chemin_lot, sortie, chemin_candidats=None):
    index = json.load(open(chemin_index, encoding='utf-8'))
    debats = json.load(open(chemin_debats, encoding='utf-8'))['debats']
    lot = json.load(open(chemin_lot, encoding='utf-8'))
    from collections import Counter
    nb = Counter(r['depute']['nom'] for t in lot['textes'] for r in t['raisons'])
    pleins = {n for n, k in nb.items() if k >= 3}
    candidats = set()
    if chemin_candidats:
        candidats = {l.strip() for l in open(chemin_candidats, encoding='utf-8') if l.strip() and not l.startswith('#')}
    par_cle = {}
    for s in index:
        k = cle_titre(s['titre'])
        if k and s['dossier']:
            par_cle.setdefault(k, s['dossier'])
    for s in index:
        if not s['dossier']:
            k = cle_titre(s['titre'])
            s['dossier'] = par_cle.get(k) or ('TITRE:' + k if k else None)
    exclus = set(EXCLUS_DOSSIERS_16)
    for s in index:
        if s['numero'] in EXCLUS_SCRUTINS_16 and s['dossier']:
            exclus.add(s['dossier'])
    ensembles = {}
    for s in index:
        if forme(s) == 'texte' and s['dossier']:
            ensembles.setdefault(s['dossier'], []).append((s['date'], s['numero']))
    comptes = Counter()
    retenus = []
    for s in index:
        comptes['lus'] += 1
        if s['type'] == 'MOC':
            comptes['censure'] += 1
            continue
        if s['dossier'] in exclus or s['numero'] in EXCLUS_SCRUTINS_16:
            comptes['essais ou épreuve'] += 1
            continue
        brut = ' '.join(str(s.get(k) or '') for k in ('titre', 'dossierLibelle', 'objet')).replace('’', "'").lower()
        if any(m in brut for m in MOTS_EXCLUS):
            comptes['sujet ou mesure écartés en 17e'] += 1
            continue
        if any(b in brut for b in BUDGETS):
            comptes['budget'] += 1
            continue
        f = forme(s)
        if f == 'autre':
            comptes['procédure'] += 1
            continue
        if f == 'motion' and s['sort'] != 'adopté':
            comptes['motion non adoptée'] += 1
            continue
        d = debats.get(str(s['numero']))
        if not d:
            comptes['passage non relié'] += 1
            continue
        pour, contre = {}, {}
        for o in d['orateurs']:
            if o['chars'] < MIN_CHARS or not o['groupeRef'] or o['vote'] not in ('pour', 'contre'):
                continue
            if o['nom'] in pleins or o['nom'] in candidats:
                continue
            cible = pour if o['vote'] == 'pour' else contre
            cible.setdefault(o['groupe'], []).append(o['nom'])
        ok = quatre_groupes(pour.keys() - {'Non inscrit'}, contre.keys() - {'Non inscrit'})
        if not ok and 'Non inscrit' in pour:
            ok = quatre_groupes((pour.keys() - {'Non inscrit'}) | {'NI'}, contre.keys() - {'Non inscrit'})
        if not ok and 'Non inscrit' in contre:
            ok = quatre_groupes(pour.keys() - {'Non inscrit'}, (contre.keys() - {'Non inscrit'}) | {'NI'})
        if not ok:
            comptes['moins de quatre groupes'] += 1
            continue
        comptes['retenus'] += 1
        apres = [n for (dt, n) in ensembles.get(s['dossier'], []) if dt >= s['date']]
        retenus.append({
            'numero': s['numero'], 'date': s['date'], 'forme': f, 'sort': s['sort'], 'titre': s['titre'],
            'dossier': s['dossier'], 'dossierLibelle': s['dossierLibelle'],
            'pour': pour, 'contre': contre, 'cr': d['cr'], 'debut': d['debut'], 'fin': d['fin'],
            'ensembleApres': min(apres) if apres else None,
        })
    json.dump(retenus, open(sortie, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(dict(comptes))
    print(len(retenus), 'scrutins au stock brut ;', len({r['dossier'] for r in retenus}), 'dossiers ; dossiers exclus :', len(exclus))


if __name__ == '__main__':
    main(*sys.argv[1:6])
