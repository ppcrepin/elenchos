<!-- Seconde revue de code (Front-end, modèle de relecture), 1er janvier 2027 : les écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**Verdict : à fusionner après corrections.** Une seule correction demande un choix (constat 1, la règle c entre 661 et 700 px de haut), le reste est mineur. Aucun constat bloquant, aucun bug nouveau dans le chemin serveur ni dans les écrans. Deux préalables à la mise en ligne restent ouverts et ne sont pas du code : la passe WebKit et le regard de la Direction artistique sur les captures.

Revue en lecture seule : rien lancé, aucun test exécuté, aucun fichier interdit ouvert. Les chiffres (tests, mesures) sont ceux de l'auteur.

## 1. Les constats de la première revue

| N° | Sujet | État | Vérifié où |
|---|---|---|---|
| 1 | La fin « rien à révéler » un soir sans texte | Corrigé | `routes/revelation.ts` l. 156-162, 994, 1029 ; `ecrans/revelation.js` l. 213, 865-874 ; tests l. 569-596 |
| 2 | 2 px de reste en 375 × 667 | En partie | Les trois règles sont en place (`style.css` l. 687-689), le reste mesuré passe de 2 à 27 px. WebKit non mesuré. Voir constat 1 ci-dessous |
| 3 | Le test de la minuterie | Corrigé | Tests l. 410-456 : le répondeur sert le lendemain, l'écran redessiné est vérifié, égalité exigée |
| 4 | Le rond en tirets sur Répondre | Corrigé | `composants.js` l. 500-501, 530 ; `aujourdhui.js` l. 173-180 |
| 5 | `annonceSansTexte` malformé | Corrigé | `ecrans/repondre.js` l. 620 |
| 6 | La phrase seule sans horloge | Corrigé par un commentaire (l. 627-630). J'accepte le choix : la phrase est vraie à l'affichage |
| 7 | L'échec réseau à 18h | Corrigé (confirmé par test, l. 458-487) | La phrase reste, fausse, sous le bandeau « Elenchos ne répond pas », jusqu'au retour au premier plan. Le bandeau signale l'écran périmé : acceptable. Le retour dans Chrome (`visibilitychange`) n'est pas testé |
| 8 | Les tests « facultatifs » | Corrigé | Bloc renommé et commenté (l. 598-601) ; thème sombre, refus, veille avec annonce ajoutés. Pas d'instantané pris sur l'ancien commit : la variante que j'avais admise |
| 9 | L'espace insécable | Corrigé | `textes/repondre.js` l. 67-68 |

## 2. Ce qui tient

- **`sansTexte` de `rien_a_reveler`.**
  - Calcul dans la même transaction, aux deux routes : `servir(c, lu)` est appelé dans le rappel de `commeLeJoueur` (l. 994-1001), et `rienAReveler(c, r.jour)` dans celui de la route `etape` (l. 1029).
  - Même requête et même jour que `Revelation.sansTexte` (l. 852) : `texteSOuvreLe(c, jourRevele)`. Les deux champs ne peuvent pas se contredire.
  - Le type `ErreurServie` est bien distribué (`routeur.ts` l. 23-25) : le champ est obligatoire avec ce code, interdit de fait ailleurs. `serveur.ts` l. 320 ne le recopie que s'il est défini. Aucun autre endroit ne rend `rien_a_reveler`.
  - Ancienne application iPhone : `estEnveloppe` (`client.js` l. 137-142) ne contrôle que `ok`, `fabricationMinimale`, `horloge` et `erreur`. Un champ de plus ne la gêne pas. Elle garde la phrase d'avant, comme D-198 point 6 le prévoit.
  - L'écran : `memoire.rienSansTexte` n'est lu qu'avec `etat === 'rien'`, et réécrit à chaque réponse. Pas d'état qui traîne d'une ouverture à l'autre.
- **Soir ordinaire.** Toutes les branches testent `=== true`. Sans les champs ou à faux : même DOM, mêmes mots, même bouton « Jouer ». Une réserve, voulue : sous 700 px de haut, l'attente ordinaire est resserrée de 17 px par les règles a et c. C'est la décision de la Direction artistique, pas un effet de bord, mais « identique » ne vaut donc que pour le contenu, pas au pixel.
- **Les mots, au signe près.** Les quatre phrases du refus (`textes/repondre.js` l. 117 ; `web/textes-web.js` l. 95, 96, 101) et la fin seule (`textes/revelation.js` l. 70) sont celles d'UX, apostrophes courbes et « › » compris. La condition est la même que `abonneSansRendezVous` : `seul` (`ecrans/repondre.js` l. 617, 650). Le dimanche des titres seuls et le vote sans cartes gardent la phrase longue, ce qui est juste puisqu'une révélation les attend.
- **Les trois règles CSS.** Dans le bloc `max-height: 700px`, limitées à `[data-ecran="en_attendant"]`, aux valeurs de la Direction artistique. Aucune couleur, aucun `display`, aucun corps de police. Les marges négatives ne réduisent pas la cible du lien. La règle b ne touche pas la phrase seule (classe `rebours`). Les spécificités l'emportent bien sur les règles de base (l. 493, 509, 561).
- **`sansTexte` / `tirets`.** Deux commandes distinctes : la phrase lue et le mot suivent `sansTexte`, la classe `sans-texte` suit `tirets`, posé seulement si `e.type === 'en_attendant'`. Sur Répondre : rond creux, mot à l'encre, VoiceOver dit « Pas de nouveau texte à 18h. ». Le rond ne s'allume jamais avec `sansTexte`.
- **D-012, D-128.** Aucune couleur nouvelle, aucune position montrée.
- **D-065 point 1.** Le champ de l'enveloppe est un fait du calendrier, le même pour tous. Rien ne dit qui n'a pas répondu.

## 3. Constats

**1. Moyen — la règle c retire 12 px à la carte entre 661 et 700 px de haut, pas 4.**
- Fichier : `jeu/public/style.css` l. 689, contre l. 472 et l. 561.
- La Direction artistique part de « 12 px en haut, 10 en bas aujourd'hui ». Ce n'est vrai que sous 660 px (l. 561, bloc `max-height: 660px`). Entre 661 et 700 px, la carte est à 16 et 14 px (l. 472).
- Scénario : un téléphone Android dans Chrome dont la fenêtre fait 680 px de haut. La carte passe de 16/14 à 10/8 d'un coup, et revient à 16/14 à 701 px. Aucun des cinq formats du test ne semble tomber dans cette plage : le gain mesuré de 17 px sur l'attente ordinaire (13 + 4) montre que le format « 375 × 667 » du harnais est sous 660 px. Ni mesuré, ni vu sur capture.
- Correction : faire trancher la Direction artistique entre deux voies.
  - Garder la règle telle quelle, et ajouter un format de test entre 661 et 700 px de haut, avec capture.
  - Déplacer la règle c dans le bloc `max-height: 660px`. Entre 661 et 700 px, les règles a et b reprennent encore 21 px.
- À vérifier au passage : la hauteur réelle de la fenêtre dans l'application sur un iPhone SE. Si elle vaut 667 px et non 647, le gain réel y serait de 33 px et non 25, et le harnais ne représenterait pas l'appareil. C'est une hypothèse, je n'ai pas pu la lever à la lecture.

**2. Mineur — la tolérance du cas rare n'est plus celle des mesures.**
- Fichier : `jeu/tests/navigateur/soir-sans-texte.test.ts` l. 669.
- Le test admet 30 px de défilement en 320 × 568 pour les cas « rares ». Le tableau de l'auteur donne 0 px après correction (12 avant). Une régression de 29 px passerait.
- Correction : ramener le seuil à la valeur mesurée, avec une petite marge dite.

**3. Mineur — un `continue` silencieux dans le test de la frise.**
- Fichier : même test, l. 212.
- Si le sélecteur ne trouve rien, le cas est sauté sans échec. Un renommage de classe ferait passer le test à vide.
- Correction : un compte attendu par cas, ou un échec quand le sélecteur attendu manque.

**4. Mineur — `impossibleSansRendezVous` n'a aucun test.**
- Fichier : `jeu/public/ecrans/repondre.js` l. 475.
- L'auteur le dit. La branche tient à la lecture. Un test d'interface (hors navigateur) avec un faux `g.web.messageImpossible()` la couvrirait sans Chromium.

**5. Information — un commentaire resté sur l'ancien dessin.**
- Fichier : `jeu/public/textes/deviner.js` l. 25-26 : « Le rond de 18h passe alors en tirets gris », sans dire « sur l'attente seulement ». À aligner sur `composants.js` l. 484-488.

**6. Information — mélange de versions dans Chrome, à confirmer.**
- `ecrans/repondre.js` lit trois clés nouvelles de `web/textes-web.js`. Si une page pouvait charger le nouvel écran avec l'ancien fichier de mots (cache du service worker), la phrase serait indéfinie. Je n'ai pas vérifié comment les deux fichiers sont mis en cache ensemble. Le risque existe pour toute clé nouvelle, il n'est pas propre à ce commit.

## 4. Décisions antérieures touchées

- Aucune hors D-198, que ce code applique.
- D-116 point 2 g (l'attente en quatre blocs) : marges resserrées sous 700 px, aucun bloc retiré. Le constat 1 en précise la portée.
- D-112 : tenu dans Chromium sur les formats testés, sauf le 320 × 568 déjà connu (72 à 92 px), toujours masqué par le `continue` de la l. 661.
- D-012, D-128, D-065 point 1 : tenus.
- Les mots nouveaux (la fin seule, les quatre phrases du refus) restent à inscrire au journal, selon UX.

## 5. Limites et doutes

- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` pour cette seconde revue (délai de 15 minutes). Les décisions citées le sont d'après les rapports et les commentaires du code. Cohérence doit vérifier ces renvois.
- Je n'ai pas lu le diff git : j'ai lu les fichiers de l'arbre. `CONTRAT.md` n'a été vu que par recherche. Le test sans base du serveur et `tests/interface` n'ont pas été ouverts.
- WebKit : toujours non mesuré. La règle a est la plus fragile, la Direction artistique a donné son repli.
- Personne n'a regardé les captures : le lien rapproché de la phrase du jour, la ligne grise collée au compte à rebours.
- Les tests avec base n'ont pas tourné.
- À tester avec de vraies personnes : « Pas de texte » sous un rond creux sur Répondre, puis « Révélation » allumée sur l'attente le même jour ; et « Pas de nouveau texte pour l'instant. » suivi de « Continuer » qui mène à Deviner, le premier soir vide d'une série.

Fichiers lus dans `(scratchpad) wt-soir-ecrans/jeu/` :
- `src/serveur/routes/revelation.ts` (en entier)
- `src/serveur/routeur.ts`, `src/serveur/serveur.ts`, `src/serveur/textes.ts`, `src/contrat.ts`, `CONTRAT.md` (par recherche)
- `public/composants.js`, `public/ecrans/aujourdhui.js`, `public/client.js` (par recherche)
- `public/ecrans/repondre.js` (l. 395-669), `public/ecrans/revelation.js` (l. 170-323, 856-925)
- `public/style.css` (l. 460-564, 665-705)
- `public/textes/repondre.js` (l. 52-119), `public/textes/revelation.js` (l. 56-75), `public/textes/deviner.js` et `web/textes-web.js` (par recherche)
- `tests/navigateur/soir-sans-texte.test.ts` (l. 404-678)

Rapports lus dans `docs/etape-6/rapports/` : `soir-sans-texte-ecrans-revue-de-code.md`, `soir-sans-texte-ecrans-corrections-frontend.md`, `soir-sans-texte-trois-reponses-da.md`, `soir-sans-texte-phrase-du-refus-ux.md`.
