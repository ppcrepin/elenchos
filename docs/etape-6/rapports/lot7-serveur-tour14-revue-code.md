<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, quatorzième tour : la revue de code

Relu : `03f8c13..9548bd8` (`a52e52f`, `71442f9`, `088f80b`, `9548bd8`), branche `worktree-agent-a965df2bf9248881a`. Rien n'est modifié dans la copie : son HEAD est toujours `9548bd8`, sans fichier touché.

## Verdict

**OK.** Aucun constat bloquant, aucune correction exigée. Quatre remarques non bloquantes.

Les douze corrections de Cohérence, ses trois glissements de vocabulaire, son ajout sur les lignes rouges, son ambiguïté de la l. 195 et les remarques 1 et 3 du treizième tour sont faits, tels que demandés. Rien d'autre ne change.

## Les vérifications, à `9548bd8`, dans la sonde

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | 0 et 0, sorties vides |
| Contrôle, sorti dans un fichier puis lu en entier (11 lignes) | code 0, « Contrôle : OK (types, secrets…, textes) ». Une réserve : « Historique git non lu (git absent) », la sonde n'a pas d'historique |
| `npm run -s build` | 211 sur 211 |
| Tests de l'alerte (`alerte.test.ts` et `alerte-sans-base.test.ts`) | 46 sur 46 |
| Socle, PostgreSQL 16 jetable, port 55057, en deux parts de 32 fichiers | 409 sur 409 (2 min 12), puis 604 sur 604 (2 min 23) : 1013 sur 1013 |
| Empreinte de `jeu/src/base/migrations/0015-departs.sql` | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Fichiers touchés par commit | conformes au tableau du constructeur (5 fichiers, 67 lignes ajoutées, 31 retirées) |
| `alerte.ts` : commentaires seulement | oui : chaque ligne ajoutée ou retirée commence par `//` |
| Migrations dans le diff | aucune |
| Nettoyage | base arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` effacés, aucun processus détaché |

## 1. Le diff, fichier par fichier

**`jeu/src/base/LISEZMOI.md`** (`a52e52f`, 10 lignes changées, aucune ajoutée ni retirée).
- l. 79 et l. 237 : correction 5. Le texte de Cohérence, plus « les migrations de `main` ». La l. 79 garde l'histoire de 0001 à 0003, datée « avant la mise en ligne ».
- l. 188 : correction 1, mot pour mot, avec le chemin entier du rapport de Juridique.
- l. 195 : l'ambiguïté levée (« le nombre de sessions supprimées et les refus perdus »).
- l. 196 : correction 6, en tête et à la fin.
- l. 217 : correction 7, et « la carte d'accord ».
- l. 219 : corrections 3 (genre) et 8 (règle non décidée).
- l. 223 à 225 : correction 4 (la ligne du repli passe après celle de la branche, et commence par « dans cette branche, »), l'ajout des lignes rouges, « avait reçu », « a trouvé ».
- l. 237 : correction 2 (« prévu pour », « à confirmer à l'intégration »).

**`jeu/outils/alerte-porteur.ts`** (`71442f9`).
- l. 15 à 18 : correction 10, mot pour mot.
- l. 40 : correction 9, mot pour mot, apostrophes typographiques.
- l. 21, l. 86 à 100, l. 114 à 119 : correction 12 (`essaiPuisFermeture`, et la ligne de commande qui passe par elle).

**`jeu/tests/socle/alerte-sans-base.test.ts`** (`71442f9`) : l'en-tête, l'import, et un test neuf (l. 153 à 168). Aucun test existant n'est touché.

**`jeu/src/base/carte.ts`** (`088f80b`), l. 258 : trois ajouts de mots, ceux de la correction 11 (« ce jour-là », « par le porteur », « jamais transmis à l'équipe »).

**`jeu/src/serveur/alerte.ts`** (`9548bd8`), l. 11 à 21 : « Elle suit le verrou du ménage », « à un quart d'heure suivant », et le cas d'une reprise. Commentaires seulement.

## 2. La correction 12

**Le comportement est juste dans tous les cas.** Joué dans la sonde, sur la fonction du fichier :

| Cas | Résultat | Fermetures |
|---|---|---|
| Essai réussi, fermeture bonne | rend l'issue | 1 |
| Essai réussi, fermeture en erreur | rend l'issue | 1 |
| Essai réussi, fermeture en erreur levée tout de suite (sans promesse) | rend l'issue | 1 |
| Essai en erreur, fermeture bonne | l'erreur de l'essai remonte | 1 |
| Essai en erreur, fermeture en erreur | l'erreur de l'essai remonte, pas celle de la fermeture | 1 |
| Une des deux fermetures en erreur (`Promise.all`) | rend l'issue ; l'autre fermeture va au bout | 1 |

- Les deux fermetures sont lancées avant `Promise.all` : l'échec de l'une n'empêche plus l'autre, ce qui corrige aussi l'ancien défaut.
- La ligne de commande pose `process.exitCode` sans forcer la sortie : la fermeture restante se termine.
- `panne` ne s'affiche plus que pour une erreur de l'essai lui-même.

**Le test tombe sans la correction.** Cinq contre-épreuves, chacune seule, le fichier remis à l'identique après chacune (`cmp`), puis le test rejoué vert.

| Garde cassée | Résultat |
|---|---|
| **Demandée 1** : la garde de la fermeture retirée (`await fermer()` nu) | tombe, sur l'erreur « fermeture » |
| **Demandée 2** : l'ancienne ligne de commande remise | tombe, sur la lecture du fichier |
| En plus : la fermeture seulement après un essai réussi (plus de `finally`) | tombe, sur le compte des fermetures |
| En plus : l'erreur de l'essai avalée | tombe, « Missing expected rejection » |
| En plus : un `await envoi.end()` ajouté après la phrase | tombe, « rien après la phrase » |

## 3. Les phrases du LISEZMOI qui décrivent le code

- **Les trois modifications (l. 188)** : vraies. Le déclencheur de `0017-sens-unique-des-liens.sql` (l. 29 à 51) accepte l'heure de liaison de vide au 1er janvier 1970, le score vers vide et l'invité vers vide, refuse toute création, et ne porte que sur `INSERT` et `UPDATE` : effacer reste permis.
- **Le défi effacé au ménage (l. 217)** : vrai. `jeu/src/base/menage.ts`, l. 87 et 88, efface un défi en cours dont le lien est lié depuis 7 jours ou plus. Un lien fermé comme servi est daté du 1er janvier 1970 : son défi part au ménage suivant.
- **L'ordre des pertes (l. 223 à 225)** : juste. Le repli « tout déconnecter » ne sert que dans la branche « avec les journaux, sans la liste » (l. 195). La page « si les données fuient » est bien nommée plus bas (l. 229).
- **Les migrations (l. 79 et 237)** : `origin/main` et `origin/mise-en-ligne` s'arrêtent à 0013. La branche du lot 7 porte 0014 à 0018. Une nuance, remarque 2.
- **Le commentaire de `alerte.ts` sur la reprise** : vrai. `planificateur.ts`, l. 491, ne demande que `menageEssaye === jourMenage`, un essai de ce serveur ce jour-là.

## Constats (bloquants)

Aucun.

## Remarques (non bloquantes)

**1. La phrase de l'essai sort maintenant après la fermeture des connexions.**
- Lieu : `jeu/outils/alerte-porteur.ts`, l. 114 à 118.
- Avant, « Essai envoyé à 1 appareil. » s'affichait avant la fermeture. Maintenant, une fermeture qui ne répond jamais laisserait l'outil muet, l'essai parti.
- Lu dans le code, non joué. Cas très rare : chaque groupe n'a qu'une connexion, rendue avant la fin de l'essai. À laisser tel quel, à mon avis ; une borne de temps sur la fermeture le fermerait.

**2. « 0014 à 0018 n'existent que sur la branche du lot 7 » : le numéro 0014 est aussi pris ailleurs.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 79 et l. 237.
- Deux branches locales, `lot-barre` et `worktree-agent-a0d6cf56d761456b4`, portent un autre `0014-versions-des-textes.sql`.
- La phrase reste vraie pour les fichiers du lot 7, et la l. 237 dit déjà que les numéros changent si un autre lot entre avant. Mais « 0014 est pris par « Quitter un cercle » », resté tel quel, est plus affirmatif que « 0017 est prévu pour ». Le constructeur le signale dans ses limites ; ce constat lui donne raison. À trancher à l'intégration.

**3. « Le ménage efface chaque jour les liens échus » est un raccourci.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 188. C'est le texte de Cohérence, repris mot pour mot.
- `jeu/src/base/menage.ts`, l. 62, n'efface que les liens échus jamais servis, et les liens de créateur échus. Un lien d'invitation servi reste.
- « les liens échus jamais servis » serait exact. Sans conséquence ici : la phrase ne sert qu'à dire qu'effacer est permis.

**4. Le test de la correction 12 lit la ligne de commande à la lettre.**
- Lieu : `jeu/tests/socle/alerte-sans-base.test.ts`, l. 163 à 167.
- Une réécriture équivalente de `principal` le ferait tomber à tort. Le constructeur le dit. C'est le bon côté pour se tromper, comme pour le test du démarrage.

## Migration : non

- Aucune migration créée ni modifiée, commentaire compris.
- Empreinte de `0015-departs.sql` : identique à l'attendue.

## Limites

- **Le contrôle n'a pas lu l'historique git** : la sonde vient d'une archive, sans historique. Sa recherche de secrets ne porte que sur les fichiers.
- **Les quatre commits un par un** : non rejoués. Seul l'état final a tourné.
- **L'outil n'a pas été lancé en vrai** : ni base de l'hébergeur, ni envoi vers Apple ou Google. La correction 12 est jouée sur sa fonction, et la ligne de commande est lue.
- **La remarque 1** est lue, pas jouée.
- **« Les migrations de `main` »** (correction 5) : le constructeur dit que son brief le demandait. Je n'ai pas vu ce brief. Que la base de l'hébergeur a joué 0001 à 0013, je ne le tiens que des branches `origin/main` et `origin/mise-en-ligne`.
- **Les textes sont jugés contre la demande et contre le code**, pas contre le journal des décisions : je n'ai pas rouvert `docs/decisions.md`. C'est le travail de Cohérence.
- **Non rejoués** : l'interface, les règles, le navigateur. Le tour ne touche que le socle serveur.
- **La sonde** contenait `docs/` et `jeu/textes/`, venus avec l'archive. Je n'y ai fait ni liste ni recherche ; le contrôle, lui, lit `jeu/textes/` de lui-même.
- **Second regard, pas regard indépendant.**

Mes sorties de travail sont dans `(scratchpad de la session) rev57/`. À ouvrir en premier :
- `(scratchpad de la session) rev57/controle.txt`
- `(scratchpad de la session) rev57/socle1.txt`
- `(scratchpad de la session) rev57/socle2.txt`
- `(scratchpad de la session) rev57/mut-M1.txt`, puis `mut-M2.txt` à `mut-M5.txt` du même dossier, un par contre-épreuve
EOF
wc -c $S/rapport.md
