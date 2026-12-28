<!-- La place du jour, selon Juridique, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la place du jour, selon Juridique

**Verdict.** La donnée est acceptable. Elle ne bloque pas la construction. Quatre points sont à régler avant la mise en ligne : une ligne dans la carte du code, une ligne dans `donnees.md`, une clé et une phrase dans « Emporter mes données », et un effacement immédiat du côté du proche. Rien ne change dans la politique de confidentialité ni chez Apple.

## 1. Les quatre lignes demandées

- **Le but.** Ne pas montrer deux fois à un joueur, le même jour, la réponse ou le visage d'un proche quand un cercle change dans la journée (règle 3, R8 ; règle 4). C'est l'usage 1, « faire tourner le jeu » (D-042 point 2), sur la même base légale que le jeu (art. 6.1.b). Ce n'est pas un but nouveau.
- **La durée.** La ligne vaut jusqu'au 18h qui finit son jour de jeu. Elle est ensuite effacée au passage suivant du ménage, vers 4h.
  - Back-end écrit « moins de 24 heures » : c'est vrai de la validité, pas de la conservation. Une ligne écrite à 18h00 peut rester environ 34 heures.
  - « Moins de 24 heures » ne doit donc jamais s'écrire dans un texte pour les joueurs.
  - Pas d'heure dans la ligne, le jour seul. Sinon elle devient un journal des premières visites. C'est le même choix que `manche.validee`, « sans heure, pour ne pas former un journal des habitudes » (`donnees.md`, partie 4).
- **« Emporter mes données » : oui, inclure, sans les proches.**
  - (Recommandé) **Un compte par cercle, sans nom ni identifiant.** C'est l'accès de l'art. 15.3, et seulement lui. La donnée est calculée par le serveur, donc l'art. 20 ne s'applique pas, comme pour le portrait. L'art. 15.4 et P-36 (« rien de tes proches ») imposent de retirer le proche. Une fois le proche retiré, regrouper par cercle ne fait rien perdre et se lit mieux (art. 12.1).
  - Une ligne par proche, anonyme. C'est exact, mais plus long à lire, sans rien apprendre de plus.
  - Ne pas l'inclure. Déconseillé : l'en-tête du fichier (« ce qu'Elenchos garde de toi ») deviendrait faux. Le précédent va dans l'autre sens : `reprise_revelation` et `repondre_ouvert`, qui vivent aussi peu de temps, sont dans le fichier.
  - Dans le fichier de Hugo, ne jamais mettre les lignes de Marie où Hugo est le proche. Elles diraient à Hugo si Marie a ouvert le jeu, et où il lui est proposé (art. 15.4). C'est la même règle que pour l'auteur d'une carte, que le fichier ne donne jamais.
- **La ligne de la carte des données** : texte exact au point 3.

## 2. Révèle-t-elle une opinion ?

- **Directement : non.** Elle ne contient ni position, ni raison, ni texte.
- **Par recoupement : non.**
  - Le critère est celui de la Cour de justice de l'Union (C-184/20, 1er août 2022) : une donnée relève de l'art. 9 si une déduction ou un recoupement peut en tirer une donnée sensible.
  - La place ne dépend que de trois choses : qui est dans quel cercle, qui a répondu à temps, et le tirage secret de la règle 3. Rien ne vient du contenu d'une réponse. Aucun recoupement ne peut donc en tirer une opinion, même avec la révélation.
- **Ce qu'elle peut porter : un indice de participation.** Elle peut dire si un proche a répondu à temps, par la branche « son absence viderait la manche ».
  - Ce n'est pas une opinion. La table `carte` dit déjà plus, et ses verdicts sont en clair.
  - Le joueur voit le même jour, dans Deviner, les visages proposés dans chaque manche. Le fichier, sans nom, n'en dit pas plus. Il dit seulement combien de proches, et dès la première visite.
  - Condition : rester ainsi. Voir le test e au point 5.
- **Qualification.** Ce sont des données personnelles de deux personnes, le joueur et le proche (art. 4.1). Elles sont pseudonymisées par des identifiants tirés au hasard, et restent personnelles (art. 4.5). Ce sont des données ordinaires, pas de l'art. 9.
- **Après un « Quitter ».** Les lignes de Marie gardent, jusqu'au ménage, le lien « Hugo, place de Marie dans Amis ». C'est exactement ce qui corrige le défaut : la donnée est nécessaire (art. 5.1.c).
  - La durée est courte. Seule la session de Marie la lit, et Marie savait déjà que Hugo était dans Amis.
  - Le journal des départs garde déjà plus, pendant 35 jours. Ne pas s'en servir à la place est juste : ce serait changer son but (art. 5.1.b ; `heure-du-depart-juridique.md`).
- **Lignes rouges (§9).** Aucune n'est touchée. C'est le plan d'un joueur, lu par lui seul. Rien ne passe d'un cercle à un autre.

## 3. Les mots exacts

### Politique de confidentialité (« Qui, durée, droits », N6, `/confidentialite`) : aucun mot

- « Ce que tu as déjà vu […], pour ne pas te le montrer deux fois » couvre le but. « Tes devinettes » couvre la nature de la donnée.
- « Tant que ton compte existe » reste vrai comme durée maximale.
- N6 décrit des familles de données, pas chaque table : `journee_cercle` et `compte_texte_cercle` n'y sont pas nommées non plus.
- Une condition : « "Tout effacer" les efface tout de suite » doit rester vrai pour les lignes où le joueur est le proche (point 5 a).
- Si Cohérence ou le porteur veulent malgré tout le dire, à la prochaine révision de N6, une phrase s'ajoute après la ligne « Ce que tu as déjà vu… » : « Pour la même raison, le jeu note chaque jour dans quel cercle chacun de tes proches t'est proposé, et l'efface le lendemain. »

### « Emporter mes données » (`jeu/src/serveur/emporter.ts`)

- Dans `en_cours`, une clé `places_du_jour`. Par exemple :
  `[ { "jour": "2026-12-28", "cercle": "Amis", "proches": 2 }, { "jour": "2026-12-28", "cercle": "Famille", "proches": 2 }, { "jour": "2026-12-28", "cercle": "nulle part", "proches": 1 } ]`
- Comment s'écrit chaque ligne :
  - une place qui existe donne le nom de son cercle, comme ailleurs dans le fichier ;
  - « nulle part », ou une place que le joueur n'a plus, donne « nulle part » ;
  - jamais le proche, jamais un identifiant (P-26 : « jamais un numéro qui permettrait de la relier à un membre »).
- Une phrase de plus dans `ENTETE`, mot pour mot :
  > « places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu te propose dans chacun de tes cercles (« nulle part » : dans aucun), sans leur nom. Le jeu le note dès que tu ouvres le jeu ce jour-là, pour ne pas te montrer deux fois la réponse d'un proche si un cercle change dans la journée. Ces notes servent jusqu'à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.
- « Que tu as quitté » est évité exprès : avec le retrait d'un membre (D-174), une place peut disparaître sans départ choisi.

### Carte du code (`jeu/src/base/carte.ts`)

Les noms des colonnes sont des hypothèses, que Back-end fixe.
```ts
  // La place du jour (départ en journée ; Back-end, 28 décembre 2026) : pour chaque jour de jeu, la place du joueur dans
  // le cercle où chacun de ses proches lui est servi et proposé, ou « nulle part ». Ni réponse, ni raison, ni pseudo, ni
  // nom de cercle, ni heure. Elle ne dépend que des cercles, de qui a répondu à temps et du tirage de la règle 3, jamais
  // du contenu d'une réponse : pas, à elle seule, une donnée de l'art. 9 (Juridique, 28 décembre 2026). Écrite et lue
  // par le joueur seul.
  place_du_jour: {
    usage: 1, duree: 'Valable jusqu’au 18h qui finit son jour de jeu, puis effacée au ménage qui suit ; elle reste au départ d’un cercle, jusqu’à ce 18h ; effacée par « Tout effacer », celles du joueur et celles où il est le proche ; dans son fichier « Emporter mes données », le nombre de proches par cercle, sans les proches ni les identifiants',
    colonnes: { joueur_id: 'reference', jour: 'date', proche_id: 'reference', place_id: 'identifiant' },
  },
```
`proche_id` prend la forme `'reference'` s'il a sa clé étrangère (point 5 a), sinon `'identifiant'`. `place_id` n'a pas de clé étrangère et peut être vide : forme `'identifiant'`, comme `depart.membre_id`.

### Carte des données de `docs/etape-6/donnees.md`, partie 4 (une ligne)

| Place du jour : pour chaque jour de jeu, la place du joueur dans le cercle où chacun de ses proches lui est servi, ou « nulle part » ; des identifiants tirés au hasard, sans réponse, raison, pseudo, nom de cercle ni heure | 1 | Scalingo | Jusqu'au 18h qui finit le jour de jeu ; reste au départ d'un cercle ; effacée par « Tout effacer », celles du joueur et celles où il est le proche | Juridique, 28 décembre 2026 ; Back-end, départ en journée, 1.2 |

La convention de cette partie (une durée est une échéance, la ligne part au ménage qui suit) dit déjà le passage de 4h.

## 4. Apple

- **La fiche « App Privacy » (partie 4.1 de `sortie/juridique.md`) ne change pas, ni maintenant, ni après la correction.**
  - Les identifiants entrent dans « Identifiers › User ID », déjà déclaré.
  - Le plan entre dans « User Content › Gameplay Content », déjà déclaré (devinettes).
  - Le but reste « App Functionality », la donnée reste liée à la personne, il n'y a pas de pistage.
  - La fiche décrit des types de données, pas des tables. Le manifeste de confidentialité de l'application suit la fiche : il ne change pas non plus.
- La version envoyée à Apple n'est pas touchée. Les notes au relecteur non plus.
- Le changement est du côté du serveur. Il part après la relecture, jamais pendant (D-102 point 2, D-163), ce que Back-end prévoit.

## 5. Conditions de conception, avant la mise en ligne (non bloquant pour construire)

a. **Effacer tout de suite les lignes où le joueur est le proche.**
   - (Recommandé) Si le proche est noté par l'identifiant de son compte, et non par sa place : une clé étrangère vers `joueur`, avec effacement en cascade. Elle ne joue pas à un départ de cercle, seulement à l'effacement du compte. Elle tient « Tout effacer… tout de suite » mot pour mot. Elle couvre aussi le rejeu des effacements après une restauration. Il existe un précédent : `invitation.invite_joueur_id`, qui se vide à l'effacement.
   - À défaut, le ménage. C'est acceptable : il reste un identifiant opaque d'un compte effacé, jusqu'à 4h au plus tard. Mais N6 devient approximatif sur ce point.
   - À confirmer par Back-end, avec les règles d'accès de la base.

b. **Ne jamais ajouter d'heure** dans la ligne.

c. **Tests à ajouter** (Back-end, point 3, test 9) :
   - le fichier de Marie ne contient aucun identifiant de la base, ni celui de Hugo (P-36 : « aucun traceur de B ») ;
   - le fichier de Hugo ne contient aucune ligne de Marie ;
   - après un « Tout effacer » de Hugo, les lignes de Marie sur Hugo ont disparu, dans la même transaction ;
   - poser un visage ne change pas `places_du_jour` : le fichier ne peut pas servir à deviner (comme `fuite-export.test.ts`) ;
   - test e : avant 18h, pour chaque manche ouverte, le compte du fichier égale le nombre de visages proposés.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Appliquées** : P-36 (tout ce qui est rangé sous l'identifiant du joueur, rien des autres) ; P-26 et P-27 (aucun identifiant, aucun proche nommé dans le fichier) ; D-042 point 2 (usage 1, liste fermée) ; le choix « sans heure » de `manche.validee`.
- **Tenues** :
  - D-163 : N6 ne change pas ;
  - D-102 point 2, D-182 et D-183 : la version envoyée à Apple ne change pas, et « rien d'ajouté pour Apple » tient ;
  - règle 4 et D-065 point 1 : pas de réponse gardée, et le non-répondant n'est pas trahi ;
  - D-174 : les mots du fichier valent aussi pour un retrait.
- **Journal des départs** (0015 ; `heure-du-depart-juridique.md` ; D-115 point 14) : il n'est pas réutilisé, et Juridique approuve ce choix.
- **Corrigé dans le rapport de Back-end** (ce n'est pas une décision) : « moins de 24 heures » est la validité de la ligne, pas sa durée de conservation.
- **D-120** : une restauration peut ramener des places plus anciennes. C'est le même genre de perte, déjà acceptée.

## Limites

- Juridique n'est pas avocat, et ceci n'est pas un avis juridique définitif. Sources lues sans recherche web. Mon état du droit date de juin 2026 : RGPD ; CJUE C-184/20 ; lignes directrices 01/2022 du Comité européen de la protection des données sur le droit d'accès, citées de mémoire. Les catégories d'Apple sont reprises de la partie 4.1, sans vérification ce jour.
- **Ce que j'ai lu.**
  - En entier : ma définition, `CLAUDE.md`, les deux rapports du brief, `heure-du-depart-juridique.md`, `carte.ts`.
  - En partie : `emporter.ts` (en-tête et fichier), les parties 1, 2 et 4.1 de `sortie/juridique.md`, la partie 4 de `donnees.md` avec P-26, P-27 et P-36, les règles 3 à 5 de `regles.md`, `menage.ts` et `0001-tables.sql` (recherches ciblées), le §9 de `projet.md`, les titres de D-150 à D-186 et l'en-tête de D-042, D-052, D-065, D-112 et D-120.
  - Pas en entier, faute de temps : `decisions.md`, `projet.md`, `vision.md`.
- **Hypothèses à confirmer par Back-end** :
  - le proche est noté par l'identifiant de son compte ;
  - « jour » est le jour de jeu qui finit à 18h ce jour-là ;
  - dans une manche, les proches placés sont exactement les visages proposés, sur lesquels repose le test e.
- Si la table passe un jour à une ligne par joueur (à 100 000 joueurs), la qualification ne change pas. La carte et le fichier suivent.
- **Avec de vraies personnes** : faire lire la phrase de l'en-tête à deux ou trois joueurs, puis leur demander ce que le jeu garde. C'est le seul point où l'art. 12.1 (clarté) peut échouer.
- **Interdits.** Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni les rapports `tension-t-*`. Je n'ai rien modifié.
