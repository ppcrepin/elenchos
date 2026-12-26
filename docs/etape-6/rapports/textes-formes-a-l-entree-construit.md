<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : le jugement des formes à l'entrée, construit sur une branche

**Branche :** `textes-formes-a-l-entree`, partie de `f0f84e79`. Rien n'est poussé ni fusionné.

**Commit :** un seul, `5d74483d`, « Textes : C21 juge les formes à l'entrée, avec le registre des entrées ». Le message est en français et se termine par les deux lignes demandées.

**Migration : non.**

## Fichiers touchés (chemins sous `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/`)

- **`src/serveur/controles-textes.ts`**
  - C21 a un second chemin, pris seulement si le registre est lisible.
  - Fonctions ajoutées : `portePhraseFixe`, `cleDeFormes`, `entreePasse` (les trois clauses de D-155 point 1, en entiers), `jugerLesEntrees`, `textesAPhrase`.
  - Lecture et écriture du registre : `lireEntrees` et `ecrireEntrees`.
  - `registreDuLot` prépare le registre à inscrire, et `declarer` applique ce que Contenu déclare. Elle reconnaît :
    - le décalage d'un rang ;
    - l'échange où rien ne bouge ;
    - le texte sauté ;
    - le retrait.
  - Nouveaux motifs :
    - bloquants : `entrée sans texte`, `entrée changée`, `sauté avant son jour` ;
    - notes : `forme vieillie`, `registre des entrées illisible`, `jour ouvert sans ligne`, `entrée rejugée` ;
    - refus à l'import : `texte sauté non déclaré`, `texte servi déclaré sauté`.
- **`src/serveur/textes.ts`**
  - L'import lit `entrees.json` à côté du lot.
  - Dans la transaction, `desaccordsDesSautes` compare les textes sautés du registre au calendrier de la base, et refuse au moindre désaccord.
- **`outils/controle-textes.ts`** et **`outils/controle.ts`**
  - Options ajoutées : `--entrees`, `--inscrire-entrees`, `--phrase-fixe`, `--deplacements`, `--sautes`, `--retraits`, `--phrase-attendue`.
  - Le registre n'est écrit que si tout le contrôle passe.
- **`outils/cas-communs-c21.ts`** (nouveau) : 45 cas inventés. Chaque verdict attendu est écrit à la main et compté fenêtre par fenêtre.
- **`tests/socle/c21-cas-communs.json`** (nouveau, 493 Ko) : les mêmes cas, pour les outils Python de Contenu. Il est tiré de l'outil, et un test vérifie qu'il est à jour.
- **`tests/socle/textes-entrees-sans-base.test.ts`** (nouveau, 24 tests) :
  - les tests 1 à 15 ;
  - le jour sauté en deux passes ;
  - les clés de formes recalculées sans le code du serveur ;
  - l'inscription réelle par l'outil, dans un dossier temporaire.

La phrase des tests et du code est inventée. La vraie phrase n'est que dans le registre, passée par `--phrase-fixe` le jour du socle.

## Vérifications, résultats exacts

- `npx tsc -p tsconfig.json` : code 0. `npx tsc -p tsconfig.interface.json` : code 0.
- `npm run -s controle > (scratchpad) c21-controle.txt 2>&1` : code 0, relancé après le commit. La sortie dit :
  - « Contrôle : OK (types, secrets dans les fichiers et l'historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes) » ;
  - pour le vrai lot, « Entrées : aucun registre ; C21 juge le lot entier ».
- `node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 463 tests, 463 réussis, 0 échec.
- `jeu/src/regles/portrait.ts` et `jeu/src/regles/constantes.ts` sont intacts : leur `git diff f0f84e79 --stat` est vide. Aucun fichier de migration n'est touché.
- **L'ancien chemin est identique.** J'ai fait un instantané de 24 verdicts sur des lots inventés, sans registre, avant et après les changements : les deux sorties sont identiques octet pour octet (`cmp`).

## Les trois réponses demandées par D-164 point 7

**1. Comment le serveur distingue un texte servi d'un texte sauté.**
- C'est Contenu qui déclare un texte sauté (`--sautes T35`). Sa ligne au registre porte alors `"saute": true` à son rang. Un tel texte n'est ni jugé ni compté pour les formes, et il compte toujours pour C20, C23 et C25.
- **Le contrôle sans base** connaît le premier jour et l'heure. Un texte dont le jour est ouvert est tenu pour servi, sauf s'il est marqué sauté. Deux garde-fous :
  - un texte sauté dont le jour n'est pas encore ouvert bloque (`sauté avant son jour`) ;
  - un texte d'un jour ouvert sans ligne à son rang donne une note (`jour ouvert sans ligne`) : c'est peut-être un texte sauté oublié.
- **L'import** tranche avec la base. Il sait quels jours ouverts sont restés vides (le calcul de C30), et refuse si le registre dit autre chose. Une erreur de déclaration donne donc un refus, jamais un passage.
- Pourquoi la base et pas l'horloge seule : une inscription faite à 17h59 et un import fait à 18h01 ne voient pas les mêmes jours ouverts. La base est la seule à savoir ce qui a vraiment été servi.

**2. Comment le registre inscrit les deux dispenses sans rejuger.**
- Contenu les déclare avec `--deplacements`. Le registre ne reconnaît que deux cas :
  - **le décalage d'un rang** : le texte est à un rang de plus ou de moins que sa ligne ;
  - **l'échange** : deux textes déclarés prennent chacun le rang de l'autre, et l'outil vérifie qu'aucun compte de forme ne bouge, dans aucune fenêtre de 28 rangs (sans compter les textes sautés).
- Conditions communes : la clé de formes n'a pas changé, le texte n'est ni servi ni sauté, et il ne va pas vers un jour ouvert.
- La ligne prend alors le nouveau rang, sans rejuger. Tout autre déplacement déclaré est refusé.
- Sans déclaration, un texte déplacé, ou dont l'issue a changé, est rejugé comme s'il entrait. Une note `entrée rejugée` le signale, ce qui donne à Contenu sa ligne de signalement.
- Un changement de jour est un retrait suivi d'une entrée : la ligne d'un texte qui n'est plus du jour se retire avec `--retraits`. Sans cela, une ligne orpheline bloque.
- Les autres comptes de D-159 point 3 (D-028, tensions, commissions) restent à l'outil de Contenu. Le registre ne vérifie que les formes.

**3. La version en ligne porte-t-elle tout le lot accepté ? Non.**
- `origin/mise-en-ligne` (commit du 25 décembre) porte 27 textes du jour. `main` en porte 30.
- Les 27 sont identiques : même identifiant, même rôle, même rang, même empreinte. `main` en ajoute 3.
- Le socle doit donc se tirer **une fois, au moment de la fusion, du lot de `main` tel qu'il passe le contrôle sans registre**, et pas de `mise-en-ligne`. Cela corrige le plan de mon rapport précédent.
- Pour ce comptage, j'ai lu le lot par un script qui ne fait que comparer et n'affiche que des nombres, comme le fait l'outil de contrôle.
- La commande du socle : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --inscrire-entrees --phrase-fixe "<la chaîne>" --phrase-attendue <les identifiant:rang de Contenu>`. Toute différence avec la liste de Contenu fait échouer, et alors rien n'est inscrit.
- Recoupement déjà fait : sur le vrai lot, avec la vraie phrase (67 caractères), le serveur reconnaît **le même nombre de textes que Contenu** (nombre retiré de cette copie : le porteur joue). Je n'ai vu que ce nombre, pas les identifiants.

## La partie 7 de `FORMAT.md` (sous `jeu/textes/`, non ouverte) : à ajouter

- **Le registre `entrees.json`**, à côté du lot. Format :
  - `{"format":"elenchos-entrees/1","phraseFixe":<chaîne non vide, ou null>,"entrees":[{"id":"T12","rang":9,"cle":"<8 hexa>"(,"saute":true)}]}` ;
  - aucune autre clé ; `saute` ne vaut que `true` ;
  - un identifiant ou un rang en double rend le registre illisible ;
  - registre absent : la règle sur le lot entier ; illisible : la même règle, une note, et l'outil échoue.
- **La clé de formes** : les 8 premiers caractères hexadécimaux du SHA-256 (UTF-8) du JSON canonique de `["elenchos-formes/1", premier mot du titre (coupé à la première espace, en minuscules), vote.objet, issue ou null pour un rejet de procédure, porte la phrase (booléen)]`.
- **La phrase** : la ligne entière, en NFC, égale à la chaîne ; jamais comptée pour un rejet de procédure.
- **Les deux chemins de C21**, les nouveaux motifs ci-dessus, les options de l'outil et la commande du socle.

## Ce qui reste ouvert

- **Le test de concordance de la phrase**, par Contenu, avec `--phrase-attendue` contre son fichier.
- **Le socle**, tiré une fois du lot de `main` à la fusion, puis le commit de `entrees.json` par Contenu.
- **Le test 15 côté Python** : faire rendre aux outils de Contenu les mêmes clés et les mêmes constats sur `tests/socle/c21-cas-communs.json`.
- **La question laissée à Game design par D-164 point 7** : aujourd'hui, un décalage d'un rang déclaré est dispensé sans condition. Si Game design dit non, il suffit d'ajouter dans `declarer` la même vérification que pour l'échange.
- Les réglages `entreeChangee` et `servisExemptes` restent disponibles. Leurs valeurs par défaut suivent D-164.
- La mise à jour de `FORMAT.md` partie 7, décrite plus haut.
- La revue de code, puis la relecture par Cohérence et par le Vérificateur.

## Limites

- **Aucun test avec base n'a tourné** : il faudrait un serveur PostgreSQL, donc un processus détaché, ce qui est interdit. Le refus à l'import n'est testé qu'à travers la fonction pure `desaccordsDesSautes`. Son branchement dans `importerLot` n'est pas exercé.
- **Course de 18h** : une inscription faite juste avant l'ouverture et un import fait juste après donnent un refus. C'est le sens sûr, mais la mise en ligne reste bloquée jusqu'à correction.
- **La clé n'a pas de sel**, sur un petit espace de valeurs : qui lit le registre peut retrouver l'issue de chaque texte. Le niveau de confiance est le même que pour le lot posé à côté.
- **Minuscules** : JavaScript (`toLowerCase`) et Python (`lower()`) diffèrent sur de rares caractères, hors du français courant. Les cas communs n'ont pas de premier mot accentué. Un test TypeScript en a un, mais il n'est pas dans le fichier JSON.
- **La vérification de l'échange ne couvre que les formes.**
- **La note `jour ouvert sans ligne`** ne sait pas distinguer un texte servi d'un texte sauté non déclaré : seul l'import tranche.
- **Le fichier JSON est gros** (493 Ko), parce que chaque cas porte ses textes en entier.
- **Chaque forme est jugée seule.** Ce que le joueur perçoit quand les trois formes vont ensemble n'est pas contrôlé (limite connue de D-164).
- **Le temps visé de 90 minutes a été dépassé**, du fait des trois mises à jour reçues en cours de route et de D-164.
