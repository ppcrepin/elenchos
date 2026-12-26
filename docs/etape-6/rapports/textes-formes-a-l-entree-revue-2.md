<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes, le registre d'entrée : la seconde revue de code

**Verdict : prêt après corrections.** Le jugement de D-170 et les règles de D-166 sont justes sur tout ce que j'ai recompté et rejoué. Quatre corrections avant la fusion, dont une grave, hors de la règle elle-même : un test fera échouer la fabrication chez l'hébergeur à partir du 18 février 2027. Deux points avant la mise en ligne, sept mineurs.

Rien n'est écrit dans le dépôt ; le worktree est propre (`git status` vide). Les chemins sont sous `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/`.

## Ce que j'ai vérifié moi-même

Le worktree n'a pas de `node_modules`. J'ai donc tourné sur une copie dans le scratchpad, sans `jeu/textes/a-ne-pas-ouvrir` ni `docs/essai`, puis vérifié qu'elle était identique au worktree après mes essais.

- **Compilation** : `tsc`, les deux configurations, 0.
- **Tests sans base** : 464 réussis sur 465. Le seul échec est `tests/regles/comparaison-essai.test.ts`, qui lit `docs/essai`, absent de ma copie exprès. Je n'ai donc pas reproduit les 477 de l'auteur.
- **Tests avec base** : `textes-entrees.test.ts` et `textes.test.ts`, 38 sur 38, dans les deux modes.
  - PostgreSQL 16 jetable sur le port 54391, vérifié libre avant le départ, dans un dossier temporaire (l'utilisateur `postgres` ne peut pas entrer dans le scratchpad).
  - Démarré, arrêté et effacé dans la même commande ; port refermé, vérifié.
  - Un PostgreSQL d'un autre agent tourne sur le port 54371 (un dossier temporaire). Je n'y ai pas touché.
- **Ancien chemin** : le `controlerLot` de `f0f84e79` contre celui de `5770f29b`, sans registre. 840 comparaisons (70 lots inventés, 4 jeux d'options, 3 états de lancement), 524 constats C21 en jeu, 0 différence, tous contrôles confondus. `c21-ancien-chemin.json` n'a pas changé depuis `cafc472a`.
- **Variantes fautives**, rejouées sur les 63 cas : la lecture à la lettre de « au rang du texte jugé », la fenêtre jusqu'au bout du lot, des marges de 6, 8 et 27 jours, l'échange sur les seules fenêtres de la mesure. Chacune fait échouer au moins un cas.
- **Sept sondes**, citées dans les défauts.

Sorties : tous les fichiers `revue-c21-2-*` de `(scratchpad) `, dont `(scratchpad) revue-c21-2-sondes.txt`, `(scratchpad) revue-c21-2-sondes2.txt`, `(scratchpad) revue-c21-2-tests-base.txt` et `(scratchpad) revue-c21-2-ancien-chemin.txt`.

## 1. D-170

**Conforme, lu et recompté :**
- **Les fenêtres complètes** (`controles-textes.ts`, 876 à 894) : d ≥ 1, fin au plus tard à max(dernier rang des textes qui n'entrent pas, rang du texte jugé). Un jour sauté compte comme placé et son texte ne compte pas. Un lot de moins de 28 jours placés n'est jugé pour aucune forme.
- **La marge de la mesure** : `MARGE_DE_LA_MESURE = 7`, une seule constante, lue par la note, `ecartsMaximaux` et la condition du décalage. Aucune fenêtre sous 21 rangs écrits.
- **L'échange** lit toutes les fenêtres. Celles qui commencent avant le jour 1 ne manquent pas : la fenêtre qui commence au plus grand des deux rangs contient l'un des textes sans l'autre, donc toute différence de forme s'y voit.
- **Attendus recomptés à la main, justes** : `complete-avant-le-jour-1`, `complete-groupe-qui-entre-ensemble`, `complete-milieu-contraires-adopte` et `-rejete`, `complete-lancement-20-jours` et `-21-jours`, avec leurs écarts.
- **Les 10 cas départagent bien les lectures** dans les tests du serveur : marge 6 et 8 prises par les deux cas de lancement, marge 27 par plusieurs, l'échange restreint par `echange-fenetre-pas-finie`, le bout du lot par `complete-groupe-qui-entre-ensemble`.

**La lecture de l'auteur pour « des textes qui entrent ensemble » est la bonne.** Elle est plus sûre que la lettre. À la lettre, un texte du milieu qui entre avec n'importe quel autre texte de rang plus grand perd toutes ses fenêtres après son rang ; le cas `8-rang-change` l'écarte déjà. Mais il reste un trou.

**D1. Avant fusion, à faire confirmer par Game design : un texte du milieu échappe aux fenêtres complètes qui finissent à un rang rejugé en même temps que lui** (`controles-textes.ts`, 876 et 878).
- La borne ne compte que les textes qui n'entrent pas. Si le texte du dernier rang est lui-même rejugé dans la même passe (un premier mot corrigé, une issue changée, un remplacement), ce rang n'est plus « placé ».
- Sonde, lot inventé de 40 jours tout inscrit, « Tramways » à 12 et 14 (R), 13 et 15 (A) :
  - le texte du rang 35 (A) prend « Tramways », seul : bloqué à [13..40] (3 A pour 1 R) ;
  - le même, pendant que le texte du rang 40 change de premier mot : il passe. Le registre s'inscrit. Le contrôle suivant ne rend qu'une note « forme vieillie » sur [13..40].
- Une fenêtre complète avant et après la passe a donc été creusée par un texte du côté en excès, sans jugement. C'est contraire à ce que D-170 point 4 dit tenir.
- Le cas décrit par l'auteur (un texte du milieu avec des textes ajoutés à la fin) n'est pas un trou. Le résultat est celui d'une suite permise : le texte du milieu d'abord, les textes de fin ensuite. Sonde : il reste bloqué par [13..40], et les fenêtres [14..41] et suivantes n'étaient complètes pour personne.
- **Correction** : un rang déjà occupé avant la passe reste placé, même si son texte est rejugé ; ce texte ne compte pas, comme pour un jour sauté. Ligne 876, ajouter au maximum les rangs des lignes du registre dont le texte est encore un texte du jour : `...[...registre.entrees.values()].filter((e) => ids.has(e.id)).map((e) => e.rang)`.
  - Essayé sur ma copie : les 38 tests du fichier et les 63 cas passent sans changement, et la sonde est bloquée à [13..40].
  - Ajouter un cas commun, sur le modèle de la sonde. Les outils de Contenu suivent la même borne.
- **Reste après correction** : le dernier rang retiré par `--retraits` et remplacé dans la même passe n'a plus de ligne, donc le trou tient pour ce seul cas. Soit `declarer` garde ce rang comme placé, soit on l'écrit comme limite. À Game design.

**D2. Mineur : `echange-fenetre-pas-finie` ne départage rien pour les outils Python.** Le fichier JSON ne porte que le registre d'après la déclaration, pas la déclaration (`cas-communs-c21.ts`, 536 ; `casEnJson`, 561). Vrai aussi des cas de décalage. Si les outils de Contenu ne rejouent pas `declarer`, le dire dans l'en-tête du fichier ; sinon ajouter une clé `declarations` au cas.

## 2. D-166

**Conforme :**
- **L'échange** est reconnu avant les décalages, voisins compris. Chacun prend le rang d'entrée de l'autre. Un échange refusé n'est pas retenté comme deux décalages.
- **Le décalage** se compte depuis le rang d'entrée. Sont refusés un texte qui n'a pas bougé et un texte à deux rangs ou plus. La condition C compare le lot avant et après l'ensemble des décalages, sur les fenêtres de la mesure.
- **Le rang d'entrée** est remis à zéro au socle, gardé par un décalage ou une correction d'un texte servi, renouvelé par un jugement à l'entrée (`registreDuLot`, 1424).
- La vérification des formes à l'échange impose la même issue aux deux textes : les comptes de D-028 ne bougent donc pas non plus. Tensions et commissions restent à l'outil de Contenu, comme le commentaire le dit.

**Défauts :**

**D3. Mineur, à confirmer par Game design : un saut de deux rangs en une déclaration passe pour un décalage** (`controles-textes.ts`, 1515).
- Sonde : ligne au rang 4, rang d'entrée 5, texte déclaré au rang 6. Accepté.
- La lettre (« à un rang au plus de son rang d'entrée ») le permet et la condition C s'applique. D-166 ne décrit que le retour au rang d'entrée.
- Correction si Game design le refuse : exiger aussi un seul rang d'écart avec la ligne.

**D4. Mineur : `--apres-retrait` ne vérifie pas que le décalage comble la case** (`controles-textes.ts`, 1513 et 1514).
- Sonde : case retirée au rang 25, déjà reprise par une réserve ; un texte passe de 11 à 12, à deux rangs de son rang d'entrée. Accepté.
- Correction : exiger que les rangs entre le texte et la case retirée soient tous tenus par des décalages déclarés dans le même sens. Sinon, écrire que la vérification est celle de Game design, après coup.

## 3. Les trois ajouts jamais relus

**Un lot provisoire n'est pas inscrit : juste, sûr, testé.** Double garde (`registreDuLot`, 1426 ; `controle-textes.ts`, 217), un test (ligne 576).

**`--premier-jour` exigé sur un registre existant : juste dans l'intention, pas sûr tel quel.**

**D5. Avant fusion : une date mal écrite passe la garde** (`controle-textes.ts`, 128 et 219).
- Sonde : `--premier-jour 15-02-2027` ou `2027-02-30`, sur un lot qui passe. Aucun problème, un registre inscrit, rien n'est tenu pour servi. C'est exactement ce que la garde voulait empêcher.
- Correction : refuser toute date qui n'est pas une date valide « AAAA-MM-JJ », avec un test.

**D6. Avant la mise en ligne, à trancher par Back-end : une date trop ancienne fait échapper un texte au jugement.**
- Sonde : vrai premier jour P, horloge à P + 10 jours, `--premier-jour` tapé dix jours trop tôt. Le texte du rang 16, pas encore servi, prend une forme qui le bloquerait (0 A pour 4 R). Il passe pour servi, n'est pas jugé, et le registre s'inscrit. L'import, avec le vrai premier jour, accepte : la ligne concorde.
- Une date trop récente est sans danger (plus de textes jugés). Sur le lot inventé, une date très ancienne est prise par C26 ; à quelques jours près, rien ne la prend.
- La date est tapée à la main à chaque inscription, alors que le serveur la lit dans son réglage.
- Correction minimale : l'outil écrit combien de textes il tient pour servis et jusqu'à quel rang (des nombres), et la procédure le fait vérifier.
- Correction plus sûre : garder le premier jour dans le registre et refuser une valeur différente. Le format gagnerait une clé, sans coût aujourd'hui puisqu'aucun registre n'existe.

**Un registre en retard fait échouer `controle` : juste, testé pour une ligne manquante seulement.**

**D7. Avant la mise en ligne, à trancher par Back-end : la garde n'existe que dans `npm run controle`, pas à l'import** (`controle-textes.ts`, 200 à 206).
- `npm run build`, chez l'hébergeur, ne lance pas `controle`. Une version partie sans lui importe le texte nouveau (jugé à l'import, sans ligne).
- Une fois ce texte servi, l'inscription échoue (« jour ouvert sans ligne »), et le déclarer sauté fait refuser l'import. Aucune commande de l'outil n'en sort ; il faut corriger `entrees.json` à la main. L'auteur décrit ce blocage, la garde ne le ferme qu'à moitié.
- Correction : l'import refuse un lot dont le registre est en retard (un motif de plus dans `MOTIFS`, le jeu garde le lot précédent), avec un test avec base. Ou une option de l'outil pour donner sa ligne à un texte servi. Au minimum, l'écrire dans la procédure.

**D8. Grave, avant fusion : un test sans base dépend de l'horloge de la machine et échouera à partir du jeudi 18 février 2027 à 18h** (`tests/socle/textes-entrees-sans-base.test.ts`, 510 à 513, puis 530, 537, 546 et suivantes).
- `lancer` passe `--premier-jour 2027-02-15` sans fixer l'instant. Dès que le jour du rang 4 s'ouvre, l'outil tient des textes du test pour servis.
- Rejoué avec une horloge décalée : 0 échec le 18 février à 17h50, 1 échec à 18h10 (« déplacement déclaré d'un texte servi », puis « jour ouvert sans ligne »).
- Ce fichier fait partie de `npm run build` (`package.json`, `tests/socle/*-sans-base.test.ts`). À partir de cette date, la fabrication chez l'hébergeur échouerait, et aucune version ne partirait, retrait urgent compris.
- Correction : `lancer` donne `maintenant` (un instant avant P) à `controlerLesTextes`, comme le test suivant du même fichier le fait déjà.

## 4. Format, motif, ancien chemin, sûreté

- **`elenchos-entrees/1`** : `lireEntrees` exige `rangEntree`, refuse toute autre clé et les doublons. Garder le numéro de format est acceptable tant qu'aucun registre n'existe ; Contenu doit lire la nouvelle clé.
- **Le motif au journal** : pris dans `MOTIFS`, « autre » sinon (`journal.ts`, `assainir`). Aucun identifiant de texte, aucune valeur du lot. Le test avec base le vérifie, et il passe.
- **L'ancien chemin** : identique (voir plus haut).
- **Rien ne fuit** dans les trois commits : lot inventé, phrase inventée, « Tramways ». Les constats ne citent ni forme ni phrase.

**Défauts mineurs :**

**D9.** Le commentaire de `lireEntrees` montre encore une ligne sans `rangEntree` (`controles-textes.ts`, 1378). Deux blocs de commentaire se suivent au-dessus de `EntreeDuRegistre` (175 à 179) ; le premier est périmé.

**D10.** L'en-tête de `outils/controle.ts` ne cite ni `--retraits`, ni `--apres-retrait`, ni `--phrase-attendue`, que la commande accepte pourtant.

**D11.** Tests à ajouter : la date mal écrite (D5) ; un registre en retard par le rang et par la clé, pas seulement par une ligne manquante ; le cas de D1.

## Récapitulatif

| | Gravité | Où | Correction |
|---|---|---|---|
| D8 | Grave, avant fusion | `textes-entrees-sans-base.test.ts`, 510 | Fixer l'instant dans `lancer` |
| D1 | Avant fusion, avec Game design | `controles-textes.ts`, 876 | Un rang déjà occupé reste placé ; un cas commun |
| D5 | Avant fusion | `controle-textes.ts`, 128 et 219 | Refuser une date invalide |
| D11 | Avant fusion | tests | Trois tests |
| D6 | Avant la mise en ligne, Back-end | `controle-textes.ts`, 219 | Écrire les textes tenus pour servis, ou garder le premier jour dans le registre |
| D7 | Avant la mise en ligne, Back-end | `controle-textes.ts`, 200 ; `textes.ts`, `importerLot` | Refus à l'import d'un registre en retard, ou une sortie dans l'outil |
| D2, D3, D4, D9, D10 | Mineurs | voir plus haut | voir plus haut |

## Limites

- **Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`.** Je n'ai vu ni le vrai lot, ni la vraie phrase, ni `FORMAT.md`. Le texte proposé pour sa partie 7 n'est pas contrôlé contre le fichier.
- **Suite partielle** : 465 tests sur une copie, contre les 477 de l'auteur. `npm run controle` n'a pas été lancé : il lit le vrai lot et l'historique du dépôt.
- **Les sources de D-170 gardées hors du dépôt ne sont pas lues** (avis de Game design, essai de Contenu). J'ai jugé contre le texte des décisions. La correction de D1 est ma lecture ; elle revient à Game design, comme celle de l'auteur.
- **Attendus recomptés à la main sur 6 des 10 nouveaux cas.** Les 4 autres sont couverts par les tests et par les variantes fautives, pas par un recomptage.
- **Les outils Python de Contenu n'ont pas été lancés.** L'accord entre eux et le serveur reste à mesurer par le test 15.
- **D6 et D7 décrivent des erreurs humaines** (une date mal tapée, un contrôle oublié), pas un défaut du jugement. Leur gravité dépend de la procédure, que je n'ai pas lue.
- **Les dates de D8 viennent d'une horloge simulée** (un remplacement de `Date` chargé avant le test), pas d'une attente réelle.
- **Même modèle de fond que l'auteur et que la première revue sur une partie des angles** : c'est un second regard, pas un regard indépendant.
