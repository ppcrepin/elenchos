<!-- Front-end, 1er janvier 2027 : écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Écrans** : les écrans d'un soir sans texte sont construits (D-198 points 4 et 5). Une réponse sans les nouveaux champs, ou avec ces champs à faux, donne les écrans d'aujourd'hui, au même DOM près, vérifié contre le code d'avant. Commit `dd08b1cd` sur `d198-ecrans`, dans l'arbre `wt-soir-ecrans`. Rien n'est poussé.

**Fichiers touchés** (tous dans `jeu/`)
- `public/textes/repondre.js`, `public/textes/deviner.js`, `public/textes/revelation.js` : les mots d'UX, mot pour mot, avec les apostrophes typographiques.
  - J'ai ajouté une seule chose : une espace insécable entre « à » et « 18h » dans « Rien à répondre : le prochain texte s'ouvre à 18h. », comme la Direction artistique le demande.
  - Le repli « Rien à deviner : il n'y avait pas de texte. » est gardé en commentaire, pas comme mot.
- `public/composants.js`
  - `repere` : Répondre passe en `rien` quand `rienARepondre` est vrai. Le rond de 18h « Pas de texte » est en tirets et jamais allumé. `rien` compte comme `fait` pour allumer 18h, comme la note de la Direction artistique le demande.
  - `relireALaBascule` (nouvelle) : la minuterie de 18h sans compte à rebours affiché.
- `public/ecrans/aujourdhui.js` (`friseDuJour`), `public/ecrans/repondre.js` (l'attente, la carte du soir, le bandeau de Répondre, « C'est fait. »), `public/ecrans/revelation.js` (`ecranFin`).
- `public/style.css` : deux règles seulement, sans aucune couleur nouvelle. On y trouve le gris `--muted` et le trait « rien » qui existe déjà.
- Nouveau : `tests/navigateur/soir-sans-texte.test.ts`.
- Rien dans `src/`, ni dans `contrat.ts`, ni dans `web/`.

**États construits**
- **La frise**
  - Répondre « – » : VoiceOver lit « Rien à répondre. ».
  - Sous 18h, « Pas de texte » en gris, rond en tirets gris : VoiceOver lit « Pas de nouveau texte à 18h. ».
  - « Révélation » reste quand quelque chose se révèle, et s'allume après Deviner.
  - Vérifié sur l'attente, Deviner et Répondre.
- **L'attente d'un jour sans texte** : la frise, puis « Rien à répondre : le prochain texte s'ouvre à 18h. » ou « … pour l'instant. ».
- **La carte du soir**
  - « {Jour} à 18h, pas de nouveau texte. » la veille.
  - « Pas de nouveau texte à 18h. » sous le compte à rebours, ou seule, en grand, sans rôle « timer ». Dans ce cas, l'écran se relit quand même à 18h : c'est testé.
  - Après l'abonnement, « C'est fait. » quand rien ne part ce soir-là.
  - Jamais deux lignes ensemble.
- **Répondre** : « Rien à deviner : pas de texte hier. », un seul bandeau. Le cercle qui dort et le cercle de moins de trois gardent leur phrase.
- **La fin de la révélation** : « Pas de nouveau texte après cette révélation. » et « Continuer ».

**Mesures D-112**
Navigateur préinstallé (`require('playwright')`, `chromium.launch()` sans option), `deviceScaleFactor: 1`. Chaque case donne la place qui reste, ou « défile N » :

| État | 375×667 (barre de 20 px) | 320×568 | 320×568 + barre de 20 px |
|---|---|---|---|
| Attente ordinaire (référence) | 189 | 72 | 52 |
| La veille, avec l'annonce | 163 | 46 | 26 |
| Révélation + « Pas de nouveau texte à 18h. » | 163 | 46 | 26 |
| La phrase seule | 217 | 72 | 52 |
| Jour sans texte, « s'ouvre à 18h » | 288 | 194 | 174 |
| Samedi d'une série (trois ronds en tirets) | 317 | 195 | 175 |
| Pire cas de la Direction artistique (cercle de moins de trois, vote, message, ligne) | 152 | 58 | 38 |
| Même cas + ligne du défi (cas rare combiné) | 102 | 8 | **défile 12** |
| Répondre, « pas de texte hier » (aujourd'hui : 72 / 23 / 13) | 82 | 33 | 23 |
| Fin de la révélation, sans texte (inchangé) | 378 | 303 | 283 |
| La veille : cercle de moins de trois + phrase du jour + défi + annonce (aujourd'hui sans l'annonce : 28 / défile 89 / défile 109) | **2** | défile 115 | défile 135 |

- Le cas rare combiné de la Direction artistique défile de 12 px en 320 × 568, et seulement avec la barre d'état. Le bouton reste visible. C'est dans les 10 à 30 px qu'elle admettait.
- Avec le harnais, l'annonce ajoutée à tous les états d'attente déjà testés tient en 375 × 667, 393 × 852 et 360 × 780.
- En 360 × 640 dans Chrome (sous le plancher, mesuré à la demande d'UX), l'annonce fait défiler les attentes les plus chargées de 1 à 20 px. Aujourd'hui, elles tiennent.
- Captures : `(scratchpad) frontend-captures/`. Script : `(scratchpad) frontend-mesure-soir.cjs`.

**Tests** (dans `jeu/` de l'arbre)
- `node --test "tests/socle/*-sans-base.test.ts"` : 345 sur 345.
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur. `npm run controle` : OK.
- `tests/interface/*.test.ts` : 55 sur 55. Aucun script de `package.json` ne les lance seuls : `npm test` les prend avec les tests qui demandent une base.
- Tests navigateur (`test:navigateur`) sans base : 1 096 tests, 1 095 réussis, 1 sauté (les captures, qui attendent `ELENCHOS_CAPTURES`), 0 échec. Mon nouveau fichier en fait 38 sur 38.
- Pas lancés :
  - `bout-en-bout` et `porte-web-serveur`, qui demandent une base ;
  - la passe WebKit, qui tourne sur macOS.
- Mes états nouveaux ne sont mesurés qu'en clair. Le sombre a la même mise en page.

**Migration : non.**

**Ce qui reste ouvert ou à faire trancher**
1. **« Ouvre Elenchos après 18h pour la révélation. » devient fausse.** UX ne la couvre pas : je n'ai rien changé, à UX de voir. Elle paraît dans la carte du soir, après le toucher de « Recevoir le message de 18h », quand la carte dit « Pas de nouveau texte à 18h. » seule. Quatre chaînes la portent :
   - `public/textes/repondre.js`, `REPONDRE.message.refuse` (l'iPhone refuse) ;
   - `web/textes-web.js`, `WEB.message.refuse` et `refuseIcone` (Chrome refuse) ;
   - `web/textes-web.js`, `WEB.message.impossible` (le message ne peut pas arriver dans ce navigateur).
2. **L'annonce fait défiler des écrans à deux tailles.** D-198 point 7 dit qu'un dépassement va au porteur.
   - En 375 × 667, elle tient, mais avec 2 px de reste dans le cas le plus chargé.
   - En 360 × 640 dans Chrome, elle fait défiler de 1 à 20 px des écrans qui tiennent aujourd'hui.
   - Deux pistes : l'accepter comme exception sous le plancher, ou que la Direction artistique reprenne environ 20 px sur l'attente sous 660 px de haut.
3. **Un défilement déjà là aujourd'hui, sans lien avec ce travail.** En 320 × 568, l'attente d'un cercle de moins de trois, avec la phrase du jour et un défi, défile de 89 px (109 avec la barre d'état). Cette taille n'était pas mesurée pour l'attente. C'est bien plus que les « 10 à 30 px » admis : il faut le nommer comme exception (D-112 point 3) ou le corriger.
4. **Quand le serveur répond « rien à révéler »**, la fin garde « Et maintenant, la question d'aujourd'hui. » et « Jouer ». Cette réponse ne porte pas `sansTexte`. Le cas est rare, mais faux un soir sans texte : au Back-end de dire s'il ajoute le champ.

**Décisions touchées** : aucune hors D-198, que ce travail applique.
- L'ajout de la frise à l'attente (D-116 point 2 g) est déjà nommé par D-198 et accepté par la Direction artistique.
- D-012, D-128 et D-065 point 1 tiennent : aucune couleur nouvelle, et rien ne montre qui n'a pas répondu (« déjà joué » est absent d'un jour sans texte).
