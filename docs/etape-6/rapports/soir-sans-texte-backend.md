<!-- Back-end, 1er janvier 2027 : le soir sans texte côté serveur (D-198), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Le jour vide connu d'avance**

Construit : « le gel des soirs vides », absence seulement. À l'import, une ligne du calendrier absente de la base est figée vide si son soir a déjà pu être annoncé vide. C'est ce soir, ou demain soir quand ce soir a un texte. Le compte se fait depuis le jour de jeu une demi-heure plus tard (`jourDuGel` = jour de jeu de maintenant + 30 min ; `soirFigeVide`). Un texte qu'un lot place sur un soir figé est **sauté** : rangé, jamais servi, comme un jour ouvert vide (D-075, D-164). L'annonce « Jeudi à 18h, pas de nouveau texte. » ne peut donc plus être démentie par un import.
- La présence n'est pas figée. Un retrait urgent (D-164 point 3) peut encore vider un soir qui avait un texte : ce soir devient vide sans annonce. Le refuser garderait servi le texte retiré, ce qui est pire.
- Aucun motif nouveau. Sans registre, rien à faire. Avec registre, le sauté doit être déclaré, sinon refus C21 « texte sauté non déclaré ».
- Tout premier import (calendrier vide) : rien n'est figé. Base neuve avec registre : un sauté déclaré est accepté s'il est déjà ouvert, ou au plus deux jours de jeu après le jour du gel.
- Non construit, seulement proposé : déclarer des rangs vides dans le lot (`rangsVides`). Cela toucherait la contiguïté de C3, les fenêtres de 28 rangs de C21 (D-164, D-170) et C20 à C25. À faire seulement si le porteur choisit un rythme avec des soirs vides prévus (D-196, D-197 point 5).
- **C3 : inchangé. C30 : étendu par le gel** (`jeu/textes/FORMAT.md`, partie 10). **C21** : nouvelle option `jourDuGel` (absente : l'ancienne règle, ce que gardent les cas communs).

**Ce que Contenu doit faire**
- Nouvelle règle d'exploitation, qui change l'heure de D-166 point 3 : « un texte nouveau est sauté si son soir a déjà pu être annoncé vide : ce soir, ou demain soir quand ce soir a un texte ; après 17h30, compter depuis demain ».
  - Exemple : le dernier texte s'ouvre mercredi à 18h.
  - Import mardi 10h : le texte du jeudi 18h est servi.
  - Import mardi 17h45 : ce texte est sauté, et celui du vendredi 18h est servi.
- Déclarer ces sautés avec `--sautes`. `outils/controle-textes.ts` accepte désormais un sauté pas encore ouvert s'il est au plus deux jours de jeu après le jour du gel ; au-delà, « sauté avant son jour ».
- Leurs propres outils du registre (Python) devront apprendre la même tolérance. Les cas communs de C21 ne passent pas le gel pour l'instant.
- Sauver un soir qui allait être vide demande d'importer avant 17h30 l'avant-veille. Dans une série de soirs vides, le deuxième n'est figé que quand il devient « ce soir ».

**2. Ce que j'ai construit, fichier par fichier** (commit `bfef2ace` sur la branche `d198-soir-sans-texte`, non poussé ; arbre `(scratchpad) wt-soir`)
- `jeu/src/serveur/textes.ts` : `MARGE_DU_GEL_MS`, `jourDuGel`, `soirFigeVide`, le gel dans `importerLot`, `SoirsAutour` et `soirsAutour(c, maintenant)` (une requête sur trois jours du calendrier).
- `jeu/src/serveur/controles-textes.ts` et `jeu/outils/controle-textes.ts` : l'option `jourDuGel` de C21.
- `jeu/src/contrat.ts` : `MESSAGES_18H_SANS_TEXTE` (les cinq textes d'UX, vérifiés mot pour mot, apostrophes typographiques), `Message18hSansTexte`, et les champs facultatifs décrits plus bas.
- `jeu/src/serveur/planificateur.ts` : `texteDuMessage18hSansTexte`, `EtatDuSoir`, `RELECTURE_DU_SOIR_MINUTES`.
  - Une lecture du calendrier par réveil, partagée par Apple et le web.
  - Avant 18h, hors du créneau : lecture au premier réveil du jour, puis à chaque réveil de 17h45 à 18h, jamais deux à la fois. Dans le créneau : à chaque réveil.
  - Si la lecture de 18h échoue, le serveur prend la dernière lecture réussie du jour. Sans elle, le soir est « inconnu » : rien ne part, aucun verrou, « soir inconnu » une fois au journal, nouvel essai au réveil suivant jusqu'à 18h30.
  - Un soir sans texte, ce qui attend le joueur se lit **avant** le verrou. Si rien ne se révèle : rien ne part, aucun verrou, et l'abonnement n'est plus relu ce soir-là.
  - Si cette lecture échoue : rien ne part, aucun verrou, nouvel essai au réveil suivant.
  - Un soir ordinaire ne change pas.
  - Pourquoi la lecture avant le verrou : « Emporter mes données » liste chaque ligne `envoi` comme un message de 18h ; un verrou sans message y serait faux.
- `jeu/src/serveur/journal.ts` : nouveaux détails `rien a reveler`, `rien a reveler web` (des nombres seulement) et `soir inconnu`.
- `jeu/src/serveur/routes/aujourdhui.ts` (`annonceDuSoirVide`), `routes/repondre.ts` (`hierSansTexte`), `routes/revelation.ts` (`sansTexte`).
- `jeu/src/serveur/serveur.ts` : les tailles fixes.
- Documents : `jeu/CONTRAT.md` (En bref ; 2.8 « Le soir sans texte » ; 2.9 ; 2.13 : le message, les lectures, les replis ; C8 ; l'index ; les parties 8 et 10), `jeu/DECISIONS-TECHNIQUES.md` (En bref, 1.13, tableau 1.18, nouvelle partie 8), `jeu/textes/FORMAT.md` (le registre, la règle d'exploitation, C30 et son exemple corrigé).
- Tests sans base :
  - nouveaux : `tests/socle/soir-sans-texte-sans-base.test.ts` (8 tests : textes par cas, rien et aucun verrou quand rien ne se révèle, pas de seconde lecture, joueur en pause, dimanche, plusieurs soirs vides, échecs de lecture, calendrier de lecture, redémarrage à 18h05, Chrome) et `tests/socle/gel-des-soirs-sans-base.test.ts` (8 tests : la règle, l'import avant ou après l'annonce, la série, le premier import, le retrait, le registre, C21) ;
  - complétés : `planificateur-sans-base` (liste fermée, 8 combinaisons), `routes-sans-base`, `taille-fixe-sans-base` ;
  - corrigé : `coupure-sans-base` (une seule lecture par réveil au lieu de deux).

**Les champs pour Front-end** (toujours envoyés, facultatifs dans les types ; une application ancienne les ignore, DECISIONS-TECHNIQUES 1.10)
- `Aujourdhui.annonceSansTexte: { date: 'AAAA-MM-JJ', jour: 'jeudi' } | null`.
  - Non nul pendant le jour de jeu dont le 18h ouvre un texte, quand le 18h suivant n'en ouvre pas (de mardi 18h à mercredi 18h dans l'exemple).
  - `date` : le jour civil du soir vide. `jour` : son nom en minuscules, comme `Aujourdhui.jour` ; l'écran met la majuscule.
  - Seul le premier soir d'une série est annoncé.
- `Repere.soirSansTexte: boolean` : aucun texte au 18h qui clôt ce jour de jeu.
  - Placé sur le repère et non sur `EtapeEnAttendant` (écart au plan de Front-end), parce que la frise en a besoin aussi sur Deviner et Répondre.
  - Sur l'attente, `compteARebours: 'nouveau_texte'` se dessine alors « Pas de nouveau texte à 18h. ».
- `Repere.rienARepondre: boolean` : aucun texte à répondre ce jour de jeu. `repondre` vaut alors `fait` (ce que montre une application ancienne) ; la station Répondre de la frise se dessine en tirets.
- `EtapeRepondre.hierSansTexte: boolean` : vrai quand `rienADeviner` vaut `'pour_l_instant'` parce qu'hier n'avait pas de texte, et que le joueur était déjà dans un cercle lancé à la fermeture d'hier. C'est la ligne du surlendemain. Faux sinon.
- `Revelation.sansTexte: boolean` : aucun texte ne s'ouvre au 18h de cette révélation.
- Aucune fuite : ce sont des faits du calendrier, les mêmes pour tous ce jour-là. `hierSansTexte` dépend aussi de la date d'arrivée dans un cercle, jamais d'une réponse.

**Tailles fixes**
- `GET /api/aujourdhui` et les cinq gestes de Deviner : 7 956 → 8 059 octets, toujours 8 Kio (133 octets de marge).
- `POST /api/repondre` : 8 109 → 8 212 octets, donc **9 Kio (9 216)**.
- `GET /api/revelation` : 55 666 → 55 684 octets, toujours 55 Kio.
- Les valeurs sont mesurées avec le nom de jour le plus long et les booléens à `false`, qui s'écrit plus long que `true`.

**Résultats des commandes** (premier plan, chacune sous 20 secondes)
- `node --test "tests/socle/*-sans-base.test.ts"` : 330 tests, 26 suites, 330 réussis, 0 échec (7,7 s).
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur.
- `npm run controle` : OK.
- Les tests avec base n'ont pas tourné (aucun serveur de base ici).
  - Réécrits sans avoir pu tourner : `lancement.test.ts`, `attente.test.ts`, `repondre.test.ts`, `revelation.test.ts`. Par exemple, le lot épuisé importé le 31 à 10h saute désormais 3 jours et non 2 ; la lecture qui échoue ne fait plus partir le message.
  - Restent à lancer : ces quatre, puis `coupure`, `porte-web`, `taille-fixe`, `textes*`, `versions-des-textes`, `pause`, `deviner`, et en entier `npm run test:socle` puis `npm run test:navigateur`.

**Migration : non.** La lecture du calendrier survit à un redémarrage parce que le calendrier lui-même est figé : un serveur redémarré relit la même chose. Une table demanderait une migration, un droit pour l'envoi et un retour arrière sûr. Si un jour il en fallait une, le numéro serait le premier libre après les deux brouillons 0023, soit 0024.

**3. Décisions touchées**
- D-077 point 3 : modifié, comme D-197 point 4 et D-198 l'ont voulu.
- D-198 point 2, deux lectures de la lettre :
  - la survie au redémarrage passe par le gel, pas par une table ;
  - un soir sans texte, un échec de lecture de ce qui attend le joueur donne un nouvel essai jusqu'à 18h30, pas un abandon pour le soir.
- D-198 point 3 : tenu sans code. La pause ne filtre rien dans le planificateur ni dans le moteur, et un jour vide ne compte pas dans la pause.
- D-198 point 7 : le gel.
- D-029 : précisé (en pause, la même règle que tous).
- D-075, D-164, D-166 : règle des sautés étendue ; l'heure de la règle d'exploitation de D-166 point 3 change.
- P-05, D-014, D-180 : la liste fermée gagne cinq textes.
- D-043 : intact.
- D-126 point 5 e : non concerné, le calcul du portrait n'est pas touché.

**Limites et doutes**
- Les tests avec base ont été écrits à l'aveugle : ils peuvent échouer sur un détail.
- La lecture avant le verrou et le nouvel essai après un échec sont ma lecture de D-198 point 2 : à confirmer.
- Cas rare : un retrait qui vide ce soir, le jour même, enlève aussi le gel de demain soir. Demain soir peut alors recevoir un texte sans avoir été annoncé.
- La marge de 30 minutes est un choix de prudence, pas une mesure.
- Sauver un soir demande deux jours d'avance : ce délai est à dire au porteur.
- Sur l'iPhone, tant qu'une nouvelle fabrication n'est pas installée, l'attente d'un soir vide montre encore « Nouveau texte dans … », ce qui est faux (c'était déjà le cas avant). Chrome voit les nouveaux champs dès la mise en ligne.
- À tester avec de vraies personnes : l'annonce de la veille est-elle vue par qui ne répond pas ? Le message d'un soir sans texte se comprend-il sans « la question d'aujourd'hui » ?
