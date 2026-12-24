# Lot 7 serveur, quatorzième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Point de départ : `03f8c13`.
- Sources : le rapport de Cohérence sur les textes (`docs/etape-6/rapports/lot7-lisezmoi-alerte-coherence.md`, lu en entier) et les remarques 1 et 3 de la revue du treizième tour.
- Quatre commits, un par groupe.
- Rien n'est poussé, rien n'est fusionné.
- Aucune migration n'est touchée, ni son commentaire.

## Les commits

| Commit | Groupe | Fichiers |
|---|---|---|
| `a52e52f` | 1. Le LISEZMOI | `jeu/src/base/LISEZMOI.md` |
| `71442f9` | 2. L'outil d'essai | `jeu/outils/alerte-porteur.ts`, `jeu/tests/socle/alerte-sans-base.test.ts` |
| `088f80b` | 3. La carte | `jeu/src/base/carte.ts` |
| `9548bd8` | 4. Les commentaires de l'alerte | `jeu/src/serveur/alerte.ts` |

Le script de vérification passe sur chacun des quatre commits, pris seul : les deux tsc, le contrôle et le build.
- Le build compte 210 tests à `a52e52f`.
- Il en compte 211 à partir de `71442f9`, à cause du test de la correction 12.

## 1. Le LISEZMOI (`a52e52f`)

Les numéros de ligne sont ceux d'avant le commit. Aucune ligne n'est ajoutée ni retirée : seules les l. 223 et 224 échangent leur place (correction 4).

### Correction 1 : trois modifications, et non deux (l. 188)

C'est le texte de Cohérence. Une seule différence : le chemin complet du rapport de Juridique, au lieu de « `…` ».

Avant :
> Sous le module du ménage, la base n'accepte sur un lien que deux écritures : son heure de liaison, de vide à la valeur fixe du 1er janvier 1970 (fermer comme servi) ; son score du défi, vers vide (l'effacer). Remettre une heure de liaison à vide, ce qui rouvrirait le lien, ou donner un score, est refusé (Juridique, `docs/etape-6/rapports/liens-servis-restauration-juridique.md`, partie 4, point 2). La base retire aussi d'elle-même l'invité d'un lien quand le joueur qu'il désigne est effacé : le lien reste servi, et ne désigne plus personne.

Après :
> Sous le module du ménage, la base n'accepte sur un lien existant que trois modifications : son heure de liaison, de vide à la valeur fixe du 1er janvier 1970 (fermer comme servi) ; son score du défi, vers vide (l'effacer) ; son invité, vers vide, que la base écrit d'elle-même quand le joueur qu'il désigne est effacé : le lien reste servi, et ne désigne plus personne. Remettre une heure de liaison à vide, ce qui rouvrirait le lien, ou donner un score, est refusé (Juridique, `docs/etape-6/rapports/liens-servis-restauration-juridique.md`, partie 4, point 2 ; son texte en comptait deux, précisé ici d'après la migration). Effacer un lien reste permis : le ménage efface chaque jour les liens échus.

J'ai vérifié que la migration du sens unique des liens dit bien la même chose (les trois modifications, et l'effacement permis).
La suite de la ligne (« Elle refuse enfin au ménage toute création d'un lien… ») ne change pas.

### Correction 2 : « prévu pour » (l. 237)

Avant :
> **0017 est pris par le sens unique des liens** et **0018 par l'alerte au porteur d'un jour sans ménage** (lot 7, 24 décembre 2026 ; D-126 point 8).

Après :
> **0017 est prévu pour le sens unique des liens** et **0018 pour l'alerte au porteur d'un jour sans ménage** (lot 7, 24 décembre 2026 ; D-126 point 8 : à confirmer à l'intégration).

### Correction 3 : le genre (l. 219)

Avant :
> l'invité retrouve son défi là où la copie l'a laissé […] disent qu'il a trouvé moins de réponses qu'en réalité

Après :
> l'invitée retrouve son défi là où la copie l'a laissé […] disent qu'elle a trouvé moins de réponses qu'en réalité

### Correction 4 : l'ordre des pertes (l. 223 et 224)

J'ai pris la seconde voie de Cohérence : la ligne du repli « tout déconnecter » passe **après** celle de la branche qui l'ouvre.
- Elle commence par « dans cette branche, », comme la ligne qui la suit (« dans cette branche, si le porteur ne décide pas… »).
- Les deux cas du repli se lisent ainsi l'un après l'autre.
- La première voie aurait répété le nom de la branche, déjà dit à la ligne d'au-dessus.

Avant (l. 223, avant la ligne de la branche) :
> - avec le repli « tout déconnecter » (pas 3) : chacun se reconnecte, personne ne reçoit le message de 18h avant, et les refus posés depuis la copie sont perdus ; une nouvelle carte d'accord vue depuis sans être acceptée se montre de nouveau, à la reconnexion ;

Après (l. 224, après la ligne de la branche) :
> - dans cette branche, avec le repli « tout déconnecter » (pas 3) : chacun se reconnecte, personne ne reçoit le message de 18h avant, et les refus posés depuis la copie sont perdus ; une nouvelle carte d'accord vue depuis sans être acceptée se montre de nouveau, à la reconnexion ;

### Correction 5 : la base de l'hébergeur existe (l. 237 et l. 79)

Je n'écris que les numéros que propose Cohérence. J'ajoute « les migrations de `main` », comme le brief le demande.

**l. 237**, avant :
> Tant qu'aucune base réelle n'existe, 0001 à 0008 peuvent encore être réécrites ; une fois la base de l'hébergeur ouverte, plus jamais.

**l. 237**, après :
> La base de l'hébergeur existe, et a joué 0001 à 0013, les migrations de `main` : aucune de ces migrations ne se réécrit plus. 0014 à 0018 n'existent que sur la branche du lot 7 : elles peuvent encore être réécrites jusqu'à leur mise en ligne, plus jamais ensuite.

**l. 79**, avant :
> **Tant qu'aucune base réelle n'existe, 0001 à 0006 peuvent encore être réécrites** (0001 à 0003 l'ont été le 16 octobre 2026, après les relectures de l'étape 1 ; 0003 encore le même jour, dans un commentaire seulement) ; dès la première mise en ligne, toute correction passe par une migration nouvelle.

**l. 79**, après :
> **La base de l'hébergeur existe, et a joué 0001 à 0013, les migrations de `main` : aucune de ces migrations ne se réécrit plus**, et toute correction de l'une d'elles passe par une migration nouvelle. 0014 à 0018 n'existent que sur la branche du lot 7 : elles peuvent encore être réécrites jusqu'à leur mise en ligne, plus jamais ensuite. 0001 à 0003 ont été réécrites avant la mise en ligne, le 16 octobre 2026, après les relectures de l'étape 1 ; 0003 encore le même jour, dans un commentaire seulement.

J'ai gardé l'histoire de 0001 à 0003, en la datant d'avant la mise en ligne. Ainsi, elle ne se lit pas comme une permission.

### Correction 6 : « un effacement pour de bon » en tête (l. 196)

Avant, au début :
> **Le repli des liens, une décision du porteur, prise au moment de l'opération, quand le rejeu des liens ne peut pas se faire faute de liste**

Après :
> **Le repli des liens, un effacement pour de bon, que le porteur décide au moment de l'opération, quand le rejeu des liens ne peut pas se faire faute de liste**

Avant, à la fin :
> C'est un effacement pour de bon ; rejoué, sans effet.

Après :
> Rejoué, sans effet.

### Correction 7 et premier glissement de vocabulaire : le défi effacé, la carte d'accord (l. 217)

Avant :
> La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; de même celle qui avait accepté la carte par ce lien

Après :
> La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; si son défi était en cours, il est effacé pour de bon (la perte lue avant le pas 3) ; de même celle qui avait accepté la carte d'accord par ce lien

J'ai vérifié dans le code du ménage que le défi en cours part bien. Il part 7 jours après la liaison de son lien. Or un lien fermé comme servi est daté du 1er janvier 1970 : son défi part donc au ménage suivant.

### Correction 8 : la règle non décidée (fin de la l. 219)

Avant :
> Une inexactitude, rare si un défi se joue d'une traite (Juridique, `…liens-servis-restauration-juridique.md`, partie 2) ;

Après :
> Une inexactitude, rare si un défi se joue d'une traite (Juridique, `…liens-servis-restauration-juridique.md`, partie 2). La règle n'est pas décidée : Juridique recommande de la garder et de nommer le cas ici ; elle reste à Back-end et à Game design (D-126, « Ne décide pas ») ;

Dans le fichier, le chemin est écrit en entier.

### L'ajout des lignes rouges (fin de la l. 224, l. 223 après le commit)

Avant :
> Sans le repli des liens : les liens servis depuis la copie redeviennent ouverts jusqu'à leur échéance, et qui en garde l'adresse y entre et lit les trois réponses de l'invitant ;

Après :
> Sans le repli des liens : les liens servis depuis la copie redeviennent ouverts jusqu'à leur échéance, et qui en garde l'adresse y entre et lit les trois réponses de l'invitant. Dans ce cas, la note au registre ne suffit pas : suivre la page « si les données fuient » (plus bas) ;

### Les deux autres glissements de vocabulaire

**l. 224** (l. 223 après le commit).
- Avant : « qui en reçoit une la redemande ».
- Après : « qui en avait reçu une la redemande ».

**l. 225**.
- Avant : « Qui a gardé un téléphone perdu, déconnecté depuis, ouvre de nouveau le jeu de son propriétaire ».
- Après : « Qui a trouvé un téléphone perdu, déconnecté depuis, ouvre de nouveau le jeu de son propriétaire ».

### L'ambiguïté de la l. 195

- Avant : « On note l'un et l'autre au registre (pas 5). »
- Après : « On note au registre le nombre de sessions supprimées et les refus perdus (pas 5). »

## 2. L'outil d'essai (`71442f9`)

### Correction 9 : la phrase `refus`

Avant :
> Essai refusé : le service d’Apple ou celui de Chrome l’a refusé pour chaque appareil.

Après :
> Essai manqué : ni le service d’Apple ni celui de Chrome n’a accepté l’envoi, pour aucun appareil.

- Ce sont les mots de Cohérence.
- Les apostrophes sont typographiques, comme dans toutes les phrases de l'outil : un test l'exige.

### Correction 10 : l'en-tête

Avant :
> un message reçu le soir ne peut être que l'essai, ce qui lève le seul doute du « sauf si c'est ton essai ».

Après :
> un message envoyé après 18h30 ne peut être que l'essai, ce qui réduit le seul cas ambigu du « sauf si c'est ton essai ».

### Correction 12 : plus de `panne` après une phrase de succès

Je l'ai faite : la correction est simple, et elle ne touche qu'au chemin d'une erreur.

**Avant**
- La ligne de commande affichait la phrase de l'essai, puis fermait ses deux connexions.
- Une erreur à cette fermeture faisait afficher « L’outil n’a pas pu faire ce geste. Rien n’a été envoyé. » après « Essai envoyé à 1 appareil. ».
- De plus, si la première fermeture échouait, la seconde ne se faisait pas.

**Après**
- Une petite fonction, `essaiPuisFermeture`, lance l'essai, puis ferme toujours les connexions.
- Une erreur de l'essai remonte, et l'outil dit `panne`, comme avant.
- Une erreur à la fermeture, l'essai fini, est sans effet : l'issue de l'essai est rendue.
- La ligne de commande affiche la phrase après la fermeture, et ne fait plus rien ensuite. Les deux connexions se ferment ensemble.

L'en-tête de l'outil le dit en une phrase.

**Le test**, dans `alerte-sans-base.test.ts`, donc aussi joué au build :
- une fermeture en erreur après un essai réussi rend l'issue ;
- une erreur de l'essai remonte, même si la fermeture échoue aussi ;
- les connexions sont fermées dans les deux cas ;
- la ligne de commande passe par cette fonction, et n'a ni `await`, ni fermeture, ni `finally` après la phrase. Ce point est lu dans le fichier, comme le test du démarrage.

**Les contre-épreuves**. Chacune fait tomber le test, et le fichier est ensuite remis à l'identique.
- Sans la garde de la fermeture : le test tombe sur l'erreur « fermeture ».
- Avec l'ancienne ligne de commande : le test tombe sur la lecture du fichier.

## 3. La carte (`088f80b`)

### Correction 11 : la ligne de `tache_du_jour`

Avant :
> … la marque posée avant l’alerte au porteur, pour qu’elle ne parte qu’une fois (src/serveur/alerte.ts). L’alerte va au seul compte que désigne le réglage ALERTE_PORTEUR, posé chez l’hébergeur, jamais en base ni dans le dépôt ; il contient l’instant de création du compte du porteur

Après :
> … la marque posée avant l’alerte au porteur, pour qu’elle ne parte qu’une fois ce jour-là (src/serveur/alerte.ts). L’alerte va au seul compte que désigne le réglage ALERTE_PORTEUR, posé par le porteur chez l’hébergeur, jamais en base ni dans le dépôt, jamais transmis à l’équipe ; il contient l’instant de création du compte du porteur

Les tests de la carte passent : 288 sur 288, sur les huit fichiers qui la lisent.

## 4. Les commentaires de l'alerte (`9548bd8`)

Ce sont des commentaires seulement, en tête de `jeu/src/serveur/alerte.ts`, au point « la marque ». Le comportement ne change pas, et la remarque 2 reste telle quelle.

### Remarque 3 : deux mots

**« repris » devient « suit »**
- Avant : « C'est le verrou du ménage, repris : après un redémarrage… »
- Après : « Elle suit le verrou du ménage : après un redémarrage… »

**« au quart d'heure suivant » devient « à un quart d'heure suivant »**
- Avant : « commencé après, sur ce serveur au quart d'heure suivant ou sur un autre »
- Après : « commencé après, sur ce serveur à un quart d'heure suivant ou sur un autre »

### Remarque 1 : le cas d'une reprise

Avant :
> Cette fausse alerte reste rare : le ménage du jour peut tourner dès 4 heures du matin, et à 9h il n'a toujours pas réussi ; c'est ce que tient le choix de 9h (revue de code du douzième tour, remarque 3) ;

Après :
> Cette fausse alerte reste rare pour un serveur qui tourne depuis la nuit : le ménage du jour peut tourner dès 4 heures du matin, et à 9h il n'a toujours pas réussi ; c'est ce que tient le choix de 9h (revue de code du douzième tour, remarque 3). Après une reprise, l'alerte peut partir après un seul échec du ménage : le planificateur ne demande qu'un essai de ce serveur ce jour-là, et un serveur redémarré à 10h, ou un jeu rouvert à midi après une coupure, n'en a fait qu'un (revue de code du treizième tour, remarque 1) ;

Ces deux exemples se vérifient dans `planificateur.ts` :
- l'alerte n'attend qu'un essai du ménage, fait par ce serveur ce jour-là ;
- un jeu coupé arrête le planificateur ;
- rouvert à midi, il fait un essai du ménage, puis l'alerte peut partir.

## Migration : non

- Aucune migration n'est créée ni modifiée, commentaire compris.
- L'empreinte de 0015 reste `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.

## Les vérifications de fin, sur `9548bd8`

| Vérification | Résultat |
|---|---|
| tsc, les deux configurations | OK |
| Contrôle, sorti dans `lot7-ctl14.txt` puis lu | « Contrôle : OK (types, secrets…, textes) » |
| Build | 211 sur 211 |
| Tests de l'alerte | 46 sur 46 (`alerte.test.ts`, deux modes, et `alerte-sans-base.test.ts`) |
| Socle, deux modes, en deux parts | 409 puis 604 : 1013 sur 1013 |
| Empreinte de 0015 | identique |

Le socle compte un test de plus qu'au treizième tour : celui de la correction 12.

La base jetable :
- elle a tourné au premier plan, sur le port 55107 ;
- elle est arrêtée et effacée ;
- aucun processus détaché ;
- je n'ai touché à aucun processus qui n'était pas à moi ;
- aucun autre fichier n'est touché, ni aucun fichier partagé.

## Limites

**Le LISEZMOI**
- La correction 1 retouche un texte de Juridique. Comme convenu, c'est l'orchestrateur qui le lui dit.
- Les autres lignes de la l. 237 disent encore « 0014 est pris par… », « 0015 par… », « 0016 par… ». Ces numéros n'existent eux aussi que sur cette branche. La phrase qui les suit dit qu'ils se fixent à l'intégration. Je ne les ai pas changés : Cohérence ne le demandait que pour 0017 et 0018.
- « La base de l'hébergeur a joué 0001 à 0013 » vient du brief et du rapport de Cohérence. Je n'ai rien vu chez l'hébergeur.
- À aligner plus tard, comme Cohérence le note : à la mise en ligne de « Quitter un cercle », les l. 181 et 224 seront à revoir.
- Les lignes du LISEZMOI restent un texte pour un développeur, pas pour le porteur (Cohérence, point 13). Ce tour ne les réécrit pas pour lui.

**La correction 12**
- Elle ne vaut que pour une erreur à la fermeture des connexions de la base.
- Une erreur imprévue pendant l'essai, après un envoi, affiche toujours « Rien n'a été envoyé ». Exemple : à la fermeture de l'envoyeur d'Apple, qui ne lève pas d'erreur aujourd'hui.
- Je n'ai pas changé ce cas : il demanderait de savoir ce qui est parti avant l'erreur, et la phrase `panne` est aux mots d'UX.

**Le test de la correction 12** lit la ligne de commande dans le fichier, sans la jouer. Il a la même fragilité que le test du démarrage : une réécriture équivalente le ferait tomber à tort.

**La phrase `refus`** ne dit pas qu'un appareil déclaré mort est retiré de la base. L'essai suivant répondrait alors « ce compte n'a aucun appareil », sans dire pourquoi. Cohérence laisse ces mots à UX : non traité ici.

**Les contre-épreuves** ne portent que sur le code du groupe 2. Les autres changements touchent des textes et des commentaires : il n'y a rien à faire tomber.
