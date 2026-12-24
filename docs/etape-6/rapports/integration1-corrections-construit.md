# Intégration 1 : les corrections de la revue

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

*Erratum de l'orchestrateur (24 décembre) : deux phrases de ce rapport sont dépassées. Le mélange de versions ne « casserait » pas seulement « le bloc au toucher » : il figeait l'écran d'attente (revue `integration1-corrections-revue-code.md`, corrigé au troisième tour). La phrase courte de Chrome n'est plus prise : « Pas de relance. Ton téléphone va te demander ton accord. » est revenue (`integration1-tour3-construit.md`).*

*Erratum de l'orchestrateur (24 décembre) : le pont réellement en ligne (`38fffe7`) n'a pas un geste en moins, mais trois (`depuisLIcone`, `surJetonRetire`, `navigateurDeconnecte`). Voir `integration1-tour3-revue-code.md`, constat 1, et `integration1-tour4-construit.md`.*

## En bref

- Sept corrections de la revue sont faites, plus le défaut de Chrome ouvert depuis l'icône, demandé en cours de route. Six commits sur `integration-1-porte-web`, après `69591f4`. Rien n'est poussé, aucun historique réécrit, chaque fichier ajouté par son nom.
- **Migration : non.** Aucune table, aucun droit de base changé.
- **`jeu/public/` est touché** (constats 5 et 7, et le défaut de l'icône) : il faut une nouvelle version iPhone pour que les corrections 5 et 7 s'y voient. Le code ajouté pour l'icône ne s'exécute que dans le navigateur : sur l'iPhone, il ne change rien.
- **Deux points à trancher** : la règle du retour en arrière ne se suit pas à la lettre (note de mise en ligne, plus bas) ; ma mesure de la phrase de Chrome ne retrouve pas celle du lot A (partie à part, plus bas).
- Vérifications finales : voir la dernière partie.

## Constat 3 — les gardes du matin

**Fait** (`62877b0`). Deux tests dans `tests/socle/coupure-sans-base.test.ts`, sans base :
- coupé pendant le calcul des titres : ni ménage, ni compte des jours, ni démonstration ne commencent ; rouvert, tout repart dans l'ordre ;
- coupé pendant le compte des jours : la démonstration ne commence pas ; rouverte, elle repart.

**Contre-épreuves**, garde par garde, chacune remise ensuite :
- les gardes des lignes 447, 458 et 470 (numéros de la revue) : chacune retirée fait échouer son test ;
- la garde de la ligne 434 : rien n'échoue, et aucun test ne peut la voir. Avant elle, seul un tour du soir peut attendre, et le créneau du soir ne croise jamais celui du ménage. Cette propriété est tenue par un test de `planificateur-sans-base` : j'ai élargi le créneau du ménage jusqu'à 18h30, et ce test échoue. La garde reste, comme prudence ; son commentaire le dit.

Le commentaire ajouté décale les gardes de trois lignes (437, 450, 461, 473).

## Constat 4 — le message d'arrivée

**Fait** (`d6d48b6`), par la première voie.
- `estCoupe` passe aux routes (`routes/commun.ts`, facultatif : absent, jamais coupé ; `principal.ts` le branche).
- Pour Apple et pour le web, l'état est revu trois fois : avant tout, puis pour chaque appareil, avant d'écrire la ligne d'envoi, et juste avant d'envoyer.
- `jeu/CONTRAT.md`, partie 13 : un point « Le message d'arrivée », et la borne de « ce qui a déjà commencé » (un envoi de chaque côté, pour un message d'arrivée) ; la partie 2.7 renvoie à la 13.

**Test** : six cas dans `tests/socle/coupure.test.ts` (avec base) : jeu ouvert ; coupé avant ; puis, pour Apple et pour le web, coupé pendant le premier envoi et coupé pendant l'écriture de la ligne.

**Contre-épreuves** : les six vérifications retirées ensemble, cinq tests sur six échouent. Chacune retirée seule fait échouer exactement son test. Fichier remis à l'identique.

**Limite** : le branchement dans `principal.ts` n'est tenu que par le typage et la lecture. Il n'y a pas de vrai envoyeur ici.

## Constat 5 — l'oubli du lien

**Fait** (`83bb407`).
- `oublierLien(attendu)` (`app.js`) n'oublie le lien gardé que s'il est celui du geste.
- `finirRejoindre` reçoit le lien que l'écran montrait au geste, pris avant l'échange (`lienAffiche`, `ecrans/entree.js`). Il passe par « Rejoindre », par son chargement, par « Continuer » des obstacles et par « Fermer » de l'effacement.
- Le motif de `entree.js:210` (un lien qui répond « un défi à la fois ») passe son propre jeton.
- **Même motif, trouvé et corrigé** : l'accord du premier défi (`accepter`) oubliait aussi le lien après ses échanges. Il passe maintenant le lien de cet accord. Pas de test à lui.

**Tests** (Chromium, `tests/navigateur/entree.test.ts`). Les deux échouaient avant la correction : la course est réelle.
- Un second lien touché pendant « Rejoindre » : il n'est pas oublié, et s'ouvre une fois le défi fini.
- Un second lien touché pendant qu'un premier répond « un défi à la fois » : il s'ouvre aussi.

**Contre-épreuves** :
- `oublierLien` qui oublie sans regarder : les deux tests échouent ;
- seul `finirRejoindre` sans regarder : le premier échoue ;
- seule l'ouverture « un défi à la fois » sans regarder : le second échoue.

**Vu en passant, non corrigé** (hors du brief) : `ouvrirLeLien` ne vérifie pas, après sa réponse, que le lien ouvert est encore celui de l'écran. La réponse tardive d'un ancien lien pourrait donc remplacer celle d'un lien plus récent. Vu dans le code seulement.

## Constat 7 — le lien rouvert après un défi fini ailleurs

**Confirmé**, joué dans Chromium avant la correction. Le joueur inscrit répond au premier texte ici, finit le défi sur un autre appareil, puis touche « Texte suivant » ou « Voir sa réponse ». Le serveur répond `etape_incorrecte`, le lien gardé se rouvre, et l'écran dit : « Tu es déjà dans Famille. Ce lien mène à un cercle où tu joues déjà. Il n'a pas servi. ».

**Fait** (`d46a745`). `relire` rend le lien quand il a servi : joueur inscrit, première réponse partie, le jeton avec elle. Avant cette première réponse, le lien reste ; rouvert, il dit ce qu'il est devenu.

**Tests** : trois, dans `entree.test.ts`. Le faux serveur suit le vrai : défi fini, `GET /api/entree` et `POST /api/entree/repondre` répondent `etape_incorrecte`.
- « Texte suivant », puis « Voir sa réponse » : les deux mènent à Aujourd'hui, et le lien n'est ouvert qu'une fois.
- Avant la première réponse : le refus rouvre le lien, qui répond « trois cercles ».

**Contre-épreuves** :
- sans la ligne qui rend le lien : les deux premiers échouent, sur « Tu es déjà dans Famille… » ;
- le lien rendu sans condition : le troisième échoue.

## Constats 1, 2 et 6 — la note de mise en ligne

**Faite** (`4caefe9`), réécrite pour que le porteur la suive sans connaître le code.
- **Constat 1** : le contrôle après chaque mise en ligne, geste par geste. Cinq minutes après l'installation, le journal ne doit montrer aucune ligne `coupure` avec `erreur` après le dernier « roles prets ». Puis le lien de coupure, touché seul, doit dire « Le jeu est ouvert. ». Sinon, on redémarre et on refait le contrôle.
- **Constat 2** : la version de retour est `38fffe7`. Pour cette mise en ligne, seul le signe du lien peut se produire. Le paragraphe « Cette mise en ligne (intégration 1) » porte les six lignes de la revue.
- **Constat 6** : mettre en ligne quand personne ne joue dans Chrome.
- **Trois règles** : le retour en arrière ; ne jamais changer `RESPONSABLE` ; une fabrication ratée doit bloquer l'installation, **à vérifier**, avec comment le voir dans les écrans de Scalingo.

**Points à savoir** :
- **L'en-tête change.** Avant : « pas pour le porteur, elle ne lui est pas envoyée ». Maintenant : écrite pour qu'il la suive. Est-elle envoyée au porteur, et par le circuit ? C'est à l'orchestrateur de le dire.
- **La règle du retour en arrière, telle que dictée, ne se suit pas à la lettre.** Après un retour allé au bout, la nouvelle version ne tourne plus : il n'y a rien à redémarrer. Je l'ai donc écrite pour deux cas :
  - le retour raté ou annulé : redémarrer tout de suite ;
  - le retour allé au bout : remettre la nouvelle version, puis faire le contrôle.

  Je n'ai trouvé aucune raison propre à la plage 17h30–18h30, sauf le message de 18h retardé : la panne réparée par le redémarrage peut arriver à toute heure. À confirmer.
- L'essai cité, fait avec `8989a5e`, reste nommé : son serveur est identique à celui de `38fffe7` (vérifié par git, `jeu/src` sans différence).
- Les mots de Scalingo sont marqués ▲. La commande du journal (`logs --lines`) est écrite de mémoire.
- « Une fabrication ratée bloque l'installation » n'est pas vérifiable d'ici : c'est écrit comme à vérifier. La fabrication lance bien la garde des horaires et les tests sans base (script `build`). Le journal de fabrication doit en montrer la ligne.

## À part : Chrome ouvert depuis l'icône (demandé en cours de route)

**Fait** (`5c16382`), décidé par délégation, avec les mots d'UX relus par le Vérificateur.

**Ce qui est construit** :
1. Deux phrases, `message.refuseIcone` et `message.rienAfficheIcone` (`web/textes-web.js`), au mot près. Elles sont choisies par `depuisLIcone()`, ajouté aux gestes de la porte web, jamais par `icone.installee()`. Le choix (`phrasesDuMessage`) sert aux trois endroits : le bloc, les Réglages, et la ligne des 5 secondes d'`app.js`. Les phrases de l'onglet ne changent pas.
2. ⓘ est balisé `<span role="img" aria-label="Infos sur l’appli">ⓘ</span>`, au moment de l'affichage. La phrase gardée en mémoire reste une simple chaîne : la comparaison d'`app.js`, qui efface la ligne des 5 secondes, marche toujours. Elle compare désormais à la phrase vraiment posée, celle de l'icône ou celle de l'onglet ; un test le tient.
3. `message.explication`, dans le navigateur : « Pas de relance. Ton téléphone va demander ton accord. », le repli décidé sur la mesure du lot A. La phrase de l'iPhone ne change pas. Il n'y a **aucune explication sous la bascule des Réglages** sur cette branche : rien à changer là-bas, et je n'en ai pas ajouté.
4. Une réponse « à demander » (le bandeau de Chrome ignoré) rend le bouton du bloc. Plus d'impasse, et rien ne s'ouvre sans un nouveau toucher.
5. Le guide du porteur (`porte-web-allumer.md`, étape 5 et limite 14) est aligné : « Son téléphone lui demande », le bouton qui revient, et le chemin de l'icône, vrai sur Android 13 et suivants.

**Pas construit**, comme demandé : rien pour Android 10 à 12 ; pas la ligne « Avec l’icône, il faut redonner ton accord. ».

**Tests** (`tests/navigateur/porte-web.test.ts`). Le harnais simule la fenêtre de l'icône en posant la réponse de `matchMedia` avant la page. Chromium n'émule pas ce mode : je l'ai essayé par son protocole, qui accepte la demande sans en tenir compte. Le harnais sait aussi retenir la réponse de la fenêtre d'accord.
- Les phrases de l'onglet, mot pour mot, aux trois endroits, dans un onglet, et dans un onglet une fois l'icône posée.
- Celles de l'icône aux trois endroits, ⓘ nommé, mesurées en 360 × 640 ; la ligne des 5 secondes sous l'interrupteur des Réglages, effacée par « default ».
- Le bouton qui revient sur « default », puis l'accord au toucher suivant.

**Contre-épreuves**, chacune remise ensuite :
- le choix par `icone.installee()` : le test de l'onglet avec l'icône posée échoue ;
- la comparaison d'`app.js` à la phrase de l'onglet : les deux tests de l'icône échouent, car la ligne ne part plus ;
- sans le retour du bouton : son test échoue ;
- ⓘ sans nom : les deux tests de l'icône échouent ;
- l'ancienne explication longue : quatre tests sur cinq échouent ;
- jamais les phrases de l'icône : les deux tests de l'icône échouent.

**Mesures en 360 × 640, Chromium, fenêtre de l'icône simulée** :

| Endroit | La phrase | L'écran |
|---|---|---|
| Attente, avant le toucher | l'explication, 2 lignes | tient, sans aucune marge |
| Attente, la ligne des 5 secondes | 2 lignes | tient |
| Attente, le refus | 4 lignes | tient |
| Réglages, le refus | 3 lignes (4 dans l'onglet) | défile : 906 px pour 576 (929 dans l'onglet) |
| Réglages, la ligne des 5 secondes | 2 lignes | défile : 932 px pour 576 |

- **Les Réglages défilent déjà au repos** dans le navigateur, sans aucune phrase du message : 880 px pour 576. Ce n'est pas l'effet de ces phrases. La partie « Message de 18h » est en haut, et la phrase s'y lit en entier sans défiler : le test le vérifie. Pour le reste de l'écran, c'est un défaut d'avant, à signaler à UX.
- **La phrase courte de l'explication tient aussi sur deux lignes ici** : 334 px de texte pour 308 de large. La longue en prenait deux aussi : le repli ne gagne pas de ligne dans ce harnais. Je l'ai posé comme décidé.
- **Ma mesure ne retrouve pas celle du lot A.** Sans « déjà joué », l'attente tient, avec l'une comme avec l'autre phrase. Avec trois pseudos de 24 signes, l'attente déborde de **90 px** (666 pour 576), avec l'une comme avec l'autre phrase. La ligne « Déjà joué aujourd'hui : » et ses visages prennent 106 px. Le lot A mesurait 15 et 33 px : données ou branche différentes. Le test de ce cas ne peut pas passer, et la phrase n'y peut rien : je ne l'ai pas commité. À rapprocher avec le lot A.
- **ⓘ n'est pas dans la police du jeu.** Le reste de la phrase est en Alegreya Sans (156 signes). ⓘ seul vient d'une police du système : ici WenQuanYi Zen Hei, d'après Chromium lui-même. Il s'affiche bien (capture `integ1-captures-icone/porte-web-360-icone-refus.png`, dans le scratchpad de la session). Sur un téléphone Android, ce sera sa propre police : non vérifié.

**Décisions touchées** : l'explication du navigateur change. C'est une modification, à inscrire au journal ; UX ne trouvait pas l'entrée qu'il citait. La règle du bloc est précisée : une réponse « à demander » rend le bouton. Aucun « Android » à l'écran.

**À savoir pour la mise en ligne** : le nouvel `app.js` appelle `depuisLIcone` dans `natif-web.js`. Pendant le chevauchement, une page qui prendrait le nouvel `app.js` avec l'ancien `natif-web.js` casserait le bloc au toucher. La règle du constat 6 couvre ce cas : mettre en ligne quand personne ne joue dans Chrome.

## Vérifications finales (état final, `5c16382`)

- `npx tsc -p tsconfig.json` : 0. `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : code de sortie 0, « Contrôle : OK ».
- `npm run -s build` : 0 ; la garde des horaires (« règle suspendue »), puis 203 tests sans base sur 203.
- `tests/interface` : 43 sur 43.
- Node est ici en 22.23.5 ; le projet épingle 22.24.0.
- Socle entier, base du port 55111 : 697 tests sur 697 (78 suites), aucun échec, aucun saut.
- Suite du navigateur entière : 400 tests sur 400 (71 suites), aucun échec, aucun saut.

## État laissé

- `node_modules` manquait dans la copie, contrairement au brief. Les deux fichiers de verrouillage étant identiques, je l'ai lié à celui du dépôt principal. Le lien est non suivi, jamais ajouté.
- La base du port 55111 répond encore ; je ne l'ai pas arrêtée, elle n'est pas à moi. Je n'ai créé aucune autre base.
- Aucun processus à moi ne reste, aucun processus détaché.
- Les sorties sont dans le scratchpad, sous le préfixe `integ1-` : les captures, les mesures, les sorties des suites.
