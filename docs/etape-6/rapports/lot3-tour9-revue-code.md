<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 3, neuvième tour : la revue de code

Le rapport est aussi écrit dans `(scratchpad de la session) rev52/rapport.md`.

## Verdict

**OK avec corrections.** Le tour fait ce qu'il dit, point par point, et rien n'y est à reprendre. Les corrections sont à faire à l'intégration : un conflit de fusion certain, deux textes à mettre à jour, et un test qui manque sur la garde du retard.

Sauf mention contraire, tout ce qui suit est vérifié par moi, sur `958c377`.

## Les vérifications

Toutes au premier plan, dans la copie de sonde, avec la base jetable du port 55052.

| Vérification | Résultat | Le rapport disait |
|---|---|---|
| Typage, deux configurations | 0 et 0 | OK et OK |
| Contrôle (fichier lu), dans la sonde | 0, « Contrôle : OK » ; l'historique git n'y est pas lu | — |
| Contrôle (fichier lu), dans la copie relue, historique compris | 0, « Contrôle : OK » ; copie inchangée, toujours sur `958c377` | 0, OK |
| Construction | 0, 180 sur 180 | 180 sur 180 |
| Tests de l'interface | 42 sur 42 | 42 sur 42 |
| Tests des règles | 107 sur 107 | 107 sur 107 |
| Socle entier | 793 sur 793, en 189 secondes | 793 sur 793 |
| Navigateur, première part de dix fichiers | 174 sur 174, à la première passe | 173 puis 174 |
| Navigateur, seconde part de dix fichiers | 165 sur 165 | 165 sur 165 |
| Chaque test des versions lancé seul | 6 sur 6, un par un | « chaque test passe seul » |
| Le code hors commentaires | identique à `05ff158` dans `carte.ts`, `badges.ts`, `textes.ts` ; une ligne retirée dans `roles.ts` | « aucun code ne change, sauf un droit » |
| Le commentaire coupé de `badges.ts` | texte identique mot pour mot, hors le nom de la migration | « vérifié identique » |
| Le texte de Back-end dans la migration | identique à l'avis, à la majuscule du premier mot près (il suit deux points) | « mot pour mot » |
| Les droits en base, mode « roles » | `SELECT` pour le jeu, rien d'autre ; ménage, comptes, envoi, mesures : 42501 | le jeu lit, le ménage n'a plus rien |
| Les règles en base, deux modes | lecture : `jeu`, `proprietaire` ; écriture : `proprietaire` seul ; cloisonnement forcé | idem |
| Les migrations, sur le tour | seul `0014-versions-des-textes.sql` change | idem |
| Les bases de test | aucune ne reste après les tests | — |

## Les contre-épreuves

Après chacune, le fichier est rendu par copie et vérifié avec `cmp`. À la fin, la sonde entière est identique à la copie relue.

**Celles du rapport, refaites : toutes prises, comme il le dit.**

| N° | Ce que j'ai cassé | Ce qui tombe |
|---|---|---|
| 1 | Le droit du ménage rendu dans `roles.ts` | Le test des versions de `textes.test.ts`, mode « roles » seul. `droits.test.ts` passe. |
| 2 | La règle de lecture rendue au ménage dans la migration | Le même test, mode « repli » seul |
| 3 | Sans la moitié « exactement à 1/2 » | Vera (socle) et le test de la garde (règles), eux seuls |
| 4 | La garde retirée | Théo, Pia (socle) et le test de la garde (règles) |
| 5 | Sans la moitié « pas nette » | Hugo (socle) et le test de la garde (règles) |
| 6 | `findLast` au lieu de `find` | Marc, et le test des deux étiquettes |
| 7 | Le texte d'aujourd'hui, sans les versions | Tom, Tim, les deux étiquettes, Marc, Sophie. Raoul passe. |
| 8 | `DO UPDATE` au lieu de `DO NOTHING` | Sophie (« encore flou »), et le test des versions de `textes.test.ts`, deux modes |
| 9 | La version datée du jour civil | Tom seul. Plus de ricochet sur les deux étiquettes. Tim passe, comme le rapport le dit. |
| 10 | La correction datée de la veille de son jour de jeu | Les six tests des versions |

Dans les règles pures, les contre-épreuves 3, 4 et 5 ne font tomber que le nouveau test : 106 autres passent.

**Les miennes.**

| N° | Ce que j'ai cassé | Ce qui tombe |
|---|---|---|
| A | La lecture des versions donnée aussi à l'envoi et aux mesures, dans `roles.ts` et dans la règle de la migration | **Rien** : `textes`, `droits`, `cloisonnement`, `carte`, `versions-des-textes`, 78 sur 78 (remarque 1) |
| B | La garde prend n'importe quelle réponse en retard, pas celle du dimanche (`badges.ts`, l. 293, sans `x.jour === dimanche`) | **Rien** : `phrase-semaine`, `badges`, `revelation`, 68 sur 68. Ma sonde « Wil » la prend (constat 4). |
| B bis | Le second portrait retire toutes les réponses en retard, pas la seule du dimanche (l. 300) | **Rien** dans les mêmes fichiers. Ma sonde « Wil » ne la prend pas non plus : il faudrait un joueur avec deux réponses en retard. |
| C | Une correction faite avant 4h du matin datée de la veille | Tim, et lui seul (remarque 2) |

## Les points de la revue précédente

| Point | État | Preuve |
|---|---|---|
| Constat 1, le retour en arrière | **Fait en partie**, comme Back-end l'a voulu pour ce lot | Le texte est dans la migration et dans les limites du rapport. Il n'est pas dans `DECISIONS-TECHNIQUES.md` 6.4, dont la troisième puce dit toujours « au pire, un appel du nouveau échoue ». La note de mise en ligne et la garde au démarrage restent à faire (constat 2). |
| Constat 2, la moitié « exactement à 1/2 » | **Fait** | Vera ; contre-épreuve 3 |
| Constat 3, la version la plus ancienne | **Fait** | Marc ; contre-épreuve 6 ; la phrase des limites est corrigée |
| Constat 4, les numéros | **Fait**, pour la migration des versions | En-tête et commentaires sans numéro. Plus aucun « 0014 » dans `src`, `tests`, `outils`. La lecture d'avant garde « 0013 » dans des commentaires ; le rapport le dit (constat 3). |
| Remarque 1, le droit du ménage | **Fait**, dans les deux modes | Contre-épreuves 1 et 2 ; les droits et les règles lus en base |
| Remarque 3, la garde sans base | **Fait** | Quatre cas dans `journees.test.ts` ; contre-épreuves 3, 4, 5 |
| Remarque 4, la première version en jeu | **Fait** | Sophie ; contre-épreuve 8 |
| Remarque 5, la correction de nuit | **Fait** | Tim ; contre-épreuves 10 et C |
| Remarque 7, la longue ligne | **Fait** | Texte identique. Deux lignes longues nouvelles dans des en-têtes de tests (remarque 4). |
| Remarque 8, des tests indépendants | **Fait** | Chaque test passe seul ; contre-épreuve 9 sans ricochet |

**La migration des versions.**
- Le ménage ne lit plus, dans les deux modes. En mode « roles », je l'ai lu en base et joué (42501). En mode « repli », je l'ai lu dans la règle en base, et je le tiens du test du tour, que la contre-épreuve 2 fait tomber : ma propre sonde n'avait aucune ligne à lire.
- Rien d'autre n'a changé : la table, ses contraintes, sa clé, la règle du propriétaire et le cloisonnement forcé sont ceux de `05ff158`.
- Le texte du retour en arrière est celui de Back-end.

**Le test instable « le joueur inscrit ».** Chez moi, il est passé à la première passe. Aucun fichier qu'il lit n'a changé sur le tour : `public/`, `tests/navigateur/`, `src/contrat.ts`, `pages.ts`, `porte-web.ts`, diff vide. Il joue contre un serveur simulé, sans base. Je confirme donc qu'il n'est pas lié au tour. Je n'ai pas cherché sa cause.

## Les constats

**1. La fusion du lot 3 avec `main` ou avec le lot 7 serveur échoue sur `carte.ts`. À traiter à l'intégration.**
- Fichier : `jeu/src/base/carte.ts`, la liste `TABLES_SANS_JOUEUR`.
- Le lot 3 y ajoute `texte_version` sur la première ligne. La coupure, déjà sur `origin/main`, et le lot 7 ajoutent `coupure` sur la ligne suivante. Deux lignes voisines : git ne les fusionne pas seul.
- Preuve : une fusion à trois du seul fichier, sur des copies hors dépôt (`git merge-file -p`), contre `origin/main` puis contre le lot 7 (`38fd516`). Un conflit chaque fois, à cet endroit. `roles.ts` fusionne sans conflit dans les deux cas.
- L'origine est le huitième tour, pas celui-ci. Le rapport dit « aucun fichier partagé touché » : c'est vrai des cinq fichiers qu'il nomme, mais `carte.ts` et `roles.ts` sont aussi modifiés par le lot 7 et par `main`.
- Correction : à la fusion, garder les deux noms, `texte_version` et `coupure`.

**2. Le texte de Back-end manque encore à deux des trois endroits qu'il nomme. À traiter à l'intégration.**
- `jeu/DECISIONS-TECHNIQUES.md`, 6.4, troisième puce : « au pire, un appel du nouveau échoue sur ces tables ». Pour la table des versions, c'est toute lecture de texte qui échoue. Le fichier est partagé : le tour ne l'a pas touché, à raison.
- La note de mise en ligne : la table nouvelle, son signe (« aucun texte ne s'affiche ») et la ligne de contrôle. C'est un texte pour le porteur : il repasse par le circuit.
- La garde au démarrage n'est pas construite. Back-end la demande avant tout passage au mode « roles ». Rien ne la porte aujourd'hui, sauf son avis et le rapport.
- Correction : inscrire ces trois suites là où l'intégration les lira. Je tiens du seul avis de Back-end que le serveur en ligne tourne en mode « repli », où rien ne casse.

**3. Deux migrations portent le numéro 0013, et des commentaires disent « migration 0013 » pour la lecture d'avant. À traiter à l'intégration.**
- `origin/main` a `0013-coupure.sql` ; le lot 3 a `0013-lecture-d-avant.sql`. Le lot 7 porte 0014 à 0018, comme prévu.
- Le serveur refuse de démarrer avec deux fichiers du même numéro (« numérotation trouée ou en double », `migrations.ts`). L'oubli ne peut donc pas passer en silence.
- Les commentaires : `emporter.ts` l. 296, `badges.ts` l. 59 et l. 283, `reglages.test.ts` l. 216, et celui de `roles.ts` sur `nettes_avant`. Après la fusion, « 0013 » désignera la coupure, que `roles.ts` du lot 7 nomme aussi ainsi.
- L'empreinte d'une migration couvre ses commentaires. L'en-tête de la migration des versions, qui dit « à confirmer », doit donc être fixé avant qu'elle soit jouée sur une vraie base : après, le fichier ne peut plus changer.
- Correction : renommer les deux fichiers du lot 3 en 0019 et 0020, ou selon l'ordre d'entrée ; fixer l'en-tête ; nommer la lecture d'avant sans numéro, comme le tour l'a fait pour les versions.

**4. Rien ne tient que la garde ne regarde que la réponse en retard du dimanche. Mineur ; le code est juste.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 293.
- Preuve : la contre-épreuve B. Sans `x.jour === dimanche`, aucun test ne tombe.
- Ce que le jeu ferait alors (ma sonde « Wil ») : une réponse en retard d'une semaine plus ancienne, et aucune ce dimanche. À 18h05, « la sécurité ». Relue à 21h, la phrase passe à « Cette semaine, … », alors que rien n'a changé. Avec le code du tour, elle redit « la sécurité ».
- L'origine est le huitième tour. Le neuvième a ajouté des tests sur la garde sans voir ce cas.
- Correction : ajouter ce cas à `phrase-semaine.test.ts`. Les réponses de Théo, plus une sécurité au rang 43 donnée à l'heure, et la réponse du rang 19 marquée en retard.

## Les remarques

1. **« Lue par le jeu seul » n'est tenu que contre le ménage.** La contre-épreuve A donne la lecture à l'envoi et aux mesures sans qu'un test tombe. C'est le dessin général : `droits.test.ts` compare la base à la liste, pas la liste à une intention. Les données sont publiques. À Back-end de dire s'il veut un test « seul le jeu lit ».
2. **Le test de Tim vaut plus que le rapport ne le dit.** Le rapport écrit qu'aucune erreur propre à la nuit ne se distingue. La contre-épreuve C en est une, et Tim seul la prend.
3. **Le test de Sophie ne distingue pas « Moi lit la seconde correction ».** Sa réponse pèse autant sous la première correction que sous la seconde. C'est sans conséquence : Moi lit la ligne de `texte`, et la version d'entre les deux n'est gardée nulle part.
4. **Deux lignes de commentaire longues, nouvelles** : `versions-des-textes.test.ts`, l. 25 (138 signes), et `phrase-semaine.test.ts`, l. 19 (124 signes).
5. **La branche `lot-barre` part du huitième commit du tour** (`957cca5`). Il lui manque le neuvième, qui n'ajoute que le test de Tim. Sa migration des versions est celle de `958c377`. Aucun conflit à prévoir de ce côté.
6. **Le `main` local de ce dépôt est ancien** : `4fdb37e`, du 16 octobre, avec cinq migrations. `origin/main` en a treize. Voir la première limite.
7. **Vérifié et juste dans le rapport** : les neuf fichiers du tour ; rien dans `docs/`, `public/`, `CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, les routes ni le harnais ; les numéros de D-126 (0018 l'alerte, 0019 la lecture d'avant, 0020 les versions, « à confirmer »).

## Migration : oui

- **Fichier** : `jeu/src/base/migrations/0014-versions-des-textes.sql`, modifié ce tour : la règle de lecture sans le ménage, l'en-tête, la phrase des lecteurs, le paragraphe du retour en arrière.
- **Aucune autre migration ne change sur le tour.**
- **Elle n'a été jouée sur aucune base en ligne** : la branche d'où Scalingo installe s'arrête à `0013-coupure.sql`. La modifier sur place reste donc permis.
- **Son numéro** se fixe à l'intégration (constat 3).

## Limites

- **La base `4fdb37e` de mon brief ne donne pas ce qu'il attend.** Depuis elle, le diff des migrations ajoute neuf fichiers, de 0006 à 0014 : c'est le `main` local, ancien. J'ai donc comparé à la vraie base commune avec `origin/main`, `66ee7e6`. Depuis elle, le lot 3 ajoute deux fichiers, la lecture d'avant et les versions. Les migrations 0001 à 0012 sont identiques à celles de `origin/main`. La 0013 n'est pas la même des deux côtés (constat 3).
- **`origin/main` a bougé pendant ma revue**, de `31050b5` à `ef0bfc1`. Je n'ai rien récupéré moi-même. Mes comparaisons valent pour `ef0bfc1` et pour le lot 7 à `38fd516`.
- **Le conflit du constat 1 est prouvé sur le fichier seul**, hors dépôt. Je n'ai fait aucune fusion de branches, comme demandé. Je n'ai pas cherché d'autres conflits dans les fichiers du lot 3 que ce tour ne touche pas.
- **Le mode « repli » du ménage** : vu dans la règle en base, et tenu du test du tour. Ma sonde directe n'avait aucune ligne dans la table.
- **Le retour en arrière n'est pas rejoué.** Je le tiens de la revue du huitième tour et de l'avis de Back-end. Le mode du serveur en ligne aussi.
- **La contre-épreuve B bis** n'est pas montrée en jeu : je n'ai pas construit le joueur à deux réponses en retard.
- **Le navigateur n'a tourné qu'une fois.** Je ne dis rien de la fréquence du test instable.
- **Lectures.** Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni les documents de produit. J'ai lu la ligne de D-126 sur les numéros, les trois rapports nommés, la puce 6.4 et le code du tour. Aucune recherche sous `jeu/textes/` ni dans `docs/` en entier. Le contrôle lit le lot rangé sous `a-ne-pas-ouvrir` ; je n'ai ouvert aucun de ces fichiers.
- **Le `node_modules` de la copie relue a servi par le lien.** Je n'ai pas vérifié qu'aucun cache n'y a été écrit.
- **Rien n'est testé avec de vraies personnes.**
- **Le ménage est fait.** La base est arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés. La copie relue est inchangée. Rien n'est commité, fusionné ni poussé. Aucun processus n'a tourné en arrière-plan.
- **Mes sorties de travail** sont dans `(scratchpad de la session) rev52/`. Le test « Wil » y est gardé : `(scratchpad de la session) rev52/wil.txt`.
