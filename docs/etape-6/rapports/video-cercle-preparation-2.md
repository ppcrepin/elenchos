# Vidéo, séquence de l'avis du cercle : préparation, deuxième tour (Front-end)

*Recopié par l'orchestrateur, d'après le rapport du constructeur de la vidéo du 24 décembre 2026. Travaux en cours, non relus.*

*24 décembre 2026. Ce document répond au découpage d'UX, version 2 (`docs/etape-6/rapports/video-avis-cercle-decoupage-ux.md`), et à vos deux messages : trois extraits à écouter, la voie 2 détaillée, le dessin de la barre. Rien n'a été modifié dans le dépôt (`git status` vide) et aucune vidéo n'a été rendue. Tous les fichiers cités sont dans `(scratchpad de la session) video-cercle/`.*

## 0. Une correction à mon premier rapport

J'avais écrit que la coupe « une mesure de plus » gardait la même harmonie des deux côtés (B puis B, 0,993). **C'est faux à l'endroit de la coupe.** Ce chiffre comparait deux mesures entières. Or l'harmonie change à l'intérieur de la mesure. Mesurée sur la seconde qui précède la coupe et la seconde qui la suit, elle change : 0,41, contre 0,99 à la coupe d'aujourd'hui. Les accords estimés le disent aussi : fa majeur, puis sol mineur. Ma recommandation d'alors (« une mesure de plus ») tombe. Elle est remplacée par la partie 2.

## 1. Les trois extraits à écouter

Les trois sont au même niveau : le même gain que la vidéo livrée (+3,2 dB, puis le même limiteur que `rendre.ts`), appliqué tel quel aux trois. La partie qu'ils ont en commun, de 0 à 4,8 s, sort à -14,7 LUFS dans les trois, au dixième près. Chaque extrait commence à 45,43 s de la vidéo, une seconde avant la reprise forte, et va jusqu'à la fin de la musique.

| Extrait | Durée | Reprise forte | **Coupe** | Dernier grand coup | Accord du logo |
|---|---|---|---|---|---|
| `frontend-ecoute-actuel.m4a` (la vidéo livrée) | 16,4 s | 1,0 s | **5,0 s** | 7,0 s | 8,0 s |
| `frontend-ecoute-une-mesure.m4a` | 20,4 s | 1,0 s | **9,0 s** | 10,9 s | 11,9 s |
| `frontend-ecoute-deux-mesures.m4a` | 24,4 s | 1,0 s | **12,9 s** | 14,9 s | 15,9 s |

Chacun n'a qu'une coupe, la deuxième du montage. La première tombe avant le début de l'extrait.

Les montages entiers : `frontend-lumen-actuel.wav` (61,80 s, identique à l'octet à la musique livrée), `frontend-montage-une-mesure.wav` (65,80 s), `frontend-montage-deux-mesures.wav` (69,80 s), et le repli d'UX, `frontend-montage-repli-ux.wav` (65,80 s, sans extrait). Ils sont faits par `frontend-monter-musique-lumen-essai.py`, une copie du script de l'outil à laquelle j'ai ajouté le paramètre `--coupe2 sortie:reprise`. Sans ce paramètre, la copie rend une musique identique à l'octet.

Les paramètres :
- une mesure : `--retournement 46.433 --logo 57.067 --fin 65.8 --coupe2 110.504:130.26`, ceux d'UX. Le contrôle du logo passe : l'accord tombe 0,30 s après le logo, contre 0,33 s aujourd'hui ;
- deux mesures : `--logo 61.067 --fin 69.8 --coupe2 114.439:130.26`. L'accord tombe 0,24 s après le logo ;
- repli d'UX : `--logo 57.067 --fin 65.8 --coupe2 106.55:126.307`.

Chaque sortie est placée 14 ms avant son attaque, comme la coupe d'aujourd'hui.

## 2. Ce que disent les mesures à la coupe

C'est une mesure, pas une écoute. Les ressemblances sont des cosinus de chromas (0 : rien de commun, 1 : la même harmonie). Il y en a deux sortes :
- l'« entendue » compare ce qu'on quitte et ce qu'on entend, une seconde de chaque côté ;
- la « suite du morceau » compare ce qu'on entend avec ce que le morceau aurait joué.

| Coupe | Entendue | Suite du morceau | Accords estimés, avant puis après | Niveau | Attaques |
|---|---|---|---|---|---|
| Aujourd'hui (1:46,55 → 2:10,26) | 0,99 | 0,99 / 0,96 | sol mineur, sol mineur | -1,5 dB | sur la grille, 21 ms au plus |
| **Une mesure** (1:50,50 → 2:10,26) | **0,41** | **0,39 / 0,44** | fa majeur, sol mineur | 0,0 dB | sur la grille, 22 ms |
| Repli d'UX (1:46,55 → 2:06,31) | 0,41 | 0,46 / 0,50 | sol mineur, fa majeur | -2,3 dB | sur la grille, 21 ms |
| **Deux mesures** (1:54,44 → 2:10,26) | **0,99** | **0,98 / 0,96** | sol mineur, sol mineur | -0,8 dB | sur la grille, 37 ms |

Ce qui en ressort :
- **D'une mesure à l'autre, l'harmonie du passage change ; elle revient toutes les deux mesures (7,9 s).** Le saut d'une mesure tombe donc toujours sur une autre harmonie.
- **Le critère d'UX (au moins 0,96) n'est tenu que par « deux mesures ».**
- **Le repli d'UX ne règle rien** : 0,34 à 0,53, avec en plus une baisse de niveau de 2,3 dB.
- J'ai cherché une autre coupe d'environ 4 s dans tout le passage, de la reprise forte au dernier grand coup : la meilleure tombe à 0,68 (`frontend-balayage-entendue.txt`).
- « Une mesure » garde le rythme et le niveau. Seule l'harmonie saute.
- Le nom des accords est une estimation grossière. Les ressemblances sont plus sûres.

Les attaques, dans le montage « une mesure », sous le plan 10 :
- **premier temps à 50,446 s** (image 1513,4) ;
- **deuxième temps à 51,426 s** (image 1542,8).

Pour que la barre soit pleine sur le premier temps, elle doit entrer à l'image 1504 au lieu de 1500. C'est le réglage fin qu'UX autorise : jusqu'à 4 images. Elle est alors pleine à l'image 1513, soit 50,433 s, 13 ms avant l'attaque.

Les autres repères du montage « une mesure » :
- la coupe à 54,40 s, 0,40 s après l'entrée de « Tes réponses restent entre vous. », comme aujourd'hui (0,43 s) ;
- le dernier grand coup à 56,37 s, pendant que la lampe de la table s'éteint (56,20 → 56,80) ;
- l'accord du logo à 57,36 s, pour un logo à 57,07 s.

Fichiers des mesures : `frontend-mesures-coupe-fine.txt`, `frontend-ecoute-mesuree.txt`, `frontend-mesures-par-mesure.txt`, `frontend-balayage-entendue.txt`, `frontend-balayage-musique.txt`, `frontend-mesures-musique.txt`.

**Ma lecture :**
- « deux mesures » est la seule coupe aussi propre que celles que le porteur a déjà entendues. Elle donne un plan de 8 s et une vidéo de 69,8 s : c'est exactement le « repli de contenu » d'UX ;
- « une mesure » change d'accord à la coupe. Je ne peux pas dire si cela s'entend sous le changement d'image : c'est au porteur d'en juger à l'oreille.

## 3. La voie 2 : la musique intacte

**Le principe.** La musique est exactement celle de la vidéo livrée, et la vidéo dure toujours 61,80 s. On ajoute les 4 s du plan 10 en retirant 4 s plus tôt. De là jusqu'à l'image 1500, tout avance de 120 images. Le plan 10 occupe alors 46,00 → 50,00 s, et tout ce qui suit 50,00 s ne bouge pas.

**Ce qu'on peut retirer du plan du texte en restant dans les règles : 0,74 s, pas 4.**

Les règles sont celles de la version 3 : 15 signes par seconde, plus 0,5 s, pour les textes du téléphone ; signes ÷ 17, plus 0,5 s, pour les légendes. Avec le texte des loyers :

| Ce qu'on lit | Signes | Règle | Temps lisible aujourd'hui | Écart |
|---|---|---|---|---|
| Légende 3 « Chaque jour, un vrai texte de l'Assemblée. » | 42 | 2,97 s | 3,02 s | +0,05 |
| Titre du texte | 46 | 3,57 s | 2,97 s (8,60 → 11,57) | **-0,60** |
| Raison choisie | 62 | 4,63 s | 3,44 s (11,93 → 15,37) | **-1,19** |
| Phrase du jour | 53 | 4,03 s | 4,77 s (15,73 → 20,50) | +0,74 |

- **Une découverte en passant.** Le titre et la raison des loyers sont déjà sous la règle. Les temps datent du texte inventé de la version 3, plus court, et n'ont pas été recalculés au passage aux loyers. Sans le +0,5 s, ils restent sous la règle (-0,10 et -0,69 s).
- Les autres plans avant la carte n'offrent presque rien. Chaque légende est calée à sa règle à 0,05 s près.

**Pour en retirer 4 s quand même, voici le partage le moins mauvais que je vois.** C'est une illustration, pour que le porteur juge. UX le referait si cette voie était retenue.

| Où | Images retirées | Effet |
|---|---|---|
| Entre l'entrée du téléphone et la fin de la légende 3 | 28 (0,93 s) | légende 3 lisible 2,08 s au lieu de 2,97 |
| Avant « Favorable » (10) et entre « Favorable » et « Suivant » (20) | 30 (1,00 s) | titre lisible 1,97 s au lieu de 3,57 |
| Avant le choix de la raison (20) et entre le choix et « Valider » (20) | 40 (1,33 s) | raison lisible 2,10 s au lieu de 4,63 ; le doigt touche la raison 0,5 s après son apparition |
| Phrase du jour | 22 (0,73 s) | 4,03 s, juste à la règle |

En clair : le titre et la raison se liraient en moitié moins de temps qu'il ne faut. Les mentions tiennent toujours. La source du vote reste lisible 11,5 s pour une règle de 5,7 s.

**Où tombent alors les moments forts :**
- **le retournement de la carte** finit à 42,43 s, au lieu de 46,43. Il tombe 0,07 s avant un temps marqué du passage calme : le morceau y est environ 10 dB plus bas qu'à la reprise. Il n'y a plus de musique qui « repart » sous la carte ;
- **le silence avant le « ? »** (40,77 → 41,67) porte un temps fort de la musique (41,48), alors qu'aujourd'hui il tombe sur le presque-silence du morceau ;
- **le presque-silence** (45,0 → 46,1) tombe sur la sortie du téléphone, après « Ça alors ! » ;
- **la reprise forte** (46,44 s) tombe sur l'arrivée de la barre. Avec une entrée à l'image 1384 (46,13 s), la barre est pleine juste sur elle. La musique repart donc sur l'avis du cercle, et non plus sur la carte ;
- **le soir** tombe à 34,33 s au lieu de 38,33, toujours dans la respiration du morceau ;
- **dès 50,00 s, rien ne change** : « Tes réponses restent entre vous. », la lampe sur le dernier grand coup (52,41), le logo et son accord (53,07 / 53,40), la fin à 61,80 s. L'étiquette « Proches et réponses inventés. » finit à 50,00 s, comme aujourd'hui.

**Ma lecture :** la voie 2 coûte le sommet de la vidéo, la carte sur la reprise forte, et la moitié de la lecture du texte. Je ne la recommande pas.

## 4. Le dessin de la barre, interchangeable

C'est le dessin d'UX, version 2 : la barre seule, en grand, hors du téléphone, tracée par l'outil comme les curseurs du portrait. Rien n'est construit. Voici comment je le construirai, pour qu'il ne reste qu'un choix à faire quand le porteur aura choisi.

**Les données.** `ecrans-video.ts` ajoute sous la clé « video » d'`ecrans.json` :
- les comptes et le milieu, calculés par `avisDuCercle` : [1, 1, 0, 1, 1], milieu entre Défavorable et Favorable ;
- le nom sous le trait et les mots des bouts, tirés des textes du jeu (`jeu/public/textes/revelation.js`). C'est un module de données pur, que l'outil peut importer.

Ces mots (« contre », « pour », « entre {A} et {B} ») n'existent pas encore dans le jeu. La barre attend donc qu'ils y soient écrits, ce que veut UX : « la vidéo ne les montre qu'une fois validés dans le jeu ». Rien n'est recopié à la main.

**Le dessin, commun aux trois variantes** (`scenario.js`, une seule fonction) :
- la barre de x 160 à 920, de y 916 à 972 (56 px), avec des fentes de 4 px couleur du fond ;
- un morceau par position qui a des réponses, de largeur proportionnelle ; Neutre, vide, ne prend aucune place. Ici, quatre morceaux d'environ 186 px ;
- le trait à x 540 : 4 px en lin du soir, un liseré de 2 px couleur du fond de chaque côté, et 16 px de dépassement en haut et en bas. Avec ces comptes, il tombe pile dans la fente entre Défavorable et Favorable ;
- « contre » et « pour » au-dessus des bouts (Alegreya Sans 36 px, étain du soir), le nom du milieu sous le trait (gras 40 px, lin du soir).

**La variante tient en une table de cinq teintes**, une par position, choisie par un paramètre (`?barre=A`, `B` ou `C`) :
- A : le miel cinq fois ;
- B : plein, moyen, clair, moyen, plein ;
- C : cinq couleurs.

Les valeurs de B et de C seront celles de la maquette choisie. Je n'en invente aucune. Rien d'autre ne dépend de la variante.

**Le temps, d'après UX :**
- la légende « Et l'avis du cercle. » entre à 49,77 s (image 1493), pendant la sortie du téléphone ;
- la barre, le trait et les mots entrent ensemble à l'image 1500, ou 1504 pour tomber sur le temps, en un fondu de 300 ms sur place ;
- tout reste immobile, puis sort de 53,75 à 54,00 s, étiquette comprise ;
- l'étiquette ne suit plus le téléphone dans sa sortie de 50,00 s : elle reste en place jusqu'à 54,00 s.

**Le reste de la construction**, derrière `--version cercle`. `rendre.ts` le passe déjà à la page, et la fin reste « le nom et son sens ». Sans ce paramètre, la vidéo livrée ne change pas.
- Tout ce qui suit l'image 1500 avance de 120 images : légende 11, table du soir, lampe, logo, mot grec, sens, « Fait pour l'iPhone. », durée.
- La musique : le paramètre `--coupe2` passe dans `monter-musique-lumen.py`, avec la vérification que, sans lui, la sortie reste identique à l'octet.
- Le contrôle (`--controler`) gagne :
  - la largeur de la légende ;
  - la largeur du nom sous le trait (environ 600 px pour 760) ;
  - les écarts entre les mots ;
  - le contraste de chaque morceau sur le fond du soir (au moins 3 pour 1, la condition d'UX) ;
  - la place du trait par rapport aux fentes.
- Le Vérificateur compare la barre avec la capture du jeu, `9-vote-avec-avis`, une fois la barre construite dans le jeu.

**L'écart à D-103 point 2 que j'avais relevé disparaît** : le téléphone ne montre plus l'écran du vote.

## 5. Ce qui est prêt, ce qui attend

**Prêt** :
- les trois extraits, à faire écouter au porteur ;
- les montages des deux allongements et du repli, et leurs mesures ;
- la copie du script avec `--coupe2` ;
- le plan de construction ci-dessus.

**Attend le choix du porteur à l'oreille** :
- une mesure, deux mesures, ou la voie 2. Avec deux mesures, le plan 10 dure 8 s et la vidéo 69,8 s : il faut alors que l'orchestrateur ou UX dise ce que montrent les 4 s de plus (UX propose d'y mettre la phrase du jeu).

**Attend la barre** :
- la variante choisie (A, B ou C) ;
- les mots nouveaux écrits dans le jeu ;
- la barre construite dans le jeu, pour que la vidéo la compare à la capture.

**Puis, avec votre accord** : les changements dans `jeu/outils/video/`, le rendu (environ 3 minutes), le contrôle et les relectures.

## Décisions antérieures touchées

- **D-093** : la durée change avec les deux allongements : 65,80 s pour une mesure, 69,80 s pour deux, au-dessus des 66 s de D-085 point 1. La voie 2 garde 61,80 s.
- **D-090 point 3** : le montage allongé doit être écouté par le porteur avant de partir à la famille.
- **D-085 point 1** (règles de lecture) : la voie 2 les enfreint pour la légende 3, le titre et la raison. Le titre et la raison des loyers sont déjà sous la règle dans la vidéo livrée.
- **D-103 point 3** : l'étiquette s'étend jusqu'à 54,00 s, à confirmer par Juridique (UX le note).

## Limites

1. Rien n'a été écouté. Ces mesures repèrent un saut d'harmonie, elles ne disent pas s'il s'entend.
2. Les noms d'accords sont estimés grossièrement, sur une seconde. Seules les ressemblances sont fiables.
3. Le partage des 4 s de la voie 2 est le mien : il n'a pas été relu par UX.
4. La durée du rendu (environ 3 minutes) vient du journal du 22 décembre (154 s pour 61,8 s), pas d'une nouvelle mesure.
