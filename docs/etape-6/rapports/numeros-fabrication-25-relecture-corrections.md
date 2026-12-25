<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Les numéros de fabrication à 25 : la relecture des corrections

## Verdict : OK avec corrections

Les trois constats de la revue sont traités sur le fond, et les nouveaux cas testent bien la frontière 24/25. Il reste une ligne de commentaire à 168 signes, que la revue demandait justement de recouper (constat 1 ci-dessous), et trois retouches mineures. Rien ne touche au comportement du serveur : le commit `7c6355c` ne change que des commentaires, des tests et un paragraphe de documentation.

Je n'ai lancé aucun test : tout vient de la lecture de `git show 7c6355c` et des fichiers de `(copie de l'intégration 4)`.

## Constats

**1. À corriger : une ligne de 168 signes reste dans `revelation.ts`.**
- `jeu/src/serveur/routes/revelation.ts:127` : « qu'aucune ne les portait). Le numéro s'écrit ici, […] part sur TestFlight, jamais » fait 168 signes. Le paragraphe a été recoupé jusqu'à la ligne 126, pas au-delà.
- C'est le second point du constat 8 de la revue, traité dans `entree.ts` mais à moitié ici.
- Correction : recouper les lignes 127 à 130 (aucun mot à changer).
- Le contrôle du dépôt ne le voit pas : il ne mesure visiblement pas la longueur des lignes.

**2. Mineur : deux lignes dépassent 120 d'un à trois signes.**
- `jeu/src/serveur/routes/entree.ts:88` : 123 signes (ligne nouvelle).
- `jeu/src/serveur/routes/revelation.ts:125` : 121 signes (ligne nouvelle).
- Les deux fichiers ont déjà des dizaines de lignes entre 121 et 128 signes : c'est dans leur habitude, pas dans la lettre de la règle. À recouper en même temps que le constat 1 si l'on veut la lettre.

**3. Mineur : le paragraphe ajouté à la règle redit ce que la revue a fait retirer du code.**
- `jeu/DECISIONS-TECHNIQUES.md:228` : « dans la version du dimanche 27 (intégration 4) : la fabrication 25, qui part juste après elle, est la première qui reçoit ces deux formes ».
- La revue (constat 8, premier point) a fait retirer des commentaires « la fabrication du 27 décembre », parce que c'est une date à venir et que l'exécution peut prendre le numéro 26. Les commentaires du code sont maintenant justes dans tous les cas ; ce paragraphe ne l'est que si tout se passe comme prévu.
- Le 27 est bien le plan écrit (`docs/etape-6/sortie/note-mise-en-ligne.md:56`). Ce n'est donc pas faux aujourd'hui, seulement fragile.
- Proposition : « **Écrits à 25 le 25 décembre 2026** (intégration 4) : 25 est le prochain numéro d'exécution d'`app-testflight.yml` ce jour-là (la 24 est la dernière). Une application reçoit ces deux formes à partir de la fabrication 25 ; la 24 ne les reçoit pas (revue de code des numéros de fabrication). »

**4. Mineur : un message d'assertion daté, et une asymétrie entre les deux fichiers de tests.**
- `jeu/tests/socle/defi-arrete.test.ts:54` : `connaitDefiArrete({ fabrication: 999_999_999 }, null)` attend `false`, avec le message « aucune fabrication ne le connaît encore ». L'assertion passe `null` explicitement, elle reste juste ; seul le mot « encore » ne l'est plus. Proposition : « sans numéro écrit (`null`), aucune ».
- `phrase-semaine.test.ts:676-678` teste la fonction avec sa valeur par défaut à 24, 25 et 999 999 999. `defi-arrete.test.ts:47-58` n'a pas l'équivalent : toutes ses assertions passent `null` ou 42. La frontière réelle y est quand même couverte par HTTP (constat 6). Trois lignes sur le même modèle rendraient les deux fichiers symétriques ; ce n'est pas nécessaire.

**5. Constat 1 de la revue : traité, aux trois endroits.**
- `jeu/tests/socle/phrase-semaine.test.ts:676-678` : 24 rend `false`, 25 rend `true`, 999 999 999 rend `true`.
- `jeu/tests/socle/phrase-semaine.test.ts:622` : `D_AVANT` porte `'24'` à la place de `'999999999'`.
- `jeu/tests/socle/defi-arrete.test.ts:174-181` : `[undefined, '1', '24']` attend `dehors`, `['25', '26']` attend `defi_arrete`. Le titre du test dit maintenant « d'avant la fabrication 25 […] à partir de la 25 ».
- L'en-tête du fichier (`defi-arrete.test.ts:12`) dit « la 25 » au lieu de « encore aucune » : c'est le troisième point du constat 8.

**6. La frontière 24/25 est bien testée, par HTTP et par la vraie constante.**
- Aucun des nouveaux cas ne passe de seuil en argument : ils traversent `serveur.ts:370-371` (lecture de l'en-tête), puis la valeur par défaut des deux constantes. Un retour à `null`, ou un 26 écrit par erreur, ferait échouer le cas 25. Un 24 ferait échouer le cas 24.
- `defi-arrete` : la boucle tourne dans les deux modes (`roles` et `repli`), ce qui explique les 2 échecs des anciens tests.
- `phrase-semaine.test.ts:635-639` : 25 et 26 reçoivent l'étape entière (`phrase: FLOU, curseur: null`), comparée champ par champ.
- La boucle de Paule (`phrase-semaine.test.ts:662`) garde `'999999999'` : c'est juste, sa phrase a un curseur, tous les écrans la reçoivent.

**7. Les lectures de Rosa en 25 et 26 ne faussent rien de ce qui suit.**
- *Sa lecture gardée* (`phrase-semaine.test.ts:640`) : la ligne est écrite par la première lecture, celle de la page (ligne 627). Les suivantes ne font qu'en retirer les tensions qui ne sont plus nettes (`revelation.ts:800-822`). Rosa n'en a aucune : la ligne reste `ligne(50, 0, 0)`, que l'écran reçoive la phrase ou non. La garde ne dépend pas de `phraseSansCurseur` (`revelation.ts:823-828`).
- *Sa reprise* (lignes 642-644) : `GET /api/revelation` n'écrit pas la marque `reprise_revelation` ; seul `POST /api/revelation/etape` l'écrit (`revelation.ts:1026-1042`). Avant la ligne 642, Rosa n'a donc aucune marque, avec ou sans les deux nouvelles lectures. L'assertion de la ligne 644 lit ensuite avec `{}` (sans numéro), qui reste un écran d'avant.
- L'horloge est réglée à chaque appel de `par` (ligne 613) : pas d'effet d'ordre.
- Le commentaire de la ligne 641 (« La page de cette version a lu la phrase jusqu'au bout ») reste exact : le `POST` qui suit n'envoie aucun numéro de fabrication.
- Effet de bord utile : l'assertion de la ligne 640 prouve maintenant aussi que des lectures en 25 et 26 ne changent pas la ligne gardée.

**8. Constat 8 de la revue : les commentaires du code sont justes.**
- `entree.ts:87-92` et `revelation.ts:125-127` reprennent mot pour mot la phrase proposée par la revue. Elle reste vraie si l'exécution 25 échoue et que la 26 part.
- `(null tant qu'aucune ne les portait)` est conservé, à l'imparfait : juste.
- Le commentaire nouveau de `phrase-semaine.test.ts:635` (« À partir de la fabrication 25, l'application la reçoit, comme la page de cette version ») est exact et fait 99 signes.
- Reste la longueur : constats 1 et 2.

**9. Constat 9 de la revue : traité, à la réserve du constat 3.** La règle dit la valeur et la date (`jeu/DECISIONS-TECHNIQUES.md:228`). La phrase générale de la ligne 222 (« Tant qu'un numéro vaut `null`… ») reste vraie et n'a pas à changer.

## Limites

- Aucun test lancé, aucune base : les résultats de l'orchestrateur (anciens tests en échec, nouveaux à 13 sur 13 et 22 sur 22, contrôle et types à 0) sont repris tels quels. Ils concordent avec ma lecture.
- Je n'ai pas lu le code de `phraseDuDimanche` ni de `../badges.ts` : pour la lecture gardée de Rosa, je m'appuie sur le commentaire de `revelation.ts:800-803` et sur le fait que le test voisin d'Omar garde la même ligne sans la phrase.
- Je n'ai pas lu `outils/controle.ts` : « il ne mesure pas la longueur des lignes » se déduit de ce qu'il rend 0 avec une ligne à 168 signes.
- Je n'ai pas vérifié `fabricationMinimale` dans le serveur de test : les en-têtes 24, 25 et 26 passent d'après les résultats de l'orchestrateur, puisque `'1'` passait déjà.
- Je n'ai pas relu les constats 2 à 7 de la revue (la garde, la chaîne du numéro, les écrans de la fabrication 25) : le commit `7c6355c` n'y touche pas.
- Je n'ai pas cherché dans `CONTRAT.md` une mention de `null` à mettre à jour ; la revue ne l'avait pas fait non plus. Ma recherche de « encore aucune » et des noms des deux constantes n'y a rien trouvé.
- Les longueurs sont comptées en caractères, pas en octets.
- Rien n'a été écrit dans `(copie de l'intégration 4)`. Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
