"""Compare les réponses des vérifications indépendantes à nos clés.

Usage :
  python3 -I comparer.py annotation <cle.json> <reponses.json>
  python3 -I comparer.py votes <cle-votes.json> <reponses-votes.json>

reponses.json (annotation) : {"textes": {"CODE": {"tension": "S", "favorable": 0 ou 1}},
                              "raisons": {"CODE": {"cote": "pour" | "contre", "valeur": 0 | 1 | "aucun"}}}
  « favorable » et « valeur » : 0 pour la première valeur de la tension (sécurité, égalité, solidarité collective,
  précaution, tradition, indépendance, État, décision locale), 1 pour la seconde.
reponses-votes.json : {"numéro": {"objet", "issue", "etape", "date", "suite", "auteur": {"type", "nom", "groupe", "depot"},
                       "commission", "orateurs": {"nom": {"vote", "groupe"}}}}
Écrit les écarts, un par ligne ; rien d'autre n'est jugé ici.
"""
import json
import sys


def annotation(cle, rep):
    ecarts, n = [], 0
    for c, k in cle['textes'].items():
        r = rep.get('textes', {}).get(c)
        n += 1
        if not r:
            ecarts.append(f"texte {k['id']} ({c}) : sans réponse")
            continue
        if r.get('tension') != k['tension']:
            ecarts.append(f"texte {k['id']} : tension {r.get('tension')} au lieu de {k['tension']}")
        elif r.get('favorable') != k['sens']:
            ecarts.append(f"texte {k['id']} : favorable sert {r.get('favorable')} au lieu de {k['sens']}")
    for c, k in cle['raisons'].items():
        r = rep.get('raisons', {}).get(c)
        n += 1
        if not r:
            ecarts.append(f"{k['id']} {k['raison']} ({c}) : sans réponse")
            continue
        if r.get('cote') != k['cote']:
            ecarts.append(f"{k['id']} {k['raison']} : côté {r.get('cote')} au lieu de {k['cote']} (bloquant pour un inattendu, A.7 point 10)")
        if r.get('valeur') != k['pole']:
            ecarts.append(f"{k['id']} {k['raison']} : valeur {r.get('valeur')} au lieu de {k['pole']}")
    return n, ecarts


def votes(cle, rep):
    ecarts, n = [], 0
    for num, k in cle.items():
        r = rep.get(num)
        n += 1
        if not r:
            ecarts.append(f'scrutin {num} : sans réponse')
            continue
        for champ in ('objet', 'issue', 'etape', 'date', 'suite'):
            if r.get(champ) != k['vote'][champ]:
                ecarts.append(f"scrutin {num} ({k['id']}) : {champ} {r.get(champ)} au lieu de {k['vote'][champ]}")
        if r.get('commission') != k['commission']:
            ecarts.append(f"scrutin {num} : commission {r.get('commission')} au lieu de {k['commission']}")
        a, ra = k['auteur'], r.get('auteur') or {}
        for champ in ('type', 'nom', 'groupe', 'depot'):
            if champ in a and ra.get(champ) != a[champ]:
                ecarts.append(f"scrutin {num} : auteur {champ} {ra.get(champ)} au lieu de {a[champ]}")
        for nom, o in k['orateurs'].items():
            ro = (r.get('orateurs') or {}).get(nom) or {}
            if ro.get('vote') != o['cote']:
                ecarts.append(f"scrutin {num} : vote de {nom} {ro.get('vote')} au lieu de {o['cote']}")
            if ro.get('groupe') != o['groupe']:
                ecarts.append(f"scrutin {num} : groupe de {nom} {ro.get('groupe')} au lieu de {o['groupe']}")
    return n, ecarts


if __name__ == '__main__':
    sorte, chemin_cle, chemin_rep = sys.argv[1:4]
    with open(chemin_cle, encoding='utf-8') as f:
        cle = json.load(f)
    with open(chemin_rep, encoding='utf-8') as f:
        rep = json.load(f)
    n, e = (annotation if sorte == 'annotation' else votes)(cle, rep)
    print(f'{n} éléments comparés ; {len(e)} écarts')
    for x in e:
        print('-', x)
