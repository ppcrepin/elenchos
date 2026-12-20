"""Les actes d'un dossier législatif (code, date, libellé), pour l'étape d'un vote (navette, définitif, aucune).

Usage : python3 -I actes.py <dossier dossierParlementaire> <DLR…>
"""
import json
import os
import sys


def liste(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def actes(a, prof=0):
    for x in liste(a):
        if not x:
            continue
        yield prof, x
        yield from actes((x.get('actesLegislatifs') or {}).get('acteLegislatif'), prof + 1)


def main(dossier_dl, uid):
    with open(os.path.join(dossier_dl, uid + '.json'), encoding='utf-8') as f:
        d = json.load(f)['dossierParlementaire']
    print(d['titreDossier']['titre'], '·', (d.get('procedureParlementaire') or {}).get('libelle'))
    for prof, a in actes((d.get('actesLegislatifs') or {}).get('acteLegislatif')):
        lib = (a.get('libelleActe') or {}).get('nomCanonique')
        print('  ' * prof + f"{a.get('codeActe')} · {str(a.get('dateActe') or '')[:10]} · {lib}")


if __name__ == '__main__':
    main(*sys.argv[1:3])
