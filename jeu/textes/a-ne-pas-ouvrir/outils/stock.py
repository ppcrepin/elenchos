"""Le stock brut : les scrutins dont le débat en séance offre de quoi écrire quatre raisons.

Usage : python3 -I stock.py <index.json> <debats.json> <sortie.json> [date minimale AAAA-MM-JJ]

Un scrutin est retenu au stock brut si, dans le passage du compte rendu qui précède son résultat :
- au moins deux orateurs de deux groupes différents ont voté pour, et deux d'autres groupes contre,
  les quatre groupes étant différents (projet §8, C14) ;
- chacun a parlé au moins 250 caractères (un « Défavorable. » n'est pas un argument) ;
- un député non inscrit compte au plus une fois, hors des groupes (D-044, point 3) ;
- l'UDR avant le 5 septembre 2025 n'est pas retenue : son organe ne porte qu'un sigle (A.7, point 2).
Exclus : le dossier du budget de l'État pour 2026 (recoupe un essai), les textes d'épreuve publiés dans
docs/etape-6/tensions.md (le porteur a pu les lire), les votes de procédure, les motions de censure, les
motions de rejet non adoptées, et une liste de dossiers écartés par la règle de l'équipe (EXCLUS_DOSSIERS).
C'est une borne haute : la lecture des débats, la tension, le sens et les autres règles en retirent encore.
"""
import json
import re
import sys
from itertools import combinations

EXCLUS_DOSSIERS = {
    'DLR5L17N52428',  # budget de l'État pour 2026 : recoupe un essai (brief de l'orchestrateur)
    'DLR5L17N53069',  # encadrement des loyers : texte de la vidéo, écarté tant qu'elle circule (condition 6 de Juridique)
    'DLR5L17N51516',  # un document lu par le porteur décrit un de ses votes et son issue (orchestrateur, 27 décembre 2026)
}
EXCLUS_SCRUTINS = {840, 853, 4438, 3264, 3273}  # textes d'épreuve de tensions.md (17e législature)
import base64
MOTS_EXCLUS = (base64.b64decode('aHlkcm9jYXJidXJl').decode(),)  # sujet écarté par l'équipe, codé, sans commentaire
# Le même dossier, sous la clé tirée du titre (ses votes n'ont pas de dossier dans l'open data), codée, sans commentaire.
EXCLUS_DOSSIERS.add(base64.b64decode('VElUUkU6cHJvcG9zaXRpb24gZGUgbG9pIHZpc2FudCDDoCBsdXR0ZXIgY29udHJlIGxlcyBkw6lzZXJ0cyBtw6lkaWNhdXgsIGQnaW5pdGlhdGl2ZSB0cmFuc3BhcnRpc2FuZQ==').decode())
UDR_SIGLE = 'PO847173'
MIN_CHARS = 250


def forme(s):
    t = (s['titre'] or '').replace('’', "'").lower()
    if t.startswith("l'ensemble"):
        return 'texte'
    if t.startswith(("l'amendement", 'les amendements', 'le sous-amendement', 'le sous-amendmeent')):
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
    """Le texte en discussion, tiré du titre du scrutin, pour les scrutins sans dossier dans l'open data."""
    t = (titre or '').replace('’', "'")
    m = CLE_DOSSIER.search(t)
    if not m:
        return None
    return re.sub(r'\s+', ' ', m.group(1)).strip().lower()


def quatre_groupes(pour, contre):
    """Vrai s'il existe deux groupes « pour » et deux « contre », tous différents."""
    for p in combinations(sorted(pour), 2):
        reste = sorted(set(contre) - set(p))
        if len(reste) >= 2:
            return True
    return False


def main(chemin_index, chemin_debats, sortie, date_min='2000-01-01'):
    with open(chemin_index, encoding='utf-8') as f:
        index = json.load(f)
    with open(chemin_debats, encoding='utf-8') as f:
        debats = json.load(f)['debats']
    # Les scrutins d'octobre 2025 à février 2026 n'ont pas de dossier dans l'open data : on le retrouve par le titre.
    par_cle = {}
    for s in index:
        k = cle_titre(s['titre'])
        if k and s['dossier']:
            par_cle.setdefault(k, s['dossier'])
    for s in index:
        if not s['dossier']:
            k = cle_titre(s['titre'])
            s['dossier'] = par_cle.get(k) or ('TITRE:' + k if k else None)
    dossiers_exclus = set(EXCLUS_DOSSIERS)
    for s in index:
        if s['numero'] in EXCLUS_SCRUTINS and s['dossier']:
            dossiers_exclus.add(s['dossier'])
    retenus = []
    for s in index:
        if s['date'] < date_min or s['type'] == 'MOC':
            continue
        if s['dossier'] in dossiers_exclus or s['numero'] in EXCLUS_SCRUTINS:
            continue
        if 'projet de loi de finances pour 2026' in (s['titre'] or '').replace('’', "'"):
            continue  # même dossier que DLR5L17N52428, toutes lectures
        brut = ' '.join(str(s.get(k) or '') for k in ('titre', 'dossierLibelle', 'objet')).lower()
        if any(m in brut for m in MOTS_EXCLUS):
            continue
        f = forme(s)
        if f == 'autre':
            continue
        if f == 'motion' and s['sort'] != 'adopté':
            continue
        d = debats.get(str(s['numero']))
        if not d:
            continue
        pour, contre = {}, {}
        ni = 0
        for o in d['orateurs']:
            if o['chars'] < MIN_CHARS or not o['groupeRef'] or o['vote'] not in ('pour', 'contre'):
                continue
            if o['groupeRef'] == UDR_SIGLE:
                continue
            cible = pour if o['vote'] == 'pour' else contre
            cible.setdefault(o['groupe'], []).append(o['nom'])
        if not quatre_groupes(pour.keys() - {'Non inscrit'}, contre.keys() - {'Non inscrit'}):
            # un non-inscrit peut compléter une seule case
            ok = False
            if 'Non inscrit' in pour and quatre_groupes((pour.keys() - {'Non inscrit'}) | {'NI'}, contre.keys() - {'Non inscrit'}):
                ok = True
            if 'Non inscrit' in contre and quatre_groupes(pour.keys() - {'Non inscrit'}, (contre.keys() - {'Non inscrit'}) | {'NI'}):
                ok = True
            if not ok:
                continue
        retenus.append({
            'numero': s['numero'], 'date': s['date'], 'forme': f, 'sort': s['sort'], 'titre': s['titre'],
            'dossier': s['dossier'], 'dossierLibelle': s['dossierLibelle'],
            'pour': {g: n for g, n in pour.items()}, 'contre': {g: n for g, n in contre.items()},
            'cr': d['cr'], 'debut': d['debut'], 'fin': d['fin'],
        })
    with open(sortie, 'w', encoding='utf-8') as f:
        json.dump(retenus, f, ensure_ascii=False, indent=0)
    print(len(retenus), 'scrutins au stock brut depuis', date_min)


if __name__ == '__main__':
    main(*sys.argv[1:5])
