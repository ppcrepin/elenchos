<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 3, première partie : la revue de code

Tête relue : `11e8f21`, dans la copie de sonde `(copie de sonde de la revue)`. Les diffs ont été lus dans `(copie de l’intégration 3)`, sans rien y écrire.

## Verdict : OK avec corrections

Aucun constat ne bloque. Aucun comportement d'un côté n'est perdu dans les quatre fusions. Les corrections sont deux remarques sur des tests (1 et 2) et un point à vérifier avant le premier essai de l'alerte en ligne (partie à part, plus bas).

## Constats qui bloquent

Aucun.

## Remarques

**1. Le dernier cran du serrage du dimanche n'est plus joué par aucun test.**
- Fichier : `jeu/tests/navigateur/dimanche-soir.test.ts`, l. 302 à 305 (raccord `11e8f21`).
- Ce n'est pas un test affaibli sur ce qu'il visait : l'attendu reste exact (`{ grands: 0, petits: 10, nommes: 0, titre: 'ttl' }`), et « se 375 × 667 : sans-faute-dix » tient toujours que rien ne défile.
- Ce qui se perd : `tenirSansDefiler` (`public/ecrans/revelation.js`, vers l. 560 à 580) a trois crans. Le troisième, « plus de visages », n'était couvert que par cette ligne. Plus aucune ligne de `FORMES` ne l'atteint.
- Cas concret : une retouche qui casserait le retrait des visages passerait toute la série.
- Correction proposée : ajouter une ligne à `FORMES` qui force ce cran (une taille plus petite que l'iPhone SE, ou dix pseudos plus longs), avec l'attendu `petits: 0, titre: 'ttl'`.
- À part, déjà dit par l'intégrateur : cette forme nouvelle à l'écran n'a été vue ni par UX ni par la Direction artistique.

**2. L'aide qui retire les colonnes inconnues ne lit qu'une seule forme d'`ALTER TABLE`.**
- Fichier : `jeu/tests/socle/quitter.test.ts`, vers l. 665 à 686 (raccord `99a0482`).
- Elle est juste pour ce qui existe : la seule colonne ajoutée après 0013 est `portrait_dimanche.nettes_avant` (`0019-lecture-d-avant.sql`, l. 20), sur une ligne, et elle est retirée du droit par colonne.
- Elle ne cache pas un vrai défaut : elle ne touche que les droits attendus d'un serveur plus ancien. Si elle manque une colonne, la suite tombe en 42703, bruyamment.
- Sa limite : l'expression `^ALTER TABLE (\w+) ADD COLUMN (\w+)` ne voit ni `ADD COLUMN IF NOT EXISTS` (elle prendrait « IF » pour la colonne), ni une seconde colonne dans la même instruction, ni une instruction écrite sur deux lignes.
- Correction proposée : une phrase de commentaire qui dit cette limite, ou une expression qui accepte `IF NOT EXISTS`. Rien d'urgent.

**3. `deviner.ts`, l'ordre du verrou : juste, mais je n'ai pas trouvé de test qui le tienne.**
- Fichier : `jeu/src/serveur/routes/deviner.ts`, l. 748 à 761.
- L'ordre retenu est le bon : l'appartenance, le verrou du cercle, `figerLesEveils`, la lecture, puis `ouvrir`. Tout est dans la transaction de `geste`. Rien n'est oublié : la seconde vérification d'appartenance après `lireJournee` est gardée.
- La boucle bloquée avec « Quitter » : je n'en trouve pas.
  - « Quitter » prend le verrou du cercle, celui du joueur, les manches du jour, puis écrit les lignes de `journee_cercle` de ce seul cercle (`quitter.ts`, l. 95 à 99 ; `eveil.ts`, l. 235 à 241).
  - L'ouverture d'une manche tient le verrou de son cercle X, puis écrit les lignes du jour de tous les cercles du joueur, X et Y (`eveil.ts`, l. 223 à 228). Elle peut donc attendre un départ en cours dans Y. Mais ce départ n'attend jamais rien que l'ouverture tienne : ni le verrou de X, ni une manche de X.
  - « Tout effacer » prend tous les verrous des cercles avant d'écrire (`reglages.ts`, l. 205 à 212). La révélation aussi (`revelation.ts`, l. 915 et 916).
  - Avec l'ordre inverse (l'éveil avant le verrou), la boucle existait bien : l'intégrateur a raison.
- Ce qui manque : je n'ai pas cherché dans toute la suite un test qui joue l'ouverture d'une manche contre un départ après 18h11. Si aucun ne le fait, seul le commentaire protège cet ordre.
- Correction proposée : un test de concurrence dans `quitter.test.ts`, à côté de ceux qui existent déjà (vers l. 869 et 2397).

**4. Une faiblesse ancienne, que le raccord ne change pas.**
- Fichier : `jeu/tests/navigateur/entree.test.ts`, vers l. 1254 à 1257 (« sa carte ne revient pas »).
- Le test vérifie `entree_avis` tout de suite après le toucher. Une carte qui arriverait un instant plus tard ne serait pas vue. C'était déjà le cas avant, avec `entree_texte`.
- Correction proposée : attendre une courte pause, ou compter les `GET /api/accord`, avant de vérifier l'écran.

**5. Le contrôle, dans la copie de sonde, ne lit pas l'historique git.**
- La sortie dit : « Historique git non lu (git absent) ». La recherche de secrets dans l'historique n'est donc prouvée que par la série de l'intégrateur.

## Ce que j'ai relu, et ce que j'y ai trouvé

### Les résolutions de conflit

- **`routes/deviner.ts`** : voir la remarque 3. Les deux comportements sont là.
- **`routes.ts`, `routes/index.ts`** : le côté de `main` est le bon. Le côté du lot 7 rangeait encore `POST /api/cercle/titres` et `POST /api/proche` dans le module `moi`, un état d'avant le lot 0. Rien du lot 7 n'est perdu : `creerQuitter` reçoit `avantDepart` (`routes.ts`, l. 77), et l'état lit `quitter.premierCercle` (l. 86).
- **`routes/quitter.ts`** : la version du lot 7, entière.
- **`emporter.ts`** : les phrases des deux côtés, sans doublon.
- **`carte.ts`** : `texte_version` et `coupure` sont tous deux dans `TABLES_SANS_JOUEUR`.
- **`public/app.js`** : les deux imports ; dans `rendre`, `ajusterApresLeDessin` puis le code du lot A. L'ordre est sans effet croisé : le serrage ne touche que les titres, le lot A lit l'écran et la feuille.
- **`public/composants.js`, `avis`** : la garde `typeof s === 'string'` est nécessaire et juste. Un nœud ne peut pas être un état du système.
- **`public/ecrans/repondre.js`** : `infosNommees` est gardé aux trois endroits. `rendreLeBoutonDuMessage` est toujours appelé (`app.js`, l. 729). Dans la forme du lot A, le bouton reste dessiné quand l'accord est « à demander », touché ou non : le retour du bouton voulu par `main` est donc tenu.
- **`public/ecrans/entree.js`** : `oublierLeDefi` remet les quatre champs des deux côtés. Pour `accord_requis`, la garde du lot A contient tout ce que faisait `main`. `etapeChangee` couvre les trois mêmes codes que la ligne du lot A qu'elle remplace (l. 294 à 296).

### Les raccords

- **`1361c34`**, les sondes de l'intégration 1 après `versLAvis`. J'en ai lu onze (les deux « réponse tardive », la fenêtre du trousseau, l'écriture lente, les gardes des chargements, K et N, la garde de l'avis, « Effacer mes réponses »). Chacune garde sa course : la demande de Thomas part de « Ton avis ? », comme dans le produit, puis le lien de Léa arrive, et les assertions se font sur l'écran du texte de Léa. Cet écran dessine bien l'avis (`entree.js`, l. 638) : une assertion d'absence y prouve encore quelque chose. Pour K et N, l'attente de 650 ms vient avant la reprise de la course, elle ne la change pas.
- **Les cinq « pas de bloc »** prouvent quelque chose : chacune compte d'abord la carte du soir (une), puis `.soiree .soiree-message` (aucun). Ce sélecteur est celui que le code pose (`repondre.js`, l. 460 et 481) et que les assertions positives du même fichier lisent (`phrases`, `brut`).
- **`99a0482`** : voir la remarque 2. `moiLeDimanche` rend l'horloge dans un `finally`.
- **`11e8f21`** : voir la remarque 1. Les phrases du serveur muet sont comparées entières.
- **`0d507a8`** : « Quitter » est servie et gardée.
  - La session : sans jeton, `non_connecte` (`quitter.test.ts`, l. 179) ; un joueur provisoire, `introuvable`, et rien ne bouge (l. 185 à 187).
  - La coupure : jouée dans `coupure.test.ts` (l. 586), et le garde est commun à toutes les routes (`serveur.ts`, l. 432).
  - La carte d'accord : je n'ai pas trouvé de test de « Quitter » avec une carte en attente. Je n'ai pas vérifié si la garde commune la couvre (voir Limites).
- **`45d0717`, `8f963c9`, `cab7690`** : `estCoupe: () => false` dans des tests ; tsc le confirme.
- **`277f73a`, `941f85c`** : des textes seulement ; non relus sur le fond (Cohérence).

## L'outil de l'alerte dans un conteneur `scalingo run`

1. **De quoi dépend `enLigne` ?** D'une seule chose : la variable `CONTAINER` existe et n'est pas vide (`jeu/src/serveur/config.ts`, l. 190 : `const enLigne = val('CONTAINER') !== null;`). Rien d'autre.
2. **L'essai peut-il dire « ce serveur n'a pas les réglages » à tort ?** Oui, si le conteneur lancé par `scalingo run` ne porte pas `CONTAINER`.
   - `jeu/outils/alerte-porteur.ts`, l. 72 à 78 : sans `enLigne`, les deux envoyeurs valent `null`.
   - `jeu/src/serveur/alerte.ts`, l. 220 : les deux à `null` donnent l'échec `envoi`.
   - La phrase affichée est alors celle de `PHRASES_ESSAI.envoi` (`alerte-porteur.ts`, l. 39), alors que les clés sont justes.
   - Le code ne prouve pas que Scalingo pose `CONTAINER` dans un conteneur à part. `DECISIONS-TECHNIQUES.md`, l. 330, le dit pour le serveur, pas pour `scalingo run`. De mémoire, Scalingo la pose aussi dans ces conteneurs (une valeur du genre `one-off-1234`). Je ne l'ai pas vérifié.
3. **Un autre outil dépend-il de la même condition ?** Non. `lien-coupure.ts` (l. 129 à 147), `lien-relecture.ts` (l. 55 à 82) et `lien-createur.ts` (l. 40 à 47) lisent la configuration, mais n'utilisent que `urlBase`, `secretSession`, `modeRoles` et `adressePublique`. Ils marchent avec ou sans `CONTAINER`. Leur bon fonctionnement en ligne ne prouve donc rien. `alerte-porteur.ts` est le seul outil qui lit `enLigne`.

**Ce que je propose, du plus petit au plus sûr.**
- D'abord une vérification, sans code : lancer une fois `scalingo run "printenv CONTAINER"`. Si une valeur s'affiche, il n'y a pas de défaut.
- Si rien ne s'affiche, la correction la plus petite est dans l'outil seul, l. 73 et 75 : remplacer `d.config.enLigne` par `(d.config.enLigne || d.config.protege)`. `protege` est vrai dès qu'une marque de Scalingo existe (`APP`, `SCALINGO_POSTGRESQL_URL`, `STACK`… ; `garde-horaires.ts`, l. 27 à 32). Le serveur ne change pas.
- Dans les deux cas, je conseille une phrase à part quand les clés existent mais que le serveur ne se croit pas en ligne. Aujourd'hui, la même phrase couvre « pas de clés » et « pas en ligne », et le porteur ne peut pas les distinguer.

## Les tests lancés

Dans `(copie de sonde de la revue)/jeu`, base jetable sur le port 55064. Aucun test sauté, annulé ni « à faire ».

| Série | Résultat | Durée |
|---|---|---|
| tsc, `tsconfig.json` | 0 erreur | |
| tsc, `tsconfig.interface.json` | 0 erreur | |
| Contrôle (`npm run -s controle`, sortie lue en entier, 11 lignes) | code 0, « Contrôle : OK » ; historique git non lu | |
| Socle, part 1 (36 premiers fichiers) | 487 sur 487 | 3 min 05 |
| Socle, part 2 (35 derniers fichiers) | 733 sur 733 | 3 min 01 |
| **Socle, en tout (71 fichiers)** | **1 220 sur 1 220** | |
| Navigateur, `entree` | 98 sur 98 | 3 min 10 |
| Navigateur, `porte-web` | 70 sur 70 | 2 min 04 |
| Navigateur, `repondre` | 36 sur 36 | 0 min 52 |
| Navigateur, `deviner` | 65 sur 65 | 1 min 30 |
| Navigateur, `coupure` | 20 sur 20 | 1 min 21 |

Ces comptes recoupent ceux de l'intégrateur (socle : 487 et 733 ; `entree` : 98).

## Migration : oui

- 0001 à 0020, sans trou ni doublon (vingt fichiers).
- 0001 à 0013 : identiques à `ef4247d`. 0014 à 0018 : identiques à `e5ebd1c`.
- 0019 et 0020 : comparées à 0013 et 0014 du lot 3 (`13f48cc`). Seules les lignes de commentaire de l'en-tête changent ; hors commentaires, les fichiers sont identiques.
- Empreinte de `0015-departs.sql` : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, conforme.

## Limites

- **Aucune sonde n'a été rejouée contre un code cassé exprès.** Je n'avais pas à modifier la copie. « Chaque sonde prouve encore ce qu'elle visait » repose sur la lecture de onze sondes sur vingt-six, pas sur une preuve par mutation.
- **La carte d'accord devant « Quitter » n'est pas vérifiée.** Je n'ai trouvé ni test ni garde nommés ; je n'ai pas lu `transaction.ts` ni `serveur.ts` en entier.
- **L'absence de boucle bloquée est un raisonnement, pas un test.** Je n'ai pas lu le déclencheur `membre_avant_depart` ni les écritures d'`ouvrir` ligne à ligne.
- **Scalingo et `CONTAINER`** : ce que je dis des conteneurs à part vient de ma mémoire, pas d'une source lue aujourd'hui.
- **Non relus** : les fusions des fichiers de tests (`entree.test.ts`, `porte-web.test.ts`, `coupure.test.ts`, `reglages.test.ts`) au-delà de leurs séries qui passent ; `web/textes-web.js` ; `cercles.js` au-delà de l'en-tête ; `CONTRAT.md`, le LISEZMOI et `DECISIONS-TECHNIQUES.md` ; la fusion de l'intégration 2 (un seul conflit, dans `CONTRAT.md`).
- **Navigateur** : cinq fichiers sur vingt-six, dans Chromium seulement. `dimanche-soir` et `rien-efface`, touchés par `11e8f21`, n'ont pas été rejoués ici.
- **Un écart à la consigne** : la série « deviner puis coupure » a été passée en arrière-plan par l'outil, parce qu'un message est arrivé pendant qu'elle tournait. Je ne l'avais pas lancée ainsi. Elle a fini normalement.
- **J'ai dépassé les 25 minutes visées.**
- La base jetable est arrêtée et `(base jetable de la revue)` est effacé. Mes sorties de tests sont dans `(scratchpad de la session) rev64/`.
EOF
echo ok
