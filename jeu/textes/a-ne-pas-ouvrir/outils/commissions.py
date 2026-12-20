"""Libellés de commission pris à l'organe (arbitrage de l'équipe, point d) : libelleEdition sans « de la », en entier.
Usage : python3 -I commissions.py <lot-source.json> <dossier AMO organe> [--ecrire]"""
import json, os, sys
p = sys.argv[1]; s = json.load(open(p, encoding='utf-8'))
ren = {}
for c in s['commissions']:
    o = json.load(open(os.path.join(sys.argv[2], c['identifiant'] + '.json'), encoding='utf-8'))['organe']
    ed = o.get('libelleEdition') or ''
    lib = ed[len('de la '):] if ed.startswith('de la ') else ed
    lib = lib[0].lower() + lib[1:]
    if lib != c['libelle']:
        ren[c['libelle']] = lib
        print(c['identifiant'], len(lib), repr(c['libelle']), '->', lib)
if '--ecrire' in sys.argv and ren:
    for c in s['commissions']:
        c['libelle'] = ren.get(c['libelle'], c['libelle'])
    for t in s['textes']:
        if t['commission'] in ren:
            t['commission'] = ren[t['commission']]
            t['_notes']['Commission'] = "Libellé de l'organe, en entier (arbitrage de l'équipe, point d ; relevé des votes) : il dépasse les 80 caractères de C5 (FORMAT.md), à accorder avec Back-end ; la commission n'est pas affichée."
    json.dump(s, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); open(p, 'a').write('\n')
    print('écrit')
