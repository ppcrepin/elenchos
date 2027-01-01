<!-- Troisième revue de code (Front-end, modèle de relecture), 2 janvier 2027 : les replis et les corrections des écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**Verdict : à fusionner.** Les constats 2 à 6 sont corrigés, le repli tient à la lecture, et je n'ai trouvé aucun bug nouveau. Une vérification reste à faire avant la fusion (constat 1) : relancer `typer:interface`, qui couvre désormais les six fichiers figés et n'est pas cité dans le rapport du dernier commit.

Revue en lecture seule : rien lancé, aucun test exécuté, aucun fichier interdit ouvert. Les chiffres de tests sont ceux de l'auteur. Je n'ai pas lu le diff git : j'ai lu l'arbre, et comparé `blocMessage` à la version du dépôt principal.

## 1. Ce que vous m'avez demandé de vérifier

| Point | État | Vérifié où (arbre `wt-soir-ecrans/jeu/`) |
|---|---|---|
| Ancien constat 1 (règle c) | Retiré | Je prends acte de l'erreur de fait. Je n'ai pas relu `style.css` : je m'appuie sur votre note. Le test vérifie maintenant 10/8 px sous 700 px et inclut le format 360 × 680 (`soir-sans-texte.test.ts` l. 664, 679-682) |
| Constat 2 (tolérance) | Corrigé | Même test, l. 683-689 : seuil à 4 px, justifié (moins qu'une ligne de 17,7 px) |
| Constat 3 (`continue` silencieux) | Corrigé | L. 215-224 : le nombre de ronds est exigé avant le `continue`, qui ne joue plus que pour zéro rond attendu |
| Constat 4 (`impossibleSansRendezVous`) | Corrigé | `tests/interface/message-soir-sans-texte.test.ts` : faux `messageImpossible()`, formes courte et longue, priorité sur abonnement et refus |
| Constat 5 (commentaire) | Corrigé | `public/textes/deviner.js` l. 25-26 : « sur l'attente seulement », rond creux sur Répondre |
| Constat 6 (mélange de versions) | Corrigé | Replis ci-dessous |

**Le repli, clé par clé.** Chaque clé nouvelle est gardée par `typeof … === 'string'` avant d'être lue :
- `public/ecrans/repondre.js` l. 208 (`hier_sans_texte`), l. 641-643 et 647 (`rienARepondre.*`, `pasDeNouveauTexte`, `annonceVeille`), l. 426-431 (les cinq clés `…SansRendezVous`).
- `public/composants.js` l. 501-502 (`lu.rienRepondre`, `lu.soirSansTexte`).
- `public/ecrans/aujourdhui.js` l. 175 et 179 (`soirSansTexte`, `objet.sansTexte` avec `??`).
- `public/ecrans/revelation.js` l. 867-868 (`fin.rienSansTexte`, `fin.sansTexte`).
- Je n'ai trouvé aucune clé nouvelle lue sans garde dans ces quatre fichiers.

**Aucun `undefined`, aucune ligne vide.** Quand la garde échoue, la branche d'avant est prise en entier : compte à rebours au lieu de la phrase seule, pas de `ligne-du-soir`, pas de frise sans phrase du jour, « Jouer » et la fin d'avant.

**Soir ordinaire : inchangé.** Les gardes sont des `&&` ajoutés derrière `=== true`. Avec le fichier de mots d'aujourd'hui elles valent toujours vrai, donc aucune branche ne change.

**La condition `seul` : intacte.** `seul = sansTexte && compteARebours === 'nouveau_texte'` (l. 644), passée telle quelle à `blocMessage` (l. 677).

**`ditApresLeToucher` : comportement identique.**
- Même condition d'entrée qu'avant (`impossible || m.abonne || m.accord === 'refuse'`, inversée pour rendre `null`).
- Même priorité : impossible, puis abonné, puis refus.
- Même choix onglet ou icône, avec la même garde sur `depuisLIcone`.
- Le reste de `blocMessage` (ligne d'annonce, `data-ouvre`, l. 505 et suivantes) n'a pas bougé.

**Données figées.**
- Aucun `child_process`, aucun `git` dans le test ; chemins bâtis sur `import.meta.dirname` (l. 707-710).
- Chaque fichier porte sa ligne de provenance, n'importe rien et exporte le même nom que l'original.
- Le harnais exige que le texte remplacé soit présent une fois exactement (`harnais.ts` l. 231), donc un remplacement raté fait échouer le test au lieu de passer à vide.
- Aucun motif `$&`, `$1` ou `$$` dans les six fichiers, donc `String.replace` ne les déforme pas (l. 232).
- Les chemins sont sous `tests/navigateur/donnees/…/textes/`, pas sous `jeu/textes/`.

## 2. Constats

**1. À vérifier avant fusion — `typer:interface` couvre les fichiers figés.**
- Fichier : `jeu/tsconfig.interface.json` l. 18, qui inclut `tests/navigateur/**/*.js`.
- Les six fichiers gardent `// @ts-check` en ligne 2, donc ils sont typés. Le complément du rapport (commit `ae09660d`) cite `typer` et `controle`, pas `typer:interface`.
- À la lecture, rien ne devrait lever : ce sont des objets gelés sans import. Mais ce n'est pas constaté.
- Correction : relancer `typer:interface`. Je conseille aussi d'exclure `tests/navigateur/donnees/**` de ce tsconfig, pour qu'une règle de typage future ne force pas à retoucher une donnée marquée « Ne pas modifier ».

**2. Mineur — le mélange fichier par fichier n'est pas testé.**
- Le test remplace les trois fichiers de mots ensemble. Or chaque fichier est demandé à part : pendant un chevauchement, une page peut recevoir l'ancien `deviner.js` avec le nouveau `repondre.js`.
- Scénario, un soir sans texte : la carte dit « Pas de nouveau texte à 18h. », et la frise au-dessus dit « Nouveau texte », rond allumé. Ou « Rien à répondre… » sous une frise qui coche Répondre.
- C'est contradictoire, mais défini : ni `undefined` ni ligne vide. Il faut un soir sans texte et la fenêtre d'une mise en ligne. Je ne le tiens pas pour bloquant.
- Correction possible, sans urgence : deux cas de plus dans le test (un seul fichier ancien à la fois), pour prouver au moins l'absence d'erreur.

**3. Information — une garde qui peut faire dire faux, dans un cas qui n'existe pas aujourd'hui.**
- Fichier : `public/ecrans/repondre.js` l. 672.
- Le choix entre « … s'ouvre à 18h » et « pour l'instant » lit `sansTexte`, qui dépend maintenant aussi de la présence du mot `pasDeNouveauTexte`.
- Un fichier qui aurait `rienARepondre` sans `pasDeNouveauTexte` afficherait « le prochain texte s'ouvre à 18h » un soir sans texte. Aucun des deux fichiers figés n'est dans ce cas : `335b6c77` a les deux clés, `a888708f` aucune.
- Correction : lire à cet endroit le fait du serveur (`a.repere.soirSansTexte !== true`), pas la variable qui mêle le fait et le mot.

**4. Information — « ligne vide » se teste avec `:empty`.**
- Fichier : `soir-sans-texte.test.ts` l. 716.
- Une ligne qui ne contiendrait qu'une espace passerait. Aucun chemin du code n'en produit. Un contrôle sur le texte rogné serait plus strict.

**5. Information — le rapport des replis.**
- `docs/etape-6/rapports/soir-sans-texte-ecrans-replis-frontend.md` l. 3 : un `**` orphelin, et une première phrase qui semble tronquée.
- La l. 5 dit encore que le test lit l'historique git ; le complément en dessous le corrige.
- Ces deux rapports sont dans le dépôt principal, pas dans l'arbre de travail.

## 3. Décisions antérieures touchées

Aucune hors D-198, que ce code applique. Le repli ne crée aucun mot : il ressort des phrases déjà validées. D-112 : le saut connu en 320 × 568 reste (l. 670), commentaire à jour.

## 4. Limites et doutes

- Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` (délai de 10 minutes). Les renvois viennent des rapports et des commentaires du code.
- Je n'ai pas relu `style.css`, ni `web/textes-web.js` en entier, ni `client.js`.
- L'affirmation « le service worker ne cache rien » et l'empreinte des fichiers (`porte-web.ts` l. 36) sont celles de l'auteur ; je ne les ai pas vérifiées.
- Toujours ouverts, et pas du code : la passe WebKit, les tests avec base, le regard de la Direction artistique sur les captures, l'inscription des mots nouveaux au journal.
- À tester avec de vraies personnes : inchangé depuis la seconde revue (« Pas de texte » sous un rond creux sur Répondre ; « Continuer » qui mène à Deviner).

Fichiers lus dans `(scratchpad) wt-soir-ecrans/jeu/` :
- `public/ecrans/repondre.js` (l. 395-694)
- `public/composants.js` (l. 450-535)
- `public/ecrans/aujourdhui.js` (l. 150-185)
- `public/ecrans/revelation.js` (l. 855-878)
- `tests/interface/message-soir-sans-texte.test.ts` (en entier)
- `tests/navigateur/soir-sans-texte.test.ts` (l. 185-234, 600-786)
- `tests/navigateur/harnais.ts`, `tests/navigateur/donnees/mots-d-avant/`, `public/textes/`, `web/textes-web.js`, `package.json`, `tsconfig.interface.json` (par recherche)

Rapports lus dans `docs/etape-6/rapports/` : `soir-sans-texte-ecrans-revue-de-code-2.md`, `soir-sans-texte-ecrans-corrections-frontend-2.md`, `soir-sans-texte-ecrans-replis-frontend.md`.
