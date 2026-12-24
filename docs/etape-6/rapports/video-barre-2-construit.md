# La vidéo avec la barre, deuxième version : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport de Front-end du 24 décembre 2026. Relu depuis par Cohérence (`video-barre-2-coherence.md`), la Direction artistique, Juridique et le Vérificateur. Le texte ci-dessous est laissé tel quel. Une correction : la limite 3 dit « D-133 le dit au porteur » ; c'est le message de livraison qui le dit, D-133 étant le journal. Le fichier de la première version, qui écrit « entre Défavorable et Favorable », ne part pas.*

*Front-end, 24 décembre 2026, d'après D-133. Non relu. Rien n'a été écouté : la musique est identique à l'octet à celle de la première version.*

## 1. Le fichier

`(scratchpad de la session) video-cercle/elenchos-decouverte-barre-2.mp4`

- **Durée** : 69,800 s, soit 2 094 images.
- **Format** : 1080 × 1920, 30 images/s, H.264 High, BT.709 ; AAC 192 kb/s, 48 kHz ; lecture immédiate (faststart).
- **Sonie** : -16,0 LUFS intégrés, crête vraie à -5,7 dB, plage de 7,9 LU. Le gain est le même (+2,9 dB).
- **md5** : `ff6f3af9ba01ff07ea71cbcf500a6a7a`. Taille : 10 008 861 octets.
- **La chaîne est la même qu'en première version** : `ecrans-video.ts --cercle-penche`, puis `rendre.ts --version cercle --musique frontend-lumen-deux-mesures.wav`. Le rendu a pris 275 s, au premier plan.
- **L'ancienne vidéo n'est pas touchée** : `elenchos-decouverte-barre.mp4`, md5 `cc5bba1c…` avant comme après.

## 2. Ce qui a changé, plan par plan

Tous les plans de la vidéo ont été parcourus, avec une image toutes les demi-secondes. La carte 3 et l'avis du cercle ne paraissent que dans deux passages.

| Plan | Temps | Avant | Maintenant |
|---|---|---|---|
| **Deviner, la veille au matin** (plans 6 et 7, avec « Hugo, sûrement. ») | 29,40 → 38,88 s | carte 3 : « Très défavorable · raison cachée » | « **Favorable · raison cachée** » |
| **L'avis du cercle** (plan 10) | 50,13 → 58,00 s | quatre morceaux ; « entre Défavorable et Favorable » sous le trait | trois morceaux : Défavorable un quart, Favorable la moitié, Très favorable un quart ; « **Favorable** » sous le trait |

**Ce qui ne change pas** :
- **La révélation** ne montre que la carte d'Inès.
- **Le portrait** ne dépend que de la réponse de « Toi ».
- **La table du lendemain** montre les cartes de dos.
- **L'écran du vote avec l'avis du cercle**, le seul autre écran où la carte 3 compte, n'est pas dans la vidéo.

**Les données.**
- Les comptes et le milieu sont calculés par `avisDuCercle` sur (4, 5, 2, 4) : comptes [0, 1, 0, 2, 1], milieu [4].
- Le nom sous le trait est celui de la position, pris dans les textes de l'application. Mon outil savait déjà écrire un milieu d'une seule réponse : je n'ai rien eu à ajouter.
- « le milieu du cercle » reste au-dessus du trait.
- Le trait tombe dans le morceau Favorable (x 538 à 542, dans un morceau de x 352 à 728), et non plus dans une fente.

**Les temps** sont ceux de la première version. La barre est pleine à 50,43 s. « Favorable » entre à 54,40 s, sur le premier temps de la mesure (54,404 s). Tout sort de 57,75 à 58,00 s, étiquette comprise. Durée, musique, coupes, étiquette et calage ne changent pas.

**Le code.** Un seul fichier change pour cette version : `jeu/outils/video/ecrans-video.ts`, qui reçoit le paramètre `--cercle-penche`.
- **Avec le paramètre**, la carte 3 vaut « Favorable ». Le commentaire de la fiche dit pourquoi : D-133 point 3, et l'écart au conseil de Juridique.
- **Sans le paramètre**, le cercle partagé des vidéos d'avant est gardé. Le `ecrans.json` refait sans paramètre est identique à l'octet à celui de la première version.
- `tsc` passe. Rien n'est commité.

## 3. Les mesures

**La mise en page tient, sans saut** (`rendre.ts --controler`). Le contrôle est identique à celui de la première version, sauf trois lignes : la barre, le trait et le nom.
- Les trois cartes de Deviner gardent leur place au pixel près : la carte 3 reste à y 1326–1561. Leurs réponses tiennent en 2, 2 et 1 lignes, comme avant.
- « Favorable » fait 172 px de large, à 10 px sous le trait.

**L'identité avec l'ancienne vidéo**, mesurée de deux façons.
- **À la source**, au pixel : 150 images rendues par l'outil, une toutes les demi-secondes de 0 à 69,5 s, plus 13 autour des bords des passages changés.
  - Elles sont identiques au pixel, sauf de 29,5 à 38,8 s (Deviner) et de 50,5 à 57,5 s (la barre).
  - Les images de 29,3, 38,9, 50,1 et 58,05 s, juste au bord de ces passages, sont identiques.
  - Au total : 115 images identiques et 35 différentes. La liste est dans `…/video-cercle/frontend-comparaison-pixels-2.txt`.
- **Dans les MP4 décodés** : 1 131 images sur 2 094 sont identiques à l'octet.
  - Les écarts de contenu, sous 45 dB, se trouvent seulement de 29,43 à 38,77 s et de 50,17 à 58,00 s.
  - Les autres écarts vont de 47 à 97 dB, autour de ces passages (de 28,77 à 46,90 s et de 49,60 à 63,57 s). L'encodeur y travaille à partir d'images qui ont changé : ce n'est pas un changement d'image.
- **Le son** : la piste AAC des deux vidéos est identique à l'octet. Les coupes et leur place n'ont donc pas bougé :
  - la coupe 1 à 13,83 s ;
  - la coupe 2 à 58,34 s ;
  - l'accord du logo 0,25 s après le logo ;
  - le dernier accord 0,01 s avant « Fait pour l'iPhone. ».

**Les contrastes de la barre**, lus au pixel sur l'image de 56 s du MP4 :
- Défavorable 5,46 pour 1, Favorable 9,08, Très favorable 11,44 ;
- le trait fait 1,59 pour 1 sur Favorable. Comme dans le jeu, c'est son liseré sombre de 2 px qui le dessine.

**La lecture.** « Favorable » (9 signes) demande 1,5 s selon la règle des légendes. Il reste lisible 3,15 s, de 54,60 à 57,75 s. Les autres temps de lecture ne changent pas.

## 4. Les images de contrôle

Dans `(scratchpad de la session) video-cercle/revue-barre-2/` :
- **aux six mêmes instants qu'avant** :
  - `image-049.90.png` : la légende entre, le téléphone sort ;
  - `image-050.27.png` : la barre apparaît ;
  - `image-050.43.png` : la barre est pleine ;
  - `image-054.47.png` : « Favorable » entre ;
  - `image-056.67.png` : la barre entière ;
  - `image-057.87.png` : tout sort ;
- **les plans où la carte 3 paraît** :
  - `image-032.00.png` : Deviner, plan 6 ;
  - `image-037.50.png` : « Hugo, sûrement. », plan 7.

Une planche de quatre de ces images : `…/video-cercle/frontend-planche-barre-2.png`.

## Limites

1. **Rien n'a été écouté**, ni regardé sur un vrai téléphone.
2. **La règle de D-133 point 1 n'est pas dans l'outil.** Elle n'est pas nécessaire au cas montré. Sans `--cercle-penche`, l'outil écrirait encore « entre Défavorable et Favorable », que D-133 remplace par « Neutre ». Il faut l'ajouter quand les cas encore ouverts (D-133 point 2) seront tranchés, en reprenant les mots du jeu.
3. **Le cercle qui penche** s'écarte du conseil de Juridique (un cercle partagé). D-133 le dit au porteur. La condition 5 de Juridique tient toujours : la carte 2 garde l'autre avis.
4. **Le trait tombe maintenant dans un morceau clair** (1,59 pour 1 sur lui). Il se lit par son liseré, comme dans le jeu. La Direction artistique ne l'a pas vu en vidéo.
5. **À côté de la vidéo** : le jeu écrit encore « Ton cercle, lui, l'aurait adopté. » pour ce cercle. D-130 point 3 veut « aussi », et ce n'est pas encore construit. Cette ligne n'est pas dans la vidéo.
