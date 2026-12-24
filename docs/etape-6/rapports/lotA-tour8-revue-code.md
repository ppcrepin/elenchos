<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, huitième tour : la revue de code

Copie `(copie du lot A)`, de `163b0b1` (exclu) à `72e7feb`, quatre commits. Relecture sur un autre modèle que celui de l'auteur.

## Verdict : OK avec corrections

Rien de bloquant. Les trois corrections tiennent, et les sept casses que j'ai refaites font toutes tomber leurs tests. Une correction, petite : la remise à zéro du compte des relectures n'est gardée par aucun test. Et la note de fusion du rapport est à préciser : le danger n'est pas où il le dit.

## Les vérifications, sur `72e7feb`

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, base jetable au port 55046 | 655 sur 655 (106 s) |
| Navigateur, part 1 (5 fichiers) | 114 sur 114 (138 s) |
| Navigateur, part 2 (8 fichiers) | 206 sur 206 (198 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (215 s) |

- Navigateur : 478 tests, soit 475 et les 3 nouveaux. Aucun sauté, aucun annulé, tout au premier passage.
- Mes parts ne sont pas celles de l'auteur (il compte 163 dans sa part 1). Les totaux sont les mêmes : 1280 hors construction.
- Les fichiers changés sont les quatre annoncés. Ni le serveur, ni les textes, ni `entree.js`.

## Les contre-épreuves

Sept dans la copie de sonde, une à la fois : cinq de l'auteur, refaites d'après sa description, et deux de mon cru. Chaque fichier est rendu puis comparé avec `cmp` : identique à chaque fois.

| | Ce que j'ai cassé | Résultat |
|---|---|---|
| c245 | `abonner` dessine de nouveau | prise : le test de l'iPhone SE tombe, 2 prises au lieu de 1 |
| c246 | `abonnerLeNavigateur` dessine de nouveau | prise : le test de Chrome tombe, 2 au lieu de 1 |
| c247 | plus de borne | prise : les trois tests tombent, 212 lectures de l'état en 2,5 s |
| c248 | « Réessayer » ne rend pas les relectures | prise : les deux tests qui le touchent tombent, le troisième passe |
| c250 | la route de Rejoindre retirée du faux serveur | prise : le test tombe 4 fois sur 4 |
| c251 | la borne atteinte en gardant la réponse | prise : l'attente reste, le test tombe |
| la mienne, 1 | le compte ne repart jamais de zéro sur une réponse normale ni sur une coupure | **pas prise** : 150 tests passent (constat 1) |
| la mienne, 2 | le renvoi sans bruit ne dessine plus | prise : deux tests des Réglages tombent (« la panne s'en va ») |

Non refaite : c249.

## Les réponses aux questions

### 1. « C'est fait. À 18h. »

**Oui, une seule prise de main, sur iPhone SE comme dans Chrome.**
- Je l'ai comptée au clavier (le test) et au toucher sans main donnée (ma sonde) : 1 dans les deux cas.
- **Aucun appelant oublié.** Quatre appels en tout dans `app.js`, aucun ailleurs :
  - l. 438, `preparerMessage` : le renvoi sans bruit, il dessine toujours ;
  - l. 454, le geste sur iPhone ;
  - l. 697, le geste dans le navigateur ;
  - l. 468, `abonner` qui passe la main à `abonnerLeNavigateur` sans changer le drapeau.
- Le renvoi sans bruit dessine encore, et un test le garde (ma casse 2).

### 2. La borne des relectures

**Un serveur qui refuse sans fin : la boucle s'arrête.** Trois lectures de l'état et trois d'Aujourd'hui, puis la panne.

Ce que j'ai joué en plus, sur un faux serveur :

| Cas | Ce qui se passe |
|---|---|
| Deux refus, puis une 429 | 3 demandes de chaque, puis « Trop de demandes… » et « Réessayer ». Aucune relecture après la 429. « Réessayer » en refait 3 : le compte est bien reparti de zéro. |
| Un refus, une réponse normale, puis des refus | 2 demandes, l'attente ; puis 3 de plus et la panne. Le compte repart de zéro. |
| La borne atteinte, puis un retour du réseau | une seule demande de chaque, la panne reste. Pas de boucle. |
| « Réessayer » deux fois dans la même tâche | 4 demandes de chaque, puis la panne. |
| « Réessayer » martelé, serveur lent | 10 touchers pris, 20 demandes de chaque, puis plus rien. Borné. |
| Onglet Le Cercle pendant la boucle | la boucle s'arrête à 2 demandes. Au retour : 2 de plus, puis la panne. |

**Le choix à confirmer : il est sûr. Je le confirme.**
- **Ce qui est effacé** : la copie de l'écran du jour reçue du serveur, pas la réponse du joueur. Le choix en cours vit ailleurs, dans la mémoire de Répondre, que la borne ne touche pas.
- **Joué, un choix en cours.** « Favorable » choisi, puis la borne : la panne. Le serveur revenu, « Réessayer » rend l'écran de la raison avec « Ton avis : Favorable ».
- **Joué, une réponse partie sans réponse du serveur.** Le réseau revient, Aujourd'hui est refusé sans fin : la réponse repart quand même, et le serveur la prend. L'écran montre la panne.
- **Ce qui est vrai aussi.** Tant que la panne est à l'écran, « Valider » ne se touche pas. Si le renvoi automatique a déjà échoué une fois, la réponse attend dans le téléphone jusqu'à un « Réessayer » réussi.
- **La portée.** Cela n'arrive qu'avec un serveur incohérent. Le vrai ne refuse Aujourd'hui que sans session, sans compte ou sans cercle, et l'état le dit alors aussi (`routes/aujourdhui.ts`, l. 105 à 108). Avant ce tour, le même cas faisait tourner l'onglet sans fin.

**Rien ne défile sur l'écran de panne.** Mesuré : zéro pixel de trop, dans la zone qui défile comme dans la page, sur iPhone SE (clair, sombre, hors ligne, avec la ligne du défi) et iPhone 15.

### 3. Le test instable

- **25 passes sur 25**, le test lancé seul.
- **La correction ne masque pas un défaut du jeu.** Le vrai serveur sert toujours cette route (`routes/compte.ts`, l. 293). Le faux répondait « introuvable », ce que le vrai ne fait pas. Ses trois branches sont maintenant celles du vrai : sans session, hors d'un compte ou défi pas fini, sinon l'écran.
- Sans la route, le test tombe à chaque essai (c250) : il n'est plus vrai par hasard.

### 4. La fusion avec le lot 7 écrans

J'ai essayé la fusion fichier par fichier dans mon dossier de travail, sans rien écrire chez eux.

**Le rapport se trompe de danger.** Il dit qu'il faut « garder » `abonner`, `abonnerLeNavigateur` et `chargerAujourdhui`. Le lot 7 écrans n'a pas touché ces fonctions : git les prend seul. Le résultat de l'essai contient les deux `if (!dire) rendre();` et toute la borne. Elles ne partent que si quelqu'un prend leur fichier entier.

**À reprendre à la main dans `app.js`** (3 conflits) :
- les deux déclarations côte à côte, `dernierEcran` (lot A) et `titrePose` (lot 7 écrans) : garder les deux ;
- `rendre`, en deux morceaux : la règle des feuilles, des choix et de l'ouvreur du lot A, contre « le titre une fois par écran » du lot 7 écrans.
- `actualiser` fusionne seul, avec leur garde de l'état plus ancien. À relire quand même : la boucle bornée l'appelle en cascade.

**À reprendre à la main dans `ecrans/aujourdhui.js`** (3 conflits) :
- l'en-tête et la ligne d'import : prendre l'union (`btn1, ecran, h, repere, titre`) ;
- `ongletAujourdhui` : **le piège est ici.** Le lot 7 écrans a déplacé l'appel à `ecranDuDefiOuvert` dans le morceau en conflit, avec un troisième argument. Prendre le côté du lot A tel quel supprime cet appel : le défi ouvert ne s'afficherait plus. Il faut :
  - leurs lignes `aJour` et `ecranDuDefiOuvert(vue, g, …)` ;
  - puis la panne du lot A, avec le quatrième argument de `avecLaLigneDuDefi` (`false`) ;
  - puis l'écran vide du lot A (`enChargement`), puis le provisoire.

**Autres points de la fusion :**
- **Le faux serveur du test d'entrée.** Le lot 7 écrans sert déjà Rejoindre dans le sien (leur `entree.test.ts`, l. 128), avec deux cas de plus (déjà rejoint, défi arrêté), et attend déjà l'écran chargé. Garder leur route et retirer celle du lot A : deux `case` du même nom ne font pas d'erreur, le premier gagne en silence. Ce fichier a 5 conflits.
- **`prendreAvisDuRetour`** existe chez eux (`compte.js`, l. 1007). Le crochet posé par le lot A dans `aujourdhui.js` se met donc à servir à la fusion. Personne n'a joué les deux ensemble.
- **Leur `direLaPhrase`** appelle `oublierAujourdhui` : elle efface la panne posée par la borne, sans rendre les relectures. L'onglet passe à l'écran vide, puis redemande. C'est cohérent, mais non joué.
- **Leurs tests de l'écran vide** (`defi-arrete-lien.test.ts`, l. 466, 531, 546) attendent toujours un écran vide qui reste. C'est le point déjà dit au septième tour.
- **Conflits hors de ce tour** : `compte.js` (2), `entree.js` (6), `reglages.test.ts` (2), `style.css` (1).
- Leur copie est à `b2d94b1`, pas à `93f835f`. Les trois fichiers comparés sont identiques entre les deux.

### 5. Ce que le rapport ne dit pas

- La remise à zéro du compte n'a pas de test (constat 1).
- Le lot 7 écrans a déjà la route de Rejoindre dans son faux serveur.
- Le compte des relectures survit à un changement d'onglet et à un état qui mène ailleurs (remarque 1).
- Après « Réessayer », si la panne reste, la main est sur la page (remarque 2).
- La 429 au milieu, que le rapport dit « lue, non jouée », se comporte comme il l'a lu.

## Les constats

**1. La remise à zéro du compte des relectures n'est gardée par aucun test.**
- **Lieu** : `jeu/public/ecrans/aujourdhui.js`, l. 90 et l. 94 (`ranger`). Test absent de `jeu/tests/navigateur/aujourdhui-attente.test.ts`, après la ligne 1120.
- **Ce qui ne va pas** : sans ces deux lignes, les refus se comptent sur toute la vie de l'onglet. Le troisième refus légitime (une session échue, par exemple) montrerait « Elenchos ne répond pas » au lieu de l'accueil. Une application gardée ouverte plusieurs jours y arriverait.
- **Preuve** : les deux lignes retirées, 150 tests passent sur 150 (`aujourdhui-attente`, `porte-web`, `session-suivante`, `ta-journee`, `bout-en-bout`). Ma sonde, elle, tombe.
- **Correction** : un test de plus. Aujourd'hui refusé une fois, puis servi (2 demandes, l'attente). Puis refusé sans fin après un retour du réseau : 3 demandes de plus exactement, puis la panne. Avec 2 au lieu de 3, le compte n'est pas reparti.

## Les remarques

**1. Le compte ne repart pas quand l'état relu mène ailleurs.** Après un refus légitime, il reste à 1 jusqu'à la prochaine réponse normale d'Aujourd'hui. Joué : après un passage par Le Cercle pendant la boucle, le retour n'a droit qu'à une relecture. Sans effet avec un serveur cohérent, puisque revenir en jeu donne une réponse normale. À écrire dans le commentaire de `relectures`.

**2. Après « Réessayer », la panne toujours là, la main est sur la page.** Joué deux fois. C'est la même cause que la remarque 2 du septième tour (tout toucher éteint `titreTenu`), et tous les écrans à « Réessayer » sont dans ce cas. À joindre à ce qui part chez UX.

**3. Un état relu pendant le geste du message.** Joué, l'abonnement ralenti à 150 ms et le réseau « revenu » pendant ce temps : une prise de main, puis la main tombe sur la page, et l'abonnement part deux fois. Les deux existaient avant ce tour. Sur iPhone, la fenêtre d'accord ne déclenche pas cette relecture : l'écoute est sur `resume` (`natif.js`, l. 252).

**4. La phrase du rapport sur la fusion** est à corriger, comme dit à la question 4.

**5. La 429 au milieu et le double « Réessayer »** mériteraient chacun un test : ils passent aujourd'hui, rien ne les garde.

## Migration : non

Ni code du serveur, ni fichier de base.

## Limites

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver n'est jamais entendu : « une prise de main » est comptée dans Chromium.
- La borne n'est jouée que contre un faux serveur. La cohérence du vrai est lue dans `routes/aujourdhui.ts` et `ecran.js`, pas jouée dans une vraie course à 18h.
- Une 429 au milieu avec une réponse gardée n'est pas jouée. Lu : l'ancienne étape reste, comme pour une coupure.
- Un vrai serveur qui refuse Rejoindre (un défi échu) n'est pas joué.
- Le texte agrandi n'est pas vérifié sur l'écran de panne. Le thème sombre l'est sur iPhone SE seulement.
- La fusion est essayée fichier par fichier (`git merge-file`), sur treize fichiers. Elle n'est ni complète ni testée.
- c249 n'est pas refaite. Mes casses suivent la description du rapport, pas les fichiers de l'auteur.
- Je n'ai lu sous `docs/` que les deux rapports demandés. Je n'ai donc pas relu le journal des décisions ni le document de projet.
- La sonde `(copie de sonde de la revue)` est effacée. La base est arrêtée et `(base jetable de la revue)` est effacé. La copie relue est sur `72e7feb`, sans changement ; celle du lot 7 écrans n'a pas été touchée. Rien n'est commité ni poussé.
- Mes sorties sont dans `(scratchpad de la session) rev46/` : les fichiers `ce-*.txt` pour les contre-épreuves, `sonde1.txt` pour les cas joués, `instable-*.txt` pour les 25 essais, et le dossier `fusion/` pour l'essai de fusion.
