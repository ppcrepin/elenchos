<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : l'écran « déjà membre » et trois précisions du défi arrêté

## Question 1. L'écran « déjà membre »

**Recommandation : garder un seul texte pour tous les cas, et remplacer « Il n'a pas servi. » par « L'ouvrir ne change rien. »**
Raison : le téléphone ne sait pas toujours si le lien a servi à ce joueur. Ouvrir un lien n'écrit rien (P-29, `routes/entree.ts`, l. 13-14), donc cette phrase est vraie dans chaque cas.

**L'écran actuel** (N12). Les mots sont dans `ENTREE.dejaMembre`, (copie du lot 7 écrans) `jeu/public/textes/entree.js`, l. 143 à 146. L'écran est dessiné par `dessinerIssue`, `jeu/public/ecrans/entree.js`, l. 808-809. C'est une page seule, sans onglets :
- titre : « Tu es déjà dans {cercle} » ;
- texte : « Ce lien mène à un cercle où tu joues déjà. Il n’a pas servi. » ;
- bouton : « Continuer ». Il oublie le lien, relit l'état et mène à Aujourd'hui.

Il ne faut pas le confondre avec l'obstacle de Rejoindre, « Tu étais déjà dans le cercle de {invitant} » (`COMPTE.rejoindre.dejaMembre`), qui sert à la fusion d'un compte. Ses mots sont justes et je n'y touche pas.

**Quand il s'affiche.** Quand `POST /api/lien` répond « déjà membre » (`jeu/src/serveur/routes/entree.ts`, l. 373 à 376).
- Il faut un compte sans défi en cours. Sinon le serveur répond d'abord « Un défi à la fois » (l. 365-366).
- L'application appelle cette route dans deux cas : quand un lien arrive, et quand elle rouvre le lien qu'elle garde, après un geste refusé ou après « Réessayer ».

| Cas | Ce qui s'est passé | « Il n'a pas servi » |
|---|---|---|
| 1 | Un membre ouvre une invitation que personne n'a prise. Exemple : Paul, dans la conversation de famille. Peut-être aussi Thomas qui touche son propre lien : c'est une hypothèse, car l'ordre de la fonction du serveur est hors de mes dossiers. | Vrai |
| 2 | Marie est entrée par ce lien et le retouche plus tard, comme raccourci. Cela peut arriver pendant la session, après une relance ou sur un autre appareil. Fait établi par la sonde de la revue. | Faux |
| 3 | Marie est entrée ailleurs pendant que ce téléphone jouait le défi. Au geste suivant ici (une réponse, « Texte suivant », le bilan), l'état relu rouvre le lien. Sonde de la revue. | Faux, en général |
| 4 | Cas qui dépend de l'ordre du serveur, que je n'ai pas lu : un membre ouvre un lien pris par un autre, ou échu. | Faux s'il a servi à un autre |

Le téléphone reconnaît le cas 3, et le cas 2 pendant la session seulement. Après une relance, le cas 2 ressemble au cas 1. Le texte doit donc être vrai partout.

**Le texte juste, cas par cas : le même pour les quatre.**
```
Tu es déjà dans Chez Thomas
Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien.
[            Continuer            ]
```
- **Cas 1.** Paul, ou Thomas, comprend qu'il n'a rien pris : l'invitation reste comme elle était.
- **Cas 2.** Marie comprend qu'elle n'a rien à faire ici. « Continuer » la mène au jeu.
- **Cas 3.** Le titre explique pourquoi le défi a disparu : elle est déjà dans le cercle.
- **Cas 4.** La phrase est vraie aussi, quel que soit l'ordre du serveur.

Le titre et le bouton ne changent pas. Seule la clé `ENTREE.dejaMembre.texte` change.

**Hauteur.**
- Le texte passe de 60 à 67 signes. Il tient sur deux lignes dans les deux versions, d'après le calcul.
- Le titre fait 76 signes au plus, avec un nom de cercle de 60 signes (`maxlength` de 5.1).
- Un écran seul plus chargé tient déjà : celui de D-115 point 18 mesurait 309 points sur 647.
- D-112 tient, d'après le calcul : ce n'est pas mesuré. À mesurer à 360 × 640, avec un nom de 60 signes.

**Options écartées :**
- **Couper seulement « Il n'a pas servi. ».** C'est vrai, mais Thomas n'a plus de réponse à « ai-je gâché mon invitation ? ».
- **« Tu n'as rien à faire. ».** C'est vrai, mais « Continuer » le dit déjà.
- **Une variante pour le cas 3, que le téléphone reconnaît (« Tu y es entré entre-temps. »).** Elle est vraie, mais le cas est rare et le titre dit l'essentiel. Elle coûterait une clé et un test de plus.
- **Un drapeau du serveur « lié à toi ».** C'est un changement de contrat pour une seule phrase.
- **Aller tout droit à Aujourd'hui dans le cas 2.** Ce n'est possible que pendant la session, donc l'écran changerait d'une fois à l'autre.

**À construire :**
- Les mots.
- Les faux serveurs des deux fichiers de tests répondent « déjà membre » (revue, constat 3). Les cas 2 et 3 doivent montrer le nouveau texte.
- Pour un lien que ce téléphone suit, « déjà membre » conclut le défi comme rejoint : pas de phrase, ni tout de suite ni au lien retouché (revue, remarque 7). Contre-épreuve : si c'est lu comme un arrêt, la phrase sort et le test échoue.

**Serveur :** rien à changer.

**Décisions touchées :**
- Aucune entrée du journal n'est modifiée. Seule la lettre de `mots-etape2.md`, partie 1 a, change ; ces mots étaient proposés, non relus.
- Précise D-118 7 d : pour un lien suivi, « déjà membre » est un signe d'entrée, comme un cercle nouveau.
- Ma réponse 4 de l'avis précédent tombe. Avec le vrai serveur, un joueur entré ailleurs reçoit « déjà membre », jamais « déjà servi ». Il n'y a rien à construire pour elle. 5.14 tient, avec ses mots (D-014), et dit vrai quand quelqu'un d'autre a pris le lien.

## Question 2. Le premier dessin

**Recommandation : oui, l'écran vide est acceptable, à trois conditions.** C'est l'« écran d'attente » de la revue. Je l'appelle « écran vide » pour ne pas le confondre avec l'attente de 1.13.
Raison : ma règle visait à éviter qu'une ligne pousse l'écran sous les yeux du joueur. Un écran sans mot ne pousse rien, et le jeu attend déjà ainsi partout (`ecrans/entree.js`, `attente` : « un écran vide, sans mot »).

1. **L'écran est vraiment vide.**
   - On voit la barre des onglets, Aujourd'hui allumé, et un corps sans mot, marqué « occupé » pour VoiceOver. On ne voit ni l'étape d'avant ni aucun autre écran.
   - Ce n'est pas le cas dans la copie lue. Quand la phrase est due, la réponse gardée d'Aujourd'hui est effacée (`direLaPhrase`, puis `oublierAujourdhui`). Ensuite `app.js` dessine l'état avant de charger Aujourd'hui (l. 180-186).
   - Sans réponse gardée, l'onglet dessine l'écran provisoire : « Bientôt ici. Cette partie du jeu arrive avec une prochaine mise à jour d’Elenchos. » (`ecrans/aujourdhui.js`, l. 167 ; `ecrans/socle.js`, `provisoire`). Son titre prend la main de VoiceOver.
   - Je l'ai lu, pas joué. La revue parle d'un écran vide : une capture tranchera. Si c'est « Bientôt ici », c'est faux et il faut corriger.
2. **VoiceOver se pose sur le titre du premier écran qui a du contenu**, comme à tout changement d'écran.
   - Dans `app.js` (`rendre`), la main ne bouge que si le nom de l'écran change.
   - L'écran vide et Répondre portent le même nom (« jeu:aujourdhui »). Un écran vide sans titre peut donc absorber ce changement : la phrase ne serait pas lue en premier.
   - C'est déduit du code, pas joué.
3. **Le test regarde chaque dessin, du geste jusqu'à la phrase.**
   - Seuls sont permis l'écran vide sans mot et un écran qui porte la phrase.
   - Jamais « Bientôt ici », jamais l'étape d'avant, jamais Répondre ou l'attente sans la phrase.
   - Contre-épreuves : l'étape d'avant gardée ; l'écran provisoire.

**Durée :** le temps d'un appel à `GET /api/aujourdhui`, la route la plus lourde (`ecrans.js`, l. 60-61). On n'ajoute ni roue ni mot : aucun écran vide du jeu n'en a. S'il en faut, c'est une décision pour tout le jeu, avec la Direction artistique.

**Options écartées :**
- **Garder l'écran d'avant, bouton grisé, jusqu'à la réponse d'Aujourd'hui.** Ce serait vraiment un seul dessin. Mais cela change la façon dont tout écran change (`app.js`), pour un cas rare. Et un bouton grisé pendant deux demandes donne lui aussi l'impression d'un écran bloqué.
- **L'étape d'avant, puis la phrase.** C'est la poussée que la règle évite. Et si l'étape relue est Deviner, la phrase va ailleurs.
- **La phrase seule sur l'écran vide.** Elle bougerait quand la ligne de l'en-tête arrive au-dessus d'elle, ou descendrait dans la ligne d'avis sur Deviner.

**Décisions touchées :** aucune n'est modifiée.
- Cela précise mon avis `defi-arrete-lien-rangee-ux.md` (« Quand ») : « une seule fois » veut dire « un seul dessin avec du contenu ».
- D-117 3 b, tel que D-118 9 c le modifie, tient : l'écran vide n'est ni Répondre ni l'attente.

## Question 3. L'ancien lien retouché

**Recommandation : non, pas de phrase dans ce cas.** Ma réponse 3 b de l'avis précédent règle déjà ce cas : au lien retouché, relever les cercles ; si un cercle est nouveau depuis la fin du défi, pas de phrase. La revue a joué `51c6259`, construit avant cette réponse.
Raison : sinon on dit « Il faudra une nouvelle invitation » à quelqu'un qui vient d'entrer avec une nouvelle invitation. C'est le cas de Marie.

**Ce que voit le joueur, selon ce qu'il a fait de la nouvelle invitation :**
- **Son défi est en cours.** Le serveur répond « Un défi à la fois » avant de lire l'ancien lien (`routes/entree.ts`, l. 366). Le joueur voit le bandeau, puis la ligne du défi en cours. Pas de phrase, et rien à construire.
- **Il est entré, ici ou ailleurs.** Un cercle est nouveau : Aujourd'hui, sans phrase.
- **Le second défi s'est arrêté aussi, sans entrée.** Aucun cercle n'est nouveau : la phrase revient, et elle est vraie.
- **Le relevé des cercles échoue.** Pas de phrase.
- **Après une relance.** Rien n'est gardé, et le joueur voit « Ce lien ne marche pas » : c'est une limite déjà acceptée.

**La phrase redite reste** quand aucun cercle n'est nouveau. Elle est vraie, et toucher l'invitation pour arriver sur Aujourd'hui sans un mot ferait penser à une panne.

**Ce qu'on perd :** un cercle que le joueur crée lui-même fait aussi taire la phrase. C'est la règle de D-118 7 d : un silence, jamais une phrase fausse.

**Options écartées :**
- **La règle à la lettre, sans relevé** (le code de `51c6259`) : elle est fausse ici.
- **Ne jamais redire la phrase au lien retouché** : déjà écarté dans mon avis précédent, parce que le silence ferait penser à une panne.
- **Le serveur dit pourquoi le lien est mort** : c'est une donnée de plus, voie déjà écartée (D-118 7 d).

**À construire :** ma réponse 3 b précédente, telle quelle.
- Test de la remarque 10 : un vrai arrêt, la phrase ; puis une nouvelle invitation et « Rejoindre » ; puis l'ancien lien retouché : Aujourd'hui sans phrase. Contre-épreuve : sans relevé au retouché, la phrase sort et le test échoue.
- Second test : nouvelle invitation en cours, puis ancien lien retouché : « Un défi à la fois », pas de phrase.

**Décisions touchées :** aucune n'est modifiée. Cela confirme D-118 7 d étendu au lien retouché (mon avis précédent, réponse 3 b).

## Question 4. N13 au premier texte

**Recommandation : non, je ne confirme pas.** Ma réponse 2 de l'avis précédent tient.
- Pour un lien que ce téléphone suit, « lien échu » en réponse au premier texte est un arrêt comme les autres.
- Le téléphone relève les cercles, puis montre Aujourd'hui avec la phrase, ou 5.1 pour un compte sans cercle.
- La revue a lu `51c6259`, construit avant cette réponse. Dans cette copie, `envoyer` montre encore N13 (`ecrans/entree.js`, l. 353 à 356).

Raison : au premier texte, le serveur répond aussi « lien échu » pour un lien effacé parce que son invitant est parti (`routes/entree.ts`, l. 591 et 595). N13 nommerait alors un invitant parti. Seule la phrase est vraie dans les deux cas (D-117 3 d).

**« Jamais N13 » ne vise pas 5.14.**
- **« Déjà servi » au premier texte.** Quelqu'un d'autre a pris le lien avant la première réponse. 5.14 dit vrai et nomme un invitant encore là : son invitation existe toujours, et elle disparaîtrait avec lui (D-115 point 18). 5.14 reste, comme une fin déjà dite, sans phrase ensuite.
- **« Déjà membre » au premier texte.** Le serveur refuse (« étape incorrecte », l. 592). L'état relu rouvre le lien, et c'est l'écran de la question 1.
- **Lien que ce téléphone ne suit pas** (l'invité sans compte, à la carte). N13 reste, comme le laissait mon avis précédent.

**Ensuite :** le lien est noté « phrase dite ». S'il est retouché, la phrase revient, sous la garde de la question 3.

**Ce qu'on perd :** « Demandes-en une nouvelle à Thomas », quand le lien a vraiment échu pendant le premier texte. Ce cas suppose de l'avoir ouvert dans ses dernières minutes, et le joueur sait qui le lui a envoyé.

**Options écartées :**
- **N13, le choix du constructeur.** Il peut nommer un invitant parti. Et « pendant 7 jours » donne une cause peut-être fausse. Contraire à D-117 3 d.
- **Rouvrir le lien pour que le serveur distingue « échu » (N13, alors vrai) d'« inconnu » (la phrase).** C'est plus précis, mais cela donne deux textes pour un même arrêt, contre D-117 3 c (« les mêmes mots pour tous les arrêts »).

**À construire :** comme ma réponse 2 précédente.
- Test : lien suivi, « lien échu » au premier texte, puis la phrase ; au lien retouché, la phrase de nouveau.
- Contre-épreuve : si N13 sort, le test échoue.
- Pour un lien non suivi, N13 reste.

**Décisions touchées :** aucune n'est modifiée.
- D-117 3 c et 3 d tiennent, et la construction les rejoint.
- D-118 7 a tient : aucun écran n'a dit la fin avant la phrase.
- Cela corrige le choix d'exécution 2 du constructeur.

## Décisions touchées, en bref

- **Q1 :** la lettre de `mots-etape2.md` 1 a (mots proposés) ; D-118 7 d précisé (« déjà membre » vaut entrée) ; ma réponse 4 précédente retirée.
- **Q2 :** aucune ; mon avis « Quand » précisé.
- **Q3 :** aucune ; D-118 7 d au lien retouché, confirmé.
- **Q4 :** aucune ; D-117 3 c et 3 d tiennent.
- Aucune réponse ne demande de changer le serveur.

## Limites et doutes

- **Ce que j'ai lu.**
  - Le journal par extraits : en-tête, D-112, D-115 point 18, D-117 points 3 et 4, D-118 points 7 à 11. `docs/projet.md` en entier, et `docs/vision.md` par une recherche (rien sur les liens).
  - La fonction du serveur `cloison_etat_lien` est hors des dossiers permis : l'ordre entre « déjà membre », « servi » et « échu » n'est pas lu. Le texte de la question 1 reste vrai quel que soit cet ordre.
- **À vérifier contre le vrai serveur :**
  - l'invitant qui ouvre son propre lien voit-il cet écran (cas 1) ?
  - que voit un membre qui ouvre un lien pris par un autre, ou un lien échu (cas 4) ?
- **« Bientôt ici ».**
  - Cet écran passe sans doute aussi à chaque ouverture du jeu, avant la première réponse d'Aujourd'hui. C'est lu dans le code, pas joué, et c'est antérieur à cette phase.
  - Après la fusion avec le lot A, il faut revérifier ce que l'onglet dessine sans réponse gardée.
- **Sans réseau au moment de l'arrêt :** l'écran vide reste, avec le message du réseau, et la phrase attend son retour. C'est rare ; à écrire dans les limites.
- **Un doute hors du premier texte, non lu, non joué.**
  - Cas : un défi de compte qui atteint ses 7 jours pendant qu'il est ouvert, après le premier texte.
  - Si le lien rouvert répond « échu » ou « déjà servi », N13 ou 5.14 s'affiche au lieu de la phrase.
  - Si c'est le cas, pour un lien suivi déjà lié au joueur, ces deux réponses devraient se lire comme un arrêt.
- **Après une relance**, un membre qui retouche l'ancien lien mort voit « Ce lien ne marche pas ». C'est une limite déjà acceptée.
- **À essayer avec de vraies personnes :**
  - l'invitant qui touche son propre lien : « Ton invitation marche-t-elle encore pour Marie ? ». C'est le test de « L'ouvrir ne change rien. » ;
  - un membre qui se sert du lien comme raccourci : « Que s'est-il passé ? » ;
  - l'écran vide avant la phrase : se voit-il, et se lit-il comme une panne ? Cela se mesure seulement sur un vrai téléphone, avec un vrai réseau.

**Fichiers lus.** Je n'ai modifié aucun fichier.
- `.claude/agents/ux.md`, `CLAUDE.md`
- `docs/decisions.md` (extraits cités), `docs/projet.md`
- `docs/etape-6/rapports/defi-arrete-lien-cinq-questions-ux.md`, `docs/etape-6/rapports/lot7-ecrans-phase6-revue-code.md`, `docs/etape-6/rapports/lot7-ecrans-phase6-construit.md` ; une recherche dans `docs/etape-6/rapports/defi-arrete-lien-rangee-ux.md`
- Dans `(copie du lot 7 écrans) jeu/public/` : `textes/entree.js`, `textes/compte.js` (extrait), `textes/accueil.js` (extrait), `ecrans/entree.js`, `ecrans/compte.js` (l. 60-130, 440-1019), `ecrans/aujourdhui.js` (l. 1-180), `ecrans/socle.js` (`provisoire`), `ecrans/cercles.js` (5.1, extrait), `ecrans.js` (l. 36-75), `ecran.js` (l. 20-150), `app.js` (l. 121-215)
- Dans `(copie du lot 7 écrans) jeu/src/serveur/routes/` : `entree.ts` (l. 1-60, 125-414, 440-640) ; une recherche dans `compte.ts` et `cercles.ts`
