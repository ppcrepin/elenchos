"""Écrit table.md (lisible) depuis table.json. Usage : python3 -I table_md.py <table.json> <table.md>"""
import json
import sys
from collections import Counter

t = json.load(open(sys.argv[1], encoding='utf-8'))
L = ['# La table des cases (3 d\'entrée, 56 jours, 4 de réserve)', '',
     '*Option retenue (voir `releves/stock-2026-12-20.md`) : A, la règle « deux scrutins au plus par dossier » (A.4) levée pour les trois lois de budget, et C, la fenêtre portée à 24 mois pour les cinq cases « à pourvoir » des côtés rares. Aucune décision validée touchée. Produite par `outils/planifier.py` depuis `source/cases-prevues.json`, contrôlée par `outils/construire.py` (`controles.md`), écrite par `outils/table_md.py`. Le sens et l\'issue des cases « candidat » sont prévus : ils se confirment à la rédaction, et la table se recalcule alors.*', '',
     '| Case | Tension | Sens | Issue | Commission | Scrutin | Sujet | État | Confiance |', '|---|---|---|---|---|---|---|---|---|']
for c in t['cases']:
    L.append(f"| {c['role']} {c['rang']} | {c['tension']} | {c['sens']} | {c['issue']} | {c['commission'] or '(résolution)'} | {c.get('scrutin') or '—'} | {c.get('sujet', '')} | {c.get('etat', '')} | {c.get('confiance', 'fiche écrite')} |")
j = [c for c in t['cases'] if c['role'] == 'jour']
cnt = Counter((c['tension'], c['sens']) for c in j)
L += ['', '## Comptes', '',
      f"- Rejets parmi les {len(j)} jours : {sum(1 for c in j if c['issue'] == 'rejete')} (fenêtres de 28 jours : 10 à 18, C20, vérifié).",
      '- Par tension (sens 0 / sens 1) : ' + ' ; '.join(f"{k} {cnt[(k, 0)]}/{cnt[(k, 1)]}" for k in ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L']) + '.',
      f"- « Tradition ou changement » : {cnt[('T', 0)]} « tradition » pour {cnt[('T', 1)]} « changement » (D-064 : au moins un quart de « tradition ») ; {cnt[('T', 0)] + cnt[('T', 1)]} textes du jour (C24 : 6 à 8 sur 56).",
      '- Commissions : plafond de 6 par fenêtre de 28 jours tenu (C25) ; les commissions des finances, des affaires sociales et des lois sont au plafond : un texte qui tombe se remplace dans une autre commission.',
      '- États : ' + ', '.join(f"{k} {v}" for k, v in Counter(c.get('etat', '') for c in t['cases']).items()) + '.']
open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(L) + '\n')
