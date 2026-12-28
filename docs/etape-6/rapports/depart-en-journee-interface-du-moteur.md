<!-- Front-end, l'interface dans le moteur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# L'interface dans le moteur d'horaires, Front-end

**En bref : quatre points sont justes, un est faux, un est juste avec une réserve.** Le point faux est le (4) : dans l'interface corrigée, le refus de H7 freine le cercle comme n'importe quel autre refus. Ce cercle ne repart donc pas tout de suite. Les autres règles du moteur collent au code.

J'ai lu le dossier de travail `.claude/worktrees/orch-l28/` tel quel. Il est sur la branche `orch-lundi-correction`. Le seul `deviner.js` de l'interface est `jeu/public/ecrans/deviner.js` : il n'y en a pas sous `jeu/web/`. Dans la suite, « deviner.js » veut dire ce fichier, et « moteur » veut dire `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/moteur-d-horaires.ts`.

## (1) Une ouverture à la fois ; chaque lecture neuve ouvre aussitôt la manche présentée

**Juste.**
- **Un seul endroit envoie l'ouverture** : deviner.js l. 657-667. Cela se fait quand l'écran dessine la manche présentée et qu'elle n'est pas encore ouverte, pour le cercle de cette manche (l. 666).
- **Une seule ouverture en route à la fois** : la case `occupe` bloque les autres (l. 233 et 663).
- **La réponse de l'ouverture ou de « Valider » sert de lecture neuve** : elle est gardée (l. 274), puis l'écran se redessine (l. 298-300). C'est ce redessin qui envoie l'ouverture suivante.

Trois conditions du code ne sont pas écrites dans le moteur. Aucune ne joue dans les horaires actuels :
- **Rien ne part si Deviner n'est pas à l'écran.** C'est le cas sur un autre onglet (`ecrans.js` l. 49-50), sous l'écran du défi, sous l'écran « manche fermée » (l. 640) et sous une révélation (`ecrans.js` l. 44). La révélation n'est dans aucun horaire.
- **Une manche dont l'ouverture est déjà partie ce jour-là ne repart pas** (`memoire.ouvertures`, l. 663). Exemple : dans H6, pendant l'attente du renvoi, une lecture neuve n'enverrait rien. Le moteur, lui, enverrait. H6 n'a pas de lecture pendant cette attente, donc rien ne change.
- **Le renvoi passe même quand une autre demande est en route** (l. 233). Aucun horaire ne fait se croiser les deux.

## (2) Après un refus, la relecture tout de suite, avec la clé du jour

**Juste.**
- **Les deux refus possibles relisent tout de suite.** La route d'ouverture ne refuse qu'avec deux codes : `introuvable` ou `etape_incorrecte` (`src/serveur/routes/deviner.ts` l. 746-747). Les deux sont dans la liste des erreurs qui font relire (deviner.js l. 223-224). La relecture part aussitôt (l. 285-288), puis l'écran se redessine.
- **L'ouverture d'un autre cercle part à la même seconde, avec la clé du jour.** La réponse gardée est vidée (l. 286). La clé se fait alors avec l'heure de la relecture (l. 328-330) : après 18h, c'est la clé du jour.
- **Précision pour la suite.** Avec la correction, la clé ne décide plus si le cercle refusé repart. Le refus efface toutes les clés de ce cercle (l. 310). Le cercle reste ensuite freiné tant qu'aucun Aujourd'hui plus récent n'est arrivé (l. 311-315 et 661-662).

## (3) Un cercle déjà refusé : l'écran vide, puis l'application rouverte cinq secondes plus tard

**Juste : une application rouverte repart sans mémoire des refus.**

**La table des refus n'existe qu'en mémoire.**
- C'est un objet du script (l. 56-71). Le commentaire l. 28-30 le dit : « dans la mémoire du script seulement ».
- Il n'est vidé qu'au changement de session (l. 140-155).
- Rien n'est stocké sur le téléphone : aucune trace de `localStorage`, `sessionStorage`, IndexedDB ou `Preferences` dans `jeu/public/`.

**Deux façons de rouvrir, une seule issue.**
- **L'application relancée de zéro** repart avec une mémoire vide.
- **L'application revenue au premier plan** garde sa mémoire. Mais le retour au premier plan relit l'état puis Aujourd'hui (`natif.js` l. 252, `app.js` l. 695 et 399). Ce nouvel Aujourd'hui lève le frein (deviner.js l. 662).
- Dans les deux cas, une ouverture part pour ce cercle sur la lecture neuve. C'est ce que fait l'arrivée du moteur (moteur l. 159-162).

**L'écran vide** : le titre, la frise, le nom du cercle et une zone d'attente, sans aucun bouton (l. 668-671). Seul un nouvel Aujourd'hui le débloque. Il peut venir de quatre façons : un aller-retour d'onglet (`app.js` l. 405-409), le retour au premier plan, le réseau qui revient (l. 698) ou un message touché (l. 696).

**Réserve : les « cinq secondes » sont un choix de l'horaire, pas du code.** Un aller-retour d'onglet produit la même chose, peut-être en une ou deux secondes. Ce délai plus court n'est pas joué.

**La condition du moteur est trop étroite.** Il dit « déjà refusé sous la clé du jour ». Dans l'interface corrigée, c'est « refusé, quelle que soit la clé ». Voir le point (4).

## (4) Dans H7, la clé de la veille : le même cercle peut repartir une fois

**Faux, pour l'interface corrigée.**

**Ce que fait le code dans H7.**
1. Marie touche « Continuer » (l. 757-762).
2. L'écran se redessine d'abord avec la lecture d'avant 18h, et l'ouverture du cercle K part.
3. Si elle est refusée, l'interface relit (l. 288).
4. Ensuite seulement, le refus est noté (l. 293) : les clés de K sont effacées, et K est freiné à l'heure de cette relecture (l. 310-315).
5. Pendant la relecture, la case `occupe` bloque tout envoi (l. 234 et 299).

Si la relecture présente encore K, l'écran redessiné après le refus montre l'écran vide : Aujourd'hui n'est pas plus récent que le frein (l. 662). Le refus de H7 se comporte donc comme tous les autres. La clé de la veille ne donne aucune chance de plus.

**Ce que fait le moteur.** Le refus de H7 n'entre pas dans sa mémoire des refus (moteur l. 224-227, à comparer avec l. 132). Le moteur renvoie donc l'ouverture de K tout de suite, avec la clé du jour. L'interface corrigée, elle, montre l'écran vide. Selon l'article 3, Marie rouvre alors l'application cinq secondes plus tard : K repart à 18h00:06 dans H7, à 18h00:12 dans H7 bis.

**Ce n'est pas seulement plus indulgent : c'est un autre chemin.** Le moteur joue une ouverture que l'interface corrigée n'envoie pas. Et il ne joue pas celle qu'elle envoie, à une autre seconde. Dans H7, la réponse en vol de 18h00:06 s'enregistre juste avant cette ouverture-là.

**D'où vient l'erreur.** « Repartir une fois » vient de mon rapport sur le renvoi et « Continuer » (`depart-en-journee-renvoi-et-continuer.md`). Ce passage décrivait le code d'avant la correction, celui de `main`. Le texte du critère l'a repris pour le seul chemin joué (l. 52 et ligne 241 de son tableau).

**Correction** : dans le moteur, noter K comme refusé avant la relecture, comme pour un refus sous la clé du jour. La puce « Dans H7… » de l'article 3 tombe alors pour l'interface corrigée.

## (5) « Déjà » se voit comme « ouverte »

**Juste.**
- Le serveur jette le résultat d'`ouvrir` (`routes/deviner.ts` l. 762). Les deux cas rendent le même Aujourd'hui.
- Le client ne lit aucun « déjà » ni « ouverte » : il garde l'Aujourd'hui reçu (deviner.js l. 260-275).
- La ligne « Pas encore envoyé… » s'efface dans les deux cas (l. 235).
- Le moteur fait de même (l. 136-138).

## (6) Dans H5, une lecture faite sur un autre onglet n'est-elle vue qu'au retour ?

**Juste.**
- **Sur Le Cercle ou Moi, Aujourd'hui est lu pour le point de l'onglet seulement** (`ecrans.js` l. 62-63 et 69-72, `aujourdhui.js` l. 194-200). Deviner n'est pas dessiné, donc rien ne part.
- **Le point ne dit rien des cercles.** Il s'allume si Deviner ou Répondre attend (`aujourdhui.js` l. 180-184). Après 18h, c'est vrai dans tous les mondes. Il peut s'allumer dès 18h00:01, sans rien apprendre à Marie.
- **Au retour sur l'onglet**, l'écran se dessine d'abord avec cette vieille lecture (`app.js` l. 406-407). L'ouverture part alors pour son cercle, avec la clé du jour, car la lecture date d'après 18h. C'est ce que fait le moteur (l. 196-201).

**Un écart sans effet attendu.** Après ce premier dessin, l'interface relit aussi Aujourd'hui (`app.js` l. 408). Le moteur ne joue pas cette relecture à part : il prend la réponse de l'ouverture comme lecture neuve. À la même seconde, je n'en attends aucune différence. Ce n'est pas vérifié.

## Décisions antérieures touchées

- **Le texte unique du critère, article 3** (l. 52, et la ligne 241 du tableau, attribuée à Front-end) : la règle « repart une fois dans H7 » est fausse pour l'interface corrigée. À retirer, ou à réserver au code d'avant la correction.
- **Le même article, l. 53** : « l'application installée, la version corrigée et Chrome envoient alors les mêmes demandes » ne tient pas partout.
  - Dans H7, comme vu au point (4).
  - Hors de H7, un cercle refusé puis présenté de nouveau par la réponse de « Valider » repart avec la correction. Il reste vide sur `main`, d'après mes rapports antérieurs.
  - Une fois H7 corrigé, le moteur joue exactement la version corrigée. Il ne joue pas l'application d'avant la correction.
- Aucune décision du porteur n'est modifiée.

## Limites

- **Lecture seule.** Je n'ai rien joué et lancé aucune commande. Je n'ai donc pas pu voir quel commit porte le dossier lu, ni s'il contient des changements non commités.
- **Je n'ai pas relu en entier** `decisions.md`, `projet.md` ni `vision.md`. Je me suis tenu au code et aux rapports cités dans la consigne.
- **Trois choses sont déduites du code, pas observées.** La relecture refusée qui laisse l'écran vide dans H7. La relecture croisée de « Continuer » et du refus, où la plus récente l'emporte (`aujourdhui.js` l. 76-86, `app.js` l. 365). Et la levée du frein au retour au premier plan.
- **Le code d'avant la correction** (`main`) n'a pas été relu ici. Ce que j'en dis vient de mes rapports antérieurs.
- **Ce qu'un vrai essai devrait jouer** : H7 avec la relecture qui présente encore K, et l'écran vide suivi d'un aller-retour d'onglet en une ou deux secondes. Rien n'a été vu dans WebKit ni sur un iPhone.
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/` ni parmi les rapports `tension-t-*`.

Fichiers lus :
- `.claude/worktrees/orch-l28/jeu/public/ecrans/deviner.js`
- `.claude/worktrees/orch-l28/jeu/public/app.js`
- `.claude/worktrees/orch-l28/jeu/public/ecrans.js`
- `.claude/worktrees/orch-l28/jeu/public/ecrans/aujourdhui.js`
- `.claude/worktrees/orch-l28/jeu/public/natif.js`
- `.claude/worktrees/orch-l28/jeu/src/serveur/routes/deviner.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/moteur-d-horaires.ts`
- `docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md`, article 3
