<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 2 : la seconde revue de code

## Verdict

**Bon à fusionner.** Les sept défauts et les points mineurs de la première revue sont corrigés. Je ne trouve aucun défaut nouveau qui bloque. Il reste quatre remarques mineures, à traiter au lot 4 ou 5.

Rien n'a été exécuté : tout vient de la lecture du code. Le « 417 sur 417 » est celui de l'auteur, je ne l'ai pas rejoué.

Les chemins sont sous `.claude/worktrees/agent-a39bf03f17ea034cc/jeu/`.

## Les défauts de la première revue, un par un

| Défaut | État | Où |
|---|---|---|
| 1. Phrase invisible | Corrigé | `src/serveur/raison-ecrite.ts`, lignes 83 à 87 et 114 ; test, lignes 138 à 146 |
| 2. Tirage au hasard | Corrigé | test, lignes 340 à 349 et 368 à 394 |
| 3. Chiffres arabes, persans, devanagari | Corrigé | `raison-ecrite.ts`, lignes 122 à 124 et 216 ; test, lignes 194 à 200 |
| 4. Seuil de 9 chiffres | Corrigé | `raison-ecrite.ts`, ligne 100 ; test, lignes 178 à 192 |
| 5. Repli sans `Intl.Segmenter` | Corrigé | `public/phrase-ecrite.js`, ligne 48 ; `raison-ecrite.ts`, ligne 49 ; test, lignes 419 à 441 |
| 6. Le 1 et les lettres triplées | Corrigé | `raison-ecrite.ts`, lignes 35 à 39 et 133 à 137 ; test, lignes 232 à 249 |
| 7. Entrée en émoji seul | Réglé pour cette liste | `src/serveur/injures.ts` ; test, lignes 32 et 258 |
| Mineurs : apostrophes U+02BC et U+02BB | Corrigé | `raison-ecrite.ts`, lignes 97 et 128 ; test, lignes 216 et 298 |
| Mineurs : chiffrement dans `crypto.ts` | Corrigé | `src/serveur/crypto.ts`, lignes 149, 159 et 203 à 224 |
| Mineurs : en-tête daté | Corrigé | `crypto.ts`, lignes 10 à 12 |

Détails utiles :

- **Défaut 1.** Un signe qui porte U+200D ou U+FE0F sans émoji ni touche est refusé. « a\u200D », « 1\uFE0F » et « Quel c\u200Don » sont refusés « lignes ». 🏳️‍🌈, ❤️‍🔥, ©️ et 1️⃣ passent.
- **Défaut 2.** Le mulberry32 est exact : je l'ai comparé ligne à ligne à la forme de référence. Les graines sont fixes, donc le test rend toujours le même résultat. L'assertion finale exige les six motifs et « passe ».
- **Défaut 3.** La seconde forme garde les chiffres de toutes les écritures. Elle couvre donc aussi celles que je n'avais pas lues dans la table.
- **Défaut 7.** Le démarrage reste arrêté par une entrée en émoji seul, et l'auteur le dit. La liste n'en a aucune : le test la charge à la ligne 32, et tout le fichier échouerait sinon.

## Les quatre points à regarder de près

**La double lecture du 1.** Pas de défaut.
- Coût : deux lectures au plus par mot de la phrase, contre 370 entrées. C'est négligeable, même à 18h.
- Faux refus : je n'en trouve pas d'ordinaire. « 1er », « A1 », « H1N1 », « L1 », « 11e » ne donnent aucun mot de la liste.
- Côté pseudos, la règle des 3 signes protège : « A1 » ne refuse pas pour « Al ».

**La seconde forme pour les chiffres.** Pas de défaut.
- Pour des chiffres ordinaires, elle rend le même résultat que la première. Elle n'ajoute donc aucun refus sur un texte français.
- Un numéro qui mêle chiffres arabes et chiffres ordinaires est maintenant refusé aussi.

**L'erreur à l'import sans `Intl.Segmenter`.** Pas de défaut.
- `crypto.ts` n'importe de `raison-ecrite.ts` qu'un type (ligne 19), effacé à l'exécution. Le serveur d'aujourd'hui ne charge donc pas le contrôle : rien ne change au démarrage avant le lot 4.
- Le test lance un Node à part sans réglage hérité. Avec Node 22.24.0 (`package.json`, ligne 7), les fichiers `.ts` s'y chargent seuls.
- Le test compare le message d'erreur mot pour mot : un échec pour une autre cause ne passerait pas pour un succès.

**Le déplacement du chiffrement.** Rien ne change pour les réponses existantes.
- J'ai comparé à `jeu/src/serveur/crypto.ts`, la version sans ce lot.
- `chiffrerOctets`, `dechiffrerOctets`, `chiffrerReponse`, `dechiffrerReponse`, `chiffrerPourquoi`, `dechiffrerPourquoi` et les deux lieux sont identiques, caractère pour caractère.
- Les deux fonctions d'octets sont de nouveau privées. Aucun autre fichier de `src/` ne les appelle.
- Seule nouveauté à l'exécution : `crypto.ts` importe `OCTETS_MAX` depuis `public/phrase-ecrite.js` (ligne 18). Voir la remarque 3.

## Les tests testent-ils ce qu'ils disent ?

Oui, sauf un commentaire (remarque 1).
- Les tests du bourrage fabriquent leurs chiffrés à la main avec `node:crypto` (lignes 446 à 452). Ils prouvent donc la forme, les données associées et le bourrage sans passer par le code du jeu.
- Le test « même corpus, écran et serveur » compare toujours un module à lui-même. Il le dit, et le passage WebKit est remis au lot 5.
- Le test du fichier de types ne compare que les noms. Il le dit aussi.

## Remarques mineures (aucune ne bloque)

**1. Un commentaire de test promet plus que le test.** `tests/socle/raison-ecrite-sans-base.test.ts`, ligne 235.
- Le commentaire dit « tous les 1 d'un mot se lisent pareil ». Le mot testé n'a qu'un seul 1.
- Correction : ajouter un mot à deux 1. Par exemple, avec la liste `['iol']`, « Quel 1o1 » doit passer ; avec `['lol']` ou `['ioi']`, il doit être refusé.

**2. Trois années ou une date suivie d'une heure sont refusées.** `raison-ecrite.ts`, ligne 100.
- « 2026 - 2027 - 2028 » fait 12 chiffres séparés par trois signes au plus : refusé « chiffres ».
- « Le 12-05-2027 18h » fait 10 chiffres : refusé aussi.
- C'est rare, et conforme au seuil choisi. Pas de correction demandée : à noter pour le message à l'écran (UX) et pour la mesure sur les comptes rendus prévue par D-154 point 12.

**3. La taille du chiffré dépend d'une constante de l'écran.** `crypto.ts`, lignes 18, 146 et 147.
- Si quelqu'un change `OCTETS_MAX` pour l'écran, la longueur de 351 octets change, et les phrases déjà chiffrées ne s'ouvrent plus.
- Le test tient ce risque : il exige 320 (ligne 98) et 351 (ligne 455).
- Correction : une ligne de commentaire à côté de `OCTETS_MAX` dans `public/phrase-ecrite.js`, ligne 20 : « changer cette valeur change le format chiffré ».

**4. Le contrôle « aucun journal » ne lit plus le fichier qui chiffre.** Test, ligne 358.
- Il lit `raison-ecrite.ts` et `phrase-ecrite.js`. Le chiffrement de la phrase est maintenant dans `crypto.ts`.
- Correction : ajouter `join(SERVEUR, 'crypto.ts')` à la liste de la ligne 358.

## Décisions antérieures touchées

- **Plan 1.6** : le seuil passe de 6 à 9 chiffres. Le code l'écrit comme un choix de l'orchestrateur (`raison-ecrite.ts`, lignes 17 et 18). Ce n'est pas une décision du journal.
- **D-154 point 12** : le 1 lu des deux façons et les lettres triplées sont marqués « provisoire » dans le code et dans les titres des tests. L'émoji du doigt d'honneur reste ouvert.
- **D-154 point 11** : tenu. Rien de la phrase n'est gardé.
- **D-154 point 1** : le défaut de la carte vide est fermé.

## Limites

- **Rien n'a été exécuté** : ni les tests, ni `tsc`, ni `controle`. Je n'ai pas d'outil pour cela.
- **Je n'ai pas vu le diff du commit `2b0a2544`.** J'ai lu l'état final des six fichiers, et comparé `crypto.ts` à la version du dossier principal.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md`** dans le temps donné. Ma définition le demande. Je m'appuie sur ma première revue pour D-154.
- **Je n'ai pas lu `src/regles/cercle.ts` ni `confusables.ts`** cette fois. Ce que je dis de `pseudoComparaison` vient de la première revue et des tests.
- **Le tirage au hasard** : je n'ai pas calculé que chaque motif sort bien avec les graines 1 et 2. Je m'en remets au passage déclaré par l'auteur. La probabilité la plus faible est celle du motif « chiffres ».
- **La liste des blancs invisibles n'est pas fermée.** U+2800 est ajouté, mais Unicode a d'autres signes qui s'affichent vides selon la police (par exemple U+1D159). C'est inhérent à un filtre par liste.
- **D'autres apostrophes classées « lettres »** existent (U+02B9, U+A78C). Je n'ai pas vérifié si la table des lettres imitées les ramène à l'apostrophe. Il faut les copier-coller : c'est rare.
- **Je n'ai pas jugé les mots de la liste** : c'est l'affaire de Juridique. Les refus de « FDP », « PD » ou « Gogol » signalés par l'auteur sont à lui transmettre.
- **Le compte de WebKit sous iOS 15** n'est toujours pas vérifiable ici.
- **À voir avec de vraies personnes** : les messages des motifs « lien », « lignes » et « chiffres » quand la cause est un point sans espace, un « @ » dans un mot, ou une suite d'années.
- Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`. Je n'ai rien écrit.
