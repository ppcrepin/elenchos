<!-- Rapport d'UX (le premier jour dans l'application), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le premier jour dans l'application : propositions (UX)

Vos quatre retours donnent trois chantiers et un petit ajout facultatif. Le plus urgent n'est pas un écran de l'application. C'est la page qui accueille un proche qui n'a pas encore l'application : aujourd'hui, elle le mène dans une impasse. Le reste tient dans une seule nouvelle version de l'application, précédée d'une seule mise en ligne du serveur.

## Classement par valeur pour le premier jour d'un proche

| Rang | Proposition | Retour | Pourquoi ce rang | Ce qu'il faut changer | Durée (estimation UX, à chiffrer par Front-end et Back-end) |
|---|---|---|---|---|---|
| 1 | La page d'invitation parle de TestFlight tant qu'Elenchos n'est pas sur l'App Store | 4 | Sans ce changement, le proche n'entre pas du tout | Une phrase dans les mots des pages. Mise en ligne du serveur, sans nouvelle version de l'application | Moins d'une heure, relecture comprise |
| 2 | « Ta journée » : le repère dessiné en trois étapes, la fin de journée annoncée, l'invitation avec sa raison, le créateur conduit vers Aujourd'hui | 2 et 3 | Chaque proche passe par là dès sa première minute de jeu | Application seule ; le serveur sert déjà toutes les données | Une demi-journée à une journée, dessin de la Direction artistique en parallèle |
| 3 | Moi, réduit : la barre, les curseurs déjà touchés, « Voir mon portrait » | 1 | Donne une suite au « Ton portrait commence » du bilan, et une récompense après chaque réponse | Serveur (une route) et application | 1 à 1,5 jour (le plan de l'étape 2 donnait la même durée pour ce travail) |
| 4 | Un petit point sur l'onglet Aujourd'hui tant que la journée attend | 3 | Ne sert qu'à qui est dans Moi ou Le Cercle | Application seule | Une à deux heures |

Les rangs 2 à 4 partent dans une seule version de l'application. Chaque version passe par la fabrication, la signature et l'envoi à Apple, avec son propre « allez-y ». Le serveur doit partir avant l'application : sinon, la nouvelle application demanderait un écran Moi que l'ancien serveur ne sait pas servir.

## 1. La page d'invitation (retour 4)

### Ce qui gêne, vu par un proche
- Il touche le lien. Il lit « D'abord, installe Elenchos », puis « Cherche « Elenchos » dans l'App Store, et installe-le. C'est gratuit. ». Il cherche et ne trouve rien. Il en conclut que le lien est cassé ou que le jeu n'existe pas.
- C'est son premier contact avec le jeu : le pire moment pour une impasse.
- L'équipe connaissait ce cas : le guide des proches dans TestFlight le classe comme « contourné ». Le contournement repose sur l'ordre des envois : le lien TestFlight d'abord, l'invitation ensuite. Un seul envoi dans le désordre suffit à tomber dans l'impasse.
- Un proche qui invite à son tour la recréera forcément, puisqu'il n'a aucun lien TestFlight à donner.

### Proposition
L'écran concerné est la page d'invitation sur un iPhone sans l'application, tant que le lien vers l'App Store n'est pas réglé chez l'hébergeur. Seul le geste 1 change.

```
D'abord, installe Elenchos

1. Elenchos n'est pas encore sur l'App Store. Pour l'instant, on
   l'installe avec TestFlight, l'appli d'essai d'Apple : ouvre le
   lien TestFlight que tu as reçu, puis installe Elenchos.
   Pas de lien TestFlight ? Demande-le à qui t'a envoyé cette invitation.
2. Reviens ensuite dans la conversation où tu as reçu ce lien.        (inchangé)
3. Touche le lien à nouveau : il s'ouvre dans Elenchos, et tu peux jouer.  (inchangé)
```

À la sortie sur l'App Store, le réglage du lien vers l'App Store sera posé. La page reprendra alors d'elle-même ses mots actuels : « Installe Elenchos depuis l'App Store. C'est gratuit. » et le bouton « Installer Elenchos ». Il n'y a rien à retirer à la main.

### Pour votre proche, dès maintenant
- Son invitation n'est pas perdue. Ouvrir la page ne la consomme pas : elle ne se lie qu'à sa première réponse. Elle reste valable 7 jours après son envoi.
- Il ne peut installer Elenchos qu'avec votre lien TestFlight. Ce lien n'existe qu'une fois acceptée la relecture d'Apple pour les testeurs (étape 5 de votre liste du 22 décembre). Si elle ne l'est pas encore, il doit attendre.
- Ensuite, envoyez-lui le lien TestFlight. Une fois Elenchos installé, il touche de nouveau la même invitation. Après 7 jours, il faudra lui en envoyer une nouvelle.

### Ce qu'il faut changer dans le code
Seulement des mots : la clé `sansApplication.chercher` de `/home/user/elenchos/jeu/public/textes/pages.js`. Le serveur ne s'en sert que tant que le lien vers l'App Store manque (`/home/user/elenchos/jeu/src/serveur/pages.ts`, `pageInvitation`), et il lit ces mots à son démarrage. Il suffit d'une mise en ligne : pas de code serveur, pas de nouvelle version de l'application.

### Décisions touchées
- Le retrait de toute étape TestFlight de la page (choix de l'équipe du 21 décembre, au titre de D-075, écrit en tête de `pages.ts`) est défait tant que le lien vers l'App Store manque. La page s'aligne ainsi sur D-083 point 2 (des proches dans TestFlight avant l'App Store), décidé après.
- La mise en ligne demande l'« allez-y » écrit du jour (D-075 point 2).

## 2. « Ta journée », en haut d'Aujourd'hui (retours 2 et 3)

### Ce qui gêne, vu par un joueur neuf
**Retour 2.**
- L'entrée (trois textes, le compte, le cercle, l'invitation) se termine sans transition.
- Après Inviter, « Plus tard » ramène le créateur sur Le Cercle (`creerCercle` règle le retour sur Le Cercle), et non sur la question du jour que prévoit l'onboarding (étape 6). Le jeu du jour, il doit le trouver seul.
- Quand il ouvre Aujourd'hui, il voit un quatrième texte. Rien ne lui dit que l'entrée est finie, que c'est désormais le jeu de chaque jour, ni ce qui vient après.

**Retour 3.**
- Le repère se lit comme une phrase à décoder : « (1) Deviner — les réponses d'hier · rien pour l'instant », puis « (2) Répondre — le texte du jour · fait ».
- Cela fait vingt mots, des parenthèses, des tirets et des points médians. L'état tient dans un petit mot en bout de ligne.
- Une fois « fait », rien n'annonce la suite. Le rendez-vous de 18h n'apparaît que plus bas, sous forme de chiffre.
- Quand le cercle n'a pas trois membres, la seule action possible, « Inviter un proche », est un bouton en bas d'écran, sans raison donnée.

### Proposition : un chemin en trois étapes, une seule chose à faire à la fois
Le repère devient un chemin dessiné en trois étapes : Deviner, Répondre, 18h. Un seul mot sous chaque étape. L'état se lit à la forme :
- **fait** : rond plein, avec une coche ;
- **là où tu en es** : rond plus grand, cerclé épais, mot en gras ;
- **à venir** : rond creux, trait fin ;
- **rien à deviner** : rond creux en pointillé, jamais barré.

Le trait entre les étapes est plein jusqu'à la dernière étape faite, puis en pointillé. Avec deux cercles, la ligne « Famille ✓ · Amis » reste sous Deviner. Le chemin ne se touche pas.

VoiceOver lit : « Ta journée. Deviner : fait. Répondre : en cours. 18h : à venir. » Pour le rond en pointillé, il lit « rien à deviner ».

L'étape 18h montre où mène la journée : au rendez-vous du soir. Sans numéros, le chemin ne ressemble plus aux étapes d'un paiement en ligne, ce qui lève une réserve de la Direction artistique. Les couleurs, le trait et la matière lui reviennent. L'intention :
- le chemin se lit d'un coup d'œil ;
- une seule teinte ;
- les formes suffisent sans la couleur ;
- le rond creux est assez contrasté pour se voir en plein soleil.

**Écran par écran.**
- **Deviner (2.1, 5.8)** : le chemin, avec Deviner en cours. Rien d'autre ne change.
- **Répondre (2.3, 2.4, 1.12)** : le chemin, avec Répondre en cours. Sur 1.12, la bannière validée reste : « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. »
- **Personne n'a répondu hier (5.12)** : Deviner en pointillé. La bannière de la maquette revient, « Rien à deviner aujourd'hui. », puisque le chemin n'a plus de mots pour le dire.

**En attendant 18h, cercle lancé (2.5).**
```
Aujourd'hui · jeudi
   ●━━━━━━━━━━●━━━━━━━━━━◉
 Deviner    Répondre      18h
    ✓          ✓

 C'est fait pour aujourd'hui.

 ┌ Ta phrase du jour
 │ Aujourd'hui, tu as fait passer la sécurité avant la liberté.
 │ Voir mon portrait ›                 (avec Moi, chantier 3)
 └
 Révélation dans 3 h 12                (en grand)
 Déjà joué aujourd'hui :  (H) (I)
 [le bloc du message de 18h, s'il n'est pas encore accordé]
                                        (pas de bouton principal)
```
- L'étape 18h prend le rond « là où tu en es » : le joueur attend 18h.
- Il n'y a pas de bouton principal : c'est la fin de la boucle, comme le dit la maquette validée.
- Un jour sans texte, il n'y a ni chemin ni titre, comme aujourd'hui.

**En attendant, cercle de moins de trois membres (1.13).**
```
Aujourd'hui · mercredi
   ○┄┄┄┄┄┄┄┄┄┄●━━━━━━━━━━◉
 Deviner    Répondre      18h

 C'est fait pour aujourd'hui.
 ┌ Ta phrase du jour … ┐
 Nouveau texte dans 3 h 12
 Il faut trois joueurs pour deviner.
 Invite un proche : il essaiera de deviner tes 3 premières réponses.
 [le bloc du message de 18h]
 [ Inviter un proche ]                  (bouton principal, déjà là)
```
La seule action possible est la seule proposée, avec ce qu'elle apporte tout de suite. La nouvelle ligne est vraie : tout invité devine d'abord les trois réponses d'entrée de qui l'invite (règle 15).

**Le premier passage du créateur (retour 2).**
- Après Inviter (« Plus tard » ou « Retour »), le créateur arrive sur Aujourd'hui, et non plus sur Le Cercle.
- Une seule fois, en haut, comme « Tu as rejoint {nom}. » pour l'invité, il lit : « Ton cercle {nom} est créé. »
- Viennent ensuite le texte du jour et sa bannière.
- Le jeu ne s'explique pas : il montre la prochaine chose à faire.

### Où passe la limite de l'appel à agir
L'écran dit ce qui est ouvert maintenant et ce qui vient ensuite. Il ne pousse pas. Concrètement :
1. **Le même ton chaque jour.** Si le joueur ne fait rien pendant trois jours, l'application ne lui en dit pas plus que le premier jour. Rien ne monte en insistance. C'est le test.
2. **Rien ne compte le temps perdu** : ni série, ni jours manqués, ni « il te reste 2 h pour répondre ». Le seul compte à rebours mène au rendez-vous commun de 18h, jamais à une échéance personnelle.
3. **Rien ne compare.** « Déjà joué aujourd'hui » dit qui a joué. Jamais qui n'a pas joué, jamais « tu es le dernier ».
4. **Rien ne sort de l'application**, à part le message de 18h : pas de chiffre sur l'icône, pas de deuxième notification, pas d'e-mail.
5. **Ni rouge, ni secousse, ni fenêtre qui s'impose.** Quand tout est fait, l'écran le dit et ne propose rien d'autre. Seule exception : Inviter, quand le cercle ne peut pas jouer. C'est la condition du jeu, pas une tâche de plus.
6. **Rien de payant ni de verrouillé** : aucune demande d'argent ni d'avis sur l'App Store à ces moments, aucun cadenas.

### Ce qu'il faut changer dans le code
Application seule ; le serveur sert déjà tout (tableau plus bas). Les fichiers concernés :
- le composant `repere` (`/home/user/elenchos/jeu/public/composants.js`) ;
- les mots de `jeu/public/textes/deviner.js` et `jeu/public/textes/repondre.js` ;
- le titre et la ligne d'invitation de « En attendant », et « Voir mon portrait » (`jeu/public/ecrans/repondre.js`) ;
- la bannière de 5.12 ;
- le retour du créateur vers Aujourd'hui (`jeu/public/ecrans/cercles.js`).

« Ton cercle {nom} est créé. » ne s'affiche qu'une fois ; cette mémoire peut rester dans le téléphone.

### Décisions touchées
- **D-038 et D-014** (écrans 2.1, 2.3, 2.4, 2.5, 5.8, 5.12, 1.12, 1.13) : le repère était fait de deux moitiés nommées. Il gagne une troisième étape, 18h, et des formes remplacent les mots. C'est une nouvelle exception à D-022, comme celle de D-038 pour ce seul élément, à la demande du porteur.
- **Maquette 2.5 (D-014)** : le titre « C'est fait pour aujourd'hui. » s'ajoute. « Voir mon portrait » revient : il figure sur la maquette validée et n'était caché que faute de Moi.
- **Maquette 5.12** : la bannière revient. Cela défait une proposition d'UX (`docs/etape-6/mots-etape2.md`, partie 14) que le porteur n'avait pas tranchée.
- **1.13** : la ligne « Invite un proche : … » est nouvelle.
- **Le créateur conduit vers Aujourd'hui** : cela rétablit `docs/onboarding.md`, étape 6, dont le code s'écarte aujourd'hui.

## 3. Moi, réduit (retour 1)

### Ce qui gêne, vu par un joueur neuf
- Le bilan d'entrée vient d'écrire « Ton portrait commence » sous trois curseurs. Le joueur touche Moi pour les retrouver. Il n'y trouve que son pseudo et « Réglages ».
- La phrase du bilan, « Tu verras ton portrait en entier avec une mise à jour », ne l'a pas prévenu : un joueur ne fait pas le lien entre « mise à jour » et l'onglet Moi.
- C'est une promesse sans suite, juste après l'entrée.
- Après chaque réponse, rien ne montre non plus que le portrait a avancé.

**Correction d'un fait du brief.** Le bilan d'entrée montre aujourd'hui les trois curseurs et la phrase, mais pas la barre. Le serveur sert bien la barre (`BilanEntree.barre`) et la feuille de style a sa forme (`.barre-zone`). Mais aucun écran ne la dessine (`jeu/public/ecrans/entree.js`, `dessinerBilan`).

### Proposition : ce que le joueur voit tant que son portrait n'est pas formé
```
Moi                                          ⚙  (Réglages)
(T) Thomas

TON PORTRAIT SE DESSINE
[■■■□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□□]
Chaque réponse le précise.
Le texte du jour t'attend ›         (seulement s'il attend ta réponse)

CE QUE TES RÉPONSES DESSINENT DÉJÀ
la sécurité    ───▒▒▒▒▒▒▒▒▒▒▒▒▒▒───  la liberté
l'égalité      ──▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒──  le mérite
la précaution  ───▒▒▒▒▒▒▒▒▒▒▒▒▒───   l'innovation
Les prochains textes en ajouteront d'autres.
```
- **La barre** : 60 crans, sans chiffre, visible du joueur seul. Elle ne recule jamais.
- **La phrase sous la barre** : « Chaque réponse le précise. » C'est la phrase validée de l'état « portrait pas encore formé ». Je propose de retirer la seconde, « Il faut environ trois mois pour les premiers curseurs nets. » Le premier jour, annoncer trois mois d'attente revient à dire « ce n'est pas pour maintenant ». Et « curseurs nets » est un mot de l'équipe, déjà signalé dans `produit.md`.
- **Le lien vers Aujourd'hui** :
  - « Le texte du jour t'attend › » si la réponse du jour manque ;
  - « Les réponses d'hier t'attendent › » si Deviner attend ;
  - rien sinon.
  
  Le ton est celui du message de 18h. Le lien disparaît dès que c'est fait, et rien ne le remplace après 18h.
- **Les curseurs** : seulement ceux des tensions où le joueur a déjà répondu. Le dessin est celui du bilan, dans l'ordre de Moi (nets d'abord, puis du plus étroit au plus large). Le premier soir, ce sont les trois du bilan. Chaque texte d'une tension nouvelle en ajoute un.
- **Rien d'autre** : ni onglets « Titres » ou « Historique » vides, ni cadenas, ni « bientôt ». Ce qui n'existe pas n'est pas montré.
- **Les Réglages** : la roue en haut à droite, comme sur la maquette 5.11. VoiceOver la lit « Réglages ».

**Pourquoi seulement les tensions touchées, et pas les huit de la maquette.**
- Le premier jour, huit barres floues presque identiques ne disent rien et ont l'air en panne. Vous avez déjà trouvé ce flou peu clair dans la vidéo.
- L'une d'elles, « la tradition ou le changement », n'a aucun texte dans le lot de lancement : elle resterait immobile pendant des semaines.
- À l'inverse, un curseur qui apparaît le jour où une réponse le fait naître est une petite découverte de plus, dans l'esprit d'un portrait qui se dévoile lentement.

**Ailleurs.**
- **Bilan d'entrée (1.7)** : « Chaque réponse les précise. Tu verras ton portrait en entier avec une mise à jour. » devient « Chaque réponse les précise. Tu les retrouves dans Moi. »
- **En attendant 18h (2.5, 1.13)** : « Voir mon portrait › » revient sous la phrase du jour et mène à Moi. C'est la suite naturelle d'une réponse : voir la barre avancer d'un cran. Pour la Direction artistique, une intention facultative : le dernier cran se pose sous les yeux du joueur à l'ouverture de Moi.
- **« Qui, durée, droits »** : la phrase « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l'écran avec une mise à jour. » ne serait plus juste. Elle est à réécrire par Juridique, par exemple : « Dès ton entrée, le jeu esquisse ton portrait, que tu vois dans Moi. »

### Ce qu'il faut changer dans le code
Le serveur et l'application.

**Serveur.**
- La route `GET /api/moi` n'existe pas : `/home/user/elenchos/jeu/src/serveur/routes/moi.ts` n'en sert aucune.
- Le contrat est écrit (`/home/user/elenchos/jeu/CONTRAT.md`, 2.11, type `Moi`).
- Les calculs existent déjà dans la route du bilan (`jeu/src/serveur/routes/entree.ts`, `GET /api/entree/bilan`) : le portrait, l'ordre de Moi, le curseur affiché, la barre.
- Les tempéraments : une liste vide suffit, puisqu'aucun ne peut exister avant 56 jours de jeu (règle 13).
- Il manque une information au contrat : quelles tensions ont déjà au moins une réponse. Sans elle, l'application ne peut pas afficher les seuls curseurs touchés : un curseur touché seulement par des réponses neutres reste aussi large qu'un curseur jamais touché.

**Application.**
- L'écran Moi et un composant pour la barre (il n'existe pas).
- Le lien vers Aujourd'hui. Attention : l'état d'Aujourd'hui n'est chargé que sur cet onglet (`jeu/public/ecrans.js`, ligne 50). Il faudra donc un appel de plus depuis Moi.
- « Voir mon portrait » et la phrase du bilan.
- Si l'application arrive avant le serveur, Moi doit retomber sur l'écran actuel.

### Décisions touchées
- **D-075 point 1 et D-077 point 9** : cette version apporte, en partie, l'écran du portrait. La phrase ajoutée au bilan part alors, comme prévu.
- **`produit.md` §5** (« Le portrait pas encore formé : huit curseurs larges et flous », avec sa phrase des trois mois), **maquette 5.11 (D-014)**, **travail 2-17** (« les huit curseurs »), **contrat 2.11** (« tes huit curseurs ») : seuls les curseurs touchés s'affichent, et la seconde phrase est retirée.
- **D-085 point 2** : le dessin des curseurs dans l'application devait être « une question à part, avec la mise à jour du portrait ». Elle se pose donc maintenant. Je propose de garder le dessin du bilan pour ces deux jours ; la question revient à la Direction artistique.
- **D-081 point 5** : la question « sept ou huit tensions » devait se poser avant la mise à jour qui apporte le portrait. Avec les seules tensions touchées, la tension sans texte n'apparaît jamais ; cette question ne bloque rien. C'est à l'orchestrateur de dire si elle part avec les questions ci-dessous.
- **« Qui, durée, droits »** (D-075, D-077 point 9) : une phrase à réécrire par Juridique.
- **Règle 19** (« dans Moi, tu vois tout ton portrait ») : tenue, puisqu'une tension sans réponse n'a rien à montrer.
- **Les règles de l'argent** : le portrait n'est ni accéléré ni débloqué, et rien n'est verrouillé.

## 4. Un point sur l'onglet Aujourd'hui (facultatif)
- **Ce qui gêne** : vous êtes allé dans Moi avant de répondre. Hors d'Aujourd'hui, rien ne dit qu'un texte attend.
- **Proposition** :
  - un petit point, sans chiffre, sur l'onglet Aujourd'hui, tant que Deviner ou Répondre attendent ;
  - il disparaît dès que c'est fait ;
  - à 18h, une nouvelle journée commence et il revient si un texte attend : il ne dit jamais « manqué » ;
  - jamais sur l'icône de l'application ;
  - VoiceOver lit « Aujourd'hui, à faire ».
- **Ce qu'il faut changer dans le code** : application seule (`jeu/public/onglets.js`), avec le même appel de plus qu'au chantier 3.
- **Décisions touchées** : aucune, dans ces limites. Le point ne dit jamais rien d'une absence (D-010 point 3, D-029).

## Écarté pour ces deux jours
- **Une ligne TestFlight sur l'écran Inviter.** C'est la même version qui passe de TestFlight à l'App Store : la ligne y resterait après la sortie, à moins que le serveur ne dise à l'application qu'elle n'y est pas encore. Trop de travail pour ce qu'elle apporte ; la page corrigée suffit.
- **Un écran « comment ça marche » après l'entrée.** Le chemin en trois étapes fait ce travail sans qu'on ait rien à lire.
- **La barre sur le bilan d'entrée.** Elle serait utile, mais Moi suffit le premier jour.

## Ce que le serveur sert déjà

| Besoin | Déjà servi | Ce qui manque |
|---|---|---|
| Le chemin en trois étapes | `Aujourdhui.repere` (états de Deviner et Répondre, cercles), sorte de compte à rebours, horloge | Rien |
| « C'est fait pour aujourd'hui. » | l'étape `en_attendant` | Rien |
| « Invite un proche : … » | le bandeau `cercle_incomplet` | Rien |
| « Ton cercle {nom} est créé. » | le nom, dans la réponse de `POST /api/cercle` | Rien |
| Le point sur l'onglet, le lien de Moi | `GET /api/aujourdhui` | Rien côté serveur ; l'application doit l'appeler depuis les autres onglets |
| Moi, réduit | le type `Moi` (contrat 2.11) ; les calculs du bilan | La route `GET /api/moi`, et l'information « tensions avec au moins une réponse » |
| La barre dessinée | `BilanEntree.barre`, le style `.barre-zone` | Un composant qui la dessine |
| La page d'invitation | la clé `chercher`, utilisée sans lien vers l'App Store | Rien ; seuls les mots changent |

## Questions au porteur

**1. Que montre Moi pendant les premières semaines ?**
- **La barre et les seuls curseurs déjà touchés par tes réponses (Recommandé)** : on retrouve les trois curseurs du bilan, et un curseur s'ajoute quand un texte touche une tension nouvelle. Aucune barre immobile.
- **La barre et les huit curseurs, comme sur la maquette** : fidèle à ce qui était validé. Mais le premier jour, ce sont huit barres floues presque pareilles, dont une qu'aucun texte ne fera bouger avant longtemps.
- **Rien de plus avant la mise à jour complète du portrait** : aucun travail. Mais Moi reste l'impasse que vous avez trouvée.

**2. Le repère en haut d'Aujourd'hui ?**
- **Un chemin dessiné en trois étapes, Deviner, Répondre, 18h, avec « C'est fait pour aujourd'hui. » une fois tout fait (Recommandé)** : il se lit d'un coup d'œil et montre le rendez-vous du soir.
- **Les deux étapes actuelles, dessinées au lieu d'écrites, sans 18h** : moins de changement. Mais rien ne dit encore ce qui vient après.
- **Rien avant que vos proches aient joué quelques jours** : vos proches verront le repère que vous trouvez trop écrit.

**3. Signaler qu'il reste quelque chose à faire aujourd'hui ?**
- **Un petit point sur l'onglet Aujourd'hui, dans l'application seulement (Recommandé)** : il guide sans insister, disparaît dès que c'est fait et ne compte rien.
- **Rien de plus** : l'application s'ouvre déjà sur Aujourd'hui, donc aucune insistance. Mais rien ne prévient celui qui est dans Moi.
- **Aussi un chiffre sur l'icône d'Elenchos** : plus visible. Mais le chiffre reste affiché hors de l'application, comme une relance, contre le principe « un seul message, à 18h » (déconseillé).

*Renvois : question 1, D-014 (5.11), D-081, D-085 ; question 2, D-014, D-022, D-038 ; question 3, D-010 point 3, D-029.*

## Décisions antérieures touchées (récapitulatif)
- **D-038, D-014, D-022** : le repère et les écrans d'Aujourd'hui (nouvelle exception).
- **D-014** : maquette 5.11 ; **`produit.md` §5** et contrat 2.11 : « huit curseurs » et la phrase des trois mois.
- **D-077 point 9 et « Qui, durée, droits »** : la phrase ajoutée au bilan part ; une phrase de Juridique est à réécrire.
- **D-085 point 2 et D-081 point 5** : deux questions qui deviennent dues.
- **La page d'invitation** : un choix d'équipe du 21 décembre (au titre de D-075) est défait, en accord avec D-083 point 2.
- **`docs/onboarding.md`, étape 6** : rétablie.
- **D-075 point 2** : chaque mise en ligne et chaque envoi demandent un « allez-y ».

## Mesures
Avec 3 à 5 proches, aucun chiffre ne voudra rien dire : il faut leur demander plutôt que compter. Plus tard, trois mesures, toutes sur des gestes :
- la part des invitations envoyées qui mènent à une première réponse ;
- la part des nouveaux qui répondent au texte du jour le jour de leur entrée ;
- la part des créateurs d'un cercle incomplet qui envoient une invitation depuis « C'est fait pour aujourd'hui ».

## Limites et doutes
1. **Je n'ai pas vu vos écrans.** Ce que vous voyiez au retour 2 (le texte du jour, ou Le Cercle après « Plus tard ») est déduit du code.
2. **Je ne sais pas si la relecture d'Apple pour les testeurs est acceptée.** Ce qu'il faut faire pour votre proche en dépend.
3. **Chaque changement de l'application est une nouvelle version** : fabrication, signature (déjà trois refus), envoi. Front-end doit vérifier si une nouvelle version destinée aux testeurs externes repasse par la relecture d'Apple. Si cette relecture n'est pas encore demandée, mieux vaut y inclure ces changements. Le calendrier dépend davantage de la fabrication que de ces écrans.
4. **Deux jours, c'est serré.** Les rangs 1 à 3 y tiennent si la Direction artistique dessine le chemin en parallèle et si Juridique reprend sa phrase le jour même. Si le temps manque, le rang 4 part en premier. Les relectures (Cohérence, Vérificateur) s'ajoutent.
5. **Personne n'a vu le chemin en trois étapes.** Trois ronds et trois mots tiennent sur le plus petit iPhone, mais le dessin reste à faire.
6. **« C'est fait pour aujourd'hui. », sans bouton**, doit laisser le joueur refermer l'application sereinement. Il peut aussi lui donner l'impression qu'il n'y a « rien à faire ». C'est le cœur du rendez-vous de 18h : à observer.
7. **Avec les seuls curseurs touchés**, un curseur touché seulement par des réponses neutres reste aussi large qu'au départ, et le joueur peut se demander pourquoi rien n'a bougé. L'ordre des curseurs peut aussi changer d'un jour à l'autre.
8. **Retirer « environ trois mois »** enlève une information honnête. Elle pourra revenir avec la mise à jour complète du portrait, quand la barre sera bien avancée.
9. **À vérifier avec vos 3 à 5 proches, sans explication préalable** :
   - comprennent-ils le chemin ?
   - que font-ils après « C'est fait pour aujourd'hui » ?
   - ouvrent-ils Moi, et qu'y comprennent-ils ?
   - la page d'invitation les mène-t-elle au bout ?
10. **Ce rapport n'est pas encore passé par Cohérence ni par le Vérificateur.**

Fichiers lus pour ce rapport :
- `/home/user/elenchos/jeu/public/ecrans/aujourdhui.js`
- `/home/user/elenchos/jeu/public/ecrans/repondre.js`
- `/home/user/elenchos/jeu/public/ecrans/moi.js`
- `/home/user/elenchos/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/jeu/public/ecrans/entree.js`
- `/home/user/elenchos/jeu/public/ecrans/cercles.js`
- `/home/user/elenchos/jeu/public/composants.js`
- `/home/user/elenchos/jeu/public/textes/deviner.js`
- `/home/user/elenchos/jeu/public/textes/repondre.js`
- `/home/user/elenchos/jeu/public/textes/entree.js`
- `/home/user/elenchos/jeu/public/textes/pages.js`
- `/home/user/elenchos/jeu/public/textes/cercles.js`
- `/home/user/elenchos/jeu/src/serveur/pages.ts`
- `/home/user/elenchos/jeu/src/serveur/routes/moi.ts`
- `/home/user/elenchos/jeu/src/serveur/routes/entree.ts`
- `/home/user/elenchos/jeu/src/contrat.ts`
- `/home/user/elenchos/jeu/CONTRAT.md`
- `/home/user/elenchos/docs/etape-6/plan-etape2.md`
- `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille.md`
- `/home/user/elenchos/docs/etape-6/sortie/testflight-proches-gestes.md`
- `/home/user/elenchos/docs/maquettes/maquettes-finales.html`
- `/home/user/elenchos/docs/maquettes/repere-deviner-repondre.html`
