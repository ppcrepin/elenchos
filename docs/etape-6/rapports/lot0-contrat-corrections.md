<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 0 : corrections de Cohérence sur le contrat

## Ce qui est fait

J'ai appliqué les quatorze corrections de Cohérence à `jeu/CONTRAT.md`, en un seul commit, **`93a8de0`**, posé sur `fd7e56c`. Aucun commit n'est réécrit, rien n'est poussé, et aucun autre fichier ne change. Pour chaque correction, j'ai repris le texte donné par Cohérence, sauf là où l'une de vos deux précisions le modifie.

**Les quatre corrections à faire en premier :**
- **1. Mes titres d'un cercle quitté** (2.11 et point 14) :
  - c'est une lecture provisoire du lot 0, pas une règle ;
  - elle restreint la lettre de la règle 14 et de `produit.md` §5 pour Le Devin, Le Mystère, Le Fidèle et Le Sans-Faute ; Le Pas de Côté n'est pas concerné (D-066 point 1) ;
  - elle revient au porteur (D-110 point 3) ;
  - comme vous l'avez demandé, le texte dit que Game design et Juridique la recommandent tous deux, cite leurs deux rapports, et dit que la décision reste au porteur ;
  - d'ici sa réponse, le lot 6 la construit comme provisoire.
- **2. Confirmation de Quitter** (2.6) : elle ajoute « sauf Le Pas de Côté, effacé », et dit que la phrase annonce aussi le départ de Mes titres si le porteur retient la lecture de 2.11.
- **9. Ce qui reste au porteur** (point 14) : Mes titres, la connexion par e-mail, la raison écrite sous « Autre », et l'envoi à Apple (pour mémoire). La puce sur les tensions renvoie maintenant aussi à D-097 point 4 et à D-104 point 4.
- **12. Partie 8 et « En bref »** : un bloc sur le jeu entier (D-110, D-112, D-104 point 4 et D-106 point 2, la lecture sur Mes titres). « En bref » en reprend une ligne courte.

**Les autres corrections :**
- **3.** En 2.6, « le tien compris » est marqué comme lecture du lot 0. Au point 14, les deux lectures de la règle 19 sont réunies : on peut être net sur l'écran d'un proche (4.3) et « Encore flou » sur le Cercle (4.2) le même soir. Les huit paires de 4.3 comprennent les tensions que Moi ne montre pas encore.
- **4.** La marque de `premierCercle` est écrite comme une proposition du plan, à trancher par le lot 7. Le texte dit que c'est une donnée gardée de plus, que Juridique porte à la carte des données et à « Emporter mes données ».
- **5.** Le sort de la carte où le partant était posé est précisé avant et après 18h (D-067).
- **6.** En 2.9, l'étape 5 s'applique à chaque cercle « éveillé pendant le jour de jeu du dimanche » (règle 5). Le cas des badges dans un cercle qui a dormi est ajouté au point 14, pour Game design.
- **7.** En 2.10, les pages de « Voir tout » ne montrent ni total ni rang de page. Une mention s'ajoute : « un ancien membre » dans les surprises étend D-045 point 2.
- **8.** « distinctions » devient « titres, badges et tempéraments » en 2.6 et 2.10. Le texte précise que ce mot, celui du type, n'arrive jamais à l'écran.
- **10.** La puce « Les mots » est réécrite : maquettes telles que les décisions les amendent, passages de « Qui, durée, droits » qui annoncent une mise à jour, et carte d'accord.
- **11.** Le point 14 s'ouvre sur une puce : le plan cité vaut proposition. En 2.11, le 21 février 2027 devient une « estimation du plan, partie F ».
- **13.** Statuts mis à jour : D-077 ratifié par D-083 point 1 (en 2.1 et en partie 8), D-066 et D-067 ratifiés par D-069. Quitter est rattaché au lot 7 (D-110), en 2.12 et dans l'index (5.7). Le trio d'entrée vaut « tant que les joueurs sont peu nombreux ».
- **14.** Au point 14 et en 2.11 : L'Original et Le Pont d'un cercle quitté sortent de Moi dès le départ, sans attendre le dimanche suivant ; Le Mesuré et Le Tranché restent. C'est une lecture prudente, confirmée par Game design, construite ainsi par le lot 7, et provisoire jusqu'à la décision du porteur. J'ai ajouté une remarque du rapport de Juridique : d'après la carte des données, ces tempéraments partent déjà avec le cercle.

**Un ajout hors des quatorze, du même ordre que la correction 13** : en partie 8, « consignées dans D-065, renversables » devient « ratifiées par D-069 ». D-069 ratifie D-065, et « En bref » le disait déjà.

## Vérifications

| Vérification | Résultat |
|---|---|
| `npm run -s controle` | OK |

La sortie est dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/lot0-controle-4.txt`.

Ce commit ne touche que le contrat : je n'ai relancé ni `tsc` ni les tests.

## Le reste

- `A_ECRIRE` posés : aucun.
- Migration : non.
- **Lignes à fusionner** : `jeu/CONTRAT.md` seul, commit `93a8de0`.
- **Limites** :
  - Le Vérificateur n'a pas encore relu le contrat.
  - Je n'ai pas vérifié moi-même deux renvois de la correction 9 : la règle 7, C-001 et D-027 pour la raison écrite sous « Autre », et l'état des réglages de l'e-mail. Je les ai repris tels que Cohérence les donne.
- **Décisions touchées** :
  - le contrat applique D-110 et D-112 ;
  - la lecture sur Mes titres restreint la règle 14 et `produit.md` §5 ; elle est renvoyée au porteur ;
  - aucune décision n'est modifiée par ces corrections.
