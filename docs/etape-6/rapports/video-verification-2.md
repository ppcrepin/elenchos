<!-- Rapport du Vérificateur (relecture de la vidéo, version 1), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Relecture de la vidéo, version 1 (Vérificateur)

## 1. Réponse

**VERDICT : OK avec corrections.** Une seule est bloquante : une carte face cachée reste collée sur l'écran Deviner pendant plus de six secondes. Elle se corrige dans le code, sans repasser par les spécialistes, mais la vidéo ne part pas avant un nouveau rendu et un contrôle des images de 29 à 37 s.

**NOTE DE CLARTÉ : 7,5/10 en l'état, 8,5 une fois la correction 1 faite.** Un novice comprend le fil sans le son : un jeu avec ses proches, un texte par jour, on donne son avis, on devine le lendemain, on découvre à 18h. Les légendes se lisent largement à la taille d'un téléphone, et les deux phrases de la promesse arrivent au bon moment.

Ce qui ferait monter la note vers 9 :
- retirer la carte fantôme (correction 1) ;
- calmer le bouton « Suivant » doré pendant le moment fort (correction 3) ;
- faire bouger quelque chose dans les quatre premières secondes (correction 5) ;
- le retour de la famille sur deux points que je ne peux pas trancher : « vrai texte » à côté de « Texte inventé pour l'exemple », et « Tu donnes ton avis » suivi de « Le jeu ne demande pas ce que tu penses ».

### Corrections, de la plus grave à la plus légère

**1. Bloquante. Une carte face cachée reste sur l'écran Deviner, de 29,6 s à environ 36,2 s.**
- Ce qu'on voit : sur `planche-2.png` (vignettes 30 à 35 s) et `cle-32.00.png`, une carte sombre en x 488–592, y 883–1 027. Elle mord sur le rond d'Inès de la carte 1 et sur le filet de la carte 2. Elle a disparu sur `cle-36.60.png`.
- Pourquoi c'est grave : c'est l'écran du cœur du jeu. Un novice y voit un quatrième choix, ou un bouton.
- Cause probable (lue dans le code, pas exécutée) : `jeu/outils/video/scenario.js`, fonction `pliage`, lignes 463 à 487. Elle n'a pas de borne de fin. De 29,6 à 36,23 s, le calque de l'écran 4 contient encore la raison choisie, donc la carte du pliage est reposée à pleine opacité, à sa place de 22,95 s. Elle disparaît quand ce calque est rempli par « 6-deviner-hugo ».
- Correction : ligne 466, borner dans le temps, par exemple `if (!choisie || t >= ECRANS[4].t) { poser(carteJeu, 0); return; }`. Choisir la borne après avoir regardé ce que montre le téléphone s'il rentre avant 29,6 s : la carte ne doit plus exister dès qu'il est sorti du plan 4.
- Contrôle après rendu : images à 29,3 ; 29,6 ; 30 ; 33 ; 36 ; 36,3 s, tirées du fichier final.

**2. Importante. Trois contrôles du premier tour ne sont ni faits ni dits dans la fiche.**
- Source : `video-verification-1.md`, « À vérifier sur les images rendues », points 5, 8 et 3.
- Manquent dans `docs/etape-6/video-fabrication.md`, partie 4 :
  - les contrastes recomptés par script ;
  - les couleurs mesurées dans le MP4 (lin 242, 238, 232 ; soir 28, 22, 18 ; à 3 près) ;
  - le retournement contrôlé à 0°, 89°, 91° et 180°.
- Correction : les faire et ajouter trois lignes de mesure à la partie 4, ou écrire en partie 6 « non mesuré », avec la raison.
- La lecture réelle dans WhatsApp et iMessage est bien renvoyée au porteur (partie 6), mais seulement pour le grain. Ajouter : « et pour la lisibilité des textes du téléphone, de l'étiquette et des doubles filets ».

**3. Importante pour « belle », à décider par la Direction artistique. Le bouton « Suivant » doré est l'élément le plus lumineux de l'image pendant tout le moment fort.**
- Où : de 44,3 à 51,8 s (`cle-46.00.png`, `cle-48.80.png`). L'œil descend vers un bouton que personne ne touche, loin de « C'était Inès. ».
- Correction proposée : baisser son opacité à environ 45 % sur ce plan, comme réglage propre à la vidéo, et l'ajouter à la liste de la partie 5 de la fiche.
- Si la Direction artistique préfère la fidélité stricte à la 1.0, on le laisse et on l'écrit. Ce n'est pas bloquant.

**4. Mineure. Deux heures à l'image en même temps, vers 39,0 s.**
- Où : `cle-39.00.png`. « 08:10 » est encore net dans la barre d'état alors que « 18:00 » apparaît en grand.
- Écart avec la fiche, partie 3, point 4 : « 08:10 s'efface avec Deviner ».
- Correction : l'heure de la barre d'état finit de s'effacer avant 38,8 s, quand l'écran verrouillé commence à paraître.

**5. Mineure, à juger sur la vidéo en mouvement. Rien ne bouge avant 4,0 s.**
- Où : les vignettes 0, 1, 2 et 3 s sont identiques. La légende change à 4,0 s et « Toi » se pose à 4,8 s.
- Risque : dans une messagerie, quatre secondes fixes se lisent comme une photo ou une vidéo bloquée.
- Correction proposée : ramener le plan 1 à 3,0 s. Cinq mots à 64 px se lisent en moins de 2 s. Tout le reste avance d'une seconde, total 66,5 s.
- Je corrige ici ma propre estimation du premier tour (4,5 s), faite sans image. L'image 0 reste composée, sans fondu.

**6. Mineure. Le milieu du retournement, à 47,43 s.**
- Où : `cle-47.43.png`. Le rond vu par la tranche est un trait blanc dentelé.
- Correction : vérifier les images de 47,40 à 47,47 s. Si le trait dure plus de deux images, masquer le rond entre 88° et 92°.

**7. Mineure. La fiche saute du plan 9 au plan 11 sans le dire, et ne dit pas ce que la vidéo ne montre plus.**
- Où : `video-fabrication.md`, sous le tableau de la partie 1.
- Texte à ajouter : « Il n'y a pas de plan 10 : le plan du vote de l'Assemblée a été coupé après la première relecture. »
- Partie 6, texte à ajouter : « La vidéo ne dit pas qu'on apprend à 18h ce que l'Assemblée a voté. »
- Source : `docs/vision.md`, ligne 23 (« à 18h, on apprend ce qu'elle a voté »).

**8. À la livraison au porteur, en français courant, sans code de décision, une ligne chacune :**
- « Marie, Hugo et Inès sont des prénoms inventés. Si l'un de vos proches en porte un, dites-le, on le change. »
- « La vidéo ne montre ni le vote de l'Assemblée ni le portrait. »
- « Envoyez-la d'abord à vous-même, pour voir ce que la messagerie en fait. »
- « Le texte sur les robots de livraison est inventé pour l'exemple. »
- Puis les quatre questions à poser à la famille (`video-decoupage.md`, partie 6).

### Les corrections du premier tour (`video-verification-1.md`)

| N° | Sujet | État |
|---|---|---|
| 1 | Plans table, jamais avec le téléphone, pliage en carte | Fait |
| 2 | Lampe une seule fois | Fait : aucune lueur avant 44,9 s ; au plan 2, la table dessine le cercle ; lueur sur la table au plan 11 |
| 3 | Textes du cœur du jeu à 44 px | Fait pour « À qui sont ces réponses ? », « Ton pari : Hugo. » et « Ça alors ! ». Les raisons des cartes sont à 42 px : écart dit et justifié (fiche, partie 4). Légende du plan 6 faite |
| 4 | Durées | Fait autrement, et dit : 67,5 s. Le plan 7 dure 2,9 s au lieu de 6, mais l'écran Deviner est à l'image 5,7 s avant. Moment fort à 47–48 s |
| 5 | Plan 10 coupé | Fait ; à dire dans la fiche (correction 7) |
| 6 | Noms | Fait : Hugo, Inès, rond « I », aucun « Paul » |
| 7 | Plan 7 sans zoom, doigt ni bulle | Fait |
| 8 | Dernière ligne | Fait : « Fait pour l'iPhone. », choix laissé à UX par l'arbitrage 14 |
| 9 | Zones sûres | Fait : légendes entre y 200 et 352 ; sous 1 620, seulement des boutons |
| 10 | Palette et heures | Fait : 12:30, 08:10, 18:00 ; soir jusqu'à la fin |
| 11 | Image 0 composée | Fait, en Alegreya |
| 12 | Étiquette | Fait ; elle reste aussi au plan 8, c'est dit |
| 13 | Coupes de ligne | Fait ; promesse à 72 px au lieu de 80, dit et mesuré |
| 14 | Promesse recomposée sous le logo | Fait |
| 15 | En-tête, repère, onglets retirés, rien d'autre | Fait |
| 16 | Rond de la révélation | Abandon dit et justifié : 128 px, fidèle à la 1.0 (`video-charte-ajout.md`, ligne 339) |
| 17 | Prénoms | Dit dans la fiche ; la ligne au porteur reste à écrire (correction 8) |

Contrôles sur images : piste muette faite ; dernière image tenue plus de 1,5 s ; aucun rouge, vert ou bleu ni paire en drapeau. Restent les trois contrôles de la correction 2.

### Les huit contrôles, en bref

1. **Exactitude** : les mots de l'objet `M` sont ceux de la fiche et des images. Écarts entre la fiche et l'image : corrections 1 et 4.
2. **Décisions modifiées** : aucune.
3. **Écarté réintroduit** : rien.
4. **Lignes rouges** : rien. Les cartes de la table restent face cachée, aucune réponse n'est mise côte à côte, aucun chiffre, aucun classement.
5. **Sur-promesses** : rien. « Fait pour l'iPhone. » est un fait. « Tes réponses restent entre vous. » reprend le principe « rien ne sort du cercle » (§9).
6. **Clarté** : voir la note. Plan par plan :
   - 1 et 2 clairs ;
   - 3 clair, avec la tension « vrai » et « inventé » à tester ;
   - 4 clair ; le pliage ne se juge qu'en mouvement ;
   - 5 et 6 clairs, la métaphore des cartes mélangées fonctionne ;
   - Deviner gâché par la carte fantôme ;
   - 8 et 9 clairs ; l'absence de légende au plan 9 est un bon silence ;
   - 11 à 13 clairs.
7. **Format** : rien à signaler. Aucune question de fond pour le porteur.
8. **Niveau** : la moitié du soir est au niveau visé (téléphone presque fondu dans le noir, une seule lumière, promesse nue). La moitié du jour est propre mais plus plate : disque blanc sur lin, longue immobilité au début. Circuit respecté : UX et Direction artistique ont contribué ; Game design n'a pas relu, mais les règles montrées sont fidèles (trois cartes, jamais la sienne, raison cachée en dernier).

### Ce qui est correct (ne pas retoucher)

- Les légendes : mots, coupes, taille, place.
- L'alternance table et téléphone, et les trois cartes qui se mélangent pendant que celle de « Toi » reste.
- « Toi » dans le rond.
- L'étiquette sur deux lignes, à la même place du plan 3 au plan 9.
- Le soir du plan 8 à la fin, la lampe sur la table au plan 11, la promesse en cinq lignes, le plan de fin.
- La notification et l'écran verrouillé.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- **D-002** : la promesse est mot pour mot, ponctuation comprise.
- **D-054 et D-075** : « Fait pour l'iPhone. » ne promet rien.
- **§9** : tenu.
- **D-071**, à signaler à l'orchestrateur : cette entrée fixe les relectures sur le modèle de relecture, et cette passe a tourné sur le modèle de relecture. C'est le même écart que celui relevé par Cohérence au premier tour. À lui de dire si elle compte.

## 3. Limites et doutes

- **Je n'ai pas lu les sources en entier.** J'ai lu la fiche de fabrication, les deux relectures du premier tour, les arbitrages, des extraits de `scenario.js`, et quelques entrées de `docs/decisions.md` (D-071, D-075, D-082, D-083). Je n'ai pas relu en entier `decisions.md`, `projet.md`, `produit.md`, `vision.md`, `video-decoupage.md` ni `video-charte-ajout.md`. Les contrôles 2 à 4 s'appuient sur les relectures du premier tour et sur ce que montrent les images.
- **J'ai vu des images fixes, pas la vidéo.** Je ne peux pas juger le pliage de la réponse en carte (22,0–23,0 s), le mélange, le fondu vers le soir (une image grise terne à 39,0 s, peut-être invisible en mouvement), l'effet des quatre premières secondes immobiles, ni le rythme général.
- **J'ai regardé les quatre planches et 18 des 26 images clés.** Non ouvertes : 16,85 ; 20,40 ; 24,60 ; 41,50 ; 44,50 ; 50,50 ; 55,30 ; 58,00.
- **Les temps des planches sont approximatifs.** La vignette « 39 s » et `cle-39.00.png` ne montrent pas le même instant : décalage possible d'environ une demi-seconde.
- **La cause de la carte fantôme est déduite du code.** Le défaut, lui, est certain : il est sur les images.
- **Les mots des écrans n'ont pas été recomparés un à un à la 1.0.** Je me fie au fait que le HTML est capturé de l'application. En particulier, je n'ai pas vérifié dans le code du jeu que « Valider » est bien actif sur Deviner avant tout choix, comme le montre `cle-32.00.png`.
- **À tester avec de vraies personnes :**
  - « vrai texte » à côté de « Texte inventé pour l'exemple » ;
  - la promesse après avoir vu donner un avis ;
  - ce que les cartes sombres et le mot « pari » évoquent (jeu d'argent ?) ;
  - la lisibilité des textes à 42–44 px après recompression par la messagerie.

Fichiers concernés :
- `/home/user/elenchos/jeu/outils/video/scenario.js`
- `/home/user/elenchos/docs/etape-6/video-fabrication.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-verification-1.md`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v1/cle-32.00.png`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v1/cle-39.00.png`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v1/planche-2.png`
