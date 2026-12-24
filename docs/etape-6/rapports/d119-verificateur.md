<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Vérificateur : l'entrée D-119

## Verdict

**OK avec corrections.** Le fond est exact et les réserves du porteur sont tenues. Cinq faits sont faux ou périmés, dont la ligne 132, et trois formules peuvent se lire à contresens. Tout se corrige par des mots : rien ne repart aux spécialistes.

**Note de clarté : 6/10.** Chaque point a sa raison, son exemple et sa source, mais les pas 0 à 5 ne sont jamais listés et plusieurs mots de travail restent sans définition.

Brouillon relu : `(scratchpad de la session) d119-brouillon.md`. Aucun fichier modifié.

## Réponses aux points à établir

- **Corrections de Cohérence** : toutes appliquées, B1 et B2 mot pour mot, ainsi que les corrections 1 à 11 et les remarques. Seul reste dû le retrait de « , sauf fuite de données » dans la note elle-même, prévu au septième tour (voir A9).
- **Réserves de D-102 point 3 et de D-110 point 3** : aucun point ne décide ce qui en relève. Trois précisions manquent (A9, B3, B4).
- **Décision modifiée sans le dire** : aucune trouvée. Deux formules pourraient en donner l'apparence (A6, A7).
- **Format, comparé à D-118** : titre, source, état, lecture de l'équipe, points, « Ne décide pas » et « À aligner » sont conformes. Deux manques : la ligne « À présenter au porteur » de l'« État » (A10), et le contenu du message d'après coup, que D-118 listait (A11).

## Corrections

### A. À faire (exactitude, ou lecture à contresens)

**A1. « À aligner », dernier tiret (la ligne 132).** Il est faux. Remplacer par :
> - `jeu/src/base/carte.ts`, ligne 132 (le défi d'un compte, « 7 jours au plus […] (ménage) ») : alignée au huitième tour (`4ba04a0`), non relue, à faire confirmer par Juridique (point 1 j). « La carte des données, ligne 132 » de la revue du septième tour et du rapport du huitième est la carte du code, pas `docs/etape-6/donnees.md`, dont la ligne 132 est la règle P-04. Rien n'est à aligner dans `donnees.md` pour ce point.

**A2. Point 1 j, deux endroits.**
- « la nuance du défi d'un compte, à la ligne 132 de la carte » devient « … à la ligne 132 de `carte.ts` ».
- « aux lignes 119 et 125 de `carte.ts` » devient « aux lignes 119, 125 et 132 de `carte.ts` ».

**A3. « À aligner », tiret `lot7-serveur-tour7-construit.md`, « Limite ».** C'est déjà fait : la ligne 97 du rapport porte un erratum de l'orchestrateur daté du 24 décembre. Remplacer par :
> - `lot7-serveur-tour7-construit.md`, « Limite » : fait, par un erratum de l'orchestrateur (l. 97), qui renvoie au huitième tour.

**A4. « Source », le compte des rapports.** Le rapport du sixième tour du lot B est cité au point 4 et porte « Travaux en cours, non relus ». Écrire :
> quatre rapports de tours non relus (lot 7 serveur, huitième tour ; intégration 1, sixième tour ; lot 7 écrans, phase 6 ; lot B, sixième tour)

**A5. « Source », « le septième est arrivé après la relecture de Cohérence ».** Dans l'ordre de la liste, le septième avis est celui de la Direction artistique, que Cohérence a lu. L'avis arrivé après est `carte-du-soir-etat-systeme-ux.md`. Remplacer les deux phrases par :
> Aucun rapport de Cohérence ni du Vérificateur n'existe sous les noms de ces avis. Arrivés après la relecture de Cohérence, et vus par le seul Vérificateur avec cette entrée : l'avis `carte-du-soir-etat-systeme-ux.md` (point 5 b) et le rapport du huitième tour du lot 7 serveur (statuts du point 1 ; dans « Ne décide pas », ce que la restauration ne rejoue pas, l'alerte du ménage et le cas des deux miroirs).

Puis mettre à jour la phrase en gras : « relu par Cohérence (…), puis par le Vérificateur (OK avec corrections) ; les corrections des deux sont appliquées ».

**A6. Point 1 b, le titre.** « ni en ouvrant le lien de coupure » peut se lire « on ne coupe pas par le lien de 17h30 à 18h30 », contre D-078 point 1 et D-101. Remplacer par :
> **b. On ne rouvre jamais de 17h30 à 18h30, heure de Paris : ni en redémarrant les serveurs, ni en rouvrant le jeu par le lien de coupure.** Couper reste permis à toute heure (D-078 point 1, D-101) : la règle ne vaut que pour la réouverture qui suit une restauration.

**A7. Point 3 a, le titre.** « Jamais » est démenti par les limites du même point (relance) et par 3 g (porte web). Remplacer la seconde phrase par :
> Tant que ce téléphone s'en souvient, un lien dont il jouait le défi ne mène pas à « Ce lien ne marche pas » (limites : après une relance, et sur la porte web, point g).

**A8. Point 3 g, « le point ouvert web ou application (§11.1) ».** Le journal le tient pour tranché (l. 2389 : « (1) Web ou application : tranché, D-005 »). UX dit n'avoir pas lu `docs/projet.md`. Remplacer la dernière phrase du tiret par :
> UX renvoie au §11.1 (web ou application), que le journal tient pour tranché par D-005 : sa réserve se lit « si la porte web grandit ».

**A9. Point 2 a, deux ajouts.**
- Après « Elle sera retouchée au septième tour… » : « **La note ne part pas au porteur tant que ce retrait n'est pas fait et relu.** »
- Après « Durcit D-117 point 5 : jamais, même en redémarrant. » : « La revue du troisième tour jugeait qu'un message retardé « d'une minute ou deux » « ne justifie pas « jamais » » et proposait « évitez d'en faire un » ; l'auteur du quatrième tour a gardé « jamais », comme la fenêtre de D-102 point 2. »
- Source à ajouter : `integration1-tour3-revue-code.md`, constat 3. C'est le seul endroit où j'ai trouvé « une minute ou deux ».

**A10. « État », une ligne manque (D-118 l'avait).** Ajouter :
> - À présenter au porteur : l'exception de la fuite (2 a) ; restaurer sans les journaux (1 a) ; la façon de le prévenir d'un jour sans ménage (point 6) ; la question de 6 g pour les deux états de 360 × 640 (3 f).

**A11. « À dire au porteur après coup ».** D-118 listait ce que dit le message ; ici rien. Remplacer par :
> **À dire au porteur après coup.** Un message court, à part, rédigé après la relecture de cette entrée (Cohérence, puis Vérificateur). Il dit, en exemples : après une panne, lancer une restauration reste sa décision, et deux gestes sont sur son compte (le conteneur des migrations, la mesure d'une restauration, prix dit d'abord) ; ce qu'une restauration ne refait pas (un refus d'être compté, un appareil déconnecté) ; on ne rouvre pas le jeu de 17h30 à 18h30 après une restauration, au prix d'un soir sans message ; la question de la fuite pendant cette heure, qui lui revient ; une perte de données se note dans un registre, à confirmer par l'avocat ; il faut une nouvelle version pour l'iPhone ; le défi arrêté venu d'un lien, et sa phrase sur « Nomme ton cercle » ; la phrase du serveur muet, qui change dans tout le jeu ; le tiers de seconde après une feuille ; que chaque écran qui entame sa marge lui sera présenté. Les questions viennent en QCM, à part.

### B. Conseillé (clarté et prudence)

**B1. Point 1, en tête : lister les pas.** Ils sont cités partout, jamais dits. Ajouter après la première phrase, à vérifier sur le LISEZMOI de la branche (je les déduis des rapports) :
> Les pas : 0, arrêter les serveurs et le vérifier ; 1, lire sur la base perdue la liste des cercles « en service » et les deux journaux (effacements, départs) ; 2, restaurer la copie, lire ses listes, jouer les migrations ; 3, les rejeux ; 4, la vérification ; 5, rouvrir.

**B2. Point 1 a.**
- Avant « Avec les journaux, sans la liste… » : « « Restaurer quand même » a deux branches. »
- « ni la vérification » devient « ni la vérification du pas 4 ; depuis le huitième tour, une fonction à part vérifie les rejeux (1 g) ». Sinon 1 a et 1 g se contredisent.
- « l'arrêt et l'arrêt au pas 1 » devient « l'arrêt des serveurs, et l'arrêt de l'opération si une lecture du pas 1 échoue ».

**B3. Point 1 f, « L'issue ».** Elle fait entrer dans une branche que 1 a soumet au porteur. Ajouter : « Comme en 1 a, ce passage se décide avec le porteur. »

**B4. « Lecture de l'équipe », « Rien ne coûte… ».** Ajouter : « Non vérifié : si le conteneur d'une seule commande (1 d) est facturé. Si oui, prix dit d'abord (D-063). » C'est une hypothèse de ma part : rien n'a été lancé chez l'hébergeur.

**B5. Point 1 d, « Choix de l'orchestrateur ».** Je ne peux pas établir qui a choisi. Si l'orchestrateur ne l'avait pas demandé, écrire : « Choix de l'auteur du huitième tour (« voie préférée »), repris par l'orchestrateur, par délégation ». Sinon, garder.

**B6. Point 1 e.** « Il ne joue que les migrations… » devient « Il redonne les droits et ne joue que les migrations… ». C'est le mot du rapport, et c'est ce qui débloque la lecture.

**B7. Point 2 d.** Définir à la première occurrence : « Une page mélangée : une page déjà ouverte, qui mêle des fichiers de l'ancienne version et de la nouvelle. »

**B8. Point 3 a, définition.** « Un lien conclu » est circulaire. Écrire : « Un **lien conclu** est un lien suivi dont ce téléphone a appris la fin (défi arrêté, cercle rejoint, ou fin dite par un écran), et qu'il garde en mémoire jusqu'à la relance. »

**B9. Point 3 g, « Les trois choix d'exécution », deuxième tiret.** « une fin dite, sans phrase ensuite » semble contredire « après une telle fin, au lien retouché, la phrase s'affiche ». Écrire : « une fin dite : pas de phrase sur l'écran qui suit ; au lien retouché, la règle du troisième tiret vaut ».

**B10. Point 5 b, « deux lectures ».** L'entrée doit en prendre une. Remplacer les deux premiers tirets par :
> - **Touche D-116 point 2 g et D-118 point 8, pour cet affichage seulement** : « Pas de relance… » cède sa ligne pendant la panne (Cohérence). Leurs mots et leur place ne changent pas : UX écrit « précisé, pas modifié ».
> - D-118 point 10 g gagne une ligne : « Ligne sous le bouton de la carte du soir : le serveur muet, puis la phrase d'accord. » D-014 (écran 1.13) est touché. D-118 point 6 d tient, d'après UX : sa limite (« le bloc d'Aujourd'hui ne change pas ») vise la ligne des 5 secondes.

Aligner la dernière ligne de la liste « Entrées par délégation que celle-ci modifie » : « D-116 point 2 g et D-118 point 8, touchés pour un affichage (5 b) ».

**B11. « Ne décide pas », ce que la restauration ne rejoue pas.**
- « Juridique est consulté sur cette correction » devient « Juridique est à consulter avant qu'elle soit construite », sauf si la consultation est partie.
- « La marque de la carte refusée : le message de 18h reprend (D-118 point 2) » devient « … (D-117 point 7 a ; le message d'arrivée aussi, D-118 point 2) ».
- Ajouter à « À aligner » : « Le LISEZMOI, pas 5 : dire ce qu'une restauration ne rejoue pas, tant que la correction n'est pas construite. » Le porteur décide de restaurer : il doit le lire là.

**B12. « État », la fabrication.** Écrire : « Cette fabrication suit D-102 point 2 : version sur `main`, relue, annoncée au porteur avant. L'envoi à Apple reste le sien (point 3). »

**B13. Point 2 a, le titre.** « a. Le titre de la règle 1 : » devient « a. Le titre de la règle 1, tel que décidé ici : ». La note porte encore l'autre.

**B14. Point 1 b.** « les « Envois du message » de la carte des données » devient « … de `docs/etape-6/donnees.md` (l. 421) ». « Carte des données » désigne aussi `carte.ts` dans les rapports : c'est l'origine du doute sur la ligne 132.

## Les recoupements

| # | Ce que dit l'entrée | Source | Résultat |
|---|---|---|---|
| 1 | D-102 point 3, « sans exception », « ce qui efface pour de bon des données de joueurs » | `decisions.md`, l. 930 | Exact |
| 2 | D-110 point 3, « ce qui toucherait une règle du jeu ou la promesse » | l. 999 | Exact |
| 3 | D-078 point 1 exclut les mises en ligne de code (B1) | l. 688 | Exact |
| 4 | D-117 point 5, « jamais de retour arrière entre 17h30 et 18h30 sans redémarrer le nouveau » | l. 1897 | Exact ; c'est une demande de la revue, dans les limites du point |
| 5 | D-117 point 3 d, « Jamais N13, qui nomme l'invitant » ; 3 b, « Puis elle part » | l. 1822 à 1824 | Exact |
| 6 | D-118 point 6 d : 60 px, calcul +13 ; mesuré +34 et +48 | l. 2199 à 2201 ; `defi-arrete-lien-rangee-ux.md`, l. 84 ; revue de la phase 5, l. 147 | Exact |
| 7 | La phrase de 2.4 (point 1 j) | `duree-score-verrou-soir-juridique.md`, l. 30 | Mot pour mot |
| 8 | `donnees.md`, l. 399 et 413, et le statut « Proposé, à confirmer par UX » | le fichier | Mot pour mot |
| 9 | Les dix commits du huitième tour, de `186791a` à `93497de`, et leurs sujets | `lot7-serveur-tour8-construit.md`, l. 15 à 24 | Exact |
| 10 | Revue du septième tour : OK avec corrections ; verrou non recommandé ; « Les deux branches… sont bien écrites. » | `lot7-serveur-tour7-revue-code.md`, l. 9, 110, 120 | Exact |
| 11 | Exemple de Marie : lundi 10h, ménage du mardi 4h, 18 heures | Juridique, l. 118 et 119 | Exact |
| 12 | Intégration 1 : `94a3e16`, `f3543c1`, `103697a`, `f3bb747`, les cinq commits du sixième tour ; la phrase « s'il va au bout » ; « juste, et nécessaire » | rapports des tours 4, 5 et 6 ; revue du tour 5, l. 101 et 147 | Exact |
| 13 | Phase 6 : `9afeb49`, 23 tests, 75 px partout, 4 px sans le lot A, 8 px de marge avec | `lot7-ecrans-phase6-construit.md`, l. 9, 72, 94, 157 | Exact |
| 14 | Carte du soir : #F2ECE3, 0,85 rem, 15,2:1 et 13,5:1, environ 20 px et 14 px | `lotA-bande-details-da.md`, l. 53 à 59, 74 à 76 | Exact |
| 15 | Garde : 0,3 s ; touchers perdus à 450 et 580 ms | UX, l. 12 à 21 ; revue du lot A, l. 96 (250, 450 et 580 ms) | Exact |
| 16 | Lot B : `42ba526` à `2163e64`, un seul écouteur ; `71e4c91` | rapports des tours 5 et 6 ; revue, l. 38 et 61 | Exact |
| 17 | « Aucune revue n'a trouvé de défaut bloquant » (sept revues) | les sept verdicts | Exact |
| 18 | Le LISEZMOI se dit « référence pour un développeur » | `lot7-serveur-tour6-construit.md`, l. 137 | Exact ; absent du LISEZMOI de la copie principale, plus ancien |
| 19 | « trois rapports de tours non relus » | `lotB-tour6-construit.md`, l. 3 | Faux : quatre (A4) |
| 20 | `donnees.md`, ligne 132 | `donnees.md`, l. 132 ; `carte.ts`, l. 132 | Faux (A1) |
| 21 | « Limite » du septième tour, à aligner | `lot7-serveur-tour7-construit.md`, l. 97 | Périmé : erratum déjà posé (A3) |
| 22 | « le point ouvert web ou application (§11.1) » | `decisions.md`, l. 2389 | Faux : tranché par D-005 (A8) |

Les 3 g, 5 a, 5 b, 5 d, 5 e et 5 f sont fidèles aux avis d'UX et de la Direction artistique, lus en entier.

## Les doutes restants

1. **L'interdit enfreint.** À dire à l'orchestrateur, ce qui est fait. Rien à écrire dans l'entrée.
2. **2 a, le titre.** La citation sans l'exception est juste comme décision ; le dire (B13) et poser le verrou (A9).
3. **« s'il dit oui ».** Va de soi. Garder.
4. **D-102 point 2.** Relu : il couvre « les mises en ligne et les fabrications », pour une version sur `main`, relue, annoncée avant. La phrase tient ; la compléter (B12).
5. **1 d.** Non établi par les sources : le huitième tour écrit « voie préférée » sans dire qui l'a demandé (B5).
6. **1 f, « une base de plus ».** Reste une hypothèse, bien marquée. Garder.
7. **La ligne 132.** La lecture de l'orchestrateur est confirmée : c'est `jeu/src/base/carte.ts`.
   - Le huitième tour écrit « Carte, score d'entrée (ligne 119) », « Carte, miroir (ligne 125) », puis « Carte des données, ligne 132, le défi d'un compte » ; son commit `4ba04a0` dit « La carte des données : score, miroir, défi d'un compte ». Les lignes 119 et 125 sont celles de `carte.ts` d'après le septième tour.
   - `carte.ts`, l. 132, dans la copie principale : « Compte : jusqu'à Rejoindre, 7 jours au plus après la liaison du lien (ménage) ». C'est la citation de la revue du septième tour.
   - `donnees.md`, l. 132, est la règle P-04. « 7 jours au plus » n'y figure qu'à la ligne 412, pour le joueur provisoire.
   - Il n'y a donc aucune contradiction avec « `donnees.md` n'est pas touché » (A1, A2).
8. **5 b, D-014 sans « le cadre ».** Juste : D-118 point 10 h nomme six propositions.
9. **Les définitions.** Lien suivi, relevé des cercles, fin dite par un écran et verrou du soir sont fidèles aux sources. « Lien conclu » est à réécrire (B8).
10. **Lus d'après d'autres.** D-117 point 5 : vérifié (ligne 4 du tableau). D-116 point 2 g : je n'ai vérifié que la présence de la phrase « Pas de relance… » au journal. D-106 et le précédent de D-115 : non relus, attribués à Cohérence dans l'entrée, ce qui suffit.
11. **Non lus.** Acceptable : les statuts « non relu » le disent. Je n'ai pas pu vérifier la note au commit `dfeb62f`, ni les lignes 210 et 848 de `jeu/CONTRAT.md`, ni le LISEZMOI de la branche : ils ne sont pas dans cette copie.
12. **Les quatre ajouts hors retouches.** Tous fidèles au huitième tour. Le quatrième est périmé (A3).

## Ce qui est correct, à ne pas retoucher

- B1 et B2, tels qu'écrits, et toute la « Lecture de l'équipe » sur la restauration.
- Le désaccord du point 1 c, bien attribué, avec « Juridique n'a pas été reconsulté ».
- Les points 4, 5 a, 5 c à 5 i et 6.
- Les statuts de l'« État » : chaque point y figure une fois, au bon rang.

## Limites

- Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md` : seulement D-078, D-101, D-102, D-110, D-112, D-118, et de D-117 l'en-tête et les points 3, 5 et 8.
- Lus par extraits seulement : la revue du sixième tour du lot 7 serveur, les revues de la phase 5, du lot A et du lot B, `svh-frontend.md`, `defi-arrete-lien-rangee-ux.md` et les rapports de construction des tours relus.
- B1 (la liste des pas) est déduite des rapports, pas lue dans le LISEZMOI de la branche.
- Second regard, pas regard indépendant.
