<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : le jugement des formes à l'entrée, les corrections après la revue, le rapport de l'auteur

Tout ce que D-166 point 6 me demandait avant la fusion est fait et testé, y compris le test avec base de l'import (I5). Toutes les vérifications passent.

**Branche :** `textes-formes-a-l-entree`. Rien n'est poussé ni fusionné.

**Commits :**
- `5d74483d`, le premier tour ;
- `cafc472a`, « Textes : les corrections de la revue de code du jugement à l'entrée (D-166) ».

**Migration : non.** Le portrait et les constantes ne sont pas touchés : `git diff f0f84e79 --stat` sur `jeu/src/regles/portrait.ts` et `constantes.ts` est vide.

## Fichiers touchés (sous `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/`)

- `src/serveur/controles-textes.ts`, `src/serveur/textes.ts`, `src/serveur/journal.ts`
- `outils/controle-textes.ts`, `outils/cas-communs-c21.ts`
- `tests/socle/textes-entrees-sans-base.test.ts` (34 tests)
- `tests/socle/c21-cas-communs.json` (53 cas, 213 Ko)
- `tests/socle/c21-ancien-chemin.json` (nouveau)
- `tests/socle/textes-entrees.test.ts` (nouveau, avec base)

## Vérifications, résultats exacts

- `npx tsc -p tsconfig.json` : 0. `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle > (scratchpad) c21-controle.txt 2>&1` : code 0, relancé après le commit, « Contrôle : OK ».
- `node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 473 tests, 473 réussis, 0 échec.
- **Avec base (I5)** : `textes-entrees.test.ts` et `textes.test.ts`, dans les deux modes : 38 tests, 38 réussis.
  - PostgreSQL 16 jetable sur le port 54373, vérifié libre avant le départ, dans un dossier temporaire.
  - Démarré, testé, arrêté et effacé dans la même commande. J'ai vérifié qu'il ne reste rien.
  - Un PostgreSQL d'un autre agent tourne sur le port 54361. Je n'y ai pas touché.
- **Ancien chemin** : l'instantané de 24 verdicts sans registre est identique octet pour octet au code de `f0f84e79`. Ses constats de C21 sont maintenant dans le dépôt, et le test 1 les compare.

## Point 1 : le décalage d'un rang et le rang d'entrée

- **Condition C** : un décalage est refusé si, pour une forme du texte et une fenêtre qui le contient, l'écart passe à deux ou plus, ou si un écart déjà de deux grandit. Le lot est comparé avant et après l'ensemble des décalages déclarés ensemble.
- **Rang d'entrée** : chaque ligne du registre a une clé de plus, `rangEntree`.
  - Au socle, il vaut le rang de chaque texte, y compris pour les deux textes avancés le 23 décembre.
  - Une entrée rejugée repart de son nouveau rang. Un décalage déclaré, ou un texte servi corrigé, garde le sien.
  - Le décalage se compte depuis lui. Le retour au rang d'entrée est un décalage, soumis à la condition C.
  - Sont refusés : un texte qui n'a pas bougé depuis sa ligne, et un texte à deux rangs ou plus de son rang d'entrée.
  - Le format reste `elenchos-entrees/1`, car aucun registre n'a encore été écrit nulle part.
- **L'échange entre voisins : je l'ai vérifié, et la première version avait un défaut.** Elle traitait deux voisins qui échangent leurs rangs comme deux décalages. C'est corrigé : l'échange est reconnu en premier, et chaque texte prend le rang d'entrée de l'autre. Deux cas communs le montrent :
  - un échange de voisins où un compte bouge est refusé ;
  - un échange de voisins où rien ne bouge passe.
- **Le second décalage après un retrait urgent : l'outil ne sait pas reconnaître seul l'urgence.** Contenu le déclare donc avec `--apres-retrait T15`. L'outil vérifie la forme du cas :
  - un retrait est déclaré dans la même commande ;
  - le texte avance d'un rang depuis sa ligne, dans le sens de son premier décalage, vers la case libérée, sans la dépasser ;
  - il passe sous la seule condition C.
- **L'option B : je confirme qu'elle supprime en pratique la dispense.**
  - Un décalage fait toujours bouger le compte de la fenêtre qui commence à son rang le plus grand (elle existe toujours).
  - Cela vaut pour au moins deux formes : le premier mot du titre et le type de texte.
  - Il faudrait, pour compenser, un autre texte avec le même premier mot, le même type et la même issue. C'est presque introuvable.
- **La variante stricte** : l'outil écrit en plus ce qu'elle refuserait (« la variante stricte refuserait les décalages [...] »), sans rien en tirer. Contenu peut ainsi comparer les deux en une seule passe.

## Point 2 : l'écart

- **`ecartDeForme(a, r)`** : zéro sous trois textes ; sinon le tiers arrondi au-dessus, moins le côté le plus petit, et au moins zéro.
  - Elle est testée sur « deux pour six » et « quatre pour dix ».
  - Un test vérifie aussi qu'un écart nul équivaut aux bornes de C21, pour 0 à 15 textes de chaque côté.
- **`ecartsMaximaux`** porte sur toutes les fenêtres qui commencent à un rang écrit, donc aussi celles qui finissent après le dernier rang. Les textes sautés n'y comptent pas.
- **La note « écart de deux textes ou plus »** sort une fois par forme, à la première fenêtre de l'écart maximal. Son endroit s'écrit par exemple `premier mot du titre:fenetre:4:ecart:2`.
  - Un test la montre sur une fenêtre partielle, [4..31] dans un lot de 30 rangs.
  - Elle n'existe qu'avec un registre, pour que l'ancien chemin reste identique.
- **Les cas communs** donnent l'écart maximal de chaque forme (`attendu.ecarts`). Trois cas ont gagné une note, chacune comptée à la main dans l'explication du cas.
- **F2** : un texte inscrit qui devient un rejet de procédure reçoit la note « entrée rejugée ».

## Point 3 : l'import et la course de 18h

- **Le motif au journal** : un nouveau champ `motif`, pris dans la liste fermée `MOTIFS` (« autre » sinon). Il ne contient jamais une valeur du lot. Le test avec base le vérifie.
- **Comment l'équipe apprend un refus** : aujourd'hui, seul le porteur le peut, en lisant la ligne « textes refuses » du journal de Scalingo après le redémarrage. Les agents ne lisent pas le journal (D-052 point 3).
  - Je propose, sans l'avoir construit : une alerte au porteur sur un refus d'import, avec le mécanisme de `alerte.ts`.
  - Il faudrait un texte d'UX et un accord. Je l'estime à une heure de code.
- **La base neuve** : les jours que le registre dit sautés restent vides. Testé avec base.
- **B1** : une phrase vide, absente ou faite d'espaces est refusée ; la phrase est mise en NFC.
- **B2** : avec `--inscrire-entrees`, la note « jour ouvert sans ligne » fait échouer l'outil.
- **I4** : un registre illisible par le système vaut « illisible » et n'arrête plus le serveur. Testé avec un dossier mis à la place du fichier.
- **Trois ajouts que je n'ai pas fait relire, à confirmer :**
  - Sur un registre qui existe déjà, l'inscription demande `--premier-jour`. Sans lui, rien n'est tenu pour servi, et une correction de la règle 20 serait jugée comme une entrée.
  - Sans inscription, un registre en retard sur le lot (une ligne manque, ou n'a plus le rang ou la clé du texte) fait échouer l'outil, donc `npm run controle`. Sans ce garde-fou, une version partie avec un registre en retard laisserait un texte servi sans ligne. B2 bloquerait alors l'inscription, et le déclarer sauté ferait refuser l'import : on serait coincé.
  - Un lot provisoire n'est pas inscrit (B4, D-166 point 4).

**Le retrait urgent, lu dans le code.**
- Le retrait seul (`--retraits`) ne peut pas être bloqué par une forme : retirer une ligne ne fait rejuger aucun texte.
- Ce qui peut bloquer :
  - le texte qui prend le jour libéré : c'est une entrée, donc il est jugé ;
  - un décalage refusé par la condition C, ou un texte déplacé sans déclaration puis bloqué ;
  - les règles du lot entier.
- Dans ce cas, rien n'est inscrit et l'outil échoue, donc `npm run controle` aussi. La version ne peut pas partir, et le texte fautif reste programmé en ligne. Si une version partait sans son registre réinscrit, l'import refuserait (« entrée sans texte ») et garderait l'ancien lot.
- **Donc oui, aujourd'hui, un blocage peut retarder un retrait urgent.** Ce que les règles actuelles permettent :
  - essayer une autre réserve, une commande par réserve ;
  - décaler avec `--apres-retrait` ;
  - en dernier recours, couper le lot juste avant le texte fautif et retirer les lignes des textes suivants. Plus rien n'entre, donc C21 ne peut plus bloquer, mais les jours suivants s'ouvrent vides. Les règles du lot entier n'ont pas été essayées sur le vrai lot.
- Une vraie voie d'urgence, par exemple laisser vide un seul jour au milieu du lot, demanderait de changer le format et une décision.

**La règle de 18h : je confirme l'analyse, avec deux précisions.**
- Sans base, l'outil tient pour servi tout texte dont le jour est ouvert et qui n'est pas marqué sauté, qu'il ait une ligne ou non. Sans ligne, il le signale par une note, et l'inscription échoue désormais.
- Une déclaration `--sautes` doit être inscrite après 18h : avant, elle est refusée (« sauté avant son jour »).
- Le test avec base vérifie la règle :
  - importé avant 18h, le texte est servi, et le redémarrage d'après 18h ne change rien ;
  - après 18h sans déclaration, l'import refuse (« texte sauté non déclaré ») ;
  - avec la déclaration, le jour reste vide, et les redémarrages suivants ne changent rien ;
  - un texte servi déclaré sauté est refusé.

## Point 4 et défauts mineurs

- **B3** : trois cas communs. Le titre en NFD a la même clé que le titre normal ; un titre dont la première espace est insécable a une autre clé. C2 refuse ces deux titres.
  - Pour Contenu : couper à l'espace simple, et écrire le JSON sans échappement des accents (`ensure_ascii=False`, séparateurs compacts).
- **Instantané de l'ancien chemin** : versé au dépôt (`c21-ancien-chemin.json`).
- **Commentaire de tête** : corrigé. L'ancienne règle ne compte pas la phrase fixe.
- **Un rejet de procédure qui porte la phrase** : ajouté aux cas communs.
- **Taille du fichier des cas** : il passe à un lot de base, plus les textes récrits de chaque cas. Il pèse 213 Ko au lieu de 703 Ko, et la relecture vérifie la reconstruction.

## `FORMAT.md` partie 7, texte proposé (non ouvert)

> **Le registre des entrées (`entrees.json`, à côté du lot ; D-162, D-164, D-166).** Sans lui, ou illisible, C21 juge le lot entier, comme avant (illisible : une note, et l'outil échoue).
>
> **Format.** `{"format":"elenchos-entrees/1","phraseFixe":<chaîne non vide, en NFC, ou null>,"entrees":[{"id":"T12","rang":9,"rangEntree":9,"cle":"<8 hexa>"(,"saute":true)}]}`.
> - Aucune autre clé n'est permise ; `saute` ne vaut que `true` ; rangs entiers à partir de 1.
> - Un identifiant ou un rang en double rend le registre illisible.
> - `rangEntree` : le rang au socle, ou celui du dernier jugement à l'entrée.
>
> **Clé de formes.** Les 8 premiers caractères hexadécimaux du SHA-256 (en UTF-8) du JSON canonique de `["elenchos-formes/1", premier mot, vote.objet, issue ou null pour un rejet de procédure, porte la phrase]`.
> - Le premier mot du titre est coupé à la première espace simple (U+0020) et mis en minuscules ; le tout est en NFC.
> - Une ligne porte la phrase si elle est égale à la phrase fixe, ligne entière, en NFC.
>
> **Le jugement.**
> - Un texte du jour est : sauté (marqué à son rang) ; servi (son jour est ouvert) ; entré (ligne identique, même rang, même clé) ; ou il entre.
> - Les textes qui entrent sont jugés dans l'ordre des rangs, sur chaque fenêtre de 28 rangs qui les contient, celles qui finissent après le dernier rang comprises.
> - Les trois clauses de D-155 point 1 s'appliquent.
> - Un texte inscrit qui a changé est rejugé, avec la note « entrée rejugée ».
> - Une ligne sans texte bloque.
> - Notes : « forme vieillie » et « écart de deux textes ou plus » (`sorte:fenetre:N:ecart:E`).
> - Les constats ne citent jamais une forme.
>
> **L'écart** (D-164 point 5) : zéro sous trois textes ; sinon, le plafond du tiers de leur nombre moins le côté le plus petit, et au moins zéro.
>
> **Les déclarations** (`--deplacements`, `--apres-retrait`, `--sautes`, `--retraits`) :
> - décalage d'un rang depuis le rang d'entrée, sous la condition de D-166 point 1 ;
> - échange de deux textes déclarés, voisins compris, si aucun compte de forme ne bouge, chacun prenant le rang d'entrée de l'autre ;
> - second décalage qui comble la case d'un retrait déclaré dans la même commande ;
> - un texte qui n'a pas bougé, ou servi, est refusé.
>
> **L'import** compare les textes sautés du registre au calendrier de la base, et refuse tout désaccord ; sur une base neuve, les jours sautés restent vides.
>
> **Le socle** : une fois, à la fusion, sur le lot de `main` : `--inscrire-entrees --phrase-fixe "…" --phrase-attendue <liste de Contenu>`. Si un jour a déjà été sauté, en deux temps : inscrire, puis `--sautes … --inscrire-entrees --premier-jour …`.
>
> **Ensuite** : chaque changement du lot part avec son registre réinscrit (`--inscrire-entrees --premier-jour …`) ; sinon le contrôle échoue.

## Si Game design change les fenêtres qui comptent

- **Où cela touche le code :**
  - le jugement à l'entrée : la boucle de `jugerLesEntrees`, limitée aux fenêtres pleines ;
  - la mesure : `comptesDesFenetres`, une seule fonction, dont dépendent la note d'écart, la condition C et la vérification de l'échange. La fin des fenêtres passerait du dernier rang plus 27 au dernier rang plus 7, avec une seule constante.
- **Deux questions pour Game design :**
  - un lot de lancement de moins de 28 jours n'a aucune fenêtre pleine : il ne serait plus jugé du tout ;
  - l'échange doit-il suivre les mêmes fenêtres ?
- **Tests à reprendre** : les cas communs `6-fenetre-apres-le-dernier-rang` et `8-decalage-non-declare-rejuge` changeraient de verdict (bloqué devient passe). Il faudrait aussi recompter les autres à la main, puis régénérer le fichier JSON.
- **Temps : une heure à une heure et demie**, plus le temps pour Contenu d'adapter ses outils Python.

## Ce qui reste ouvert

- La seconde revue de code (D-166 point 6).
- Côté Contenu : la procédure, les cas communs dans ses outils Python, le passage de l'outil qui départage C et la variante stricte, et la vérification que la phrase inventée n'est pas un calque de la vraie.
- L'alerte au porteur sur un refus d'import, et une voie d'urgence pour le retrait : des propositions, à décider.
- La confirmation de mes trois ajouts du point 3.

## Limites

- **Non vérifié sur le vrai lot** : seules les fonctions ont été testées pour la condition C, la reconnaissance de `--apres-retrait` et la marche du socle en deux temps.
- **L'analyse de l'option B est raisonnée.** Aucune mesure ne l'appuie, sinon le cas de l'échange entre voisins.
- **Le temps visé de 75 minutes a sans doute été dépassé**, du fait des deux ajouts reçus en cours de route.
- **Même modèle de fond que la revue** sur une partie des angles : c'est un second regard, pas un regard indépendant.
