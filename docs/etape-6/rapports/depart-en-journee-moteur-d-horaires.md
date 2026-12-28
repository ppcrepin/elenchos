<!-- Back-end, le moteur d'horaires, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le moteur d'horaires

**Bilan.** Le moteur d'horaires est construit et testé, sans jouer le critère. Tout ce que le Vérificateur a demandé de rejouer sur toutes les issues du tirage donne zéro écart.

Il reste un constat sur la marque, que je n'ai pas corrigé à cause de la borne du Vérificateur. Quand la base refuse deux fois les places, la journée peut différer de la référence (partie 2, question 1).

**Commits**, au-dessus de `4de47920`, dans ma copie isolée ; rien n'est poussé :
- `209a8883` : les tests demandés sur la marque, l'invariant redit « après une demande acceptée », et deux variables pour rejouer une partie des mesures sur toutes les issues.
- `b7c85313` : le moteur d'horaires et ses tests.

**Migration : non.**

## 1. Le moteur d'horaires (point 9 de la consigne)

Le moteur est dans `jeu/tests/socle/moteur-d-horaires.ts`. Il joue l'article 3 du texte unique seconde par seconde :
- **les horaires** : les seize jeux d'heures (H1 à H4 avec les fins a et b, H5, H5 bis, H6, H6 bis avec sa propre fin, H7 et H7 bis avec les fins a et b), H7 et H7 bis repris pour chaque cercle K ;
- **les mondes** : les cinq cas de l'article 1 pour chaque proche (réponses en vol à 18h00:06 et 18h00:16, tardive à 18h00:30) ; pour H6 et H6 bis, deux mondes, selon que le premier envoi est arrivé au serveur ou non ;
- **l'interface** :
  - une ouverture à la fois ; chaque lecture neuve ouvre aussitôt la manche présentée ;
  - après un refus, la relecture tout de suite, avec la clé du jour ;
  - pour un cercle déjà refusé, l'écran vide, puis l'application rouverte cinq secondes plus tard ;
  - dans H7, la clé de la veille : le même cercle peut repartir une fois ;
  - « déjà » se voit comme « ouverte ».
- **ce qu'il rend** : ce que Marie voit (article 2), c'est-à-dire chaque ouverture, chaque lecture d'Aujourd'hui avec l'état de chaque cercle, et la vue finale à 18h01.

Trois constructions se branchent sur le code du serveur : C, D-187 sans délai et le code d'avant D-187. La vue finale de la référence est fournie aussi. Le moteur ne calcule ni certitude ni groupe.

**Ses tests** sont dans `jeu/tests/socle/horaires-sans-base.test.ts`. Les 15 passent, en 22 s environ.
- Le compte des horaires et des mondes.
- Chaque règle de l'interface, vérifiée contre un faux serveur qui note chaque demande avec sa seconde. Les horaires H1 à H7 bis, le refus, l'écran vide et la fin b sont couverts.
- L'accord avec les lignes du test d'égalité, là où elles jouent la même chose, sur des mondes sans réponse en vol et sur toutes les issues :

  | Horaire, fin a | Couples | Différences |
  |---|---|---|
  | H1 | 5 249 | 0 |
  | H2 | 5 249 | 0 |
  | H7 | 11 362 | 0 |

- 30 250 journées sur trois familles : tous les horaires, tous les mondes des cinq cas. Le moteur finit chaque fois, rend une vue par cercle et rejoue à l'identique.
- Les deux autres constructions tournent sur tous les horaires.

**Coût, avant tout rejeu (article 14).** Il y a 150 familles, soit 1 519 000 journées à jouer pour un seul tirage. Toutes les issues et plusieurs constructions multiplient ce chiffre : de l'ordre d'une heure à quelques heures, à découper en commandes de moins de dix minutes. Ce n'est qu'un ordre de grandeur, non mesuré précisément.

## 2. Les questions sur la marque

**(1) Cohérence : la base refuse deux fois les places, puis une réponse tardive arrive.**

La piste rejoue bien à la demande suivante, puisque la marque est absente.

Le test, dans `places-du-jour.test.ts`, suit ce chemin :
1. Marie lit Aujourd'hui à 18h00:01.
2. À 18h00:25, la base refuse deux fois les places : il n'y a ni places ni marque.
3. La réponse de Hugo s'enregistre à 18h00:30.
4. À 18h00:35, les places et la marque s'écrivent.

Ce que le test montre :
- **Une manche ouverte pendant le délai ne bouge pas.** Avec « Amis » ouverte à 18h00:01, la journée est identique avec ou sans refus.
- **Sans ouverture pendant le délai, la journée change.** Hugo est placé dans « Famille », où sa réponse est servie. Sans le refus, il aurait été placé dans « Amis », où son visage est tiré.
- **Marie n'a rien vu qui bouge** : son écran ne montrait que l'état des cercles. Mais l'état d'un cercle pas encore ouvert peut changer, comme pendant le délai.
- **La cause n'est pas la marque.** Sans place écrite, le calcul fait sans places est déjà le calcul unique. C'est le fait de fixer plus tard, avec la réponse tardive enregistrée, sur le chemin dégradé déjà accepté en revue (A3, B1).

Le test épingle ce constat comme un fait, pas comme une exigence. Je n'ai rien corrigé. C'est à vous de juger s'il s'agit d'un défaut ; ce chemin n'existe pas dans les mondes du critère.

**(2) Les tests en attente.**
- Avec base, et dans la suite sans base aussi, car le fichier tourne dans les deux : « le jour d'une entrée : le second compte de l'article 9 à zéro » (`tests/socle/piste-sans-base.test.ts`). Il attend la réponse du porteur sur la dernière puce de D-187 point 2 : un proche sans réponse, déjà placé, est-il proposé dans le nouveau cercle ?
- Sans base, le second : « C ne crée aucune certitude nouvelle « il n'a pas répondu » » (`tests/regles/places-du-jour.test.ts`). C'est l'ancien test des certitudes ; il attend la décision sur C, que tranchera le critère.

**(3) Juridique : ce que couvre « étape incorrecte » pour Aujourd'hui.**
- **Une session qui n'est pas un compte**, comme un joueur provisoire : la réponse part avant toute transaction. Rien ne s'écrit, ni places ni marque. Un test le vérifie.
- **Un compte sans aucun cercle** : la réponse part après la courte transaction des places. La marque s'écrit donc, sans aucune place.
- **Un accord pas à jour n'en fait pas partie.** Aujourd'hui ne vérifie pas l'accord : c'est `/api/etat` qui le signale, et l'interface montre alors l'écran d'accord. Un appel direct à Aujourd'hui écrirait quand même les places et la marque, comme pour les places aujourd'hui.
- **L'effacement d'un joueur provisoire.** Le ménage efface les provisoires de plus de 7 jours en supprimant leur ligne joueur ; la cascade emporte la marque. Un test le vérifie, avec une marque posée à la main, puisque le jeu n'en écrit pas pour un provisoire.

## 3. Les demandes du Vérificateur

**(1) Rejoué sur toutes les issues du tirage : zéro partout.**

| Mesure | Couples | Écarts |
|---|---|---|
| Deux nouveaux cercles de trois proches au même calcul | 94 482 | 0 visible ou non, rien ne bouge |
| Deux cercles réveillés à la fois, cas possibles | 6 406 | 0 |
| Le jour d'une entrée, à chacune des trois heures | 26 245 | 0, rien ne bouge, aucun proche dans deux manches |

- Pour les deux cercles réveillés à la fois, cela fait 2 762 + 2 204 + 1 440 couples selon le cas.
- Au jour d'une entrée, le second compte, toujours en attente, donne 1 448 paires, toutes « déjà sûr avant l'entrée ».
- Vos chiffres de 23 616 et 3 406 étaient des journées sur un seul tirage. Ceux-ci comptent des couples (monde, issue du tirage).

**(2) L'invariant se dit « après une demande acceptée ».** C'est fait dans `journee-fixee.test.ts`. Le test vérifie que la marque est présente si et seulement si une demande acceptée a eu lieu à partir de 18h00:21, et qu'elle est la même dans les sept situations de Hugo.

**(3) La borne : la marque est la dernière construction ajoutée à C.** Je l'ai respectée : C n'a pas changé depuis `4de47920`. Le seul constat nouveau est celui de la question 1, rapporté sans correction.

## Contrôles, sur `b7c85313`

| Contrôle | Résultat |
|---|---|
| Vérification des types (les deux) | 0 erreur |
| Contrôle du projet | OK |
| Tests sans base | 554 tests, 552 passent, 0 échec, 2 en attente (110 s) |
| Tests avec base | 1 628 tests, 1 626 passent, 0 échec, 1 sauté, 1 en attente (382 s) |

Aucun chiffre du critère n'a été produit, et le critère n'a pas été lancé.

## Limites

- **Ce qui manque avant le critère.** V1 et V2 n'existent que dans l'ancien modèle, sans les heures. V3 n'est pas construite. Le calcul des groupes, des certitudes et des comptes (articles 4 à 9) n'est pas écrit.
- **Des choix à confirmer** :
  - une application rouverte repart sans mémoire des refus ;
  - une réouverture tombée après 18h00:21 a lieu même en fin a ;
  - la lecture faite sur un autre onglet dans H5 n'est notée qu'au retour ;
  - l'ouverture de H3, « reçue au plus tard à 18h00:12 », est jouée à 18h00:11.
- **Le moteur s'appuie sur les fonctions du serveur, sans base.** Les verrous, les refus de la base et les curseurs vus n'y sont pas. Le chemin des refus de la base n'est testé que par les vraies routes.
- **Ce que voit Marie** porte la seconde de chaque événement : un horaire peut être plus distinguant que ce que l'article 2 nomme, ce qui est du côté sévère. Le repère est noté même quand moins de deux cercles sont visibles.
- **Le constat de la question 1** n'est mesuré que sur deux mondes, faits à la main.
- **Le coût** n'est qu'un ordre de grandeur.
- **Ce qui n'a pas changé.** Ni le calcul du portrait, ni `regles.md`, `produit.md` ou `sortie/`. Je n'ai touché à aucune vraie base, et la base de test n'a été ni démarrée ni arrêtée. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni parmi les rapports `tension-t-*`.

Fichiers, sous `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/` :
- `moteur-d-horaires.ts`
- `horaires-sans-base.test.ts`
- `journee-du-serveur.ts` (ajouts : le serveur sans délai, une lecture sans écriture)
- `piste-sans-base.test.ts`
- `places-du-jour.test.ts`
- `journee-fixee.test.ts`

Les sorties des contrôles sont dans `(scratchpad) ` :
- `backend-d187-horaires.txt`
- `backend-d187-coins-tous.txt`
- `backend-d187-entree-tous.txt`
- `backend-d187-sans-base.txt`
- `backend-d187-socle.txt`
