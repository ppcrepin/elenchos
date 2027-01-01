<!-- Direction artistique, 1er janvier 2027 : le rond, la place et l'espace insécable du soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Je suis la revue.** Sur Répondre, un soir sans texte : le mot « Pas de texte » sous un rond creux. Les tirets sont réservés à l'attente.

Raison en une ligne : les tirets affirment « rien ici », et sur Répondre l'écran ne sait pas encore ce qui se révèle ; le rond creux ne promet rien et ne nie rien.

Précisions pour Front-end :
- Le dessin sur Répondre est exactement celui de « Nouveau texte » aujourd'hui : rond creux à double filet gris, « 18h » dedans, mot à l'encre. Seul le mot change.
- Le gris du mot va avec les tirets : il reste sur l'attente seulement.
- VoiceOver garde « Pas de nouveau texte à 18h. » sur Répondre : la phrase est vraie.
- Dans `composants.js` (l. 495 à 524), `sansTexte` commande aujourd'hui à la fois la phrase lue et la classe `sans-texte`. Il faut deux commandes : la phrase lue suit le mot, la classe ne se pose que sur l'attente (`e.type === 'en_attendant'` dans `friseDuJour`, `ecrans/aujourdhui.js` l. 170-176).
- L'allumage ne change pas : sur Répondre, le rond de 18h n'est jamais allumé (Répondre est en cours).
- Le passage « Pas de texte » creux sur Répondre, puis « Révélation » allumée sur l'attente, est le même changement de mot qu'aujourd'hui entre « Nouveau texte » et « Révélation ».
- Cela corrige ma recommandation (frise, partie 2, « un complément que je recommande »), qui ne distinguait pas Répondre de l'attente.

## 2. La place (constat 2)

**Je reprends 25 px, en trois règles.** Toutes dans le bloc `@media (max-height: 700px)` de `style.css` (l. 665-680), limitées à `[data-ecran="en_attendant"]`. Aucune couleur, aucun mot, rien de caché, aucun corps de police changé, toutes les cibles de 44 px gardées.

| Règle | Aujourd'hui | Sous 700 px de haut | Gain | Où il s'applique |
|---|---|---|---|---|
| a. `[data-ecran="en_attendant"] .phrase-du-jour > .link` (« Voir mon portrait › ») | `margin-top: -4px` (l. 493) | `margin-block: -9px -8px` | 13 px | toute attente avec la phrase du jour |
| b. `[data-ecran="en_attendant"] .soiree .ligne-du-soir` (l'annonce et « Pas de nouveau texte à 18h. » en petit) | à 6 px du compte à rebours, interligne 1,45 (l. 509) | `margin-top: -6px; line-height: 1.3` | 8 px | là où la ligne est ajoutée |
| c. `[data-ecran="en_attendant"] .soiree` (l. 679) | `padding-top: 12px; padding-bottom: 10px` | `padding-top: 10px; padding-bottom: 8px` | 4 px | toute attente |

Pourquoi ces trois endroits :
- **a.** Le lien fait 44 px de haut pour 21 px de texte : 23 px d'air non dessiné, le plus grand de l'écran. La marge négative garde la cible de 44 px, elle déborde seulement sur du texte qu'on ne touche pas. C'est le procédé déjà en place pour « Revoir la révélation › » (l. 465). Il reste 2,5 px entre les boîtes de ligne, soit environ 9 px entre les lettres, plus que l'interligne de la phrase (7 px) : le lien reste détaché.
  - Limite à −8 px en bas, pas plus : quand le lien est le dernier du corps, sa cible tombe juste dans la marge basse du corps (8 px). Au-delà, l'écran peut défiler à cause d'elle. Pour la même raison, je ne touche pas à la marge basse de `.corps` sur cet écran.
- **b.** La ligne se colle au compte à rebours au lieu de flotter entre lui et le bouton. Les deux se lisent d'un bloc : « Révélation à 18h, dans 3 h 12 / Jeudi à 18h, pas de nouveau texte. » Les 12 px au-dessus du bouton restent. Cela corrige ma partie 4 (« à l'écart de la carte, 6 px »), sous 700 px seulement. La phrase seule, en grand, n'est pas concernée.
- **c.** 10 px en haut et 8 en bas dans une carte à coins de 16 px : le texte est centré, rien ne touche les coins.

Effet attendu (calculé d'après les mesures de Front-end, pas mesuré) :
- 375 × 667, cas le plus chargé avec l'annonce : de 2 px à environ 27 px de reste.
- 360 × 640 dans Chrome : l'annonce coûtait 26 px. Elle en coûte 18, et l'attente en rend 17 par ailleurs. Les écrans qui défilaient de 1 à 20 px retrouvent environ 5 à 24 px de reste.
- L'attente ordinaire gagne aussi 17 px. L'écran avec l'annonce n'est plus qu'1 px plus chargé que l'attente d'aujourd'hui.
- 320 × 568 (cercle de moins de trois + phrase du jour + défi) : le défilement passe de 115 à environ 90 px. Ce cas défilait déjà de 89 px avant ce travail. Ces 25 px ne le règlent pas : il reste à traiter à part (point ouvert 3 de Front-end).

Ce que je refuse de prendre, et pourquoi :
- le corps de la question de la carte (1,6 rem), du compte à rebours, de la phrase du jour : ce sont les tailles validées de l'attente, et le gain est de 2 à 5 px ;
- le titre de l'en-tête : il doit garder la même hauteur sur Deviner, Répondre et l'attente ;
- la frise : sa hauteur ne change jamais.

Si WebKit défile encore après ces trois règles en 360 × 640, j'accepte l'écart sous le plancher plutôt que de réduire une police.

## 3. L'espace insécable (constat 9)

**Oui, dans les deux.** `\u00a0` entre « à » et « 18h » dans `pasDeNouveauTexte` et `annonceVeille` (`textes/repondre.js` l. 65-66), comme dans `aDixHuit`.

- Raison : « 18h. » seul sur une ligne, en 1,45 rem gras au milieu de la carte, se lirait comme un titre. L'équilibrage des lignes ne le garantit pas.
- Effet sur la mise en page, estimé : aucun dans l'annonce (environ 190 px pour 256 px de place en 320 de large, une seule ligne). Dans la phrase seule, la coupe reste « Pas de nouveau / texte à 18h. ».
- Ce n'est pas un mot nouveau, c'est de la typographie. UX est à prévenir, puisque le fichier des mots est le sien.
- Je ne demande pas la même chose dans « Révélation à 18h, dans … » et « Nouveau texte à 18h, dans … » : ces lignes sont validées sur capture, et une insécable peut y déplacer une coupe.

## Décisions antérieures touchées

- Aucune entrée du journal n'est modifiée.
- D-198 point 5 : le mot « Pas de texte » reste partout où UX le demande ; seul le dessin du rond change sur Répondre.
- D-112 : les trois règles visent à le tenir en 375 × 667 et à ramener le 360 × 640 sans défilement.
- D-116 point 2 g (l'attente en quatre blocs) : marges resserrées sous 700 px, aucun bloc retiré ni déplacé.
- D-012 et D-128 : tenus, aucune couleur touchée.
- Deux points de mon propre rapport `soir-sans-texte-frise-da.md` sont corrigés : partie 2 (les tirets, attente seulement) et partie 4 (l'écart de 6 px de la ligne, sous 700 px).

## Limites et doutes

- **Rien n'est mesuré.** Les gains sont des calculs d'après `style.css`. À remesurer au harnais en 375 × 667, 360 × 640, 320 × 568, clair et sombre, et dans WebKit avant toute mise en ligne.
- **La règle a est la plus fragile.** La cible du lien qui déborde de 8 px en bas tombe au pixel dans la marge du corps. Si WebKit compte autrement, un défilement de quelques pixels peut apparaître quand le lien est le dernier élément. Repli : `-9px -4px` (gain de 9 px au lieu de 13).
- **27 px de reste en 375 × 667 couvrent une ligne de petite taille en plus (20 px), pas une ligne de la phrase du jour en plus (23,5 px) avec marge.** Si WebKit coupe la phrase du jour une ligne plus tôt que Chromium, il reste 3 px.
- **À regarder sur capture** : le lien « Voir mon portrait › » rapproché de la phrase du jour, et la ligne grise collée au compte à rebours caramel. Je les juge bons sur le papier, je ne les ai pas vus.
- **À tester avec de vraies personnes** : « Pas de texte » sous un rond creux sur Répondre, puis « Révélation » allumée sur l'attente, le même jour. Est-ce lu comme une suite normale ou comme une contradiction ?
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md`, `docs/produit.md` et `docs/vision.md` pour cette réponse (délai de 10 minutes). Les décisions citées le sont d'après les trois rapports et les commentaires du code. Cohérence doit vérifier ces renvois.

Fichiers lus :
- `.claude/agents/direction-artistique.md`
- `docs/etape-6/rapports/soir-sans-texte-frise-da.md`
- `docs/etape-6/rapports/soir-sans-texte-ecrans-frontend.md`
- `docs/etape-6/rapports/soir-sans-texte-ecrans-revue-de-code.md`
- `(scratchpad) wt-soir-ecrans/jeu/public/style.css` (extraits)
- `(scratchpad) wt-soir-ecrans/jeu/public/composants.js` (l. 475-524)
- `(scratchpad) wt-soir-ecrans/jeu/public/ecrans/aujourdhui.js` (l. 140-189)
- `(scratchpad) wt-soir-ecrans/jeu/public/ecrans/repondre.js` (l. 540-660)
- `(scratchpad) wt-soir-ecrans/jeu/public/textes/repondre.js` (par recherche)

`typo.js` n'a pas été ouvert. Aucun fichier écrit, aucun fichier interdit ouvert.
