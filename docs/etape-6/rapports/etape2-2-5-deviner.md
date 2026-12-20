## Rapport 2-5 : Deviner

*Back-end, Front-end et Game design, 20 décembre 2026. Rien n'est relu : Cohérence puis le Vérificateur restent à passer.*

**État.** Le travail 2-5 est construit : le serveur, les écrans, les tests. Toute la vérification du brief passe : **588 tests sur 588**. Je n'ai rien commité. Deux autres sessions ont déjà inclus mes fichiers, en cours de route, dans leurs commits aeb65a5 et 2d670ed.

Le moteur des règles n'est pas réécrit. Le serveur le branche sur la base : `servirLaJournee`, `appliquerGeste`, `revelerManche`, `redistribuer`, `appliquerDepart`, `portraitVu`.

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/deviner.ts`** :
  - **Les routes** : `POST /api/deviner/ouvrir`, `/poser`, `/pourquoi`, `/passer`, `/valider`, et `POST /api/geste`. Chaque geste rend le nouvel `Aujourdhui`.
  - **La partie Deviner de `GET /api/aujourdhui`** : la manche à jouer et le repère (« Deviner », et la ligne des cercles).
  - **Le plan du jour** est celui du moteur, recalculé à chaque demande, avec le même tirage. La graine vient du secret de session (clé « tirage »). Il applique :
    - R8 : un proche partagé n'est servi, et proposé, qu'une fois par jour ;
    - R3 : la médiane, ou le curseur vu (règle 19) ;
    - R4 : deux réponses identiques ne vont pas ensemble si une autre peut prendre la place ;
    - la carte « qui et pourquoi » toujours en dernier (D-038) ;
    - D-052 : un membre arrivé après la fermeture du texte n'est pas proposé.
  - **Une manche n'existe qu'à l'ouverture de son écran** (R10). Ses cartes sont tirées une fois, chacune avec un numéro tiré au hasard (P-26), puis écrites.
  - **Chaque geste est jugé tout de suite** (CONTRAT.md, partie 3). Le verdict de chaque carte est écrit. Les comptes de la semaine (`compte_semaine`) et du texte (`compte_texte_cercle`) suivent, dans la même transaction : on ajoute la différence entre l'apport de la manche avant le geste et son apport après. Cet apport est ce que donnerait la manche si 18h sonnait maintenant.
  - **Deux appareils en même temps** : la manche est verrouillée pendant chaque geste, et elle n'est créée qu'une fois.
  - **18:00:00 ferme la manche telle qu'elle est** : un geste reçu à cette heure reçoit `manche_fermee`.
  - **L'accroche des départs, `avantDepart`** : elle retire des comptes les cartes du partant et celles où il était posé, avant que la base ne les vide (règle 4). Après 18h, rien ne bouge (D-067).
- **`jeu/public/ecrans/deviner.js`** :
  - les écrans 2.1, la feuille 2.2, 5.8, « Relire », « Rien à deviner dans {nom} aujourd'hui. » et le refus `manche_fermee` ;
  - la manche s'ouvre au moment où l'écran la montre ;
  - toucher un visage le pose, le retoucher le retire, et un visage posé se grise ailleurs ;
  - « Devine aussi pourquoi » n'apparaît qu'une fois le visage posé (D-038) ;
  - « Passer » ; « Valider », avec sa ligne dessous (D-052) ;
  - un geste qui ne part pas est renvoyé une fois (N18).
- **`jeu/public/textes/deviner.js`** : les trois `A_ECRIRE` du repère sont remplacés par les phrases d'UX que lit VoiceOver (« Étape 1 sur 2, deviner les réponses d'hier : en cours. »…) ; « rien hier » devient « rien aujourd'hui » (mots-etape2.md, partie 14).
- **Tests** :
  - `jeu/tests/socle/deviner.test.ts` : 17 tests sur une base d'essai, par le vrai serveur HTTP ;
  - `jeu/tests/navigateur/deviner.test.ts` : 11 tests dans Chromium.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/serveur/routes.ts` : une ligne. `creerDeviner(d, { aujourdhui: … })` reprend la référence tardive que 2-6 a posée.
- `public/composants.js`, `repere()` : il lit maintenant une phrase par étape pour VoiceOver. Le texte affiché ne change pas. Le mot `lu` devient un objet, et l'appel de 2-6 marche tel quel.
- `public/style.css`, trois lignes : « Passer » et « Relire » se touchent sur 44 px de large.
- Non touchés : `contrat.ts`, `journal.ts`, les migrations, `carte.ts`, `roles.ts`.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK, code de sortie 0. Le lot provisoire a des constats : c'est le travail de Contenu, sans effet sur le contrôle du code.
- `IGNORER_HORAIRES=oui npm test` : **588 sur 588, 0 échec**.
  - Lors d'un premier passage complet, deux tests de 2-11 (`tests/navigateur/natif.test.ts`, le lien universel) ont échoué : 2-2 modifiait alors `entree.js`.
  - Rejoués seuls, puis dans un second passage complet, ils passent.
- **Les journées rejouées par le serveur** :
  - J1 à J6 de regles.md : mêmes cartes, même ordre, mêmes visages, mêmes verdicts (le jumeau, la redistribution de J3), mêmes comptes ;
  - les comptes de Marie dans « Famille » après J6 sont ceux de J7 moins sa manche du dimanche : 11 justes, 5 erreurs, 1 passe, 3 raisons cachées, 6 jours avec cartes ;
  - chaque tirage écrit dans regles.md a servi.
- **Les autres tests** : 17:59:59 contre 18:00:00 ; les réponses inversées (P-26) ; les numéros des cartes ; deux appareils ; un absent de longue date contre un absent de la veille (P-27) ; le cloisonnement, route par route ; un autre devineur du même cercle ne peut rien sur les cartes d'un autre ; les lectures sans effet ; `POST /api/geste` compté une fois ; l'accroche des départs.
- **La passe WebKit** n'a pas tourné : elle demande macOS.

### Les `A_ECRIRE` restants
- Dans mes mots : aucun.
- J'utilise `commun.boutons.fermer` (2-0), le nom lu par VoiceOver pour fermer les feuilles 2.2 et « Relire ».
- Mots repris des maquettes validées et déjà présents dans `commun.js` : « raison cachée », « aucune des quatre raisons », « Choisir ».

### Lectures tranchées en construisant (à faire relire)
1. **« Éveillé », à l'étape 2.** La pause n'existe pas encore (étape 3). Un cercle est donc éveillé pendant le jour d s'il compte au moins trois membres arrivés avant la fermeture du texte de la veille. C'est la règle 5 sans la pause, et le décor de regles.md : « Amis », créé le mercredi, n'a sa première manche que le jeudi.
   - Une ligne de `journee_cercle`, quand 2-13 l'écrira, l'emporte.
   - Une manche déjà ouverte reste jouable, même si un départ fait tomber le cercle sous trois membres dans la journée. *Game design.*
2. **Une manche ouverte dont un départ a retiré toutes les cartes est sautée** (« rien »), ou marquée « fait » si elle était validée.
3. **Les cercles d'un joueur changent dans la journée** (il rejoint un cercle, un proche en quitte un). Un proche dont une carte est déjà écrite n'est ni servi ni proposé ailleurs ce jour-là. Il reste proposé dans la manche de sa carte. R8 tient ainsi, « une fois par jour ».
4. **`ouvrir` est sans effet sur une manche déjà ouverte.** Il est accepté pour toute manche du jour, pas seulement l'étape en cours : regles.md J5 en a besoin.
   - Reçu après 18h, il ouvre la manche du nouveau jour. Le contrat donne `manche_fermee` à cette route, mais `{ cercle }` ne dit pas de quel jour il s'agit. L'application relit l'état quand le compte à rebours arrive à zéro.
5. **`/valider` sans manche du jour dans ce cercle** répond `manche_fermee` si la manche de la veille existait (l'écran est resté sur la veille), `introuvable` sinon. Il n'ouvre jamais une manche qui ne s'est pas affichée (R10).
6. **Le « pourquoi » sur une carte qui n'est pas la carte « qui et pourquoi »** répond `carte_inconnue`. L'écran ne permet pas ce geste, et le contrat ne donne pas d'autre erreur à cette route.
7. **Le verdict est écrit au geste, sur toutes les cartes de la manche.** Une carte vide vaut `passe`. NULL veut dire « vidée par un départ » : elle ne compte pas contre Le Sans-Faute.
   - Limite : une réponse en retard (18h00 à 18h10) arrivée après un geste peut faire d'un « faux » un jumeau. Il n'est rejugé qu'au geste suivant. *Game design.*
8. **Le repère garde la lettre de D-038 pour le texte affiché** (« (1) Deviner — les réponses d'hier »). Ce que propose mots-etape2.md, partie 14, n'est pas dessiné : le chiffre sans rond, les traits plein et en contour.
   - Ces mots ne sont pas encore relus.
   - Le dessin demande du CSS commun.
   - Il casserait trois vérifications de 2-6 sur ce texte (`tests/navigateur/repondre.test.ts`).
   - À faire en une fois, quand UX est relu. La phrase lue par VoiceOver, elle, suit déjà UX.
9. **« Devine aussi pourquoi » n'apparaît qu'une fois le visage posé** (D-038). La maquette 5.8, antérieure à D-038, le montrait avant.
10. **regles.md, J5, n'est pas jouable par les écrans.** Marie y joue « Amis » sans avoir validé « Famille ». Or l'étape montrée est toujours la première manche non validée (règle 3). Le serveur l'accepte, et le résultat est le même ; le test lit donc les cartes d'« Amis » en base. *Game design.*
11. **`cercle_pendant_deviner`** se compte sur la première manche ouverte et pas encore validée du jour, une fois par manche.
12. **Une carte dont la réponse a disparu sort de la manche**, comme au départ de son auteur, au lieu de bloquer la manche des autres.

### Ce que les travaux suivants doivent savoir
- **2-7, la révélation** :
  - **le verdict** : prendre `carte.verdict` tel qu'il est écrit ;
  - **l'auteur à montrer après redistribution** (« C'était … ») : avec `redistribuer` ou `revelerManche`, sur les visages posés et les réponses ;
  - **les points de la semaine** : `compte_semaine.points` ;
  - **Le Devin** : `points`, puis `raisons_trouvees` ;
  - **Le Mystère** : `tentatives_subies`, `erreurs_subies` ;
  - **Le Sans-Faute** : `jours_avec_cartes` ≥ 5, `erreurs_faites` = 0, `passes_faites` = 0 ;
  - **la surprise de la semaine** : `compte_texte_cercle` ;
  - **une manche jamais ouverte** n'a pas de ligne : sa révélation commence au vote ;
  - `apportDeLaManche` est exporté.
- **2-9 et 2-14, les départs** :
  - au nom du partant, sous le module du jeu, dans une même transaction : `deviner.avantDepart(c, joueur, maintenant, cercles?)`, puis `DELETE FROM membre …` ;
  - ensuite seulement, « Tout effacer » passe par le ménage (`effacerJoueurs`) ;
  - le ménage n'a pas le droit d'écrire les comptes de la semaine (`roles.ts`) ;
  - sans cet appel, un départ avant 18h laisse dans les comptes les cartes du partant (la note de `effacement.ts`) ;
  - `routes.ts` devra passer `deviner.avantDepart` au module des Réglages.
- **2-8, le message de 18h** : « il avait des cartes » veut dire qu'une ligne `manche` avec des cartes existe pour lui, ce jour de jeu.
- **2-13 (étape 3)** : écrire `journee_cercle` (cercle, jour, éveillé) ; Deviner suit cette ligne.
- **L'assemblage réel** : tant que la partie `revoir` de 2-7 manque, `GET /api/aujourdhui` n'est pas montée, et mes gestes répondent `introuvable`. Mes tests utilisent un assemblage d'essai, avec des parties de remplacement pour Répondre, En attendant et `revoir`.
- **2-12** : rejouer par le serveur J7 à J10 (titres et départs). Mon test de départ couvre une partie de J10.

### Décisions antérieures touchées
Aucune : le travail applique D-011, D-024, D-038, D-052, D-065 (point 1) et D-067.

### Limites et doutes
- **Les comptes de la semaine** ne restent justes que si les départs appellent l'accroche.
- **L'écran sur un iPhone SE** : on ne voit sans défiler que la première carte, sous l'en-tête et le repère.
- **À observer avec de vraies personnes** :
  - si « Passer » et une carte laissée vide se comprennent ;
  - si l'on trouve « Devine aussi pourquoi » après avoir posé le visage ;
  - si la ligne de la règle suffit à faire comprendre le jumeau.
- **Les captures d'écran** prises pour juger le rendu sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/deviner-captures/`.
