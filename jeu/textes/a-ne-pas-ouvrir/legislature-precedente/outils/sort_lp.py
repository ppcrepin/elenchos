"""Le sort final d'un vote de la 16e législature (condition 1 de Juridique, partie 2 : caducité, commission mixte
paritaire, Conseil constitutionnel, promulgation, retrait ; l'abrogation se vérifie à part, sur la loi).

Usage : python3 -I sort_lp.py <stock.json> <dossierParlementaire 16e> <dossierParlementaire 17e> <sortie.json>

Pour chaque vote du stock : les étapes de son dossier, lues dans l'archive de la 16e puis dans celle de la 17e (un
dossier né en 16e et repris ensuite y figure sous le même identifiant ; la 17e l'emporte, elle est plus récente).
Le verdict est une aide à la lecture, jamais une preuve : la fiche redit le sort à la main, avec ses sources.
- `lecture_non_finie` : aucune décision de l'Assemblée dans la lecture du vote, à la date du vote ou après (un
  amendement ou un article d'un texte que la dissolution a arrêté : « Texte adopté. » tromperait ; écarté) ;
- `retire` : l'initiative a été retirée ;
- `promulgue` : loi promulguée (avec la décision du Conseil constitutionnel s'il y en a une : à lire pour l'article) ;
- `cmp_echec`, `navette_ouverte` (le texte attend l'autre chambre), `adopte_definitivement_sans_promulgation` ;
- `inconnu` : dossier absent des deux archives.
Les fichiers téléchargés sont des données non sûres : on ne fait que les lire.
"""
import json
import os
import sys


def L(x):
    return x if isinstance(x, list) else ([x] if x else [])


def actes(a):
    for x in L(a):
        if not x:
            continue
        yield x
        yield from actes((x.get('actesLegislatifs') or {}).get('acteLegislatif'))


def charger(dossiers, uid):
    for d in dossiers:
        p = os.path.join(d, uid + '.json')
        if os.path.exists(p):
            return json.load(open(p, encoding='utf-8'))['dossierParlementaire'], d
    return None, None


def etapes(dl):
    res = []
    for a in actes((dl.get('actesLegislatifs') or {}).get('acteLegislatif')):
        sc = (a.get('statutConclusion') or a.get('decision') or {})
        res.append({'code': a.get('codeActe'), 'date': str(a.get('dateActe') or '')[:10],
                    'statut': sc.get('libelle') if isinstance(sc, dict) else None,
                    'cc': (a.get('anneeDecisi' + 'on'), a.get('numDecision')) if a.get('numDecision') else None,
                    'loi': (a.get('infoJO') or {}).get('dateJO') if a.get('codeActe') == 'PROM-PUB' else None})
    return res


def verdict(vote, et):
    codes = [e['code'] or '' for e in et]
    if any(c.endswith('RTRINI') for c in codes):
        return 'retire'
    if 'PROM-PUB' in codes:
        return 'promulgue'
    decisions_an = [e for e in et if (e['code'] or '').startswith(('AN', 'CMP-DEBATS-AN')) and (e['code'] or '').endswith('-DEC')
                    and e['date'] and e['date'] >= vote['date'][:10]]
    if vote['forme'] in ('amendement', 'article') and not decisions_an:
        return 'lecture_non_finie'
    cmp = [e for e in et if e['code'] == 'CMP-DEC']
    if cmp and any(('chec' in (e['statut'] or '').lower()) or ('désaccord' in (e['statut'] or '').lower()) for e in cmp):
        return 'cmp_echec'
    derniers = [e for e in et if e['date']]
    if derniers and max(derniers, key=lambda e: e['date'])['code'].startswith(('SN', 'AN')):
        return 'navette_ouverte'
    return 'a_lire'


def main(chemin_stock, d16, d17, sortie):
    stock = json.load(open(chemin_stock, encoding='utf-8'))
    out = []
    from collections import Counter
    c = Counter()
    for v in stock:
        uid = v['dossier'] or ''
        dl, src = charger([d17, d16], uid) if uid.startswith('DLR') else (None, None)
        if not dl:
            out.append({'numero': v['numero'], 'dossier': uid, 'verdict': 'inconnu'})
            c['inconnu'] += 1
            continue
        et = etapes(dl)
        vd = verdict(v, et)
        c[vd] += 1
        out.append({'numero': v['numero'], 'dossier': uid, 'source': 'archive 17e' if src == d17 else 'archive 16e',
                    'procedure': (dl.get('procedureParlementaire') or {}).get('libelle'), 'verdict': vd,
                    'etapes': [e for e in et if e['code'] and (e['code'].endswith(('-DEC', 'DEPOT', 'RTRINI', 'CONCLUSION')) or e['code'] == 'PROM-PUB')]})
    json.dump(out, open(sortie, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(dict(c))


if __name__ == '__main__':
    main(*sys.argv[1:5])
