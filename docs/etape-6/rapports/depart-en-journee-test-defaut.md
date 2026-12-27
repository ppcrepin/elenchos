<!-- Test du défaut, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : le test du défaut

**En bref.** Le défaut existe : le test le montre pour les effets a et b, dans les deux modes de la base. Les deux témoins sans départ passent. Les trois tests avec départ échouent sur la règle elle-même, jamais sur une précondition. J'ai lancé le fichier 8 fois, avec chaque fois une graine et des numéros neufs, et j'ai obtenu le même résultat (4 réussis, 6 échoués). Aucun code n'a été changé.

## Le scénario joué

Tout passe par le vrai serveur HTTP (`serveurDeTest`), comme dans `quitter.test.ts`. Le jour est le mercredi 21 octobre 2026 : Marie devine les réponses au texte du mardi (T05). Tous les membres sont arrivés le 5 octobre. Marie est entrée dans « Amis » avant « Famille », donc « Amis » est sa première manche. Les réponses sont toutes différentes et ont toutes une raison.

Le déroulé est le même pour chaque monde :
1. À 10h, la page Aujourd'hui donne « Amis », pas encore ouverte, rang 1 sur 2.
2. Marie ouvre « Amis », pose sur chaque carte le visage de son auteur, puis valide.
3. À 11h, s'il y a un départ, il passe par `POST /api/cercle/quitter`.
4. À midi, la page Aujourd'hui donne « Famille », pas encore ouverte. Marie l'ouvre.

**Effet a, par le tirage.**
- « Amis » : Marie, Hugo, Léa. « Famille » : Marie, Hugo, Paul, Thomas.
- Précondition vérifiée : « Amis » sert Hugo et Léa.
- Après le départ de Hugo, il n'y reste que la carte de Léa, et l'étape suivante est « Famille », rang 2 sur 2.

**Effet a, son absence viderait « Amis ».**
- Même décor, mais Léa n'a pas répondu, comme dans J4 de `regles.md`. Ce cas ne dépend d'aucun tirage.
- Précondition vérifiée : « Amis » ne sert que Hugo, puis plus rien après son départ. « Famille » passe à rang 1 sur 1.

**Témoin de l'effet a.** Même décor que le cas par le tirage, sans départ. « Famille » sert Paul et Thomas ; le visage de Hugo n'y est pas proposé.

**Comment Hugo est servi dans « Amis » par le tirage.** Je n'ai pas eu à chercher de pseudos. Le tirage de R8 ordonne les numéros des cercles sous la clé `r8|joueur|jour|proche|`. Le test procède ainsi :
- il tire deux numéros de cercle ;
- il calcule, avec la graine du serveur et ses propres fonctions (`deriverCle(secretSession, 'tirage')`, `creerTirage`, `choisir`), celui que la clé de Marie et Hugo choisit ;
- il appelle ce cercle « Amis ».

Le reste ne dépend d'aucun tirage : avec trois réponses possibles au plus par cercle, toutes sont servies. Si le calcul était faux, la précondition échouerait de façon visible.

## Résultat : défaut confirmé

Messages d'échec, mode « roles » ; le mode « repli » donne les mêmes, dans un autre ordre de cartes.
```
effet a, par le tirage :
Marie revoit-elle la réponse de Hugo (position 2 dans « Amis ») ? « Amis » : cartes de Lea, Hugo (visages Hugo, Lea), après : Lea ; « Famille » : cartes de Paul, Hugo, Thomas (visages Hugo, Paul, Thomas)
  attendu { carte: false, visage: false, position: null }  obtenu { carte: true, visage: true, position: 2 }

effet a, son absence viderait « Amis » :
Marie revoit-elle la réponse de Hugo (position 2 dans « Amis ») ? « Amis » : cartes de Hugo (visages Hugo, Lea), après : aucune ; « Famille » : cartes de Paul, Hugo, Thomas (visages Hugo, Paul, Thomas)
  attendu { carte: false, visage: false, position: null }  obtenu { carte: true, visage: true, position: 2 }
```
Marie retrouve dans « Famille » la même réponse de Hugo (position 2), et son visage y est proposé. Back-end avait raison : le garde-fou sur les cartes écrites ne joue plus une fois la carte supprimée.

## Effet b : confirmé aussi

- « Amis » : Marie, Hugo, Paul. « Famille » : Marie, Paul, Thomas.
- Le tirage met Paul dans « Famille » ; le test choisit les numéros de la même façon que pour l'effet a.
- Témoin sans départ (réussi) : « Amis » ne sert que Hugo, « Famille » sert Paul et Thomas.
- Avec le départ de Hugo à 11h :
```
la carte de Paul est-elle perdue pour la journée ? « Amis » : cartes de Hugo (visages Hugo), après : aucune ; « Famille » : cartes de Thomas (visages Thomas)
  attendu { carte: true, visage: true, cartesDePaulCeJour: 1 }  obtenu { carte: false, visage: false, cartesDePaulCeJour: 0 }
```
Paul n'a de carte nulle part ce jour-là, et son visage n'est proposé nulle part.

## Fichier, commit, branche

- Fichier : `.claude/worktrees/agent-a01918361e4ec965f/jeu/tests/socle/depart-en-journee.test.ts` (5 tests × 2 modes, environ 2,3 s).
- Commit : `c5b288ab` « Un départ en journée : le test du défaut de la règle 3 (R8), sans correction ».
- Branche : `worktree-agent-a01918361e4ec965f`. Rien n'a été poussé.
- `npx tsc -p tsconfig.json` passe ; `outils/controle.ts` passe.
- Commande de lancement : `export BASE_DE_TEST_URL=…; IGNORER_HORAIRES=oui node --test --test-concurrency=1 tests/socle/depart-en-journee.test.ts`, avec la même option que `test:socle`.

## Décisions antérieures touchées

Aucune n'est modifiée. Le test confirme que le code actuel contredit la règle 3 (R8) et D-065 point 1, pour « Quitter ».

## Limites

- **Le test est rouge par construction.** Fusionné dans `main` avant la correction, il rend `npm run test:socle` rouge. Le build de Scalingo ne lance que les tests sans base et n'est pas touché. À vous de décider s'il part avec la correction ou avant.
- **Deux points sont des lectures, pas la lettre de la règle.**
  - Le visage de Hugo dans « Famille » : la règle dit « dans l'autre manche, son visage n'est pas proposé », et l'en-tête de `deviner.ts` dit « ni servi ni proposé ailleurs ». Mais après son départ, Hugo n'est plus dans deux cercles. La carte, elle, est le cœur du défaut.
  - L'effet b : la règle dit « servi une fois », pas « au moins une fois ». Le test affirme qu'une carte prévue et jamais montrée reste servie. La bonne issue revient à Game design.
- **Non testé :**
  - l'effet c (un visage qui apparaît dans une manche déjà ouverte) ;
  - la raison montrée en prime quand la carte de Hugo était la carte « qui et pourquoi » ;
  - le cas où Marie n'a pas validé « Amis » ;
  - le côté du partant (ses proches qu'on lui resert ailleurs) ;
  - un départ après 18h ;
  - le futur « retirer un membre », qui n'existe pas encore.
- **Écart à l'interdit, à signaler.** J'ai lancé `outils/controle.ts`, et cet outil lit lui-même `jeu/textes/a-ne-pas-ouvrir/lot-test.json`. Sa sortie n'en a donné que le nom, le nombre de textes et des codes de contrôle, aucun contenu. Je n'ai rien ouvert sous `jeu/textes/`.
- **Non relu en entier, faute de temps :** `docs/decisions.md` et `docs/projet.md`. J'ai lu la règle 3, D-065, le rapport de Back-end et le code cité.
