# Mise en ligne : l'ancienne version ne redémarre jamais après la nouvelle

*Note de l'équipe, écrite pour que le porteur la suive sans connaître le code : les gestes chez Scalingo sont les siens. Corrigée le 24 décembre 2026 d'après la revue de code de l'intégration 1, puis d'après les revues de ses corrections. Les renvois sont à la fin.*

**Le signe ▲** marque un mot d'écran que l'équipe n'a pas pu vérifier : elle n'a pas accès à Scalingo. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

## La règle

Tant que la nouvelle version du serveur tourne, l'ancienne ne doit jamais démarrer après elle.

- À chaque démarrage, le serveur retire à ses modules tous leurs droits sur la base, puis donne ceux de sa propre liste.
- L'ancienne version ne connaît pas les tables ajoutées depuis. Elle retire tous les droits sur elles, et la nouvelle échoue dessus.
- Pour cette mise en ligne, une seule table est nouvelle : celle de la coupure (`coupure`).

**Quand ça peut arriver.** À chaque installation, Scalingo fait tourner un moment l'ancien conteneur et le nouveau ensemble (un conteneur : une copie du serveur qui tourne chez Scalingo). C'est sans danger d'ordinaire : le nouveau démarre en dernier. Le danger : l'ancien redémarre pendant ce chevauchement, quelle qu'en soit la cause.

**Le signe de la panne.** Pour cette mise en ligne, il n'y en a qu'un : la page du lien de coupure dit « Ce lien n'a pas marché. », alors que c'est le bon lien et que le réseau marche. Le jeu reste alors dans son dernier état, ouvert ou coupé, et on ne peut plus le couper par le lien.

- Ce signe ne se voit que le jour où l'on touche le lien : peut-être le jour d'une fuite. D'où le contrôle ci-dessous, après chaque mise en ligne.
- Le ménage du jour et « Emporter mes données » ne casseront pas cette fois : les tables qu'ils lisent (celles de la version Chrome) sont déjà en ligne depuis la version d'avant.

**Le geste qui répare.** Redémarrer la nouvelle version : bouton **Restart** de l'application ▲, comme à l'étape 5 du guide « Allumer le serveur ». À son démarrage, elle redonne leurs droits à ses modules sur toutes ses tables.

## Le contrôle après chaque mise en ligne

Quand : l'installation finie, attendez cinq minutes. L'ancien conteneur s'est alors arrêté, et le serveur a relu plusieurs fois l'état de la coupure (il le relit toutes les 10 secondes).

1. **Le journal.** Le plus simple : dans le tableau de bord de Scalingo, l'onglet **Logs** ▲, comme pour allumer la version Chrome. Cherchez dans la page (Ctrl+F) « roles prets » ; s'il y en a plusieurs, prenez la ligne la plus basse. Cherchez ensuite « coupure », et lisez les lignes trouvées comme dit plus bas. Si vous ne trouvez pas « roles prets », cherchez « repli » : s'il y est, ce danger n'existe pas pour votre serveur. Si l'onglet ne montre ni l'un ni l'autre, passez par PowerShell : connectez-vous à Scalingo comme aux gestes 1 et 2 du guide « Le lien pour couper le jeu » ; tant que ce lien n'est pas fait, comme aux gestes 3 à 6 du guide « Le lien pour la personne d'Apple ». Puis tapez, en une ligne, et Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos logs --lines 1000 | Select-String "roles prets", "repli", "coupure"
   ```
   La fin de la ligne, à partir de `|`, est un filtre ▲ : il ne garde que les lignes qui contiennent `roles prets`, `repli` ou `coupure`. Il n'a pas été essayé.

   Cherchez la dernière ligne qui contient `roles prets`. Après elle, aucune ligne ne doit contenir à la fois `"coupure"` et `"erreur"`, comme celle-ci : `{"evenement":"coupure","erreur":"42501"}`.
   - Si vous ne trouvez aucune ligne `roles prets`, refaites la commande avec `--lines 5000` à la place de `--lines 1000`.
   - Si vous lisez `"repli"` au lieu de `roles prets` : ce danger n'existe pas pour votre serveur. Passez au geste 2.
   - Si rien ne s'affiche, même avec `--lines 5000`, ou si tout le journal s'affiche sans tri, le filtre ne marche peut-être pas. Retapez la commande sans lui, en vous arrêtant avant `|` : tout le journal s'affiche, et vous cherchez les mêmes lignes à l'œil.
2. **Le lien de coupure**, dès qu'il existe (voir plus bas). Touchez-le sur votre iPhone, et ne touchez rien d'autre. La page doit dire « Le jeu est ouvert. » (ou « Le jeu est coupé depuis… », si vous l'aviez coupé).
3. **Si l'un des deux manque** : redémarrez la nouvelle version (le geste qui répare), jamais entre 17h30 et 18h30, attendez cinq minutes, puis refaites les gestes 1 et 2. Si l'un manque encore, écrivez-nous ce que vous lisez, sans le lien.
4. Si vous êtes passé par PowerShell : tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

## L'ancienne version ignore la coupure

La version d'avant, celle qui est en ligne aujourd'hui (`38fffe7`), ne connaît pas la coupure.

- Un retour à cette version, ou un ancien conteneur qui redémarre, sert donc le jeu même coupé. Il répond aux joueurs, lit et écrit leurs données, comme si le jeu était ouvert.
- L'état « coupé » ne tient donc que tant que la nouvelle version tourne.
- Vu en essai sur une base jetable (23 décembre 2026), avec `8989a5e`, dont le serveur est celui de `38fffe7` : le jeu coupé en base, elle a répondu à tous ses écrans.

## Cette mise en ligne (intégration 1)

- **Le moment.** Mettez en ligne quand personne ne joue dans Chrome, jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple. Pendant le chevauchement, une page Chrome qui s'ouvre peut prendre un morceau de la nouvelle version et un morceau de l'ancienne : le jeu peut alors ne pas s'afficher. Recharger la page répare.
- **Le lien de coupure n'existe pas encore.** Il se fabrique après cette mise en ligne, si vous le choisissez, avec le guide « Le lien pour couper le jeu ». D'ici là, la seule façon de couper le jeu reste de mettre le serveur à zéro chez Scalingo, avec nous.
- **Pendant le chevauchement**, l'ancien conteneur répond encore aux joueurs, même si le jeu est coupé.
- **Les pages déjà ouvertes dans Chrome** gardent l'ancienne version jusqu'à ce qu'on les recharge. D'ici là, elles ne suivent pas un « Me déconnecter » fait dans une autre page. Une page ouverte pendant le chevauchement, avec un morceau de chaque version, marche parfois. Dans ce cas, elle peut ne pas suivre un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge.
- **Une ligne tapée chez Scalingo** (`scalingo run`, comme pour le lien de la personne d'Apple) ignore la coupure : elle marche même jeu coupé.
- **Aucune nouvelle version de l'application iPhone n'est obligatoire.** L'application d'aujourd'hui marche avec le nouveau serveur. Les écrans changés n'arriveront sur l'iPhone qu'avec sa prochaine version ; dans Chrome, dès que la page est rechargée.
- **Pour l'équipe** : l'annonce de cette mise en ligne au porteur porte la phrase sur le jeu qui revient à l'accueil partout quand il se déconnecte tout seul (D-113 point 8, mots relus par UX), pas avant.

## Quatre règles

1. **Après un retour en arrière, il reste toujours un geste à faire. Et jamais de retour en arrière entre 17h30 et 18h30.** Revenir en arrière, c'est remettre en ligne la version d'avant (`38fffe7`). Pendant le chevauchement, elle démarre alors après la nouvelle.
   - Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé), elle a perdu ses droits sur la coupure : redémarrez-la tout de suite, puis faites le contrôle.
   - Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure. Remettez la nouvelle avec nous dès que possible, mais jamais entre 17h30 et 18h30, puis faites le contrôle.
   - Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous.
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
   - Vous pouvez lever cette règle, pour une mise en ligne ou pour toutes : il suffit de nous l'écrire.

## Renvois

- Le pourquoi technique de la règle : `jeu/DECISIONS-TECHNIQUES.md`, 6.4 ; la coupure : `jeu/CONTRAT.md`, partie 13.
- La revue de code de l'intégration 1 (`docs/etape-6/rapports/integration-1-revue-code.md`) : constat 1 (le contrôle), constat 2 (les inexactitudes et le paragraphe de cette mise en ligne), constat 6 (le moment). La revue de ses corrections (`docs/etape-6/rapports/integration1-corrections-revue-code.md`) : constat D (le titre de la règle 1, le filtre du geste 1). La revue du troisième tour (`docs/etape-6/rapports/integration1-tour3-revue-code.md`) : constat 3 (le titre de la règle 1, sa troisième puce, la puce de repli du filtre), décidé par délégation. La revue du quatrième tour (`docs/etape-6/rapports/integration1-tour4-revue-code.md`) : constat 4 (la troisième puce de la règle 1), décidé par délégation ; remarque 4 (les puces « Le moment » et « Les pages déjà ouvertes »). La revue du cinquième tour (`docs/etape-6/rapports/integration1-tour5-revue-code.md`) : remarque 2 (la troisième puce de la règle 1) et remarque 3 (la puce « Les pages déjà ouvertes »), décidées par délégation. Le titre de la règle 1, sa troisième puce et la coupure en cas de fuite : D-119, point 2 a et b (`docs/decisions.md`). L'exception en cas de fuite, pour un retour en arrière entre 17h30 et 18h30 : le porteur a répondu le 24 décembre, pas d'exception (D-125, point 1). Une fuite se traite par la coupure. La revue du sixième tour (`docs/etape-6/rapports/integration1-tour6-revue-code.md`) : remarque 2 (la puce « Les pages déjà ouvertes »), décidée par délégation. La revue du septième tour (`docs/etape-6/rapports/integration1-tour7-revue-code.md`) : constat 2 (la troisième puce de la règle 1, coupée en deux, la règle des heures après), remarques 4 (la puce « Les pages déjà ouvertes ») et 5 (comment couper en cas de fuite), retenus par l'orchestrateur au titre de D-102 point 1, inscrits au journal en D-126 (point 1). La relecture de cette note par Cohérence au huitième tour (`docs/etape-6/rapports/note-mise-en-ligne-tour8-coherence.md`) : corrections 1 à 5.
- La règle 4 : D-126, point 5 e (`docs/decisions.md`), retenue par délégation (D-102 point 1 ; Back-end, second avis, partie 6 ; Game design), renversable. Elle restreint D-075 point 2, décision du porteur, et s'ajoute aux règles de D-102 point 2. La règle des corrections : règle 20 (`docs/etape-6/regles.md`), D-044 point 1. Dite au porteur dans le message après coup du 24 décembre (`docs/etape-6/message-d126-apres-coup.md`, partie « La note « Mise en ligne » » ; plan : D-126, « À dire au porteur après coup », point 3). Le « pourquoi » est une lecture de l'équipe d'après les sources de D-126 point 5 e. Relue par Cohérence (`docs/etape-6/rapports/fenetre-dimanche-note-coherence.md`) et par le Vérificateur (`docs/etape-6/rapports/fenetre-dimanche-note-verificateur.md`).
- La phrase pour le porteur : D-113, point 8 (mots à relire par UX), dite avec l'annonce de la mise en ligne (D-102, point 2).
- `RESPONSABLE` et l'accord redemandé : `jeu/CONTRAT.md`, la carte publique (P-34).
- La fabrication : le script `build` de `jeu/package.json` (la garde des horaires, puis les tests sans base) ; « que le script `build` est lancé à l'installation » est déjà dans les choses à prouver chez Scalingo (`jeu/DECISIONS-TECHNIQUES.md`, partie 5, « Limites et doutes »).
- Les guides cités : `lien-coupure.md` (« Le lien pour couper le jeu »), `allumer-le-serveur-23-decembre.md` (« Allumer le serveur »), `lien-relecteur-seul.md` (« Le lien pour la personne d'Apple »).
