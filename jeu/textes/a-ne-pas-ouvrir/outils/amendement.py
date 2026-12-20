"""Un amendement de séance, lu dans l'archive de l'open data des amendements (sans l'extraire).

Usage : python3 -I amendement.py <Amendements.json.zip> <dossier DLR…> <numéro> [caractères du dispositif et de l'exposé]

Affiche, pour chaque amendement de séance (préfixe AN) de ce numéro dans le dossier : le texte visé, l'article,
le premier signataire et son groupe au dépôt (référence d'organe), la date de dépôt, le sort, le dispositif et
l'exposé sommaire (sans balises). Sert aux lignes des fiches et à la date de dépôt (FORMAT.md, partie 3, E5).
"""
import html
import json
import re
import sys
import zipfile


def plat(x, n):
    if not isinstance(x, str):
        return ''
    t = re.sub(r'<[^>]+>', ' ', x)
    t = html.unescape(t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t[:n] + (' […]' if len(t) > n else '')


def main(chemin_zip, dossier, numero, n='900'):
    n = int(n)
    z = zipfile.ZipFile(chemin_zip)
    for nom in z.namelist():
        if f'/{dossier}/' not in nom or not nom.endswith(f'N{int(numero):06d}.json'):
            continue
        a = json.loads(z.read(nom))['amendement']
        ident = a['identification']
        if ident['prefixeOrganeExamen'] != 'AN' or ident['numeroOrdreDepot'] != str(numero):
            continue
        s = a['signataires']
        div = (a.get('pointeurFragmentTexte') or {}).get('division') or {}
        cv = a.get('cycleDeVie') or {}
        sort = cv.get('sort')
        corps = (a.get('corps') or {}).get('contenuAuteur') or {}
        print(f"# {ident['numeroLong']} · {a['uid']} · texte {a['texteLegislatifRef']} · {div.get('articleDesignation')} ({div.get('avant_A_Apres')}) · {div.get('titre')}")
        print(f"  auteur {s['auteur'].get('typeAuteur')} {s['auteur'].get('acteurRef')} groupe {s['auteur'].get('groupePolitiqueRef')} · {plat(s.get('libelle'), 300)}")
        print(f"  dépôt {cv.get('dateDepot')} · sort {sort if isinstance(sort, str) else (sort or {}).get('@xsi:nil') and '—'}")
        print(f"  dispositif : {plat(corps.get('dispositif'), n)}")
        print(f"  exposé : {plat(corps.get('exposeSommaire'), n)}")


if __name__ == '__main__':
    main(*sys.argv[1:5])
