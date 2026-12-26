<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 2 : la revue de code

## Verdict

**À corriger avant fusion.** Trois corrections courtes (défauts 1 à 3) et un choix à faire trancher (défaut 4).

- Le chiffrement est juste et je n'y trouve aucun défaut.
- `crypto.ts` ne court aucun risque : seuls deux `export` et un commentaire changent.
- Aucune phrase ne fuit dans une erreur ou un journal.
- Rien n'a été exécuté : tout vient de la lecture du code.

Les chemins sont sous `.claude/worktrees/agent-a39bf03f17ea034cc/jeu/`.

## Défauts importants (à corriger avant fusion)

**1. Une phrase invisible est acceptée.** `src/serveur/raison-ecrite.ts`, lignes 68 et 92 à 101.
- Le joint U+200D et le sélecteur U+FE0F sont permis partout, pas seulement dans un émoji.
- `examinerPhrase('\u200D', …)` rend donc `ok: true` avec une phrase que personne ne voit. Même chose pour `'\uFE0F'` seul.
- Le blanc braille U+2800 passe aussi : il n'est ni une espace ni un « invisible » pour Unicode.
- Conséquence : une réponse porte la marque « raison écrite » avec une carte vide. D'après D-154 point 1, elle n'a alors plus de jumeau.
- Correction :
  - un signe qui contient U+200D ou U+FE0F doit contenir un émoji (`\p{Extended_Pictographic}`) ou être une touche (`[0-9#*]\uFE0F?\u20E3`) ;
  - ajouter U+2800 aux interdits ;
  - trois tests : `'\u200D'`, `'\uFE0F'` et `'\u2800'` refusés « lignes ».
- Le test « Quel c\u200Don » (ligne 176 du test) attend aujourd'hui « mot ». Il attendra « lignes ».

**2. Le tirage au hasard du test ne tire pas ce qu'il croit.** `tests/socle/raison-ecrite-sans-base.test.ts`, lignes 291 à 302.
- `graine * 1103515245` dépasse 2^53 dès le deuxième tirage, donc les bits bas sont perdus.
- Par le calcul : `graine` est presque toujours paire, et l'alphabet a 34 entrées. Les rangs impairs ne sortent presque jamais : « . », « @ », « / », le retour à la ligne, U+200D, l'accent combinant, l'étiquette, la famille.
- Les longueurs tirées sont presque toujours des multiples de 8.
- Même avec un bon tirage, 6 entrées sur 34 donnent « lignes ». Les filtres 4 à 7 ne sont donc presque jamais atteints.
- Le test dit « l'examen ne lève jamais d'erreur, quelle que soit la phrase » et ne le montre pas.
- Correction :
  - un générateur exact (`Math.imul`, ou mulberry32) ;
  - deux alphabets, l'un sans caractère refusé, pour atteindre les filtres ;
  - une assertion que chacun des six motifs et le cas « passe » sortent au moins une fois.

**3. Un numéro en chiffres arabes ou persans passe.** `raison-ecrite.ts`, lignes 104 à 106 et 185.
- `SUITE_DE_CHIFFRES` lit la forme après `pseudoComparaison`.
- La table des lettres imitées (`src/regles/confusables.ts`, lignes 81, 101, 147) change U+0661 en « l », U+0665 en « o », U+0667 en « v ». Même chose pour U+06F1, U+06F5, U+06F7 et le zéro devanagari.
- « ٠٦١٢٣٤٥٦٧٨ » n'a donc plus six chiffres de suite.
- Correction : chercher la suite de chiffres aussi sur la forme d'avant le squelette (retraits, puis NFKC, puis retrait des `\p{Mn}`), et refuser si l'une des deux formes la contient. Un test avec ce numéro.
- Gravité réelle faible en France, mais c'est un contournement que le code prétend fermer.

**4. Un refus à tort fréquent en débat : les grands nombres.** `raison-ecrite.ts`, ligne 79 ; tests lignes 168 et 169.
- « 100 000 logements », « 500 000 emplois », « Le budget 2026-2027 » sont refusés.
- C'est conforme au plan (1.6) et l'auteur le dit. Mais sur des textes de loi, ces phrases sont ordinaires.
- Le but de la règle est le téléphone : 10 chiffres, ou 9 après « +33 ».
- Je recommande de passer le seuil de 6 à 9 chiffres (`{8,}` au lieu de `{5,}`).
  - « 06 12 34 56 78 », « +33 6 12 34 56 78 » et « 6 12 34 56 78 » restent refusés.
  - « 100 000 », « 2026-2027 » et « 1 500 000 » passent.
  - Seul « 100 000 000 » resterait refusé.
- Cela modifie le plan 1.6, pas une décision. À trancher par délégation avant le lot 5. La fusion peut se faire sans, si le choix est noté ouvert.

## Défauts modérés

**5. Le test « même corpus, écran et serveur » compare une fonction à elle-même.** Test, lignes 316 à 330.
- `interfaceJs` charge le même module, et le test le dit honnêtement.
- Deux choses ne sont pas prouvées :
  - le repli sans `Intl.Segmenter` (`public/phrase-ecrite.js`, ligne 48) n'est jamais exécuté, donc « compte plus, jamais moins » n'est pas testé ;
  - le compte de WebKit n'est pas vérifié : il est remis au lot 5.
- Correction : exporter le repli (`signesParPointsDeCode`) et tester sur le corpus qu'il compte au moins autant. Garder le corpus pour le passage WebKit du lot 5.
- Le test du fichier de types ne compare que les noms, pas les signatures.

**6. Le « 1 » lu seulement comme un « i » est figé comme une règle.** `raison-ecrite.ts`, ligne 24 ; test, lignes 198 et 199.
- Le code et le test citent une « consigne de Juridique ».
- Je ne la trouve pas dans la partie « Trois consignes à transmettre » : la consigne 2 y est « rien de gardé », la 3 est pour UX.
- D-154 point 12 tient ouverts « lettres triplées » et « le 1 lu aussi comme un l ».
- Les titres des tests (« consigne 2 », « consigne 3 ») ne suivent pas la numérotation de ce fichier.
- Correction : citer la vraie source, et marquer ces deux comportements « provisoires, D-154 point 12 ».
- Lire le 1 des deux façons coûte quelques lignes : essayer les deux lectures de chaque mot.

**7. Une entrée de liste en émoji seul arrête le démarrage.** `raison-ecrite.ts`, lignes 157 à 164.
- `motsInterdits` lève une erreur pour une entrée sans lettre ni chiffre.
- C'est un bon réflexe. Mais D-154 point 12 tient ouvert « l'émoji du doigt d'honneur » : si la liste de Contenu le contient, le serveur ne démarre pas.
- À régler avec le commit de la liste : soit l'entrée est retirée, soit le filtre apprend les émojis (aujourd'hui `MOT` les ignore).

## Défauts mineurs

- **Apostrophes classées « lettres »** (U+02BC, U+02BB) : `MOT`, ligne 80, les garde dans le mot. « lʼenculé » écrit avec U+02BC passe. Il faut copier le caractère, donc c'est rare. Correction : les retirer de `MOT`, ou les changer en apostrophe dans `formeDuFiltre`.
- **« s@lope » rend le motif « lien », pas « mot »** : tout « @ » est refusé à la ligne 184, avant le filtre de mots. La substitution « @ pour a » ne sert qu'aux pseudos et à la liste. Sans danger, mais le message à l'écran sera faux. À dire à UX.
- **« M.Dupont », « Oui.Non », « p.ex. » rendent « lien »** : conforme au plan, déclaré par l'auteur. Le message devra dire « mets une espace après le point ». À dire à UX.
- **`chiffrerOctets` devient publique** (`crypto.ts`, ligne 138) : un futur appelant peut chiffrer n'importe quoi à n'importe quel « lieu » avec la clé des réponses. Deux écoles :
  - exporter, comme ici ;
  - mettre `chiffrerEcrite` dans `crypto.ts`, à côté de `chiffrerPourquoi`.
  
  Je préfère la seconde, car la liste des lieux reste fermée dans un seul fichier. Non bloquant.
- **Aucun contrôle au démarrage que le serveur a `Intl.Segmenter`** : sans lui, il compterait en points de code sans rien dire. Correction : une ligne dans `raison-ecrite.ts`, qui lève une erreur à l'import.
- **L'en-tête de `crypto.ts`** ne date pas l'ajout. Détail.

## Ce qui est juste

**Chiffrement** (`raison-ecrite.ts`, lignes 197 à 227).
- L'IV fait 12 octets, tiré au hasard à chaque appel.
- Les données associées valent « elenchos-jeu:ecrite:{joueur}:{texte} », distinctes de celles des réponses. Le test les vérifie par un chiffré fait à la main.
- Le bourrage : 2 octets de longueur, puis des zéros. À l'ouverture : longueur de 1 à 320, zéros vérifiés, UTF-8 strict.
- La longueur est toujours 351 octets. La version de clé est 1, vérifiée.
- Une clé illisible lève une erreur sans contenu.
- La même clé sert trois usages, séparés par les données associées et par la longueur. Le volume est très loin de la limite d'un IV au hasard.

**`crypto.ts`.** Comparé à `jeu/src/serveur/crypto.ts` : deux `export` et un commentaire. Aucun comportement ne change.

**Fuites.**
- Les erreurs disent « phrase » ou le rang d'une entrée, jamais un contenu.
- Le module n'importe aucun journal.
- La garantie réelle se jouera dans la route, au lot 4.

**Compte.** Un seul module pour l'écran et le serveur. La normalisation est idempotente. L'ordre des motifs est celui du plan.

**Consigne 1 de Juridique** (apostrophe et trait d'union) : tenue et testée. **Consigne 2** (rien de gardé) : tenue dans ce module.

## Les écarts déclarés par l'auteur

| Écart | Avis |
|---|---|
| 1. Module en JavaScript dans `public/`, importé par le serveur | Juste. Mieux que les deux copies du plan. Reste le défaut 5. |
| 2. Deux fonctions exportées dans `crypto.ts` | Acceptable. Voir ma préférence plus haut. |
| 3. Forme élargie pour les filtres (NFKC, squelette) | Juste et nécessaire. Effet de bord : le défaut 3. |
| 4. Séparateur de 0 à 3 signes, tous les tirets | Juste. |
| 5. Tous les invisibles refusés, drapeaux à étiquettes permis | Juste. Trop large sur U+200D et U+FE0F : le défaut 1. |
| 6 a. Substitutions seulement dans un mot qui a une lettre | Juste : « 154 députés » le prouve. |
| 6 b. Trois lettres ou plus valent une ou deux | Juste. |
| 7. Suites de mots, rien de journalisé | Conforme à D-154 point 11. |
| 8. « lignes » couvre aussi les invisibles | Acceptable. Le mot à l'écran devra le dire (UX). |

**Sur 6 b :** je ne propose pas de lire aussi deux lettres comme une. « salle » deviendrait « sale » et serait refusé avec les suites en « sale … ».

**Contournements simples qui restent**, inhérents au mot entier et déjà acceptés comme « un minimum » :
- un caractère collé : « connard2 », « Inès2 » ;
- une lettre doublée : « connaard » ;
- un I majuscule pour un l ;
- « sale_con », « c*n ».

## Décisions antérieures touchées

- **Plan 1.6** (seuil de 6 chiffres) : le défaut 4 propose 9. Ce n'est pas une décision du journal.
- **D-154 point 12** : le défaut 6 touche deux points tenus ouverts (lettres triplées, le 1 comme un l). Le défaut 7 touche un troisième (l'émoji).
- **D-154 point 1** : le défaut 1 crée une carte sans jumeau et sans texte visible.
- **D-154 point 11** : tenu.

## Limites

- **Rien n'a été exécuté** : ni les tests, ni `tsc`. Les défauts 1 et 3 viennent de la lecture du code. Le défaut 2 vient d'un calcul à la main sur les nombres flottants. Les trois sont à confirmer par un test avant correction.
- **Lecture partielle des sources.**
  - De `docs/decisions.md`, je n'ai lu que D-154 points 1 à 4, 11 et 12. Je n'ai pas lu `docs/projet.md`. Ma définition demande de tout lire : pas fait dans le temps donné.
  - Du rapport de Juridique, j'ai lu la partie « Trois consignes » et fait une recherche par mots. Le défaut 6 (« source introuvable ») repose sur cette recherche, pas sur une lecture entière.
  - Je n'ai pas vu le brief donné à l'auteur.
- **La table des lettres imitées** n'a été lue qu'en partie. D'autres chiffres d'autres écritures peuvent avoir le même effet que le défaut 3.
- **Le compte de WebKit sous iOS 15** n'est pas vérifiable ici.
- **Le seuil de 9 chiffres** est mon jugement, pas une mesure. Le passage de la liste et des filtres sur les comptes rendus de l'Assemblée, déjà prévu par D-154 point 12, dirait la vraie fréquence des refus à tort.
- **À voir avec de vraies personnes** : les messages des motifs « lien » et « lignes » quand la cause est un point sans espace ou un caractère collé.
- Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`. Je n'ai rien écrit.
