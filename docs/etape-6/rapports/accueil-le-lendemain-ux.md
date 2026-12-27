<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'accueil, « Le lendemain » : l'avis d'UX

**En bref.** « Le lendemain » est juste et règle l'hésitation des quatre lecteurs. Je propose une retouche de plus, sur la troisième phrase : « Puis à 18h » au lieu de « À 18h ». Elle répond au doute que gardent les deux lecteurs qui ont lu la phrase du Vérificateur, et elle reste vraie pour celui qui joue le soir. Ma version a 166 signes, autant que la phrase affichée aujourd'hui.

## 1. La phrase est-elle juste ?

**Pour la boucle du jeu : oui.**
- `docs/etape-6/regles.md` §2, « Le jour de jeu » : un jour de jeu va de 18h à 18h. Pendant ce jour, on devine les réponses au texte de la veille, puis on répond au texte du jour. À 18h, on découvre les réponses au texte de la veille.
- `docs/produit.md` §2 dit la même chose : « Tu devines qui, dans ton cercle, a répondu quoi hier, puis tu réponds au texte du jour ».
- Donc : on répond le jour J, on devine le jour J+1, et on découvre qui avait dit quoi le jour J+1 à 18h. Le brief a raison.
- La fiche dit déjà « Le lendemain, tu devines » (lignes 70 et 128), comme la vidéo (D-173 point 3).
- La phrase actuelle était fausse de deux façons. Elle laisse croire que tout se passe le même jour. Et au jeu, l'ordre est inverse : on devine d'abord, on répond ensuite (le repère de la journée, produit §5).

**Une nuance, qui justifie ma retouche.** « Le lendemain » compte en jours de jeu, et un jour de jeu change à 18h.
- **Celui qui répond le matin**, par exemple jeudi à 9h, peut deviner dès jeudi 18h. C'est plus tôt que ce que dit la phrase. Aucune promesse n'est rompue.
- **Celui qui joue le soir.** Le message de 18h attire du monde juste après 18h. Si on répond jeudi à 18h30, c'est déjà le texte de vendredi. On le devine vendredi soir. Les réponses se découvrent samedi à 18h.
  - Avec « À 18h », compris comme « le lendemain à 18h », ce joueur attend vendredi 18h : il se trompe d'un jour.
  - Avec « Puis à 18h », c'est-à-dire « au 18h qui suit la devinette », la phrase est juste pour les deux joueurs.

**Pour le tout premier jour : oui, et plus juste que la phrase actuelle.**
- **Le créateur.** C'est surtout lui qui ouvre l'accueil sans lien. Son premier jour est différent :
  - il répond à 3 textes, et chaque réponse est révélée tout de suite ; puis il invite (`docs/onboarding.md`, parcours de Thomas). La ligne d'aide le dit : « Tu réponds d’abord à 3 textes, puis tu invites tes proches. » ;
  - ce soir-là, rien ne lui est révélé : le compte à rebours dit « Nouveau texte dans … » (produit, note sur 1.13) ;
  - il ne devine les réponses du jour que quand le cercle a trois membres, et seulement le lendemain (« Rien à deviner pour l'instant… », produit §5).
- La phrase dit « Chaque jour » : elle décrit la routine, et le premier jour est dit par la ligne d'aide. Elle ne promet donc rien de faux.
- Seul écart : quand un proche arrive, le créateur le devine tout de suite (« À ton tour de deviner Marie »). C'est plus tôt que « le lendemain » : une bonne surprise, pas une promesse rompue.
- **L'invité qui a installé l'application avant d'ouvrir son lien.** La ligne « Tu as reçu une invitation ? Touche son lien… » le prend en charge. Son défi immédiat est dit par l'aperçu du lien, qui garde « puis tu devines ». C'est cohérent avec le brief.

## 2. Est-elle claire pour quelqu'un qui découvre ?

**Notes de clarté :**
- phrase de D-180 : 6/10. Les quatre lecteurs ont hésité sur le jour.
- phrase du Vérificateur : 8/10. Elle règle le jour de la devinette, pas l'heure de la révélation.
- ma version : 8 à 9 sur 10 attendu, à confirmer par le test.

**Ce que disent les deux lecteurs qui ont lu la phrase du Vérificateur** (`mots-sans-assemblee-lecteur-k.md`, `-l.md`).
- Ils trouvent tous les deux le jour où l'on devine. K : « le lendemain du jour où l'on a répondu ». L : « Jour J+1 ».
- Ils doutent tous les deux de l'heure de la révélation. K : « Je ne sais pas de quel 18h il s'agit : je suppose celui du lendemain ». L : « 18h de quel jour ? Je suppose le lendemain […] mais le texte ne le dit pas ».

**D'où vient ce doute.** La phrase a trois repères de temps, un par phrase : « Chaque jour », « Le lendemain », « À 18h ». Le troisième flotte : on peut le rattacher au jour du vote ou au lendemain. « Puis » le rattache à la devinette : après avoir deviné, à 18h.

**Les autres formules essayées :**
- « …tes proches, et à 18h, ton cercle découvre… » : une seule phrase de 104 signes, avec deux idées. Écartée.
- « Ce soir-là, à 18h, » : 172 signes, plus lourde. Écartée.
- « Le soir, à 18h, » : se lit comme « chaque soir », et ne lève donc pas le doute. Écartée.

**Ce qui reste, sans le changer maintenant :**
- « ton cercle » arrive sans être expliqué (K et L). Le mot est dans la promesse, qui est figée (D-002), et le bouton « Créer mon cercle », juste dessous, l'explique par le geste.
- « ce qu'ont répondu » ne dit pas tout à fait « qui a donné chaque réponse » (J et K). La ligne de règle de l'écran Deviner le dit au moment où l'on en a besoin.
- Le mot « vote » : voir D-180 point 8.

## 3. Tient-elle l'écran d'un bloc ?

**Ce que montre le code.**
- L'écran `accueil` (`jeu/public/ecrans/socle.js`, lignes 69 à 75) contient, en haut : le titre « Elenchos » (28 px), la promesse, ce texte et une ligne de message.
- En bas, fixe (`basDeLAccueil`, `ecrans/compte.js` ligne 860) : « Créer mon cercle » (48 px), la ligne d'aide en petit (13,6 px), la ligne de l'invitation, puis « J'ai déjà un compte » (44 px).
- Styles (`jeu/public/style.css`) :
  - texte en 16 px, 23,2 px par ligne, marges latérales de 16 px ;
  - marge du haut de l'écran : 12 % de la hauteur (80 px en 667 px de haut) ; sous 660 px de haut, 6 % (34 px en 568), avec 6 px entre les blocs ;
  - si le contenu du haut est trop long, c'est lui qui défile (`overflow-y: auto`) ; le bas ne bouge jamais.

**Les longueurs, en signes.**

| Phrase | Signes |
|---|---|
| Dans le code aujourd'hui (version « Assemblée ») | 166 |
| D-180 | 152 |
| Vérificateur | 161 |
| Ma version | 166 |

Le « 161 contre 166 » du Vérificateur compare sa phrase à celle du code. Par rapport à D-180, elle prend 9 signes ; la mienne, 14. Ma version a exactement la longueur de la phrase qui s'affiche aujourd'hui.

**Mon estimation.** C'est une hypothèse : rien n'est rendu ni mesuré, et je compte environ 47 signes par ligne en 343 px de large, 40 en 288 px.
- **En 375 × 667**, le plancher de D-112 : le texte tient en 4 lignes dans toutes les versions. L'écran fait environ 545 px sur 667. Il reste à peu près 120 px de marge.
- **En 320 × 568**, l'iPhone SE de 2016, sous le plancher : le texte tient en 5 lignes à 161 ou 166 signes, peut-être 4 à 152. Il reste de l'ordre de 20 à 50 px, soit une à deux lignes.
  - Le risque est le même qu'avec la phrase affichée aujourd'hui.
  - Si ça défile ici, c'est permis (précision du 24 décembre sous D-112), à condition que le bouton reste visible.

**Ce que Front-end doit vérifier**, polices chargées (`font-display: block`) :
1. **En 375 × 667, dans l'application** (barre d'état du SE, zones sûres) :
   - le haut de l'écran ne défile pas : la hauteur de son contenu (`scrollHeight`) ne dépasse pas la hauteur visible (`clientHeight`) ;
   - noter le nombre de lignes du texte ;
   - le bas est visible en entier ;
   - refaire la mesure avec la ligne de message remplie (un message d'erreur).
2. **En 320 × 568**, mesurer de combien de pixels l'écran déborde, pour trois phrases : celle du code, celle de D-180, la version finale.
   - Si la version finale défile alors que celle du code ne défile pas, me le dire : je coupe.
   - Si elle défile, même un peu, l'ajouter aux exceptions de D-112 à dire au porteur. Le premier écran d'un créateur qui défile compte plus que l'écran du vote, seul cas mesuré jusqu'ici.
3. **Un mot seul sur la dernière ligne** (« quoi. ») coûte une ligne entière. Le signaler s'il apparaît.
4. **Repérer les tests qui figent `ACCUEIL.texte`.** Aucun test ne vérifie aujourd'hui que l'accueil tient d'un bloc : `reglages-tiennent.test.ts` n'y lit que les marges. Un test de ce type serait utile.

**Si le plancher 375 × 667 ne tenait pas** (très improbable) : la troisième phrase devient « Puis à 18h, tout se révèle. », les mots de la vidéo. Cela fait 24 signes de moins, mais il faut refaire le test.

## 4. Version finale, mot pour mot

« Chaque jour, tu votes sur une vraie proposition politique. Le lendemain, tu devines ce qu’ont répondu tes proches. Puis à 18h, ton cercle découvre qui avait dit quoi. »

Apostrophe typographique, comme dans le code ; 166 signes.

**Conditions :**
- deux nouveaux lecteurs à l'aveugle, puisque toute retouche refait le test (D-173). Question à ajouter : « Tu réponds aujourd'hui : quand devines-tu, et quand vois-tu qui avait dit quoi ? » ;
- l'écran vérifié comme au point 3.

**Si le test ne peut pas passer avant la fabrication :** la phrase du Vérificateur part. K et L l'ont lue et ont trouvé le jour de la devinette. Si elle non plus n'est pas prête, la phrase de D-180 part telle quelle (le repli du Vérificateur).

**Ce qui ne change pas :** l'aperçu, la page `/` et la fiche, qui dit déjà « le lendemain ».

## Décisions antérieures touchées

- **Modifiée :** D-180 point 2, première puce (les mots de l'accueil), donc aussi les mots de l'accueil de la version publique (D-075, D-077), comme le Vérificateur l'a déjà relevé.
- **À vérifier, pas modifiée :** D-112. Si l'écran défile en 320 × 568, c'est une exception à dire au porteur (précision du 24 décembre).
- **Appliquée :** D-173 point 2, le nouveau test à l'aveugle.
- **Sans changement :** `docs/produit.md`, qui dit déjà « hier ». Les documents internes ne changent de toute façon qu'à la demande du porteur (D-142 point 5).

## Limites

- **Sources lues en partie seulement.** Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, contrairement à ma définition. J'ai lu :
  - `docs/produit.md` (en-tête, sections 1 à 3 et l'essentiel de la section 5) ;
  - `docs/etape-6/regles.md` §2 ;
  - le parcours de Thomas dans `docs/onboarding.md` ;
  - D-112, D-180 et D-181 ;
  - le rapport du Vérificateur et mon inventaire ;
  - les lecteurs K et L en entier, G à J par recherche.
  Une décision que je n'ai pas lue pourrait toucher ce point.
- **Les hauteurs sont estimées, pas mesurées.** La largeur réelle des lettres d'Alegreya Sans et les zones sûres du SE dans l'application sont des hypothèses. Front-end fait foi.
- **Le cas du joueur du soir** vient de `regles.md` §2. Si le serveur ne change pas de jour à 18h, cet argument tombe ; celui de K et L tient quand même.
- **Les lecteurs sont des agents**, d'une même famille de modèles, et tous notent 7 sur 10. À tester avec de vraies personnes : « Tu réponds aujourd'hui à 20h : quand devines-tu, et quand vois-tu qui avait dit quoi ? ». Une mesure en bêta : la part des créateurs qui ouvrent Deviner le lendemain du jour où leur cercle est lancé.
- **La page `/`.** Le brief dit que l'invité y lit un défi immédiat. Je ne sais pas qui arrive vraiment sur `/` : le lien d'invitation ouvre peut-être une autre page. Si ce sont surtout de futurs créateurs, elle devrait dire « Le lendemain » elle aussi. Elle est servie par le serveur, donc on peut la changer sans passer par Apple. À vérifier.
- **Ce que je n'ai pas ouvert :** rien sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Un commentaire de `style.css` cite un chemin sous `docs/essai/a-ne-pas-ouvrir-2/` : je ne l'ai pas ouvert.

**Fichiers lus :**
- docs/produit.md
- docs/etape-6/regles.md
- docs/onboarding.md
- docs/decisions.md (D-112, D-180, D-181)
- docs/etape-6/rapports/d180-d181-verificateur.md
- docs/etape-6/rapports/mot-assemblee-inventaire-ux.md
- docs/etape-6/rapports/mots-sans-assemblee-lecteur-k.md et -l.md (en entier), -g.md à -j.md (par recherche)
- docs/etape-6/sortie/fiche-app-store-textes.md (par recherche)
- jeu/public/textes/accueil.js
- jeu/public/ecrans/socle.js
- jeu/public/ecrans/compte.js
- jeu/public/composants.js
- jeu/public/style.css
