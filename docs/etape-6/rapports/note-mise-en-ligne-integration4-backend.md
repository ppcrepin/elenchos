# La note « Mise en ligne » pour l'intégration 4 : le rapport de Back-end

*Recopié par l'orchestrateur, d'après le rapport de Back-end du 26 décembre 2026.*

*25 décembre 2026, tard le soir. Fichier modifié : `docs/etape-6/sortie/note-mise-en-ligne.md`, rien commité. Code lu sur `integration-4`, tête `3d02df2`, dans `(copie de l'intégration 4)` (rien n'y est écrit). La version en ligne est `5144f10` (D-141 point 4 ; `origin/mise-en-ligne`). Tout est lu dans le code, rien n'est joué.*

## 1. Ce qui a changé dans la note

- **En-tête** : « mise à jour pour l'intégration 4 ».
- **La règle** : une seule table nouvelle, `demonstration_relecteur`. Le signe de la panne est récrit pour cette version. En mode « roles », le jeu continuerait de répondre, et seul l'effacement des comptes de relecture échouerait (`42501`), peut-être visible seulement le lendemain matin. L'ancien texte (Répondre, Deviner… en panne) valait pour un retour plus ancien que l'intégration 3.
- **L'ancienne version connaît la coupure** : `077b7c0` devient `5144f10`. Elle connaît aussi « Quitter », l'alerte, la phrase de la semaine et les badges rares. Il ne lui manque que la marque des relecteurs.
- **« Cette mise en ligne (intégration 4) »** remplace celle de l'intégration 3. Elle contient :
  - ce que la version apporte ;
  - le moment : dimanche 27 avant 15h ; jamais de 17h30 à 18h30, ni quand quelqu'un joue dans Chrome, ni pendant une relecture d'Apple ; ce que coûte une mise en ligne entre 15h et 17h30 ; aucune du dimanche 18h au lundi 18h, avec la raison de l'iPhone 25 ;
  - la ligne de migration avec `"nombre":1` ;
  - `repli`, puis les quatre mots du contrôle (`migrations jouees` 1, `repli`, `textes importes`, `pret`), avec une seule phrase à nous écrire : « Les quatre mots y sont. » ;
  - le lien de coupure, pas encore fait, prévu lundi matin si le porteur l'a choisi ;
  - le chevauchement, la ligne `scalingo run` et les pages Chrome déjà ouvertes ;
  - l'iPhone 24 et 25, avec la version minimale posée lundi ;
  - une sous-partie nouvelle, « Après un retour en arrière » : le relecteur, l'iPhone 25, les textes, les badges ;
  - les lignes du journal encore valables. La phrase du « premier nettoyage » des cercles vides est retirée : il a eu lieu le 26.
- **Règle 1** : la version d'avant devient `5144f10`. La deuxième puce est récrite, car l'ancienne version a maintenant presque tout. La puce sur le badge rare non annoncé après un retour un soir est retirée : `5144f10` calcule et annonce les mêmes badges. La troisième puce (la coupure tient) reste mot pour mot, et l'ordre aussi.
- **Règle 4** : la fenêtre du dimanche vaut aussi pour cette version, pour l'iPhone 25.
- **Renvois** : une entrée nouvelle pour l'intégration 4 (code, lignes, décisions). L'entrée de l'intégration 3 est gardée comme historique. Une ligne d'historique est ajoutée à la fin, « à relire par Cohérence et par le Vérificateur ».

Le signe ▲ et le contrôle (gestes 1 à 4) n'ont pas changé. La note ne demande toujours aucune capture du journal ni aucun chiffre de la base.

## 2. Ce qui est vérifié dans le code

| Point | Où | Constat |
|---|---|---|
| Une seule migration nouvelle | `git diff --stat 5144f10 3d02df2 -- jeu/src/base/migrations/` ; `ls-tree` : 22 fichiers contre 21 | Seule `0022-relecteurs.sql` change ; 0001 à 0021 sont identiques, donc pas de `migration modifiee`. La base en ligne a 0001 à 0021 (D-141 points 4 et 5). |
| La ligne attendue | `jeu/src/base/installation.ts`, l. 25 | `{ evenement: 'migration', detail: 'migrations jouees', nombre: n }`, n = 1 |
| Le mode | `installation.ts`, l. 27 | `repli`, aucun droit posé |
| L'ordre des lignes | `jeu/src/serveur/principal.ts`, l. 124 (base), 169 (textes), 274 (`garde des badges`), 275 (`pret`) | Migrations, `repli`, textes, garde des badges, puis `pret`. D-141 point 5 cite `pret` avant `garde des badges` ; la note suit le code. |
| `textes importes` | `jeu/src/serveur/textes.ts`, l. 438 à 440 ; `git diff --quiet 5144f10 3d02df2 -- jeu/textes` : code 1 (le lot diffère), sans rien ouvrir | Le premier démarrage importe le lot ; un redémarrage dit `textes inchanges` |
| L'ancienne version accepte une base qui a 0022 | `jeu/src/base/migrations.ts` dans `5144f10`, l. 53 à 57 | Elle ne parcourt que ses propres fichiers et ne regarde pas les numéros qu'elle ignore : elle démarre et écrit `"nombre":0` |
| Le défaut du relecteur revient après un retour, en « repli » | `jeu/src/serveur/demonstration.ts`, l. 231 (lecture de la marque, absente de `5144f10`) ; en-tête de 0022, l. 38 à 43 ; `jeu/DECISIONS-TECHNIQUES.md` 6.4, l. 524 | Oui, tant que l'ancien code tourne seul : un relecteur qui a quitté son cercle n'est effacé ni le matin ni par `--effacer`. Le déclencheur (0022, l. 71) pose toujours la marque, et `demonstration_joueur_courant` (l. 95) le garde toujours hors des totaux. Le nouveau code, revenu, rattrape tous les marqués. |
| Retour en arrière, mode « roles » seulement | `jeu/src/base/roles.ts`, l. 163 ; DECISIONS-TECHNIQUES 6.4, l. 520 ; `jeu/src/serveur/planificateur.ts`, l. 547 à 555 | Le seul droit nouveau est la lecture de la marque par le ménage. Sans lui : `{"evenement":"erreur","erreur":"42501"}` au module du matin. En « repli », rien ne casse. |
| Les constantes à 25 avec l'ancien code | `entree.ts` et `revelation.ts`, identiques dans `5144f10` et `3d02df2` | L'ancien code a ses propres constantes, à `null` : aucune application ne reçoit les deux écrans, et la 25 voit ce que voit la 24. |
| iPhone 24 et 25 | `connaitDefiArrete`, `jeu/src/serveur/routes/entree.ts`, l. 104 à 108 ; `connaitPhraseSansCurseur`, `jeu/src/serveur/routes/revelation.ts`, l. 141 à 145 | Le test est `fabrication >= premiere`. Avec 25, la 24 reçoit `dehors` (elle montre l'accueil) et ne reçoit pas la phrase sans curseur ; la 25 et la 26 reçoivent les deux écrans. |
| Version minimale | `jeu/src/serveur/config.ts`, l. 276 à 279 | C'est un réglage, pas du code : la version ne le change pas |
| Chrome | `jeu/public/client.js` identique dans les deux versions | Même génération d'écrans : les pages ouvertes sont servies comme avant. Les finitions ne touchent que `droits-pages.js`, `entree.js` et `style.css`, et aucune route. |
| Badges et coupure identiques | `git diff --quiet` sur `badges.ts`, `coupure.ts`, `revelation.ts`, `entree.ts` : 0 | Mêmes badges rares et même coupure dans les deux versions ; d'où le retrait de la puce de la règle 1 |
| Les textes après un retour | `textes.ts`, l. 366 à 377 | L'ancien lot retire du calendrier les jours pas encore ouverts qu'il n'a pas. Les jours 28 à 30 ouvrent les 18, 19 et 20 janvier (`chemin-app-store.md`, partie 2) : personne ne le voit. |
| Journal, réglages, planificateur | `journal.ts`, `config.ts`, `planificateur.ts`, `principal.ts`, `installation.ts`, `migrations.ts`, `textes.ts` : `git diff --quiet` à 0 | Les lignes reprises de l'intégration 3 ne changent pas |
| Le lien de coupure | `docs/etape-6/chemin-app-store.md`, partie 6, geste 8 ; `docs/etape-6/sortie/lien-coupure.md`, dernier commit le 23 décembre | Prévu le lundi 28 au matin, si le porteur l'a choisi ; pas fait d'après les notes (D-141 point 5) |

## 3. Décisions antérieures touchées

- **D-119 point 2 a**, dont la lettre avait déjà été modifiée par D-140 point 1 : la version d'avant devient `5144f10`. C'est le même geste qu'à l'intégration 3, fait par délégation (D-102 point 1).
- **D-140 point 4, la limite gardée** (le badge rare non annoncé après un retour un soir après 18h) : la décision ne change pas. Sa puce dans la note est retirée parce qu'elle est sans objet pour un retour à `5144f10`, qui calcule les mêmes badges. Cohérence doit le confirmer.
- **D-140 point 2**, lu pour l'iPhone 25 : la fenêtre du dimanche vaut pour la version qui montre la première fois à l'iPhone la phrase d'un portrait flou (`chemin-app-store.md`, partie 4, « prudence »). Cela restreint D-075 point 2 une fois de plus. Le porteur peut lever la règle, et la note le dit. Ce n'est pas encore une entrée du journal.
- **D-140 point 1, ce que le porteur nous écrit** : la phrase « Les quatre mots y sont. » s'ajoute. Elle s'aligne sur `chemin-app-store.md`, partie 6, geste 4, et ne contient ni chiffre de la base ni capture. Cohérence doit vérifier qu'elle tient dans la liste bornée.
- **Tiennent** : D-102 point 2 ; D-125 point 1 ; D-126 point 1 a (l'ordre de la règle 1) ; la troisième puce de la règle 1, mot pour mot ; D-126 point 5 e ; D-048 ; D-120 point 2 ; D-141 point 5, complément (aucune capture).

## 4. Limites et doutes

1. **Les deux constantes valent encore `null` sur `3d02df2`** (`entree.ts`, l. 92 ; `revelation.ts`, l. 130). La note les décrit à 25, comme le dit le brief. Il faut le vérifier sur le commit qui part. Sans ce changement, la 25 ne recevrait pas les deux écrans, et la raison de la fenêtre du dimanche tomberait.
2. **Les textes : trois jours ou deux ?** Le commit `1153582` dit « textes des jours 28 et 29 ». Et `jeu/textes/` diffère entre `3d02df2` et la branche de travail (code de sortie seulement) : le jour 30 (T45, `9fccf4f`) n'est peut-être pas encore dans `integration-4`. Si la version part avec deux jours, il faut corriger « trois » dans la note : « Ce qu'elle apporte », le retour en arrière, « Les textes », et les renvois.
3. **Rien n'a été ouvert sous `jeu/textes/`.** Mais un premier `git diff --stat` sur `jeu/` a affiché des noms de fichiers et des comptes de lignes, sans contenu, peut-être sous ce dossier (`verifications/vague-15` à `17`). Je ne sais pas non plus si le nouveau lot corrige un texte déjà ouvert. Si c'est le cas, l'ancienne version, après un retour, écrirait `textes refuses` (C30) au lieu de `textes importes`. La puce « Les textes » dirait alors à tort « sans les trois nouveaux » : la base les garderait. C'est sans conséquence pour les joueurs.
4. **Le contrôle des notes A ou B le jour de l'envoi** (`chemin-app-store.md`, 3.3 ; D-143 point 3) regarde la branche `mise-en-ligne`. Un retour en arrière fait dans Scalingo ne la change pas. C'est pourquoi la note demande au porteur de nous dire tout retour avant l'envoi. Je conseille d'ajouter au contrôle du chemin la condition « aucun retour depuis ».
5. **Installer la 25 du dimanche 18h au lundi 18h** ferait aussi paraître la phrase d'un portrait flou à une relecture. C'est un geste sur l'application, pas sur le serveur : la note n'en dit rien, et le chemin ne l'interdit pas (« Si la version n'est pas dans TestFlight le dimanche vers 17h, votre soir de jeu passe au lundi »). C'est à l'orchestrateur de trancher.
6. **Le renvoi cite `docs/etape-6/rapports/note-mise-en-ligne-integration4-backend.md`**, qui n'existe pas encore. Il faut y copier ce rapport, ou corriger le renvoi.
7. **Le retrait de la puce du badge non annoncé** est lu, pas joué. J'ai vérifié que `badges.ts` et la révélation (hors constante) sont identiques. Je n'ai pas vérifié l'effet d'une étape sautée sur l'iPhone 25 (la phrase sans curseur) sur la marque « vu annoncé » pendant un retour un dimanche soir.
8. **Rien n'est joué** : aucun test lancé, aucune base, rien vu chez Scalingo. Les mots ▲ restent à confirmer sur l'écran.
9. **« comme aux trois dernières mises en ligne »** vient du journal des décisions (D-127 point 6, D-129 point 4, D-141 point 5), pas du journal du serveur.
10. **Je n'ai pas relu en entier** `docs/decisions.md` (près de 800 Ko), `projet.md` ni `vision.md`, comme mon rôle le demande. J'ai lu les entrées D-140 à D-143 et les points cités (D-102, D-119, D-126). La note n'a pas encore été relue par Cohérence ni par le Vérificateur.
