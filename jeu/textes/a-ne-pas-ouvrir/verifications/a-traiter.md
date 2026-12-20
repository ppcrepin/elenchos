# À traiter (orchestrateur)

*Vidé le 20 décembre 2026 par la quatrième passe de Contenu : le recoupement n° 3, la fidélité n° 3, l'annotation et le relevé de la vague 3 et le blocage C21 du serveur sont traités (détail dans `ETAT.md`, section « quatrième agent »). Reste ici ce qui attend quelqu'un d'autre que Contenu.*

## Vérifications de la vague 4 (paquets dans `vague-4/`)

- **Fidélité n° 4** (brief hors du dépôt) : T24 (scrutin 5384), T25 (6900, en réserve) et T26 (8641), en entier ; les corrections de T15 (lignes 1 et 3, r1) et de T19 (ligne 1, r3), reprises du rapport n° 3 ; les notes « Suite » de T10 et T16 (sort final vérifié sur les textes adoptés).
- **Annotation à l'aveugle** : `vague-4/annotation/` (5 textes, 14 raisons ; la clé `cle.json` ne va pas à l'annotateur).
- **Relevé des votes** : `vague-4/releve/` (5384, 8641, 6900).
- **Recoupement n° 4** : les nouveaux candidats 5384, 6900, 8641 (liste de la table : `vague-4/recoupement/liste.md`).

## Pour Back-end

- **C5** : libellés de commission en entier (arbitrage d) : T06, T20, T26 et deux libellés de la liste fermée dépassent 80 caractères.
- **Contrôle du dépôt** : le faux positif « plausible » est réglé dans `jeu/outils/controle.ts` (arbre de travail, à commiter avec le reste).
