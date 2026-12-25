# Mise en ligne : l'ancienne version ne redémarre jamais après la nouvelle

*Note de l'équipe, écrite pour que le porteur la suive sans connaître le code : les gestes chez Scalingo sont les siens. Écrite pour l'intégration 1, mise à jour pour l'intégration 3. Les renvois sont à la fin.*

**Le signe ▲** marque un mot d'écran que l'équipe n'a pas pu vérifier : elle n'a pas accès à Scalingo. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

## La règle

Tant que la nouvelle version du serveur tourne, l'ancienne ne doit jamais démarrer après elle.

- Sur un serveur dont le journal dit « roles prets », à chaque démarrage, le serveur retire à ses modules tous leurs droits sur la base, puis donne ceux de sa propre liste. Le vôtre dit « repli » : il ne pose aucun droit, et ce danger n'existe pas pour lui.
- L'ancienne version ne connaît pas les tables ajoutées depuis. Elle retire tous les droits sur elles, et la nouvelle échoue dessus.
- Pour cette mise en ligne, trois tables sont nouvelles : celle des départs des cercles (`depart`), celle des versions des textes corrigés (`texte_version`) et celle des soirs où les badges rares peuvent être donnés (`jour_des_badges`). Trois fonctions de la base le sont aussi.

**Quand ça peut arriver.** À chaque installation, Scalingo fait tourner un moment l'ancien conteneur et le nouveau ensemble (un conteneur : une copie du serveur qui tourne chez Scalingo). C'est sans danger d'ordinaire : le nouveau démarre en dernier. Le danger : l'ancien redémarre pendant ce chevauchement, quelle qu'en soit la cause.

**Le signe de la panne.** Sur un serveur qui dit « roles prets », le jeu ne répondrait plus aux joueurs : Répondre, Deviner, la révélation et Moi tomberaient en panne, alors que le réseau marche. Le lien de coupure, s'il existe, marcherait encore. Sur le vôtre, en « repli », rien de cela n'arrive.

- Le signe se verrait alors tout de suite, par vous et par les joueurs. Le contrôle ci-dessous le confirme.
- Le nettoyage du jour, « Tout effacer », « Quitter » et « Emporter mes données » casseraient aussi.

**Le geste qui répare.** Redémarrer la nouvelle version : bouton **Restart** de l'application ▲, comme à l'étape 5 du guide « Allumer le serveur ». À son démarrage, elle redonne leurs droits à ses modules sur toutes ses tables.

## Le contrôle après chaque mise en ligne

Quand : l'installation finie, attendez cinq minutes. L'ancien conteneur s'est alors arrêté, et le serveur a relu plusieurs fois l'état de la coupure (il le relit toutes les 10 secondes).

1. **Le journal.** Le plus simple : dans le tableau de bord de Scalingo, l'onglet **Logs** ▲, comme pour allumer la version Chrome. Cherchez dans la page (Ctrl+F) « roles prets » ; s'il y en a plusieurs, prenez la ligne la plus basse. Cherchez ensuite « 42501 », et lisez les lignes trouvées comme dit plus bas. Si vous ne trouvez pas « roles prets », cherchez « repli » : s'il y est, ce danger n'existe pas pour votre serveur. Si l'onglet ne montre ni l'un ni l'autre, passez par PowerShell : connectez-vous à Scalingo comme aux gestes 1 et 2 du guide « Le lien pour couper le jeu » ; tant que ce lien n'est pas fait, comme aux gestes 3 à 6 du guide « Le lien pour la personne d'Apple ». Puis tapez, en une ligne, et Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos logs --lines 1000 | Select-String "roles prets", "repli", "42501"
   ```
   La fin de la ligne, à partir de `|`, est un filtre ▲ : il ne garde que les lignes qui contiennent `roles prets`, `repli` ou `42501`. Il n'a pas été essayé.

   Cherchez la dernière ligne qui contient `roles prets`. Après elle, aucune ligne ne doit contenir `42501` (le code d'un droit refusé par la base).
   - Si vous ne trouvez aucune ligne `roles prets`, refaites la commande avec `--lines 5000` à la place de `--lines 1000`.
   - Si vous lisez `"repli"` au lieu de `roles prets` : ce danger n'existe pas pour votre serveur. Passez au geste 2.
   - Si rien ne s'affiche, même avec `--lines 5000`, ou si tout le journal s'affiche sans tri, le filtre ne marche peut-être pas. Retapez la commande sans lui, en vous arrêtant avant `|` : tout le journal s'affiche, et vous cherchez les mêmes lignes à l'œil.
2. **Le lien de coupure**, dès qu'il existe (voir plus bas). Tant que le lien n'est pas fait, sautez ce geste : le contrôle s'arrête au geste 1. Touchez-le sur votre iPhone, et ne touchez rien d'autre. La page doit dire « Le jeu est ouvert. » (ou « Le jeu est coupé depuis… », si vous l'aviez coupé). Ce geste ne dit rien du danger de « La règle », cette fois : il vérifie seulement que la coupure se lit.
3. **Si l'un des deux manque** : redémarrez la nouvelle version (le geste qui répare), jamais entre 17h30 et 18h30, attendez cinq minutes, puis refaites les gestes 1 et 2. Si l'un manque encore, écrivez-nous seulement quel geste manque, et le mot qui suit `"erreur":` s'il y en a un. Ni le lien, ni une capture du journal.
4. Si vous êtes passé par PowerShell : tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

## L'ancienne version connaît la coupure

La version en ligne aujourd'hui (`077b7c0`) connaît la coupure, comme la nouvelle.

- Après un retour à cette version, ou si un ancien conteneur redémarre, un jeu coupé reste donc coupé.
- Ce qu'elle ne connaît pas : « Quitter un cercle », l'alerte du nettoyage, la phrase de la semaine. Son nettoyage n'efface ni les cercles restés vides, ni, au bout de 35 jours, la trace de qui a quitté un cercle.

## Cette mise en ligne (intégration 3)

- **Le moment.** Mettez en ligne quand personne ne joue dans Chrome. Jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple.
  - Du dimanche 18h au lundi 18h, nous ne vous proposerons pas cette version. La quatrième règle, plus bas, ne la vise pas à la lettre, mais sa raison vaut ici.
  - Pourquoi pas le dimanche soir : la version d'aujourd'hui ne montre aucune phrase de la semaine, et la nouvelle est la première à la montrer. Mise en ligne un dimanche à 20h, elle ferait paraître cette phrase à la relecture, chez qui a déjà lu sa révélation à 18h. La phrase pourrait alors annoncer, à une relecture, ce que le jeu réserve au rendez-vous de 18h.
  - Pendant le chevauchement, une page Chrome qui s'ouvre peut prendre un morceau de chaque version, et ne pas s'afficher. Recharger la page répare.
- **Les changements de la base.** Au démarrage, la nouvelle version change huit fois la base, d'un seul bloc. Si un changement échoue, aucun ne compte. La base reste alors telle qu'avant, et la nouvelle version ne démarre pas. Dans le journal, la ligne attendue est :
  `{"evenement":"migration","detail":"migrations jouees","nombre":8}`
  - Une autre ligne plus bas avec `"nombre":0` est normale : c'est un redémarrage, qui n'a plus rien à jouer.
  - Si vous lisez `migration modifiee`, ou si `"nombre":8` n'apparaît nulle part, même avec `--lines 5000`, écrivez-nous la ligne qui contient `migration`, et elle seule.
- **Le mode de votre serveur.** Juste après, le journal doit dire `{"evenement":"roles","detail":"repli"}`, comme aux deux dernières mises en ligne. Dans ce mode, le serveur ne pose aucun droit dans la base. Le danger de « La règle » n'existe donc pas pour lui. Les huit changements ne demandent rien de plus que ce mode.
  - Au contrôle, geste 1, dans l'onglet Logs, ou par PowerShell sans le filtre : trouvez `migrations jouees` avec `8`, puis `repli`, puis `pret`. Si les trois y sont, passez au geste 2.
  - Si vous lisez `roles prets` à la place de `repli`, faites le geste 1 en entier.
- **Le lien de coupure.** D'après nos notes, il n'est pas encore fait. Le geste 2 du contrôle l'attend donc encore. D'ici là, la seule façon de couper le jeu reste la mise à zéro du serveur, avec nous.
- **Pendant le chevauchement** (25 secondes environ, la dernière fois), l'ancienne version répond encore aux joueurs. Elle lit et écrit sur la base déjà changée. D'après le code, rien de ce qu'elle écrit n'est refusé ni faussé. Elle respecte la coupure, comme la nouvelle.
- **Une ligne tapée chez Scalingo** (`scalingo run`, comme pour le lien de la personne d'Apple) ignore la coupure : elle marche même jeu coupé.
- **Les pages déjà ouvertes dans Chrome** gardent les écrans d'aujourd'hui jusqu'à ce qu'on les recharge. Elles continuent de jouer : le serveur leur envoie seulement ce qu'elles savent dessiner. Les nouveaux écrans viennent quand on recharge la page.
- **L'application iPhone d'aujourd'hui** marche avec le nouveau serveur. Aucune nouvelle version n'est obligatoire tant que vous êtes seul à l'avoir et qu'aucune de ses versions n'est chez Apple : l'annonce dit pourquoi. Le serveur lui envoie seulement ce qu'elle sait dessiner. Deux écrans attendent sa prochaine version :
  - la phrase de la semaine quand le portrait est encore flou : d'ici là, elle est sautée ;
  - l'écran de l'invité dont le défi s'est arrêté : d'ici là, il voit l'écran d'avant.
- **Les lignes du journal des premiers jours.**
  - *L'alerte du nettoyage, muette.* Tant que vous n'avez pas posé le réglage `ALERTE_PORTEUR`, le journal dit à chaque démarrage :
    `{"evenement":"reglages","detail":"reglages incomplets","manquants":["ALERTE_PORTEUR"]}`
    C'est attendu : vous poserez ce réglage plus tard, avec son guide. La ligne `LIEN_APP_STORE` reste aussi, comme aujourd'hui.
  - Un jour où le nettoyage échoue, à partir de 9h, le journal dit aussi :
    `{"evenement":"alerte","detail":"alerte sans compte","manquants":["ALERTE_PORTEUR"]}`
    Le message ne part alors vers aucun téléphone. Si vous voyez cette ligne, cherchez la ligne `"menage","erreur"` la plus basse. Écrivez-nous le seul mot qui suit `"erreur":`.
  - *Les cercles vides effacés.* À chaque nettoyage, le journal dira, en général avec 0, juste après la ligne `provisoire efface` :
    `{"evenement":"menage","detail":"cercles vides effaces","nombre":0}`
    Le premier nettoyage après la mise en ligne vient en général le lendemain, vers 4h. Il peut dire plus que 0 : il efface les cercles restés sans personne avant cette version, avec ce qui en restait. D'après le code, un seul cas a pu en laisser un : un « Tout effacer » coupé en plein milieu par une panne. Ce nombre est pour vous seul. Ne nous l'envoyez pas, même 0 : nous ne lisons aucun chiffre de la vraie base. Si vous nous envoyez une capture du journal, que cette ligne n'y soit pas.
  - Si vous lisez `cercles vides non effaces`, le nettoyage a gardé ces cercles, et il réessaiera le lendemain. L'alerte ne le voit pas. Écrivez-nous le seul mot qui suit `"erreur":`.
  - *Les badges rares.* Au démarrage, juste avant `pret`, le journal dit `{"evenement":"demarrage","detail":"garde des badges","nombre":1}`. Chaque soir après 18h, une ligne dit `jour des badges note`. Les deux sont normales et ne demandent rien.
  - *Les textes.* Une ligne dit `textes inchanges` ou `textes importes` : c'est normal. Si elle dit `textes refuses`, le jeu garde les textes d'avant. Écrivez-nous le mot qui suit `"erreur":`, par exemple `C30`.

## Cinq règles

1. **Après un retour en arrière, il reste toujours un geste à faire. Et jamais de retour en arrière entre 17h30 et 18h30.** Revenir en arrière, c'est remettre en ligne la version d'avant (`077b7c0`). Pendant le chevauchement, elle démarre alors après la nouvelle.
   - Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé) : sur votre serveur, en « repli », elle n'a rien perdu. Faites le contrôle. Si votre journal disait `roles prets`, elle aurait perdu ses droits sur ses nouvelles tables : redémarrez-la tout de suite, puis faites le contrôle.
   - Si le retour est allé au bout, seule l'ancienne tourne. Elle connaît la coupure. Mais elle n'a ni « Quitter », ni l'alerte du nettoyage, ni la phrase de la semaine. Les soirs qu'elle sert n'auront jamais de badge rare : c'est voulu, et cela ne demande rien. Remettez la nouvelle avec nous dès que possible, mais jamais entre 17h30 et 18h30, ni du dimanche 18h au lundi 18h (règle 4), puis faites le contrôle.
   - Un retour fait un soir après 18h a un effet rare : quand la nouvelle revient, un joueur peut voir un badge rare que sa révélation ne lui a pas annoncé. C'est sans gravité, et cela ne demande rien.
   - Sachez qu'après ce retour, la coupure tient : un jeu coupé reste coupé, et le lien coupe encore, s'il existe.
   - Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h.
   - En cas de fuite de données, coupez le jeu : c'est permis à toute heure. Par le lien, s'il existe et s'il coupe encore. Sinon, par la mise à zéro du serveur, avec nous.
2. **Ne changez jamais le réglage `RESPONSABLE`** (le nom écrit sur la carte d'accord), même pour corriger une lettre. Le changer change la carte : chaque joueur devrait redonner son accord avant sa réponse suivante.
3. **Une fabrication ratée doit bloquer l'installation : à vérifier.** Avant d'installer une version, Scalingo la « fabrique » : il prépare les fichiers et lance nos vérifications. Si l'une échoue, rien ne doit s'installer, et la version d'avant doit continuer de tourner. Personne ne l'a vu chez Scalingo. Comment le voir :
   - Dans le tableau de bord de Scalingo, ouvrez l'application, puis l'onglet **Deployments** ▲. Chaque mise en ligne y a une ligne et un état.
   - Ouvrez la dernière, puis son journal de fabrication (**Build logs** ▲). Il doit contenir la ligne « Horaires : règle suspendue jusqu'à la sortie (D-075). », puis le compte des vérifications, qui finit par `# fail 0` ▲. Cette ligne prouve que les vérifications ont bien tourné.
   - Une fabrication ratée a un autre état (par exemple **build-error** ▲). Ce qu'il faut voir ce jour-là : la version en ligne n'a pas changé. Envoyez-nous ces deux écrans : c'est la vérification.

4. **Une version qui change le calcul du portrait ne part pas du dimanche 18h au lundi 18h.** C'est une règle que l'équipe se donne : elle ne vous demande aucun geste. Dans ces heures-là, nous ne vous proposerons pas une telle version.
   - Exemple d'une telle version : elle change un seuil, c'est-à-dire un nombre fixe dont le calcul se sert.
   - Une correction de texte n'en est pas une : elle garde ses propres heures et peut passer le lundi matin.
   - Pourquoi : le dimanche à partir de 18h, chacun peut lire sa phrase de la semaine, tirée de son portrait. Il peut la relire jusqu'au lundi 18h. Si le calcul changeait entre-temps, la phrase relue pourrait dire autre chose que la première.
   - Nous l'appliquons aussi à la première version qui montre la phrase de la semaine : celle de cette mise en ligne.
   - Vous pouvez lever cette règle, pour une mise en ligne ou pour toutes : il suffit de nous l'écrire.
5. **Un redémarrage entre 17h45 et un peu après 18h fait perdre les badges rares de ce soir-là.** C'est voulu : un badge en moins vaut mieux qu'un badge sans annonce. Cela vaut pour tout redémarrage, pas seulement pour cette mise en ligne. Les heures interdites, de 17h30 à 18h30, l'évitent déjà pour une mise en ligne.

## Renvois

- Cette mise à jour pour l'intégration 3 : l'avis de Back-end (`docs/etape-6/rapports/note-mise-en-ligne-integration3-backend.md`), d'après l'avis pour l'annonce (`docs/etape-6/rapports/annonce-integration3-backend.md`, parties 3 à 6) et la revue du serveur (`docs/etape-6/rapports/integration3-partie3-revue-serveur.md` : point 1, constat 1, remarque e, note de l'orchestrateur sur le constat 2). Les changements de la base : `jeu/src/base/migrations/0014-quitter.sql` à `0021-jours-des-badges.sql`, joués d'un bloc (`jeu/src/base/migrations.ts`) ; la base en ligne a joué 0001 à 0013 (D-127 point 1, D-129 point 1). Le mode « repli » : D-127 point 6, D-129 point 4. L'ancienne version et la coupure : `jeu/src/serveur/coupure.ts` dans `077b7c0`. La règle 1 : la lettre de D-119 point 2 a (la version d'avant) et 2 b (la troisième puce), mise à jour pour `077b7c0`, par délégation (D-102 point 1) ; l'ordre de D-126 point 1 a et D-125 point 1 tiennent. L'alerte muette : `docs/etape-6/sortie/alerte-du-nettoyage.md`, D-125 point 2, D-126 point 8. Les cercles vides effacés : D-121 point 2 ; l'effacement couvert par l'« allez-y » de l'annonce (D-102 point 3) ; aucun chiffre de la vraie base (D-048 ; D-120 point 2). Le moment : D-102 point 2, D-124 point 2, D-126 point 5 e, D-138 ; la phrase de la semaine et sa mémoire : `jeu/src/serveur/badges.ts`, absent de `077b7c0`. Le lot de textes est le même dans les deux versions (`jeu/textes/`, vérifié sans l'ouvrir). La ligne des cercles vides, sa place et le compte de huit : lus sur la tête de l'intégration 3, `6c33a7e` (`docs/etape-6/rapports/integration3-partie4-construit.md`). Les badges rares jamais donnés pour un soir servi par l'ancienne version : D-140 point 4, `jeu/src/base/migrations/0021-jours-des-badges.sql`. Pour l'équipe : les deux écrans de l'iPhone n'arrivent avec sa prochaine version que si les numéros `PREMIERE_FABRICATION_…` sont écrits dans le code au départ de sa fabrication (`jeu/DECISIONS-TECHNIQUES.md`, 1.10).
- Le pourquoi technique de la règle : `jeu/DECISIONS-TECHNIQUES.md`, 6.4 ; la coupure : `jeu/CONTRAT.md`, partie 13.
- La revue de code de l'intégration 1 (`docs/etape-6/rapports/integration-1-revue-code.md`) : constat 1 (le contrôle), constat 2 (les inexactitudes et le paragraphe de cette mise en ligne), constat 6 (le moment). La revue de ses corrections (`docs/etape-6/rapports/integration1-corrections-revue-code.md`) : constat D (le titre de la règle 1, le filtre du geste 1). La revue du troisième tour (`docs/etape-6/rapports/integration1-tour3-revue-code.md`) : constat 3 (le titre de la règle 1, sa troisième puce, la puce de repli du filtre), décidé par délégation. La revue du quatrième tour (`docs/etape-6/rapports/integration1-tour4-revue-code.md`) : constat 4 (la troisième puce de la règle 1), décidé par délégation ; remarque 4 (les puces « Le moment » et « Les pages déjà ouvertes »). La revue du cinquième tour (`docs/etape-6/rapports/integration1-tour5-revue-code.md`) : remarque 2 (la troisième puce de la règle 1) et remarque 3 (la puce « Les pages déjà ouvertes »), décidées par délégation. Le titre de la règle 1, sa troisième puce et la coupure en cas de fuite : D-119, point 2 a et b (`docs/decisions.md`). L'exception en cas de fuite, pour un retour en arrière entre 17h30 et 18h30 : le porteur a répondu le 24 décembre, pas d'exception (D-125, point 1). Une fuite se traite par la coupure. La revue du sixième tour (`docs/etape-6/rapports/integration1-tour6-revue-code.md`) : remarque 2 (la puce « Les pages déjà ouvertes »), décidée par délégation. La revue du septième tour (`docs/etape-6/rapports/integration1-tour7-revue-code.md`) : constat 2 (la troisième puce de la règle 1, coupée en deux, la règle des heures après), remarques 4 (la puce « Les pages déjà ouvertes ») et 5 (comment couper en cas de fuite), retenus par l'orchestrateur au titre de D-102 point 1, inscrits au journal en D-126 (point 1). La relecture de cette note par Cohérence au huitième tour (`docs/etape-6/rapports/note-mise-en-ligne-tour8-coherence.md`) : corrections 1 à 5.
- La règle 4 : D-126, point 5 e (`docs/decisions.md`), retenue par délégation (D-102 point 1 ; Back-end, second avis, partie 6 ; Game design), renversable. Elle restreint D-075 point 2, décision du porteur, et s'ajoute aux règles de D-102 point 2. La règle des corrections : règle 20 (`docs/etape-6/regles.md`), D-044 point 1. Dite au porteur dans le message après coup du 24 décembre (`docs/etape-6/message-d126-apres-coup.md`, partie « La note « Mise en ligne » » ; plan : D-126, « À dire au porteur après coup », point 3). Le « pourquoi » est une lecture de l'équipe d'après les sources de D-126 point 5 e. Relue par Cohérence (`docs/etape-6/rapports/fenetre-dimanche-note-coherence.md`) et par le Vérificateur (`docs/etape-6/rapports/fenetre-dimanche-note-verificateur.md`).
- La phrase pour le porteur : D-113, point 8 (mots à relire par UX), dite avec l'annonce de la mise en ligne (D-102, point 2).
- `RESPONSABLE` et l'accord redemandé : `jeu/CONTRAT.md`, la carte publique (P-34).
- La fabrication : le script `build` de `jeu/package.json` (la garde des horaires, puis les tests sans base) ; « que le script `build` est lancé à l'installation » est déjà dans les choses à prouver chez Scalingo (`jeu/DECISIONS-TECHNIQUES.md`, partie 5, « Limites et doutes »).
- Les guides cités : `lien-coupure.md` (« Le lien pour couper le jeu »), `allumer-le-serveur-23-decembre.md` (« Allumer le serveur »), `lien-relecteur-seul.md` (« Le lien pour la personne d'Apple »).
