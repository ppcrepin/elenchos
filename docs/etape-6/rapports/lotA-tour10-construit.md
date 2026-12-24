# Lot A, dixième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Ce tour part de `86fca95` et ajoute un commit, `dc77b3c`. Les deux corrections sont dans le même fichier de test. Rien n'est poussé, fusionné ni réécrit.

Le seul fichier touché est celui de l'attente d'Aujourd'hui. Aucun code du jeu ne change. Ni `app.js`, ni les fichiers partagés, ni `entree.js`, ni les textes, ni le serveur. Aucun mot nouveau.

## Ce qui a été fait

**Constat 1 : le test du double « Réessayer ».**
- **Ce qui n'allait pas.** Le second clic touchait l'ancien bouton, déjà retiré de l'écran.
- **Ce qu'il joue maintenant.** Le second clic est remplacé par un retour du réseau dans la même tâche (`online`). Le titre et le commentaire disent : « Réessayer », puis le réseau revenu dans la même tâche.
- **Ce qu'il garde.** Deux relectures de l'état en même temps partagent un seul compte. Il y a quatre demandes de plus de chaque, puis la panne.
- **Ce qu'il faut savoir.** Un double toucher au doigt ne peut pas arriver : le bouton est grisé dès le premier.

**Remarque 1 : la remise à zéro par la 429, gardée seule.**
- Le test de la 429 est joué deux fois, avec deux suites :
  - **le réseau revenu après la 429** : seule la 429 a remis le compte à zéro, et cette variante garde cette remise seule ;
  - **« Réessayer » après la 429** : cette variante est gardée, car aucun autre test ne compte les demandes de « Réessayer » après une 429.
- Dans les deux variantes : un refus, puis la 429. On voit deux demandes de chaque, aucune relecture après la 429, et « Trop de demandes… » avec la main sur son titre. Puis trois demandes de plus, et la panne.
- Un test plus ancien rejoue aussi « Réessayer » après une 429, jusqu'à l'attente, mais il ne compte pas les demandes.

## Les contre-épreuves

Trois, une à la fois. Le fichier est rendu après chacune. Toutes sont prises.

| Contre-épreuve | Ce qui est défait | Résultat |
|---|---|---|
| c258 | La 429 seule ne remet plus le compte à zéro | la variante « le réseau revenu » tombe : 4 demandes au lieu de 5 ; « Réessayer » passe |
| c259 | « Réessayer » ne remet pas le compte à zéro | le test de la même tâche tombe : 5 demandes au lieu de 7 |
| c256 refaite | Chaque toucher de « Réessayer » ajoute deux relectures | la variante « Réessayer » de la 429 tombe : 7 au lieu de 5 |

Le test de la même tâche ne touche plus « Réessayer » qu'une fois. La contre-épreuve c256 ne le fait donc plus tomber : c'est la variante « Réessayer » de la 429 qui la prend.

## Les vérifications, après le commit (`dc77b3c`)

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| Contrôle, sortie dans un fichier, code lu | code 0, « Contrôle : OK » |
| Construction | code 0, 179 sur 179 |
| Le fichier de l'attente d'Aujourd'hui, cinq fois de suite | 81 sur 81, cinq fois (de 167 à 179 s chaque fois) |
| Navigateur, part 1 (5 fichiers) | 168 sur 168 (338 s) |
| Navigateur, part 2 (8 fichiers) | 157 sur 157 (147 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (291 s) |

- Navigateur : 483 tests, soit 482 et la variante nouvelle de la 429. Aucun n'est sauté ni annulé, et tous passent au premier passage.
- Chaque commande a tourné au premier plan, en moins de dix minutes.
- La base d'essai sur le port 55108 a été créée pour ces vérifications, avec des joueurs inventés seulement, puis arrêtée et effacée.
- Interface, règles et socle n'ont pas été relancés : le brief ne les demandait pas, et aucun code ne change. Au tour précédent, sur le même code du jeu, ils passaient : 42, 105 et 655 tests.

## Les numéros de ligne, à jour (remarque 2)

Le rapport du neuvième tour citait les lignes 90 et 94 de `ranger`. Le commentaire ajouté à `relectures` a décalé le fichier de trois lignes. À `dc77b3c`, dans `ecrans/aujourdhui.js` :
- la déclaration de `relectures` est à la ligne 68 ;
- la remise à zéro à la coupure est à la ligne 93 ;
- la remise à zéro à toute réponse qui n'est pas un refus, la 429 comprise, est à la ligne 97 ;
- la remise à zéro par « Réessayer » est à la ligne 230.

## La note de fusion, corrigée (remarques 3, 4 et 5)

Cette note remplace celle du neuvième tour. Les pièges ont été trouvés par la revue du huitième tour, en essayant la fusion fichier par fichier. J'en ai relu les points principaux dans la copie du lot 7 écrans, sans y écrire.

`abonner`, `abonnerLeNavigateur` et `chargerAujourdhui` ne sont pas en danger : le lot 7 écrans n'y a pas touché, et git les prend seul. Elles ne partent que si quelqu'un prend leur fichier entier.

**La liste, pour l'intégration :**

0. **D'abord, rejouer les quatre tests de la borne.** Leurs comptes peuvent bouger avec la garde de l'état plus ancien que le lot 7 écrans a mise dans `actualiser`. Ce sont : la remise à zéro (servi, coupé), la 429 (deux variantes) et la même tâche. C'est une hypothèse de la revue du neuvième tour, que personne n'a jouée.
1. **`app.js`, trois conflits : les déclarations (un) et `rendre` (deux).**
   - Les déclarations : `dernierEcran` (lot A) et `titrePose` (lot 7 écrans), côte à côte. Garder les deux.
   - `rendre`, en deux morceaux : la règle des feuilles, des choix et de l'ouvreur du lot A, contre « le titre une fois par écran » du lot 7 écrans. À fusionner à la main.
   - `actualiser` fusionne seul. À relire quand même, puisque la boucle bornée l'appelle en cascade.
2. **`ecrans/aujourdhui.js`, trois conflits.**
   - L'en-tête et la ligne d'import : prendre l'union (`btn1, ecran, h, repere, titre`).
   - **`ongletAujourdhui`, le piège principal.** Le lot 7 écrans y a déplacé l'appel à `ecranDuDefiOuvert`, avec un troisième argument. Prendre le côté du lot A tel quel supprime cet appel, et le défi ouvert ne s'afficherait plus. L'ordre à écrire :
     - leurs lignes `aJour` et `ecranDuDefiOuvert(vue, g, …)` ;
     - puis la panne du lot A, avec le quatrième argument de `avecLaLigneDuDefi` (`false`) ;
     - puis l'écran vide du lot A (`enChargement`) ;
     - puis le provisoire.
3. **Le faux serveur d'`entree.test.ts`, cinq conflits.** Le lot 7 écrans sert déjà Rejoindre dans le sien, avec deux cas de plus (déjà rejoint, défi arrêté), et attend déjà l'écran chargé. Garder leur route et retirer celle du lot A. Deux `case` du même nom ne font aucune erreur : le premier gagne, sans rien dire.
4. **`prendreAvisDuRetour`** existe chez eux. Le crochet posé par le lot A dans `aujourdhui.js` se met donc à servir à la fusion. Personne n'a joué les deux ensemble.
5. **Leur `direLaPhrase`** appelle `oublierAujourdhui`. Elle efface la panne posée par la borne, mais pas le compte des relectures, qui vit hors de cette mémoire. L'onglet passe à l'écran vide, puis redemande. C'est cohérent d'après le code, mais non joué.
6. **Leurs tests de l'écran vide** (`defi-arrete-lien.test.ts`) attendent toujours un écran vide qui reste. C'est tout ce qu'établit la revue. Mon hypothèse, qu'aucun essai n'établit : il faudrait les réécrire sur l'écran de panne, et le dire au porteur, puisque la limite qu'on lui a dite changerait.
7. **Conflits hors de ces tours** : `compte.js` (2), `entree.js` (6), `reglages.test.ts` (2), `style.css` (1).
8. **Deux remarques de la revue du huitième tour, qui vont aussi à UX.**
   - **La main après « Réessayer ».** Si la panne reste, la main est sur la page. La cause est la même qu'au septième tour : tout toucher éteint `titreTenu`. Tous les écrans à « Réessayer » sont dans ce cas.
   - **Un état relu pendant le geste du message de 18h.** La ligne prend la main une fois, puis la main tombe sur la page, et l'abonnement part deux fois. Les deux défauts existaient avant le huitième tour. Sur iPhone, la fenêtre d'accord ne déclenche pas cette relecture.

## Migration : non

Ce tour ne touche ni le code du serveur ni aucun fichier de base.

## Ce qui n'a pas été vérifié

- **Les appareils.** Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. Tout est joué dans Chromium, contre un faux serveur.
- **Les pauses fixes.** Les comptes des tests de la borne sont lus après une pause de 2,5 s. Une demande partie plus tard ne serait pas vue.
- **La fusion avec le lot 7 écrans** n'est pas faite. Le point 0 de la note est une hypothèse.
