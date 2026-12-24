<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, cinquième tour : la revue de code

Copie `agent-a047c58e4d0ba4c2f`, de `3e43aef` (exclu) à `ada2061`, onze commits. Relecture sur un autre modèle que celui de l'auteur.

## Verdict : OK avec corrections

Rien de bloquant. Les trois constats du quatrième tour sont corrigés, et les mesures de l'auteur sont exactes au pixel près. Quatre points sont à corriger avant l'intégration :
1. À l'ouverture d'une feuille, la main n'entre pas dans la feuille.
2. Aucune touche Échap ne ferme une feuille.
3. Le test de bout en bout passe encore sur « Bientôt ici » : la correction de la clé n'est gardée par aucun test.
4. Au succès de « Recevoir le message de 18h », VoiceOver n'entend rien et la main tombe sur la page.

## Les vérifications, sur `ada2061`

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, 0 erreur |
| `npm run -s controle` (sortie dans un fichier, code lu) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 179 sur 179 |
| Tests de l'interface | 42 sur 42 |
| Tests des règles | 105 sur 105 |
| Socle, base jetable au port 55030 | 655 sur 655 |
| Suite du navigateur entière, au premier plan, en trois parts | 455 sur 455 (125 + 176 + 154) |
| Total | 1 257 sur 1 257, aucun sauté |

- Le test instable de l'entrée a passé.
- D'autres navigateurs et d'autres bases tournaient sur la machine ; je n'y ai pas touché.
- La base jetable est arrêtée et son dossier est effacé.
- La copie est propre sur `ada2061` : rien n'est commité ni poussé, mes fichiers de sonde sont retirés. Le lien `jeu/node_modules` existait déjà.

## Les contre-épreuves

Trente-trois gardes retirées, une à la fois ; chaque fichier est rendu par `git checkout` et vérifié. Vingt-huit sont attrapées, cinq ne le sont pas.

| | Ce que j'ai cassé | Tests qui tombent |
|---|---|---|
| r01 | la bande partout | 5 |
| r02 | Deviner sans bande | 1 |
| r03 | le pari du défi sans bande | 1 |
| r04 | « Ça n'a pas marché » hors de la liste | 1 |
| r05 | la bande en boîte (l'ancien contour) | 7 |
| r06 | le filet du bas 2 px plus bas | 7 |
| r07 | « Tes cercles » sans sa marque | 1 |
| r08 | pas d'inerte | 6 |
| r09 | la marque modale sur la feuille, pas sur le fond | 6 |
| r10 | la garde à 0,6 s | 3 |
| r11 | sans garde | 4 |
| r12 | la garde à 0,2 s | **0** |
| r13 | la garde part de la disparition, pas du toucher | **0** |
| r14 | « Valider » sans sa garde reprise | 1 |
| r15 | la carte d'accord sans sa garde reprise | 1 |
| r16 | un toucher commencé pendant la garde, non arrêté | 1 |
| r17 | sans le titre après « + Créer un cercle » | 1 |
| r18 | le toucher arrêté prend la main | 2 |
| r19 | la ligne pas vidée au toucher, iPhone | 3 |
| r20 | la ligne pas vidée au toucher, Chrome | 3 |
| r21 | la phrase de l'iPhone après son oui | 6 |
| r22 | le bouton part au toucher, comme avant | 6 |
| r23 | la main perdue (bouton sans sa marque) | 6 |
| r24 | la panne ne décrit pas le bouton | 4 |
| r25 | la panne reste quand on quitte l'attente | 2 |
| r26 | la carte sans le dessin de la phrase | 4 |
| r27 | la bande dans la carte du soir | 4 |
| r28 | le succès n'efface pas la panne, iPhone | **0** |
| r29 | le succès n'efface pas la panne, Chrome | **0** |
| r30 | la ligne vide ni cachée ni haute | 4 |
| r31 | la phrase d'arrivée notée vue pendant qu'elle attend | 2 |
| r32 | le serveur oublie ce qui a été vu | 1 |
| r33 | le test de bout en bout sans la clé des réponses | **0** |

## Les sondes

| Sonde | Résultat |
|---|---|
| « Passer » touché après le voile de « Relire » (temps lu dans la page) | arrêté à 108, 217 et 267 ms ; passe à 324, 366 et 453 ms |
| « Valider » après « Relire » sur la dernière réponse | gris à la fermeture, levé à 614 ms |
| Feuille ouverte au clavier, puis Tab | la main est sur la page ; premier Tab : « Fermer » (le voile), puis le contenu ; Tab ne sort jamais de la feuille |
| Échap, feuille ouverte | rien, la feuille reste |
| Feuille fermée | la main revient à « Devine aussi pourquoi », à « Relire » |
| Carte du soir, panne | une ligne, sans bande, main sur le bouton ; carte 161,9 → 157,9 px (SE), 181,6 → 157,9 px (360 × 640) |
| Carte du soir, « Trop de demandes. Réessaie dans un quart d'heure. » | une ligne à 360 de large |
| Carte du soir, 3,3 s sous la panne | la ligne n'est pas recréée par le compte à rebours |
| Carte du soir, succès | « C'est fait. À 18h. » dans un paragraphe ordinaire ; la main est sur la page |
| iPhone a dit oui, serveur muet, sans toucher | 1 envoi à l'ouverture, aucun en 8 s, 1 au retour du réseau ; rien à l'écran |
| Bande, profil lu dans une capture | 1 px de filet, 2 px de fond, la ligne, 1 px de filet collé ; aucun côté, même à 900 px de large |
| Air sous les jambages | en-tête 6,5 / 5,33 / 6,33 px ; ligne d'avis 4,0 / 4,33 / 4,33 px |
| Air entre le filet et l'anneau du rond | Deviner 2 / 2 / 4 px ; Répondre et l'attente 52 / 52 / 56 px |
| Entre la bande et le bouton | 7 px de fond |
| Test de bout en bout existant | avec la clé : l'attente, « Tu as rejoint Famille. » ; sans la clé : « Bientôt ici », et le test passe |

Les trois formats sont 375 × 667, 360 × 640 et 360 × 780.

## Les dix points

**1. La revue du quatrième tour.** Les trois constats sont corrigés.
- Constat 1 : la bande n'est plus dans la carte du soir ni dans une feuille (r01, r27).
- Constat 2 : la main revient à « Amis ▾ » (r07).
- Constat 3 : la marque modale est sur le fond et le reste est inerte (r08, r09).
- Remarque 4 : la garde mord jusqu'à 0,3 s, plus après.
- Remarques 7 à 9 : faites ; l'annotation égarée est retirée, la frise est renommée.
- Les deux réserves sur la planche : je ne l'ai pas rouverte.

**2. La bande.**
- Elle n'est demandée qu'à huit endroits du code, plus la ligne de l'en-tête.
- Le critère est tenu : les six phrases de la liste sont toutes des pannes.
- Le CSS est celui de la Direction artistique, mot pour mot : trois ombres, aucun contour.
- Les mesures d'air de l'auteur sont exactes.
- Une réserve : la bande est aussi accordée au premier écran du défi et à « Ton avis ? » du défi. La Direction artistique ne nomme que « les écrans de passage, défi compris ». Voir la remarque 9.

**3. Les feuilles modales.**
- La marque et l'inerte tiennent : dans Chromium, seuls la feuille et son voile se lisent.
- La main à l'ouverture reste sur la page. Ce n'est pas nouveau, mais c'est un défaut :
  - au clavier, il faut un Tab pour entrer, et il tombe sur « Fermer » avant le titre ;
  - avec VoiceOver, le bouton qui avait la sélection est devenu inerte, et c'est le moteur qui choisit où aller. À ma connaissance, WebKit va au premier élément de la zone modale, donc à « Fermer ». Je n'ai pas pu l'essayer.
- Correction proposée : à l'ouverture, donner la main au titre de la feuille. Les six feuilles ont déjà un titre qui peut la recevoir.
- Échap : oui, à corriger sur la porte web. C'est le geste attendu d'une fenêtre modale au clavier. Il sert aussi un clavier branché à l'iPhone.

**4. Les gardes.**
- 0,3 s : juste, et elle mord. « Valider » et la carte d'accord reprennent 0,6 s, grisés.
- La borne basse n'est pas tenue par un test : à 0,2 s, tout passe (r12).
- « Emporter » : traiter la fermeture après l'attente comme une fermeture seule est juste. Le dernier toucher du joueur a fermé la fenêtre de partage d'iOS, que la page ne voit pas ; partir de la disparition revient à partir de ce toucher.
- r13 ne se distingue pas : une feuille part dans la tâche même du toucher, à quelques millisecondes près.

**5. La carte du soir.** La règle d'UX est construite, point par point.
- La panne prend la ligne et reste, sans minuterie ; ni le compte à rebours ni un renvoi ne la chassent.
- Au toucher, la ligne se vide, puis montre la phrase de l'iPhone ou rien, selon l'accord.
- « C'est fait. À 18h. » suit le succès.
- La panne est une ligne d'annonce et la description du bouton ; la main reste sur lui.
- Le bouton visible et grisé pendant l'essai : le changement est juste. Sans lui, la main ne pourrait pas rester. Dans Chrome, il n'est pas grisé ; un second toucher y est ignoré sans signe.
- Le rapport cite « Pas de connexion… » parmi les pannes de la carte : le code ne l'y écrit jamais. Les trois phrases possibles sont le serveur muet, « Ça n'a pas marché » et « Trop de demandes… ».
- « L'iPhone a dit oui, le serveur n'a rien enregistré » : c'est une limite, pas un défaut de ce tour.
  - Le premier échec s'est vu, avec le bouton pour réessayer.
  - Ensuite, l'application rouverte ne montre rien, et renvoie sans bruit à chaque ouverture et à chaque retour du réseau.
  - Les Réglages montrent alors l'interrupteur allumé : rien ne dit au joueur que le message n'est pas réglé.
  - Proposition : quelques renvois espacés tant que l'application reste ouverte. Si le renvoi échoue encore, montrer le bouton sans la phrase de l'iPhone : à faire trancher par UX.

**6. La phrase d'arrivée.**
- Juste contre le vrai serveur : il la renvoie tant qu'elle n'est pas notée vue (r31, r32). La perte ne vaut que pour « Ton cercle {nom} est créé. », gardée dans la seule mémoire de l'écran.
- La correction de la clé est juste : sans elle, le jour échoue et l'onglet reste sur « Bientôt ici ».
- Mais rien ne la garde : sans la clé, les trois tests du fichier passent (r33). Le test existant doit vérifier l'écran du jour. Voir le constat 3.

**7. « Réessayer ».** La fiche d'un texte n'a que « ← Retour » sous « Elenchos ne répond pas. Réessaie dans un moment. ». C'est un petit défaut : la phrase demande un geste que l'écran n'offre pas. Les trois autres écrans entiers ont le bouton. Lu dans le code, non joué. Le fichier n'est pas de ce tour.

**8. D-112.** Aucun écran mesuré ne défile, ni dans sa zone ni dans la fenêtre, et le bouton principal se voit partout. Place qui reste, en px :

| Écran | 375 × 667 | 360 × 640 |
|---|---|---|
| Deviner, pire cas, nu, serveur muet, ligne d'avis en panne | 5,2 | 2,8 |
| Répondre, nu et serveur muet | 92,8 | 73,3 |
| Attente la plus chargée, avant le toucher | 28,5 | 6,5 |
| La même, en panne | 32,5 | 30,2 |
| La même, ligne vide | 28,5 | 26,2 |
| La même, « C'est fait. À 18h. » | 76,5 | 74,2 |
| Défi : le texte, l'avis, la carte | 159,9 / 155,2 / 69,9 | 135,7 / 148,2 / 51,8 |
| Défi : la raison | 7,6 | 0,6 |
| Défi : le pari en panne | 24,8 | 25,8 |

La raison du défi garde 0,6 px en 360 × 640, comme au quatrième tour.

**9. Les vérifications.** Voir les tableaux. Les chiffres de l'auteur sont retrouvés : 1 257 sur 1 257.

**10. Ce que l'auteur n'a pas vu.** Les constats 3 et 4, et les remarques 6, 7, 9 et 10.
- « Rejoindre » refusé « étape incorrecte » après Apple : ce n'est pas un défaut. Après une connexion d'invité, l'application ne sait pas si le compte est neuf ou retrouvé ; elle demande l'écran Rejoindre pour le savoir, et ignore le refus. Coût : une demande et un refus au journal du serveur à chaque compte créé. À la prochaine retouche, le lire dans l'état plutôt que dans un refus. Lu dans le code, non joué.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. À l'ouverture d'une feuille, la main reste sur la page.**
- **Lieu** : `jeu/public/app.js`, `rendre`.
- **Ce qui arrive** : mesuré sur « Pourquoi » et « Relire », au clavier et au doigt. L'élément actif est la page ; le premier Tab donne « Fermer ».
- **Correction** : quand une feuille paraît, donner la main à son titre (`.feuille h2`). Un test par feuille. À joindre à l'essai sur un vrai iPhone.

**2. Aucune touche Échap.**
- **Lieu** : `jeu/public/app.js`.
- **Ce qui arrive** : feuille ouverte, Échap ne fait rien.
- **Correction** : un écouteur unique, qui actionne le voile de la feuille ouverte ; la garde de 0,3 s s'applique alors d'elle-même. Un test.

**3. Le test de bout en bout ne voit pas l'écran du jour.**
- **Lieu** : `jeu/tests/navigateur/bout-en-bout.test.ts`, « le jeu et ses onglets ».
- **Ce qui arrive** : il attend l'écran nommé `aujourdhui`, qui est aussi le nom de l'attente du chargement et de « Bientôt ici ». Il passe donc avec ou sans la clé.
- **Correction** : attendre `en_attendant`, et lire une phrase de l'écran. La contre-épreuve r33 doit alors tomber.

**4. Le succès du message de 18h est muet pour VoiceOver.**
- **Lieu** : `jeu/public/ecrans/repondre.js`, `blocMessage`.
- **Ce qui arrive** : au succès, le bouton disparaît sous la sélection, la main tombe sur la page, et « C'est fait. À 18h. » n'est pas dans une ligne d'annonce. Le défaut existait avant ; la règle de ce tour ne couvre que la panne.
- **Correction** : écrire « C'est fait. À 18h. » dans la ligne d'annonce de la carte, ou lui donner la main. Un test.

### Remarques

**5. La borne basse de la garde n'a pas de test** (r12). Un toucher arrêté vers 250 ms la tiendrait.

**6. Deux lignes sans test** (r28, r29) : « un abonnement réussi efface la panne », dans `abonner` et `abonnerLeNavigateur`. Le bloc de la carte écarte déjà la panne au succès ; ces lignes ne changent rien à l'écran. À tester ou à retirer.

**7. Une erreur 500 sur le jour s'affiche « Bientôt ici ».** `jeu/public/ecrans/aujourdhui.js`, `ranger` : seul « introuvable » est traité, mais tout échec laisse l'écran provisoire, qui annonce « une prochaine mise à jour ». Vu par la sonde du test de bout en bout. Hors de ce tour.

**8. La fiche d'un texte sans « Réessayer »** : voir le point 7. À donner au lot qui porte `revelation.js`.

**9. La bande sur deux écrans que la Direction artistique ne nomme pas** : le premier écran du défi et « Ton avis ? » du défi (`jeu/public/ecrans/entree.js`). Le message du réseau y garde le bandeau du haut. Je n'ai pas réussi à y faire paraître une panne. À faire confirmer, ou à retirer.

**10. Un toucher au clavier peut être arrêté à tort.** `jeu/public/app.js` : un doigt posé pendant la garde puis parti en défilement laisse sa marque une seconde. Un clic sans doigt dans cette seconde (clavier, VoiceOver) est avalé. Très rare, lu dans le code.

**11. « L'iPhone a dit oui, le serveur n'a rien enregistré »** : voir le point 5. À donner à UX.

**12. La limite au journal** : « se perd si l'application se ferme avant » ne vaut que pour « Ton cercle {nom} est créé. ». À préciser dans D-118 points 9 d et 10 c.

## Ce qui n'a pas été vérifié

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver et TalkBack sont lus dans l'arbre de Chromium, jamais entendus.
- Ce que fait WebKit à l'ouverture d'une feuille, et si le geste « échapper » de VoiceOver envoie Échap : dits de mémoire.
- Le thème sombre et 393 × 852 dans mes sondes ; je m'en remets à leurs tests, qui passent.
- Le texte agrandi.
- La planche du porteur.
- La fiche d'un texte et le refus de « Rejoindre » : lus, non joués.
- « Emporter » après la feuille de partage : lu dans le code, non chronométré.
- La bande sur le premier écran du défi, « Ton avis ? » et la révélation du défi.
- La fusion avec les autres lots.

Un écart à la consigne : une série de contre-épreuves a dépassé dix minutes, et l'outil l'a basculée seul en tâche de fond. Elle s'est terminée normalement ; je n'ai touché à aucun fichier pendant ce temps, et chaque fichier a été rendu.

Les sorties sont dans `(scratchpad de la session) revue-lotAt5/`.

## Migration : non

Aucun code du serveur ni aucun fichier de base n'est touché.
