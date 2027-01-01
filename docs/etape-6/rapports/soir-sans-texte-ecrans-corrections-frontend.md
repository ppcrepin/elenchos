<!-- Front-end, 1er janvier 2027 : corrections des écrans du soir sans texte après la revue, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Commit `63a1b585` sur la branche `d198-ecrans`, dans `(scratchpad) wt-soir-ecrans`. Rien n'est poussé. `jeu/node_modules` n'a pas été commité.

**Tests (dans `jeu/` de l'arbre)**
- Sans base : 351 sur 351.
- `typer` : 0 erreur. `typer:interface` : 0 erreur. `controle` : OK.
- `tests/interface` : 55 sur 55.
- Navigateur sans base : 1 110 tests, 1 109 réussis, 1 sauté (les captures), 0 échec.
  - Lancés en cinq lots : la suite entière dépasse 10 minutes.
  - `bout-en-bout` et `porte-web-serveur` n'ont pas tourné : ils demandent une base.
  - `soir-sans-texte` passe de 38 à 52 tests.

**Migration : non.**

**Ce qui a été fait**
1. **Constat 1 (le serveur).**
   - `rien_a_reveler` porte maintenant toujours `sansTexte`, aux deux routes qui rendent cette réponse (`GET /api/revelation`, `POST /api/revelation/etape`).
   - Le calcul se fait dans la même transaction (`rienAReveler`, `src/serveur/routes/revelation.ts`).
   - Le type impose le champ avec ce code (`ErreurServie`, `routeur.ts`). L'enveloppe le recopie (`serveur.ts`). `contrat.ts` et `CONTRAT.md` sont alignés (1.7, 2.9, partie 6).
   - Une ancienne application n'est pas gênée : elle ne contrôle que `ok`, `fabricationMinimale`, `horloge` et `erreur`.
   - La fin seule lit le champ : « Pas de nouveau texte pour l'instant. » avec « Continuer » (`R.fin.rienSansTexte`). Sans le champ, ou à faux, la fin d'avant.
   - Tests ajoutés : un sans base (le calendrier simulé, puis l'enveloppe à travers le vrai serveur) et six dans le navigateur.
2. **Constat 3.** Le répondeur sert le jour suivant après la bascule. Le test vérifie que « Pas de nouveau texte » disparaît et que « Nouveau texte à 18h, dans 23 h 59 » s'affiche. J'exige l'égalité (une seule relecture), dans ce test et dans celui de la garde `zeroPour`.
3. **Constat 5.** La garde est en place, avec un test.
4. **Constat 6.** J'ai écrit un commentaire plutôt que de cacher la phrase : elle est vraie à l'affichage, et sans elle la carte ne dit plus rien.
5. **Constat 7.** Test écrit, il décrit ce qui se passe réellement dans l'application :
   - l'écran reste, avec le bandeau « Elenchos ne répond pas. Réessaie dans un moment. » dans l'en-tête ;
   - « Pas de nouveau texte à 18h. » reste sous le bandeau, fausse ;
   - au retour au premier plan, l'état est relu et le bandeau part.
   - Rien ne relit de lui-même avant ce retour. Chrome (`visibilitychange`) n'est pas testé.
6. **Constat 8.**
   - Le bloc est renommé. Un commentaire dit ce qu'il prouve, et ce qui tient seulement par la lecture du code.
   - Ajoutés : le thème sombre (tirets, gris du mot, ligne de la carte) et la veille avec « Nouveau texte à 18h, dans … » plus l'annonce.
   - Le refus du message quand la phrase est seule est testé sur iPhone et dans Chrome, onglet et icône, avec deux cas témoins ordinaires.
7. **La phrase du refus.**
   - Les quatre chaînes d'UX sont reprises mot pour mot (`refuseSansRendezVous` dans `textes/repondre.js` ; `refuseSansRendezVous`, `refuseIconeSansRendezVous`, `impossibleSansRendezVous` dans `web/textes-web.js`).
   - La condition est la même que pour `abonneSansRendezVous`.
   - `impossibleSansRendezVous` n'a pas de test navigateur : Chromium ne sait pas simuler ce garde-fou. Il n'est vérifié qu'à la lecture du code.
   - `contenu-test.md` : son annexe N10 est déclarée « en usage ». J'ai donc ajouté, après la ligne 258, une sous-ligne pour ce soir-là. La ligne 258 elle-même est inchangée.
8. **Les réponses de la Direction artistique.**
   - Constat 4 : sur Répondre, le rond reste creux, le mot reste à l'encre, VoiceOver dit « Pas de nouveau texte à 18h. ». Dans `composants.js`, deux commandes séparées, `sansTexte` et `tirets` ; la seconde ne vaut que sur l'attente. Deux cas de frise testés.
   - Constat 2 : les règles a, b et c sont appliquées telles quelles. Le repli de la règle a n'a pas servi : le lien placé en dernier ne fait rien défiler (testé dans les cinq formats).
   - Constat 9 : l'espace insécable est dans les deux chaînes, et testée.
   - Le défilement de 89 px déjà là n'est pas touché.

**Mesures (place qui reste, en px ; identiques en clair et en sombre)**
| État | 375 × 667 + barre 20 px | 360 × 640 | 320 × 568 | 320 × 568 + barre 20 px |
|---|---|---|---|---|
| Attente ordinaire | 189 → 206 | 187 → 204 | 72 → 89 | 52 → 69 |
| La veille, avec l'annonce | 163 → 188 | 161 → 186 | 46 → 71 | 26 → 51 |
| Pire cas + défi (cas rare combiné) | 102 → 114 | 99 → 111 | 8 → 20 | défile 12 → 0 |
| Veille : moins de trois + phrase du jour + défi + annonce | 2 → 27 | 0 → 25 | défile 115 → défile 90 | défile 135 → défile 110 |
| Même cas sans l'annonce (le 89 px déjà là) | 28 → 45 | 26 → 43 | défile 89 → défile 72 | défile 109 → défile 92 |

- Ce tableau est mesuré en mode application. Dans Chrome en 360 × 640 (porte web), les 13 états du test tiennent sans défiler, avec le harnais.
- Répondre et la fin de la révélation ne changent pas.
- Chiffres complets : `(scratchpad) frontend-mesure-2-tableau.md`. Captures : `(scratchpad) frontend-captures-2/`.

**Ce qui reste ouvert**
- Les mesures sont faites dans Chromium seulement. La passe WebKit (Safari sur iPhone) reste à faire avant la mise en ligne. C'est la limite que la Direction artistique signale sur la règle a.
- Personne n'a regardé les captures : le lien rapproché et la ligne collée au compte à rebours sont à voir par la Direction artistique.
- Le défilement de 320 × 568 (72 à 92 px, déjà là avant ce travail) n'est pas réglé. Le `continue` du test le cache toujours.
- Les mots nouveaux passent encore par le circuit, et sont à inscrire au journal (D-198 point 5, selon UX) : la fin seule et les quatre phrases du refus. UX est à prévenir pour l'espace insécable.
- Sur iPhone, ces phrases n'arrivent qu'avec une nouvelle version de l'application. Dans Chrome, elles arrivent par le serveur.
- Les tests avec base n'ont pas tourné.
