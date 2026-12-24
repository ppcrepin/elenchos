# Revue de code du lot 3, second tour

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du relecteur. Les chemins de la machine sont retirés.*

Branche `worktree-agent-a0d6cf56d761456b4`, de `2653901` (exclu) à `0b3b455`, 11 commits.

## Verdict : OK avec corrections

Les constats de la première revue sont corrigés, sauf le branchement de « vu annoncé », qui reste à faire à l'intégration comme prévu. Mais la nouvelle règle de la phrase de la semaine a un défaut reproduit (constat 1). Il doit repartir chez le constructeur, avec l'avis de Game design, et être relu avant la fusion. Trois autres corrections sont petites (constats 2 à 4).

## Constats

### 1. La phrase « tension devenue nette » se répète chaque dimanche pour qui lit avant 18h11 (à corriger avant la fusion)

- **Où** : `jeu/src/serveur/badges.ts`, l. 216 à 230 ; `jeu/src/serveur/routes/revelation.ts`, l. 663-664 et 713 à 719 ; `jeu/tests/socle/badges.test.ts`, l. 526.
- **Ce qui arrive** : la lecture ne se garde qu'à une lecture de `GET /api/revelation` faite à partir de 18h11. Un joueur qui ouvre à 18h00 et lit tout en trois minutes, sans rouvrir avant le lundi 18h, n'a donc aucune lecture gardée. Le dimanche suivant, sa phrase se compare encore à l'ancienne lecture, ou à l'arrivée, et redit la même phrase. Cela dure tant qu'il lit avant 18h11, et masque la phrase « Cette semaine, … ».
- **Reproduit** : dans le test de Lou, elle lit à 18h05 le 8 novembre et ne rouvre pas. Le 15 novembre, avec une seule réponse dans la semaine, elle reçoit de nouveau « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. ». Avec la lecture gardée, elle n'aurait pas eu de phrase.
- **Pourquoi c'est nouveau** : avec l'ancienne règle (le dimanche d'avant recalculé), rien ne se répétait. Le test actuel fixe le défaut : « avant 18h11, rien ne se garde ».
- **Correction proposée** (à faire confirmer par Game design) :
  - Garder la ligne dès la première lecture du dimanche qui montre la phrase, même avant 18h11 (`jour`, `nettes`, `nettes_avant`).
  - Aux lectures suivantes du même dimanche, rafraîchir `nettes` seulement, jamais `nettes_avant`.
  - Une réponse en retard donnée après sa dernière lecture n'est alors pas perdue : sa tension devenue nette se dit le dimanche suivant.
  - Autre voie, plus lourde : le planificateur du lundi matin garde la lecture des joueurs qui ont la marque `vu` de la révélation du dimanche.
  - Dans les deux cas, ajouter le test « lu à 18h05, jamais rouvert, pas de redite le dimanche suivant ».

### 2. Sans le droit sur `nettes_avant`, toute la révélation du dimanche tombe en erreur (à corriger, petit)

- **Où** : `badges.ts`, l. 225 à 230 ; `jeu/src/base/roles.ts`, l. 59 et 177 à 183.
- **Ce qui est vérifié** :
  - Un ancien code qui démarre retire bien le droit : il retire les droits de toutes les colonnes existantes, puis ne rend que `UPDATE(jour, nettes)`.
  - L'écriture échoue alors avec l'erreur 42501 même quand aucune ligne n'existe (essayé sur la base jetable, sur une table d'essai).
- **Ce qui arrive** : si le nouveau code sert pendant qu'un ancien code a démarré après lui (un retour arrière, pendant le recouvrement des deux conteneurs), chaque première lecture du dimanche après 18h11 répond 500. L'erreur n'est pas rejouée, et la transaction annulée emporte aussi les titres et Le Pas de Côté de cette lecture. Cela dure jusqu'au redémarrage du nouveau code.
- **Ce qui tient** : la migration seule est sûre (une colonne facultative, l'ancien code nomme ses colonnes, `main` ne fait que lire la ligne). Sous `main` seul, rien ne s'écrit et rien n'est perdu. En mode « repli », pas de droits par colonne, donc pas de défaut.
- **Gravité** : fenêtre étroite, mais c'est le rendez-vous de la semaine.
- **Correction** : écrire la ligne derrière un point de reprise, comme les tempéraments. En cas d'échec, une ligne au journal, et la révélation est servie. La phrase reste la même tant que la ligne n'a pas bougé.

### 3. Le numéro 0013 est déjà pris sur la branche du lot 7 (à faire à l'intégration)

- **Où** : `jeu/src/base/migrations/0013-lecture-d-avant.sql` ; la branche du lot 7 (`085648b`) a `0013-coupure.sql`, `0014-quitter.sql` et `0015-departs.sql`.
- **Ce qui arrive** : fusionné tel quel, le serveur refuse de démarrer (« numérotation trouée ou en double »). C'est un échec sûr, et le constructeur l'a dit.
- **Correction** : renuméroter en 0016, avec les quatre mentions « migration 0013 » (`roles.ts`, `carte.ts`, `emporter.ts`, `badges.ts`). `roles.ts` l. 59 et `carte.ts` sont en conflit avec le lot 7 : garder la version du lot 3. Ne jouer la migration nulle part avant d'avoir renuméroté.

### 4. La marque d'un cercle quitté n'a pas de test (mineur)

- **Où** : `revelation.ts`, l. 428 à 432 (`placeDeLaMarque`).
- **Ce qui arrive** : la contre-épreuve qui replace cette marque après tous les cercles passe les 40 tests de `badges.test.ts` et `revelation.test.ts`. Or c'est la protection qui empêche de croire vus les titres des autres cercles après un départ.
- **Correction** : un test. Marie s'arrête sur un titre du cercle B, quitte B, et les titres de A et de C ne sont pas « vus ».

### 5. Quitter un cercle puis y rentrer le même soir fait croire vus les titres des autres cercles (mineur, lu, pas essayé)

- **Où** : `revelation.ts`, l. 395 à 415 et 771 à 778.
- **Ce qui arrive** : le rang d'un cercle est sa place dans l'ordre d'arrivée. Marie s'arrête sur `t-A-devin`, quitte A, puis y rentre. A passe en dernier, sa marque aussi, et les titres de B comptent comme vus sans avoir été montrés.
- **Correction** : placer « avant tous les cercles » toute marque dont l'étape n'est plus dans la révélation du moment, pas seulement celle d'un cercle quitté. Ou l'écrire comme limite.

### 6. Un interblocage ou une place effacée pendant les tempéraments est avalé, pas rejoué (mineur)

- **Où** : `revelation.ts`, l. 380 à 387.
- **Ce qui arrive** : le point de reprise des tempéraments attrape aussi les erreurs 40P01 et 23503. Les titres se figent, les tempéraments du cercle ne se figent pas cette semaine-là, et la lecture n'est pas rejouée. C'est possible tant que les départs ne prennent pas le verrou du cercle, donc avant la fusion du lot 7.
- **Correction** : dans ce `catch`, relancer l'erreur si son code est rejouable. La lecture se rejoue alors entière.

### 7. « Tel qu'il était » ne tient pas pour une correction d'étiquette (mineur, lu, pas essayé)

- **Où** : `badges.ts`, l. 14 à 19 et `texteAu` ; `jeu/src/serveur/textes.ts`, l. 211 à 226.
- **Ce qui arrive** : seul le retrait des portraits est daté. Une correction d'étiquette (règle 20) change `sens` et `pole` sur place. Deux effets possibles :
  - faite un lundi à 10h, elle peut changer la phrase du dimanche relue avant 18h ;
  - le rattrapage du planificateur, qui recalcule quatre révélations chaque matin, peut écrire un Pas de Côté jamais annoncé.
- **Correction** : corriger le commentaire, qui promet trop, et écrire la limite. La fermer demanderait de dater aussi les corrections d'étiquette.

### 8. Une application sans `jour` garde le défaut de la révélation restée ouverte (mineur)

- **Où** : `revelation.ts`, l. 883 à 898.
- **Ce qui arrive** : sans `jour`, le signal vaut pour la révélation du moment, « comme avant ». Une application installée d'avant cette version peut donc encore marquer « fin » sur la révélation du jour, et tout y compte alors comme vu.
- **Correction** : rendre `jour` obligatoire dès que plus aucune application d'avant ne tourne, et le noter dans le contrat 2.9.

### 9. Le rattrapage recalcule beaucoup (mineur, coût)

- **Où** : `revelation.ts`, l. 1047 à 1089.
- **Ce qui arrive** : chaque matin, quatre calculs par cercle. Le cas courant (personne ne décroche le badge) ne laisse aucune trace, donc il se recalcule à chaque fois.
- **Correction** : aucune maintenant. À surveiller si le nombre de cercles monte.

### 10. `tensions_comparees` : juste, mais le nom ne se comprend pas seul (mineur)

- **Où** : `jeu/src/serveur/emporter.ts`, l. 289 à 296.
- **Ce qui tient** : l'ordre des bits est celui de `badges.ts`. `null` vaut pour une ligne sans `nettes_avant`, l'objet entier vaut `null` sans ligne. Contre-épreuve prise.
- **Ce qui manque** : `[]` ne dit pas si la comparaison s'est faite à l'arrivée ou à une lecture passée, et le fichier n'explique pas la clé.
- **Correction** : faire nommer la clé par UX et Juridique.

## Ce qui tient

- **Les constats de la première revue** :
  - 2 (le jour de la révélation), 3 (le rejeu), 5, 7, 9 et 10 sont corrigés et testés.
  - 6 est écrit comme limite.
  - 1 : `ceQueLeJoueurAVu` est prêt mais n'est branché nulle part. D-115 point 22 n'est donc toujours pas tenu dans ce qui est servi, jusqu'à l'intégration.
- **« Vu annoncé »** : aucun autre chemin trouvé où un titre ou un verdict se montrerait avant d'être vu, hors les constats 5 et 8 et la limite du Fidèle. Ce que la révélation n'annonce pas reste caché jusqu'au 18h suivant, même après « fin ». La marque ne recule pas, même avec deux signaux en même temps.
- **La phrase, hors constat 1** :
  - elle est la même de la première ouverture au lundi 18h, sauf une réponse en retard du joueur lui-même avant 18h11 ;
  - elle ne se compare jamais au dimanche d'avant recalculé ;
  - un dimanche sans révélation n'écrit rien (cercle qui dort, jour sans texte, arrivée dans la semaine, départ).
- **Les reprises** : une seule transaction, annulée en entier, rejouée une fois. Pas de double écriture ni d'état à moitié écrit.
- **L'ordre des verrous** : aucun cycle trouvé avec `partir`, « Tout effacer » et le ménage du lot 7. Tous prennent les cercles en ordre croissant avant toute écriture, puis la clé `'joueur:'`. Seul le figeage prend la classe 1811.
- **Le planificateur** : pas de rattrapage en double (verrou du cercle, puis relecture). Un arrêt de quatre jours est couvert ; au-delà, Le Pas de Côté des jours plus anciens est perdu, comme annoncé.
- **Les mots** : ce sont ceux d'UX, mot pour mot.

## Ce qui a tourné

Sur une copie à `0b3b455` et une base jetable au port 55008 :
- `tsc`, les deux configurations : 0 erreur.
- `controle` : code 0.
- `build` : 180 sur 180.
- Socle entier, les deux modes : 757 sur 757.
- Navigateur : `dimanche-soir` 51 sur 51, `revelation` 12 sur 12, `curseurs` 20 sur 20.
- Dix contre-épreuves du relecteur, neuf prises, une non (constat 4) : la lecture gardée un dimanche sans révélation (prise par le test de Lou) ; le besoin « phrase » jamais relevé ; un verdict vu dès l'étape affichée ; « fin » qui fait tout voir ; le signal d'un autre jour gardé ; la marque d'un cercle quitté (non prise) ; la garde `jour <` de la ligne ; la relecture des membres restés ; l'export qui donne la mauvaise lecture (prise par le test de Lou) ; le rattrapage une révélation trop loin.
- Deux essais : la redite de la phrase de Lou (constat 1) et l'erreur 42501 (constat 2).

## Ce qui n'a pas été vérifié

- Les trois phases avec le vrai code de `main` : seul le mécanisme des droits a été essayé.
- Les constats 5, 6 et 7 : lus, pas reproduits.
- Aucun interblocage réel entre le lot 3 et le lot 7 : les deux branches ne sont pas fusionnées, l'ordre est comparé à la lecture.
- La suite `porte-web`, les mesures d'écran à 375 × 667, le texte agrandi, VoiceOver.
- `CONTRAT.md` 2.9 n'est pas encore mis à jour pour `Revelation.jour` (le constructeur l'a dit).

La base est arrêtée, son dossier effacé, la copie de relecture retirée. Rien n'est commité ni poussé.
