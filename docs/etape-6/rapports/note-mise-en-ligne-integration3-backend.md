<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La note de mise en ligne pour l'intégration 3 : l'avis de Back-end

Ce qui suit vient de la lecture du code et des sources du brief. Je n'ai rien exécuté. Je n'ai touché aucune base. Abréviations : « en ligne » = la copie de la version en ligne (`077b7c0`) ; « nouvelle » = la copie de sonde de la revue (`a60aed4`) (`a60aed4`). Preuves au format fichier:ligne.

## 1. Les phrases devenues fausses, une par une

**1. L'en-tête.**
- Actuel : « Corrigée le 24 décembre 2026 d'après la revue de code de l'intégration 1, puis d'après les revues de ses corrections. »
- Proposé : « Écrite pour l'intégration 1, mise à jour pour l'intégration 3. »

**2. « La règle », première puce.**
- Actuel : « À chaque démarrage, le serveur retire à ses modules tous leurs droits sur la base, puis donne ceux de sa propre liste. »
- Pourquoi : ce n'est vrai qu'en mode « roles ». En mode « repli », les deux versions s'arrêtent avant de toucher aux droits (`installation.ts:26-28`, identique dans les deux copies). Votre serveur est en « repli » (D-127 point 6, D-129 point 4).
- Proposé : « Sur un serveur dont le journal dit « roles prets », à chaque démarrage, le serveur retire à ses modules tous leurs droits sur la base, puis donne ceux de sa propre liste. Le vôtre dit « repli » : il ne pose aucun droit, et ce danger n'existe pas pour lui. »

**3. « La règle », troisième puce (exemple du brief).**
- Actuel : « Pour cette mise en ligne, une seule table est nouvelle : celle de la coupure (`coupure`). »
- Pourquoi c'est faux :
  - la table `coupure` est en ligne depuis `b2ca1f0` (D-127 point 1), et l'ancienne liste de droits la contient (`roles.ts:100` en ligne) ;
  - cette version ajoute deux tables : `depart` (`0015-departs.sql:42`) et `texte_version` (`0020-versions-des-textes.sql:29`) ;
  - elle ajoute aussi trois fonctions qui demandent un droit : `cloison_a_un_cercle`, `cloison_carte_refusee` (0015:121, 177) et `cloison_mes_scores_de_defi` (0016:23). Voir `roles.ts:40, 82, 96, 128-129, 150` dans la nouvelle.
- Proposé : « Pour cette mise en ligne, deux tables sont nouvelles : celle des départs des cercles (`depart`) et celle des versions des textes corrigés (`texte_version`). Trois fonctions de la base le sont aussi. »

**4. « Le signe de la panne ».**
- Actuel : « Pour cette mise en ligne, il n'y en a qu'un : la page du lien de coupure dit « Ce lien n'a pas marché. » […] on ne peut plus le couper par le lien. »
- Pourquoi c'est faux : en mode « roles », un ancien serveur qui redémarre ne retire plus les droits sur la coupure, mais il les retire sur les nouveautés. Alors toutes les lectures de textes échouent : Répondre, Deviner, la révélation, Moi et l'entrée (0020:24-27). Le nettoyage, « Tout effacer », « Quitter » et « Emporter mes données » échouent aussi (0015:38-40, 0016:19-21). Le lien de coupure, lui, marche encore.
- Proposé : « Pour cette mise en ligne, le jeu ne répondrait plus aux joueurs : Répondre, Deviner, la révélation et Moi tomberaient en panne, alors que le réseau marche. Le lien de coupure marcherait encore. »

**5. Sous le signe, première puce.**
- Actuel : « Ce signe ne se voit que le jour où l'on touche le lien : peut-être le jour d'une fuite. »
- Proposé : « Cette fois, le signe se verrait tout de suite, par vous et par les joueurs. Le contrôle ci-dessous le confirme. »

**6. Sous le signe, seconde puce.**
- Actuel : « Le ménage du jour et « Emporter mes données » ne casseront pas cette fois : les tables qu'ils lisent (celles de la version Chrome) sont déjà en ligne depuis la version d'avant. »
- Pourquoi c'est faux : ces deux actions se servent de la nouvelle table des départs (`menage.ts:90` et `roles.ts:150` dans la nouvelle ; 0015:38-40).
- Proposé : « En mode « roles », le nettoyage du jour, « Tout effacer », « Quitter » et « Emporter mes données » casseraient aussi. »

**7. Le contrôle, geste 1 : chercher « coupure ».**
- Actuel : « Cherchez ensuite « coupure » […] aucune ligne ne doit contenir à la fois `"coupure"` et `"erreur"`, comme celle-ci : `{"evenement":"coupure","erreur":"42501"}`. » Le filtre est `Select-String "roles prets", "repli", "coupure"`.
- Pourquoi c'est faux : la panne ne toucherait plus la coupure. Elle donnerait des lignes `"erreur":"42501"` (droit refusé) sur les demandes des joueurs (`serveur.ts:555-558`). Le code 42501 est le bon signe, quelle que soit la table : je recommande de chercher ce code plutôt qu'un nom de table.
- Proposé :
  - « Cherchez ensuite « 42501 ». » ;
  - « Après la dernière ligne `roles prets`, aucune ligne ne doit contenir `42501`. » ;
  - filtre : `Select-String "roles prets", "repli", "42501"`.
  - Ce filtre n'a pas été essayé (▲ déjà posé).

**8. La partie « L'ancienne version ignore la coupure » (exemples du brief).**
- Actuel : le titre, puis « La version d'avant, celle qui est en ligne aujourd'hui (`38fffe7`), ne connaît pas la coupure », et les trois puces (le jeu servi même coupé, la coupure qui ne tient que tant que la nouvelle tourne, l'essai du 23 décembre).
- Pourquoi c'est faux :
  - la version en ligne est `077b7c0` (D-129) ;
  - elle connaît la coupure : `src/serveur/coupure.ts` en ligne est identique à celui de la nouvelle, sauf la phrase citée l. 80-81 ;
  - elle lit la coupure avant de servir, puis toutes les 10 secondes, et répond 503 quand le jeu est coupé (`coupure.ts:16-30`) ;
  - au démarrage, elle ne bute pas sur les sept migrations en plus. Elle ne joue que les siennes, déjà en base, et ne regarde pas les autres (`migrations.ts:53-63` en ligne).
- Proposé, à la place de toute la partie :
  > ## L'ancienne version connaît la coupure
  >
  > La version en ligne aujourd'hui (`077b7c0`) connaît la coupure, comme la nouvelle.
  > - Un retour à cette version, ou un ancien conteneur qui redémarre, laisse donc un jeu coupé coupé.
  > - Ce qu'elle ne connaît pas : « Quitter un cercle », l'alerte du nettoyage, la phrase de la semaine. Son nettoyage n'efface ni les cercles restés vides, ni, au bout de 35 jours, la trace de qui a quitté un cercle.

**9. La règle 1, le retour en arrière (exemple du brief).**
- Actuel : « Revenir en arrière, c'est remettre en ligne la version d'avant (`38fffe7`). »
  - Proposé : « … la version d'avant (`077b7c0`). » La phrase suivante tient : « Pendant le chevauchement, elle démarre alors après la nouvelle. »
- Ce que fait cette version d'avant après un retour, d'après le code :
  - elle démarre sans erreur : « migrations jouees », nombre 0, puis « repli » ;
  - elle ne touche à aucun droit ;
  - elle respecte la coupure ;
  - elle tourne sur la base changée sans refus ni écriture faussée (même lecture que pour le chevauchement : `annonce-integration3-backend.md`, partie 4) ;
  - elle n'a ni « Quitter » (`routes/quitter.ts` absent en ligne), ni l'alerte (`alerte.ts` absent), ni la phrase de la semaine, ni Le Pas de Côté (`badges.ts` absent) ;
  - son nettoyage ne connaît ni les cercles vides ni les départs (aucune occurrence dans `menage.ts` en ligne) ;
  - au démarrage, elle réimporte son propre lot de textes (`principal.ts:155` en ligne). Voir les limites.
- Puce 1, actuel : « Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé), elle a perdu ses droits sur la coupure : redémarrez-la tout de suite, puis faites le contrôle. »
  - Proposé : « Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé) : sur votre serveur, en « repli », elle n'a rien perdu. Faites le contrôle. Si votre journal disait `roles prets`, elle aurait perdu ses droits sur ses nouvelles tables : redémarrez-la tout de suite, puis faites le contrôle. »
- Puce 2, actuel : « Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure. Remettez la nouvelle avec nous dès que possible, mais jamais entre 17h30 et 18h30, puis faites le contrôle. »
  - Proposé : « Si le retour est allé au bout, seule l'ancienne tourne. Elle connaît la coupure. Mais elle n'a ni « Quitter », ni l'alerte du nettoyage, ni la phrase de la semaine. Remettez la nouvelle avec nous dès que possible, mais jamais entre 17h30 et 18h30, puis faites le contrôle. »
- Puce 3, actuel : « Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. »
  - Proposé : « Sachez qu'après ce retour, la coupure tient : un jeu coupé reste coupé, et le lien coupe encore, s'il existe. »
- Puces 4 (les heures) et 5 (la fuite) : elles tiennent, mot pour mot.

**10. L'ancienne partie « Cette mise en ligne (intégration 1) »** est remplacée en entier (partie 2 ci-dessous). Trois puces y étaient devenues fausses ou sans objet :
- « Pendant le chevauchement, l'ancien conteneur répond encore aux joueurs, même si le jeu est coupé » : faux, voir le point 8.
- « Les pages déjà ouvertes dans Chrome […] ne suivent pas un « Me déconnecter » fait dans une autre page » : les pages ouvertes aujourd'hui sont celles de `077b7c0`, qui ont déjà ce comportement (D-127 point 3). Lu dans le journal des décisions, pas revérifié dans le code.
- « Pour l'équipe : l'annonce […] porte la phrase sur le jeu qui revient à l'accueil » : déjà dite (D-127 point 3).
- La puce « Une ligne tapée chez Scalingo ignore la coupure » n'est pas fausse, mais rien n'y change cette fois. Je ne l'ai pas revérifiée pour les nouveaux outils, dont l'essai de l'alerte. Je ne la reprends pas.

## 2. Le texte de remplacement

> ## Cette mise en ligne (intégration 3)
>
> - **Le moment.** Mettez en ligne quand personne ne joue dans Chrome. Jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple. Ni du dimanche 18h au lundi 18h, comme le dit la quatrième règle, plus bas.
>   - Pourquoi pas le dimanche soir : la version d'aujourd'hui ne montre aucune phrase de la semaine, et la nouvelle est la première à la montrer. Mise en ligne un dimanche à 20h, elle ferait paraître cette phrase à la relecture, chez qui a déjà lu sa révélation à 18h. La phrase pourrait alors annoncer, à une relecture, ce que le jeu réserve au rendez-vous de 18h.
>   - Pendant le chevauchement, une page Chrome qui s'ouvre peut prendre un morceau de chaque version, et ne pas s'afficher. Recharger la page répare.
> - **Les changements de la base.** Au démarrage, la nouvelle version change sept fois la base, d'un seul bloc. Si un changement échoue, aucun ne compte. La base reste alors telle qu'avant, et la nouvelle version ne démarre pas. Dans le journal, la ligne attendue est :
>   `{"evenement":"migration","detail":"migrations jouees","nombre":7}`
>   - Une autre ligne plus bas avec `"nombre":0` est normale : c'est un redémarrage, qui n'a plus rien à jouer.
>   - Si vous lisez `migration modifiee`, ou si `"nombre":7` n'apparaît nulle part, même avec `--lines 5000`, écrivez-nous ce que vous lisez.
> - **Le mode de votre serveur.** Juste après, le journal doit dire `{"evenement":"roles","detail":"repli"}`, comme aux deux dernières mises en ligne. Dans ce mode, le serveur ne pose aucun droit dans la base. Le danger de « La règle » n'existe donc pas pour lui. Les sept changements ne demandent rien de plus que ce mode.
>   - Au contrôle, geste 1 : trouvez `migrations jouees` avec `7`, puis `repli`, puis `pret`. Si les trois y sont, passez au geste 2.
>   - Si vous lisez `roles prets` à la place de `repli`, faites le geste 1 en entier.
> - **Le lien de coupure.** D'après nos notes, il n'est pas encore fait. Le geste 2 du contrôle l'attend donc encore. D'ici là, la seule façon de couper le jeu reste la mise à zéro du serveur, avec nous.
> - **Pendant le chevauchement** (25 secondes environ, la dernière fois), l'ancienne version répond encore aux joueurs. Elle lit et écrit sur la base déjà changée. D'après le code, rien de ce qu'elle écrit n'est refusé ni faussé. Elle respecte la coupure, comme la nouvelle.
> - **Les pages déjà ouvertes dans Chrome** gardent les écrans d'aujourd'hui jusqu'à ce qu'on les recharge. Elles continuent de jouer : le serveur leur envoie seulement ce qu'elles savent dessiner. Les nouveaux écrans viennent quand on recharge la page.
> - **L'application iPhone d'aujourd'hui** marche avec le nouveau serveur. Aucune nouvelle version n'est obligatoire. Le serveur lui envoie seulement ce qu'elle sait dessiner. Deux écrans attendent sa prochaine version :
>   - la phrase de la semaine quand le portrait est encore flou : d'ici là, elle est sautée ;
>   - l'écran de l'invité dont le défi s'est arrêté : d'ici là, il voit l'écran d'avant.
> - **Les lignes du journal des premiers jours.**
>   - *L'alerte du nettoyage, muette.* Tant que vous n'avez pas posé le réglage `ALERTE_PORTEUR`, le journal dit à chaque démarrage :
>     `{"evenement":"reglages","detail":"reglages incomplets","manquants":["ALERTE_PORTEUR"]}`
>     C'est attendu : vous poserez ce réglage plus tard, avec son guide. La ligne `LIEN_APP_STORE` reste aussi, comme aujourd'hui.
>   - Un jour où le nettoyage échoue, à partir de 9h, le journal dit aussi :
>     `{"evenement":"alerte","detail":"alerte sans compte","manquants":["ALERTE_PORTEUR"]}`
>     Le message ne part alors vers aucun téléphone. Si vous voyez cette ligne, cherchez la ligne `"menage","erreur"` la plus basse. Écrivez-nous le seul mot qui suit `"erreur":`.
>   - *Les cercles vides effacés (forme à confirmer).* À chaque nettoyage, le journal dira, en général avec 0 :
>     `{"evenement":"menage","detail":"cercles vides effaces","nombre":0}`
>     Le premier nettoyage après la mise en ligne vient en général le lendemain, vers 4h. Il peut dire plus que 0 : il efface les cercles restés sans personne avant cette version, avec ce qui en restait. D'après le code, un seul cas a pu en laisser un : un « Tout effacer » coupé en plein milieu par une panne. Ce nombre est pour vous seul. Ne nous l'envoyez pas, même 0 : nous ne lisons aucun chiffre de la vraie base.
>   - Si vous lisez `cercles vides non effaces`, le nettoyage a gardé ces cercles, et il réessaiera le lendemain. L'alerte ne le voit pas. Écrivez-nous le seul mot qui suit `"erreur":`.
>   - *Les textes.* Une ligne dit `textes inchanges` ou `textes importes` : c'est normal. Si elle dit `textes refuses`, le jeu garde les textes d'avant. Écrivez-nous le mot qui suit `"erreur":`, par exemple `C30`.
> - **Pour l'équipe** :
>   - confirmer, sur la version qui part, le mot exact et la place de la ligne des cercles vides. Le journal efface tout mot absent de sa liste (`journal.ts:135`) ;
>   - confirmer qu'aucune migration ne s'ajoute, sinon le « 7 » change ;
>   - les deux écrans de l'iPhone n'arrivent avec la prochaine version que si son numéro est écrit dans le code (revue du serveur, remarque e).

**Le moment, vérifié d'après le code.** La fenêtre du dimanche 18h au lundi 18h s'applique, mais pas pour la raison de son exemple.
- **Aucun seuil ne change.** Ni aucune constante, ni le calcul des curseurs de Moi :
  - `src/regles/constantes.ts` est identique dans les deux copies ;
  - `src/regles/portrait.ts` a la même longueur et les mêmes fonctions ;
  - `portraitDuJoueur` est identique (`portrait-du-joueur.ts:31-48`) ;
  - la logique des tempéraments ne change pas (`temperaments.ts:93-118` contre `88-113` en ligne).
- **La phrase de la semaine naît avec cette version.** Or c'est elle que la règle protège.
  - La version en ligne n'a ni `badges.ts`, ni l'étape de la phrase. Elle n'écrit jamais dans `portrait_dimanche` (avis de l'annonce, partie 1).
  - Pour la nouvelle, la première lecture qui montre la révélation d'un dimanche écrit la ligne de ce dimanche (`badges.ts:62-66`). Sans ligne, la lecture suivante compte donc comme la première, et peut annoncer un curseur.
  - Mise en ligne un dimanche soir, la première annonce tomberait à une relecture. Le jeu veut l'inverse : seule la première lecture de 18h annonce un curseur.
- **Elle change aussi la façon de lire un texte corrigé** dans ce calcul (`texte_version`, `badges.ts:19-30`).
- La règle tient donc par sa raison. Lever l'exception demanderait de démontrer que rien ne bouge. Le code montre le contraire.

## 3. Les renvois à ajouter, en fin de note

- **Cette mise en ligne (intégration 3)** :
  - l'avis de Back-end pour l'annonce (`docs/etape-6/rapports/annonce-integration3-backend.md`, parties 3 à 6) ;
  - la revue du serveur (`docs/etape-6/rapports/integration3-partie3-revue-serveur.md`) : point 1 (les gardes des écrans d'avant), constat 1 (la ligne des cercles vides), remarque e (les numéros de fabrication), note de l'orchestrateur sur le constat 2 ;
  - le présent avis.
- **Les changements de la base** : `jeu/src/base/migrations/0014-quitter.sql` à `0020-versions-des-textes.sql` ; un seul bloc : `jeu/src/base/migrations.ts` ; la ligne attendue : `jeu/src/base/installation.ts` ; la base en ligne a joué 0001 à 0013 (D-127 point 1, D-129 point 1).
- **Le mode « repli »** : D-127 point 6, D-129 point 4. Le danger en mode « roles » : `0015-departs.sql` (en-tête), `0016-score-du-defi.sql` (en-tête), `0020-versions-des-textes.sql` (en-tête) ; `jeu/src/base/roles.ts` ; `jeu/DECISIONS-TECHNIQUES.md`, 6.4. Le code 42501 dans le journal : `jeu/src/serveur/serveur.ts` (la ligne d'une demande en erreur).
- **L'ancienne version et la coupure** : `jeu/src/serveur/coupure.ts` dans `077b7c0`, en ligne depuis D-127.
- **La règle 1** : la lettre de D-119 point 2 a (la version d'avant) et 2 b (la troisième puce), mise à jour pour `077b7c0`. L'ordre de D-126 point 1 a tient. D-125 point 1 tient.
- **Les pages ouvertes et l'iPhone** : `jeu/src/serveur/routes/revelation.ts` (`connaitPhraseSansCurseur`, `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR`) ; `jeu/src/serveur/routes/entree.ts` (`PREMIERE_FABRICATION_DEFI_ARRETE`).
- **L'alerte muette** : `docs/etape-6/sortie/alerte-du-nettoyage.md` ; `jeu/src/serveur/principal.ts` (« reglages incomplets ») ; `jeu/src/serveur/alerte.ts` (« alerte sans compte ») ; D-125 point 2 ; D-126 point 8.
- **Les cercles vides effacés** : D-121 point 2 ; l'effacement couvert par l'« allez-y » de l'annonce (D-102 point 3) ; aucun chiffre de la vraie base, même un compte (D-048 ; D-120 point 2) ; `jeu/src/base/menage.ts`, `journaliser`.
- **Le moment** : D-102 point 2 (relecture d'Apple) ; D-124 point 2 (Chrome) ; D-126 point 5 e (la quatrième règle) ; D-138. Pourquoi elle joue : `jeu/src/serveur/badges.ts` (la phrase et sa mémoire), absent de `077b7c0`.

## Décisions antérieures touchées

- **D-119 point 2 a et b** (par délégation, renversable). La lettre « la version d'avant (`38fffe7`) » devient `077b7c0`. La phrase de 2 b (« la coupure ne tient plus ») est fausse pour cette version d'avant et est remplacée. Le fond tient : après un retour, il reste un geste ; jamais de 17h30 à 18h30 ; une fuite se traite par la coupure. À faire juger par Cohérence.
- **D-126 point 1** : sa phrase « La lettre de D-119 points 2 a à 2 e tient, mot pour mot » ne vaut plus pour 2 a et 2 b. L'ordre de 1 a tient.
- **D-126 point 5 e** : appliqué, pas modifié. Je lis qu'il joue par sa raison, pas par son exemple (aucun seuil ne change).
- Respectées : D-048, D-120 point 2 (aucun chiffre demandé au porteur, seulement un mot après `erreur`), D-102 point 3, D-125 point 1.

## Limites

- **Lu sur `a60aed4`, pas sur la version qui part.** La ligne des cercles vides n'y est pas encore. Son mot, sa place et le total « echeances effacees » sont à revérifier. Le « 7 » vaut si aucune migration ne s'ajoute.
- **Le lot de textes n'a pas été comparé** : il est sous `jeu/textes/`, que je n'ouvre pas. Le code de l'ancienne version réimporte son lot à chaque démarrage (`textes.ts:303-327` en ligne).
  - Si les deux lots diffèrent sur un texte pas encore ouvert, un ancien conteneur qui redémarre, ou un retour en arrière, remet son lot pour les jours à venir. Cela vaut même en « repli ».
  - Pour un texte déjà ouvert et corrigé, son import serait refusé (C30), et la base garderait le nouveau lot.
  - À vérifier par l'équipe : si `jeu/textes/` change entre `077b7c0` et la version qui part, la règle 1 doit le dire.
- **Le Pas de Côté, nouveau lui aussi.** D'après un commentaire (`badges.ts:33-35`), le planificateur recalcule Le Pas de Côté des quatre dernières révélations. Le jour de la mise en ligne, il pourrait donc en écrire pour des révélations lues sous l'ancienne version, qui ne l'annonçait pas. Une relecture ce soir-là pourrait aussi en montrer un absent à 18h. Cela vaut n'importe quel jour, pas seulement le dimanche. Je l'ai lu dans le commentaire, pas suivi dans le code. À Game design.
- **Un retour en arrière du dimanche 18h au lundi 18h** ferait disparaître la phrase de la semaine des relectures. La quatrième règle ne le couvre pas. À trancher par l'équipe : acceptable en urgence, je pense.
- **Le signe en mode « roles »** (le jeu ne répond plus) vient du commentaire de 0020 et de la liste des droits. Je ne l'ai pas joué.
- **Non vérifiés chez Scalingo** : les 25 secondes de chevauchement (une seule observation, D-129) ; le maintien de l'ancienne version quand la nouvelle ne démarre pas ; le filtre PowerShell avec `42501`.
- **« Me déconnecter » sur les pages ouvertes** : je m'appuie sur le journal des décisions, pas sur le code.
- **Socle lu en partie.** Je n'ai lu `docs/decisions.md` qu'en partie (D-119 point 2, D-126 points 1 et 5 e, D-127 à D-139). Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`.
- **À essayer avec de vraies personnes** :
  - un onglet Chrome ouvert pendant la mise en ligne, puis utilisé sans le recharger ;
  - l'application iPhone installée chez les testeurs, un dimanche où le portrait est encore flou : la révélation doit finir sans la phrase, sans se figer.
