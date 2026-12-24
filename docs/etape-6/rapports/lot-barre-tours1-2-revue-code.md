<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La barre en cinq nuances, tours 1 et 2 : la revue de code

Branche `lot-barre`, de `957cca5` (exclu) à `f8d4430` (inclus). La copie `(copie du lot de la barre)` n'a pas été touchée. Tout a tourné dans la sonde `(copie de sonde de la revue)`, effacée à la fin.

## 1. Verdict

**OK avec corrections.** Aucun constat bloquant. Deux corrections sont demandées (partie 4, points 1 et 2) : un commentaire périmé qui parle encore de « entre … et … », et le contraste de « le milieu du cercle », mesuré à 4,47 pour 1 à son point le plus faible.

## 2. Les vérifications et leurs résultats

| # | Vérification | Résultat |
|---|---|---|
| 1 | Le tableau du mot sous le trait | **Tient.** Les dix paires de D-134 sont exactes dans les deux copies, dans les deux ordres. Le mot est toujours un seul niveau. Aucun « entre » à l'écran ni dans la lecture, sur 2 532 avis (tous les cercles de 3 à 8 réponses, deux votes). |
| 1 | Le trait | **Tient.** Mesuré dans Chromium sur 117 cercles (tous ceux de 3 et 4 réponses, les dix paires dans un cercle de 6, deux autres) : 0 faute. Nombre impair ou deux réponses égales : le trait est dans le bon morceau. Deux réponses différentes : il est sur leur jointure, à 0,5 px près. |
| 2 | La phrase « Ton cercle… » | **Tient.** Elle suit le mot, avec « aussi » ou « lui » selon le vote. Comparée à l'ancienne règle sur les quinze milieux et les deux votes : seules TD et N, N et TF changent. Sous trois réponses : rien. La réponse du joueur n'est marquée nulle part : le contrat ne la porte pas dans l'avis. |
| 3 | Les deux copies du tableau | **Le test est sûr.** Il compare les deux tableaux, puis les deux fonctions sur les 31 milieux possibles. Il tombe dans trois contre-épreuves (partie 5). Deux copies faussées ensemble lui échappent, par construction ; deux tableaux écrits à la main dans les tests les rattrapent. |
| 4 | VoiceOver | **Tient.** Les cinq exemples, lus par un script dans le rapport d'UX lui-même, sortent mot pour mot. |
| 5 | Les couleurs | **Tient.** Une seule teinte : de 36° à 39°. Les quatre nuances nouvelles ne sont que dans `.avis-n1` à `.avis-n5`, qui n'habillent que les morceaux et les pastilles. Le miel #E9B45A existait déjà ailleurs. |
| 5 | Les contrastes | **Tient pour la barre, une réserve pour un mot.** Les nuances sur le lit, recalculées : 4,30, 5,67, 7,40, 9,50 et 12,01. « le milieu du cercle » : 4,47 pour 1 au point le plus faible (partie 4, point 2). |
| 6 | L'écran d'un bloc | **Tient.** 375 × 667 et 360 × 640, téléphone clair, sombre, et palette du soir forcée ; pire cas, un cas plus serré que j'ai ajouté (trois noms de 40 signes), trois cercles, vote sans avis. 0 faute : ni le corps ni la page ne défilent, « Suivant » est visible en entier. La place la plus courte : 53,7 px. |
| 7 | Les tests | **Disent vrai.** 19 contre-épreuves, toutes vues en échec, tous les fichiers remis à l'identique (`cmp`). |
| 8 | La sécurité | **Tient.** Le contrôle passe. Aucun secret ni adresse dans les 13 commits. La seule adresse ajoutée est le nom de l'espace de noms SVG, accepté mot pour mot. |
| 9 | Migration | **Aucune.** Aucun fichier touché sous `src/base`, aucun `.sql`, rien hors de `jeu/`. |

Les séries, dans la sonde :

| Série | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 erreur |
| `tsc -p tsconfig.interface.json` | 0 erreur |
| `controle` (fichier lu en entier) | OK, code 0 |
| `build` | 180 sur 180 |
| Interface | 48 sur 48 |
| Règles | 113 sur 113 |
| Socle, part 1 (30 fichiers) | 325 sur 325, 1 min 17 s |
| Socle, part 2 (29 fichiers) | 469 sur 469, 1 min 28 s |
| Navigateur, part 1 (10 fichiers) | 157 sur 158, 1 sauté (les captures, sans `ELENCHOS_CAPTURES`), 2 min 9 s |
| Navigateur, part 2 (11 fichiers) | 193 sur 193, 2 min 26 s |

Ce sont les nombres du constructeur. Aucun test instable vu.

## 3. Constats bloquants

Aucun.

## 4. Remarques non bloquantes

**Corrections demandées.**

1. **Un commentaire dit encore « entre … et … ».**
   - Lieu : `jeu/public/ecrans/revelation.js`, lignes 485 à 487, en tête de `graphiqueDeLAvis`.
   - Défaut : « dessous, la réponse où il tombe, ou « entre … et … » quand il tombe dans une fente ». C'est la règle d'avant D-134. Le code, lui, est juste.
   - Correction : écrire « dessous, toujours un seul niveau (`motSousLeTrait`, D-134) ».

2. **« le milieu du cercle » passe juste sous 4,5 pour 1.**
   - Lieu : `jeu/public/style.css`, ligne 287 (`.avis-mots`) ; le test, `jeu/tests/navigateur/avis-du-cercle.test.ts`, lignes 369 à 371.
   - Défaut : ce mot est en étain, en petit (0,78 rem), centré, donc là où le halo du soir est le plus clair. Mesuré sous le mot lui-même, le texte rendu transparent : 4,47 en 375 × 667, 4,60 en 360 × 640. Le test du lot ne mesure qu'un point, à gauche de la légende, le plus sombre : 7,90. La légende, elle, ne descend pas sous 6,40.
   - Correction : mesurer dans le test le point le plus faible, sous « le milieu du cercle ». Puis demander à la Direction artistique si 4,47 lui convient ou si le mot change. Je ne tranche pas : la forme est validée sur images.
   - Franchise : l'écart au seuil est de 0,03, sur cinq points lus dans Chromium. Sur un iPhone, le halo peut rendre un peu autrement.

**À savoir.**

3. **Treize commits, pas quatorze.** `git log 957cca5..f8d4430` en compte 13, de (1) à (13). Rien ne manque : c'est le brief qui en annonçait un de trop.
4. **Le contrôle n'a pas lu l'historique dans la sonde** : elle n'a pas de `.git`. Il l'écrit lui-même. J'ai donc lu les lignes ajoutées et retirées par les 13 commits : ni secret, ni adresse, ni courriel.
5. **Sur l'iPhone, la phrase arrivera avant la barre.** La phrase vient du serveur ; la barre est dans l'application, qui ne l'aura qu'à sa prochaine version (D-130 point 6). Entre-temps, l'ancienne application montrera les cinq rangées sous la nouvelle phrase. Pour TD et N, elle marquera deux rangées « le milieu » sous « l'aurait rejeté ». C'est une déduction du code, je ne l'ai pas vu tourner. À dire dans l'annonce de mise en ligne.
6. **À la fusion, l'outil de la vidéo de `main` ne passera plus `tsc`** : il appelle `avisDuCercle` sans le vote et écrit encore « entre ». Le constructeur le dit ; je confirme que ce n'est pas dans le lot.
7. **Aucun test ne garde « nulle part ailleurs que la barre »** (D-012). Je l'ai vérifié par recherche dans `jeu/public`. Une nuance reprise un jour ailleurs ne ferait tomber aucun test.
8. **Le contrôle d'écran ne regarde que le verbe** (« adopté », « rejeté », « partagé »), pas « aussi » ou « lui ». Les tests des règles et de la route le couvrent. Les cinq noms y sont écrits en dur, comme le dit le constructeur.
9. **Le test « aucun défilement » tombe d'abord sur le dessin** quand on resserre l'écran, avant de mesurer le défilement. J'ai donc mesuré le défilement à part.
10. **Deux nuances voisines se distinguent peu l'une de l'autre** : de 1,26 à 1,32 pour 1. La fente et l'ordre de la légende font le lien. C'est la forme validée ; les essais d'UX prévus diront si elle se lit.
11. **Node** : la sonde a tourné sous 22.23.5 ; `package.json` demande 22.24.0.

## 5. Les contre-épreuves faites

Chacune : le code cassé dans la sonde, le test vu en échec, le fichier remis, puis `cmp` contre `f8d4430`. À la fin, 280 fichiers de la sonde comparés à `f8d4430` : 0 écart.

**Le tableau et ses deux copies (4).**
- L'écran seul écrit Favorable pour N et F : 4 tests d'interface tombent, dont celui qui compare.
- Le serveur seul écrit Favorable pour D et TF : celui qui compare tombe, et 4 tests des règles.
- Le serveur garde son tableau mais ne le lit plus pour TD et N : celui qui compare tombe encore, par ses 31 milieux.
- Les deux copies faussées ensemble (N et F) : celui qui compare passe, comme attendu ; 8 autres tests tombent.

**La phrase et le seuil (4).**
- « aussi » inversé : 11 tests tombent.
- L'ancienne règle remise (le côté des deux réponses) : 4 tests tombent.
- Seuil à 2 : 4 tests tombent. Seuil à 4 : 6 tests tombent.

**La route (2).**
- Le vote ignoré (« adopté » en dur) : les 2 tests de la route tombent.
- Le vote inversé : 10 tests tombent.

**VoiceOver (3).**
- Le mot recalculé à part (la première réponse du milieu) : 3 tests tombent.
- « entre … et … » remis : 3 tests tombent.
- « À parts égales » retiré : le test des cinq exemples tombe.

**Les couleurs et l'écran, dans Chromium (3).**
- Neutre peint en rouge : le test des couleurs tombe.
- Les pastilles dans l'ordre inverse : 7 tests tombent.
- La barre haute de 150 px : 5 tests tombent.

**Le contrôle (3).**
- Une autre adresse du site du SVG : échec.
- Un appel à une adresse externe : échec.
- Un faux secret Google : échec.

**Ma sonde.** Sans la règle des 112 px, le pire cas défile de 13 et 34 px en 360 × 640 : la mesure voit bien un défilement.

Une tentative n'a rien cassé : remplacer « Aucune réponse » dans les textes. Le mot y est deux fois, mon outil a refusé d'écrire, le fichier n'a pas bougé. Je ne la compte pas.

## 6. Migration : non

## Limites

- **Chromium seulement.** Ni WebKit ni vrai iPhone. Personne n'a écouté VoiceOver.
- **Le contraste de 4,47** vient de cinq points lus sous un mot, sur quatre écrans. Ce n'est pas une carte complète du halo.
- **Le trait** est mesuré sur 117 cercles, de 3 à 8 réponses. Pas au-delà.
- **La règle 10 du document** est comparée au code par ma lecture, paire par paire. Aucun test ne lie `regles.md` au code.
- **Le point 5 des remarques** (iPhone) est une déduction, pas un essai.
- **Je n'ai pas relu** les tests du lot 3 ni ses migrations : hors champ.
- **Même famille de regard que l'auteur** : un second regard, pas un regard indépendant.
- **Rangement.** La base du port 55058 est arrêtée ; `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés. Deux tests d'une autre session tournaient sur la machine à la fin ; je n'y ai pas touché.

Le rapport est aussi écrit ici : `(scratchpad de la session) rev58/rapport.md`
