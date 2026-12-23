<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 7 : Quitter un cercle, serveur — construit

**Migration : oui.** Elle porte le premier numéro libre de ma copie, qui contient la coupure. Ce numéro n'apparaît que dans le nom du fichier. Le test retrouve la migration par son nom.

Le serveur sait maintenant faire quitter un cercle. Le départ ne touche que ce cercle ; le compte, les réponses, le portrait et les autres cercles du joueur restent. Tout est vérifié sur une base inventée, dans les deux modes de la base (« roles » et « repli »). Un ancien serveur qui redémarre après le nouveau ne casse rien : je l'ai vérifié en faisant vraiment tourner l'ancien code.

## Ce qui est fait
- **`POST /api/cercle/quitter`** : nouveau module `quitter`, dans `jeu/src/serveur/routes/quitter.ts`. Tout se fait en une seule transaction, au nom du joueur :
  - on verrouille le cercle, puis le joueur, puis les manches du jour, comme le fait Deviner ;
  - on vérifie que c'est son cercle ; sinon la réponse est `introuvable` ;
  - on lance `deviner.avantDepart`, pour ce seul cercle ;
  - **si c'est son dernier cercle**, on efface Le Mesuré et Le Tranché (constat 3 de la revue du lot 1) ;
  - on supprime sa ligne dans `membre` (`DELETE FROM membre`) ;
  - on pose la marque `cercle_quitte`.
  
  Ensuite, sous le rôle du ménage, un cercle resté sans membre est effacé avec son histoire. Sa fonction est `effacerCercleQuitte`, dans `jeu/src/base/effacement.ts`, sur le modèle de « Tout effacer ». En cas d'échec, elle est rejouée une fois.
- **`premierCercle`** vient désormais de `quitter.ts`. Il vaut faux dès que le joueur a quitté un cercle.
- **La migration** (`jeu/src/base/migrations/0014-quitter.sql`) contient trois choses :
  - l'objet « déjà vu » `cercle_quitte`, sans jour ni cercle, gardé tant que le compte existe. Ce n'est **pas** un `ObjetVu`, et c'est voulu : `POST /api/vu` le refuse (testé). Seul le serveur le pose ;
  - la contrainte qui oblige cette marque à n'avoir ni jour ni cercle ;
  - la règle de lecture seule `temperament_jeu_lecture_soi`, faite à votre demande. `temperament_jeu` et l'écriture restent ceux d'avant.
  
  Elle n'ajoute ni table ni fonction, et `roles.ts` ne change pas. Comme Quitter efface désormais les tempéraments au départ du dernier cercle, cette règle ne sert plus que si une ligne restait par un autre chemin. Je la garde quand même, comme demandé.
- **Option A pour les titres d'un cercle quitté**, en attendant la décision du porteur :
  - les titres restent au cercle, sous « un ancien membre » ;
  - ils sortent de « Mes titres » et de « Emporter mes données » ;
  - c'est la base qui coupe le lien (`titre.membre_id`, `ON DELETE SET NULL`) ;
  - le choix est expliqué à un seul endroit, l'en-tête de `quitter.ts`, et un seul test le vérifie (« option A, à trancher »).
  
  **Je ne peux pas promettre que l'option B se fera en une ligne.** Elle demande de garder un lien que la base coupe aujourd'hui, donc une migration, et l'avis de Juridique.
- **L'Original et Le Pont du cercle quitté** quittent Moi dès le départ, par effacement en cascade dans la base. Le Mesuré et Le Tranché restent tant que le joueur garde un cercle. Tout cela est testé par Moi, avant et après le départ.
- **Fichiers mis à jour, sans numéro de migration :**
  - « Emporter mes données » rend la marque (`emporter.ts`) ;
  - la carte des données (`carte.ts`) décrit la marque et la nouvelle durée des tempéraments ;
  - `LISEZMOI.md` : la ligne de la migration, et le paragraphe des numéros, qui renvoie maintenant à la réservation sans recopier de numéro.
- **`socle/cercles.test.ts:400` : rien à inverser.** Cette ligne parle des barres de l'étape 3, pas de Quitter. Le seul `premierCercle: true` voisin (ligne 161, Thomas) reste vrai, puisqu'il n'a rien quitté.
- **Non touchés :**
  - `navigateur/reglages.test.ts:315` et `entree.test.ts:501` : ils utilisent un faux serveur, mon changement ne les atteint pas ;
  - `textes/reglages.js` et les écrans.

## Ce qui part, ce qui reste (règle 4, P-37, pour Juridique)
- **Part, dans ce cercle seulement :**
  - sa place ;
  - sa carte du jour non révélée, retirée aussi des comptes ;
  - ses manches et ses comptes de la semaine ;
  - son Pas de Côté ;
  - son Original et son Pont ;
  - son « déjà vu » de ce cercle ;
  - les liens qu'il y avait envoyés, avec leurs accords.
- **Change, dans ce cercle :**
  - le lien qui l'avait fait entrer ne le désigne plus et perd son score ;
  - une carte où son visage était posé est vidée avant 18h ; après 18h, elle garde son verdict, et un « jumeau » devient « juste » ;
  - ses réponses ne comptent plus dans l'avis du cercle ;
  - ses titres ne sont plus à lui (option A).
- **Part aussi, au départ du dernier cercle :** Le Mesuré et Le Tranché.
- **Reste :**
  - son compte, toutes ses réponses, son portrait et ses autres cercles ;
  - ses titres, au cercle, sous « un ancien membre » (sauf Le Pas de Côté) ;
  - les points que les autres ont déjà gagnés ;
  - la marque : un seul fait, sans dire quel cercle ni quand, jusqu'à « Tout effacer ».
- **Le cercle n'est prévenu de rien**, et le journal ne contient ni pseudo ni identifiant (testé).

## Commits (dans ma copie, rien de poussé)
- `92012aa` : fusion de la coupure.
- `87ddfb5` : Lot 7, « Quitter un cercle », côté serveur.
- `4be8231` : au départ du dernier cercle, les tempéraments de la personne partent.

## Vérifications
| Vérification | Résultat |
|---|---|
| `tsc` (les deux configurations) | OK |
| `npm run -s controle` | OK, dans `(scratchpad de la session) lot7-controle-final.log` |
| `npm run -s build` | 201 réussis sur 201 |
| `tests/socle/quitter.test.ts` (roles et repli) | 30 réussis sur 30 |
| Tous les tests socle, sur l'état final | 719 réussis sur 719 |
| Ancien code (`92012aa`) après le nouveau, roles et repli | Rien ne casse (détail plus bas) |
| Tests navigateur | Aucun touché ; ils utilisent un faux serveur |
| PostgreSQL 16 sur le port 55107 | Arrêté, dossier effacé |

**Comment j'ai vérifié l'ancien code.** Le script est `(scratchpad de la session) lot7-ancien-code.ts`, et ses journaux s'appellent `lot7-ancien-code-*.log`, dans le même dossier. Il fait trois passes, chacune dans son propre processus :
1. le nouveau code installe la base jusqu'à la migration de Quitter, crée des joueurs inventés, et deux d'entre eux quittent leur cercle ;
2. l'ancien code, extrait de `92012aa`, démarre sur cette base ;
3. le nouveau code redémarre, puis le schéma est effacé.

Ce que fait l'ancien code dans la passe 2 :
- il ne rejoue aucune migration et ne bute sur rien ;
- tous les écrans répondent 200 ;
- son « Emporter mes données » écrit `quoi: "cercle_quitte"` tel quel ;
- son Quitter répond `introuvable` ;
- son « Tout effacer » emporte la marque, et son ménage n'y touche pas ;
- un joueur qui a quitté voit `premierCercle: true` : seul le texte de l'écran 5.1 change.

J'ai fait la même passe avec le nouveau code partout, pour comparer.

## Contre-épreuves
Pour chacune, j'ai retiré un morceau du code, joué `quitter.test.ts` (les deux modes), puis remis le fichier, vérifié octet par octet. Les journaux sont `lot7-contre-preuve-*.log`, dans le dossier de travail.

| Morceau retiré | Ce qui échoue |
|---|---|
| La marque | 8 tests |
| `premierCercle` (forcé à vrai) | 5 tests |
| Le ménage | « Seul », « Marie, la dernière » |
| L'accroche de Deviner | Les deux tests de Deviner |
| Le verrou des manches | « le départ attend la fin du geste » |
| La contrainte « sans jour ni cercle » | Le test de la marque |
| La règle de lecture | « lui » |
| La règle de lecture, rendue trop large | « Marie » |
| L'écriture élargie | « créer » |
| L'effacement des tempéraments | « aucune ligne de tempérament de la personne » |
| L'effacement à chaque départ | Le test « Amis » |

## Lignes à fusionner dans les fichiers partagés
- **`src/serveur/routes/index.ts` :**
  - l'en-tête de `moi` devient « Moi, l'écran d'un proche, les titres passés » ;
  - nouvelle ligne `//   quitter     routes/quitter.ts      lot 7 quitter un cercle (règle 4) ; la partie « premier cercle » de l'état` ;
  - `'moi', 'quitter', 'dev',` ;
  - `quitter: 'lot 7'` ;
  - `'POST /api/cercle/quitter': 'quitter'`.
- **`src/serveur/routes.ts` :**
  - `import { creerQuitter } from './routes/quitter.ts';` ;
  - un commentaire, puis `const quitter = creerQuitter(d, { avantDepart: deviner.avantDepart });` ;
  - `premierCercle: quitter.premierCercle,` ;
  - `quitter: quitter.table`.
- **`tests/socle/deviner.test.ts:143`** (pas partagé, mais nécessaire pour compiler) : `moi: {}, quitter: {}, dev: {},`.

## Changements proposés au contrat (je n'ai écrit ni `CONTRAT.md` ni `DECISIONS-TECHNIQUES.md`)
- **2.6 :**
  - la route est servie par le module `quitter` ;
  - le corps doit être exactement `{cercle, confirmation:'quitter'}` ;
  - erreurs : `requete_invalide`, `non_connecte`, `introuvable` (pas son cercle, cercle inconnu, joueur provisoire, ou demande rejouée) ;
  - un cercle resté vide est effacé par le ménage ;
  - au départ du dernier cercle, Le Mesuré et Le Tranché sont effacés.
- **Ligne 541 :** `premierCercle` vaut faux dès qu'il a quitté un cercle.
- **Partie 9, point 11 :** la marque est décidée : `vu.objet = 'cercle_quitte'`, sans jour ni cercle, et ce n'est pas un `ObjetVu`.

## Textes `A_ECRIRE`
- **Placé :** `emporter.ts`, `VUS.cercle_quitte: 'A_ECRIRE'`. Les mots reviennent à Juridique (P-36, avec le lot M). Ils doivent dire « tu as quitté au moins un cercle », sans dire lequel ni quand.
- **À placer par le lot des écrans**, dans `textes/reglages.js` : dans `REGLAGES.quitter.texte`, la phrase sur les titres vaut `A_ECRIRE`. Commentaire à y mettre : « option A, mots proposés par Game design : « Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi ; un Pas de Côté, lui, est effacé. » ; décision du porteur attendue ; mots finaux d'UX ».

## Limites
- **Aucune garde côté serveur contre `A_ECRIRE`.** Si cela sort avant les mots de Juridique, le fichier exporté affichera « A_ECRIRE ».
- **Un cercle vide peut rester** si le ménage échoue deux fois de suite. Il ne garde que son nom et son histoire, et personne ne le voit. Je propose de l'effacer aussi au ménage quotidien (`menage.ts`, pas mon fichier).
- **Constat 7 non fait.** Les droits ne viennent pas des migrations : ils sont dans `DROITS` (`roles.ts`, ligne 58) et sont réappliqués à chaque démarrage. Retirer `UPDATE(depuis)` tient en une ligne, mais dans un fichier qui n'est pas à moi, donc cela attend. Un ancien serveur qui redémarrerait redonnerait ce droit, sans dommage.
- **`moi.ts` (lot 6)** fournit encore un `premierCercle` mort, et son en-tête cite encore Quitter.
- **La page « Qui, durée, droits » (N6)** ne parle ni de la marque, ni de l'effacement des tempéraments au départ du dernier cercle. C'est pour le lot M et Juridique.
- **Juridique ne s'est prononcé** ni sur l'option A, ni sur l'effacement des tempéraments. La revue du lot 1 demandait son avis, sinon une ligne dans la règle 13.

## Décisions touchées
- D-045 point 2, D-066 point 1, D-067, P-37 et P-25 : tenus.
- D-110 point 1 et D-102 (règles de construction) : suivis.
- **Règle 14 (D-052)** : sa lettre est restreinte par l'option A, à trancher par le porteur.
- **Règle 13** : Le Mesuré et Le Tranché sont effacés au départ du dernier cercle. À écrire dans la règle, avec l'avis de Juridique.

Fichiers principaux :
- `jeu/src/serveur/routes/quitter.ts`
- `jeu/src/base/migrations/0014-quitter.sql`
- `jeu/tests/socle/quitter.test.ts`
- `jeu/src/base/effacement.ts`
