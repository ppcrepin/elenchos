# Lot 3, neuvième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

**En bref**
- Les neuf points de la revue du huitième tour sont faits, un commit chacun, de `71fac14` à `958c377`, sur la branche de la copie du lot 3. Rien n'est poussé ni fusionné.
- Aucun code du jeu ne change, sauf un droit retiré au ménage. Le reste est du commentaire et des tests.
- Cinq tests nouveaux, chacun avec sa contre-épreuve : un dans les règles pures, quatre dans le socle.
- Migration : oui. La migration des versions est modifiée : sa règle de lecture et ses commentaires.
- Vérifications de fin : tout passe. Seul écart : le test instable « le joueur inscrit » a échoué à la première passe du navigateur, puis il est passé.

| Commit | Point de la revue | Ce qui change |
|---|---|---|
| `71fac14` | (1) Constat 1, voie (a) | Le texte de Back-end dans le commentaire de la migration |
| `077a1e9` | (2) Remarque 1 | Le ménage ne lit plus les versions, dans les deux modes ; test et contre-épreuve |
| `d2fd8b2` | (3) Constat 2 | Le test de la moitié « exactement à 1/2 » (Vera) |
| `d4e2691` | (7) Remarque 8 | Chaque test des versions sur sa propre base |
| `47748d8` | (4) Constat 3 | Le test du rattrapage (Marc) |
| `edb1d78` | (5) Constat 4 | Le numéro de la migration se fixe à l'intégration |
| `3ab6809` | (6) Remarques 3 et 4 | La garde dans les règles pures ; la première version tenue en jeu (Sophie) |
| `957cca5` | (8) Remarque 7 | La longue ligne de `badges.ts` coupée |
| `958c377` | (9) Remarque 5 | Le test de la correction de nuit (Tim) |

**L'ordre des commits.** Le point 7 passe avant le point 4. Les nouveaux tests des points 4, 6 et 9 ont ainsi, dès leur premier commit, leur propre base. Sinon, le test du point 4 aurait dû importer une correction datée du lundi après un import du mercredi, sur la base des trois anciens tests.

## 1. Constat 1 : la voie (a) de Back-end (commit 1)

- Aucun code ne change.
- Le commentaire de la migration reprend le texte proposé par Back-end, mot pour mot, après une ligne qui dit d'où il vient (« Un retour en arrière (avis de Back-end du 24 décembre 2026, voie (a), sans code) : »).
- Le même texte est dans les limites, plus bas.
- `DECISIONS-TECHNIQUES.md` n'est pas touché. La garde au démarrage n'est pas construite.

## 2. Remarque 1 : le droit du ménage (commit 2)

- **Les deux modes.** Le droit est retiré :
  - en mode « roles », de la liste des droits (`roles.ts`, la ligne `texte_version: ['SELECT']` du ménage) ;
  - en mode « repli », de la règle de lecture de la migration, qui devient `module_courant() IN ('jeu', 'proprietaire')`.
- **La phrase de la migration** dit maintenant : « Lue par le jeu seul (le planificateur lit les textes en son nom ; aucun code du ménage ne la lit), écrite par le propriétaire seul, à l'import. »
- **Le test.** Le test des versions de `textes.test.ts`, joué dans les deux modes, voit le ménage refusé :
  - en mode « roles », la lecture échoue par ses droits (42501) ;
  - en mode « repli », elle ne rend aucune ligne, alors que la table en a deux ;
  - témoin : le ménage lit bien `texte`.
- **Pourquoi un test à part.** Le test général des droits (`droits.test.ts`) compare la base à la liste des droits. Il passe donc avec ou sans ce droit, pourvu que les deux s'accordent.
- **Contre-épreuves**, sur tout le fichier :
  - le droit rendu dans la liste : le mode « roles » tombe (« Missing expected rejection ») ;
  - la règle rendue dans la migration : le mode « repli » tombe (deux lignes lues).

## 3. Constat 2 : la moitié « exactement à 1/2 » (commit 3)

- **Vera** (`phrase-semaine.test.ts`), d'après la sonde de la revue, sur la sécurité et la liberté :
  - quatre sécurités et quatre libertés : W = 8, centre exactement à 1/2, nette mais hors de la lice ;
  - le dimanche, sa réponse en retard, à 18h08, vers la liberté : W = 9, centre 7/13 ;
  - première lecture à 18h09 : « la liberté » ;
  - relue à 21h : « la liberté », redite ; la ligne gardée ne change pas.
- **Contre-épreuve** : sans `|| s.c.egal(Fraction.DEMI)`, la relecture de 21h n'a plus de phrase. Seul ce test tombe.

## 4. Constat 3 : le rattrapage du planificateur (commit 4)

- **La phrase corrigée des limites.** La voici, en remplacement de celle du huitième tour :
  > La contre-épreuve « version la plus tardive » (`findLast`) est prise par un comportement du jeu : le rattrapage du planificateur. Il recalcule chaque jour la dernière révélation et les trois d'avant. Le mercredi à 4h05, il calcule donc la révélation du dimanche après deux corrections faites depuis, le lundi et le mardi. Il doit lire la version la plus ancienne des deux.
- **Le test de Marc** (`versions-des-textes.test.ts`) :
  - le texte du samedi (rang 86) porte sur l'indépendance et l'ouverture ;
  - Marc a dix indépendances nettes, puis Défavorable · R3 au rang 86, un arbitrage vers l'ouverture : Le Pas de Côté, révélé le dimanche ;
  - personne n'ouvre le cercle ;
  - deux étiquettes : le lundi à 10h (R3 croise), le mardi à 10h (R3 sans pôle). Chacune ôterait Le Pas de Côté ;
  - le mercredi à 4h05, le planificateur fige la révélation du dimanche avec Le Pas de Côté de Marc.
- **Contre-épreuves**, sur tout le fichier :
  - avec `findLast` : Le Pas de Côté manque. Le test des deux étiquettes (Ana, Bruno, Clara) tombe aussi, sur son assertion directe de `texteAu` ;
  - sans les versions (le texte d'aujourd'hui) : Le Pas de Côté manque aussi, avec d'autres tests.

## 5. Constat 4 : les numéros de migration (commit 5)

- **L'en-tête de la migration** dit : « Son numéro : le premier numéro libre à l'intégration (D-126 prévoit 0020, à confirmer). Celui du nom de ce fichier ne vaut que dans la copie du lot 3. »
- **Le nom du fichier reste `0014-versions-des-textes.sql`.** Les migrations se jouent dans l'ordre de leurs noms ; dans la copie, celle-ci suit la dernière.
- **Les commentaires du code** la nomment « la migration des versions », sans numéro :
  - `carte.ts`, `roles.ts`, `textes.ts` (en tête, point 5, et le type `VersionRemplacee`), `badges.ts` (en tête et la limite du constat 2), et l'en-tête de `versions-des-textes.test.ts`.
  - À l'intégration, seuls le nom du fichier et son en-tête changeront.
- **Pas touché : la migration de la lecture d'avant.**
  - Elle porte le numéro 0013 dans la copie et dans le code d'avant ce tour ; D-126 lui prévoit 0019.
  - Le brief ne visait que celle des versions, donc je l'ai laissée.
- **Dans ce rapport :**
  - la migration des versions prend le premier numéro libre à l'intégration (D-126 prévoit 0020, à confirmer) ;
  - celle de la lecture d'avant est 0013 dans la copie (D-126 prévoit 0019, à confirmer).

## 6. Remarques 3 et 4 (commit 6)

- **La garde dans les règles pures** (`journees.test.ts`). `phraseDimanche` est relue avec le portrait sans la réponse en retard. Les chiffres reprennent ceux du socle :
  - sans la réponse, nette de l'autre côté : pas redite, et elle reste annoncée (Théo) ;
  - sans la réponse, nette du même côté : redite (Ugo) ;
  - sans la réponse, pas nette, puis passée de l'autre côté : redite (Hugo) ;
  - sans la réponse, nette mais exactement à 1/2 : redite (Vera).
- **Ses trois contre-épreuves.** Chacune fait tomber ce test, et lui seul (106 autres passent) :
  - la garde retirée ;
  - la moitié « exactement à 1/2 » retirée ;
  - la moitié « pas nette » retirée.
- **La première version tenue en jeu** (Sophie, `versions-des-textes.test.ts`) : le cas « lundi 10h puis lundi 14h » de la revue.
  - Le texte du lundi 4 janvier (rang 81) porte sur la sécurité. Sophie : sept sécurités, puis Favorable · R1 au rang 81, un arbitrage : W = 8, nette.
  - Le lundi 11 à 10h, R1 croise (la réponse devient tiraillée) ; à 14h, R4 perd son pôle, R1 croise toujours.
  - Une seule version est gardée, celle d'avant les deux corrections.
  - Sa phrase du dimanche, lue pour la première fois à 14h30 : « la sécurité ». La ligne gardée porte la sécurité.
  - Moi, à 14h30, lit le texte d'aujourd'hui : W = 7, plus nette.
- **Contre-épreuve** : la dernière version gardée au lieu de la première (`DO UPDATE`). La phrase devient « encore flou », comme dans la sonde de la revue.
- **Un détail des tests.** Le texte des errata inventés porte maintenant l'heure. Deux corrections du même jour ont ainsi deux errata différents : un erratum identique serait refusé par l'import (« texte ouvert changé sans erratum »).

## 7. Remarque 8 : des tests indépendants (commit 7)

- Chaque test des versions a sa base, son lot importé et son serveur (`beforeEach`, `afterEach`). Les joueurs, sessions, textes lus et cercles sont remis à zéro.
- Le test des deux étiquettes ne compte plus que ses deux versions.
- Chaque test passe seul.
- **Contre-épreuve** : la version datée du jour civil, la contre-épreuve 5 de la revue. Seul le test du lundi à 20h tombe ; le test des deux étiquettes ne tombe plus par ricochet.
- Le coût : une base par test, environ une seconde chacune.

## 8. Remarque 7 (commit 8)

- La ligne de 176 signes est coupée, et la fin du paragraphe est remise à la largeur. Le texte est vérifié identique.

## 9. Remarque 5 : la correction de nuit (commit 9)

- **Tim** : le cas de Tom, la correction faite le mardi à 2h au lieu du lundi à 20h.
  - Elle compte à partir du jour de jeu du mardi.
  - Le Pas de Côté de la révélation du lundi est le même dans trois cercles : lu à 18h05, ouvert pour la première fois à 2h30, figé à 4h05.
  - Moi la prend tout de suite. Le retrait et les deux versions sont datés du mardi.
- **Contre-épreuve** : la correction datée de la veille de son jour de jeu. Le Pas de Côté manque à 2h30 ; les autres tests tombent aussi.
- **Ce qu'elle ne prouve pas.** La nuit, la date civile et le jour de jeu coïncident. Aucune erreur propre à la nuit ne se distingue : le test confirme le chemin, comme la sonde.
- Remarque 6 (l'ordre des refus) : rien à faire, comme demandé.

## Les tests, chacun avec sa contre-épreuve

| Test | Fichier | Contre-épreuve | Ce qui tombe |
|---|---|---|---|
| Le ménage refusé, deux modes | `textes.test.ts` | Le droit rendu dans la liste | Le mode « roles » |
| Le même | `textes.test.ts` | La règle de lecture rendue | Le mode « repli » |
| Vera | `phrase-semaine.test.ts` | Sans `\|\| s.c.egal(Fraction.DEMI)` | Vera seule |
| Marc | `versions-des-textes.test.ts` | `findLast` | Marc ; les deux étiquettes (assertion directe) |
| Marc | `versions-des-textes.test.ts` | Le texte d'aujourd'hui | Marc, Tom, les deux étiquettes |
| La garde, sans base | `journees.test.ts` | La garde retirée | Ce test seul |
| Le même | `journees.test.ts` | Sans la moitié « exactement à 1/2 » | Ce test seul |
| Le même | `journees.test.ts` | Sans la moitié « pas nette » | Ce test seul |
| Sophie | `versions-des-textes.test.ts` | `DO UPDATE` | Sophie (« encore flou ») |
| Tests indépendants | `versions-des-textes.test.ts` | La version datée du jour civil | Tom seul |
| Tim | `versions-des-textes.test.ts` | La correction datée de la veille | Tim, et tous les autres |

Chaque fichier modifié est rendu par copie après sa contre-épreuve, et comparé au commit.

## Migration : oui

- **Fichier** : `jeu/src/base/migrations/0014-versions-des-textes.sql`. Son numéro : le premier numéro libre à l'intégration (D-126 prévoit 0020, à confirmer).
- **Modifiée ce tour.** Elle n'a été jouée sur aucune vraie base.
- **Ce qui change :**
  - la règle de lecture : `texte_version_lecture … USING (module_courant() IN ('jeu', 'proprietaire'))`, sans le ménage ;
  - l'en-tête : le numéro, comme au point 5 ;
  - la phrase des lecteurs : « Lue par le jeu seul » ;
  - un paragraphe nouveau : le texte de Back-end sur un retour en arrière.
- **Ce qui ne change pas** : la table, ses contraintes, sa clé, la règle du propriétaire.
- **Les droits en mode « roles »** : le jeu lit (`SELECT`) ; le ménage n'a plus rien ; le propriétaire écrit, à l'import.

## Fichiers partagés et documents

- Aucun fichier partagé touché : `src/serveur/routes/index.ts`, `src/serveur/routes.ts`, `jeu/CONTRAT.md`, `jeu/DECISIONS-TECHNIQUES.md`, `tests/navigateur/harnais.ts`.
- Rien dans `docs/`. Ni `style.css`, ni `composants.js`.
- Neuf fichiers changent sur le tour : `carte.ts`, la migration, `roles.ts`, `badges.ts`, `textes.ts`, et quatre fichiers de tests.

## Vérifications de fin, sur `958c377`

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | OK et OK |
| Contrôle, sortie lue dans un fichier | 0, « Contrôle : OK » |
| Construction | 0, 180 sur 180 |
| Tests des règles (comparaison à l'essai comprise) | 107 sur 107 (106 au tour 8, plus 1) |
| Tests de l'interface | 42 sur 42 |
| Socle entier | 793 sur 793, en 168 secondes (789 au tour 8, plus 4) |
| Navigateur, première part de dix fichiers | 173 sur 174 à la première passe, 174 sur 174 à la seconde |
| Navigateur, seconde part de dix fichiers | 165 sur 165 |

- **Le test qui a échoué une fois** est le test instable connu, « le joueur inscrit » (`entree.test.ts`).
  - Il attend l'écran Rejoindre après le bilan, et l'attente dépasse 10 secondes.
  - Il joue l'interface contre un serveur simulé : aucun fichier qu'il lit n'a changé depuis le huitième tour (`public/`, `tests/navigateur/`).
  - Relancé seul, il est passé une fois sur trois ; la part entière est ensuite passée en entier.

## Ce que je n'ai pas pu vérifier, et les limites

- **Un retour en arrière** (le texte de Back-end, mot pour mot) :
  > En mode « roles », un serveur d'avant cette migration qui démarre pendant qu'un serveur plus récent tourne retire au jeu le droit de lire `texte_version`. Toutes les lectures de textes du serveur récent échouent alors (42501) : Répondre, Deviner, la révélation, Moi, l'entrée. Rien n'est écrit de faux. Remède : redémarrer tout serveur plus récent encore en service. En mode « repli », rien ne casse.
  - Je ne l'ai pas rejoué : il vient de la revue et de Back-end.
  - La garde au démarrage n'est pas construite, comme demandé. La puce 6.4 de `DECISIONS-TECHNIQUES.md` est à reprendre à l'intégration.
- **La version la plus tardive** (la phrase corrigée du huitième tour) :
  > La contre-épreuve « version la plus tardive » (`findLast`) est prise par un comportement du jeu : le rattrapage du planificateur. Il recalcule chaque jour la dernière révélation et les trois d'avant. Le mercredi à 4h05, il calcule donc la révélation du dimanche après deux corrections faites depuis, le lundi et le mardi. Il doit lire la version la plus ancienne des deux.
- **La correction de nuit** a maintenant un test. Il ne la distingue pas de celle de 20h, puisque la nuit la date civile et le jour de jeu coïncident.
- **Le ménage lit encore `texte` et `carte_accord`.** Back-end le relève hors de son brief ; je n'ai pas vérifié qu'un de ses codes s'en sert.
- **La migration de la lecture d'avant** garde son numéro 0013 dans le code (D-126 prévoit 0019, à confirmer). Le brief ne visait que celle des versions.
- **Le test instable « le joueur inscrit »** reste instable : je ne l'ai pas étudié, il n'est pas du lot.
- **Je n'ai rien vérifié avec de vraies personnes.** Je n'ai pas refait les contre-épreuves des tours précédents, sauf la cinquième de la revue, rejouée pour l'indépendance des tests.
- **Aucun point ne s'est révélé plus gros qu'annoncé.**
- **Le ménage de fin.** La base jetable est arrêtée et son dossier effacé. La copie est propre : seul le lien `jeu/node_modules` n'est pas suivi.
