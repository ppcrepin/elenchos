# La fiche de l'App Store, corrigée après Cohérence et UX : le rapport de Juridique

*Recopié par l'orchestrateur, d'après le second rapport de Juridique du 26 décembre 2026.*

*26 décembre 2026. Juridique. Travail de la seconde passe, d'après `docs/etape-6/rapports/fiche-et-boite-contact-coherence.md` (Cohérence), `docs/etape-6/rapports/fiche-ligne-portrait-ux.md` (UX), les arbitrages de l'orchestrateur et l'avis de la Direction artistique sur les captures (`docs/etape-6/rapports/captures-jeu-complet-da.md`). Rien n'est commité. Rien n'est encore relu par le Vérificateur.*

## En bref

- **La ligne du portrait** dit maintenant « sur de grandes tensions » au lieu de « huit », et « Seul ton cercle le voit ». J'ai vérifié « Seul » dans le code : personne hors du cercle ne voit le portrait d'un joueur, pas même l'invité pendant son défi.
- **La ligne du dimanche** dit « les titres de la semaine », et Le Fidèle est celui « qui a répondu à chaque texte ».
- **La boîte de contact** est présentée partout comme une habitude proposée au porteur, et non comme un choix fait à sa place.
- **Le guide** porte la nouvelle description mot pour mot en 4.5 c. Ses parties 1.2 et 1.9 suivent.
- **La partie 2.1 de `sortie/juridique.md`** était en retard sur le jeu, et pas seulement au futur. Je l'ai réalignée par copie du code.
- **La partie 2.2 de la fiche** porte le choix de la Direction artistique : ni portrait ni Le Cercle en vitrine pour la version 1.0.
- **La petite ligne de la capture 1** devient « Tu donnes ton avis. », comme UX l'a choisi.
- **Les longueurs** sont recomptées : la description fait 1 502 signes, 1 583 octets et 286 mots. La limite est de 4 000.

## 1. Les écarts, un par un, et ce qui a été fait

### Arbitrage 1 : le nombre de tensions (Cohérence, écart 1)

- **Ce qui est fait.** La description dit « où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté ».
- **Partie 3 de la fiche.** Une ligne « Le nombre de tensions » y est ajoutée. Si le porteur tranche entre sept et huit, les deux lignes de « Qui, durée, droits » qui disent « huit » changent dans la même version de l'application. La première est dans « Qui voit quoi », la seconde est la ligne des totaux de « Pourquoi ». La description peut alors reprendre le nombre, dans la même version.
- **La liste des sources** dit pourquoi le nombre est absent (D-081 point 5, D-097 point 4, D-104 point 4).

### Arbitrage 2 : « Seul ton cercle le voit » (UX, correction 1)

**Retenu, car c'est vrai.** Voici ce que j'ai vérifié dans le code.

- **Les routes qui servent le portrait d'un autre joueur** sont au nombre de trois. Toutes exigent d'être membre du cercle.
  - `jeu/src/serveur/routes/cercles.ts`, `cercleVu` : il lit les portraits des `membres` du cercle où le joueur a sa `place`.
  - `jeu/src/serveur/routes/proche.ts`, `procheVu` : il rend `null` pour un cercle qui n'est pas le sien ou pour un membre qui n'en est pas, ou plus.
  - `jeu/src/serveur/routes/deviner.ts`, `lireCurseursVus` : il donne les curseurs des auteurs possibles, qui sont des membres des cercles du joueur.
- **L'invité pendant son défi.** `GET /api/entree/bilan` (`routes/entree.ts`) ne rend que les curseurs du joueur de la session, plus le pseudo de qui l'invite et la forme du score. L'écran du bilan (`jeu/public/ecrans/entree.js`, autour de la ligne 1090) ne montre que ces curseurs-là. L'invité voit les trois réponses de qui l'invite, jamais son portrait.
- **`moi.ts`** ne rend que son propre portrait.
- **Le jeu dit déjà « Seul ».** « Qui, durée, droits », en bref : « Seul ton cercle les voit, ainsi que le portrait qu'elles dessinent ». La liste des sources de la fiche cite cette phrase et la vérification.
- **Pourquoi « Seul » n'entre pas en conflit avec la phrase des réponses.** La description dit plus bas « Seuls ton cercle et les proches que tu invites voient tes réponses ». Ce sont les réponses, pas le portrait. Les deux lignes sont exactes, et leur différence l'est aussi.

### Arbitrage 3 : Le Fidèle (UX, correction 2)

- **Ce qui est fait.** La ligne dit : « Le dimanche, le cercle reçoit les titres de la semaine : Le Devin, qui a le mieux deviné ; Le Mystère, qui a le plus surpris ; Le Fidèle, qui a répondu à chaque texte. »
- **La note de source** dit pourquoi. Le jeu dit « cette semaine » pour chacun des trois titres (`revelation.js`, `titres`). Pour Le Fidèle, il dit « a répondu à chaque texte cette semaine » (`titres.fidele`).

### Arbitrage 4 : l'exemple « sécurité et liberté » et la règle 4 des captures

- **Ce qui est fait.** La règle 4 (2.1) vise désormais le sujet d'un texte montré à l'image, pas l'exemple d'une tension.
- **Pourquoi l'exemple reste.** « Entre sécurité et liberté » nomme deux valeurs que chacun défend, sans placer personne.
- **Une phrase ajoutée.** La règle 4 va plus loin que le garde-fou 3 (D-074 point 5), qui ne vise que les deux week-ends de vote. C'est l'écart 4 de Cohérence, qui demande que ce point soit écrit au journal.
- **L'avis de 2.2 ne se contredit pas.** Il demande des tensions peu chargées si le portrait est un jour montré. Cela porte sur les barres d'une image, pas sur l'exemple de la description.

### Arbitrage 5 : la boîte de contact (Cohérence, écarts 2 et 3)

La boîte est présentée partout comme une habitude proposée, avec ce qui se passe si le porteur refuse.
- **`sortie/juridique.md`, « Pour vous ».** La ligne commence par « proposée le 26 décembre 2026 : ». La liste s'appelle déjà « habitudes proposées par l'équipe ».
- **`sortie/juridique.md`, note sous « Engagements nouveaux ».**
  - « Par délégation » est retiré. La note dit : « l'équipe garde la promesse et propose au porteur une autre habitude […]. C'est une proposition, pas un choix fait à sa place ». Elle cite D-076 point 4 et D-102 point 3.
  - Elle ajoute : si le porteur refuse ce rythme, c'est la phrase publiée qu'il faut changer, dans le code et dans 2.1, avec une nouvelle version de l'application.
- **`sortie/echeances.md`, ligne de la boîte.**
  - Colonne « Quand » : « choix de l'équipe le 26 décembre 2026 ; si le porteur accepte l'habitude, premier ménage début avril 2027, puis chaque trimestre ».
  - Texte : « Choix de l'équipe : garder la promesse « un an au plus », et proposer au porteur un geste trimestriel », avec le cas du refus.
- **L'en-tête de la fiche** ne parlait pas de la boîte : rien à changer.
- **La ligne au porteur** est la partie 3 de ce rapport.

### Arbitrage 6 : « Peu à peu » ou « Over the weeks » (Cohérence, écart 9)

Une phrase est ajoutée à la liste des sources de la fiche.
- **Laquelle fait foi.** Sur la page publique, « Peu à peu » fait foi. Elle parle au futur joueur, à qui le jeu dit « Chaque réponse le précise » et « environ trois mois ». Sur cette page, « avec les semaines » se lirait comme un délai.
- **Pourquoi les deux tiennent.** Le portrait est calculé dès l'entrée et bouge à chaque réponse. La barre avance dès les premières semaines.
- **Les notes au relecteur ne changent pas.** Le relecteur ne joue que quelques jours.

### Arbitrage 7 : les documents à aligner

**a) Le guide, 4.5 c, 1.2 et 1.9** (`docs/etape-6/pas-a-pas-app-store.md`)
- **4.5 c** porte la nouvelle description, copiée de la fiche par script. J'ai vérifié qu'elle est identique, octet pour octet. L'avertissement « Ce texte peut changer… collez celui du message de 1.9 » est retiré. À sa place : « C'est celle du jeu complet, copiée de la fiche : collez-la telle quelle. »
  - L'ancien bloc du guide disait encore « Le Fidèle, qui a répondu chaque jour ». Il n'avait pas la ligne du portrait.
- **1.2** dit désormais :
  - les quatre images se refont sur la nouvelle version ;
  - les images 1 à 3 montrent de vrais textes déjà révélés à tout le monde, jamais le texte du jour, et par défaut ceux des deux premiers jours ;
  - aucun nom de député, de parti ni d'autre vraie personne n'y figure.
- **1.9.** Le message « tout est prêt » ne donne une description que si elle a changé depuis le guide. Sinon, le porteur colle celle de 4.5 c.
- **L'historique du guide** a une entrée datée.
- **Le rappel d'avril 2027 (écart 6 g) n'est pas dans le guide, exprès.** Le guide n'a pas de liste de gestes récurrents d'après la sortie : sa partie 6 est une suite de gestes faits une fois, le jour de la publication. Y glisser un ménage trimestriel, qui n'est encore qu'une proposition, mélangerait les deux. Le rappel est déjà dans « Pour vous » (`sortie/juridique.md`) et dans `sortie/echeances.md`. S'il est accepté, sa place est le chemin (partie 4 de ce rapport).

**b) `docs/etape-6/mots-jeu-entier.md`, 11.1, dernier paragraphe**
- La ligne retenue remplace l'ancienne proposition, avec un renvoi à la fiche, qui fait référence.
- Une note en italique dit ce qui change. « Avec les semaines » se lirait comme un délai. Les deux tensions suivies de points de suspension sont remplacées par un seul exemple. « Seul » est ajouté.
- Correction en cours de route : j'avais d'abord écrit que « égalité et mérite » n'est pas un libellé du jeu. C'est faux : il l'est (`commun.js`, ligne 59). J'ai corrigé la note avant ce rapport.

**c) `docs/etape-6/sortie/juridique.md`**
- **« Limites », risque 2.** Il dit désormais :
  - le jour de la vidéo, avant 17h, le porteur répond, puis se déconnecte ;
  - « Quitter », et « Tout effacer » depuis « Nomme ton cercle » ;
  - avant ces deux gestes, la lecture de trois lignes dans Réglages : « Pseudo », « Connexion » dit Google, et la ligne des cercles dit Cercle de démonstration (guide, 3.5) ;
  - puis la preuve, sans filmer : « J'ai déjà un compte » avec Google doit répondre qu'aucun compte Elenchos n'est lié ;
  - sur l'iPad : sans « Quitter », avec la même lecture des trois lignes (guide, 3.6).
  - L'ancien libellé « Cercles : Cercle de démonstration », sur deux lignes, est retiré.
- **2.1 était bien au futur, et plus en retard encore.** Je l'ai comparée au code par un export de `REGLAGES.n6`.
  - Elle disait « Avec une prochaine mise à jour, ton cercle verra », et « Pour l'instant, personne d'autre que toi ne le voit ».
  - « En bref » n'avait pas « ainsi que le portrait qu'elles dessinent ».
  - Il manquait sept lignes que le jeu porte, et plusieurs autres étaient d'une forme ancienne :
    - la marque de la carte non acceptée ;
    - la marque de départ d'un cercle ;
    - la note de 35 jours ;
    - l'effacement des tempéraments ;
    - ce qu'un cercle rejoint voit d'avant ;
    - « Dans Moi, ton portrait bouge dès ta réponse du jour… » ;
    - « Ses surprises ».
  - Le crochet de « Quitter » était encore posé, alors que le code porte la ligne.
  - **Ce qui est fait.** J'ai remplacé le corps de 2.1 par le texte du code, mot pour mot, apostrophes droites et espaces simples. J'ai gardé les deux têtes de section qui portent des renvois (« Âge », « Mentions légales ») et le seul crochet encore utile (le Mac). Une note datée dit d'où vient le texte. L'exception de la ligne « tant que quelqu'un y est encore » tombe, puisque le code la porte.
  - **Aucun mot du jeu n'est changé.** La page publique, fabriquée par le serveur à partir du code, était déjà juste. Seule notre copie de travail était fausse.
- **Les deux phrases liées, même document** (lignes 64 et 259, signalées par Cohérence). « En bref, pour l'équipe » et la ligne du tableau des temps disent maintenant le présent. Seuls restent au futur les totaux tirés des réponses et le code par e-mail.

**d) `docs/etape-6/sortie/fiche-app-store-technique.md`**
- **Les trois « à ratifier »** (catégorie, pays, iPad) disent « ratifié par D-083 point 1 ».
- **Partie 5, point 4.** La demi-phrase de la preuve est ajoutée : « Puis la preuve, sans filmer : « J'ai déjà un compte » › « Continuer avec Google » doit dire « Aucun compte Elenchos n'est lié à ce compte Google. » (guide, 3.5, geste 9). »
- **La ligne des captures** (partie 4) suit la Direction artistique. Les légendes 2 et 3 ne changent pas, et la petite ligne de la légende 1 devient « Tu donnes ton avis. » (UX). Ni le portrait ni Le Cercle ne sont montrés en 1.0. Les écrans sont pris en 414 × 736 points, puis posés sur l'image du plus grand iPhone.
- L'en-tête est daté.

**e) Les renvois (Cohérence, écart 7)**
- Fiche 2.2 : D-112 point 2 devient **D-115 point 7**. Le point 7 est « L'écran principal du Cercle ne montre plus de barres », et c'est lui qui décrit « Où chacun se place ».
- « Rien n'est commité » se trouvait dans mon premier rapport, pas dans un fichier du dépôt : il n'y a rien à retirer dans le dépôt.

**f) La règle « jamais un des trois textes d'entrée » (Cohérence, écart 4)**
- La règle 1 de 2.1 dit maintenant qu'aucune décision ne la pose, qu'elle est cohérente avec le parcours d'entrée (D-006), et qu'elle est à écrire au journal.
- Elle dit aussi pourquoi elle compte : un seul trio de textes d'entrée sert à tous les cercles (D-065 point 2 ; `produit.md`, règle 15).

### Arbitrage 8 : les longueurs

Je les ai recomptées avec le même script. Il redonne bien les anciens chiffres, 1 309 signes, 1 381 octets et 250 mots.
- La description fait **1 502 signes, 1 583 octets et 286 mots**, pour une limite de 4 000. Le tableau de la fiche est à jour.
- Le bloc du guide 4.5 c est identique à celui de la fiche.

### L'ajout de l'orchestrateur : le choix de la Direction artistique sur les captures

**1. Fiche, 2.2, et la note de la capture 4.**
- **Le titre de 2.2** devient « l'avis de Juridique, puis le choix de la Direction artistique ».
- **En tête de 2.2**, un paragraphe donne le choix : ni le portrait ni Le Cercle dans les images de la version 1.0. Il sera revu après le 2 mai 2027, avec une nouvelle version, et le candidat sera alors le portrait de « Toi ». Le paragraphe donne aussi :
  - les raisons, le portrait comme boussole électorale et Le Cercle pour des raisons visuelles ;
  - l'exactitude, puisque la description présente le portrait ;
  - la mise en garde sur « Le Mesuré ».
- **Mon avis précédent** reste, pour la version d'après le 2 mai 2027. Une phrase dit qu'il plaçait Le Cercle en premier pour une raison juridique, et que la Direction artistique l'écarte pour des raisons visuelles : ce n'est pas une contradiction.
- **La puce « L'outil »** dit que Front-end a réécrit l'en-tête de l'outil sur une autre branche. À la fusion, la raison écrite doit être ce choix de vitrine, et non plus l'absence du portrait. Je n'ai pas touché l'outil.
- **La note de la capture 4** dit qu'elle reste l'écran des titres pour la version 1.0. Ni le portrait ni Le Cercle ne sont montrés, par choix et non plus parce qu'ils manquent. Le choix est à revoir après le 2 mai 2027.
- **La petite ligne de la capture 1** : voir le point 4 ci-dessous, posé après le choix d'UX.

**2. L'écran pris en 414 × 736, posé sur l'image du plus grand iPhone : fidèle.**

> Oui. C'est la mise en page réelle de l'application sur des iPhone qu'elle accepte : elle demande iOS 15 au plus bas, vérifié dans `jeu/ios/App/App.xcodeproj/project.pbxproj` et `CapApp-SPM/Package.swift`. Cela inclut l'iPhone 8 Plus, ainsi que les 6s Plus et 7 Plus, à 414 × 736 points. Rien n'est ajouté ni retiré. Le joueur du plus grand iPhone ne voit qu'un peu plus d'espace vide.

- **Ce qui vient de mémoire**, faute d'accès aux pages d'Apple :
  - les captures doivent montrer l'application en usage, et peuvent porter des légendes et un cadre (règle 2.3.3) ;
  - elles ne doivent pas tromper sur ce que fait l'application (2.3.1) ;
  - je ne connais aucune règle qui exige que l'écran soit pris sur l'appareil de l'emplacement ;
  - 1290 × 2796 est une taille acceptée pour l'emplacement 6,9 pouces.
- **Deux conditions.**
  - Ne pas dessiner autour de l'écran le cadre d'un appareil d'Apple. Les règles d'identité d'Apple s'appliqueraient alors, de mémoire. La planche actuelle pose un écran arrondi, avec filet et ombre, sans image d'iPhone.
  - Les vrais textes doivent tenir à 414 points de large. Le contrôle de l'outil le vérifie, et la règle 6 de 2.1 (l'étiquette et la mention de l'IA à l'écran) reste tenue.

**3. La ligne au porteur sur les images.** Voir la partie 3.

**4. La petite ligne de la capture 1, choisie par UX** (`docs/etape-6/rapports/captures-ligne-capture-1-ux.md`). J'ai appliqué les deux changements de sa partie « Ce qui change dans la fiche », mot pour mot.
- **Ligne 1 du tableau.** « `1-question-du-jour` (Répondre, l'écran du texte) | Chaque jour, un vrai texte de l'Assemblée. | Tu donnes ton avis. »
- **Phrase de clôture.** « Les légendes 2 et 3 ne changent pas. Celle de la capture 1 garde sa ligne forte, et sa petite ligne devient « Tu donnes ton avis. » : l'écran montre le texte et le bouton « Donner mon avis », pas la raison (Direction artistique, `rapports/captures-jeu-complet-da.md`, partie 1). L'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. »
- **En-tête.** Une ligne datée est ajoutée.
- **Fiche technique.** La ligne des captures donne la même petite ligne.
- **Recopie.** Je n'ai pas touché `jeu/outils/legendes-app-store.ts`, où Front-end recopie la ligne dans `LEGENDES`.
- **Lu sous l'angle de Juridique.** « Tu donnes ton avis. » ne nomme ni parti ni personne, et ne promet rien. Elle restera vraie avec les questions de campagne.

## 2. Fichiers modifiés

- `docs/etape-6/sortie/fiche-app-store-textes.md` :
  - les en-têtes ;
  - la description et sa longueur ;
  - les sources : Le Fidèle, le portrait, la vérification de « Seul », « Peu à peu » ;
  - « Pourquoi une ligne sur le portrait » ;
  - partie 2 : la ligne 1 du tableau des légendes et la phrase de clôture (UX) ;
  - la note de la capture 4 ;
  - 2.1, règles 1 et 4 ;
  - 2.2 : le choix de la Direction artistique, D-115 et l'outil ;
  - partie 3 : le guide et le nombre de tensions.
- `docs/etape-6/sortie/fiche-app-store-technique.md` :
  - l'en-tête ;
  - les trois « à ratifier » ;
  - la ligne des captures ;
  - la preuve en partie 5, point 4.
- `docs/etape-6/sortie/juridique.md` :
  - « Pour vous » ;
  - « En bref, pour l'équipe » ;
  - 2.1, réalignée sur le code ;
  - la ligne du tableau des temps ;
  - la note de la boîte ;
  - « Limites », risque 2.
- `docs/etape-6/sortie/echeances.md` : la ligne de la boîte.
- `docs/etape-6/pas-a-pas-app-store.md` : 1.2, 1.9, 4.5 c et l'historique.
- `docs/etape-6/mots-jeu-entier.md` : 11.1, dernier paragraphe, et sa note.

Non modifiés : `docs/etape-6/chemin-app-store.md` et `jeu/outils/captures-app-store.ts`, comme demandé. Aucun code. D'autres agents ont modifié en même temps `docs/etape-6/sortie/alerte-du-nettoyage.md`, `docs/etape-6/sortie/note-mise-en-ligne.md` et `jeu/CONTRAT.md`. Pendant ma passe, un fichier non suivi, `docs/etape-6/sortie/captures-textes.json`, est apparu, puis n'est plus apparu comme non suivi : un autre agent l'a soit commité, soit retiré. Aucun n'est de moi, et je ne les ai pas ouverts. À trier au commit.

## 3. Les lignes pour le porteur

**La ligne principale.** C'est celle de Cohérence (écart 3), adaptée aux mots retenus : « seul le cercle », « qui a répondu à chaque texte ». Elle ne contient aucun nombre de tensions.

> Nous avons fait deux choix sans vous, sur la page de l'App Store, publiée à votre nom. Vous pouvez les renverser. Un : elle dira que les réponses dessinent peu à peu un portrait, et que seul le cercle le voit. Deux : Le Fidèle y sera, comme dans le jeu, « qui a répondu à chaque texte ». Nous vous proposons aussi une habitude. La page de confidentialité promet qu'un message reçu à votre adresse de contact n'y reste pas plus d'un an après la réponse. Pour que ce soit vrai, il faudrait faire le ménage de cette boîte chaque trimestre, et non une fois par an : quelques minutes, à partir d'avril 2027. Si ce rythme ne vous va pas, dites-le-nous : c'est alors la phrase publiée qu'il faudrait changer.

**La ligne sur les images.** C'est celle de la Direction artistique, que je retiens telle quelle. Elle est exacte, elle tient en trois phrases et elle ne contient aucun code.

> Les images de l'App Store ne montrent pas le portrait. Pendant la campagne, il ressemblerait à un test politique. La description le présente.

- **Une quatrième phrase est possible**, au choix de l'orchestrateur, pour dire que le choix n'est pas définitif : « Nous le reverrons après le second tour. »
- **« Test politique » convient ici.** C'est un message au porteur, pas un texte publié. La page publique, elle, évite le mot « politique ».
- **La ligne facultative de la Direction artistique sur la taille des écrans** (« Les écrans des images sont pris sur un iPhone un peu plus court… ») est exacte au regard de ce qui précède.

## 4. Ce qui doit changer dans le chemin (tenu par l'orchestrateur ; je n'y ai pas touché)

- **3.5, puce « La boîte de contact »** (ligne 199). « Juridique tranche avant l'envoi : un geste plus fréquent, ou une promesse reformulée » devient, par exemple : « L'équipe garde la promesse et vous propose un ménage chaque trimestre, à partir d'avril 2027. Si ce rythme ne vous va pas, c'est la phrase publiée qu'il faudrait changer. » Le choix vous est dit en une ligne.
- **3.6** (lignes 204 à 207). Les quatre puces sont au passé de l'état d'avant :
  - la description parle désormais du portrait ;
  - Le Fidèle suit le jeu ;
  - les notes internes sont corrigées ;
  - pour les captures : « ni le portrait ni Le Cercle en vitrine pour la version 1.0, choix de la Direction artistique, dit en une ligne ».
- **Partie 5.**
  - Ligne 6 : faite, relue par UX et Cohérence, en attente du Vérificateur.
  - Ligne 7 : « la décision » devient « l'habitude proposée ».
  - Ligne 13 : les vrais textes déjà révélés restent à voir par Juridique dès que Contenu les donne.
- **Partie 6, vos gestes, et « Après la sortie : les échéances ».** Si le porteur accepte l'habitude, ajouter une ligne « début avril 2027, puis chaque trimestre : le ménage de la boîte de contact, quelques minutes ». Cohérence le demande (écart 6 g).

## 5. Ce qui reste hors de mon rôle

- **Le journal (Cohérence, écart 4).** Une entrée doit nommer :
  - la ligne du portrait et Le Fidèle, avec les deux corrections d'UX ;
  - l'habitude proposée pour la boîte ;
  - l'extension du garde-fou 3 à toute la campagne pour la vitrine ;
  - la règle « jamais un des trois textes d'entrée » ;
  - le choix de la Direction artistique sur les images.
- **La relecture d'UX (écart 5)** est faite.
- **L'outil des captures, lignes 3 à 5 et 6 à 10 (écart 6 d)** : réécrit par Front-end sur une autre branche. À vérifier à la fusion.
- **La recopie de « Tu donnes ton avis. » dans l'outil des légendes** : à Front-end. L'outil refuse de composer tant que les deux textes diffèrent.
- **Les vrais textes des captures** : Contenu les donne, et Juridique les vérifie contre 2.1. Je ne les ai pas vus.

## 6. Limites

1. **Les règles d'Apple sont citées de mémoire.** Je n'ai pu lire aucune page d'Apple. Cela concerne :
   - les règles 2.3.1 et 2.3.3 ;
   - les tailles acceptées ;
   - l'absence de règle sur l'appareil de capture ;
   - les règles d'identité sur les cadres d'appareils ;
   - le fait que la description ne change qu'avec une nouvelle version.
2. **La vérification de « Seul » est une lecture du code, pas un essai.** J'ai lu les quatre routes qui servent un portrait (`moi.ts`, `cercles.ts`, `proche.ts`, `deviner.ts`), le bilan de l'entrée et son écran. Je n'ai pas lu chaque route du serveur. Une route que je n'aurais pas vue, et qui servirait un portrait, ferait mentir le mot.
3. **2.1 est copiée de la branche de travail.** Si le code change encore avant la version 25, il faudra recopier. Je n'ai pas relu chaque ligne copiée contre une décision. Ce sont celles que le jeu montre déjà, écrites dans `mots-jeu-entier.md`, partie 10.1, et relues alors par Cohérence et par le Vérificateur. Je n'ai pas vérifié que le code les porte sans retouche postérieure à ces relectures.
4. **L'iPhone 8 Plus va jusqu'à iOS 16, de mémoire.** Si l'application montait un jour à iOS 17 au plus bas, la taille 414 × 736 ne correspondrait plus à aucun iPhone qu'elle accepte, et l'argument de fidélité serait à revoir.
5. **Rien n'est relu par le Vérificateur.** Les deux lignes au porteur non plus.
6. **À tester avec de vraies personnes.** Il reste à voir :
   - si « Seul ton cercle le voit » rassure plus que « Ton cercle le voit » ;
   - si un porteur seul tient un rappel trimestriel dans la durée.
