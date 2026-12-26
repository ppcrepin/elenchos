<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# L'annonce du dimanche 27, reconstituée : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est contredite, aucune ligne rouge n'est touchée, et la mise à jour pour D-147 est juste. Il reste neuf écarts : deux conditions avant l'envoi (1 et 2), une phrase inexacte dans le corps (3), quatre retouches de mots (4 à 7), et deux points dans les renvois et la partie « Pour l'équipe » (8 et 9).

**Ce que je n'ai pas pu faire, à dire d'abord.** Je n'ai que la lecture de fichiers : aucune commande `git`. Les deux contrôles demandés (`git log --oneline 5144f10..462b647` ; `git diff --stat 462b647 HEAD -- jeu/…` vide) **ne sont pas faits**. Ce que j'ai pu établir autrement est dit à l'écart 1.

## Les écarts

### Avant l'envoi

**1. Le commit de la version : trois noms dans trois textes.**
- Actuel, renvois de l'annonce : « La version : celle du dimanche (fusion de `integration-4`, `462b647`) ».
- Actuel, renvois de la note jointe (`note-mise-en-ligne.md`, l. 121) : « relus sur la tête qui part, `079f955` ». Même nom dans `sortie/alerte-du-nettoyage.md` (l. 237 : « `079f955` (la version du dimanche) »). Le rapport du Vérificateur d'hier disait `7c6355c`.
- Seuls `sortie/fiche-app-store-textes.md` et `rapports/captures-finales-coherence.md` nomment `462b647`, et ce dernier écrit : « Non vérifié : que le code des captures est bien celui de `462b647` ».
- Proposé : faire tourner les deux commandes du brief par un agent qui a `git`, plus `git diff --stat 079f955 462b647 -- jeu/`. Puis écrire dans la note : « relus sur la tête d'`integration-4`, `079f955` ; la version qui part est sa fusion dans `main`, `462b647` (même `jeu/`, vérifié par `git diff` le [date]) ». Si les deux diffèrent sous `jeu/`, la note et le guide de l'alerte sont à relire sur `462b647`.
- Ce que j'ai pu lire dans l'arbre de travail (tête `d5a5a11`, qui n'est pas prouvée égale à `462b647` sous `jeu/`) : les deux numéros valent 25 (`jeu/src/serveur/routes/entree.ts` l. 93 ; `revelation.ts` l. 132) ; `0022-relecteurs.sql` est la seule migration après `0021` ; `origin/mise-en-ligne` est à `5144f10` (`.git/logs/refs/remotes/origin/mise-en-ligne`). Cela va dans le sens de l'annonce, sans le prouver.
- Décisions touchées : D-102 point 2 (une version « déjà sur `main` ») ; règles de la branche `mise-en-ligne` (`CLAUDE.md`) ; D-144 a.

**2. « Trois jours de textes » : aucune source ne l'a compté.**
- Actuel : « Trois jours de textes de plus partent avec cette version : ceux des 18, 19 et 20 janvier. Ils ont passé toutes leurs vérifications. Le jeu a ainsi des textes jusqu'au 20 janvier. C'est assez pour envoyer à Apple jusqu'au mercredi 30 décembre. »
- Sources : le chemin, partie 0 point 6 et partie 2, qui le dit ; mais sa limite 2 : « Le compte des textes vient de l'orchestrateur et des documents, pas du lot ». Le Vérificateur d'hier : « non vérifié ». La note : « comparé sans ouvrir ».
- Les dates sont justes si le compte l'est : jour 1 le 22 décembre, donc jours 28 à 30 les 18, 19 et 20 janvier ; 30 décembre plus 21 jours donne le 20 janvier.
- **Ce que l'annonce peut affirmer** : ces quatre phrases, telles quelles, **une fois** le compte fait sur `462b647` par un agent autorisé à ouvrir le lot (Contenu ou Back-end) : 30 jours, le dernier ouvrant le 20 janvier.
- **Ce qu'elle doit retirer sinon** : si le lot n'a que deux textes nouveaux, « Deux jours… ceux des 18 et 19 janvier… jusqu'au 19 janvier… jusqu'au mardi 29 décembre ». La puce 3 du « Moment » (« l'envoi au mercredi 30 ») et l'introduction (« ou le mercredi 30 ») demandent alors un texte de plus, ou la marge baissée par délégation (chemin, partie 2) : à dire.
- Je ne recommande pas d'envoyer sans ce compte : cinq phrases en dépendent.
- Hors livrable : le chemin, partie 1 (samedi) et partie 5, ligne 12, parlent encore de « la relecture de reprise du texte du jour 28 » et « des vérifications du jour 29 ». Cela contredit sa partie 2. « Ils ont passé toutes leurs vérifications » repose sur la partie 2 seule.

### Dans le corps

**3. « Il ne montre qu'à elle » : inexact pour Chrome.**
- Actuel : « Il ne montre qu'à elle la phrase d'un portrait flou et « Ce lien ne marche plus » : l'ancienne ne saurait pas les dessiner. »
- Source : Chrome montre ces deux écrans depuis le 25 décembre (la liste même de l'annonce : « tout le jeu que Chrome montre » ; note, « Chrome n'en est pas touché »). Et « au moins 25 vaut aussi pour 26 » (note, renvois).
- Proposé : « Sur l'iPhone, il ne montre qu'à elle la phrase d'un portrait flou et « Ce lien ne marche plus » : l'ancienne application ne saurait pas les dessiner. »
- La récriture de fond est juste : les deux écrans sont bien ceux-là (`jeu/DECISIONS-TECHNIQUES.md` 1.10, d'après la note ; les deux constantes lues). « Les deux derniers écrans » d'UX 6 désignait à tort « Quitter un cercle ». L'auteur a eu raison de corriger.

**4. « auront la version 25 à la sortie » affirme un numéro.**
- Actuel : « Vos proches sur iPhone auront la version 25 à la sortie. »
- Source : chemin, 3.1 (« Le numéro peut être plus grand que 25 ») et partie 9, point 3 (une correction demandée par Apple donne « une nouvelle version »). Cohérence, hier : « Vos proches sur iPhone l'auront à la sortie. »
- Proposé : « Vos proches sur iPhone auront la nouvelle application à la sortie. »

**5. « quand le relecteur d'Apple quittait » : dit comme un fait arrivé.**
- Actuel (début reconstitué) : « Jusqu'ici, quand le relecteur d'Apple quittait son cercle de démonstration, son compte n'était jamais effacé. »
- Source : chemin, état de départ : « aucune version n'est chez Apple ». Aucun relecteur d'Apple n'a encore joué.
- Proposé : « Jusqu'ici, si un relecteur d'Apple quittait son cercle de démonstration, son compte n'était jamais effacé. » La fin, mot pour mot d'UX 10, ne change pas.

**6. « Elle ne part pas non plus » : le sujet glisse.**
- Actuel : « Elle ne part pas non plus quand quelqu'un joue dans Chrome. », après « C'est une règle que nous nous donnons ; vous pouvez la lever. »
- « Elle » suit « une règle » et « la nouvelle application ». Et « non plus », à cette place, range cette condition parmi les règles que le porteur peut lever. Or elle vient de D-124 point 2 et D-141 point 2 (cités par D-145 e), pas de D-144 b.
- Proposé : « Cette version ne part pas non plus quand quelqu'un joue dans Chrome. », placée **avant** la puce de la fenêtre du dimanche. « Vous pouvez la lever » ne porte alors que sur la fenêtre. La raison de l'auteur (éviter « Jamais » après « la lever ») est tenue.

**7. La première ligne en italique n'est pas pour le porteur.**
- Actuel : « *Reconstituée le 26 décembre 2026… À relire avant l'envoi.* », au-dessus du titre.
- Proposé : la descendre sous « Pour l'équipe », ou la retirer à l'envoi. Elle porte une consigne d'équipe.

### Dans les renvois et « Pour l'équipe »

**8. Deux renvois.**
- Actuel : « l'e-mail ne le recule plus : D-147 point 2, qui renverse D-146 point 1 ». C'est D-147 point 1 qui renverse ; le point 2 dit que le calendrier ne recule plus.
- Proposé : « l'e-mail ne le recule plus : D-147 point 2 ; D-146 point 1 est renversé par D-147 point 1 ».
- À ajouter : « Personne dans Chrome : D-124 point 2, D-141 point 2. »

**9. « Pour l'équipe » : deux affirmations périmées, une plage à corriger.**
- Actuel (deux fois) : « La note jointe, elle, en parle encore au conditionnel » ; « La note jointe dit encore du lien de coupure « si vous l'avez choisi » … Ce n'est pas fait ici. »
- Constat : c'est fait. La note dit maintenant « il est prévu le lundi 28 au matin : vous l'avez choisi le 26 décembre » (l. 69), et ses renvois citent D-146 point 2. « si vous l'avez choisi » n'y est plus. À retirer.
- Les captures (D-145 c ; chemin, 3.6) : l'auteur demande de comparer le fichier des textes « sur le même écart `08a5857`…`HEAD` ». La version servie est `462b647`, pas `HEAD`. La règle (« elles se refont seulement si le code du jeu ou le fichier des textes change ») se lit entre le commit des captures et la version qui part.
- Proposé : « À confirmer par qui peut l'ouvrir : le fichier des textes est le même dans `08a5857` et dans `462b647`. » Sans effet sur le corps de l'annonce.

## Les deux points ouverts de « Pour l'équipe »

- **Le compte des textes** : voir l'écart 2. L'annonce affirme après le compte ; sinon elle corrige cinq phrases.
- **« Le plus petit iPhone n'a été essayé que dans un navigateur réglé à sa taille. »**
  - Sources : `rapports/iphone1-finitions-construit.md`, l. 143 et 244 : « Tout est vérifié dans Chromium seulement », l'essai sur le simulateur « à voir… avant la version ». Dans `docs/etape-6/rapports/`, « simulateur » et « 320 × 568 » ne se croisent que dans trois rapports, qui le disent tous à faire.
  - **Ce que l'annonce peut affirmer** : la phrase, telle quelle. C'est l'état des sources, pas une invention. L'orchestrateur est le seul à savoir s'il a lancé cet essai depuis : s'il ne l'a pas lancé, la phrase est vraie.
  - **Ce qu'elle retire en cas de doute** : la phrase entière. « Rien n'a été vu sur un vrai iPhone : votre soirée du 27 sera le premier essai. » reste vraie dans les deux cas, et la lettre de D-140 point 6 n'en dépend pas.
  - Si l'essai a eu lieu : « Le plus petit iPhone n'a été essayé que sur un simulateur. »

## Ce qui tient, vérifié

- **Fidélité aux « Proposé ».** Mot pour mot : UX 2 (application, TestFlight), UX 4, UX 5 (liste), UX 6 (première phrase), UX 7, UX 8 (titre et cinq puces), UX 10, UX 11 (première puce), UX 12, UX 13, Coh. 1 et 2 (option A), Vér. 1, 3, 4, 5 et 6. La phrase du plus petit iPhone est celle de `rapports/fermer-colle-ux.md`, l. 66, à la lettre, seule dans sa puce.
- **Les récritures de l'auteur sont justes** : l'envoi (« Il peut partir le lundi 28 au soir, si tout passe du premier coup ; plus probablement le mardi 29 ou le mercredi 30 » : chemin, partie 0 points 3 et 4, partie 9 point 2) ; « message de mise en ligne » ; « Le plus petit iPhone ». « si vous le voulez » retiré : « reste votre geste » et « peut partir » gardent le choix au porteur (D-102 point 3).
- **D-144.** b : la fenêtre, dite comme une règle de l'équipe que le porteur peut lever. f : 17h30, lundi 28 après 18h, mardi 29, mercredi 30, mot pour mot. e : la phrase du contrôle vient avec le message de mise en ligne, comme l'entrée le prévoit. La limite du compte déjà sorti de son cercle : dite, « sans nom ni détail ». a, c, d : rien à dire au porteur.
- **D-145.** Rien dans le corps, à bon droit : la version minimale est donnée par le guide du lundi (D-145, « Dit au porteur ») et par la note.
- **D-146 points 2 et 3.** Le lien de coupure et l'essai de l'alerte ne sont pas dans l'annonce : ce n'est pas un écart. La note porte le lien.
- **D-147.** Plus aucune phrase sur l'e-mail ; l'envoi ne recule plus ; « jusqu'au mercredi 30 » ne contredit plus l'introduction. « Rien d'autre ne change à l'écran » reste vrai : le bouton de l'e-mail reste éteint (chemin, partie 7).
- **D-126 point 5 e, D-140 point 2, `CLAUDE.md`.** Le serveur avant 15h le dimanche : hors de la fenêtre et hors de 17h30-18h30. La note jointe garde « jamais entre 17h30 et 18h30 » et « ni pendant qu'Apple relit ».
- **D-102 point 2, D-075.** Contenu annoncé avant l'« allez-y » ; la question du moment suit la lecture (D-082). Demander l'accord est plus prudent que l'accord par défaut.
- **D-102 point 3, D-048.** L'envoi reste au porteur ; l'effacement est couvert par un « allez-y » dit ; aucun nombre ni capture demandé.
- **Dates et jours.** Le 25 décembre 2026 est un vendredi (D-141), donc dimanche 27, lundi 28, mardi 29, mercredi 30 : justes partout. Les deux défauts « annoncés le 25 décembre » : `docs/etape-6/annonce-jeu-complet-chrome.md`, l. 79.
- **Contradictions internes** : aucune dans le corps. L'introduction, « Les textes » et les puces 2 et 3 du « Moment » donnent les mêmes dates.
- **Lignes rouges (§9)** : aucune touchée. « Les chiffres d'ensemble du jeu » sont des totaux internes, pas un chiffre public.
- **Statuts** : rien d'inexact. **Vocabulaire** : « phrase de la semaine », « cercle », « portrait », « badges rares » tenus ; « l'écran du vote » reste, lettre de D-140 point 6.
- **Forme (D-082)** : aucun code de décision dans le corps ; « vous » et « nous » partout.

## Décisions touchées

- **Aucune n'est modifiée par l'annonce.**
- Appliquées : D-144 b, e, f et sa limite ; D-140 point 6 ; D-147 points 1 et 2 ; D-102 points 2 et 3 ; D-126 point 5 e et D-140 point 2 ; D-075 point 2 et les règles de `mise-en-ligne`.
- À tenir par les écarts : D-102 point 2 et `CLAUDE.md` (écart 1, la version « déjà sur `main` ») ; D-145 c (écart 9, la plage des captures) ; D-124 point 2 et D-141 point 2 (écart 6).
- Documents à aligner, hors annonce : la note, l. 121 (`079f955`) ; `sortie/alerte-du-nettoyage.md`, l. 237 ; le chemin, partie 1 (samedi) et partie 5, ligne 12.

## Limites

- **Pas de `git`.** Ni le contenu de `5144f10..462b647`, ni l'égalité de `462b647` et de `HEAD` sous `jeu/`, ni la présence de `462b647` sur `main`, ni l'absence du code de l'e-mail dans cette version (D-147 point 2) ne sont vérifiés par moi. À refaire par un agent outillé.
- **Lecture partielle.** `docs/decisions.md` : D-102, D-140, D-144 à D-147 en entier ; D-126 point 5 e par `CLAUDE.md` et par D-140 ; D-124 point 2 et D-141 par ce qu'en disent D-145 et la note. `docs/projet.md` : §9 seulement. `docs/vision.md` : non lu.
- **Rien d'ouvert** sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Le texte relu hier n'existe plus.** Je compare aux « Proposé » des rapports, pas au brouillon : une phrase que les trois rapports ne citent pas a pu se perdre sans que je le voie.
- **La question du moment** n'est pas relue : je ne l'ai pas vue.
- **Avec de vraies personnes** : rien de neuf. Le test sur un SE de 2016, proposé par UX, reste dû.

Fichiers relus :
- `docs/etape-6/sortie/annonce-dimanche-27.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/rapports/annonce-integration4-ux.md`
- `docs/etape-6/rapports/annonce-integration4-coherence.md`
- `docs/etape-6/rapports/annonce-integration4-verificateur.md`
- `docs/etape-6/rapports/fermer-colle-ux.md` (l. 66)
- `docs/etape-6/rapports/iphone1-finitions-construit.md` (l. 143, 241, 244)
- `docs/decisions.md` (entrées citées)
- `docs/projet.md` (§9)
- `jeu/src/serveur/routes/entree.ts` et `revelation.ts` (les deux constantes)
- `.git/logs/HEAD` et `.git/logs/refs/remotes/origin/mise-en-ligne`
