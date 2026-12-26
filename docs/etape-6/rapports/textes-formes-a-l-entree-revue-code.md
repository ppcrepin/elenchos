<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : le jugement des formes à l'entrée, la revue de code

**Verdict : prêt après corrections.** Aucun défaut bloquant. Six corrections avant fusion, sept défauts mineurs.

Le jugement lui-même est juste et fidèle à D-155 point 1 et à D-164 points 1 à 3. L'ancien chemin est identique, vérifié contre le code d'avant. Les défauts sont autour : l'import, la commande du socle, les cas communs, la mesure de l'écart.

Rien n'est écrit dans le dépôt ; le worktree est propre. Les chemins ci-dessous sont sous `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/`.

## Ce que j'ai vérifié moi-même

- **Compilation** : `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` rendent 0.
- **Tests du registre** : `tests/socle/textes-entrees-sans-base.test.ts`, 24 sur 24.
- **Suite demandée** : 446 réussis sur 448. Je n'ai pas reproduit les 463 de l'auteur.
  - Le worktree n'a pas de `node_modules`, donc j'ai tourné sur une copie dans le scratchpad.
  - La copie excluait `ios/` et le dossier du vrai lot, et n'avait pas `docs/` à côté.
  - Les 2 échecs sont le test du module Swift et du projet iOS, et celui des mots d'UX. Le fichier `tests/regles/comparaison-essai.test.ts` échoue aussi. Je n'ai pas isolé la cause de chacun ; aucun ne touche C21.
- **Ancien chemin** : j'ai comparé le `controlerLot` de `f0f84e79` à celui de `5d74483d`, sans registre. 177 comparaisons sur 59 lots inventés et 3 jeux d'options, 102 constats C21 en jeu, 0 différence.
- **Sondes** : six cas de bord rejoués, cités dans les défauts.

Sorties : `(scratchpad) revue-c21-tsc.txt`, `(scratchpad) revue-c21-tests.txt`, `(scratchpad) revue-c21-ancien-chemin.txt`, `(scratchpad) revue-c21-sondes.txt`.

## 1. Fidélité à D-164

**Conforme :**
- **Les trois clauses de D-155 point 1** (`entreePasse`, `controles-textes.ts` vers 778) sont en entiers : seuil de trois avec lui, tiers exact, part du côté qui manque strictement plus haute.
- **Les fenêtres** : chaque fenêtre de 28 rangs qui contient le texte, y compris celles qui finissent après le dernier rang écrit.
- **L'ordre des rangs** : un entrant ne voit jamais un entrant de rang plus grand.
- **Le texte sauté** n'est ni jugé ni compté par C21, et sa fenêtre garde ses 28 rangs. C20, C23 et C25 ne sont pas touchés par le diff ; aucun test ne l'affirme, c'est vrai par construction.
- **Un texte déjà au lot** (même rang, même clé) n'est jamais rejugé.
- **Un texte servi** n'est jamais jugé.
- **Une issue changée** est rejugée, avec la note `entrée rejugée`.
- **Le rejet de procédure** n'est jugé pour aucune forme.
- **La phrase fixe** : ligne entière, NFC, jamais comptée pour un rejet de procédure (`formesDuTexte`, `textesAPhrase`).
- **Les deux dispenses** existent. L'échange vérifie les comptes de formes dans toutes les fenêtres.

**Défauts :**

**F1. Avant fusion, ou décision écrite de le laisser à Contenu : l'écart de D-164 point 5 n'est nulle part dans le code.**
- La note `forme vieillie` (`controles-textes.ts`, 883 à 889) sort dès qu'une fenêtre est hors bornes, soit un écart de 1 ou plus.
- Elle ne dit pas l'écart, sort une fois par forme à la première fenêtre, et ne distingue pas le seuil de 2.
- Elle ne regarde que les fenêtres complètes du lot écrit, pas celles qui finissent dans les 27 jours après le dernier rang.
- Le seuil de 2 repose donc sur les seuls outils Python, sans cas commun pour les aligner.
- Correction : exporter `ecartDeForme(a, r)` (0 sous trois textes, sinon le plafond de n/3 moins le plus petit côté, au moins 0). La tester sur « deux pour six, quatre pour dix ». Ajouter l'écart maximal par forme aux attendus des cas communs. Donner une note distincte à 2 ou plus.

**F2. Mineur : un texte inscrit qui devient un rejet de procédure n'est pas signalé** (`controles-textes.ts`, 848).
- Le `continue` passe avant la note. Sonde : la clé change, aucune note `entrée rejugée`.
- D-164 point 2 veut une ligne de signalement quand l'issue change.
- Correction : émettre la note avant le test `formesDe(t).length === 0`.

**F3. Mineur, à joindre à la question ouverte pour Game design : le décalage d'un rang se mesure contre la ligne du registre** (`controles-textes.ts`, 1448).
- Répété d'une inscription à l'autre, il fait marcher un texte sans jugement. Sonde : 3 rangs en 3 passes, 0 refus.
- Un déplacement déclaré de zéro rang est accepté sans rien dire.
- Correction : refuser l'écart de 0. Pour la marche, garder le rang d'entrée dans la ligne, ou l'assumer par écrit.

## 2. L'ancien chemin

Identique, constat pour constat (voir plus haut). Deux remarques :
- Sans `entrees.json`, l'import ne change pas : `desaccordsDesSautes` n'est appelé que si le registre est lisible (`textes.ts`, 370).
- Le commentaire « sans registre, la règle sur le lot entier, plus stricte » est inexact pour la phrase fixe : l'ancien chemin ne la compte pas. À corriger en tête de `controles-textes.ts` (ligne 61).

## 3. L'import

**Un refus ne bloque pas le démarrage.** `principal.ts` (166 à 173) laisse la base telle quelle, et le jeu tourne avec le lot précédent.

**Le redémarrage à 18h01 d'un lot déjà importé est stable.**
- Un registre inscrit par l'outil a une ligne concordante par texte du jour, donc l'import ne juge plus rien.
- Un jour sauté reste sans ligne au calendrier (`textes.ts`, 425), donc il est retrouvé sauté à chaque redémarrage.
- La marque `saute` survit aux réinscriptions.

**Je n'ai pas trouvé de faux passage.** Toute erreur de déclaration donne un refus.

**Défauts :**

**I1. Avant fusion : la course de 18h coûte plus qu'avant.**
- Avant : un lot importé à 18h01 sautait un jour et servait les suivants.
- Maintenant : `texte sauté non déclaré` refuse tout le lot. Les jours suivants et les corrections de la règle 20 du même lot n'entrent pas non plus.
- Ils attendent une nouvelle version (`--sautes`, réinscription, nouvel « allez-y »).
- Le journal ne dit que `C21` (`textes.ts`, 479). Rien ne distingue ce cas d'une forme refusée.
- Le refus reste le bon sens : les entrants suivants ont été jugés en comptant ce texte.
- Correction (a) : écrire le motif au journal pour un refus d'import. C'est une liste fermée, sans valeur du lot.
- Correction (b) : écrire la règle d'exploitation. Un lot dont le premier jour nouveau s'ouvre le soir même ne part pas dans la demi-heure avant 18h, ou part avec `--sautes` après 18h.

**I2. Avant fusion, à trancher : une base neuve refuse à jamais un registre qui porte un texte sauté.**
- Avec un calendrier vide, `sautes` reste vide (`textes.ts`, 362). La sonde rend `texte servi déclaré sauté`.
- Cela touche un environnement de recette, une base locale avec le vrai lot, ou une reconstruction.
- Deux corrections possibles : sur calendrier vide, laisser vides les jours que le registre dit sautés (la base neuve copie la production) ; ou garder le refus et l'écrire.

**I3. Avant la mise en ligne, à vérifier : un jour sauté avant l'existence du registre.**
- Le socle n'écrit aucune marque `saute`. Si la production a déjà sauté un jour, le premier import avec registre sera refusé.
- Les déclarations demandent un registre lisible (`controle-textes.ts`, 122). Le socle se ferait donc en deux commandes : inscrire, puis `--sautes … --inscrire-entrees`.
- Correction : regarder la ligne `jours sautes` du journal de production, et écrire la marche en deux temps dans la procédure du socle.

**I4. Mineur : `readFileSync` du registre est hors de tout `try`** (`textes.ts`, 471).
- Un fichier illisible par le système fait sortir le serveur (`process.exit(1)`).
- Le même défaut existe déjà pour les confirmations.
- Correction : rendre `null` (illisible) sur exception.

**I5. Mineur : le branchement dans `importerLot` n'est exercé par aucun test.** L'auteur le dit. À couvrir par un test avec base avant la mise en ligne.

## 4. Les cas de bord

**Tenus :**
- **Registre illisible** : note à l'import, échec dans l'outil, retour à l'ancienne règle.
- **Doublons** d'identifiant ou de rang : registre illisible.
- **Ligne orpheline** : bloquante.
- **Texte retiré** : `--retraits`, refusé s'il est encore un texte du jour.
- **Format des identifiants** : le même que C3.

**Défauts :**

**B1. Avant fusion : `--phrase-fixe` sans valeur, ou vide, inscrit un registre que le serveur ne sait plus lire** (`controle-textes.ts`, 215 et 184).
- Sonde : le registre relu est `null`.
- Une phrase en NFD est écrite telle quelle. La comparaison de la ligne 177 (brut contre NFC) donne alors un faux « ne se change pas ici ».
- Le socle est une commande manuelle faite une seule fois : elle doit refuser.
- Correction : normaliser en NFC et refuser la chaîne vide avant `registreDuLot`.

**B2. Avant fusion : `jour ouvert sans ligne` n'est qu'une note, et `--inscrire-entrees` inscrit alors le texte comme une ligne ordinaire.**
- La note disparaît au passage suivant, et le désaccord ne ressort qu'en ligne, par un refus.
- Correction : avec `--inscrire-entrees`, cette note fait échouer l'outil tant que le texte n'est pas déclaré sauté.

**B3. Avant fusion : les minuscules et la coupe du premier mot ne sont pas verrouillées dans les cas communs.**
- Les neuf premiers mots du fichier JSON sont sans accent.
- `toLowerCase` et `lower()` s'accordent sur le français. Les vrais risques sont ailleurs.
- Risque 1 : un `json.dumps` Python laissé à `ensure_ascii=True` change la clé de tout titre en « É… ».
- Risque 2 : `split()` sans argument coupe aussi à l'espace insécable. Sonde : « État des lieux » et la même chaîne avec une insécable donnent deux clés ; la forme NFD donne la même que la NFC.
- Correction : ajouter au fichier JSON trois cas : un premier mot à majuscule accentuée, un titre en NFD, un titre dont la première espace est insécable.

**B4. Mineur : `registreDuLot` inscrit aussi un lot `provisoire` qui passe** (`controles-textes.ts`, 1400).
- D-164 point 2 veut qu'une fiche en attente n'entre qu'une fois acceptée.
- À confirmer avec Contenu, selon la façon dont une fiche en attente figure au lot. Je n'ai pas ouvert `FORMAT.md`.

**B5. Mineur : un retrait urgent (D-164 point 3) ne part pas sans le registre.**
- Sans `--retraits` et réinscription, l'import refuse (`entrée sans texte`) et le texte fautif reste programmé.
- À écrire dans la procédure : le retrait et le registre partent ensemble.

## 5. Les tests

- **Ils prouvent ce qu'ils disent.**
  - Les verdicts attendus sont écrits à la main, fenêtre par fenêtre.
  - Le jour sauté est rejoué en deux passes et deux configurations.
  - Les clés sont recalculées sans le code du serveur.
  - L'inscription passe par l'outil, dans un dossier temporaire.
  - Le fichier JSON est comparé à ce que tire l'outil.
- **Le test 1 ne prouve pas l'identité avec le code d'avant.** Il compare le nouveau code à lui-même. Ma comparaison le confirme, mais elle n'est pas dans le dépôt. Mineur : y verser l'instantané des 24 verdicts de l'auteur.
- **Manquent** :
  - un rejet de procédure qui porte la phrase ;
  - les trois cas de B3 ;
  - l'écart (F1) ;
  - un décalage déclaré qui entre dans une fenêtre en écart, en attente de Game design.
- **Le fichier de 493 Ko est acceptable.** Les textes y sont déjà réduits à ce que C21 lit, avec un cas par ligne. Chaque régénération alourdit l'historique. Mineur : un lot de base écrit une fois et des écarts par cas le ramèneraient à quelques dizaines de Ko.

## 6. Rien ne fuit

- **Code, tests et fichier JSON** : huit gabarits de titre du lot inventé (« Tramways », « Robots »…), « Lampadaires » pour 8 textes et un titre écrit en lettres, quatre lignes inventées, la phrase inventée. Aucun sujet réel, aucune raison, aucun nom.
- **Les constats** ne citent ni forme ni phrase (test 14).
- **Le message de commit** est propre.
- **À faire vérifier par Contenu, qui seule connaît la vraie phrase** : la phrase inventée (« Cette mesure inventée retirerait tout l'article de l'essai. ») et celle du test 14 ne doivent pas en être un calque.
- **La vraie phrase passera par la ligne de commande** le jour du socle, donc par l'historique du shell de celui qui la tape. À dire dans la procédure.

## Limites

- **Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`.** Je n'ai donc vu ni le vrai lot, ni la vraie phrase, ni `FORMAT.md`, et je n'ai pas contrôlé la partie 7 que l'auteur propose.
- **Aucun test avec base.** Le comportement de l'import à 18h01, sur base neuve ou après un jour sauté ancien, est déduit de la lecture de `textes.ts` et de la fonction pure. Il n'a pas été exécuté.
- **Suite partielle** : 448 tests sur une copie, contre les 463 de l'auteur dans le worktree.
- **Les rapports de Game design et de Back-end cités par D-164 ne sont pas relus.** J'ai jugé contre le texte des décisions.
- **L'accord Python et JavaScript est raisonné, pas mesuré.** Les outils de Contenu n'ont pas été lancés.
- **Le décalage d'un rang sans condition** reste suspendu à la réponse de Game design (D-164 point 7). Je n'ai pas tranché à sa place.
- **Même modèle de fond que l'auteur sur une partie des angles** : c'est un second regard, pas un regard indépendant.
