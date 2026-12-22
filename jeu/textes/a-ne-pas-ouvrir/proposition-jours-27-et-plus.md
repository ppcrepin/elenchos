# Jours 27 et suivants : les voies possibles (proposition de Contenu, 22 décembre 2026)

*Quatorzième agent Contenu. Proposition pour l'orchestrateur, à relire par Cohérence puis par le Vérificateur avant le QCM au porteur (brouillon : `docs/etape-6/sortie/textes-apres-jour-26.md`, au plus tard le 31 décembre). Codes, nombres et règles seulement. **Rien n'entre au lot** : `lot-test.json`, `confirmations.json`, `FORMAT.md`, `controles-textes.ts` et `construire.py` inchangés (empreintes relues en fin de passe, partie 7). Dossier de travail : `contenu-14/` (données), `contenu-14-scripts/` (scripts, lancés en `python3 -I`, chemins en arguments).*

## 1. Point de départ

- **Lot** : 3 textes d'entrée, 26 textes du jour (jours 1 à 26), 16 confirmations. Le jour 26 s'ouvre le 15 janvier (P = 21) ou le 16 (P = 22).
- **Tensions (jours 1 à 26)** : EM 2 (sens 0/1 : 1/1), EP 5 (2/3), L 1 (0/1), P 2 (1/1), S 5 (2/3), SO 5 (4/1), SR 4 (3/1), T 2 (1/1). Jour 26 : SO.
- **Issues** : 15 rejets sur 26. **Formes (C21, fenêtre 1)** : `objet:texte` 2 adoptés / 0 rejeté (jours 1 et 6) ; `objet:amendement` 6/12, soit la borne basse d'un tiers ; `objet:article` 2/2 ; `objet:resolution` 1/1 ; `titre:supprimer` 5/9 (encore un rejet possible dans la fenêtre 1, pas deux).
- **Commissions (C25, fenêtre 1, entrée comprise)** : affaires sociales 6, au plafond jusqu'au jour 28 ; fenêtre 2 (jours 2 à 29) : 4. Les autres commissions sont à 4 au plus ; les résolutions sans commission sont à 3.
- **Raisons (C22, 116)** : RN 14, à la borne haute (14,1 ; elle monte d'environ 0,49 par texte, donc environ une raison RN pour deux textes neufs) ; Horizons 6, sous la borne basse (7,0). Un orateur est à 3 raisons (D-073 pt 8). Votes de plus de 18 mois au service : 1 (T28).
- **Stock prêt hors lot** : T15 (T, sens 1, `objet:texte` adopté, commission des lois, toutes vérifications faites). Elle est possible au jour 29 ou après sans exception (T04 sort alors de la fenêtre). La fiche 7260 n'est pas utilisable (même mesure que T25).
- **Échéances (règle de l'équipe : 14 jours d'avance après l'envoi à l'App Store)** : jour 27 → 16/01 (P = 21), prêt le 02/01 ; jour 28 → prêt le 03/01 ; jour 33 → 08/01 ; jour 35 → 10/01 ; jour 43 (01/02) → prêt le 18/01. Avec P = 22, tout recule d'un jour, et le 1er février est le jour 42.

## 2. Ce qu'il faut jusqu'au 1er février

- **17 jours (27 à 43)** : T15, plus **16 textes neufs vérifiés** d'ici au 18/01, à environ un par jour à partir du 02/01. Pour mémoire, les passes 7 à 13 ont écrit 9 textes et en ont retiré 2.
- **Formes (C20 et C21 tels qu'écrits)**, d'après la simulation `contenu-14-scripts/simuler_formes.py` (toutes les fenêtres de 28 jours, « possible » en lancement, recherche bornée à 400 000 nœuds, optimale jusqu'au jour 28 seulement) :
  - **Jusqu'au jour 43 : au moins 7 textes de forme rare**, à prendre parmi les amendements adoptés, les articles ou textes rejetés et les résolutions ; jusqu'au jour 56 : 9. Le reste se remplit avec des amendements rejetés, des articles adoptés et 2 textes entiers adoptés (jours 30 et 34 dans la suite trouvée).
  - Les jours 27 et 28 se remplissent sans forme rare (deux articles adoptés), ou avec un amendement rejeté au jour 27 et un amendement adopté au jour 28.
  - La simulation ne voit ni les premiers mots des titres, ni les tensions, ni les commissions.
- **Tensions (C24, à confirmer)** : borne haute 5 jusqu'à n = 32, 6 de n = 33 à 40, 7 à n = 41. Borne basse 2 jusqu'à n = 31, 3 à n = 32, 4 à n = 40.
  - Sans clé, les jours 27 à 32 sont pris dans EM, L, P, SR et T (S et EP sont à la borne ; SO est au jour 26, puis à la borne).
  - Pour tenir la borne basse au jour 32, il faudrait +1 EM, +2 L, +1 P et +1 T (T15 compte) : 5 jours sur 6 seraient imposés à des tensions mineures, dont L, la plus rare du stock.
- **Sens (C23, 56 jours)** : SO doit encore recevoir 2 sens 1 et SR 1 sens 1 d'ici au jour 56. Les prochains S et EP iront de préférence en sens 0, et le prochain L en sens 0. C'est non bloquant en lancement (`sensPossibles`).

## 3. Les voies

| Voie | Jours débloqués | Règle pliée | Qui décide |
|---|---|---|---|
| (a) Exception C21 `objet:texte`, fenêtre 1, un texte (T15 au jour 27) | **0 jour net** : T15 passe du jour 29 au jour 27 ; la première échéance d'un texte neuf recule du 02/01 au 03/01 | D-041 (règle de forme ; D-073 pt 9 l'applique à l'objet) | Porteur |
| (b1) Clés C24 de borne haute pour S, EP et SO (6 avant n = 33, 7 avant n = 41) | Aucun texte par elle-même ; ouvre aux jours 27 à 32 les trois tensions au plus gros stock | C24 (à confirmer, proposé par Contenu) ; conforme à D-074 pt 5 (concentration sur S, SR, SO, EP, environ 10 sur 63, au-dessus de la borne 9 de C24 à n = 63) | Équipe (orchestrateur ; ratification de D-074 pt 5 en attente) |
| (b2) Clés C24 de borne basse (EM, L, P, T sous floor(n/8)−1 à partir de n = 32), comme la clé L:1 | Lève l'obligation de 5 jours mineurs sur 6 (jours 27 à 32) | C24 (à confirmer) | Équipe |
| (b3) Septième texte des affaires sociales (D-074 pt 3), jours 27 et 28 seulement | Ouvre ce stock aux jours 27 et 28 (dans la liste neuve : 44 amendements rejetés et 28 articles adoptés ; ses 4 textes adoptés restent bloqués par C21 dans la fenêtre 1), pour une grande tension : SR sans clé ; S, EP et SO avec (b1) | Aucune : applique D-074 pt 3 ; la liste des grandes tensions, et (b1) pour S, EP et SO, reposent sur D-074 pt 5, à ratifier ; condition de C25 attestée par confirmation | Équipe |
| (b4) C23 assoupli | Rien avant le jour 56 (non bloquant en lancement) | E9 (D-030) | Porteur |
| (b5) C21 : bande d'un quart à trois quarts pour `objet:` | 7 formes rares → **5** jusqu'au jour 43 ; 9 → 6 jusqu'au jour 56 | D-041 | Porteur |
| (b6) C21 : `objet:texte` hors contrôle | 7 → **4** jusqu'au jour 43 ; des textes entiers adoptés remplissent 7 jours sur 17 | D-041, D-073 pt 9 | Porteur |
| (b7) C21 : l'objet ne compte plus | 7 → **0** jusqu'au jour 56 | D-041 (le « type d'objet » y figure), D-073 pt 9 | Porteur |
| (c) Recherche neuve, règles telles qu'écrites | Tous les jours 27 à 43 en principe ; limite réelle : le rendement de lecture et la cadence (partie 4) | Aucune | Équipe |
| (d) Textes retirés | 0, ou 1 au mieux (T19, réécrite) | Aucune pour T19 | Équipe |
| (e1) C26 lu « vote antérieur au jour d'ouverture du texte » (proposition de Back-end, sortie-serveur.md 7.3 ; E11 tient) | Votes à partir du 05/01 ; service au plus tôt vers le jour 35 (05/01 + 4 jours de circuit + 14 jours) | C26 (lecture de Back-end ; E11, « déjà voté », tient) ; touche la pratique de D-073 pt 7 | Équipe (Back-end, Cohérence, Juridique) |
| (e2) Marge ramenée de 14 à 7 jours | Aucun texte ; chaque échéance recule de 7 jours (jour 27 : 09/01 ; jour 43 : 25/01) | Règle de l'équipe | Équipe |
| (e3) Jour vide décidé d'avance (mécanique de D-077 pt 3) | Aucun ; chaque date manquée coûte un jour de jeu | D-074 pt 4 (« aucun repli décidé d'avance ») | Porteur |
| (e4) D-073 pt 6 (2 par dossier) ou pt 8 (député) assouplis | pt 6 : 288 votes écartés par le crible pour ce motif, mais un même débat reviendrait ; pt 8 : un seul orateur bloqué, gain nul | D-073 pts 6 et 8 | Équipe (arbitrages à ratifier) |

**Effets et risques, voie par voie** :

- **(a)** Tensions : T à 3 au jour 27 (sens 1/2), et le jour 28 ne peut pas être T. Issues : 15 rejets sur 27. Commission des lois à 5 dans la fenêtre 1. Formes : `objet:texte` à 3/0 sur les jours 1, 6 et 27. Risque de neutralité : le joueur peut apprendre que « le texte entier » annonce l'adoption, ce que C21 interdit. Cette voie n'ajoute aucun texte : elle ne fait qu'avancer T15.
- **(b1, b2)** Le portrait se concentre sur S, SR, SO et EP, ce qui est voulu par D-074 pt 5. Aucun effet sur l'issue, donc pas de risque de neutralité sur le résultat. La règle « jamais la même tension deux jours de suite » est gardée. Les orchestrateurs précédents ont confirmé ces clés au cas par cas (EP:5, S:4, L:1) ; la proposition est de les poser d'un coup, à ces bornes, pour toute l'étendue.
- **(b3)** Le plafond de commission dépasse d'un texte dans une seule fenêtre. Pas de risque sur l'issue.
- **(b5)** Risque moyen : l'objet « amendement » peut atteindre trois rejets sur quatre.
- **(b6, b7)** Risque fort. En b6, les textes entiers sont tous adoptés. En b7, l'objet « amendement » passe par exemple à 6 adoptés pour 30 rejetés. Ce serait renoncer à ce que garde D-041.
- **(d)** Seul T19 pourrait revenir. Sa quatrième lecture à l'aveugle lit S, pas EM : il faudrait réécrire les raisons et refaire tout le circuit, et S est à la borne (b1, ou jour 33 au plus tôt). Les autres ne peuvent pas revenir :
  - T21, T22 et T32 recoupent un essai : le blocage tient ;
  - T23 voit son sort renversé : D-073 pt 7, blocage définitif ;
  - T31 pose la même question que l'entrée 2 : le blocage tient tant que l'entrée 2 reste ;
  - T05 est déjà au lot ;
  - 7260 porte la même mesure que T25.
- **(e1)** C'est le seul stock qui se renouvelle. Telle que FORMAT.md l'écrit pour l'allongement (« Tous ses votes restent antérieurs au premier jour »), la règle C26 borne pour toujours le jeu aux votes d'avant le 21/12 : c'est une limite de structure à signaler, au-delà du jour 63. Risques :
  - D-073 pt 7 : le sort final n'est pas connu au service (précédent : T23) ;
  - un vote récent est dans l'actualité, donc son issue peut être connue ;
  - les garde-fous de la campagne présidentielle (D-074 pt 5), à faire voir par Juridique.
- **(e2)** Cette voie gagne du temps, pas des textes. Elle réduit la réserve de sécurité de l'exploitation.

## 4. La recherche neuve (voie c), chiffrée

- **Votes nouveaux depuis la treizième passe : aucun.** Le fichier `Scrutins.json.zip` est identique (SHA-256 `152a4d4f…`, modifié le 21/12 à 23:26 GMT ; dernier scrutin : n° 10506, le 18/12 ; 10 506 scrutins entre le 08/10/2024 et le 18/12/2026). La treizième passe a noté `48eba439` pour les scrutins et `152a4d4f` pour les dossiers : les deux empreintes sont sans doute inversées.
- **Vacances de l'Assemblée** (`Agenda.json.zip`) : dernière séance le 18/12 à 16:00, prochaine le 05/01 à 15:00 (31 séances prévues ensuite : 5, 6, 7, 11, 12, 13 janvier…). **Aucun vote nouveau avant le 05/01**, et C26 tel qu'écrit les exclut de toute façon.
- **Textes plus anciens (D-074 pt 2)** : toute la 17e législature est permise. Plafond d'un cinquième voté plus de 18 mois avant le service : 8 à n = 43, dont T28, donc **7 places** jusqu'au jour 43 (11 jusqu'au jour 63).
- **Crible `contenu-14-scripts/stock14.py`**, sortie `contenu-14/stock14.tsv`, recompté par `recompte14.py` :
  - Sur 10 506 scrutins, 6 548 sont examinés après les filtres. Écartés : objet hors jeu 228, vote non disputé (moins de 2 groupes hors NI de chaque côté) 1 251, débat sans 2 + 2 groupes d'orateurs qui votent comme ils parlent 5 589, déjà au lot 36, dossier exclu ou d'un essai 2 040, dossier déjà deux fois au lot 288.
  - 371 lignes sans dossier dans l'index ont en plus été rattachées par leur titre à un dossier exclu ou d'un essai, et retirées.

  Jamais citées dans ETAT ni dans la table, hors budgets (en gras, les formes rares) :

  | Forme | Votes anciens (> 18 mois au jour 27) | Votes récents |
  |---|---|---|
  | **amendement adopté** | **23** | **5** |
  | amendement rejeté | 159 | 104 (+44 aff. soc.) |
  | article adopté | 63 | 83 (+28 aff. soc.) |
  | **article rejeté** | **1** | 0 |
  | texte adopté | 12 | 17 (+4 aff. soc.) |
  | sous-amendement adopté / rejeté | 2 / 3 | 0 / 6 (+1 aff. soc.) |
  | résolution | 0 (les 4 du crible sont déjà citées) | 0 |

  - Budgets, à juger un par un (D-073 pts 5 et 7 ; D-074 pt 5 : 4 par loi de budget) : votes anciens, 20 amendements adoptés et 16 rejetés ; votes récents, 38 amendements adoptés et 115 rejetés, 38 articles adoptés et 16 rejetés, 3 textes adoptés et 2 rejetés.
- **Ce qui est rare** :
  - **les formes rares** : environ 31 candidats ordinaires sur la forme (dont 26 anciens, qui consomment les 7 places du plafond), plus les budgets, pour 7 nécessaires ;
  - **L** : un seul texte de cette tension en 26 jours.
  Le reste du stock est abondant sur la forme. Pour fixer l'ordre de grandeur, la passe 12 a parcouru le crible de séance (322 votes sur un article ou un texte, dont 298 jamais cités) sans trouver de candidat pour la case du jour 27.
- **Limites du crible** : les lignes sans dossier dans l'index (environ les trois quarts des lignes ordinaires jamais citées : 403 sur 555) ne sont pas contrôlées pour « deux par dossier » ni pour la commission (C25). Le rattachement par le titre peut en manquer. Tout se vérifie à la lecture. Aucune fiche n'a été lue ni écrite dans cette passe.

## 5. Recommandation

**Combinaison (c) + (b1) + (b2) + (b3), sans exception de forme. T15 au jour 29.**

- Rien à demander au porteur pour la mettre en œuvre : elle ne modifie aucune décision. Il reste à l'orchestrateur de poser les clés C24 de (b1, b2), qui relèvent de D-074 pt 5, à ratifier.
- Ordre de lecture :
  1. les jours 27 et 28 ;
  2. les 23 amendements adoptés anciens, puis les budgets, pour les 7 formes rares (7 places anciennes au plus d'ici au jour 43) ;
  3. un texte L tous les 8 jours environ.
- **Elle couvre jusqu'au 1er février (jour 43, ou 42 avec P = 22) si la cadence tient** : 16 textes neufs vérifiés d'ici au 18/01, dont 2 pour les 02 et 03/01.
- Ce n'est pas garanti. Le stock suffit sur le papier, mais le rendement de lecture des formes rares est inconnu, et la cadence observée est d'environ un texte gardé par passe.
- Si la cadence décroche, chaque date manquée remonte au porteur le jour même, avec les vrais comptes (D-074 pt 4).
- Repli le moins coûteux pour la neutralité : (b5), qui réduit le besoin de formes rares de 7 à 5 ; puis (e3).
- (a) n'est pas recommandée : elle n'ajoute aucun jour et elle affaiblit C21 pour un seul jour de marge.
- (e1) est à instruire par Back-end, Cohérence et Juridique pour les jours 35 et suivants, et surtout pour l'au-delà du jour 63. Elle n'est pas nécessaire au 1er février si (c) tient.

## 6. Questions au porteur (brouillon : `docs/etape-6/sortie/textes-apres-jour-26.md`)

Un QCM, quatre options : (c)+(b) sans changement (recommandé), (a), (b5), (e3). Chaque option nomme la décision qu'elle modifie et la date qu'elle couvre.

## 7. Contrôle de fin de passe

Empreintes de départ : `contenu-14/sha256-depart.txt`. Les empreintes de fin sont relues sur les mêmes fichiers, plus `FORMAT.md`, `controles-textes.ts` et `construire.py` (le résultat est dans le rapport de la passe).

*Corrigé le 22 décembre d'après Cohérence (`docs/etape-6/rapports/textes-apres-jour-26-coherence.md`) : lignes (b3) et (e1).*
