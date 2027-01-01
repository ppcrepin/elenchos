<!-- Revue de code (autre modèle), 1er janvier 2027 : C26 et C27 élargis, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : à fusionner après corrections** (deux corrections courtes, aucune reprise de fond).

## Résultats des commandes (dans `(scratchpad) wt-c26/jeu`, commit `9ffc3edb`)

| Commande | Résultat |
|---|---|
| `node --test "tests/socle/*-sans-base.test.ts"` | 321 tests, 321 passent, 0 échec (8,6 s) |
| `npm run typer` | 0 erreur |
| `npm run typer:interface` | 0 erreur |
| `npm run controle` | OK ; vrai lot : 34 textes, OK |

- Les comptes du vrai lot sont identiques à ceux de `main` (`f9004660`), où j'ai relancé la même commande : C4 1 note, C16 6 confirmés, C17 4, C18 10, C22 1 note, C24 6 confirmés et 1 note, C27 2 notes. Je n'ai pas ouvert le lot.
- Les tests avec base n'ont pas tourné. J'ai simulé en mémoire la ligne 329 de `textes.test.ts` : le premier constat bloquant est bien C26 « vote trop proche du service ».
- Les dates de la XVIe législature n'ont pas pu être vérifiées en ligne : `www.assemblee-nationale.fr` et `data.assemblee-nationale.fr` répondent « Site en cours de maintenance », et `www2` est refusé par le proxy. De mémoire, les trois dates sont justes (28 juin 2022, 9 juin 2024, 18 juillet 2024). Contenu doit les confirmer sur sa copie.
- `main` a avancé depuis la base du commit (`54a4f218`, contre `f9004660`) : il faudra fusionner `main` dans la branche avant de pousser.

## Défauts bloquants

### B1. Un vote qui n'a pas encore eu lieu passe C26 dès que le premier jour est connu

- **Fichier** : `jeu/src/serveur/controles-textes.ts`, lignes 1339 à 1346 (le constat est posé ligne 1345).
- **Cause** : avec un premier jour, le jour de l'import n'est plus lu du tout. Or `importerLot` passe toujours les deux (`textes.ts`, lignes 298 à 300).
- **Scénario, rejoué en mémoire** : premier jour P, import le jour P + 5, texte du jour de rang 60 daté du jour P + 40. Le verdict est `ok: true`, sans aucun constat, alors que le vote est 35 jours dans le futur. Une faute de frappe sur une date de 2027 suffit (« 2027-02-01 » pour « 2027-01-02 »).
- **Régression** : avant, tout vote devait précéder le premier jour, donc l'import, une fois le jeu lancé. Le délai existe pour que les mises au point et le compte rendu définitif soient parus ; un vote futur le vide de son sens.
- **Correction** : quand le jour de l'import est connu, refuser aussi `t.vote.date >= jourImport`, en plus du délai, avec son propre motif (par exemple « vote après l'import »).
- **Test à ajouter** : un cas avec les deux options ensemble, comme en production. Aucun test actuel ne les passe ensemble sur C26.

### B2. Une citation de D-197 qui n'existe pas justifie la nouvelle lecture du cinquième

- **Fichiers** : `controles-textes.ts`, ligne 1314 ; `jeu/textes/FORMAT.md`, ligne 271.
- **Constat** : les deux écrivent que D-197, point 2, dit que le cinquième « reste la règle de l'Assemblée actuelle », entre guillemets. Cette phrase n'est nulle part dans `docs/` : ni dans D-197, ni dans D-196, ni dans le message au porteur, ni dans les avis de Juridique et de Game design.
- **Conséquence** : le code s'écarte de la lettre de D-080, point 4 (« sur le lot importé, entrée et réserve comprises ») en s'appuyant sur une citation inventée. Le calcul lui-même est défendable et bien testé : 11 passent, 12 sont refusés, et le test distingue les deux lectures.
- **Correction** : retirer les guillemets et l'attribution, écrire « lecture de Back-end, qui précise D-080 point 4 », et faire consigner cette lecture dans `docs/decisions.md` après passage par Cohérence.

## Remarques (non bloquantes)

1. **`scrutin.legislature` n'est pas une liste fermée** (`controles-textes.ts`, ligne 1250 ; C27, lignes 1326 à 1333). Un texte marqué 15, 18 ou 0, avec une date de 2025 et des lignes de groupes du même numéro, passe tout (rejoué : `ok: true`). Il est alors traité comme « Assemblée actuelle », avec un lien `…/dyn/15/…`. Le défaut existait avant, mais la législature porte maintenant la marque. Correction : refuser tout numéro hors de 16 et 17, et garder 99 pour les seuls lots non finaux ou d'exemple.

2. **C15, auteur d'une autre législature sous un nom homonyme** (lignes 1011 à 1014).
   - Scénario : un texte déposé en 2023 par un député d'un groupe dont le nom existe dans les deux Assemblées, voté en 2025. Contenu ajoute la ligne 16, comme FORMAT.md partie 4 l'y invite (« du dépôt pour l'auteur »).
   - Résultat, rejoué : « groupe inutilisé » sur cette ligne, car le code marque d'office la ligne 17.
   - Le test « navette » ne couvre que le cas d'un nom unique.
   - Correction : pour l'auteur, tenir pour employées toutes les lignes de ce nom dans la chambre, ou dire dans FORMAT.md de ne pas ajouter la ligne.

3. **C22 n'a plus aucun plancher.** Un lot dont tous les textes sont marqués 16 passe, sans aucune mesure d'égalité : une note C22 et une note C27 seulement (rejoué). C'est conforme à D-197, point 2 (table de Contenu), mais rien dans le code ne rappelle cette table : la clé `assemblee-precedente` n'atteste pas l'égalité. Suggestion : l'ajouter à ce que la confirmation atteste, ou poser un constat « à confirmer » au niveau du lot.

4. **E11 et le sens de « service ».**
   - Le délai se compte jusqu'au jour de jeu. Le texte s'ouvre la veille à 18h, donc 13 jours après le vote, ou 6 si le délai passe à 7.
   - Juridique justifie « pas moins de 7 » par les noms montrés à 18h, c'est-à-dire à la révélation : la lecture tient.
   - D-197, point 1, dit pourtant « antérieur au jour où le texte s'ouvre ». À faire confirmer avant de passer à 7.
   - Le test d'E11 (`textes-sans-base.test.ts`, ligne 642) est vrai pour toute valeur de 2 ou plus : il ne prouve rien sur le contrôle. Les bornes réelles sont bien testées ailleurs (lignes 646 à 664 : le jour pile passe, le lendemain est refusé, pour jour, entrée et réserve).

5. **Le test des bornes compare les constantes à elles-mêmes** (ligne 818). Il ne protège que d'un changement involontaire, pas d'une date fausse. Les cas aux bornes sont corrects : 28 juin 2022 et 9 juin 2024 passent ; 27 juin 2022 et 10 juin 2024 sont refusés ; le 20 juin 2024 sans marque est refusé.

6. **La note d'un sur trois** (lignes 1370 à 1382).
   - La fenêtre est bien glissante, et les deux suites du test sont justes.
   - Sur un lot très court, l'arrondi rend la note bruyante : 2 textes du jour, 1 marqué, donne une note « 1 sur 2 ».
   - La fenêtre compte 28 textes, pas 28 soirs : avec des soirs sans texte, elle couvre plus de quatre semaines.

7. **Copie de l'open data** (lignes 1031 à 1037). Chaque ligne 16 doit y figurer avec exactement le même nom. Si la copie ne garde que le dernier nom d'un groupe renommé pendant la XVIe législature, « son nom à la date du vote » sera refusé (« libellé de l'organe »). Contenu doit le vérifier avant d'écrire.

8. **Réserve et entrée** : un vote de 2027 ne peut pas y aller, puisque le délai s'y compte depuis le premier jour. C'est trop strict, jamais dangereux, et l'auteur le signale. Acceptable.

9. **C30** : rien ne casse un texte déjà servi. Aucun champ nouveau, donc les empreintes ne changent pas, et le vrai lot passe avec les mêmes comptes. Les noms de groupes restent stockés en clair dans chaque raison : aucun autre code ne relit `groupes` par nom.

10. **Ancien motif** : « vote après le premier jour » ne reste que dans des rapports. Rien d'autre à mettre à jour dans le code. L'exemple de FORMAT.md est juste (rang 40 servi le 27 mars, limite au 13 mars).
