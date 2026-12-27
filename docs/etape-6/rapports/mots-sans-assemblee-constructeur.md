<!-- Rapport du constructeur (branche worktree-agent-a759a0c56ff079214, commit f1b766e9, non fusionnée), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les mots sans « Assemblée » : la version préparée, le rapport du constructeur

**Branche** `worktree-agent-a759a0c56ff079214`, **commit** `f1b766e9`, au-dessus de `e9f4b08b`. Rien n'est poussé ni fusionné. Migration : non. `0015-departs.sql` n'a pas bougé.

J'ai appliqué l'option 1 d'UX, puis vos trois messages : les mots de Juridique, la légende de la capture 1, et « ont répondu ». Une ligne n'est pas faite, la ligne datée : aucun champ ne dit d'où vient le vote (point 3).

## 1. Les lignes changées, avant et après

| n° | Fichier | Avant | Après |
|---|---|---|---|
| 1 | `public/textes/accueil.js:17` | Chaque jour, un vrai texte de l’Assemblée nationale. Tu donnes ton avis, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. | Chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. |
| 2 | `commun.js:27` | Un vrai texte de l’Assemblée nationale · auteur masqué | Une vraie proposition · auteur masqué |
| 3 | `cercles.js:41` | Tu crois me connaître ? J’ai répondu à 3 vraies questions de l’Assemblée. Devine ce que j’ai dit, 2 minutes. | Tu crois me connaître ? J’ai voté sur 3 vraies propositions politiques. Devine mes votes, 2 minutes. |
| 4 | `repondre.js:48` | Qu’a voté l’Assemblée ? | Adopté ou rejeté ? |
| 5 | `revelation.js:33` | Et l’Assemblée ? | Et en vrai ? |
| 6 | `entree.js:71` | L’Assemblée | En vrai |
| 11 | `src/contrat.ts:1072` | 18h. Le vote de l’Assemblée t’attend, et la question d’aujourd’hui. | 18h. Adopté ou rejeté ? La réponse t’attend, et la question d’aujourd’hui. |
| 11 | `src/contrat.ts:1075` | (la même) Ce soir, aussi : les titres de la semaine. | 18h. Adopté ou rejeté ? La réponse t’attend, et la question d’aujourd’hui. Ce soir, aussi : les titres de la semaine. |
| 16, 17 | `pages.js:29` et `:80` | Un jeu entre proches, sur iPhone : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. | Un jeu entre proches, sur iPhone : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches. |
| 18, 19 | `web/textes-web.js:138`, `web/manifest.webmanifest:4` | Un jeu entre proches : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. | Un jeu entre proches : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu’ont répondu tes proches. |
| 25 | `outils/legendes-app-store.ts:42`, `forte` | Chaque jour, un vrai texte de l’Assemblée. | Chaque jour, une vraie proposition politique. (`petite` inchangée) |

- **Typographie** : apostrophes ’ et espaces simples avant « ? » et « : », comme dans les fichiers. Les espaces fines sont ajoutées à l'affichage.
- **Les noms internes** restent (`etLAssemblee`, `lAssemblee`) : ce sont des mots seulement.
- **Les n° 7 à 10 et 12 à 15** sont tels quels, comme la fiche, les notes au relecteur et `docs/`.
- **Quatre commentaires** citaient les anciens mots ; ils citent les nouveaux, sans effet sur le code :
  - `contrat.ts:705` ;
  - `public/ecrans/repondre.js:579` ;
  - `public/textes/repondre.js:43` ;
  - `outils/captures-app-store.ts:34`, qui cite maintenant « Une vraie proposition · auteur masqué ».

## 2. Les tests changés, et pourquoi

Aucune assertion n'est retirée : seuls les attendus changent.

- **Le message de 18h** (`tests/socle/planificateur-sans-base.test.ts:22`) : `t.includes('Le vote')` devient `t.includes('Adopté ou rejeté ?')`. C'est le seul test qui figeait les mots de cette forme ; les autres lisent la liste par son rang.
- **Les tests du navigateur**, les mots attendus à l'écran :
  - `repondre.test.ts:131` : l'étiquette entière ;
  - `deviner.test.ts:330` et `entree.test.ts:246` : « Une vraie proposition », le début de l'étiquette, comme avant ;
  - `entree.test.ts:293` : « En vrai » ;
  - `revelation.test.ts:210` et `:234`, `dimanche-soir.test.ts:180` : « Et en vrai ? » ;
  - `aujourdhui-attente.test.ts:153` : « Adopté ou rejeté ? ».
- **Les pages servies** (`tests/socle/porte-web-eteinte-sans-base.test.ts`) : ce test fige `/`, `/invitation` et `/confidentialite` octet pour octet, par leur empreinte. J'ai relevé les deux premières de nouveau avec sa propre commande (`RELEVER_AVANT=oui`) :
  - `/` passe de ecc91990… à 013eda0b… ;
  - `/invitation` passe de 02ef59af… à c754ce18….

  La preuve : refaites avec les deux seules phrases d'avant de `pages.js`, les pages retrouvent exactement leurs anciennes empreintes. `/confidentialite` ne change pas. L'en-tête du fichier le dit, comme il le demande.
- **La légende de la capture 1** : son test lit la fiche dans `docs/` (ligne 125), que je n'ai pas le droit de toucher. Il échoue donc : 4 réussis sur 5, avec l'écart « Chaque jour, un vrai texte de l’Assemblée. » dans la fiche, « Chaque jour, une vraie proposition politique. » ici. Il repassera quand la fiche aura la même ligne (n° 25 d'UX). Je ne l'ai pas modifié.
- **Une limite de longueur** : rien de testé pour l'aperçu ni le manifeste. Le message de 18h a une limite de 300 caractères ; le nouveau la tient, et passe le test.

## 3. La ligne datée : arrêtée, faute du champ

- **Ce qui manque** : le vote d'un texte (`VoteDuTexte`, `contrat.ts:1334`) ne dit pas où il a eu lieu. Il ne contient que l'objet, l'issue, l'étape, la date, la suite et le rejet de procédure. Le seul champ « chambre » est celui des groupes politiques, pas celui du vote.
- **Ce qui existe** : chaque texte porte un numéro de scrutin obligatoire. Un contrôle bloquant exige que son lien soit exactement l'adresse du scrutin sur le site de l'Assemblée (`controles-textes.ts:541`). Aujourd'hui, chaque vote accepté est donc un vote de l'Assemblée, par construction, sans qu'un champ le dise.
- **Deux suites possibles**, à choisir par vous :
  - ajouter « , à l’Assemblée nationale » à chaque vote : c'est exact pour tout lot accepté aujourd'hui, mais ce n'est pas lu dans une donnée ;
  - ajouter un champ au format : cela touche le format des textes, les contrôles et le lot, hors de ce brief.
- **La taille à l'écran** n'a donc pas été vérifiée pour cette phrase. Le test qui la mesurerait est `avis-du-cercle.test.ts`, le seul qui affiche la ligne faite par le serveur ; les autres l'écrivent en dur.

## 4. Les contrôles (sur le commit final)

- Types et `npm run controle` : code 0, « Contrôle : OK ». Sortie complète : `(scratchpad) construire-assemblee-controle.txt`.
- Tests sans base, règles et interface : 499 tests, 499 réussis, 0 échec.
- Navigateur (Chromium) :

| Fichier | Réussis | Échecs |
|---|---|---|
| `revelation` | 12 sur 12 | 0 |
| `entree` | 110 sur 110 | 0 |
| `dimanche-soir` | 51 sur 51 | 0 |
| `deviner` | 65 sur 65 | 0 |
| `cercles` | 20 sur 20 | 0 |
| `pages` | 13 sur 13 | 0 |
| `compte` (l'accueil) | 20 sur 20 | 0 |
| `avis-du-cercle` | 16 sur 17 | 0 (1 sauté : les captures, faute de dossier de captures fourni) |
| `repondre` | 36 sur 36 | 0 |
| `aujourdhui-attente` | 81 sur 81 | 0 |

`repondre` et `aujourdhui-attente` ont tourné avant le dernier changement (« ont répondu »), qui ne touche ni l'un ni l'autre de leurs écrans.

- Légendes de l'App Store : 4 sur 5, l'échec attendu décrit au point 2.
- Les dépendances ont été installées dans l'arbre de travail (`npm ci`, ignorées par git), sans copier le dépôt.

## 5. Ce que je n'ai pas fait

- **La ligne datée** (point 3).
- **La base de données** : je ne l'ai pas lancée. Les tests qui en demandent n'ont pas tourné, dont `attente.test.ts`, `planificateur.test.ts`, `porte-web-eteinte.test.ts` et `porte-web-serveur.test.ts`. Ils lisent le message de 18h par son rang et devraient suivre, mais ce n'est pas vérifié.
- **WebKit** : non disponible ici.
- **Les captures** n'ont pas été refaites : l'image 1 montre encore l'ancienne étiquette et l'ancienne légende. La largeur de la nouvelle légende n'est pas mesurée : la règle (2 lignes au plus pour la ligne forte, sans débordement) n'est vérifiée qu'en refaisant les captures. La nouvelle ligne fait 45 caractères, autant que la légende 3 (« À 18h, le cercle découvre qui avait dit quoi. »), qui tient : c'est un indice, pas une mesure.
- **Restent en commentaire, non touchés** (hors du brief) :
  - `outils/captures-app-store-textes.ts:6` et `outils/video/scenario.js:82` citent encore l'ancienne étiquette ;
  - « Voir le scrutin sur le site de l’Assemblée » (n° 7) est gardé.

## Limites

- **Le test de la légende échoue** tant que la fiche de l'App Store (`docs/`) n'a pas la même ligne. Il faut la changer avant la fusion, ou dans le même lot.
- **La carte du soir et le titre de 18h passent sans la source** tant que la ligne datée n'est pas tranchée : le joueur lit « Et en vrai ? Texte adopté. » sans savoir où. C'est l'option 2 d'UX de fait, pas l'option 1.
- **Le contenu des textes n'est pas vu** (`jeu/textes/` non ouvert) : des titres ou des raisons peuvent encore dire « Assemblée ».
- **Le journal des décisions n'a pas été relu en entier**, seulement les entrées que cite l'inventaire d'UX.
- **Le soir de jeu du porteur sur la version 26** (D-163) reste la seule vérification sur un vrai iPhone.
