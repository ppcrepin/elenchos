# Le test de l'entrée : corrections de la revue

*Recopié par l'orchestrateur, d'après le rapport de l'agent.*

Les constats 7 et 8 sont corrigés dans le commit **9a93518**, posé sur a951261, sans réécrire l'historique. Rien n'est poussé.

Sur le point 3, l'écart entre la lecture et l'envoi est réel, mais la conséquence annoncée par le relecteur ne se produit pas. Aucune correction n'est proposée à construire maintenant.

## 1. Le faux serveur suit le vrai (constat 7)

Fichier modifié : `jeu/tests/navigateur/entree.test.ts`. Le seul code changé est le faux serveur du test.
- **Le défi dans l'état.** Pour un compte, l'état contient le défi en cours, de sa première réponse jusqu'à Rejoindre.
- **Le lien rouvert.** Pendant ce temps, rouvrir le lien répond `entree_en_cours`, comme la ligne 376 de `src/serveur/routes/entree.ts`. Après Rejoindre, il répond `deja_membre`.
- Seule la ligne 376 (le compte) est suivie, comme demandé, pas la ligne 375 (le joueur provisoire).
- **L'obstacle.** Rejoindre peut porter un obstacle. Avec trois cercles ou un cercle complet, l'envoi de Rejoindre est refusé et le défi reste en cours, comme sur le vrai serveur.

## 2. Un test permanent pour l'obstacle (constat 8)

Nouveau test : le joueur a trois cercles au bout du défi, puis touche « Continuer ». Il vérifie quatre choses :
- le joueur arrive sur Aujourd'hui ;
- la ligne « Défi de Thomas à finir › » est là ;
- aucun envoi de Rejoindre n'est parti ;
- le lien n'a été ouvert qu'une fois.

Contre-épreuve : sans la correction de a951261, ce test échoue sur « le lien n'est ouvert qu'une fois », et l'ancien test échoue en attendant Aujourd'hui. Les deux tests partagent le parcours du joueur inscrit.

## 3. Après 7 jours : vérifié contre le vrai serveur

Sur une base jetable, deux joueurs inscrits ont été joués : l'un a fini le défi, l'autre a répondu à un seul texte. L'horloge a ensuite été avancée de 7 jours et 1 seconde. La sonde et la base sont retirées depuis.

**Ce qui est vrai.**
- La lecture de Rejoindre (`GET /api/rejoindre`) répond `etape_incorrecte`, et l'envoi (`POST`) répond `lien_expire`.
- C'est déjà attendu par `jeu/tests/socle/compte.test.ts`, lignes 636 et 637.

**Ce qui ne se produit pas : le joueur ne garde pas la ligne du défi.**
- Au même instant, la base cache l'invitation : une invitation liée ne se lit que 7 jours (règle de la migration 0002).
- Dans l'état, le défi passe à « aucun ». La ligne disparaît d'Aujourd'hui à l'échéance.
- Le texte suivant, le bilan et l'envoi d'une réponse sont refusés.
- Un nouveau lien de Thomas s'ouvre normalement, avant comme après le ménage de la nuit, et la réponse déjà donnée y est reprise.

**Ce qui manque : le joueur n'est jamais prévenu.**
- « Ce lien ne marche plus » n'apparaît que si l'échéance tombe pendant que l'écran Rejoindre est déjà ouvert.
- Si elle tombe pendant que le joueur est sur son bilan, « Continuer » le ramène à Aujourd'hui sans un mot.
- Un joueur qui revient le huitième jour trouve la ligne disparue, sans explication.
- C'est conforme aux mots d'UX tels qu'ils sont écrits (`docs/etape-6/mots-etape2.md`, partie 6 c) : le message du lien échu n'y est prévu qu'au refus de l'envoi.

**La plus petite correction touche le serveur ; elle n'est donc pas construite.**
- Côté serveur, la lecture de Rejoindre répondrait `lien_expire` quand le défi est échu (`jeu/src/serveur/routes/compte.ts`). Le contrat changerait (`src/contrat.ts`, `CONTRAT.md` partie 2.5), ainsi que la ligne 637 du test du socle.
- Côté application, `chargerRejoindre` montrerait l'écran du lien échu, avec le pseudo de l'invitant pris dans le bilan gardé par `entree.js`, car le serveur ne peut plus lire l'invitation.
- Elle ne couvre que le cas étroit d'une échéance qui tombe pendant le bilan. Le silence du huitième jour demanderait autre chose : un mot sur Aujourd'hui quand un défi expire. C'est une question pour UX et Game design.
- **Recommandation de l'agent : ne rien construire maintenant, et poser cette question à UX.**

## Vérifications

- Les deux `tsc` : aucune erreur.
- `npm run -s controle` : « Contrôle : OK ».
- `entree.test.ts` : 26 sur 26. `compte.test.ts` : 16 sur 16. `porte-web.test.ts` : 38 sur 38.
- Les deux tests du joueur inscrit, 10 fois de suite : 10 sur 10.
