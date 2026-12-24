<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, treizième tour : la revue de code

Six commits relus, de `ce31cf2` (exclu) à `03f8c13`, branche `worktree-agent-a965df2bf9248881a`. Je n'ai rien modifié, commité ni poussé dans le dépôt.

## Verdict

**OK.** Aucun constat bloquant, aucune correction exigée. Trois remarques non bloquantes, toutes sur des mots ou des limites de test.

Les trois constats et les remarques 2, 3 et 4 du douzième tour sont traités, justement, et je n'ai trouvé aucun effet de bord.

## Les vérifications, à `03f8c13`

| Vérification | Résultat |
|---|---|
| `tsc`, les deux configurations | 0 et 0 |
| `npm run -s build` | 210 sur 210 |
| Socle entier, PostgreSQL 16 jetable, port 55055, les deux modes | 1012 sur 1012, en deux parts (408 en 2 min 23, 604 en 2 min 48) |
| Les deux fichiers de l'alerte, rejoués quatre fois de plus, dont une sous le fuseau d'Auckland | 45 sur 45 à chaque fois |
| Empreinte de `jeu/src/base/migrations/0015-departs.sql` | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Fichiers touchés par commit | conformes au tableau du constructeur |
| Nettoyage | base arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` effacés |

Non rejoués : le contrôle, l'interface, les règles et le navigateur (voir Limites).

## Les contre-épreuves

Douze jouées, chacune seule, sur la copie de sonde. Le fichier est remis à l'identique après chacune (`cmp`).

| Garde cassée | Résultat | Test qui tombe |
|---|---|---|
| **Q6** : la marque posée avant la lecture du compte | tombe, 2 modes | « le compte et ses appareils sont lus avant la marque » |
| **Q7** : la connexion rendue au lieu d'être jetée | tombe, 2 modes, `25P02` | « un ménage en cours… plus de 4 s, elle renonce » |
| **Remarque 4, a** : la branche « sans envoyeur » retirée | tombe, 2 modes | « un appareil mort… » |
| **Remarque 4, b** : le mot retiré de la liste fermée | tombe | le test du journal, et le précédent dans les 2 modes |
| **P1** : `alerte: alerte.verifier` retiré du planificateur | tombe | « le démarrage branche l'alerte » |
| **P2** : `envoyeur: null` passé à l'alerte | tombe | le même |
| En plus : le groupe du ménage passé à la place de celui de l'envoi | tombe | le même |
| En plus : la porte web retirée de l'alerte | tombe | le même |
| En plus : l'envoyeur d'Apple remplacé par `null` à sa déclaration | tombe | le même |
| En plus : la vraie alerte détournée vers une fausse `alerte` vide | tombe | le même |
| En plus : simple remise en forme (un argument par ligne, un commentaire `//` avec virgule et parenthèses) | ne tombe pas | c'est voulu : pas de fausse alarme |
| En plus : `...{ alerte: undefined }` ajouté après `alerte: alerte.verifier` dans le planificateur | **ne tombe pas** | aucun (remarque 2) |

## Réponses aux six questions

**1. Les constats et remarques du douzième tour.**
- **Constat 1** (commentaire de 0018) : corrigé, le texte dit maintenant la transaction courte, l'attente de 4 secondes et `poserLaMarque`. Il est conforme à `alerte.ts`, l. 122 à 147.
- **Constat 2** (compte lu avant la marque) : tenu par un test neuf, dans les deux modes. Q6 le fait tomber.
- **Constat 3** (branchement au démarrage) : tenu par un test qui lit `principal.ts`. P1 et P2 le font tomber.
- **Remarque 2** (connexion jetée) : tenue. Le test prend un groupe d'une seule connexion, comme `principal.ts` l. 148 (`max: 1`). Q7 le fait tomber.
- **Remarque 3** (fausse alerte rare) : les deux commentaires sont bornés. Voir la remarque 1 ci-dessous pour une nuance.
- **Remarque 4** (« sans envoyeur ») : faite. L'ordre des gardes de `verifier` est maintenant celui de `essai`. La marque reste posée avant, comme au tour 12 : aucun changement de comportement hors du mot écrit.

**2. Les tests prouvent-ils ce qu'ils disent ?** Oui, pour les six contre-épreuves demandées.
- **Ordre** : les tests d'un fichier se jouent dans l'ordre d'écriture. Les jours nouveaux (3, 28 novembre et 2 décembre 2026) ne servent à aucun autre test. Le ménage réussi ajouté au test « plus de 4 s » vient après le test du journal et avant les trois derniers, qui supposaient déjà un ménage réussi. Le commentaire de la l. 516 le dit.
- **Heure** : les tests neufs règlent leur horloge. La seule dépendance au temps réel est l'ancienne borne « moins de 4,9 s », inchangée.
- **Hasard** : aucun dans les tests neufs. Cinq passages, cinq fois 45 sur 45.
- **Le test qui lit `principal.ts`** : assez solide pour son rôle.
  - Il résiste à une remise en forme et aux commentaires `//`.
  - Il tombe sur toute réécriture réelle des arguments de l'alerte, y compris équivalente (`envoyeur: envoyeur`, autre ordre). Le constructeur le dit dans ses limites. C'est le bon côté pour se tromper.
  - Deux fragilités : un commentaire `/* … */` ou une chaîne contenant `//` ou une parenthèse, dans l'un des deux appels, fausserait le découpage et ferait tomber le test à tort.
  - Un trou, peu vraisemblable (remarque 2).

**3. La migration 0018.** Seul son commentaire change : trois lignes `--` remplacent deux lignes `--`, aucune ligne de SQL n'est touchée. Aucun autre fichier de migration n'est dans le diff. L'empreinte de 0015 est la bonne.

**4. Le journal.** `{ evenement: 'alerte', detail: 'alerte sans envoyeur' }` ne porte qu'un mot fixe : ni valeur, ni nom de réglage, ni identifiant. Le mot est dans la liste fermée (`jeu/src/serveur/journal.ts`, l. 104), et son commentaire dit vrai. Retiré de la liste, le test du journal tombe.

**5. Les commentaires de `alerte.ts`.** Ils disent vrai, vérifiés contre `planificateur.ts` (l. 466 à 502) : le ménage est bien retenté tous les quarts d'heure, et la marque de l'alerte ne l'arrête pas. Une nuance, remarque 1.

**6. Le LISEZMOI.** Le constructeur a raison. Le fichier n'est pas touché. Sa seule ligne sur l'alerte est la l. 26 : elle dit « posée avant l'envoi pour que l'alerte ne parte qu'une fois ce jour-là », sans décrire la manière. Elle reste vraie. Le LISEZMOI ne cite aucun mot du journal de l'alerte.

## Constats (bloquants)

Aucun.

## Remarques (non bloquantes)

**1. « C'est ce que tient le choix de 9h » ne vaut pas après une reprise.**
- Lieu : `jeu/src/serveur/alerte.ts`, l. 17 et 18.
- Le commentaire dit que la fausse alerte est rare parce qu'à 9h le ménage échoue depuis 4h. C'est vrai pour un serveur qui tourne depuis la nuit.
- Mais `planificateur.ts`, l. 491, ne demande qu'un seul essai du ménage par ce serveur ce jour-là. Un serveur redémarré à 10h, ou un jeu coupé de 3h à 12h, envoie donc l'alerte après un seul échec. Le ménage peut réussir un quart d'heure plus tard.
- Lu dans le code, non joué. Une phrase de plus suffirait ; fermer le cas serait un nouveau choix.

**2. Le test du démarrage ne voit pas une alerte écrasée plus loin dans le même appel.**
- Lieu : `jeu/tests/socle/alerte-sans-base.test.ts`, l. 190 à 192.
- Pour le planificateur, le test vérifie que trois arguments sont présents, pas que la liste est exacte. `...{ alerte: undefined }` ajouté après passe.
- Peu vraisemblable. Comparer la liste entière du planificateur fermerait le trou, au prix d'un test à retoucher à chaque nouvel argument. À laisser tel quel, à mon avis.

**3. Deux mots restés de l'ancien texte.**
- `jeu/src/serveur/alerte.ts`, l. 12 et 13 : « C'est le verrou du ménage, repris ». La migration dit maintenant « suit celui du ménage », justement parce qu'il n'est plus repris tel quel.
- `jeu/src/serveur/alerte.ts`, l. 16 : « au quart d'heure suivant » se lit comme un seul essai. Le ménage est retenté tous les quarts d'heure jusqu'à 17h30.

## Migration : oui

- `0018-alerte-au-porteur.sql` : seul son commentaire change, donc son empreinte aussi. C'est permis tant qu'aucune base ne l'a jouée.
- Aucune migration nouvelle.
- Empreinte de `0015-departs.sql` : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, identique à l'attendue.

## Limites

- **Non rejoués** : le contrôle (il lit l'historique git, absent de la copie de sonde), l'interface, les règles et le navigateur. Le tour ne touche que des fichiers du socle serveur.
- **Les six commits un par un** : non rejoués. Seul l'état final a tourné.
- **La remarque 1** est lue dans le code, pas jouée.
- **Aucun envoi réel** : ni Apple, ni Google.
- **Je n'ai pas cherché d'autres mutations** que les douze du tableau.
- **Le dépôt principal a bougé pendant la revue**, sans moi : son HEAD est passé de `da61208` à `6f7013f`, et quatre fichiers sous `jeu/outils/video/` y sont modifiés. Je n'y ai pas touché.
- **La copie de sonde** contenait `docs/` et `jeu/textes/`, venus avec l'extraction. Je n'y ai fait ni liste ni recherche.
- **Second regard, pas regard indépendant.**

Mes sorties de travail sont dans `(scratchpad de la session) rev55/`. À ouvrir en premier :
- `(scratchpad de la session) rev55/socle1.txt`
- `(scratchpad de la session) rev55/socle2.txt`
- `(scratchpad de la session) rev55/mut-Q6.txt`, puis les autres `mut-*.txt` du même dossier, un par contre-épreuve
