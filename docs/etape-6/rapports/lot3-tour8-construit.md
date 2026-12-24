# Lot 3, huitième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

Copie du lot 3, branche `worktree-agent-a0d6cf56d761456b4`, partie de `f876566`. Huit commits, rien de poussé, rien de fusionné, aucun commit réécrit.

| Commit | Sujet |
|---|---|
| `ef293e8` | (1) La règle finale de Game design : la garde du retard à la relecture |
| `d564490` | (2) La voie (c) de Back-end : les versions datées d'un texte corrigé (migration 0014) |
| `78ed928` | (3) Le piège 1 : le retrait daté par le jour de jeu ; le commentaire de `heure.ts` ; le test du lundi 20h |
| `4add0af` | (4) Le contrôle à l'import : un `repondu` garde l'étiquette du texte servi |
| `0ab6e30` | (5) Les pièges 2 et 3 : une ligne par version ; tout calcul daté passe par `texteAu` |
| `a75e17c` | (6) La revue du septième tour : constat 2 en limite, remarques 2 et 3 |
| `bba1fc2` | (7) Les tests de Game design et de Back-end, avec leurs contre-épreuves |
| `05ff158` | (8) Deux commentaires de tests alignés sur les versions datées |

**Migration : oui.** Une seule, nouvelle : `0014-versions-des-textes.sql`. Son contenu est plus bas. Aucune migration existante n'est touchée.

## 1. La règle finale (commit 1)

La règle de Game design (avis 3, partie 5) est recopiée mot pour mot dans `jeu/src/regles/phrases.ts`, en tête du point 1 de `phraseDimanche`.

Ce que fait le code, à la relecture du dimanche :
- La route passe au moteur un second portrait : le même, sans la réponse en retard du joueur à ce dimanche (`relue.sansRetard`). Il est calculé en mémoire, à la relecture seulement, et seulement si la ligne gardée porte une tension du jour.
- La tension du jour est redite si elle est encore nette, hors du milieu exact, et du même côté de 1/2 dans les deux portraits.
- La précision de Back-end : si, sans la réponse, la tension n'était pas nette ou avait son centre exactement à 1/2, le côté n'est pas regardé.
- `reponse.en_retard` est lu pour les seules réponses du joueur, à la phrase. Aucune donnée nouvelle, aucun droit nouveau.
- Une tension que la phrase ne redit plus, mais encore nette, reste annoncée : les deux listes de la ligne ne changent pas.

## 2. La voie (c) : les versions datées (commit 2)

- **La table** `texte_version` (migration 0014). Chaque ligne est une version d'un texte ouvert qu'une correction a remplacée. Elle garde la ligne de `texte` entière, sauf le rôle et la date du retrait. Sa clé est (texte, jour de jeu du remplacement). Elle est effacée avec son texte. Lue par le jeu, le ménage et le propriétaire, elle n'est écrite que par le propriétaire, à l'import.
- **`carte.ts`** : une entrée « public », et la table dans `TABLES_SANS_JOUEUR`.
- **`roles.ts`** : SELECT pour le jeu et pour le ménage, les deux seuls modules qui lisent `texte`.
- **`textes.ts`** :
  - `TexteGarde.versions` est un champ requis, de la plus ancienne version à la plus récente.
  - Les fonctions de lecture la remplissent : `lireTexte`, `lireTextes`, `texteDuJour`, et aussi `textesDEntree`.
  - L'import range la version remplacée de tout texte ouvert qui change, quelle que soit la sorte de l'erratum. S'il y a deux corrections le même jour de jeu, la première version reste (`ON CONFLICT DO NOTHING`).
  - L'import ne compare que la version d'aujourd'hui.
- **`texteAu`** (`badges.ts`) choisit la version remplacée le plus tôt après le jour demandé. S'il n'y en a pas, il prend la version d'aujourd'hui. Il sort le texte des portraits si le retrait date du jour demandé ou d'avant.
- **Le tableau « Quels calculs lisent quelle étiquette »** est tenu :
  - la phrase du dimanche et Le Pas de Côté lisent par `texteAu`, avec le dimanche D ou le jour de la révélation (première lecture, figeage, rattrapage) ;
  - Moi, l'export, Deviner et la phrase du jour lisent la version d'aujourd'hui (`texteMoteur`).
  - Rien n'a changé dans ces quatre-là.

## 3. Le piège 1, et la précision de la règle 20 (commit 3)

Les trois conditions de la relecture de Back-end (point 2) sont tenues :
1. **L'import date le retrait et la version par `jourDeJeu`.** Avant, le retrait était daté par le jour civil. La version est datée par le jour de jeu depuis le commit 2.
2. **La révélation porte le jour de jeu qu'elle clôt.** `jourRevele(maintenant)` vaut le jour de jeu, moins un (`routes/revelation.ts`, l. 122 à 124). Du lundi 18h au mardi 18h, toute lecture et tout figeage donnent « lundi », quelle que soit l'heure d'ouverture. Le code n'a pas changé : c'était déjà le cas.
3. **Un calcul daté du jour D voit une correction dont le jour de jeu tombe au jour D ou avant.** Dans `texteAu`, une version remplacée après D est celle de D, et un retrait daté de D ou d'avant compte.

Le commentaire de `retraitPermis` (`jeu/src/regles/heure.ts`) suit maintenant la règle 20 :
- « la révélation de 18h », et non plus « préparée d'avance » ;
- le dimanche civil, de 0h à 24h ;
- une correction compte à partir de son jour de jeu.

Les deux tests demandés sont faits (partie 7, tests 1 et 2).

## 4. Le contrôle à l'import (commit 4)

- **La règle.** Sur un texte ouvert, une correction `repondu` garde la tension, le sens et le pôle de chaque raison, repérée par son identifiant.
- **Où.** Dans la boucle C30, juste après « champ hors de l'erratum ».
- **Le refus.** C30, avec un motif nouveau à la fin de la liste fermée (`controles-textes.ts`) : « étiquette changée par un repondu ».
- **Ce qui n'y entre pas.** Le côté d'une raison.

## 5. Les pièges 2 et 3 (commit 5)

- **Piège 2, une ligne par version.** La clé de la table le garantit. Un test sur deux corrections du même texte le montre (partie 7, test 3).
- **Piège 3.** Une phrase en tête de `badges.ts` et au point 5 de l'en-tête de `textes.ts` : tout calcul daté lit ses textes par `texteAu`, jamais par `texteMoteur`.
- **Le filtre de tension.** Le filtre SQL de `lireReponsesDatees` lit la tension d'aujourd'hui. Son commentaire dit pourquoi c'est juste : la tension d'un texte ouvert ne change jamais. L'étiquette ne change que le sens et les pôles, et un `repondu` garde l'étiquette.

## 6. La revue du septième tour (commits 2, 6 et 8)

- **Constat 2, en limite.** Le commentaire des quatre écritures (`badges.ts`) décrit le scénario, son effet (une redite le dimanche suivant) et ce qui le fermerait (un verrou sur la ligne dès sa lecture). Le texte est repris plus bas, dans les limites.
- **Remarque 2.** Le test d'Ivo s'appelle désormais ce qu'il fait : « deux premières lectures en même temps, de part et d'autre d'une réponse en retard ». Son commentaire et l'en-tête du fichier suivent.
- **Remarque 3.** Un test du milieu exact à la relecture est ajouté au socle (Odile, le cas que Game design nomme Nadia ; Odile pour ne pas prendre le rond N d'un membre muet).
- **La limite en tête de `badges.ts`** (second tour, constat 7) est **fermée** par la voie (c), pour l'étiquette comme pour `repondu`. L'en-tête le dit :
  - une correction de jour de jeu D ou d'avant est faite avant 18h le jour D, donc avant toute lecture de la révélation de D ;
  - une correction faite plus tard compte à partir du jour de jeu suivant ;
  - restent hors du jeu un changement de code mis en ligne et une base changée à la main ;
  - reste aussi un chemin de la version publique (partie « Limites »).
- **Commit 8.** Les commentaires des tests de Fanny et de Kim citaient encore « une correction d'étiquette entre le dimanche 18h et la relecture ». Ils disent maintenant que la réponse est effacée à la main.

## 7. Les tests, chacun avec sa contre-épreuve

Chaque contre-épreuve suit le même protocole : changer le code, lancer le test, restaurer le fichier par copie. Après chacune, le fichier restauré est identique à son état d'avant.

| # | Test (fichier) | Ce qu'il montre | Contre-épreuve : ce qui tombe |
|---|---|---|---|
| 1 | Tom (`versions-des-textes`) | Un retrait et une étiquette corrigés le lundi à 20h. Le même Pas de Côté le lundi soir dans trois cercles, sans la correction : un lu à 18h05, un ouvert à 21h, un figé par le planificateur le mardi à 4h05. Moi prend la correction tout de suite. Le retrait et les versions sont datés du mardi. | Retrait daté du jour civil : le cercle de 21h perd Le Pas de Côté. Version datée du jour civil : idem, par l'étiquette. |
| 2 | Raoul, Quentin (`versions-des-textes`) | Un retrait le samedi à 20h. La révélation du samedi ne le voit dans aucun cercle (18h05, 21h, planificateur le dimanche à 4h05). La phrase du dimanche le voit : « encore flou » au lieu d'une tension nette. | Retrait daté du jour civil : le cercle de 21h perd Le Pas de Côté. `<` au lieu de `<=` dans `texteAu` : la phrase annonce la tradition. |
| 3 | Ana, Bruno, Clara (`versions-des-textes`) | Deux étiquettes du même texte, le lundi à 10h puis le mardi à 10h. Le test vérifie les points suivants : deux lignes de version ; la phrase du dimanche, relue le lundi à 11h, est inchangée ; Moi prend la correction tout de suite (plus net) ; Le Pas de Côté du lundi la voit (Bruno, à 18h05) ; le rattrapage du mercredi à 4h05 lit la version du lundi, pas celle du mardi (Bruno, pas Clara), et n'écrit rien de neuf dans le cercle déjà lu ; un import relancé sans changement ne fait rien. | `texteAu` sans versions : la phrase relue change. `>=` au lieu de `>` : Le Pas de Côté du lundi manque. La version la plus tardive au lieu de la plus ancienne : la version lue au dimanche n'est plus la bonne (voir les limites). |
| 4 | Versions (`textes`, deux modes) | La version gardée est la ligne entière d'avant, lue par le jeu. Avant sa date, un calcul lit les pôles d'avant ; à partir de sa date, les pôles corrigés. Une ligne par version, la première d'un même jour de jeu. Un import relancé n'en ajoute pas. Le jeu lit la table sans pouvoir l'écrire. Un refus la laisse telle quelle. | `texteAu` sans versions, `>=` au lieu de `>` : le test de l'étiquette tombe. La dernière version gardée au lieu de la première (`DO UPDATE`) : le test des versions tombe. |
| 5 | Contrôle `repondu` (`textes`, deux modes) | Refusés : un pôle changé, le sens changé, la tension changée. Un `repondu` est aussi refusé un dimanche. Acceptée, déjà testée avant : une ligne seule changée. | Sans la tension, sans le sens, sans les pôles dans l'étiquette comparée : chaque refus tombe à son tour (l. 195, 205, 208). |
| 6 | Théo (`phrase-semaine`) | À 18h05, la liberté, de peu. La réponse en retard la fait passer à la sécurité. Relue à 21h, la phrase prend la forme 2. La tension reste annoncée, et le dimanche suivant ne la redit pas. | Sans la garde : Théo et Pia tombent (la relecture dit « la sécurité »). |
| 7 | Pia (`phrase-semaine`) | Le prix : la première lecture vient après la réponse en retard ; relue, la phrase se tait. | Sans la garde : tombe. |
| 8 | Hugo (`phrase-semaine`) | La précision de Back-end : sans la réponse en retard, la tension n'était pas nette ; relue, elle est redite. | Sans la précision : tombe. La garde sur toute réponse en retard : Hugo et Ugo tombent. |
| 9 | Ugo (`phrase-semaine`) | Une réponse en retard sur une autre tension ne fait rien taire. | La garde sur toute réponse en retard : tombe. |
| 10 | Odile (`phrase-semaine`) | La réponse en retard met le centre exactement à 1/2. Relue, la phrase prend la forme 2. La tension reste annoncée, et le dimanche suivant ne la redit pas. | La relecture sans `pasAuMilieu` : tombe. |

Les tests à ajouter selon Back-end (second avis, Limites) sont tous faits :
- l'étiquette corrigée le lundi à 10h (test 3) ;
- deux corrections du même texte (tests 3 et 4) ;
- une correction à 20h, comptée à partir du lendemain (test 1) ;
- le rattrapage qui n'écrit rien de neuf (test 3) ;
- l'import relancé (tests 3 et 4) ;
- le contrôle `repondu` (test 5) ;
- une correction refusée le dimanche : elle existait pour l'étiquette, elle est ajoutée pour `repondu` (test 5).

Ceux de Game design (avis 3, Limites) sont faits aussi, sauf celui de l'option A, qui n'est pas retenue.

## Migration : oui

Fichier `jeu/src/base/migrations/0014-versions-des-textes.sql`. **Le numéro 0014 est celui de la copie du lot 3. Il sera renuméroté à l'intégration** : Back-end propose 0019 pour cette table, et 0018 pour la lecture d'avant du lot 3 (ma 0013).

Le numéro 0014 est cité aux endroits suivants, à changer avec lui :
- le nom du fichier et sa première ligne ;
- `jeu/src/base/carte.ts`, commentaire de `texte_version` ;
- `jeu/src/base/roles.ts`, commentaire du droit du jeu ;
- `jeu/src/serveur/textes.ts`, en-tête point 5 et commentaire de `VersionRemplacee` ;
- `jeu/src/serveur/badges.ts`, en-tête « tel qu'il était » et commentaire des quatre écritures ;
- `jeu/tests/socle/versions-des-textes.test.ts`, en-tête.

Son contenu :

```sql
-- Migration 0014 : les versions remplacées d'un texte ouvert (règle 20 ; règle 18 ; Back-end, 24 décembre 2026, second
-- avis sur les corrections du lundi, voie (c), retenue par délégation ; lot 3, huitième tour). Numéro pris dans la copie
-- du lot 3 : à l'intégration, elle prend le premier numéro libre.
--
-- Un erratum sur un texte déjà ouvert (règle 20) remplace sa ligne de `texte` sur place. Jusqu'ici, la version remplacée
-- ne se gardait nulle part : un calcul refait après une correction d'étiquette lisait l'étiquette corrigée, même pour
-- un jour d'avant la correction (la phrase du dimanche relue le lundi matin, le rattrapage des Pas de Côté par le
-- planificateur). L'import range désormais ici la version qu'il remplace, et un calcul daté du jour de jeu J lit le
-- texte tel qu'il était ce jour-là : la version remplacée le plus tôt après J, sinon celle d'aujourd'hui
-- (src/serveur/badges.ts, `texteAu`).
--
-- Une ligne par version remplacée, jamais une seule colonne « avant » : un texte peut être corrigé deux fois. La ligne
-- de `texte` telle qu'elle était, sauf son rôle (un texte ouvert n'en change pas) et la date de son retrait des
-- portraits (elle reste sur `texte`, datée elle aussi). `remplacee_le` : le jour de jeu de l'import qui l'a remplacée,
-- qui porte le nom du jour où il finit (une correction faite un lundi à 20h compte à partir du mardi). Deux corrections
-- le même jour de jeu : la première version remplacée reste ; celle d'entre les deux n'a été la version d'aucun jour de
-- jeu fini.
--
-- Des données publiques de l'Assemblée, aucune donnée de joueur, comme `texte`. Lue par le jeu et le ménage, écrite par
-- le propriétaire seul, à l'import. Gardée tant que le texte l'est : effacée avec lui (un texte ouvert ne quitte jamais
-- le lot, C30). L'ancien code ne la lit ni ne l'écrit : une correction qu'il importerait ne garderait pas sa version.
CREATE TABLE texte_version (
  texte_id text NOT NULL REFERENCES texte (id) ON DELETE CASCADE,
  remplacee_le date NOT NULL,
  tension text NOT NULL CHECK (tension IN ('S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L')),
  sens smallint NOT NULL CHECK (sens IN (0, 1)),
  contenu jsonb NOT NULL CHECK (jsonb_typeof(contenu) = 'object'),
  empreinte text NOT NULL CHECK (empreinte ~ '^[0-9a-f]{64}$'),
  erratum jsonb CHECK (erratum IS NULL OR jsonb_typeof(erratum) = 'object'),
  PRIMARY KEY (texte_id, remplacee_le)
);

ALTER TABLE texte_version ENABLE ROW LEVEL SECURITY;
ALTER TABLE texte_version FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE texte_version FROM PUBLIC;
CREATE POLICY texte_version_lecture ON texte_version FOR SELECT USING (module_courant() IN ('jeu', 'menage', 'proprietaire'));
CREATE POLICY texte_version_proprietaire ON texte_version FOR ALL USING (module_courant() = 'proprietaire')
  WITH CHECK (module_courant() = 'proprietaire');
```

Le cloisonnement est vérifié par les tests existants, sans changement de leur code :
- `droits.test.ts` compare les droits à `roles.ts`, et la sécurité par ligne à la carte ;
- `cloisonnement.test.ts` passe ;
- seul `carte.test.ts` ajoute la table à sa liste des tables publiques, comme `texte`.

## Fichiers partagés et documents

- Aucun fichier partagé n'est touché : `routes/index.ts`, `routes.ts`, `CONTRAT.md`, `DECISIONS-TECHNIQUES.md` et `harnais.ts` sont intacts.
- Ni `style.css`, ni `composants.js`, ni `docs/` ne sont touchés.
- **À faire par l'orchestrateur, si vous le voulez.** `CONTRAT.md` (l. 586, « Un texte corrigé ») reste vrai, mais il ne dit pas la date. Phrase proposée : « Une correction compte à partir du jour de jeu de son import ; un calcul daté lit le texte tel qu'il était ce jour-là (`texte_version`). »
- **`jeu/src/base/LISEZMOI.md`** n'a de ligne ni pour 0013 ni pour 0014. Je ne l'ai pas touché.

## Vérifications de fin, sur `05ff158`

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | OK et OK |
| Contrôle, sortie lue dans un fichier | 0, « Contrôle : OK » |
| Construction | 0, 180 sur 180 |
| Tests des règles (comparaison à l'essai comprise) | 106 sur 106 |
| Tests de l'interface | 42 sur 42 |
| Socle entier | 789 sur 789, en 165 secondes (779 au tour 7, plus 10 nouveaux) |
| Navigateur, en deux parts de dix fichiers | 174 + 165 = 339 sur 339, à la première passe (le test instable « le joueur inscrit » est passé) |

## Ce que je n'ai pas pu vérifier, et les limites

- **Le constat 2** est écrit, pas fermé. Une tension annoncée cesse d'être nette, une relecture A prépare son retrait, la tension redevient nette, une relecture B la redit, puis l'écriture de A la retire. La ligne ne la porte plus, et elle est redite le dimanche suivant. Le fermer demanderait un verrou sur la ligne dès sa lecture. Depuis ce tour, aucun chemin du jeu ne fait perdre sa netteté à une tension du portrait du dimanche après sa première lecture : une réponse en retard ne fait qu'ajouter du poids, et une correction qui compte pour ce dimanche est faite avant 18h. Restent un changement de code mis en ligne entre deux lectures, et une base changée à la main. Même chose pour la remarque 1 (Olga) et pour le « cas rare » de Fanny : les tests gardent le chemin du code, en effaçant une réponse à la main.
- **La contre-épreuve « version la plus tardive »** n'est prise que par l'assertion directe sur `texteAu`, pas par un comportement du jeu. Il faudrait relire la phrase d'un dimanche après deux corrections faites depuis, ce que le jeu ne permet pas : la relecture s'arrête le lundi à 18h, et la seconde correction ne vient qu'après.
- **Une correction faite la nuit** (par exemple le mardi à 2h, avant le figeage de 4h) suit le même chemin que celle de 20h : elle tombe dans le jour de jeu du mardi. Elle n'a pas de test à elle.
- **Le chemin de la version publique**, relevé par Game design, n'est pas traité, comme demandé (point 5 de Back-end). Un joueur qui rejoint un second cercle répond à de nouveaux textes d'entrée (règle 15). Ces réponses entrent dans un calcul refait plus tard, et la garde du retard ne les voit pas. Pendant l'essai, un seul trio sert à tous. C'est écrit en tête de `badges.ts`.
- **Moi et la phrase peuvent différer quelques heures** (piège 4) : Moi prend une correction tout de suite, la phrase relue garde la version du dimanche jusqu'au lundi 18h. C'est écrit en tête de `badges.ts`, et le test 3 le montre.
- **Un retour à un code d'avant (c)** (piège 5) : ce code n'écrit pas de version, et une correction importée par lui perd sa date. Rien n'est construit pour ce cas ; c'est écrit dans la migration.
- **Les tests du contrôle `repondu` sur le sens et la tension** ont dû contourner deux autres contrôles du lot inventé, qui refusaient avant C30 :
  - pour le sens, les côtés de deux raisons sont échangés (C13), et le texte S suivant, pas encore ouvert, est inversé aussi (C23) ;
  - pour la tension, le test porte sur un texte d'entrée, que C23 ne compte pas.
  - Le contrôle lui-même n'en dépend pas.
- **L'Historique** n'est pas construit, comme demandé. La table garde déjà la version lue ; ce que l'Historique montrera reste à décider par UX et Contenu.
- **Je n'ai rien vérifié avec de vraies personnes**, et je n'ai pas refait les contre-épreuves des tours précédents.
- **Aucun point ne s'est révélé plus gros qu'annoncé.** La voie (c) a pris une migration, cinq fichiers de code et un fichier de tests nouveau, comme Back-end l'estimait.
