<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# L'outil des captures, corrigé : la seconde revue de code

Commit relu : `c2b0375`, puis la fusion `6591871`, branche `captures-1`, arbre `(copie des captures)`. Les numéros de ligne sont ceux de la fusion.

## Verdict : OK avec corrections

Les dix constats de la première revue sont corrigés, à une réserve près sur le constat 4. La fusion ne casse rien. La série faite avec le vrai texte est au bon format et ses jours sont ceux du vrai serveur. Deux corrections restent, aucune ne bloque cette série : les constats A et B ci-dessous.

## Ce que j'ai lancé

Tout a tourné sur une copie de la fusion dans le scratchpad, sans `jeu/textes/`. Rien n'a été écrit ni lancé dans `(copie des captures)`.

- **Les deux tests**, sur la copie : 11 réussis, 0 échec, 2 sautés (l'ancienne série). Le test de la fiche passe : la fusion a bien apporté « Tu donnes ton avis. ».
- **Le test du dossier sur la série finale** (`ELENCHOS_CAPTURES`) : 4 sur 4.
- **`npx tsc -p tsconfig.json --noEmit`** : sans erreur.
- **Dix-sept essais de contournement** des gardes, sur de faux lots.
- **Les octets des huit images finales**, et les quatre captures regardées.
- Je n'ai pas relancé l'outil lui-même (Chromium), ni `tsconfig.interface.json`, ni `npm run controle`.

## Les constats 1 à 10 de la première revue

| N° | État | Où |
|---|---|---|
| 1. Garde des textes sur chemins réels | Corrigé | `jeu/outils/captures-app-store-chemins.ts`, lignes 22 à 37 et 46 à 59 ; `captures-app-store-textes.ts`, lignes 166 à 169. Le lien dur est dit en tête (lignes 6 à 8). |
| 2. Le dimanche entier | Corrigé | `jeu/outils/captures-app-store.ts`, lignes 261 à 273 et 352 à 368. |
| 3. Garde des options | Corrigé | `captures-app-store-chemins.ts`, lignes 40 à 43 et 84 à 93 ; appelée ligne 95 de l'outil ; testée lignes 123 à 142 du test. |
| 4. Textes inventés dans le dossier du dépôt | Corrigé pour le cas par défaut ; voir A et B | `captures-app-store-chemins.ts`, lignes 76 à 80 ; `legendes-app-store.test.ts`, lignes 65 à 69. |
| 5. Série interrompue | Corrigé | `captures-app-store.ts`, lignes 375 à 385 (effacement, puis origine avant le premier écran) ; `legendes-app-store.ts`, lignes 164 à 169. |
| 6. Fichier en trop | Corrigé | `legendes-app-store.test.ts`, lignes 53 et 54. |
| 7. Barres par `vueDuCercle` | Corrigé | `captures-app-store.ts`, lignes 172 à 183, 236 et 248 à 252. |
| 8. Phrase, avis, dates | Corrigé | Lignes 188 à 193 (`phraseDimanche`), 196 à 200 (`avisDuCercle`), 119 à 127 (jours). |
| 9. Réponse qui n'est pas un objet | Corrigé | `captures-app-store-textes.ts`, lignes 119, 144 et 149 à 150 ; testé lignes 67 à 74. |
| 10. Tests des liens, de l'autre arbre, de la casse, de « .. » | Corrigé | `captures-app-store-textes.test.ts`, lignes 76 à 112. |

## Constats de cette revue

### À corriger

**A. La garde du dossier du dépôt ne protège que l'arbre d'où l'outil est lancé.** `captures-app-store-chemins.ts`, ligne 65 : `DOSSIER_DU_DEPOT` vient de `import.meta.dirname`.
- **Essayé.** Depuis la copie, `verifierLaSortie('docs/etape-6/sortie/captures', true)` passe. `verifierLeDossierDesOptions` accepte aussi un dossier d'options placé dans ce dossier-là.
- **C'est réel.** C'est le cas que la première revue disait « le plus concret » pour les textes : l'auteur travaille dans un arbre à part. La garde des textes a reçu le refus par segment, dans tout arbre ; celle du dépôt, non.
- **Ce qui rattrape.** Le test du dossier, lancé dans l'arbre visé, échoue sur « Inventés : oui » et sur un fichier en trop. Il faut qu'il y soit lancé.
- **Correction proposée.** Le même refus par segment, sans tenir compte de la casse, pour tout chemin réel qui passe par `docs/etape-6/sortie/captures`.

**B. « Inventés : non » veut seulement dire « venus d'un fichier ».** `captures-app-store-textes.ts`, ligne 178.
- **Le cas.** Un fichier qui recopie les textes inventés est écrit dans le dossier du dépôt avec « Inventés : non ». L'exemple de l'en-tête (lignes 12 à 21) donne justement ces valeurs. Le test le fait lui-même (ligne 20, `JSON_VALIDE`). Un fichier dont l'origine dit « EN ATTENTE » passe aussi ; l'auteur le signale.
- **Ce n'est pas le cas de la série finale** : son origine nomme Contenu, le texte, sa révélation et la vérification de Juridique.
- **Correction proposée.** Refuser un fichier dont un titre est celui d'un texte inventé, et un fichier dont l'origine contient « EN ATTENTE ». Sinon, renommer la ligne en « Textes par défaut : oui/non », pour ne pas promettre plus.

### Les gardes : contournements cherchés

**C. La garde des textes tient.** Refusés sans lecture :
- le chemin direct ;
- un lien vers un fichier, un lien vers un dossier, un lien relatif, une chaîne de trois liens ;
- un alias du dossier parent ;
- `/proc/self/cwd` et `/proc/self/root` ;
- `/dev/stdin` et un descripteur ouvert sur un fichier du lot ;
- un tube sur `/dev/stdin`, refusé comme « illisible ».

Passent, et ne peuvent pas être vus par un chemin :
- le lien dur, que l'en-tête annonce ;
- une copie du lot, ou un lot dont le dossier ne s'appelle pas `jeu/textes`. C'est la même famille que le lien dur : l'en-tête pourrait dire « un lien dur ou une copie ».

**D. La garde des options : deux contournements, aucun ne vaut une correction urgente.**
- **Un lien symbolique pendant** (sa cible n'existe pas encore) vers un futur sous-dossier des captures passe la garde. Sans effet : la création du dossier échoue ensuite (`ENOENT`, essayé). Rien n'est écrit.
- **La casse.** `<x>/Captures/opt` face à `<x>/captures` passe. Sous Linux, ce sont deux dossiers : c'est juste. Sur un disque insensible à la casse (macOS), ce serait le même dossier, et `realpathSync` n'y ramène pas la casse. Théorique tant que l'outil tourne sur la machine de l'équipe.
- **Le test ne couvre pas « autour du dépôt »** (`docs/etape-6/sortie` comme dossier d'options). Le code le refuse, essayé.

### Le dimanche et les jours, face au vrai serveur

**E. Le dimanche est celui que le serveur sert.** `jeu/src/serveur/routes/revelation.ts`, lignes 655 à 834 : attributions, vote et auteurs, badges (ordre de la ligne 117), titres (ordre de la ligne 115 : Devin, Mystère, Fidèle), surprise, phrase. L'outil sert onze étapes, plus la fin : douze points, Le Devin au septième. L'image finale le montre.
- Le décor tient : Camille n'a pas répondu au texte du samedi, donc elle n'est pas Le Fidèle ; Lucie et Inès y ont répondu.
- Le Sans-Faute demande cinq jours avec des cartes, sans erreur ni passe (`src/regles/titres.ts`, lignes 183 à 186). Rien dans le décor ne le contredit.

**F. Les jours sont exacts.** `revelation.ts`, lignes 642 et 643 : la révélation du jour J porte sur le texte de J − 1. `textes.ts`, lignes 124 à 137 : ce texte se ferme à 18h le jour J − 1 et se révèle à 18h le jour J.
- **Un seul texte** : répondu le jeudi 24, deviné le vendredi 25, révélé le vendredi à 18h, `jour: '2026-12-25'`. C'est aussi la vraie vie du texte, d'après l'origine du fichier (« révélé le vendredi 25 décembre 2026 à 18h »).
- **Deux textes** : tout le jeudi, `jour: '2026-12-24'`.
- **Capture 4** : `2026-12-27`, un dimanche.
- **Sur les images** : « jeudi » en capture 1, « vendredi » et « Hier : » en capture 2, aucun jour en 3 et 4.

**G. Un écart invisible.** `captures-app-store.ts`, lignes 226 à 229 et 394 : après 18h, le répondeur sert Aujourd'hui « en attendant », avec Deviner et Répondre faits. Un vrai serveur, à 18h05, a déjà ouvert le texte suivant. Aucune image ne montre cet écran : la révélation s'ouvre par-dessus. À corriger seulement si une image le montre un jour.

### Le saut des deux tests

**H. Il est assez étroit.** `legendes-app-store.test.ts`, lignes 26 à 30 : il faut le dossier du dépôt, aucune origine, et les quatre écrans bruts hauts de 2796. Essayé sur la copie :

| Cas | Résultat |
|---|---|
| Ancienne série, telle quelle | 2 sautés |
| Ancienne série, avec une origine « Inventés : oui » | 2 échecs |
| Série finale posée dans le dossier du dépôt | 4 réussis |
| La même, origine effacée | 2 échecs |
| Ancienne série, avec un fichier en trop | 2 sautés : le fichier en trop n'est pas vu |

- **Deux limites.** Tant que l'ancienne série est là, un fichier en trop passe. Et si `FORMAT` revenait à l'ancien format, les écrans bruts feraient de nouveau 2796 de haut : une série neuve sans origine serait sautée.
- **Proposition, sans urgence.** Reconnaître l'ancienne série à l'empreinte de ses quatre fichiers, et retirer le saut dès que la vraie série est rangée.

### Le format

**I. Sans défaut.**
- **Les octets.** Les quatre captures font 1290 × 2796, les quatre écrans bruts 1242 × 2208 (414 × 736 en 3×). Toutes : 8 bits, type de couleur 2, non entrelacées, blocs `IHDR`, `IDAT`, `IEND` seulement, sommes de contrôle justes.
- **La planche.** `legendes-app-store.ts`, lignes 86 à 109 : marge 72, écran 1146 × 2037 qui commence à 687, légende à 160, 2,768 pixels par point. Ce sont les valeurs de la Direction artistique, partie 3.
- **La proportion.** Elle vient de l'écran brut (ligne 102). L'arrondi déforme de 0,016 %, un tiers de pixel sur la hauteur.
- **Un seul format.** `FORMAT` sert à l'outil (ligne 299) et à la planche. Un écran brut d'une autre taille est refusé (lignes 167 à 169).
- **À savoir.** L'écran brut est réduit de 1242 à 1146 pixels de large, un rapport non entier. Les textes restent nets sur les quatre images regardées.

### La fusion

**J. Elle ne casse pas l'outil.** Dans `jeu/`, elle ne touche que `CONTRAT.md`. Elle apporte la fiche à jour : le contrôle contre la fiche, qui échouait dans le commit seul, passe.

## Mes limites

- **Je n'ai pas relancé l'outil.** Les douze points, le « Suivant » et le contrôle de débordement sont jugés sur le code et sur les images finales.
- **Ma copie n'avait pas de `jeu/textes/`.** J'y ai créé un dossier vide pour que le test du lien vers le lot ait une cible. Je n'ai rien regardé sous le vrai lot ; je ne sais donc pas que le texte des images est « mot pour mot » celui du jeu.
- **Le cas macOS (D) est une lecture du comportement de Node**, pas un essai.
- **Je n'ai pas vu les options** de la série finale : le dossier n'en contient pas.
- **Je n'ai pas recalculé les barres ni la phrase du dimanche.** Je m'appuie sur le fait qu'elles sortent des fonctions du moteur, et sur `tsc`.
- **Je n'ai pas vérifié ce que le serveur écrit comme nom du jour après 18h** (G).
- **Je n'ai pas comparé `captures-textes.json` au fichier passé à l'outil.** L'origine de la série finale reprend le début de la sienne.

## Renvois

- Outil : `(copie des captures)/jeu/outils/captures-app-store.ts`, `(copie des captures)/jeu/outils/captures-app-store-chemins.ts`, `(copie des captures)/jeu/outils/captures-app-store-textes.ts`, `(copie des captures)/jeu/outils/legendes-app-store.ts`.
- Tests : `(copie des captures)/jeu/tests/socle/captures-app-store-textes.test.ts`, `(copie des captures)/jeu/tests/socle/legendes-app-store.test.ts`.
- Serveur : `(copie des captures)/jeu/src/serveur/routes/revelation.ts`, `(copie des captures)/jeu/src/serveur/textes.ts`, `(copie des captures)/jeu/src/regles/titres.ts`.
- Première revue : `docs/etape-6/rapports/captures-jeu-complet-revue-de-code.md`.
- Valeurs de la Direction artistique : `docs/etape-6/rapports/captures-jeu-complet-da.md`, partie 3.
- Série finale : `(scratchpad de la session)/captures-finales/captures/`.
- Mes essais : `(scratchpad de la session)/revue2-captures/essais/essai.mjs` ; la copie de la fusion : `(scratchpad de la session)/revue2-captures/arbre/`.
