<!-- Back-end, 1er janvier 2027 : corrections du soir sans texte après la seconde revue, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

Tout est fait : les points A à H et les trois demandes sur `FORMAT.md`. Le commit est `85197990` sur `d198-soir-sans-texte`, par-dessus `1917a686`, dans l'arbre `(scratchpad) wt-soir`. Rien n'est poussé.

**Tests.** Les quatre commandes ont tourné au premier plan.
- Tests sans base : 349 tests en 27 suites, 349 réussis, 0 échec (14 s).
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur.
- `npm run controle` : OK.
- Un test de plus dans `gel-des-soirs-sans-base.test.ts` (le remplacement). Des vérifications ajoutées à trois tests existants.
- Vérifié en cassant la clause SQL exprès : les 9 tests du soir sans texte échouent. J'ai remis le fichier ensuite.

**Ce qui change, point par point** (dans `jeu/outils/controle-textes.ts` sauf mention contraire)
- **A.** `echeanceDeLaRepetition` cherche le premier 17h30 ou 18h00 après l'heure prévue où l'import ferait autre chose. L'outil écrit alors : « Échéance : ce résultat vaut jusqu'au 2026-12-27 à 17h30 ; au-delà, déclarer [T11] ; répéter à la nouvelle heure. »
  - S'il n'y a aucun texte nouveau, il écrit : « Échéance : aucune ».
  - Je cherche le premier changement, pas seulement le prochain 17h30. Sinon un résultat qui change le surlendemain aurait l'air valable sans limite.
  - J'ai ajouté 18h00 à la recherche, car c'est l'heure où un remplacement devient un refus.
  - `FORMAT.md` dit que l'heure prévue est celle où le serveur démarre et importe. L'heure réelle se lit au journal (« textes importes »).
- **B.** Les deux appels lisent le registre d'après les déclarations. Le test : base vide, `--sautes T11` dans la même commande, l'outil rend attendus [T11] et déclarés [T11], sans problème.
- **C.** La base de la répétition ne retire plus que les textes que le registre dit sautés à leur rang dans le lot en ligne. Le cas de la revue est testé : la répétition ne saute plus le texte, et le vrai import refuse bien la déclaration.
- **D.** L'en-tête de l'outil et `FORMAT.md` disent « rejoue le calcul des textes sautés ». Deux ajouts :
  - un problème quand un texte nouveau prend un jour ouvert qui a déjà son texte ;
  - une ligne d'avertissement quand l'heure prévue est déjà passée.
- **D, nuance sur le refus.** Le cas « jour déjà ouvert » de la revue, l'import le refuse bien (C30), mais pour une autre raison : « texte ouvert retiré », car l'ancien texte quitte le lot. Le refus « jour déjà ouvert » de l'import ne sert que de filet, il ne se déclenche pas en pratique. Mon message ne nomme donc pas cette raison : « [T99] remplace un texte déjà ouvert ».
  - Ce remplacement compte aussi dans la vérification de 17h15 à 18h05 : servi avant 18h, refusé après.
- **E.** La fausse base exige `a.id <> ALL($3::uuid[])` dans le texte des deux requêtes.
- **F.** Un nouveau cas commun, `saute-a-deux-jours-du-gel` : contrôle à 10h un jour plus tôt, à exactement deux jours du gel, sans constat attendu. Le fichier des cas est régénéré, il en compte 75.
- **G.** Dans `planificateur.ts`, un soir sans texte, « soir fini » et « soir web fini » ne s'écrivent que si un message est parti ou si la liste « rien » a grandi. Les soirs ordinaires ne changent pas.
  - Le test vérifie zéro ligne pendant la panne, puis une ligne (nombre 2) au réveil qui envoie.
- **H.** `DECISIONS-TECHNIQUES.md` 8.3 :
  - `hierSansTexte` est testé dans `repondre.test.ts` ;
  - les trois cas du gel sont nommés, et la limite sur la demi-heure est écrite ;
  - 8.1 décrit l'échéance, le remplacement, l'avertissement et la ligne « soir fini ».
- **`FORMAT.md`** :
  - la partie 7 dit « un texte dont le sort dépend de l'heure exacte » ;
  - la ligne d'usage cite `--mise-en-ligne` et `--lot-en-ligne`, et renvoie aux options du registre, qu'elle ne citait pas non plus ;
  - la partie 10 dit qu'une correction urgente (erratum) est bloquée elle aussi jusqu'à 17h30 ce jour-là.

**Migration : non.**

**Ce qui reste ouvert**
- Les tests avec base n'ont jamais tourné : `repondre` et `revelation` d'abord, puis `lancement` et `attente`, puis la suite entière et les tests du navigateur.
- Contenu doit vérifier que son outil Python passe `saute-a-deux-jours-du-gel`. Je n'ai pas touché au dossier caché.
- Le calcul du jour du gel par l'outil de Contenu (la demi-heure) n'a toujours pas de test commun.
- Juridique, sans urgence : le nombre « rien a reveler » au journal.
- Non mesurés : la durée d'une mise en ligne chez l'hébergeur (à relever au journal sur les prochaines) et la charge de la liste `$3` à 18h avant l'ouverture publique.
