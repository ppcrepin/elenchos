## Rapport 2-8 et corrections de Game design : le message de 18h branché sur le jeu

*Back-end, avec la casquette Game design, 20 décembre 2026. Rien n'est relu : Cohérence, puis le Vérificateur restent à passer. Je n'ai rien commité. Un commit de l'orchestrateur (80ac426) a déjà pris un état intermédiaire de `routes/cercles.ts`. Je n'ai lu aucun texte du lot.*

**État.** Les sept corrections de Game design (`etape2-lectures-gd.md`, points 1 à 7) sont faites, ainsi que le travail 2-8. Le point 5 (Le Fidèle à Rejoindre) attend deux lignes de 2-3 (voir plus bas). Les tests de mes fichiers passent tous. **Quatre tests de 2-3 échouent à cause de la correction 1** : ils attendent encore l'annonce du troisième membre. Je n'y ai pas touché, comme le brief le demande ; la correction à leur apporter est donnée plus bas.

### Ce qui est fait, fichier par fichier

**Point 1 et point 2 · l'annonce d'arrivée** (`src/serveur/routes/cercles.ts`, travail 2-4)
- **Qui reçoit l'annonce.** `noter` n'annonce plus que le deuxième membre, c'est-à-dire une arrivée après laquelle le cercle compte encore moins de trois membres. Le troisième lance le cercle : pas de message, pas d'annonce, et le score de son défi s'efface aussitôt, comme pour les suivants. `annonces` garde le même filtre en garde-fou.
- **La phrase à l'écran.** `texteAnnonce` donne à 2 ou 3 réponses trouvées « Marie a trouvé 2 de tes 3 réponses. ». À 1, « Tu as réussi à surprendre Marie deux fois. » ; à 0, « … trois fois. ». « À ton tour de deviner Marie. » suit si le miroir est dû. Le choix entre les deux formes vient du moteur (`bilanDefi`), comme pour le bilan du miroir. Le message envoyé, sans le score, ne change pas.
- **L'en-tête du fichier** décrit maintenant ces deux lectures.

**Point 3 · la réponse en retard rejuge les manches ouvertes**
- `src/serveur/routes/deviner.ts` (travail 2-5) exporte `rejugerApresUnRetard(c, cle, joueur, texte, maintenant)`.
  - **Quelles manches.** Celles du jour, sur ce texte, dans les cercles de l'auteur de la réponse, validées ou non. Sa propre manche n'en fait pas partie : on ne se désigne pas soi-même.
  - **Le calcul.** Pour chaque manche, le moteur rejuge les cartes avec toutes les réponses du cercle, retard compris (`revelerManche`, la lecture même de `verdictsDe`). Seuls les verdicts qui changent sont réécrits. Les comptes de la semaine (`compte_semaine`) et du texte (`compte_texte_cercle`) suivent par différence (`ajouterLaDifference`), comme après un geste.
  - **Ce qui n'est pas gardé.** Le hasard de la manche n'est pas en base : il n'y a rien d'autre à refaire.
  - **Les verrous.** Les manches sont verrouillées dans un ordre fixe, comme pour un geste. Un geste de Deviner qui arrive en même temps attend, puis relit les verdicts rejugés.
- `src/serveur/routes/repondre.ts` (travail 2-6) appelle cette fonction dans la transaction d'une réponse acceptée en retard, juste après l'écriture de la réponse.
- **Le cloisonnement.** Tout se fait au nom de l'auteur de la réponse, dans ses seuls cercles. La base laisse déjà tout membre d'un cercle lire et écrire les manches, les cartes et les comptes de ce cercle (migration 0002), comme pour `avantDepart`. Aucun droit nouveau n'est ajouté. Rien de ce qui est rejugé ne revient dans la réponse envoyée à son auteur.

**Point 4 et travail 2-8 · une seule règle pour ce qui attend à 18h**
- `src/serveur/attente.ts` (nouveau, travail 2-8) porte la règle unique :
  - `ceQuiSeRevele` (déplacé depuis `repondre.ts`, qui le réexporte) : les cartes et le vote ;
  - `ceQuiAttend` : `ceQuiSeRevele`, plus `titresCeSoir` (2-7) ;
  - `seRevele` et `compteARebours` ;
  - `veilleDe18h(jour)` : le dernier instant du jour de jeu, 17:59:59,999 ;
  - `creerCeQuiAttend` : la lecture faite pour le planificateur.
- **Ce qui attend**, tous cercles confondus, au 18h qui clôt le jour de jeu d :
  - **des cartes** : une manche du jour d qui a au moins une carte dont la réponse existe encore ;
  - **le vote** : sa réponse au texte du jour d − 1, s'il est encore dans un cercle ;
  - **les titres** : le dimanche, un titre qui a un titulaire dans un de ses cercles.

  Les deux précisions (une réponse qui existe encore ; encore dans un cercle) alignent la règle sur ce que la révélation (2-7) montre vraiment.
- **Le compte à rebours.** `repondre.ts`, partie `enAttendant`, lit `ceQuiAttend`, titres du dimanche compris. Avant cette correction, `titresCeSoir` y valait `false` en dur.
- **Le message de 18h.**
  - `src/serveur/principal.ts` branche `creerCeQuiAttend` sur le planificateur, à la place de `rienNAttendEncore`. La lecture se fait en lecture seule, au nom du joueur de l'abonnement, sous le module du jeu, telle qu'elle était à 17:59:59,999.
  - Dans `src/serveur/planificateur.ts`, seuls les commentaires changent. `rienNAttendEncore` reste : c'est la forme envoyée si la lecture échoue, et la valeur par défaut quand il n'y a pas de base.
- **La révélation** (2-7) n'est pas modifiée. Elle applique les mêmes conditions (E1) aux mêmes faits, lus après 18h. Un test vérifie, joueur par joueur, que les trois disent la même chose :
  - `rien_a_reveler` exactement quand rien n'attendait ;
  - les cartes ;
  - le vote ;
  - les titres.

**Point 5 · Le Fidèle à l'entrée dans un cercle**
- `repondre.ts` exporte `compterLaReponseDejaDonnee(c, membre, maintenant)`.
  - **Le cas visé** : un joueur qui a déjà répondu au texte encore ouvert, puis entre dans un cercle avant sa fermeture. Sa réponse compte alors aussi pour Le Fidèle de ce cercle : `textes_repondus` vaut 1 pour la semaine du texte.
  - **Les cas où rien ne se compte** : pas de réponse, ou une entrée après 18h, puisque le texte ouvert est alors le suivant.
  - **Rejouée**, elle ne compte pas deux fois : la place est neuve.
- `cercles.ts` l'appelle à la création d'un cercle (`POST /api/cercle`). C'est une extension, à faire relire (lecture 1 plus bas).
- **Rejoindre (2-3) : comment l'appeler.** Voir « Ce que les travaux suivants doivent savoir ».

**Point 6 · l'envoi du défi renvoyé tout seul** (`public/ecrans/entree.js`, travail 2-2)
- Un envoi sans réponse du serveur garde son choix figé : on ne peut plus changer ni le pari, ni la raison du créateur.
- Il est renvoyé une fois, tel quel, au retour du réseau ou au bout de 15 secondes (N18), comme sur Répondre et Deviner.
- Pendant l'attente, « Voir sa réponse », ou « Valider » pour le créateur, ne se touche pas. Si le renvoi échoue, le bouton se touche de nouveau.
- Le serveur ne compte toujours qu'une fois.

**Point 7 · « Ce lien a déjà servi »** (`public/textes/entree.js`, `public/ecrans/entree.js`, travail 2-2)
- `deja_servi` avec son invitant prend l'écran `lien_servi`, avec les mots validés de la maquette 5.14 :
  - « Ce lien a déjà servi » ;
  - « Chaque invitation ne sert qu'une fois. Demande à {pseudo} de t'en envoyer une nouvelle. » ;
  - « Tu as déjà un compte ? Connecte-toi pour retrouver ton cercle. », puis « Me connecter ».
- N13 (« Ce lien ne marche plus ») reste pour `expire`, et pour un lien de créateur échu ou déjà servi.

**Tests**
- `jeu/tests/socle/attente.test.ts` (nouveau) : 6 tests, sur une base d'essai, avec un lot inventé et le vrai serveur HTTP.
  - **La réponse en retard d'Inès** à 18h04 fait d'un faux un jumeau :
    - dans la manche validée de Marie, et dans celle de Paul, qui ne l'est pas ;
    - la carte de Marie posée sur Inès, d'une autre réponse, reste fausse : jamais l'inverse ;
    - les écarts de comptes sont exacts. Les comptes égalent les verdicts écrits. Un geste fait ensuite repart des verdicts rejugés ;
    - un autre cercle n'est pas touché ;
    - la révélation de 18h montre le jumeau.
  - **Le mardi et le dimanche à 18h** : chaque forme de E1 (les six textes), pour 13 joueurs.
    - Un message par soir et par abonnement, pris dans la liste fermée (P-05).
    - La révélation dit, pour chacun, ce qui attendait à 17:59:59,999.
  - **Les titres seuls** donnent « Révélation dans … ». Ailleurs, le compte à rebours dit « Nouveau texte dans … ».
  - **Deviner ouvert à 17h** change ce qui attend.
  - **Lire ce qui attend** ne fige aucun titre.
  - **Le Fidèle à l'entrée** :
    - à la création d'un cercle ;
    - à une entrée comme Rejoindre, compté une fois ;
    - rien sans réponse, rien après 18h.
  - **Le journal** ne reçoit aucune valeur de joueur.
  - J'ai retiré chaque correction à tour de rôle : les tests correspondants échouent.
- `jeu/tests/socle/cercles.test.ts` (2-4), repris :
  - le troisième membre : ni annonce ni message, score effacé ;
  - la phrase des surprises à 1, sur un nouveau cas, qui reprend aussi le message coupé et « vu » d'un seul cercle ;
  - à 0, sur le cas d'Inès ;
  - un test sans base de `texteAnnonce`.
- `jeu/tests/navigateur/entree.test.ts` (2-2), repris :
  - le renvoi automatique, choix figé, au retour du réseau ;
  - le cas 5.14, avec son invitant ;
  - N13 ne dit jamais « déjà servi ».

### Fichiers communs touchés, au plus petit
- **`src/serveur/principal.ts`** : l'import, et le branchement de `creerCeQuiAttend` (quatre lignes).
- **Non touchés** : `contrat.ts`, `journal.ts`, `routes.ts`, `carte.ts`, `roles.ts`, `CONTRAT.md`.
- **Aucune migration.**
- **Fichiers de travaux finis**, comme le brief le demande :
  - `cercles.ts`, `deviner.ts`, `repondre.ts` ;
  - `ecrans/entree.js`, `textes/entree.js` ;
  - les deux fichiers de tests ci-dessus.
- **Une écriture en parallèle.** 2-10 écrit en ce moment dans `planificateur.ts` (`demonstration`). Nos ajouts ne se recouvrent pas.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK. Il décrit le lot provisoire de Contenu (« sans effet sur le contrôle du code »).
- **Mes fichiers** : `attente.test.ts` 6 sur 6 ; `cercles.test.ts` 19 sur 19 ; `navigateur/entree.test.ts` 18 sur 18.
- **`IGNORER_HORAIRES=oui npm test`**, dernière passe : **672 sur 677, 5 échecs** (108 suites). Avant mon travail : 668 sur 668.
  - **4 échecs viennent de ma correction 1**, dans `tests/socle/compte.test.ts` (2-3), deux tests joués dans deux modes :
    - « Apple : l'invité devient un compte… son arrivée s'annonce à Thomas » (ligne 272) ;
    - « Rejoindre, pour un joueur inscrit… » (ligne 593).

    Tous deux attendent l'annonce d'un troisième membre. La correction est donnée plus bas, pour 2-3.
  - **1 échec vient du travail 2-9, en cours** : `serveur-http.test.ts`, « sans session : l'état « dehors », dans la liste fermée d'`Etat` ». Il vient du nouveau champ `Etat.finDuTest`.
  - **Une passe plus tôt** montrait trois échecs de plus, venus d'états intermédiaires d'autres travaux. Ils sont tombés depuis :
    - « le journal connaît chaque route » (54 routes au lieu de 51, 2-9) ;
    - un second test d'`Etat` ;
    - `lectures.test.ts`, qui passe aussi rejoué seul (3 sur 3).
- La passe WebKit n'a pas tourné : elle demande macOS.

### Les `A_ECRIRE` restants
- Aucun ajouté.
- **Mots pris aux lectures de Game design**, en attente de ratification (arbitrage B) : « Tu as réussi à surprendre {pseudo} deux fois / trois fois. ».
- **Mots repris de la maquette validée 5.14**, dont la petite ligne « Tu as déjà un compte ? Connecte-toi pour retrouver ton cercle. » (lecture 3 plus bas).

### Lectures tranchées en construisant, à faire relire
1. **Le Fidèle à la création d'un cercle.** *Game design.*
   - La correction 5 vise Rejoindre. Je l'applique aussi à `POST /api/cercle` : un joueur qui a répondu le matin, puis crée un cercle avant 18h, y est membre à la fermeture.
   - C'est la même règle (règle 12, lecture 12 de 2-6) : sans cela, il ne pourrait jamais avoir les sept textes de sa première semaine dans ce cercle.
   - *Décision touchée : non.*
2. **Le message lit ce qui attendait à 17:59:59,999** (`veilleDe18h`).
   - Rien n'est préparé d'avance ni écrit : la lecture porte sur ce que les gestes ont noté (manche et cartes, réponse, comptes de la semaine), avec le calcul des titres du dimanche, sur dix membres au plus.
   - C'est l'esprit de D-043 et de CONTRAT 2.13, sans table nouvelle. *À confirmer par Back-end* : le calcul des titres sur les comptes tenus jusque-là est-il bien « une lecture » ?
   - **Où la révélation peut différer du message** : quand les faits bougent après 18h00. C'est le cas d'une réponse en retard au texte du dimanche, qui peut faire un Fidèle de plus jusqu'à 18h10, ou d'un départ. La règle reste la même.
3. **5.14 garde sa petite ligne validée**, et non celle de N13 (« Tu as déjà un compte ? » seule). *UX à confirmer.*
4. **Le renvoi automatique du défi.** Si un autre geste occupe l'écran à ce moment-là, le renvoi n'a pas lieu, et le bouton redevient touchable. Il n'y a jamais de boucle de renvois.
5. **Le rejugement ne touche que les manches des cercles de l'auteur, sans la sienne.** Seul un membre de ses cercles peut le désigner, et une réponse en retard n'est jamais servie (règle 6). C'est le seul cas où un verdict peut changer, d'un faux vers un jumeau.
6. **Le message pendant une pause (D-029).** Le planificateur ne lit jamais la pause : le message continue. La pause elle-même vient avec 2-13. Rien à tester de plus ici.

### Ce que les travaux suivants doivent savoir
- **2-3 (le compte), deux lignes à ajouter.** Dans `routes/compte.ts`, juste après chaque `insererPlace(…)` (`crochets.entrer`, vers la ligne 168, et `POST /api/rejoindre`, vers la ligne 342), dans la même transaction :
  - `await compterLaReponseDejaDonnee(c, place.membre, ctx.maintenant);`
  - avec l'import `import { compterLaReponseDejaDonnee } from './repondre.ts';`.

  Dans `entrer`, la fusion peut avoir donné au compte une réponse au texte du jour : l'appel y sert aussi. La fonction est sans effet sans réponse, et ne compte jamais deux fois.
- **2-3, ses tests à reprendre** (correction 1). Dans `tests/socle/compte.test.ts` :
  - ligne 272 : le cercle avait deux membres, Marie est la troisième. Thomas n'a plus d'annonce (`t.annonces` vaut `[]`), et le score de Marie s'efface (`score_entree` vide) ;
  - ligne 593 : de même, Inès est la troisième d'« Autre-C3 ». Hugo n'a pas d'annonce pour ce cercle.
- **2-12** : rejouer de bout en bout un soir avec le planificateur et la vraie lecture (`principal.ts`), et une réponse en retard pendant une manche validée.
- **2-13** : quand `journee_cercle` sera écrit à 18h, `titresCeSoir` le lira déjà (2-7). Rien à changer dans `attente.ts`.
- **Le gardien du contrat (2-0)**, dans `CONTRAT.md` :
  - 2.7 : « une entrée d'invité après laquelle le cercle a encore moins de trois membres (le deuxième) ; le troisième lance le cercle, sans message », et la phrase des surprises à 0 ou 1 ;
  - 2.2 et partie 11 : `deja_servi` (avec invitant) prend les mots de 5.14, `expire` ceux de N13 ;
  - 2.13 : « ce qui attend » est lu à 18h tel qu'au dernier instant du jour de jeu (`attente.ts`), et l'étape 1 est remplacée ;
  - partie 3 : une réponse en retard fait rejuger les manches ouvertes sur son texte.
- **`regles.md`, règle 6** : une ligne de plus, « une réponse en retard peut faire un jumeau ; les manches déjà ouvertes sont rejugées ».

### Décisions antérieures touchées
- **Aucune nouvelle.** Le travail applique les arbitrages de l'équipe B et D (`etape2-lectures-gd.md`), qui restent à ratifier.
  - B : la phrase des surprises, qui touche le gabarit de D-011 et la maquette 1.10.
  - D : N13 pour le lien échu, qui touche la maquette 5.14.
- **Il applique aussi** E1, D-024, D-029, D-043, et la lettre de `produit.md` §5 pour l'annonce limitée au deuxième membre (pour information au porteur).
- **La règle 12** n'est pas modifiée (lecture C, déjà dans le moteur).

### Limites et doutes
- **Le rejugement écrit dans les manches d'autres joueurs** depuis la transaction de celui qui répond. La base le permet, au niveau du cercle. *À relire par Back-end et Juridique* (comme l'accroche des départs).
- **À 18h, une lecture par abonnement** sur le module du jeu (4 connexions), huit en parallèle, et le calcul des titres le dimanche. Avec une trentaine de joueurs, c'est négligeable. À mesurer si le nombre de joueurs grandit.
- **Les échecs de 2-3** restent tant que 2-3 n'a pas repris ses deux tests.
- **À observer avec de vraies personnes** :
  - « Tu as réussi à surprendre Marie trois fois » se lit-il comme un jeu, ou comme l'échec de Marie ?
  - un créateur dont le troisième membre arrive sans notification revient-il le jour même ?
  - le renvoi automatique du défi suffit-il dans le métro ?
