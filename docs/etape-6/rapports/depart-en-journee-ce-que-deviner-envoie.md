<!-- Front-end, ce que Deviner envoie, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Ce que Deviner envoie, et quand : Front-end

**Verdict : une seule ouverture part à la fois, celle de la manche que le serveur présente. Le joueur ne choisit pas. D'habitude, elle part dès qu'Aujourd'hui arrive, dans la même tâche, sans délai côté client. Trois chemins peuvent la faire partir sur une lecture plus ancienne, dont un très probable juste après 18h. Ils sont marqués « douteux » plus bas et sont à jouer.**

Lecture seule, rien n'a été modifié. Arbre lu : `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu` au commit `8bfb9f80`, et `main` (`e942694d`, par `git show`). Entre les deux, seul `public/ecrans/deviner.js` diffère, et seulement dans ce qui suit un échec. `app.js`, `ecrans/aujourdhui.js` et le serveur sont identiques. Les numéros de ligne sont ceux de `8bfb9f80`, sauf mention de `main`.

## 1. Une ouverture à la fois, sans choix

- **Un seul endroit l'envoie.** `deviner.js` l. 662-667 (`main` l. 645-649), au dessin d'une étape `deviner` dont `ouverte` vaut `false`. Elle porte le cercle de cette étape. Le seul autre envoi est le renvoi de cette même demande (l. 333-345).
- **Le serveur présente une seule manche.** C'est la première jouable non validée, dans l'ordre (`src/serveur/routes/deviner.ts` l. 560-568).
- **Rien ne permet de choisir.** Aucun bouton ni lien ne mène à une autre manche. La frise et la ligne des cercles ne font qu'afficher.
- **Une seule demande de Deviner en route à la fois** (`memoire.occupe`, l. 233). Le renvoi seul passe outre.
- **Une fois par cercle et par jour du serveur**, grâce à la clé `jour:cercle` (l. 659, `jourDuServeur` l. 327-331).

## 2. La lecture sur laquelle elle s'appuie, et le délai

- **La lecture.** `aJour()` (l. 216-220) prend la plus récente de deux lectures, par heure de réception :
  - l'Aujourd'hui de l'onglet (`GET /api/aujourdhui`, rangé dans `aujourdhui.js` l. 99) ;
  - celui qu'a rendu le dernier geste réussi (`memoire.rendu`, l. 274).
- **Le serveur ne s'en sert pas.** Il ne reçoit que le cercle. Il relit la journée à sa propre heure, sous le verrou du cercle (`deviner.ts` l. 752-762, `ouvrir` l. 631-639). L'âge de la lecture ne décide donc que du cercle demandé.
- **Le délai d'habitude : nul côté client.** L'envoi part au dessin qui suit la réception (`app.js` l. 399-400 ; `deviner.js`, le `g.rendre()` du `finally`). Pour le serveur, l'écart est d'environ un aller-retour réseau entre l'Aujourd'hui qu'il a assemblé et l'ouverture qu'il reçoit.
- **Les cas où le délai grandit** : ce sont les chemins douteux C', E et F ci-dessous.

## 3. Valider ne relit pas Aujourd'hui, mais sa réponse en est un neuf

- La réponse de `POST /api/deviner/valider` est l'Aujourd'hui assemblé par le serveur dans la même transaction, après la validation (`deviner.ts` l. 723-732 et 800-805).
- Le client la range dans `memoire.rendu` (l. 274), puis redessine. Si la manche suivante n'est pas encore ouverte, l'ouverture part aussitôt, sans `GET /api/aujourdhui` entre les deux.
- Seule exception : si la réponse présente une autre étape que Deviner, l'état est relu (l. 267-272).

## 4. Après un refus

**`etape_incorrecte`** (de même `introuvable`, `non_connecte`, `rien_a_deviner`, l. 223-224, 285-294). Le client relit l'état et Aujourd'hui (`GET /api/etat`, puis `GET /api/aujourdhui`).
- Si la relecture présente un autre cercle, son ouverture part tout de suite, avec ou sans la correction.
- Si elle présente la même manche, le joueur voit l'écran d'attente vide : « Aujourd’hui · jour », la frise, le nom du cercle, une zone d'état vide. Aucun mot, aucun bouton.
  - **Sur `main`.** La clé reste marquée. Plus aucune ouverture ne part pour ce cercle avant la perte de la mémoire du script (réouverture, rechargement), un changement de session ou le jour suivant du serveur. Ensuite ne partent que des lectures (`GET`).
  - **Avec la correction.** Une seule ouverture repart, au premier dessin qui suit un Aujourd'hui plus récent que la relecture. Cet Aujourd'hui vient d'un aller-retour d'onglet, d'un retour au premier plan ou de la réponse d'un geste. Le dessin de la relecture elle-même ne relance rien.

**`mise_a_jour_requise`.** Le client garde la version minimale reçue dans l'enveloppe d'erreur : l'écran de mise à jour s'affiche, puis l'état est relu. Rien d'autre ne part. C'est identique sur `main` et avec la correction (testé au tour précédent).

**Les autres erreurs** (`trop_de_demandes`, `erreur_serveur`…) : un message s'écrit sous l'écran d'attente (l. 296-297), et le cercle est freiné. L'ouverture repart au prochain Aujourd'hui plus récent : un chargement de l'onglet seulement sur `main`, un chargement ou un geste avec la correction.

**Sans réponse** : « Pas encore envoyé… », puis le renvoi (chemin E). Si le renvoi échoue aussi, le cercle est freiné comme ci-dessus.

## La liste : toutes les ouvertures possibles dans les 21 secondes après 18h

Les trois versions ont les mêmes chemins. Elles ne diffèrent qu'au chemin G.
- L'application installée exécute le code de `main`.
- La version corrigée est `8bfb9f80`.
- Chrome exécute le `public/ecrans/deviner.js` servi par la mise en ligne. Une page déjà ouverte garde le code qu'elle a chargé jusqu'à ce qu'on la recharge.

| Chemin | Ce qui le déclenche | Lecture utilisée | Délai max lecture → envoi |
|---|---|---|---|
| **A. Arrivée sur Deviner** (premier démarrage, application rouverte, Chrome rechargé ou nouvel onglet) | démarrage, `app.js` l. 699-700 (Chrome l. 754), puis `GET /api/etat` et `GET /api/aujourdhui` | ce `GET /api/aujourdhui` | nul côté client |
| **B. Après « Valider »** | réponse de `valider` (l. 274) | l'Aujourd'hui du serveur, dans la transaction de validation | nul côté client |
| **C. Aller-retour d'onglet** | `choisirOnglet`, `app.js` l. 405-409 : un dessin **avant** le chargement, puis `GET /api/aujourdhui` | d'habitude le `GET` neuf | nul côté client |
| **C'. Douteux** : l'onglet Aujourd'hui retrouvé après Le Cercle ou Moi | le premier dessin, avant le chargement | la lecture du point de l'onglet (`chargerPourLePoint`, `aujourdhui.js` l. 194-200 ; `ecrans.js` l. 62-71), jamais dessinée sur Deviner | **sans borne** : le temps passé sur Le Cercle ou Moi |
| **D. Retour au premier plan, et lectures équivalentes** | iOS `resume` (`app.js` l. 695) ; Chrome `visibilitychange` et `pageshow` (`web/natif-web.js` l. 514-517, `app.js` l. 829-831) ; `online` ; message de 18h touché ; compte à rebours d'En attendant à zéro (`repondre.js` l. 566-571) | dessins sur la lecture gardée (`app.js` l. 357, 395), puis le `GET` neuf (l. 399-400) | nul sur le `GET` neuf ; sur la lecture gardée, même cas que C' |
| **E. Douteux : le renvoi d'une ouverture sans réponse** | délai d'attente du client de 15 s (`client.js` l. 34), puis renvoi à l'événement `online` ou 15 s plus tard (`deviner.js` l. 333-345) | celle du premier envoi | **jusqu'à environ 30 s** ; 15 s si l'échec est immédiat, donc dans les 21 s |
| **F. Douteux, probable à 18h : « Continuer » après `manche_fermee`** | un geste sur la manche de la veille après 18h, puis « Continuer » (l. 754-763 ; `main` l. 740-746) : le cache des réponses gestes est vidé, les ouvertures oubliées, l'état relu | le premier dessin de la relecture (`app.js` l. 357) utilise la lecture de l'onglet **d'avant 18h** | **le temps de jeu de la manche**, des minutes |
| **G. Après un refus** | voir la partie 4 | sur `main` : seulement un autre cercle, sur la relecture. Avec la correction : en plus, une fois le même cercle, sur le prochain Aujourd'hui plus récent | nul côté client |
| **Plusieurs onglets Chrome, ou plusieurs appareils. Douteux** | chaque page a sa propre mémoire | celle de chaque page | chacune comme A à F |
| **Changer de cercle dans Aujourd'hui** | **n'existe pas** | — | — |

**Pourquoi C' fait partir une ouverture.** Le point peut présenter, après 18h, une manche du nouveau jour pas encore ouverte, dont la clé n'a jamais été marquée. Au retour sur Aujourd'hui, l'ouverture part avant le `GET` neuf. Ce `GET` peut ensuite présenter un autre cercle, d'où une seconde ouverture.

**D à 18h, pour le joueur qui attend sur En attendant.**
- Le compte à rebours suit l'horloge du serveur et vérifie chaque seconde (`composants.js` l. 546-549). À zéro, il relit l'état.
- Si la révélation est due (`ecran.js` l. 126), elle s'affiche d'abord, et aucune ouverture ne part avant sa fermeture (`revelation.js` l. 288-293, puis chemin D). La première ouverture de ce joueur part donc à environ 1 s plus deux allers-retours après 18h sans révélation, ou au moment où il la ferme.
- Les dessins faits sur la lecture gardée montrent En attendant : ils n'envoient rien.

**Pourquoi F est probable.**
- Quand la manche a été ouverte depuis une lecture de l'onglet, la réponse à cette ouverture est allée dans le cache des gestes. La lecture de l'onglet dit encore « pas ouverte ».
- « Continuer » vide ce cache et oublie les ouvertures. L'ouverture repart donc aussitôt pour ce cercle, sur la lecture d'avant 18h.
- Le serveur la traite pour le nouveau jour. Il ouvre la manche du jour de ce cercle si elle a des cartes, sinon il refuse avec `etape_incorrecte`.
- Le `GET` neuf peut ensuite présenter un autre cercle : une seconde ouverture part.

**E, C', plusieurs pages : le serveur ne crée pas de doublon.** Une manche déjà écrite répond « déjà » (`deviner.ts` l. 641-644, commentaire l. 67).

## Limites
- **Lecture seule.** Aucun de ces chemins n'a été joué ici. C', E, F et les onglets multiples sont déduits du code et sont à jouer.
- **Les délais « nuls » s'entendent côté client.** Je n'ai mesuré ni le réseau ni le temps du serveur. Le « environ 1 s » de D vient du rythme du compte à rebours, pas d'une mesure.
- **Je n'ai pas vérifié** quels joueurs reçoivent la révélation à 18h (l'état `revelationAOuvrir` côté serveur). Le moment de leur première ouverture en dépend.
- **J'ignore d'où viennent les 21 secondes.** Je les ai prises telles quelles.
- **Pour Chrome**, je suppose une page qui exécute le code servi. Je n'ai pas lu le cache HTTP au-delà de `porte-web.ts` (`no-cache` et ETag, service worker sans cache).
- **Rien n'a été vu dans WebKit ni sur un iPhone.**
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans les rapports `tension-t-*`.
