# Écart à D-071 : des vérifications sur le mauvais modèle · constat et reprise, 22 décembre 2026

*Orchestrateur, 22 décembre 2026, vers 8h. Constat fait en relisant D-071 ; aucune décision n'est modifiée.*

## La règle

D-071 (20 décembre) : **toutes les relectures et vérifications** passent sur le modèle de relecture le plus capable, différent du modèle des auteurs : le Vérificateur, Cohérence, la vérification de fidélité des fiches, les annotations à l'aveugle et le relevé des votes en double.

## Ce qui a été fait (relevé de toutes les invocations d'agents depuis le 21 décembre, 14h40)

| Vérification | Modèle employé | Conforme à D-071 |
|---|---|---|
| Vérificateur (toutes ses passes) | modèle de relecture | oui |
| Fidélité des fiches (vagues 6 à 14) | modèle de relecture | oui |
| Cohérence, première passe du 21 décembre (14h44) | modèle de relecture | oui |
| Cohérence, dix passes du 21 décembre 21h50 au 22 décembre 5h09 | modèle des auteurs (aucun modèle passé) | **non** |
| Annotations à l'aveugle, relevés, recoupements, vagues 5 à 9 | un troisième modèle, différent des auteurs | **non** (D-001 tenu, D-071 non) |
| Annotations à l'aveugle, relevés, recoupements, vagues 10 à 14 et reprises | modèle des auteurs (aucun modèle passé) | **non**, et l'annotation perd son indépendance de modèle |

Cause : les définitions d'agents ne fixent aucun modèle ; il faut le passer à chaque appel, et l'orchestrateur ne l'a fait que pour le Vérificateur et la fidélité.

## Ce qui en dépend

- Le dernier rempart a tenu : chaque livrable au porteur est passé par le Vérificateur sur le bon modèle, et chaque fiche par la fidélité sur le bon modèle (qui contrôle aussi les votes, l'auteur, les orateurs et la neutralité des lignes).
- Les passes de Cohérence non conformes sont tenues pour nulles. Le point du matin, la question sur les textes après le jour 26, la page « Si les données fuient » et la section 5.6 repassent par Cohérence sur le bon modèle avant de partir.
- Les livrables déjà remis au porteur hier (guides des étapes 5.1 à 5.3, garde-fous de l'App Store) ont eu leur Vérificateur sur le bon modèle ; leur Cohérence non conforme est à reprendre à la prochaine retouche de ces fichiers.

## La reprise (lancée le 22 décembre, vers 8h10)

- **Tout le lot du jeu** (29 textes, 116 raisons) : deux annotations à l'aveugle indépendantes, sur le bon modèle, tirées du lot par `outils/paquets.py` ; trois relevés des votes (29 scrutins) ; un recoupement complet avec les essais.
- **Les trois textes en attente** (jours 27, 28 et 30) : annotation, relevé et recoupement sur le bon modèle.
- **Cohérence** sur le bon modèle : le point du matin d'abord, puis les trois autres livrables en cours.
- **Règle d'entrée** : rien n'entre au lot, et rien du lot n'est mis en ligne pour un nouveau jour, avant ces résultats. Le lot actuel reste celui qui est sur `main` ; s'il faut le retoucher, la retouche passe par le circuit complet.

## Pour ne pas recommencer

Ligne ajoutée aux « Règles pratiques apprises » de `CLAUDE.md` : toute relecture ou vérification se lance avec le modèle de relecture de D-071, passé explicitement à l'outil `Agent`.

## Version du modèle de relecture

D-071 nomme une version précise du modèle de relecture, « le plus capable ». Les passes refaites le 22 décembre ont tourné sur la version la plus récente de ce même modèle, différente du modèle des auteurs : c'est l'intention de D-071 (« le plus capable »), relevée par Cohérence (`point-matin-coherence-d071.md`, limites ; `trois-livrables-coherence-d071.md`, C2). Aucune décision n'est modifiée.
