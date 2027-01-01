<!-- Front-end, 1er janvier 2027 : corrections de la seconde revue des écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Commit `66e719e5`, par-dessus `63a1b585`, sur la branche `d198-ecrans`, dans `(scratchpad) wt-soir-ecrans`. Rien n'est poussé. `jeu/node_modules` n'a pas été commité.

**Tests (dans `jeu/` de l'arbre)**
- Sans base : 351 sur 351.
- `typer` : 0 erreur. `typer:interface` : 0 erreur. `controle` : OK.
- `tests/interface` : 58 sur 58, dont 3 nouveaux.
- Navigateur sans base : 1 111 tests, 1 110 réussis, 1 sauté (les captures), 0 échec. `soir-sans-texte` fait 53 tests.
- `bout-en-bout` et `porte-web-serveur` n'ont pas tourné : ils demandent une base.

**Migration : non.**

**Constat 1 : je n'ai pas déplacé la règle c, et je vous demande de confirmer.**
- La revue se trompe sur un fait. Avant ce travail, la carte de l'attente était déjà à 12 px en haut et 10 en bas sous 700 px, et pas seulement sous 660. La règle qui le faisait date du lot A, dans le bloc 700 px ; c'est elle que j'ai remplacée.
- Mesuré avec l'ancien `style.css` de `335b6c77` : la carte est à 12/10 px en 360 × 680, 375 × 667, 360 × 640 et 320 × 568. Après ce travail, elle est à 10/8 px dans les quatre cas. Le point de départ de la Direction artistique était donc juste partout.
- Déplacer la règle c dans le bloc 660 px remettrait la carte à 16/14 px entre 661 et 700 px de haut. L'écran perdrait 8 px par rapport à avant ce travail, l'inverse du but. Si vous la voulez quand même, c'est une ligne à déplacer.
- J'ai ajouté le format 360 × 680 (Chrome) au test de défilement. Le test vérifie aussi la carte à 10/8 px sous 700 px de haut.

Place qui reste (px), avant → après :

| État | 375 × 667 + barre 20 px | 360 × 680 | 360 × 640 | 320 × 568 |
|---|---|---|---|---|
| Attente ordinaire | 189 → 206 | 222 → 239 | 187 → 204 | 72 → 89 |
| La veille, avec l'annonce | 163 → 188 | 196 → 221 | 161 → 186 | 46 → 71 |

- **Le « 375 × 667 » du harnais** est une fenêtre de 375 × 667 (`ecran` remplace la fenêtre du profil), avec une zone sûre de 20 px en haut.
- **La vraie fenêtre de l'application sur un iPhone SE 2e ou 3e génération** fait, d'après la config et le CSS : 375 × 667. `capacitor.config.json` met `contentInset: "never"`, donc la page passe sous la barre d'état et se décale d'elle-même de la zone sûre (`env(safe-area-inset-top)`, `style.css` l. 52). Le harnais correspond donc à l'appareil. La page tombe dans le bloc 700 px, pas dans le bloc 660 px.
- Ce n'est pas mesuré sur un vrai iPhone.

**Les autres constats**
- **Constat 2.** Le seuil du cas rare passe à 4 px. Mesuré : 0 px, contre 12 avant. La marge couvre l'arrondi des polices ; elle est plus petite qu'une ligne de petite taille (17,7 px), donc une ligne de plus fait échouer le test.
- **Constat 3.**
  - Dans le test de la frise, le nombre de ronds de chaque dessin est vérifié, calculé d'après la frise attendue. Une classe renommée fait échouer le test au lieu de le sauter.
  - Le saut du défilement déjà connu en 320 × 568 reste, avec son commentaire mis à jour : 72 px après les règles, 92 avec la barre d'état.
- **Constat 4.**
  - La phrase dite après le toucher du message sort de `blocMessage` dans une fonction sans DOM, `ditApresLeToucher` (`public/ecrans/repondre.js`).
  - Nouveau test hors navigateur, `tests/interface/message-soir-sans-texte.test.ts`, avec un faux `messageImpossible()`. Il couvre le navigateur qui ne peut pas, le refus sur iPhone, dans l'onglet et dans l'icône, l'abonnement, et le cas où rien n'est décidé.
  - Au passage, `phrasesDuMessage` retrouve sa forme d'avant.
- **Constat 5.** Le commentaire de `textes/deviner.js` dit maintenant : tirets et gris sur l'attente seulement, rond creux sur Répondre.
- **Constat 6 : oui, le mélange est possible, et il est corrigé.**
  - Le service worker ne cache rien : aucun écouteur `fetch`.
  - Les fichiers partent en `no-cache` avec une empreinte (`porte-web.ts` l. 36) : ils sont redemandés à chaque ouverture.
  - Pendant le chevauchement d'une mise en ligne, les deux serveurs répondent. Une même page peut alors recevoir le nouvel écran et l'ancien fichier de mots.
  - Correction : sans la clé courte, c'est la phrase d'avant qui s'affiche, pour les quatre phrases du refus et pour « C'est fait. ». Testé avec les mots d'avant.
  - Le même risque vaut pour toute clé nouvelle : la fin seule (`R.fin.rienSansTexte`) et les autres mots nouveaux du soir sans texte n'ont pas de repli. Je ne l'ai pas étendu sans brief.

**Ce qui reste ouvert**
- La décision sur la règle c, ci-dessus.
- La passe WebKit.
- Les tests avec base.
- Le défilement déjà connu en 320 × 568.
- L'inscription au journal des mots nouveaux.


**Note de l'orchestrateur.** Vérifié dans `style.css` de `335b6c77` : la ligne 679, dans le bloc `max-height: 700px`, met déjà la carte de l'attente à 12 px en haut et 10 en bas. Front-end a raison ; la règle c reste dans le bloc 700 px.
