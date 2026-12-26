<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Les captures finales : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures.** Les quatre images peuvent partir telles quelles ; les corrections portent sur les documents et sur ce que le porteur doit regarder en 1.2.

**Note de clarté du guide 1.2 : 8/10.** Il se lit en une fois, mais il ne demande pas au porteur le seul contrôle que lui seul peut faire (correction 1).

**Un point à régler avant de compter cette passe :** je tourne sur Fable 5.2, et D-071 nomme Fable 5.1 pour les relectures. `docs/decisions.md` ne contient nulle part « Fable 5.2 ». Cohérence a signalé la même chose. Si aucune entrée n'a changé le modèle, cette passe et celle de Cohérence sont peut-être à refaire (précédent du 22 décembre).

## Ce que j'ai vu sur les images

| Point | Constat |
|---|---|
| Légendes | Les quatre sont mot pour mot celles du tableau de la fiche. La 2 se coupe après « cercle, ». La 3 n'a pas de petite ligne. |
| Jours | Capture 1 : « Aujourd'hui · jeudi ». Capture 2 : « Aujourd'hui · vendredi », « Hier : Parkings gratuits… ». Captures 3 et 4 : aucun jour. Le vendredi 25 décembre 2026 est bien un vendredi. |
| Suite entre images | Même titre aux trois places. Inès est choisie sur la 2, puis « Ton pari : Inès. » sur la 3, avec la même raison. Camille est sur la 2, puis Le Devin sur la 4. |
| Portrait, Le Cercle | Aucun curseur, barre, tempérament ni badge. « Le Cercle » n'est qu'un onglet (captures 1 et 2). |
| Noms | Camille, Hugo, Inès, Paul, cercle « Famille ». Aucun député, parti, candidat ni logo. La révélation s'arrête avant l'auteur. |
| Chiffres | Aucun point, score, taux ni pourcentage. Les seuls chiffres sont les repères de la frise (« 1 », « 2 », « 18h ») et « de 3 à 10 » dans la légende 4. |
| Étiquette et mention de l'IA | Présentes sur la capture 1. |
| Texte | Le titre, les trois lignes et la raison de l'image sont ceux de `sortie/captures-textes.json`. |
| Lignes rouges (§9) | Aucune touchée. |

**Pour Apple :**
- Les images font 1290 × 2796. De mémoire, l'emplacement 6,9 pouces accepte cette taille.
- Elles montrent le jeu en cours d'usage, sans cadre d'appareil et sans promesse que la version 1.0 ne tient pas.
- À faire contrôler par un script avant le lundi : que les quatre PNG n'ont pas de canal alpha. De mémoire, Apple refuse une image avec transparence ; je ne peux pas le lire sur l'image.

**Deux interprétations que je laisse :**
- La seule raison visible (captures 2 et 3) est du côté « pour ». La capture 2 montre aussi « Défavorable » et « Très défavorable », et Juridique et la Direction artistique l'ont acceptée.
- La frise de la capture 1 montre « Deviner » déjà fait avant « Répondre », alors que les légendes racontent l'ordre inverse. La Direction artistique le garde, à tester ; je suis d'accord.

## Les documents entre eux

Ils concordent sur :
- la date et la version (26 décembre, code de la version 25) ;
- le texte du deuxième jour aux trois places ;
- la condition de refaire, identique dans la fiche (partie 2) et dans le chemin (ligne du lundi, 3.6) ;
- les trois réserves de Juridique ;
- les lignes 13 et 14 de l'état ;
- la note d'en-tête du 26 décembre, qui clôt bien « restent à refaire ».

Les écarts sont les corrections 2 à 4.

## Corrections

**1. Guide 1.2, geste 2 : ajouter le contrôle que seul le porteur peut faire.**
Personne dans l'équipe ne peut vérifier que les prénoms inventés ne sont pas ceux de ses vrais proches, ni « Famille » le nom de son vrai cercle. Le geste ne lui dit pas non plus ce qu'il doit voir.
- Actuel : « 2. Ouvrez chacune et regardez : **aucun nom ni visage de député, de candidat ou de parti** (`juridique.md`, « Pour vous »). Si vous en voyez un, écrivez-le-nous, et n'allez pas plus loin. »
- Proposé : « 2. Ouvrez chacune et regardez. Vous devez voir un seul texte, « Parkings gratuits dans les hôpitaux publics », quatre proches inventés, Camille, Hugo, Inès et Paul, et un cercle nommé « Famille ». Trois contrôles : **aucun nom ni visage de député, de candidat ou de parti** (`juridique.md`, « Pour vous ») ; **aucun de ces prénoms n'est celui d'un de vos proches qui joue, et « Famille » n'est pas le nom de votre cercle** ; **aucune réponse n'est la vôtre**. Si l'un des trois ne tient pas, écrivez-nous seulement lequel, sans autre détail, et n'allez pas plus loin : l'équipe refait les images. »

**2. « Deux revues de code », alors qu'il y en a trois.**
La fiche 2.2 dit « après trois relectures de code » ; deux autres endroits disent encore deux.
- Actuel, fiche, partie 2, paragraphe en gras : « deux revues de code, `rapports/captures-jeu-complet-revue-de-code.md` et `-2.md` ».
- Proposé : « trois relectures de code, `rapports/captures-jeu-complet-revue-de-code.md`, `-2.md` et `captures-jeu-complet-relecture-3.md` ».
- Actuel, chemin, ligne 13 de l'état : « L'outil est corrigé après deux revues de code ».
- Proposé : « L'outil est corrigé après trois relectures de code ».

**3. La durée des captures pour le porteur diffère entre le chemin et le guide.**
Le guide 1.2 dit 5 minutes. La ligne 9 du déroulé du chemin dit 10 minutes pour 1.2 à 1.4 ensemble.
- Actuel, chemin, ligne du lundi sur les captures, colonne Durée : « 10 min pour vous ».
- Proposé : « 5 min pour vous ».

**4. Guide : l'en-tête et l'historique ne disent pas la mise à jour de 1.2.**
- Actuel, en-tête : « *Mis à jour le 25 décembre pour la nouvelle version.* »
- Proposé : « *Mis à jour le 26 décembre pour la nouvelle version.* »
- Actuel, historique, dernière entrée : « 1.2 dit que les quatre images se refont ».
- Proposé, une ligne ajoutée à la suite : « *26 décembre 2026, d'après Cohérence (`rapports/captures-finales-coherence.md`, écart 6) et le Vérificateur : 1.2 dit que les images sont prêtes, et le geste 2 demande trois contrôles au porteur.* »

**5. La relecture 3 est dite « faite », mais sa correction du constat 5 n'est pas vérifiée.**
Elle demandait de retirer le saut du test des légendes (`jeu/tests/socle/legendes-app-store.test.ts`). Je n'ai pas ouvert le code. Deux choses sont à confirmer par l'orchestrateur avant l'envoi :
- que ce retrait est bien fait ;
- que les images rangées n'ont pas bougé depuis : les corrections de cette relecture sont venues après le rangement de la série (état `08a5857`).

**6. Dans le message au porteur : deux précautions, aucun fichier à changer.**
- Ne pas écrire que le texte est « vérifié vrai » au nom de l'outil. « Inventés : non », dans `origine-des-textes.txt`, veut dire « ni l'exemple recopié, ni un fichier en attente » (relecture 3, constat 3). La garantie vient de Contenu et de Juridique.
- Dire en une ligne le choix de vitrine, comme la fiche 2.2 le demande, par exemple : « Les images ne montrent ni le portrait ni l'écran du cercle : en pleine campagne, ils se liraient comme un test politique. Vous pouvez demander autre chose. »

## Ce qui est correct, à ne pas retoucher

- Les quatre images et leurs légendes.
- Le tableau des légendes de la fiche et la note d'en-tête du 26 décembre.
- La formule « Avant l'envoi, elles se refont seulement si le code du jeu ou le fichier des textes change, ou si vous le demandez », aux trois endroits.
- Le premier paragraphe du guide 1.2 et sa phrase « Les images sont prêtes. »

## Décisions antérieures touchées

Aucune. D-145 c est appliquée. D-071 est à vérifier pour le modèle de cette passe.

## Limites

- **Sources lues en partie.** Dans le temps donné, je n'ai lu ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md` en entier : seulement D-071 et D-145, plus les rapports de Cohérence, de la Direction artistique et de la relecture 3. Pour le §9, je me suis appuyé sur la liste de Cohérence, confrontée aux images.
- **Chemin : lecture ciblée.** J'ai lu la ligne du lundi, 3.6, les lignes 13 et 14 de l'état et le déroulé. Le reste du document n'est pas relu.
- **Non vérifié :**
  - que le texte des images est mot pour mot celui du jeu (dossier interdit) : je l'ai seulement comparé à `captures-textes.json` ;
  - que le code des captures est celui de la version 25 ;
  - les quatre écrans sans légende de `captures/ecrans/`, non ouverts.
- **Les règles d'Apple sont de mémoire** : les tailles acceptées et le refus du canal alpha.
- **Images vues réduites** (1188 px de large au lieu de 1290). Un défaut d'un ou deux pixels m'échapperait.
- **À tester avec de vraies personnes :** les questions de la Direction artistique, dont « Sur la première image, qu'as-tu déjà fait ? ». Rien n'est testé à ce jour.
- **Second regard, pas regard indépendant** : même famille de modèle que les auteurs possibles.

Fichiers :
- `docs/etape-6/sortie/captures/1-question-du-jour.png`
- `docs/etape-6/sortie/captures/2-deviner.png`
- `docs/etape-6/sortie/captures/3-revelation-18h.png`
- `docs/etape-6/sortie/captures/4-titres-du-dimanche.png`
- `docs/etape-6/sortie/captures/ecrans/origine-des-textes.txt`
- `docs/etape-6/sortie/captures-textes.json`
- `docs/etape-6/sortie/fiche-app-store-textes.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/rapports/captures-jeu-complet-relecture-3.md`
- `docs/decisions.md`

*Note de l'orchestrateur, 26 décembre 2026.*
- *Le modèle de cette passe et de celle de Cohérence : D-088 (22 décembre) précise D-071. Les relectures appellent le modèle de relecture par son nom de famille, qui pointe vers sa version la plus récente. Il n'y a rien à refaire.*
- *Correction 5 : le saut du test est retiré (`33d12b6`). Les deux tests de l'outil donnent 15 réussis, 0 sauté. Les images rangées n'ont pas bougé depuis `08a5857`, vérifié par git. Le canal alpha est contrôlé par le test du dossier (type de couleur 2 : RVB, sans transparence), qui passe.*
