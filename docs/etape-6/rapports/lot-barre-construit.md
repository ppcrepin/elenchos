# La barre en cinq nuances dans le jeu : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot de la barre du 24 décembre 2026. Travaux en cours, non relus.*

Copie de travail : `(copie du lot de la barre)`, branche `lot-barre`, partie du commit `957cca5` du lot 3. Aucune poussée, aucune fusion. La copie du lot 3 n'a pas été touchée.

## Les commits (9, dans l'ordre)

1. `baf2748`. La phrase « aussi » (D-130 point 3).
2. `fccdd62`. La barre de l'avis du cercle (D-130 point 1).
3. `e695e71`. La légende 1 (D-130 point 1).
4. `91d6665`. L'amphore et le caillou (D-130 points 2 et 5).
5. `3b5a21c`. Ce que lit VoiceOver, à la lettre d'UX (D-130 point 5).
6. `b363475`. La ligne « aussi » suit le vote enregistré : les six cas et un vote corrigé (Contenu, Back-end, Game design).
7. `841be9a`. Les tests de l'écran et le contrôle des écrans du soir (`verifier-ecran.js`).
8. `f6f2c72`. Le niveau au milieu sous le trait (D-133 ; UX, `milieu-neutre-ux.md`).
9. `ea8cf9b`. Le contrôle du code ne prend plus l'espace de noms SVG pour une adresse.

Une transparence : le premier commit a été modifié une fois (`git commit --amend`). Il s'appelait d'abord `b486f2a`. Je l'ai fait avant toute poussée, pour retirer le lien `jeu/node_modules`, que `git add -A` avait ajouté. Depuis, chaque commit nomme ses fichiers un par un. Ce lien reste dans la copie, non suivi par git : c'est lui qui fait tourner les tests. Il pointe vers les modules de `jeu`, dont `package.json` et le fichier de verrouillage sont identiques.

## Ce qui est construit

**La barre** (`jeu/public/ecrans/revelation.js`, `graphiqueDeLAvis` ; `jeu/public/style.css`) :
- un morceau par réponse donnée, dans l'ordre de Répondre ;
- les cinq nuances : #9A7640, #B38A48, #CD9F51, #E9B45A et #F2CF8E, la plus foncée à gauche ;
- la longueur de chaque morceau suit le nombre de proches ;
- des fentes de 2 px et des coins de 7 px, sur une barre de 28 px ;
- un lit #1C1612 de 2 px, qui ne prend aucune place ;
- le trait : 2 px d'encre, un liseré de 1 px, 5 px de dépassement, toujours au milieu de la barre ;
- « le milieu du cercle » au-dessus du trait ; dessous, le mot du milieu, en gras ;
- ni « contre », ni « pour », aucun chiffre.

**Le mot sous le trait** (D-133). Il vient d'une seule fonction pure, `motSousLeTrait`, qui lit un tableau des dix paires, `MOT_DU_MILIEU`. La règle complète ne changera que ce tableau.
- Défavorable et Favorable donnent Neutre (décidé).
- Très défavorable et Neutre donnent Défavorable ; Neutre et Très favorable, Favorable ; Très défavorable et Très favorable, Neutre. Ces trois cas sont la lecture de l'équipe, à confirmer.
- Les paires voisines, et celles que deux niveaux séparent, gardent « entre … et … ».
- Ne bougent pas : le trait, « le milieu du cercle », la légende et la ligne « Ton cercle… ».

**La légende 1** (`legendeDeLAvis`) :
- seulement les réponses données, dans l'ordre de la barre, alignée à gauche ;
- les mots en étain (le `--muted` du soir, #B8ACA2), sans gras ;
- des pastilles de 14 × 10 aux coins de 2,5 px, posées sur leur lit de 2 px ;
- une rangée jusqu'à trois réponses, deux au-delà ;
- des espaces insécables : « Très favorable » ne se coupe jamais.

**L'amphore et le caillou** (`dessinGrec`, `dessinSiLaPlace`) :
- les tracés exacts de la Direction artistique, 44 × 56, en étain, 32 px sous la légende, cachés à VoiceOver ;
- la règle des 112 px est mesurée juste après le dessin de l'écran, avant qu'il soit peint. Pour chaque cercle du soir qui a un avis, son repère, sa ligne et sa barre sont posés tour à tour à la place de ceux de l'écran, puis remis ;
- le dessin s'affiche sur tous les écrans du vote, ou sur aucun ;
- le dessin suit l'avis : jamais sur un vote sans avis, et un cercle sans avis n'ôte jamais le dessin aux autres ;
- tant que les polices ne sont pas chargées, le dessin reste caché, puis la place se mesure.

**La phrase « aussi »** (`jeu/src/regles/revelation.ts`, `avisDuCercle(niveaux, vote)`) :
- « Ton cercle aussi l'aurait adopté. » ou « rejeté. » du côté du vote ; « lui » de l'autre côté ; « était partagé » ne change pas ;
- les textes sont dans `PHRASES_AVIS`, dans `regles/revelation.ts`. `contrat.ts` n'en a que le commentaire de `AvisCercle.ligne` : les phrases n'y ont jamais été ;
- la route lit `texte.vote.issue` : le même objet `texte`, dans le même calcul que `voteAffiche`, à chaque lecture ;
- jamais par version (`texteAu` n'y sert pas), et rien n'est rangé en base.

**VoiceOver** (`avisLu`), à la lettre d'UX :
- une seule réponse : « Toutes les réponses : … » ;
- toutes à parts égales : « À parts égales : … », dans l'ordre de la barre ;
- sinon, inchangé : « Le plus souvent : … » ;
- « Aucune réponse : … » s'il y a lieu ; la lettre a bien cette partie ;
- quand un niveau s'écrit entre deux réponses : « Au milieu du cercle : Neutre, entre Défavorable et Favorable. ». Ces mots ne s'écrivent pas à l'écran.

**D'où vient le vote, et s'il n'est ni adopté ni rejeté.**
- Le type n'a que deux valeurs (`'adopte' | 'rejete'`). Le contrôle C9 refuse tout le lot à l'import pour toute autre combinaison. Aucune règle n'est inventée.
- Un **rejet de procédure** suit « Texte rejeté. » :
  - un cercle défavorable lit « Ton cercle aussi l'aurait rejeté. » ;
  - un cercle favorable lit « Ton cercle, lui, l'aurait adopté. » ;
  - c'est la lettre de D-130, constatée par un test. C9 n'est pas touché.
- **Un amendement adopté qui fait tomber le texte** : la phrase suit l'issue enregistrée, `adopte`. Je n'ai pas de test pour cette combinaison. Le risque de lecture que Contenu signale reste à essayer : le « l' » peut se lire comme « le texte entier ».

## Les tests et leurs contre-épreuves

Dernière série complète, à la fin :

| Série | Résultat |
|---|---|
| Les deux vérifications des types | 0 erreur |
| `npm run -s controle` (fichier lu en entier) | OK |
| `build` | 180 sur 180 |
| Interface | 44 sur 44 |
| Règles | 109 sur 109 |
| Socle, en deux parts | 325 et 469, aucun échec |
| Navigateur, en deux parts | 157 (dont 1 sauté : les captures, sans `ELENCHOS_CAPTURES`) et 193, aucun échec |

Un écart en cours de route, dit franchement : au premier passage de la part 1 du navigateur, un test sans lien avec ce lot a échoué une fois. C'est `entree.test.ts`, « le joueur inscrit… », par délai dépassé. Il passe seul, et toute la part 1, relancée, passe.

Chaque contre-épreuve ci-dessous a échoué comme elle le devait, puis le code a été remis en place.

**La phrase, aux règles** (`tests/regles/`) :
- les six cas de Game design ;
- pour chaque milieu possible et les deux issues, tous les cercles de 3 à 7 réponses (les quinze milieux), « aussi » porte le verbe de l'issue et « lui » l'autre ;
- contre-épreuves : « aussi » du mauvais côté ; les verbes de « aussi » échangés.

**La phrase, par la route** (`tests/socle/avis-du-cercle.test.ts`, vrai serveur, vrai import) :
- les six cas ;
- à chaque lecture, la ligne s'accorde au titre du vote ;
- un vote corrigé de « adopté » à « rejeté » par un erratum « revele » : la révélation relue montre « Texte rejeté. » puis « Ton cercle, lui, l'aurait adopté. ». L'ancien vote reste dans `texte_version` ;
- aucune table ne contient la ligne ;
- le rejet de procédure ;
- contre-épreuves : une phrase mise en cache ; le vote lu par version ; le résultat brut du scrutin ; le vote ignoré ; une ligne rangée exprès dans une table, que la recherche trouve.

**Le mot sous le trait** (`tests/interface/avis-du-cercle.test.ts`) :
- les dix paires, les trois cas « à confirmer » marqués comme tels ;
- contre-épreuves : la case Défavorable-Favorable remise à « entre » ; le tableau ignoré.

**L'écran** (`tests/navigateur/avis-du-cercle.test.ts`, Chromium, 11 tests). Les contre-épreuves y sont jouées dans le test même, par une ligne du code changée à la volée.
- La barre et le mot sous le trait :
  - [1, 1, 0, 1, 1] et [0, 2, 0, 2, 0] donnent « Neutre », et la légende n'a pas de Neutre ;
  - deux voisines gardent « entre Neutre et Favorable » ;
  - contre-épreuves : un morceau pour une réponse absente ; le trait déplacé ; un chiffre.
- La légende sur une et deux rangées ; contre-épreuves : cinq entrées par rangée ; la légende à l'envers.
- Le dessin :
  - présent sur tous les écrans, avec 1, 2 et 3 cercles, en 375 × 667 et en 360 × 640 ;
  - absent de tous dans le pire cas ;
  - absent des deux écrans un soir où un seul en manque (138,3 et 100,1 px libres sans dessin) ;
  - contre-épreuves : la règle mesurée sur le seul écran montré, et le dessin paraît sur un écran sur deux ; sans la règle, le pire cas défile de 13 et 34 px.
- Sous le seuil :
  - un vote sans avis : ni barre, ni dessin, et l'écran finit sur la ligne datée ;
  - un cercle sans avis à côté d'un cercle qui en a un : le dessin reste ;
  - contre-épreuves : le dessin sous un vote sans avis ; le dessin ôté par un cercle sans avis.
- Aucun défilement : 375 × 667 et 360 × 640, palettes claire et sombre, 1, 2 et 3 cercles et le pire cas.
- Les contrastes, lus dans une capture en densité 2 :
  - les nuances sur le lit : 4,30, 5,67, 7,40, 9,50 et 12,01, les nombres de la Direction artistique ;
  - le trait #F2ECE3 et son liseré #1C1612 ;
  - l'étain sur son fond (#1F1813) : 7,90 sous la légende comme sous le dessin ;
  - contre-épreuve : sans lit, la fente n'est plus #1C1612.
- VoiceOver :
  - les trois cas de la lettre, et le cas [1, 1, 0, 1, 1] mot pour mot ;
  - contre-épreuves : sans le cas d'une seule réponse ; sans « entre … et … ».
- « aussi », « lui » et « partagé » à l'écran.

**Le contrôle des écrans du soir** (`verifier-ecran.js`). Il est joué sur chaque écran de tous les tests du navigateur, et vérifie :
- une phrase lue et rien d'autre ; aucun chiffre ; ni « contre » ni « pour » ;
- le trait centré ; les morceaux dans l'ordre, bout à bout, avec des fentes de 2 px ;
- la légende fidèle à la barre, trois entrées au plus par rangée ;
- le dessin jamais sans l'avis, jamais sur un écran qui défile, jamais à moins de 24 px du bas.

**Le contrôle du code** : la contre-épreuve de l'exception SVG est une autre adresse du même site, qui échoue toujours.

**Les places mesurées dans le jeu** (sans dessin, puis ce qui reste sous le dessin) :

| Écran | 375 × 667 | 360 × 640 |
|---|---|---|
| Légende sur une rangée | 156,8, puis 68,8 | 149,8, puis 61,8 |
| Légende sur deux rangées | 135,8, puis 47,8 | 128,8, puis 40,8 |
| Pire cas, écrans 1, 2 et 3 | 81,7 ; 60,7 ; 98,8 : pas de dessin | 74,7 ; 53,7 ; 91,8 : pas de dessin |

Ce sont les nombres de la maquette.

**Captures** : 375 × 667, densité 1, dans le jeu construit, dans `(scratchpad de la session) lot-barre-captures/` :
- `famille-375x667.png` ;
- `bureau-375x667.png` ;
- `voisins-375x667.png`, qui montre maintenant « Neutre », comme le veut D-133 ;
- `cousins-375x667.png` ;
- `neutre-375x667.png` : le cas [1, 1, 0, 1, 1], « Neutre » sous le trait, une légende sans Neutre.

Seul Chromium est installé : WebKit et un vrai iPhone restent à faire.

## Les écarts aux maquettes, avec leur raison

1. **La phrase « aussi ».** Les cousins (et tout cercle du côté du vote) lisent « Ton cercle aussi l'aurait adopté. ». La maquette dit « lui ». C'est D-130 point 3.
2. **Neutre sous le trait.** Les voisins coupés en deux lisent « Neutre », pas « entre Défavorable et Favorable ». C'est D-133.
3. **La ligne « Ton cercle… » en second titre** (`.ttl`), comme sur les images validées. Le texte de D-130 ne la nomme pas.
4. **Les points de progression en haut** sont moins nombreux que sur la maquette. Ils suivent le nombre d'étapes de chaque révélation de test. Ce n'est pas un écart de l'avis.
5. **Le pire cas garde les noms de 42 signes** de la maquette, alors que le jeu en refuse plus de 40. C'est plus serré que le vrai. Un nom de 40 signes sert dans le soir mixte.
6. **Une seule ligne de code a changé pour le contrôle** (commit 9). Ce n'est pas un écart à la maquette, mais à « rien d'autre ».

## Migration : non

## Les points de fusion avec le lot 3 et les autres lots

- **La base** est le commit `957cca5` du lot 3.
- **`avisDuCercle` demande le vote** (`avisDuCercle(niveaux, vote)`) et rend un champ de plus, `aussi`. Un autre lot qui l'appelle ne passe plus la vérification des types tant qu'il ne passe pas le vote. J'ai changé une ligne de `outils/video/ecrans-video.ts`. La vidéo de D-133 point 3 reste à faire par son lot.
- **`R.avis.leMilieu` n'existe plus.** Il est remplacé par `leMilieuDuCercle`, `entre` et `lu.niveauEntre` (`public/textes/revelation.js`). Le texte de `lu.auMilieu` change aussi.
- **`verifier-ecran.js` est commun à tous les tests du navigateur.** Ses vérifications de l'avis ne jouent que là où il y a un `.avis`.
- **`outils/controle.ts`** accepte le seul nom de l'espace de noms SVG, mot pour mot.
- **Non touchés, à faire par d'autres** :
  - le commentaire de `textes.ts`, l. 31-34, où Back-end propose d'ajouter une phrase ;
  - `regles.md`, règle 10 ;
  - `CONTRAT.md` : je l'ai vérifié, il ne cite ni la phrase ni le mot du milieu.
- **Les tests de la révélation** (`tests/navigateur/revelation.test.ts`) ont changé pour la barre et la nouvelle lecture VoiceOver. Ceux du dimanche soir n'ont pas changé.

## Limites

- **Chromium seulement.** WebKit et un vrai iPhone restent à faire : rendu des fentes, du liseré de 1 px, du SVG et des insécables.
- **Les contrastes de l'étain** ne sont mesurés qu'en un point de chaque fond. Le halo du soir varie selon l'endroit.
- **Le dessin ne se remesure pas** si l'écran change de taille ou si le texte grossit sans redessin. Il se remesure à chaque dessin de l'écran.
- **Polices lentes.** Si elles ne sont pas encore chargées au premier dessin, l'amphore peut apparaître un instant après le reste.
- **Le troisième cas d'UX pour un soir mixte n'existe pas dans le jeu.** UX décrit un écran pour le cercle sans avis : « le vote et sa ligne datée, puis rien ». Or le serveur n'envoie que les cercles qui ont un avis, et l'écran en fait un par avis. Un cercle sans avis n'a donc pas d'écran du vote à lui quand un autre cercle en a un. Je n'ai rien changé : ce serait changer un écran. Les deux cas qui existent sont testés.
- **Le contrôle de la même source** (Back-end, contrainte 1) est tenu dans le code : même objet, même calcul. Le test le vérifie par l'accord entre le titre et la ligne à chaque lecture. Aucun test ne distingue « lu une fois » de « lu deux fois de la même façon ».
- **L'amendement adopté qui fait tomber le texte** n'a pas de test qui lui soit propre (voir plus haut).
- **La phrase VoiceOver n'a pas été écoutée** sur un iPhone.
- **Le cas [1, 1, 0, 1, 1]** : l'essai d'UX avec cinq personnes reste à faire.
- **La base jetable** (port 55121) est arrêtée, et son dossier `(base jetable du lot)` est effacé.
