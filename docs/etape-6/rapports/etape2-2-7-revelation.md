## Rapport 2-7 : la révélation de 18h et les titres du dimanche

*Back-end, Front-end et Game design, 20 décembre 2026. Rien n'est relu : Cohérence puis le Vérificateur restent à passer. Je n'ai rien commité ; des commits « travaux en cours » de l'orchestrateur ont déjà pris des états intermédiaires de mes fichiers (b0a0dee, 2b8b1d6, ff81c1d).*

**État.** Le travail 2-7 est construit : le serveur, les écrans, les tests. Le moteur des règles n'est pas réécrit : le serveur branche `redistribuer`, `avisDuCercle` et `titresDuDimanche` sur la base. Avec la ligne de la révélation, `GET /api/aujourdhui` est enfin montée : la journée entière (Deviner, Répondre, En attendant, la révélation) répond de bout en bout.

**Un incident à connaître.** Pendant une expérience, une ligne provisoire de mon fichier (`revoir: async () => null`) a été prise dans le commit ff81c1d (« travail 2-5 »). Elle montait Aujourd'hui avant l'heure et faisait échouer deux tests communs. Le fichier a été remis en ordre aussitôt, puis remplacé par le vrai travail ; l'état actuel est cohérent.

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/revelation.ts`**
  - **Les routes** :
    - `GET /api/revelation` : la révélation du joueur, du 18h au 18h suivant ;
    - `POST /api/revelation/etape` : la dernière étape vue, ou « fin » ;
    - `POST /api/fiche` : la fiche d'un texte, avant et après 18h.
  - **Les parties fournies** :
    - `aOuvrir`, pour `GET /api/etat` : une révélation attend et n'a pas encore été vue ;
    - `revoir`, pour Aujourd'hui : « Finir la révélation › » ou « Revoir la révélation › » ;
    - `vu`, pour `POST /api/vu` : l'objet `revelation`, et les compteurs `revelation_ouverte` et `revelation_ouverte_le_soir`, comptés une fois, au jour de la révélation.
  - **Les étapes**, dans l'ordre de D-011 et de la règle 10 :
    1. les attributions, cercle par cercle, dans l'ordre d'entrée. Chaque carte donne :
       - le pari et son « pourquoi » ;
       - l'auteur après la redistribution de R4 ;
       - le verdict tel que Deviner l'a écrit ;
       - « Sa raison » (R5) ;
       - sur la dernière carte du cercle, les points du jour et de la semaine ;
    2. le vote daté (E4), avec l'avis de chaque cercle dès trois réponses, jamais additionnés (D-025, D-065 point 4) ;
    3. les auteurs (E5) ;
    4. le dimanche, Le Devin, Le Mystère et Le Fidèle de chaque cercle, puis la surprise de la semaine ; un titre sans titulaire n'a pas d'étape (R6).
  - **La carte d'un membre parti après 18h** : son pari vaut `parti` (D-067). Le verdict et le point restent ; le jumeau devenu « juste » vient de la base.
  - **Les titres du dimanche** : calculés à la lecture, puis figés une fois à partir de 18h10. Deux lectures simultanées n'écrivent qu'une fois, grâce au verrou de `journee_cercle.titres_calcules`.
  - **`figerLesTitresEnAttente`** : pour le planificateur, chaque jour avant le ménage. Elle fige les titres du dernier dimanche dans les cercles où personne n'a ouvert la révélation.
  - **`titresCeSoir`** : la même règle, avant 18h, pour le compte à rebours (2-6) et le message de 18h (2-8). Ainsi le compte à rebours, le message et `rien_a_reveler` ne peuvent pas se contredire (lecture de Game design, `etape2-lectures-gd.md`, point 4).
  - **Fonctions pures, exportées et testées** : `jourRevele`, `titresFigeables`, `dernierDimanche`, `repriseDans`, `ligneErratum`, `tirageDuServeur`.
- **`jeu/public/ecrans/revelation.js`**
  - **Les écrans** : 2.7a à 2.7f, 3.3a à 3.3d et 5.4. Les étapes 3.2 et 3.3e sont dessinées aussi : le contrat les porte, et le serveur les servira à l'étape 3.
  - **L'ouverture** : à la première ouverture après 18h, elle se fait d'elle-même, à la reprise (E3) ; « vu » est envoyé, et chaque étape montrée est signalée, puis « fin ».
  - **La carte** s'ouvre fermée et se retourne d'un toucher sur le rond « ? » (E10). L'animation de `style.css` se coupe quand l'iPhone réduit les animations. « Suivant », sur une carte fermée, la retourne d'abord : on ne passe jamais une carte sans l'avoir vue. Le focus va ensuite à « C'était … », pour que VoiceOver le lise.
  - **L'avis du cercle** suit `mots-etape2.md`, partie 15 : cinq rangées d'une seule teinte, sans aucun chiffre, la longueur proportionnelle à la part. Le milieu est en gras, avec « le milieu » écrit au bout. VoiceOver lit la phrase d'UX.
  - **La palette du soir** est posée en entrant et ôtée dès qu'un autre écran remplace la révélation, mais jamais si quelqu'un d'autre l'a posée (le harnais).
  - **Les gestes** :
    - la croix et « Jouer » ramènent à Aujourd'hui, l'état relu ;
    - « Le texte et ses sources » et « Voir le texte » ouvrent la fiche, et « ← Retour » ramène à la révélation ;
    - le lien du scrutin s'ouvre hors de l'application (`<a>`, `noopener noreferrer`).
  - **Exportés pour les autres écrans** : `ligneRevelation(sorte, g)`, `ouvrirRevelation(g, sorte)`, `ouvrirFiche(g, texte)`, `revelationPrendLaMain()`, `avisLu(avis)`.
- **`jeu/public/textes/revelation.js`**
  - Ajoutés : les mots du graphique (« le milieu », et la phrase lue par VoiceOver : `mots-etape2.md`, partie 15, proposés par UX, pas encore relus) et `titres.surpriseDuCercle`.
  - Retiré : le mot `parti` (`A_ECRIRE`). D-067 fixe déjà ce qui s'affiche : le verdict, puis « C'était {pseudo}. ».
- **Tests** :
  - `jeu/tests/socle/revelation.test.ts` : 16 tests sur une base d'essai, par le vrai serveur HTTP (toutes les routes du jeu) ;
  - `jeu/tests/socle/revelation-sans-base.test.ts` : 4 tests ;
  - `jeu/tests/navigateur/revelation.test.ts` : 11 tests dans Chromium.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/serveur/planificateur.ts` (2-8) : une dépendance facultative, `titresEnAttente`, appelée juste avant le ménage. Son échec est noté au journal sans rien de personnel, et le ménage passe quand même. Absente, rien ne change : les tests du planificateur passent tels quels.
- `src/serveur/principal.ts` : le branchement de `figerLesTitresEnAttente` sur le planificateur (cinq lignes).
- `public/ecrans.js` (2-0) : deux lignes. La révélation rouverte, ou une fiche, tient l'écran du jeu (`revelationPrendLaMain`).
- `public/ecrans/aujourdhui.js` (2-0) : la ligne « Finir / Revoir la révélation › » se pose ici, en haut des trois étapes (`deviner`, `repondre`, `en_attendant`), et non sur leurs écrans de passage. **2-6 n'a donc plus à la poser dans `repondre.js`.**
- `public/style.css` (2-0) : le bloc de l'avis du cercle (huit lignes).
- `tests/socle/aides.ts` (2-0) : les six textes de `contenuPublic` reçoivent un contenu complet, pris au lot inventé (titre inchangé, « Texte T04 »). Sans cela, Aujourd'hui, désormais montée, ne pouvait pas lire ces textes.
- `tests/socle/lectures.test.ts` : son serveur reçoit la clé des réponses du monde inventé, puisque les lectures ouvrent maintenant les réponses des proches.
- `tests/socle/serveur-http.test.ts` : `GET /api/aujourdhui` et `POST /api/fiche`, désormais montées, sont remplacées dans la liste des routes « pas encore construites » par `GET /api/moi` et `POST /api/cercle/titres` (étape 3).
- Non touchés : `contrat.ts`, `journal.ts`, `routes.ts`, `carte.ts`, `roles.ts`. **Aucune migration** : `journee_cercle`, `titre`, `vu` et `reprise_revelation` suffisaient. Le prochain numéro reste celui qui suit le dernier de `src/base/migrations/` (0008 est pris par 2-3).

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : **ÉCHEC, pour d'autres fichiers que les miens** : deux fichiers de `jeu/textes/a-ne-pas-ouvrir/…/annotation/doutes.md` (« outil de mesure extérieur » ; travail de Contenu, que je n'ai pas ouvert). Aucun constat sur mes fichiers. (Une passe plus tôt signalait aussi trois adresses de `tests/socle/compte.test.ts`, de 2-3, corrigées depuis.)
- `IGNORER_HORAIRES=oui npm test` (avec `BASE_DE_TEST_URL`), dernière passe : **668 sur 668, 0 échec** (107 suites ; d'autres travaux ont ajouté des tests pendant le mien).
  - Une passe plus tôt avait montré un échec dans `tests/socle/repondre.test.ts` (2-6, « la durée de la raison ») ; rejoué seul, puis dans la passe complète suivante, il passe. Je ne l'ai pas corrigé.
- Mes fichiers : **16 sur 16** (socle), **4 sur 4** (sans base), **11 sur 11** (Chromium, aux tailles iPhone 15 et iPhone SE, en clair, en sombre et en palette du soir).
- **Ce que prouvent les tests sur la base** :
  - **les journées J1 à J7 de `regles.md`**, vues à 18h par le serveur : les cartes de Marie avec les verdicts des tableaux, « C'était … » après la redistribution (J3), le jumeau (J2), « Sa raison » (J2, J4, J5, J6), les points du jour et de la semaine ;
  - **l'avis de chaque cercle**, sur les mêmes journées : adopté, rejeté, partagé à nombre pair, « Amis » sous le seuil puis au seuil de trois, la réponse en retard d'Inès comptée (J6) ;
  - **la manche jamais ouverte** de Hugo : sa révélation commence au vote (J6) ;
  - **les titres du dimanche** (J7) : Le Devin départagé par les raisons, Le Mystère et la surprise par les erreurs, Le Fidèle à trois titulaires, « Amis » avec son seul Devin. Ils sont calculés sans être écrits à 18h09:59, figés à 18h10:00, une fois, malgré deux lectures en même temps, puis relus dans Le Cercle (2-4) ;
  - **rien avant 18h** : 17:59:59 contre 18:00:00 ; la fiche avant 18h ne porte ni vote, ni auteur, ni lien ; les réponses d'un proche, inversées au texte du jour, ne changent rien à ce que reçoit Marie, à l'octet près ;
  - **« vu » et la reprise** : « vu » compté une fois, et « le soir même » jusqu'à minuit seulement ; la reprise et « Finir » / « Revoir » ;
  - **la ligne rouge** : un membre d'un autre cercle ne reçoit rien (route par route, traceur compris), et le cas de Hugo de CONTRAT partie 3 (une arrivée après la fermeture ne change pas l'avis) ;
  - **les départs** : un départ à 17h, dont le traceur est absent de toutes les révélations de 18h et dont la carte où il était posé devient passée ; un départ après 18h (D-067 : le point reste, le pari ne se montre plus) ; un retour, qui entre comme un nouveau membre ; un titulaire du Fidèle parti, qui n'a plus d'étape ;
  - **le planificateur** fige les titres, à 4h le lundi, d'un cercle où personne n'a ouvert la révélation ;
  - **la fiche** : texte à venir, de réserve ou inconnu, texte d'entrée, ligne d'erratum ;
  - les lectures ne changent rien, et le journal ne reçoit aucune valeur de joueur.
- La passe WebKit n'a pas tourné : elle demande macOS.
- Les captures prises pour juger le rendu sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/2-7/captures/`.

### Les `A_ECRIRE` restants
- `revelation.retourner` : le nom que VoiceOver lit pour le rond « ? » qu'on touche pour retourner la carte.
- `revelation.badge.pasDeCote` : la ligne de 3.2 pour Le Pas de Côté (étape 3 ; le serveur ne sert pas encore de badge).
- J'utilise `commun.boutons.fermer` (2-0) pour la croix.
- Mots ajoutés, pris de `mots-etape2.md` partie 15 (proposés par UX, pas encore relus) : « le milieu », et la phrase lue par VoiceOver (« Au milieu : … », « Le plus souvent : … ; puis … », « …, à égalité », « Aucune réponse : … »).
- Mot composé de mots validés, à confirmer par UX : « La surprise de la semaine · {nom} ». La maquette 3.3d n'a pas de nom de cercle, mais à plusieurs cercles, « le cercle » serait ambigu.
- Phrase du serveur, prise à E6 : le jour d'un texte d'entrée sur sa fiche, « Pour commencer · {date} », la date étant celle du premier accord du joueur (la base ne garde pas la date d'une réponse).

### Lectures tranchées en construisant, à faire relire
1. **« Un texte se répond, se devine et se révèle entre les mêmes personnes »** (CONTRAT, partie 3), appliqué à ce que montre la révélation. *Game design.*
   - L'avis d'un cercle se montre à qui en était membre à la fermeture du texte, ou y a deviné ce texte (le nouveau venu de D-039).
   - Les titres d'un cercle se montrent à qui en était membre à 18h le dimanche.
   - Sans cela, un joueur qui crée son compte le lundi matin tomberait, avant sa première manche, sur les titres d'une semaine qu'il n'a pas jouée.
2. **Le vote et les auteurs tombent si le joueur avait des cartes, ou avait répondu au texte** (E1). Sans l'un ni l'autre, pas de vote. Un dimanche où seuls les titres tombent, `Revelation.texte` vaut null, et la fin n'offre pas « Le texte et ses sources ».
3. **Les titres se figent à partir de 18h10, et non 18h**, à la première lecture. *Game design.*
   - Une réponse en retard au texte du dimanche, jusqu'à 18h10, compte pour Le Fidèle (règles 6 et 12).
   - De 18h à 18h10, ils se calculent de la même façon, sans être écrits : seul Le Fidèle peut encore y gagner un titulaire.
   - Écart avec la lettre de CONTRAT partie 3 (« à la première lecture après 18h »), à reporter par le gardien.
4. **Le Fidèle** se lit dans `compte_semaine.textes_repondus` (sept), tenu par 2-6 à chaque réponse. La condition du moteur (arrivé au plus tard pendant le jour de jeu du lundi) reste. Elle donne déjà ce que demande la lecture C de Game design (`etape2-lectures-gd.md`).
5. **« Éveillé » le dimanche** : la ligne de `journee_cercle` si elle existe, sinon trois membres arrivés avant la fermeture du texte du samedi, comme Deviner. En figeant les titres, j'écris cette valeur dans la ligne, s'il n'y en avait pas. 2-13 devra écrire l'éveil à 18h ; il l'emportera.
6. **Les verdicts sont ceux que Deviner a écrits au geste**, jamais rejugés à la révélation : la base les a déjà ajustés au départ d'un membre (D-067). La correction 3 de Game design (rejuger les manches quand une réponse en retard arrive) revient à 2-6 et 2-5 ; je ne l'ai pas faite ici.
7. **Les points du jour** se comptent sur les cartes encore là ; ceux de la semaine viennent de `compte_semaine.points`. Si l'auteur d'une carte révélée part après 18h, sa carte part avec lui (règle 4) : le point du jour disparaît de l'écran, celui de la semaine reste.
8. **L'identifiant d'une étape dit sa place** (`a-{cercle}-{rang}`, `vote`, `auteurs`, `t-{cercle}-{titre}`, `s-{cercle}`). Une étape disparue se remplace par la suivante, ou par la dernière s'il n'y en a plus après.
   - « fin » vaut une reprise depuis le début (« Revoir ») ; la ligne dit « Revoir » après « fin », « Finir » sinon.
   - Une étape d'un cercle qui n'est pas le sien n'est pas gardée.
9. **La fiche** :
   - **les textes qui se lisent** : un texte du calendrier se lit dès son ouverture, même si le joueur n'était pas encore membre. Un texte d'entrée ne se lit qu'avec sa réponse : il a été révélé à l'entrée. Un texte de réserve ou à venir répond `pas_encore_revele` ; un identifiant inconnu, `introuvable` ;
   - **l'erratum** suit les mots de CONTRAT partie 11 : « Corrigé le 12 novembre : … ». Une erreur d'étiquette ne se montre pas ;
   - **le lien « Sources : extraits des débats »** de la maquette 5.4 n'est pas dessiné : `Fiche` n'a pas de champ pour lui. Il faudrait l'ajouter au contrat, puisque le lot porte une adresse par raison, ou bien l'abandonner. À trancher par UX avec le gardien.
10. **Figer les titres sans lecteur**. Le ménage lit quels cercles attendent ; chaque cercle se fige ensuite sous le module du jeu, au nom d'un de ses membres, exactement comme à sa première lecture. Rien d'un autre cercle n'est lu ni écrit, et aucun droit nouveau n'est demandé. *À relire par Back-end et Juridique.*
11. **Les écrans** (Front-end, à relire par UX) :
    - la mise en page de chaque verdict suit les maquettes, et regles.md J2 pour le jumeau ;
    - la carte d'un parti se lit comme 2.7a, sans pari ;
    - « Suivant » sur une carte fermée la retourne d'abord ;
    - la fiche s'affiche hors de la palette du soir ;
    - dans la phrase lue du graphique, des positions à égalité se lisent dans l'ordre de la liste de Répondre (l'exemple d'UX ne disait pas l'ordre) ;
    - sans révélation (`rien_a_reveler`), l'écran montre la fin seule, et « Jouer » relit l'état, sans jamais redemander de lui-même.

### Ce que les travaux suivants doivent savoir
- **2-6** :
  - la ligne de la révélation est posée par `ecrans/aujourdhui.js` : ne pas la reposer dans `repondre.js` ;
  - le compte à rebours a sa règle des titres : `titresCeSoir(c, tirageDuServeur(d.config.secretSession), joueur, maintenant)` (correction 4 de Game design) ;
  - « Continuer », après un refus ou une réponse en retard, relit l'état : la révélation s'ouvre alors d'elle-même.
- **2-8** : `ceQuiAttend` prend `titresCeSoir` pour « Ce soir, aussi : les titres de la semaine. ». Le planificateur appelle déjà `titresEnAttente` avant le ménage : garder cet appel en le reprenant.
- **2-5 / 2-6** : le rejugement d'une réponse en retard (correction 3 de Game design) doit écrire les verdicts que la révélation lira : elle ne les rejuge pas.
- **2-4** : la surprise de la semaine, dans Le Cercle, peut mener à sa fiche par `ouvrirFiche(g, surpriseSemaine.id)` (`ecrans/revelation.js`).
- **2-12 et l'étape 3** :
  - les badges rares (Le Sans-Faute avant les titres, Le Pas de Côté après les auteurs) et la phrase de la semaine (3.3e) s'ajoutent dans `calculer`. Les écrans sont prêts, ainsi que leurs identifiants à ajouter à `placeDe` ;
  - Le Sans-Faute est déjà calculé par le moteur avec les titres, mais il n'est pas écrit ;
  - 2-13 écrit `journee_cercle` à 18h, et la révélation le lit déjà.
- **Le gardien du contrat (2-0)**, dans `CONTRAT.md` :
  - 2.9 : les titres se figent à partir de 18h10 ; la règle de « Finir » et « Revoir » ; « fin » ; une étape d'un autre cercle n'est pas gardée ;
  - partie 3 : « à la première lecture après 18h » devient « à partir de 18h10 », et le planificateur fige avant le ménage ;
  - partie 9, point 11 : « les titres du dimanche calculés avant le lundi 18h » est fait ;
  - 5.4 : le champ des sources, s'il est retenu.

### Décisions antérieures touchées
- **Aucune décision du porteur n'est modifiée.** Le travail applique D-011, D-024, D-025, D-065 (point 4), D-066 (point 4) et D-067, ainsi que les règles 4, 10 à 12, R4 à R6, E1, E3, E4 et E5.
- **Une précision de la lettre du contrat** (lecture 3 : 18h10 au lieu de 18h) et **une lecture de Game design** (lecture 1 : à qui se montrent l'avis et les titres) sont à faire relire. Aucune ne touche une décision validée.

### Limites et doutes
- **Les verdicts écrits au geste** peuvent retarder sur une réponse en retard tant que la correction 3 de Game design n'est pas faite (2-5, 2-6).
- **L'éveil du dimanche** reste une approximation jusqu'à 2-13 : un départ le dimanche peut changer l'éveil calculé (lecture 1 de Game design sur 2-5).
- **Le point du jour** qui disparaît quand l'auteur part après 18h : rare, et dit plus haut.
- **Les mots du graphique** et la forme elle-même attendent la relecture d'UX et le dessin de la Direction artistique. Je n'ai fait que la forme proposée par UX.
- **À observer avec de vraies personnes** :
  - si l'on comprend qu'il faut toucher le rond « ? » ;
  - si l'avis du cercle, sans chiffre, se lit d'un coup d'œil ;
  - si « Finir la révélation › » est remarqué ;
  - si la fin de la séquence du dimanche est trop longue avec trois cercles (jusqu'à douze étapes de titres).
